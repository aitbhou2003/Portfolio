export const email = 'abdellah.aitbhou.2003@gmail.com'
export const github = 'https://github.com/aitbhou2003'
export const linkedin = 'https://www.linkedin.com/in/abdellah-ait-bhou-77508239a/'
export const documents = [
  ['Full Stack', 'Full-Stack'],
  ['MERN Stack', 'MERN'],
  ['PHP / Laravel', 'Laravel']
]

export function education(t) {
  return [
    ['2025 — ' + t('En cours', 'Present'), t('Formation en développement Full Stack MERN', 'Full Stack MERN development program'), 'YouCode UM6P · ' + t('Campus de Youssoufia', 'Youssoufia campus')],
    ['2024 — 2025', t('Licence en sécurité informatique et réseaux', 'Bachelor’s degree in IT security and networks'), 'École supérieure de technologie · Guelmim'],
    ['2022 — 2024', t('DUT en génie informatique', 'University diploma in computer engineering (DUT)'), 'École supérieure de technologie · Guelmim'],
    ['2020 — 2021', t('Baccalauréat en sciences physiques', 'Baccalaureate in physical sciences'), 'Lycée Ibn Battouta · Tan-Tan']
  ]
}

export function internships(t) {
  return [
    {
      role: t('Stage en développement web', 'Web development intern'),
      company: 'Province de Rhamna',
      city: 'Benguerir',
      date: t('1er juin – 30 juillet 2026', 'June 1 – July 30, 2026'),
      text: t('J’ai remplacé un processus basé sur Excel et QGIS par une application web de gestion électorale. J’ai relié une interface Vue.js à une API Laravel et généré les données GeoJSON pour afficher les 409 bureaux de vote sur une carte.', 'I replaced an Excel and QGIS workflow with a web application for election management. I connected a Vue.js interface to a Laravel API and generated GeoJSON data to map all 409 polling stations.'),
      stack: ['Laravel 11', 'Vue.js 3', 'PostgreSQL', 'Sanctum', 'Leaflet']
    },
    {
      role: t('Stage technique', 'Technical intern'),
      company: 'Omnium de la Pêche Marocaine',
      city: 'Tan-Tan',
      date: t('1er juin – 30 juillet 2024', 'June 1 – July 30, 2024'),
      text: t('J’ai développé une boutique en ligne pour la vente de produits de la pêche. J’ai travaillé sur la gestion du catalogue et des stocks, ainsi que sur les pages qui permettent aux clients de parcourir les produits et de les acheter.', 'I developed a seafood store with Django. I worked on catalog and stock management, as well as the pages customers use to browse and buy products.'),
      stack: ['Python', 'Django', 'MySQL', 'HTML', 'CSS']
    }
  ]
}

export function skills(t) {
  return [
    ['PanelsTopLeft', 'Frontend', [
      ['React', 'React', '#65dafa'], ['Vue.js', 'Vuedotjs'], ['Redux Toolkit', 'Redux', '#b592ff'], ['Tailwind CSS', 'Tailwindcss'], ['Bootstrap', 'Bootstrap', '#ac83ff'], ['Alpine.js', 'Alpinedotjs', '#91c6da'], ['HTML', 'Html5'], ['CSS', 'Css', '#ba95ff'], ['Blade']
    ]],
    ['Server', 'Backend', [
      ['Node.js', 'Nodedotjs', '#8dd460'], ['Express.js', 'Express', '#eee'], ['Laravel', 'Laravel'], ['Django', 'Django', '#63d9ae'], ['API REST'], ['JWT'], ['Sanctum']
    ]],
    ['Database', t('Bases de données', 'Databases'), [
      ['MongoDB', 'Mongodb'], ['PostgreSQL', 'Postgresql', '#83b9e8'], ['MySQL', 'Mysql', '#67b8e9'], ['SQLite', 'Sqlite', '#77c3ee'], ['Mongoose', 'Mongoose', '#ff807b'], ['Eloquent ORM']
    ]],
    ['Braces', t('Langages', 'Languages'), [
      ['JavaScript', 'Javascript'], ['TypeScript', 'Typescript', '#69b8ff'], ['PHP','Php', '#a7afe4'], ['Python', 'Python', '#7ebbee']
    ]],
    ['Terminal', t('DevOps et outils', 'DevOps and tools'), [
      ['Docker','Docker'], ['Git','Git'], ['GitHub','Github','#fff'], ['GitHub Actions','Githubactions','#639cff'], ['phpMyAdmin']
    ]],
    ['FlaskConical', t('Tests et documentation d’API', 'Testing and API documentation'), [
      ['Jest','Jest','#fa8098'], ['PHPUnit'], ['Postman', 'Postman'], ['Swagger','Swagger'], [t('Tests unitaires','Unit tests')], [t('Tests d’intégration', 'Integration tests')]
    ]],
    ['Layers', t('Cartographie, design et collaboration', 'Mapping, design and collaboration'), [
      ['Leaflet','Leaflet'], ['GeoJSON'], ['QGIS', 'Qgis'], ['Figma', 'Figma'], ['Jira','Jira','#639cff'], ['Trello','Trello','#639cff'], ['Notion','Notion','#fff'], ['Slack'], ['Google Workspace','Google']
    ]]
  ]
}
