# Site ao-coach.fr

Site statique sans générateur : modifier les `.html`, `style.css`, `rdv.json`, puis commiter et lancer `..\deploy.ps1`.
Les passages surlignés (`class="todo"`) sont à remplacer avant publication. Décisions de conception : `..\DESIGN.md`.

## Types de rendez-vous
Modifier `rdv.json` (nom, durée, description, URL meetergo), puis `..\build-rdv.ps1` (lancé aussi par `deploy.ps1`). Ne pas modifier à la main le bloc entre `rdv:start` et `rdv:end` de `rdv.html`.

## Citations (/citations/)
Modifier `..\citations.txt`, puis `..\build-citations.ps1`. Page publique, liée depuis le bas de l'accueil, `noindex`. En une commande : `..\publier-citations.ps1` (génère, commite et publie).

## Versions des fichiers
Après une modification d'un `.css` ou `.js`, changer le `?v=` des pages qui l'appellent.

## Mise en ligne (une seule fois, avec accord d'Allan)
1. Créer un dépôt GitHub vide, puis `git remote add origin <url>`.
2. Après le premier `.\deploy.ps1` : Settings > Pages > Source = branche `gh-pages`, domaine `ao-coach.fr`, cocher HTTPS.
3. DNS chez Infomaniak : 4 enregistrements A (185.199.108.153, .109.153, .110.153, .111.153) vers GitHub Pages, et CNAME `www`.
