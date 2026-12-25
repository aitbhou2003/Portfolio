import { setupMotion } from './motion.js'
import { topology } from './topology.js'
import { setupPortrait } from './portrait-effect.js'
import { email } from './profile.js'

const french = document.documentElement.lang === 'fr'
const t = (fr, en) => french ? fr : en
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const header = document.querySelector('header')
const menu = document.querySelector('#menu')
const nav = document.querySelector('#navigation')
const indicator = document.querySelector('.indicator')
const back = document.querySelector('.back')
const links = [...nav.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))
const triggers = [...header.querySelectorAll('[aria-expanded]')]
const controlled = button => document.getElementById(button.getAttribute('aria-controls'))

function closeMenus() {
  for (const button of triggers) {
    button.setAttribute('aria-expanded', 'false')
    if (button !== menu) controlled(button).hidden = true
  }
  nav.classList.remove('open')
}

for (const button of triggers) {
  button.addEventListener('click', () => {
    const opening = button.getAttribute('aria-expanded') === 'false'
    closeMenus()
    if (!opening) return
    button.setAttribute('aria-expanded', 'true')
    if (button === menu) {
      nav.classList.add('open')
      links[0].focus({preventScroll: true})
    } else controlled(button).hidden = false
  })
}

document.addEventListener('click', event => {
  if (!event.target.closest('header button')) closeMenus()
})
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeMenus()
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  header.querySelector('[aria-expanded="true"]')?.focus()
  closeMenus()
})

function updatePosition() {
  const y = window.scrollY
  header.classList.toggle('scrolled', y > 24)
  back.hidden = y < innerHeight * .8
  const current = y + innerHeight >= document.documentElement.scrollHeight - 3
    ? links.length - 1
    : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .33))
  const active = links[current]
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
  indicator.style.width = active.offsetWidth + 'px'
  indicator.style.transform = `translateX(${active.offsetLeft}px)`
  for (const link of document.querySelectorAll('#languages a')) {
    link.hash = current ? active.hash : ''
  }
}

let pending = false
function queuePosition() {
  if (pending) return
  pending = true
  requestAnimationFrame(() => {
    updatePosition()
    pending = false
  })
}
window.addEventListener('scroll', queuePosition, {passive:true})
window.addEventListener('resize', queuePosition)
matchMedia('(max-width: 1023px)').addEventListener('change', closeMenus)
document.fonts.ready.then(updatePosition)
updatePosition()

const typed = document.querySelector('#typed')
const title = typed.textContent
if (!reduced.matches && !location.hash && scrollY < 50) {
  let length = 0
  typed.textContent = ''
  const timer = setInterval(() => {
    length = reduced.matches ? title.length : length + 1
    typed.textContent = title.slice(0, length)
    if (length === title.length) clearInterval(timer)
  }, 52)
}


for (const button of document.querySelectorAll('[aria-haspopup="dialog"]')) {
  const dialog = controlled(button)
  button.closest('.project').querySelector('.art').addEventListener('click', () => {
    button.focus({preventScroll: true})
    button.click()
  })
  button.addEventListener('click', () => {
    dialog.showModal()
    dialog.scrollTop = 0
  })
  dialog.querySelector('.close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
}

const form = document.querySelector('form')
const feedback = form.querySelector('[role="status"]')
const initial = feedback.textContent
const errors = {
  name: t('Indiquez votre nom.', 'Enter your name.'),
  email: t('Indiquez une adresse e-mail valide.', 'Enter a valid email address.'),
  message: t('Ajoutez un message.', 'Enter a message.')
}
form.addEventListener('input', () => {
  form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid')
  feedback.textContent = initial
  feedback.classList.remove('error')
})
form.addEventListener('submit', event => {
  event.preventDefault()
  const fields = [...form.querySelectorAll('input,textarea')]
  const invalid = fields.find(field => !field.value.trim() || !field.validity.valid)
  feedback.classList.toggle('error', !!invalid)
  if (invalid) {
    invalid.setAttribute('aria-invalid', 'true')
    feedback.textContent = errors[invalid.name]
    invalid.focus()
    return
  }
  const [name, from, message] = fields.map(field => field.value.trim())
  const subject = encodeURIComponent('Portfolio — ' + name)
  const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n${from}`)
  feedback.textContent = t(
    'Brouillon prêt. Envoyez-le dans votre messagerie. Si elle ne s’ouvre pas, écrivez-moi à ',
    'Draft ready. Send it in your email app. If it doesn’t open, contact me at '
  ) + email + '.'
  location.href = `mailto:${email}?subject=${subject}&body=${body}`
})
document.querySelector('#year').textContent = new Date().getFullYear()
setupPortrait(reduced)
topology(reduced)
setupMotion()
