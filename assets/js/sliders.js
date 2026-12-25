/* Hero scenes, season wall, themes, steps, card rails and the state picker */
(function () {
  'use strict';
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Pointer position from -1 to 1, for gentle depth */
  var depth = function (box, node) {
    if (still || !matchMedia('(hover: hover)').matches) return;
    box.addEventListener('pointermove', function (e) {
      var r = box.getBoundingClientRect();
      node.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); node.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
  };
  var watch = function (n, fn, o) { if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { fn(es[es.length - 1].isIntersecting); }, o || {}).observe(n); else fn(true); };

  /* Hero: scenes open like window blinds, by themselves until paused */
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var scenes = $$('.scene', hero), tabs = $$('.tabs button:not(.hold)', hero), hold = hero.querySelector('.hold'), here = hero.querySelector('.here');
    var at = 0, timer, seen = true, token = 0;
    var ready = function (k) {
      return Promise.all($$('img', scenes[k]).map(function (g) {
        if (g.dataset.src) { g.srcset = g.dataset.srcset; g.src = g.dataset.src; delete g.dataset.src; }
        return g.decode().catch(function () {});
      }));
    };
    var plan = function () {
      clearTimeout(timer);
      var go = !hero.classList.contains('paused') && seen && !document.hidden;
      hero.classList.toggle('run', go);
      if (go) timer = setTimeout(function () { show((at + 1) % scenes.length); }, 4000);
    };
    var show = function (k) {
      if (k === at) return;
      var mine = ++token; clearTimeout(timer);
      Promise.race([ready(k), new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
        if (mine !== token) return;
        scenes.forEach(function (s, i) { s.classList.toggle('was', i === at); s.classList.toggle('on', i === k); s.classList.toggle('open', i === k); });
        at = k;
        tabs.forEach(function (t, i) { t.setAttribute('aria-pressed', i === k); });
        here.href = tabs[k].dataset.href; here.firstElementChild.textContent = tabs[k].dataset.line;
        plan(); ready((k + 1) % scenes.length);
      });
    };
    var pause = function (on) { hero.classList.toggle('paused', on); hold.setAttribute('aria-label', on ? 'Play the slideshow' : 'Pause the slideshow'); plan(); };
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { pause(true); show(k); }); });
    hold.addEventListener('click', function () { pause(!hero.classList.contains('paused')); });
    var sx = null;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var d = e.changedTouches[0].clientX - sx;
      if (sx !== null && Math.abs(d) > 60) { pause(true); show((at + (d < 0 ? 1 : scenes.length - 1)) % scenes.length); }
      sx = null;
    }, { passive: true });
    document.addEventListener('visibilitychange', plan);
    watch(hero, function (v) { seen = v; plan(); });
    depth(hero, hero);
    if (still) pause(true);
    window.addEventListener('load', function () { setTimeout(function () { ready(1); }, 1200); });
  }

  /* Season: a ring of photos seen from its centre */
  var season = document.querySelector('[data-season]');
  if (season) {
    var wall = season.querySelector('.wall'), ring = season.querySelector('.ring'), months = $$('.months button', season);
    var states = JSON.parse(document.getElementById('wall-data').textContent), UP = 'https://tripgyani.in/wp-content/uploads/';
    var STEP, R, P, spin = 0, speed = 0, visible = false, over = false, grab = null, moved = 0, raf = 0, last = 0, month = 0, panels = [];
    /* Only the arc in view is placed, so the wall can hold every state of the month */
    var angle = function (i) { var all = panels.length * STEP; return ((i * STEP + spin + all / 2) % all + all) % all - all / 2; };
    var draw = function () {
      ring.style.transform = 'translateZ(' + P + 'px)';
      panels.forEach(function (p, i) {
        var a = angle(i), near = Math.abs(a) < 72, g = p.firstChild;
        p.style.visibility = near ? 'visible' : 'hidden';
        if (near) p.style.transform = 'rotateY(' + -a + 'deg) translateZ(' + -R + 'px)';
        if (g.dataset.src && Math.abs(a) < 95) { g.src = g.dataset.src; delete g.dataset.src; }
      });
    };
    var tick = function (now) {
      var k = last ? Math.min(12, (now - last) / 16.7) : 1; last = now;
      raf = 0;
      if (grab === null) {
        var drift = still || over ? 0 : -.032;
        speed += (drift - speed) * (1 - Math.pow(.955, k)); spin += speed * k;
        draw();
      }
      if (visible && (grab !== null || Math.abs(speed) > .002 || (!still && !over))) raf = requestAnimationFrame(tick);
    };
    var wake = function () { if (!raf && visible) last = 0, raf = requestAnimationFrame(tick); };
    /* The unbroken run of good months around the chosen one */
    var run = function (s) {
      var a = month, b = month, has = function (m) { return s.m.indexOf((m + 12) % 12) > -1; };
      while (has(a - 1) && b - a < 11) a--; while (has(b + 1) && b - a < 11) b++;
      return { a: (a + 12) % 12, b: b % 12, n: b - a + 1 };
    };
    var full = function (m) { return months[m].dataset.full; };
    var fill = function () {
      /* First the states whose season opens or closes this month, then the shortest seasons */
      var inn = states.filter(function (s) { return s.m.indexOf(month) > -1; }).map(function (s, i) { var r = run(s); return { s: s, r: r, o: (r.n === 1 || r.a === month ? 0 : r.b === month ? 100 : 200 + r.n * 5) + (i * 7 + month * 5) % 31 / 31 }; });
      inn.sort(function (x, y) { return x.o - y.o; });
      var least = Math.ceil(220 / STEP), each = Math.max(1, Math.ceil(least / inn.length)), list = [];
      for (var k = 0; k < each; k++) inn.forEach(function (x) { if (x.s.p[k]) list.push([x, x.s.p[k]]); });
      inn.forEach(function (x) { if (!x.s.p.length) list.push([x, [x.s.n, '']]); });
      var base = list.length; while (list.length < least) list.push(list[list.length - base]);
      var w = 2 * R * Math.tan(STEP * Math.PI / 360) - 8, h = wall.clientHeight * R / P * .755;
      ring.replaceChildren.apply(ring, panels = list.map(function (x) {
        var a = document.createElement('a'), g = new Image(), t = document.createElement('span'), s = x[0].s, r = x[0].r, note = r.n === 1 ? '' : r.a === month ? 'Season starts now' : r.b === month ? 'Last good month' : '';
        a.href = s.u; a.draggable = false;
        a.style.cssText = 'width:' + w + 'px;height:' + h + 'px;left:' + -w / 2 + 'px;top:' + -h / 2 + 'px';
        g.alt = ''; g.onload = function () { g.className = 'in'; }; if (x[1][1]) g.dataset.src = UP + x[1][1];
        var line = document.createElement('small');
        t.textContent = x[1][0] === s.n ? s.n : x[1][0] + ', ' + s.n;
        line.textContent = r.n === 1 ? 'Best in ' + full(r.a) : 'Best ' + full(r.a) + ' to ' + full(r.b);
        t.append(line); a.append(g, t);
        if (note) { var e = document.createElement('em'); e.textContent = note; a.append(e); }
        return a;
      }));
      panels.forEach(function (p, i) { p.firstChild.style.setProperty('--o', Math.max(0, Math.round((angle(i) + 50) / STEP)) % 9); });
      var tally = season.querySelector('[data-tally]'), b = document.createElement('b'), names = inn.map(function (x) { return x.s.n; });
      b.textContent = inn.length + ' states';
      tally.replaceChildren(b, inn.length > 4 ? ' are in their best months.' : (inn.length === 1 ? ' is' : ' are') + ' in their best months: ' + names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] + '.');
      draw(); wake();
    };
    var size = function () {
      var small = window.innerWidth < 760;
      STEP = small ? 30 : 20; R = small ? 400 : Math.max(900, window.innerWidth * .66); P = small ? 340 : R * .845;
      wall.style.setProperty('--persp', P + 'px');
    };
    var choose = function (m) {
      month = m;
      season.className = 'season ' + (m === 11 || m < 2 ? 'winter' : m < 5 ? 'spring' : m < 9 ? 'monsoon' : 'autumn');
      months.forEach(function (b, k) { b.setAttribute('aria-pressed', k === m); });
      season.querySelector('[data-month]').textContent = full(m);
      var strip = months[m].parentNode; strip.scrollTo({ left: months[m].offsetLeft - strip.clientWidth / 2 + 29, behavior: still ? 'auto' : 'smooth' });
      /* Swing in and settle with the first state at the left */
      if (STEP) { speed = still ? 0 : -1.6; spin = (STEP === 20 ? -28 : 0) + (still ? 0 : 34); fill(); }
    };
    months.forEach(function (b, m) { b.addEventListener('click', function () { choose(m); }); });
    $$('[data-turn]', season).forEach(function (b) { b.addEventListener('click', function () { if (still) { spin += b.dataset.turn * 20; draw(); } else { speed = b.dataset.turn * 1.5; wake(); } }); });
    wall.addEventListener('pointerdown', function (e) { if (e.button) return; grab = e.clientX; moved = 0; speed = 0; });
    window.addEventListener('pointermove', function (e) {
      if (grab === null) return;
      var d = e.clientX - grab; grab = e.clientX; moved += Math.abs(d);
      if (moved > 6) wall.classList.add('drag');
      speed = d / P * 50; spin += speed; draw();
    });
    var drop = function () { if (grab === null) return; grab = null; wall.classList.remove('drag'); wake(); };
    window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop);
    wall.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);
    wall.addEventListener('dragstart', function (e) { e.preventDefault(); });
    wall.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
    wall.addEventListener('pointerleave', function () { over = false; wake(); });
    wall.addEventListener('focusin', function () { over = true; }); wall.addEventListener('focusout', function () { over = false; wake(); });
    choose(new Date().getMonth());
    var width = 0;
    window.addEventListener('resize', function () { if (STEP && window.innerWidth !== width) { width = window.innerWidth; size(); fill(); } });
    watch(wall, function (v) { visible = v; if (v && !STEP) { width = window.innerWidth; size(); choose(month); } wake(); }, { rootMargin: '300px' });
  }

  /* Sections that play once when they come into view */
  if (!still) $$('[data-enter]').forEach(function (n) {
    n.classList.add('wait');
    watch(n, function (v) { if (v && n.classList.contains('wait')) { n.classList.remove('wait'); n.classList.add('go'); } }, { threshold: .25 });
  });

  /* Join: the chosen step's screen comes to the front; runs through once on arrival */
  var join = document.querySelector('[data-join]');
  if (join) {
    var items = $$('li', join), phones = $$('.phone', join), ran = false, touched = false;
    var step = function (k) {
      items.forEach(function (n, i) { n.classList.toggle('on', i === k); n.querySelector('button').setAttribute('aria-pressed', i === k); });
      phones.forEach(function (p, i) { p.dataset.at = (i - k + 3) % 3; });
    };
    items.forEach(function (n, k) {
      n.addEventListener('click', function () { touched = true; step(k); });
      n.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { touched = true; step(k); } });
    });
    depth(join, join);
    watch(join, function (v) {
      if (!v || ran || still) return;
      ran = true;
      [1, 2, 0].forEach(function (k, i) { setTimeout(function () { if (!touched) step(k); }, 1300 * (i + 1)); });
    }, { threshold: .5 });
  }

  /* Card rails: native scrolling plus buttons and mouse drag */
  $$('[data-rail]').forEach(function (box) {
    var rail = box.querySelector('.rail'), prev = box.querySelector('[data-prev]'), next = box.querySelector('[data-next]');
    var sync = function () {
      prev.disabled = rail.scrollLeft < 8;
      next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
    };
    var go = function (d) {
      var step = (rail.querySelector(':scope > :not([hidden])') || rail).offsetWidth + parseFloat(getComputedStyle(rail).columnGap || 20);
      rail.scrollBy({ left: d * step * Math.max(1, Math.floor(rail.clientWidth / step) - 1), behavior: still ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    rail.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();

    var start = null, from = 0;
    rail.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) { start = e.clientX; from = rail.scrollLeft; } });
    window.addEventListener('pointermove', function (e) {
      if (start === null) return;
      if (Math.abs(e.clientX - start) > 6) rail.classList.add('drag');
      if (rail.classList.contains('drag')) rail.scrollLeft = from - (e.clientX - start);
    });
    window.addEventListener('pointerup', function () { start = null; setTimeout(function () { rail.classList.remove('drag'); }, 0); });
    rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });

  /* State picker */
  var pick = document.querySelector('[data-pick]');
  if (pick) {
    var data = JSON.parse(document.getElementById('pick-data').textContent);
    var map = pick.querySelector('.pick-map'), img = map.querySelector('img'), info = pick;
    var buttons = $$('.pick-list button', pick), turn = 0;
    buttons.forEach(function (b, k) {
      b.addEventListener('click', function () {
        var d = data[k], mine = ++turn, pre = new Image();
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        info.querySelector('.name').textContent = d.n;
        info.querySelector('[data-text]').textContent = d.t;
        info.querySelector('.cal').innerHTML = d.c;
        info.querySelector('.btn').href = d.u; info.querySelector('.btn span').textContent = 'Open the ' + d.n + ' guide';
        var word = pick.querySelector('.atlas-word'); pick.classList.remove('pop');
        pre.onload = pre.onerror = function () { if (mine === turn) { img.src = d.m; img.alt = 'Photo collage in the shape of ' + d.n; img.style.filter = d.f; word.textContent = d.n; word.style.setProperty('--len', d.n.length); pick.classList.add('pop'); } };
        pre.src = d.m;
      });
    });
  }
  if (pick) depth(pick, pick);

  /* Itineraries: choosing a state drives its road from left to right */
  var roads = document.querySelector('[data-roads]');
  if (roads) {
    var tabs2 = $$('.road-tabs button', roads), routes = $$('.route', roads), started = false;
    var route = 0, roadSeen = false, chosen = false, desk = window.matchMedia('(min-width: 981px) and (hover: hover)');
    var drive = function (k) {
      route = k;
      tabs2.forEach(function (o, i) { o.setAttribute('aria-pressed', i === k); routes[i].hidden = i !== k; });
      routes[k].classList.remove('go'); void routes[k].offsetWidth; routes[k].classList.add('go');
    };
    tabs2.forEach(function (t, k) { t.addEventListener('click', function () { chosen = true; drive(k); }); });
    watch(roads, function (v) { roadSeen = v; if (v && !started) { started = true; routes[0].classList.add('go'); } }, { threshold: .15 });
    /* On state guides the routes follow one another until someone picks one or points at them */
    if (roads.hasAttribute('data-auto') && !still && routes.length > 1) setInterval(function () {
      if (started && roadSeen && !chosen && !document.hidden && desk.matches && !roads.matches(':hover') && !roads.querySelector(':focus-visible')) drive((route + 1) % routes.length);
    }, 6000);
  }

  /* Themes: the mosaic gives each tile its turn while it is on screen */
  var mosaic = document.querySelector('[data-mosaic]');
  if (mosaic && !still) {
    var tiles = $$('.tile', mosaic), wide = 0, seenNow = false, mouse = window.matchMedia('(hover: hover)');
    watch(mosaic, function (v) { seenNow = v; }, { threshold: .3 });
    setInterval(function () {
      if (!seenNow || document.hidden || (mouse.matches && mosaic.matches(':hover')) || mosaic.querySelector(':focus-visible')) return;
      wide = (wide + 1) % tiles.length;
      tiles.forEach(function (t, i) { t.classList.toggle('on', i === wide); });
    }, 2800);
  }

  /* Questions: one answer is open at a time */
  var qs = $$('[data-ask] details');
  qs.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) qs.forEach(function (o) { if (o !== d) o.open = false; }); }); });
})();
