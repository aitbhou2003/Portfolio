import * as icons from 'lucide'
import * as brands from 'simple-icons'

// Serialize the icon paths at build time. No icon library ships to the browser.
export function icon(name, size = 20) {
  const shapes = icons[name].map(([tag, attrs]) => {
    const props = Object.entries(attrs).map(([key, value]) => `${key}="${value}"`).join(' ')
    return `<${tag} ${props}/>`
  }).join('')
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`
}

export function brand(name, size = 18, color) {
  const logo = brands['si' + name]
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color || '#' + logo.hex}"><path d="${logo.path}"/></svg>`
}
