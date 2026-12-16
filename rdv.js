/* Page Réserver : au clic sur un type, un nouvel écran affiche le calendrier meetergo (flèche pour revenir).
   Rien n'est chargé chez meetergo avant le clic. Sans JavaScript, chaque type reste un lien direct vers meetergo. */
(function () {
  var choix = document.getElementById('choix');
  var box = document.getElementById('embed');
  var frame = document.getElementById('embed-frame');
  var repli = document.getElementById('embed-repli');
  var titre = document.getElementById('embed-titre');
  var retour = document.getElementById('retour');
  var links = document.querySelectorAll('.type');
  if (!choix || !box || !frame || !links.length) return;

  function ouvrir(a) {
    var url = a.getAttribute('href');
    frame.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'lang=fr';
    repli.href = url;
    titre.textContent = a.querySelector('strong').textContent;
    choix.hidden = true;
    box.hidden = false;
    window.scrollTo(0, 0);
    retour.focus();
  }
  function fermer() {
    frame.removeAttribute('src');
    box.hidden = true;
    choix.hidden = false;
    window.scrollTo(0, 0);
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      ouvrir(a);
      history.pushState({ ecran: 'embed' }, '', '#calendrier');
    });
  });
  retour.addEventListener('click', function () { history.back(); });
  window.addEventListener('popstate', function () { if (!box.hidden) fermer(); });
})();
