/* Tirage au hasard, filtre par catégorie et copie. Sans JavaScript, la liste complète reste affichée. */
(function () {
  var liste = document.getElementById('liste');
  if (!liste) return;
  /* « / » entourée d'espaces = retour à la ligne ; « // » = ligne vide entre deux strophes. */
  function vers(t) { return t.replace(/\s+\/\/\s+/g, '\n\n').replace(/\s+\/\s+/g, '\n'); }
  var toutes = Array.prototype.map.call(liste.children, function (li) {
    return { t: vers(li.textContent), a: li.getAttribute('data-a'), s: li.getAttribute('data-s'), c: li.getAttribute('data-c') };
  });
  var select = document.getElementById('categorie');
  var copier = document.getElementById('copier');
  var texte = document.getElementById('texte');
  var ref = document.getElementById('ref');
  var FONDU = 800; /* même durée que la transition dans citations.css */
  var courante;
  var attentes = [];

  toutes.map(function (q) { return q.c; })
    .filter(function (c, i, tous) { return c && tous.indexOf(c) === i; })
    .sort(function (x, y) { return x.localeCompare(y, 'fr'); })
    .forEach(function (c) { select.add(new Option(c, c)); });

  function reference(q) {
    return q.a ? q.a + (q.s ? ' (' + q.s + ')' : '') : (q.s ? '(' + q.s + ')' : '');
  }
  function tirer() {
    var choix = toutes.filter(function (q) { return !select.value || q.c === select.value; });
    if (choix.length > 1) choix = choix.filter(function (q) { return q !== courante; });
    courante = choix[Math.floor(Math.random() * choix.length)];
    afficher(courante);
  }
  /* Fondu : l'ancienne citation s'efface, la nouvelle apparaît, puis l'auteur 1,5 s plus tard. */
  function afficher(q) {
    var premiere = !texte.textContent;
    attentes.forEach(clearTimeout);
    texte.classList.remove('vu');
    ref.classList.remove('vu');
    attentes = [setTimeout(function () {
      texte.textContent = '« ' + q.t + ' »';
      ref.textContent = (q.a ? '— ' : '') + reference(q);
      texte.classList.add('vu');
      attentes.push(setTimeout(function () { ref.classList.add('vu'); }, FONDU + 1500));
    }, premiere ? 50 : FONDU)];
  }
  function copieDeSecours(valeur) {
    var zone = document.createElement('textarea');
    zone.value = valeur;
    document.body.appendChild(zone);
    zone.select();
    var ok = document.execCommand('copy');
    zone.remove();
    return ok ? Promise.resolve() : Promise.reject();
  }
  copier.addEventListener('click', function () {
    var r = reference(courante);
    var valeur = '« ' + courante.t + ' »' + (r ? ' — ' + r : '');
    var copie = navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(valeur) : copieDeSecours(valeur);
    copie.then(function () {
      copier.classList.add('ok');
      setTimeout(function () { copier.classList.remove('ok'); }, 1200);
    });
  });
  document.getElementById('tirer').addEventListener('click', tirer);
  select.addEventListener('change', tirer);

  liste.hidden = true;
  document.getElementById('vue').hidden = false;
  document.getElementById('outils').hidden = false;
  tirer();
})();
