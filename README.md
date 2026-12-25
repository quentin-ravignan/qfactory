# Q Factory

Site vitrine (sites web, apps, IA, cloud, outils, emails) : accueil avec pluie de code, choix des pilules et devis mensuel, projets, contact. Français / anglais.

Site statique en trois pages (`index.html`, `projets.html`, `contact.html`) qui partagent `site.css` et `site.js`, captures dans `img/`. Une seconde de pluie Matrix plein écran à chaque changement de page. Le nom de l'entreprise se choisit dans le menu de l'accueil (`NAMES` dans `site.js`), les domaines email dans `DOMAINS`, la grille de prix dans `NEEDS`.

Deux styles au choix, avec le bouton en haut à droite : Matrix (par défaut) et institutionnel. Le choix est gardé d'une page et d'une visite à l'autre (`look.js`). `?look=pro` à la fin d'un lien ouvre directement la version institutionnelle. Son apparence est dans `pro.css`, ses textes propres dans `PRO` (`site.js`).
