/* Page Réserver : affiche le calendrier meetergo du type choisi, seulement après clic.
   Sans JavaScript, chaque type reste un lien direct vers meetergo. */
(function () {
  var box = document.getElementById('embed');
  var frame = document.getElementById('embed-frame');
  var repli = document.getElementById('embed-repli');
  var links = document.querySelectorAll('.type');
  if (!box || !frame || !links.length) return;
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var url = a.getAttribute('href');
      var sep = url.indexOf('?') === -1 ? '?' : '&';
      frame.src = url + sep + 'lang=fr';
      repli.href = url;
      box.hidden = false;
      links.forEach(function (l) { l.setAttribute('aria-expanded', l === a ? 'true' : 'false'); });
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
