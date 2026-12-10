# Site ao-coach.fr

Site statique sans outil de génération : modifier les `.html` et `style.css`, puis commiter et lancer `..\deploy.ps1`.
Les passages surlignés (`class="todo"`) sont à remplacer avant publication.

Mise en place unique (avec accord d'Allan) :
1. Créer un dépôt GitHub vide, puis `git remote add origin <url>`.
2. Après le premier `.\deploy.ps1` : Settings > Pages > Source = branche `gh-pages`, domaine `ao-coach.fr`, cocher HTTPS.
3. DNS chez Infomaniak : 4 enregistrements A (185.199.108.153, .109.153, .110.153, .111.153) vers GitHub Pages, et CNAME `www`.
