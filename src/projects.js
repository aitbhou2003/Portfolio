export function projects(t) {
  return [
    {
      id: 'flotte', name: 'Flotte API', type: 'Backend',
      subtitle: t('API de gestion de flotte de transport routier', 'Road transport fleet management API'),
      description: t('De l’affectation d’un camion au suivi de son entretien, cette API REST centralise les trajets, les véhicules et la maintenance préventive.', 'From assigning a truck to tracking its maintenance, this REST API manages trips, vehicles and preventive maintenance.'),
      stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Swagger'],
      repo: 'API-flotte-YC',
      challenge: t('Comment éviter qu’un camion ou un chauffeur déjà mobilisé soit affecté à un nouveau trajet ?', 'How can the API prevent a truck or driver already in use from being assigned to another trip?'),
      features: [
        t('Les routes Express délèguent les requêtes aux contrôleurs. Les services regroupent les règles métier et les modèles Mongoose structurent les données dans MongoDB.', 'Express routes delegate requests to controllers. Services handle business rules and Mongoose models structure data in MongoDB.'),
        t('L’authentification par JWT distingue les accès des administrateurs et des chauffeurs. Des middlewares valident les entrées et centralisent la gestion des erreurs.', 'JWT authentication separates administrator and driver access. Middleware validates inputs and centralizes error handling.'),
        t('Avant chaque affectation, l’API vérifie la disponibilité des ressources. Le chauffeur peut démarrer et clôturer un trajet avec calcul de la consommation.', 'The API checks resource availability before assignment. Drivers can start and complete trips with fuel consumption calculations.'),
        t('Le suivi du kilométrage permet de contrôler l’usure des pneus et de vérifier les règles de maintenance préventive.', 'Mileage tracking supports tire wear checks and preventive maintenance rules.'),
        t('Swagger documente les routes. Des tests couvrent notamment la disponibilité, les trajets et la maintenance.', 'Swagger documents the routes. Tests cover availability, trips and maintenance.')
      ]
    },
    {
      id: 'fleet', name: 'FleetTrackPRO', type: 'Frontend',
      description: t('Une interface responsive pour que les administrateurs et les chauffeurs puissent suivre les opérations de transport.', 'A responsive interface for administrators and drivers to track transport operations.'),
      repo: 'FleetTrackPRO-Frontend-',
      stack: ['React', 'Redux Toolkit', 'Context API', 'React Hooks', 'Fetch API'],
      challenge: t('Comment partager les données de transport entre plusieurs vues tout en gardant une interface réactive ?', 'How can different views share transport data while keeping the interface responsive?'),
      features: [
        t('Les vues s’adaptent aux écrans des administrateurs et des chauffeurs.', 'Responsive views accommodate both administrators and drivers.'),
        t('Fetch API relie l’interface à l’API REST. Redux Toolkit et Context API partagent l’état entre les vues.', 'Fetch connects the interface to the REST API. Redux Toolkit and Context API share state between views.'),
        t('Les hooks React gèrent les interactions et le chargement des données. useMemo évite de refaire certains calculs.', 'React hooks handle interactions and data loading. useMemo avoids repeated calculations.')
      ]
    },
    {
      id: 'geo', name: 'GeoAssist', type: 'Full Stack',
      description: t('Une carte interactive pour localiser les sites clients et trouver un technicien disponible à proximité.', 'An interactive map for locating client sites and finding an available technician nearby.'),
      repo: 'GeoAssist',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Leaflet', 'Axios', 'JWT', 'Docker', 'Jest', 'Git', 'Jira'],
      challenge: t('Comment rapprocher un site client des techniciens disponibles dans sa zone ?', 'How can a client site be matched with available technicians nearby?'),
      features: [
        t('Localisation des sites clients sur une carte Leaflet intégrée à React.', 'Client sites are plotted on a Leaflet map integrated with React.'),
        t('Recherche des techniciens à proximité en fonction de leur disponibilité.', 'Search for nearby technicians based on availability.'),
        t('Gestion et suivi des interventions techniques depuis la même application.', 'Manage and track technical service calls in the same application.')
      ]
    },
    {
      id: 'election', name: t('Gestion électorale', 'Election management'), type: 'Full Stack',
      description: t('Une application pour gérer les données électorales et cartographier les 409 bureaux de vote de la province de Rhamna.', 'An application to manage electoral data and map all 409 polling stations in Rhamna province.'),
      stack: ['Laravel 11', 'Vue.js 3', 'PostgreSQL', 'Sanctum', 'Leaflet', 'GeoJSON', 'PHP'],
      challenge: t('Comment passer de fichiers Excel et QGIS à une carte qui suit les mises à jour des données électorales ?', 'How can a map stay up to date as election data moves out of Excel and QGIS?'),
      features: [
        t('Import et export des fichiers Excel depuis une application monopage Vue.js.', 'Import and export Excel files from a Vue.js single-page application.'),
        t('Génération dynamique de GeoJSON pour alimenter la carte Leaflet.', 'Dynamic GeoJSON generation feeds the Leaflet map.'),
        t('Contrôle des accès par rôle sur l’API REST avec Laravel Sanctum.', 'Role-based access to the REST API with Laravel Sanctum.')
      ]
    },
    {
      id: 'home', name: 'EasyColoc', type: 'Full Stack',
      description: t('Un espace partagé pour inviter ses colocataires, répartir les dépenses et suivre les remboursements.', 'A shared space to invite housemates, split expenses and track repayments.'),
      repo: 'Plateforme-Web-de-Gestion-de-Colocation-EasyColoc',
      stack: ['Laravel 12', 'MySQL', 'Tailwind CSS', 'PHP', 'Eloquent ORM', 'SQLite', 'Blade', 'Alpine.js', 'PHPUnit', 'Laravel Breeze'],
      challenge: t('Comment suivre les dépenses d’une colocation tout en distinguant les droits du propriétaire et des membres ?', 'How can a household track expenses while keeping owner and member permissions separate?'),
      features: [
        t('Création de colocations et invitations par lien avec jeton.', 'Create a household and invite members via a token-based link.'),
        t('Classement des dépenses par catégorie et suivi des paiements entre membres.', 'Organize expenses by category and track payments between members.'),
        t('Système de réputation, espace administrateur et gestion des rôles avec authentification via Laravel Breeze.', 'Reputation system, admin area and user roles with Laravel Breeze authentication.')
      ]
    },
    {
      id: 'store', name: t('Boutique de produits de la pêche', 'Seafood store'), type: 'Full Stack',
      description: t('Une boutique en ligne développée durant mon stage à l’Omnium de la Pêche Marocaine à Tan-Tan.', 'An online store built during my internship at Omnium de la Pêche Marocaine in Tan-Tan.'),
      stack: ['Django', 'Python', 'MySQL', 'HTML', 'CSS'],
      challenge: t('Comment relier la gestion du stock au catalogue que consultent les clients ?', 'How can stock management be connected to the catalog customers browse?'),
      features: [
        t('Gestion des produits du catalogue et des quantités en stock.', 'Manage the product catalog and stock levels.'),
        t('Interface de navigation et d’achat pour les clients de la boutique.', 'Customer interface for browsing and purchasing products.')
      ]
    }
  ]
}
