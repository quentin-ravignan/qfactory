# Q Factory

Site vitrine (sites web, apps, IA, cloud, outils, emails) : accueil avec pluie de code, choix des pilules et devis mensuel, projets, contact. Anglais / français / espagnol / portugais. Le site s'ouvre en anglais ; la langue choisie dans la liste est gardée.

Site statique en quatre pages (`index.html`, `projets.html`, `tech.html`, `contact.html`) qui partagent `site.css` et `site.js`, captures dans `img/`. Une seconde de pluie Matrix plein écran à chaque changement de page. Dans `site.js` : le nom de l'entreprise (`brand`), le domaine email (`DOMAIN`) et la grille de prix dans `NEEDS`.

Deux styles au choix, avec la liste en haut à droite : Matrix (par défaut) et Classic, la version sans effet Matrix. Le choix est gardé d'une page et d'une visite à l'autre (`look.js`). `?look=classic` à la fin d'un lien ouvre directement la version Classic. Son apparence est dans `pro.css`, ses animations dans `pro.js` (les projets montrés dans l'accueil sont dans `DEMO`), ses textes propres dans `PRO` (`site.js`).

Les fichiers CSS et JS sont chargés avec un numéro de version (`?v=...`) dans les quatre pages. Il faut le changer à chaque mise à jour, sinon les visiteurs peuvent garder l'ancienne version en cache.

`/classic/` et `/matrix/` montrent un seul style, sans la liste. Ces pages sont des copies : après une modification d'une page HTML de la racine (numéro de version compris), relancer `python3 looks.py`.
