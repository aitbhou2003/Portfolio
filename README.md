# Portfolio d’Abdellah Ait Bhou

Site statique bilingue en HTML, CSS et JavaScript natif. La version française est à la racine et la version anglaise dans `/en/`. Vite génère les deux pages complètes avec Tailwind CSS, les icônes Lucide et Simple Icons et les polices Anton, Manrope et IBM Plex Mono. Le site ne dépend d’aucun CDN.

## Installation et lancement

Utiliser Node.js 22.12 ou une version plus récente avec npm. À la racine du projet, lancer les commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse locale indiquée par Vite, généralement [http://localhost:5173](http://localhost:5173). Les fichiers HTML sources sont des modèles qui passent par Vite.

## Production

```sh
npm run build
npm run preview
```

Publier le contenu de `dist/` à la racine d’un domaine sur un hébergement statique. Configurer la commande de compilation sur `npm run build`, le répertoire de sortie sur `dist` et la page d’erreur sur `404.html`. Le serveur doit servir les fichiers `index.html` des répertoires, y compris `en/index.html`.

Lorsque le domaine définitif est connu, définir la variable d’environnement `SITE_URL` sur son adresse HTTPS complète avant de compiler. La compilation ajoute alors les URL canoniques et génère des liens absolus pour les balises Open Graph et les versions linguistiques.

## Modifier le portfolio

- `src/profile.js` rassemble les coordonnées, les CV, le parcours, les stages et les compétences.
- `src/projects.js` contient les descriptions, les défis techniques, les fonctionnalités et les dépôts vérifiés. Les détails de Flotte API s’appuient sur le [dépôt du projet](https://github.com/aitbhou2003/API-flotte-YC).
- `src/page.js` et `src/sections.js` produisent le HTML des deux langues. La fonction `t` reçoit le français puis l’anglais.
- `src/portrait.js` applique une découpe SVG à la photo de 3072 × 2048 pixels. Le canevas de `src/portrait-effect.js` utilise les mêmes coordonnées pour dessiner le portrait ASCII. Si la pose ou le cadrage change, ajuster le tracé et le cadrage du canevas.
- `src/styles/` regroupe les styles communs, la présentation et les sections. `src/main.js` gère la navigation, les fiches projet et la validation du formulaire.
- `src/motion.js` orchestre les transitions GSAP et ScrollTrigger. `src/topology.js` construit les sept formes filaires des compétences à partir de courbes paramétriques.
- `public/` contient le portrait WebP, les illustrations, le monogramme et les trois PDF en français. Le bouton principal télécharge la version Full Stack. Le menu permet aussi de choisir MERN ou PHP / Laravel.

## Contact et confidentialité

Le formulaire valide les champs et prépare un brouillon avec `mailto:`. Le visiteur confirme l’envoi dans sa messagerie. Le site n’enregistre aucune saisie et ne dispose d’aucun service d’envoi. L’adresse directe reste disponible sans client de messagerie configuré.

Une fois publié, le site rend accessibles la photo, le numéro de téléphone, l’adresse e-mail et les trois CV. Les couvertures de projets sont des illustrations éditoriales. Les images générées sont enregistrées dans `public/projects/transport.webp` et `public/projects/plates.webp`. La feuille de style `src/styles/sections.css` sélectionne un quadrant de la seconde image pour chaque projet concerné. Les liens GitHub apparaissent uniquement pour les dépôts identifiés.

## Vérifications après modification

Tester les deux langues sur ordinateur et mobile, le menu au clavier, les liens de section, les téléchargements et les fiches projet. Vérifier le formulaire avec une adresse invalide, puis un message valide sans envoyer le brouillon. Tester les modes Photo et ASCII, puis ouvrir les sept catégories de compétences. Activer la réduction des animations du système pour contrôler la présentation statique. Les canevas suspendent aussi leur animation lorsqu’ils sortent de la fenêtre ou que l’onglet est masqué.
# Portfolio
