// Each skill family gets a different parametric tube. Construct its rings
// once, then project the same points as the wireframe turns.
function mesh(index) {
  const [lobes, windings, thickness] = [
    [3,2, .25], [2,1,.39], [5,2,.22], [1,1,.43],
    [4,1,.28], [3,1,.37], [7,2,.18]
  ][index]
  const tau = 2 * Math.PI
  const curve = a => {
    const radius = .81 + .32 * Math.cos(lobes*a)
    return [radius*Math.cos(windings*a),radius*Math.sin(windings*a), .44*Math.sin(lobes*a)]
  }
  const unit = v => v.map(n=>n/Math.hypot(...v))
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x]
  const rings = Array.from({length: 108}, (_,i) => {
    const a = tau*i/108
    const center = curve(a)
    const tangent = unit(curve(a+.001).map((n,j)=>n-center[j]))
    const normal = unit(cross(tangent, [0,0,1]))
    const binormal = cross(tangent,normal)
    return Array.from({length:24}, (_,j) => center.map((n,k)=>
      n + thickness*(Math.cos(tau*j/24)*normal[k] + Math.sin(tau*j/24)*binormal[k])))
  })
  return rings
}

export function topology(motion) {
  const figure = document.querySelector('.topology')
  const canvas = figure.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const items = [...document.querySelectorAll('.skill')]
  let shape = mesh(0)
  let angle = .18, tilt = .55, target = .55, visible = false, timer

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height)
    const c = Math.cos(angle), s = Math.sin(angle)
    const ct = Math.cos(tilt), st = Math.sin(tilt)
    const projected = shape.map(ring=>ring.map(([x,y,z])=>{
      const h = x*s+y*c
      const depth = h*st+z*ct
      const scale = 210/(1-depth*.12)
      return [390+(x*c-y*s)*scale,340+(h*ct-z*st)*scale,depth]
    }))
    ctx.lineWidth = 1.6
    ctx.strokeStyle = '#ff602e'
    projected.forEach((ring,i)=>{
      ctx.globalAlpha = Math.max(.12, .55 + ring[0][2]*.45)
      ctx.beginPath()
      ring.forEach(([x,y]) => ctx.lineTo(x,y))
      ctx.closePath()
      const next = projected[(i+1)%projected.length]
      for (let j=0; j<24; j+=2) {
        ctx.moveTo(ring[j][0],ring[j][1])
        ctx.lineTo(next[j][0], next[j][1])
      }
      ctx.stroke()
    })
  }
  function run() {
    clearInterval(timer)
    draw()
    if (visible && !motion.matches && !document.hidden) {
      timer = setInterval(()=>{
        angle += .006
        tilt += (target - tilt)*.08
        draw()
      }, 1000/30)
    }
  }
  items.forEach((item,i) => item.addEventListener('toggle',()=>{
    if (!item.open) return
    figure.querySelector('b').textContent = '0'+(i+1)
    figure.querySelector('span:last-child').textContent = item.querySelector('summary').dataset.title
    shape = mesh(i)
    if (!motion.matches) canvas.animate([{opacity:.15,scale:.86},{opacity:1,scale:1}],{duration:420,easing:'ease-out'})
    draw()
  }))
  figure.addEventListener('pointermove',event=>{
    if (event.pointerType === 'mouse') target = event.offsetY/figure.clientHeight*1.7
  })
  figure.addEventListener('pointerleave',()=>{ target = .55 })
  new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting
    run()
  }).observe(figure)
  motion.addEventListener('change',run)
  document.addEventListener('visibilitychange',run)
}
