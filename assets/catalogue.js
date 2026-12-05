// Catalogue search + filter (brand and category pages)
(function () {
  var input = document.getElementById('catsearch');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.pcard'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.fchip'));
  var active = 'all';
  function apply() {
    var q = input ? input.value.toLowerCase().trim() : '';
    cards.forEach(function (c) {
      var name = (c.getAttribute('data-name') || '').toLowerCase();
      var tags = (c.getAttribute('data-tags') || '').toLowerCase();
      var okQ = !q || name.indexOf(q) !== -1;
      var okF = active === 'all' || tags.split('|').indexOf(active) !== -1;
      c.style.display = okQ && okF ? '' : 'none';
    });
  }
  if (input) input.addEventListener('input', apply);
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('on'); });
      ch.classList.add('on');
      active = ch.getAttribute('data-filter');
      apply();
    });
  });
})();
