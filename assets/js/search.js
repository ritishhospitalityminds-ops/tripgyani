/* Site search. The index (search-index.js) loads the first time search opens. */
(function () {
  'use strict';
  var me = document.currentScript, base = me.dataset.base, dlg = document.querySelector('.finder');
  var input = dlg.querySelector('input'), list = dlg.querySelector('ul'), msg = dlg.querySelector('[role=status]'), loading = false;

  function open() {
    dlg.showModal(); input.focus(); input.select();
    if (window.TG_INDEX) return run();
    if (loading) return;
    loading = true; msg.textContent = 'Loading search…';
    var s = document.createElement('script'); s.src = base + 'assets/js/search-index.js';
    s.onload = run;
    s.onerror = function () { loading = false; s.remove(); msg.textContent = 'Search did not load. Close this and try again.'; };
    document.head.append(s);
  }
  function score(r, words) {
    var t = r[0].toLowerCase(), k = (r[4] || '').toLowerCase(), n = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (t === w) n += 12; else if (t.indexOf(w) === 0) n += 8; else if (t.indexOf(' ' + w) > -1) n += 5; else if (t.indexOf(w) > -1) n += 3; else if (k.indexOf(w) > -1) n += 2; else return 0;
    }
    return n + (r[2] === 'State guide' ? 2 : r[2] === 'City guide' ? 1 : 0);
  }
  function run() {
    var idx = window.TG_INDEX, q = input.value.trim().toLowerCase(), hits;
    if (!idx) return;
    if (!q) { hits = idx.filter(function (r) { return r[2] === 'State guide'; }).slice(0, 8); msg.textContent = 'Popular guides'; }
    else {
      var words = q.split(/\s+/);
      hits = idx.map(function (r) { return [score(r, words), r]; }).filter(function (h) { return h[0]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 20).map(function (h) { return h[1]; });
      msg.textContent = hits.length ? hits.length + (hits.length === 20 ? '+' : '') + (hits.length === 1 ? ' result' : ' results') : 'Nothing matches “' + input.value.trim() + '”. Try a state, a city or a word like “temple”.';
    }
    list.replaceChildren.apply(list, hits.map(function (r) {
      var li = document.createElement('li'), a = document.createElement('a'), d = document.createElement('div'), b = document.createElement('strong'), s = document.createElement('small'), im;
      a.href = base + r[1];
      if (r[3]) { im = document.createElement('img'); im.src = 'https://tripgyani.in/wp-content/uploads/' + r[3]; im.alt = ''; im.loading = 'lazy'; } else { im = document.createElement('span'); im.className = 'ph'; }
      b.textContent = r[0]; s.textContent = r[2]; d.append(b, s); a.append(im, d); li.append(a); return li;
    }));
  }
  document.querySelectorAll('[data-search]').forEach(function (b) { b.addEventListener('click', open); });
  dlg.querySelector('.finder-x').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var a = list.querySelector('a'); if (a && input.value.trim()) a.click(); });
  input.addEventListener('input', run);
})();
