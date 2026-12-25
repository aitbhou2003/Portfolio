import { icon } from './icons.js'
import { portrait, star, stamp } from './portrait.js'
import { education, internships, skills, documents, email, github, linkedin } from './profile.js'
import { projects } from './projects.js'
import { tags, projectGrid, skillGrid, contactForm } from './sections.js'

const cv = file => `/cv/Abdellah-Ait-Bhou-${file}.pdf`
const external = 'target="_blank" rel="noopener noreferrer"'
const logo = '<img src="/monogram.svg" alt="Abdellah Ait Bhou" width="59" height="36">'

export function renderPage(lang, origin = '') {
  const french = lang === 'fr'
  const t = (fr, en) => french ? fr : en
  const titles = [
    ['accueil', t('Accueil', 'Home')], ['profil', t('À propos', 'About')],
    ['formation', t('Formation', 'Education')], ['experience', t('Expérience', 'Experience')],
    ['competences', t('Compétences', 'Skills')], ['projets', t('Projets', 'Projects')], ['contact', 'Contact']
  ]
  const links = titles.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')
  const socials = `<div class="socials flex items-center">
    <a href="${github}" aria-label="GitHub" ${external}>${icon('Github', 22)}</a>
    <a href="${linkedin}" aria-label="LinkedIn" ${external}>${icon('Linkedin', 22)}</a>
    <a href="mailto:${email}" aria-label="E-mail">${icon('Mail', 23)}</a>
  </div>`
  const intro = t('Je développe des applications web avec React, Node.js et Laravel, de l’interface utilisateur à l’API REST.', 'I build web applications with React, Node.js and Laravel, from the user interface to the REST API.')
  const title = 'Abdellah Ait Bhou — Full Stack Developer | MERN Stack Developer'
  const url = origin + t('/', '/en/')
  const head = `<title>${title}</title>
    <meta name="description" content="${intro}">
    <meta name="theme-color" content="#10100f">
    ${origin ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">` : ''}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${intro}">
    <meta property="og:image" content="${origin}/abdellah.webp">
    <meta property="og:locale" content="${t('fr_FR','en_US')}">
    <link vite-ignore rel="alternate" hreflang="fr" href="${origin}/">
    <link vite-ignore rel="alternate" hreflang="en" href="${origin}/en/">
    <script type="application/ld+json">${JSON.stringify({
      '@context':'https://schema.org','@type':'Person',name:'Abdellah Ait Bhou',
      jobTitle:'Full Stack Developer',sameAs:[github, linkedin], email, knowsLanguage:['ar','fr','en']
    })}</script>`
  let chapter = 0
  const heading = (label, text) => `<div class="section-title" data-reveal>
    <span class="eyebrow"><b>0${++chapter}</b> / ${label}</span><h2>${text}<span>.</span></h2></div>`
  const body = `<a class="skip" href="#accueil">${t('Aller au contenu', 'Skip to content')}</a>
    <header id="header">
      <div class="shell flex items-center justify-between">
        <a href="#accueil" class="logo">${logo}</a>
        <nav id="navigation" aria-label="${t('Navigation principale', 'Main navigation')}">${links}<span class="indicator"></span></nav>
        <div class="actions flex items-center">
          <div class="popover">
            <button class="language" aria-expanded="false" aria-controls="languages" aria-label="${t('FR — Langue, français', 'EN — Language, English')}">
              ${icon('Globe',18)} ${lang.toUpperCase()} ${icon('ChevronDown',14)}
            </button>
            <div class="popup" id="languages" hidden>
              <a lang="fr" href="/" ${french ? 'aria-current="page"' : ''}>Français ${french ? icon('Check',16) : ''}</a>
              <a lang="en" href="/en/" ${!french ? 'aria-current="page"' : ''}>English ${!french ? icon('Check',16) : ''}</a>
            </div>
          </div>
          <div class="popover">
            <button class="cv-button" aria-expanded="false" aria-controls="cvs">${icon('Download',17)} ${t('Mon CV','My CV')}</button>
            <div class="popup" id="cvs" hidden>
              <p>${t('Télécharger en PDF', 'Download PDF in French')}</p>
              ${documents.map(([label, file])=>`<a href="${cv(file)}" download>${label} ${icon('Download',16)}</a>`).join('')}
            </div>
          </div>
          <button id="menu" aria-expanded="false" aria-label="Menu" aria-controls="navigation">${icon('Menu',26)}${icon('X',26)}</button>
        </div>
      </div>
    </header>
    <main>
      <section id="accueil" class="hero">
        <div class="shell hero-layout">
          <div class="status"><i></i>${t('Ouvert aux opportunités', 'Open to opportunities')}</div>
          ${stamp}
          ${portrait(t)}
          <h1><span class="given"><span>Abdellah</span></span> <span class="family"><span>Ait Bhou</span></span></h1>
          <div class="intro">
            <p class="role">${icon('CodeXml', 31)}<span class="sr-only">MERN Stack Developer</span><span aria-hidden="true" id="typed">MERN Stack Developer</span></p>
            <p class="summary">${intro}</p>
          </div>
          <div class="cta flex items-center">
            <a href="#projets" class="btn primary">${t('<span class="mobile-label">Mes projets</span><span class="wide-label">Voir mes projets</span>', 'View projects')}${icon('ArrowDownRight',20)}</a>
            <a href="${cv('Full-Stack')}" download class="btn secondary">${icon('Download',19)}${t('<span class="mobile-label">Mon CV</span><span class="wide-label">Télécharger mon CV</span>', '<span class="mobile-label">My CV</span><span class="wide-label">Download my CV</span>')}</a>
          </div>
        </div>
        <div class="hero-rail shell">
          <div class="social-row flex items-center">${socials}<span></span>${icon('MapPin',16)} ${t('Maroc', 'Morocco')}</div>
          <a class="scroll" href="#profil">${icon('ArrowDown',18)}${t('Défiler', 'Scroll')}</a>
          <div class="modes" role="group" aria-label="${t('Style du portrait','Portrait style')}">
            <button aria-pressed="true" data-mode="photo">${icon('ScanFace',17)} Photo</button>
            <span>/</span>
            <button aria-pressed="false" data-mode="ascii">${icon('ScanLine',17)} ASCII</button>
          </div>
        </div>
      </section>
      <section id="profil" class="block-section">
        <div class="shell split">
          <div>
            ${heading(t('Profil','Profile'),t('À propos de moi', 'About me'))}
            <div class="print" aria-hidden="true"><img loading="lazy" src="/abdellah.webp" alt="">${star}</div>
            <div class="languages" data-reveal>
              ${[[t('Arabe','Arabic'), t('Langue maternelle','Native')], [t('Français','French'), t('Intermédiaire','Intermediate')], [t('Anglais','English'), t('Intermédiaire','Intermediate')]].map(([name, level])=>`<p>${name}<span>${level}</span></p>`).join('')}
            </div>
          </div>
          <div class="bio" data-reveal>
            <p>${t('Ce que j’aime dans le développement web, c’est partir d’un problème concret et construire un outil qui simplifie le travail de quelqu’un.', 'What I enjoy about web development is starting with a real problem and building a tool that makes someone’s work easier.')}</p>
            <p>${t('À la province de Rhamna, par exemple, les équipes travaillaient avec des fichiers Excel et QGIS. Mon rôle a été de réunir leurs données et une carte interactive dans une même application.', 'At the province of Rhamna, for example, teams worked with Excel files and QGIS. My role was to bring their data and an interactive map into one application.')}</p>
            <p>${t('Après un DUT en génie informatique et une licence en sécurité informatique et réseaux à Guelmim, je me spécialise dans la stack MERN à YouCode UM6P, à Youssoufia.', 'After studying computer engineering and earning a degree in IT security and networks in Guelmim, I’m specializing in the MERN stack at YouCode UM6P in Youssoufia.')}</p>
            <p>${t('Je commence par comprendre qui utilise l’application et quelles données chaque personne peut modifier. Ensuite, je sépare les règles métier de l’interface et je teste les cas sensibles pour que l’application puisse évoluer.', 'I start by understanding who will use an application and what each person can change. Then I separate the business rules from the interface and test critical cases so the application can grow.')}</p>
          </div>
        </div>
      </section>
      <section id="formation" class="block-section">
        <div class="shell split">
          ${heading(t('Parcours','Background'),t('Formation', 'Education'))}
          <ol class="timeline">${education(t).map(([date, degree, location])=>`
            <li data-reveal><span>${date}</span><div><h3>${degree}</h3><p>${location}</p></div></li>`).join('')}
          </ol>
        </div>
      </section>
      <section id="experience" class="block-section">
        <div class="shell">
          ${heading(t('Stages','Internships'),t('Expérience professionnelle', 'Professional experience'))}
          <div class="jobs">
            ${internships(t).map(item=>`<article class="internship" data-reveal>
              <div class="job-date"><b>${item.date.slice(-4)}</b><span>${item.date}</span></div>
              <div>
                <p class="position">${item.role} · ${item.city}</p>
                <h3>${item.company}</h3>
                <p>${item.text}</p>${tags(item.stack)}
              </div>
            </article>`).join('')}
          </div>
        </div>
      </section>
      <section id="competences" class="block-section">
        <div class="shell">
          ${heading(t('Technologies','Toolkit'),t('Compétences techniques','Technical skills'))}
          ${skillGrid(skills(t), t)}
        </div>
      </section>
      <section id="projets" class="block-section">
        <div class="shell">
          ${heading(t('Réalisations','Portfolio'),t('Projets sélectionnés','Selected projects'))}
          ${projectGrid(t, projects(t))}
        </div>
      </section>
      <section id="contact" class="block-section">
        <div class="shell split">
          <div>
            ${heading('Contact',t('Parlons de votre projet', 'Let’s talk'))}
            <p>${t('Vous cherchez un développeur Full Stack junior pour votre équipe ? Je serais ravi d’échanger sur votre projet et les défis techniques du poste.', 'Looking for a junior full stack developer to join your team? I’d love to hear about your project and the technical challenges of the role.')}</p>
            <div class="contact-links flex flex-col items-start">
              <a href="mailto:${email}">${icon('Mail')}${email}</a>
              <a href="tel:+212719640669">${icon('Phone')}+212 719 640 669</a>
              <a href="${linkedin}" ${external}>${icon('Linkedin')}LinkedIn ${icon('ArrowUpRight',16)}</a>
              <a href="${github}" ${external}>${icon('Github')}GitHub ${icon('ArrowUpRight',16)}</a>
            </div>
          </div>
          ${contactForm(t)}
        </div>
      </section>
    </main>
    <footer>
      <div class="shell">
        <div class="flex items-center justify-between gap-5 flex-wrap">
          <a href="#accueil" class="logo flex gap-4 items-center">${logo}Abdellah Ait Bhou</a>${socials}
        </div>
        <nav class="flex flex-wrap gap-x-6 gap-y-3" aria-label="${t('Pied de page','Footer')}">${links}</nav>
        <div class="flex justify-between flex-wrap gap-2">
          <span>© <span id="year">${new Date().getFullYear()}</span> Abdellah Ait Bhou</span>
          <span>${t('Des interfaces React aux API REST, depuis le Maroc.', 'From React interfaces to REST APIs, based in Morocco.')}</span>
        </div>
      </div>
    </footer>
    <a class="back" href="#accueil" aria-label="${t('Retour en haut', 'Back to top')}" hidden>${icon('ArrowUp')}</a>`
  return {head, body}
}
