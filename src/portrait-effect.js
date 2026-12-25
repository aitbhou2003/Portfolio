// Render the original photograph as a grid of glyphs. Both the complete
// portrait and the scattered edge use the same sampled pixels.
export async function setupPortrait(motion) {
  const visual = document.querySelector('.visual')
  const canvas = visual.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const modes = document.querySelector('.modes')
  const photo = new Image()
  photo.src = '/abdellah.webp'
  try {
    await photo.decode()
  } catch {
    modes.hidden = true
    return
  }

  const size = 1400
  canvas.width = canvas.height = size
  ctx.translate(-812, -64)
  ctx.clip(new Path2D(document.querySelector('#silhouette path').getAttribute('d')), 'evenodd')
  ctx.drawImage(photo, 0, 0)
  const { data } = ctx.getImageData(0, 0, size, size)
  canvas.width = size // Reset the clipping path before drawing outside the silhouette.
  const glyphs = ' .:;-+/!i0?tf1X#MW@'
  const tokens = '01{}[]:/<>();=+*'
  const code = document.createElement('canvas')
  code.width = code.height = size
  const ink = code.getContext('2d')
  ink.fillStyle = '#10100f'
  ink.translate(-812,-64)
  ink.fill(new Path2D(document.querySelector('#silhouette path').getAttribute('d')), 'evenodd')
  ink.resetTransform()
  ink.font = 'bold 11px monospace'
  const edge = []
  for (let y = 5; y < size; y += 10) {
    for (let x = 4; x < size; x += 7) {
      const offset = (y * size + x) * 4
      if (!data[offset + 3]) continue
      const brightness = (data[offset] + data[offset + 1] * 2 + data[offset + 2]) / 1020
      const glyph = glyphs[Math.round(Math.pow(brightness, 1.03) * (glyphs.length - 1))]
      ink.fillStyle = brightness < .23 ? '#ff5832' : '#fffdf4'
      ink.globalAlpha = Math.min(1, brightness * 1.45 + .15)
      ink.fillText(glyph, x, y)
    }
  }
  // Fade the edge into code, following the right side of the hair and shoulders.
  for (let y = 85; y < 1330; y += 16) {
    let boundary = size - 1
    while (boundary > 0 && !data[(y * size + boundary) * 4 + 3]) boundary--
    const spread = 40 + 100 * Math.sin(y / 90) ** 2
    for (let x = boundary - 120; x < Math.min(size, boundary + spread * 2); x += 12) {
      const distance = (x - boundary) / spread
      if (Math.random() > .68 - Math.abs(distance) * .36) continue
      edge.push({x, y, distance, phase:Math.random() * 6.28, index:Math.floor(Math.random() * tokens.length)})
    }
  }

  let full = false
  let frame, visible = true
  const pointer = {x: 0, y: 0, lastMove: -Infinity}
  function paint() {
    const now = performance.now()
    const time = motion.matches ? 0 : now / 1000
    const reveal = Math.min(1, (900 - (now - pointer.lastMove)) / 460)
    ctx.clearRect(0,0,size,size)
    ctx.globalAlpha = 1
    if (full) {
      ctx.drawImage(code,0,0)
    } else if (reveal > 0 && !motion.matches) {
      ctx.save()
      ctx.globalAlpha = .88 * reveal
      ctx.beginPath()
      ctx.arc(pointer.x,pointer.y,80 * Math.sqrt(reveal),0,Math.PI*2)
      ctx.clip()
      ctx.drawImage(code,0,0)
      ctx.restore()
    }
    ctx.font = '16px monospace'
    for (const {x,y,distance,phase,index} of edge) {
      const wave = Math.sin(phase + time * 1.4)
      ctx.globalAlpha = (.52 + .31 * wave) * Math.max(.1, 1 - Math.abs(distance) / 2)
      ctx.fillStyle = distance > 0 ? '#140d09' : index%3 ? '#ff6031' : '#fffdf4'
      if (x > 1150 || y > 900) ctx.fillStyle = index%3 ? '#ff6031' : '#ffffff'
      ctx.fillText(tokens[(index + Math.floor(time * .7 + phase)) % tokens.length], x + 6 * wave, y)
    }
  }
  function run() {
    clearInterval(frame)
    paint()
    if (visible && !document.hidden && !motion.matches) frame = setInterval(paint, 1000/18)
  }
  for (const button of modes.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      full = button.dataset.mode === 'ascii'
      visual.classList.toggle('ascii', full)
      modes.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false')
      button.setAttribute('aria-pressed','true')
      paint()
    })
  }
  const hero = document.querySelector('.hero')
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return
    const rect = canvas.getBoundingClientRect()
    pointer.x = (event.clientX - rect.left) / rect.width * size
    pointer.y = (event.clientY - rect.top) / rect.height * size
    pointer.lastMove = performance.now()
  })
  hero.addEventListener('pointerleave', () => { pointer.lastMove = -Infinity })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  }).observe(hero)
  document.addEventListener('visibilitychange',run)
  motion.addEventListener('change',run)
  run()
}
