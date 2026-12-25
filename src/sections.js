import { brand, icon } from './icons.js'
import { github } from './profile.js'
import { star } from './portrait.js'

export const tags = list => `<ul class="tags flex flex-wrap">${list.map(tag => `<li>${tag}</li>`).join('')}</ul>`

export function skillGrid(skills, t) {
  return `<div class="ecosystem">
    <figure class="topology" aria-hidden="true">
      <canvas width="780" height="680"></canvas>
      <figcaption><span>FIG. <b>01</b> / 07</span><span>Frontend</span></figcaption>
    </figure>
    <div class="skill-index" role="group" aria-label="${t('Catégories', 'Categories')}">
      ${skills.map(([symbol, title, items], i)=>`<details class="skill" name="skill" ${i?'':'open'}>
        <summary data-title="${title}">${icon(symbol,22)} ${title} ${icon('Plus',22)}</summary>
        <ul class="flex flex-wrap">
          ${items.map(([name, logo, color])=>`<li>${logo ? brand(logo,18,color) : icon('Code',17)}${name}</li>`).join('')}
        </ul></details>`).join('')}
    </div>
  </div>`
}

// Original editorial covers, with text and animated marks drawn in the page.
function cover(project,t) {
  const truck = project.id === 'flotte'
  const overlays = {
    flotte: `<span class="endpoint">GET &nbsp; /api/trucks</span><span class="marker"></span><span class="marker"></span>`,
    fleet: '<span class="target"></span>',
    geo: '<span class="beacon"></span><span class="beacon"></span><span class="beacon"></span>',
    election: `<strong>409</strong><span>${t('Bureaux de vote','Polling stations')}<br>Rhamna</span>${star}`,
    home: '',
    store: '<span>Tan-Tan</span>'
  }
  return `<div class="art art-${project.id}" aria-hidden="true">
    <div class="art-plane">
      ${project.id === 'election' ? '' : `<img src="/projects/${truck ? 'transport':'plates'}.webp" alt="" loading="lazy" width="1536" height="1024">`}
      ${overlays[project.id]}
    </div>
  </div>`
}

export function projectGrid(t, projects) {
  const source = p => p.repo ? `<a href="${github}/${p.repo}" target="_blank" rel="noopener noreferrer">${icon('Github',18)} GitHub ${icon('ArrowUpRight',15)}</a>` : ''
  return `<div class="projects">
    ${projects.map((project, index)=>`<article class="project ${index === 0 ? 'featured' : ''}">
      ${cover(project,t)}
      <div class="project-info" data-reveal>
        <div>
          <span class="category"><b>0${index+1}</b> / ${index === 0 ? t(' Projet phare · ', ' Featured project · ') : ''}${project.type}</span>
          <h3>${project.name}</h3>
          ${project.subtitle ? `<h4>${project.subtitle}</h4>` : ''}
        </div>
        <div>
          <p>${project.description}</p>
          ${tags(project.stack.slice(0,index === 0 ? 6 : 4))}
          <div class="project-actions flex items-center">
            <button aria-haspopup="dialog" aria-controls="${project.id}" aria-label="${t('Voir le projet','View project')} — ${project.name}">${t('Voir le projet', 'View project')} ${icon('ArrowUpRight',19)}</button>
            ${source(project)}
          </div>
        </div>
      </div>
    </article>`).join('')}
  </div>
  ${projects.map(p=>`<dialog id="${p.id}" aria-labelledby="${p.id}-heading">
    <div class="dialog-inner">
      <button class="close" aria-label="${t('Fermer', 'Close')}" autofocus>${icon('X')}</button>
      ${cover(p,t)}
      <div class="case-body">
        <span class="category">${p.type}</span>
        <h3 id="${p.id}-heading">${p.name}</h3>
        <p>${p.description}</p>
        <h4>${t('Défi technique', 'Technical challenge')}</h4>
        <p class="challenge">${p.challenge}</p>
        <h4>${t('Fonctionnalités et conception', 'Features and design')}</h4>
        <ul class="details space-y-3">${p.features.map(feature=>`<li>${feature}</li>`).join('')}</ul>
        <h4>${t('Technologies', 'Tech stack')}</h4>${tags(p.stack)}
        ${source(p)}
      </div>
    </div>
  </dialog>`).join('')}`
}

export function contactForm(t) {
  return `<form class="space-y-5" data-reveal novalidate>
    <label>${t('Nom', 'Name')}<input name="name" placeholder="${t('Votre nom','Your name')}" autocomplete="name" required maxlength="90"></label>
    <label>E-mail<input type="email" name="email" placeholder="${t('vous@exemple.com','you@example.com')}" autocomplete="email" required maxlength="160"></label>
    <label>Message<textarea name="message" rows="5" maxlength="1500" placeholder="${t('Parlez-moi de votre projet…','Tell me about your project…')}" required></textarea></label>
    <button class="btn primary w-full" type="submit">${t('Préparer l’e-mail','Prepare email')} ${icon('ArrowUpRight',19)}</button>
    <p class="feedback" role="status">${t('Votre messagerie s’ouvrira pour vous permettre de vérifier et d’envoyer le message.', 'Your email app will open so you can review and send your message.')}</p>
  </form>`
}
