/* Tripgyani – navigation, dialogs, motion and small page behaviours */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* Clean folder URLs need a server. When opened straight from disk, point links at index.html. */
  if (location.protocol === 'file:') {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.protocol !== 'file:' || !/\/$/.test(a.pathname)) return;
      e.preventDefault();
      location.href = a.href.replace(/\/(?=[?#]|$)/, '/index.html');
    });
  }

  /* An image that cannot load leaves its tinted frame, not a broken-image icon */
  doc.addEventListener('error', function (e) { if (e.target.tagName === 'IMG') e.target.classList.add('img-off'); }, true);
  doc.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') e.target.classList.remove('img-off'); }, true);
  $$('img').forEach(function (i) { if (i.complete && !i.naturalWidth && i.currentSrc) i.classList.add('img-off'); });

  /* Header */
  var top = $('.top'), toTop = $('.to-top');
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    // the bar steps aside while reading down and returns on the way up
    if (Math.abs(y - lastY) > 6) { top.classList.toggle('away', y > lastY && y > 300 && !$('.nav li.open')); lastY = y; }
    top.classList.toggle('stuck', y > 60);
    toTop.classList.toggle('on', y > 900);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo(0, 0); });

  /* Dropdowns: hover for mouse, click for touch and keyboard */
  var menus = $$('.nav li[data-menu]');
  function setMenu(li, open) {
    li.classList.toggle('open', open);
    $('.nav-link', li).setAttribute('aria-expanded', open);
  }
  function closeMenus(but) { menus.forEach(function (m) { if (m !== but) setMenu(m, false); }); }
  menus.forEach(function (li) {
    var timer;
    li.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer); closeMenus(li); setMenu(li, true);
      li.openedAt = Date.now();
    });
    li.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') timer = setTimeout(function () { setMenu(li, false); }, 220);
    });
    $('.nav-link', li).addEventListener('click', function () {
      if (Date.now() - (li.openedAt || 0) < 400) return; // hover has just opened it
      var open = !li.classList.contains('open');
      closeMenus(li); setMenu(li, open);
    });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) setMenu(li, false); });
  });
  doc.addEventListener('click', function (e) { if (!e.target.closest('.nav')) closeMenus(); });

  /* Drawer */
  var drawer = $('.drawer'), shade = $('.shade'), menuBtn = $('.menu-btn');
  function setDrawer(open) {
    drawer.classList.toggle('on', open); shade.classList.toggle('on', open);
    doc.body.classList.toggle('locked', open); menuBtn.setAttribute('aria-expanded', open);
    if (open) $('button', drawer).focus(); else menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { setDrawer(true); });
  $('button', drawer).addEventListener('click', function () { setDrawer(false); });
  shade.addEventListener('click', function () { setDrawer(false); });
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('a, button, summary', drawer).filter(function (n) { return n.offsetParent; });
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = menus.filter(function (m) { return m.classList.contains('open'); })[0];
    if (open) { $('.nav-link', open).focus(); closeMenus(); }
    if (drawer.classList.contains('on')) setDrawer(false);
  });

  /* Headlines arrive word by word */
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines = calm ? [] : $$('[data-words], .page-hero h1');
  lines.forEach(function (h) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3) return;
        var f = doc.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (!t.trim()) { f.append(t); return; }
          var s = doc.createElement('span'); s.className = 'w'; s.style.setProperty('--n', n++); s.textContent = t; f.append(s);
        });
        node.replaceChild(f, c);
      });
    })(h);
    h.style.setProperty('--t', n);
  });

  /* Reveal on scroll; grids arrive one item after another */
  var rise = $$('[data-rise], [data-stagger] > *'), counters = $$('[data-count-up]');
  $$('[data-stagger]').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (i % 6) * 75 + 'ms'); });
  });
  function count(n) {
    var text = n.textContent, end = parseInt(text, 10), unit = text.replace(/^\d+/, ''), t0 = null;
    requestAnimationFrame(function step(t) {
      t0 = t0 === null ? t : t0;
      var k = Math.min(1, (t - t0) / 1300);
      n.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))) + unit;
      if (k < 1) requestAnimationFrame(step);
    });
  }
  function show(n) {
    if (lines.indexOf(n) > -1) n.classList.add('said');
    if (counters.indexOf(n) > -1 && !calm) count(n);
    if (rise.indexOf(n) > -1) { n.classList.add('in'); setTimeout(function () { n.classList.add('done'); }, 1400); }
  }
  var arriving = rise.concat(lines, counters);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); show(e.target); } });
    }, { rootMargin: '0px 0px -7% 0px' });
    arriving.forEach(function (n) { io.observe(n); });
  } else arriving.forEach(show);

  /* YouTube: nothing loads from YouTube until someone presses play */
  function frame(id) {
    var f = doc.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = 'Tripgyani video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin'; f.allowFullscreen = true;
    return f;
  }
  $$('[data-yt]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.hasAttribute('data-inline')) {
        var f = frame(b.dataset.yt); b.parentNode.replaceChildren(f); f.focus(); return;
      }
      var d = doc.createElement('dialog'); d.className = 'player'; d.setAttribute('aria-label', 'Video');
      var x = doc.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Close video');
      x.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>';
      x.onclick = function () { d.close(); };
      d.onclick = function (e) { if (e.target === d) d.close(); };
      d.onclose = function () { d.remove(); b.focus(); };
      d.append(x, frame(b.dataset.yt)); doc.body.append(d); d.showModal();
    });
  });

  /* Creator reels */
  $$('.reel').forEach(function (r) {
    var v = $('video', r);
    $('.play', r).addEventListener('click', function () {
      $$('.reel video').forEach(function (o) { if (o !== v) o.pause(); });
      v.controls = true; v.muted = false; v.play(); v.focus();
    });
    v.addEventListener('play', function () { r.classList.add('playing'); });
    v.addEventListener('pause', function () { if (!v.seeking) { r.classList.remove('playing'); v.controls = false; } });
  });
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.preload = 'metadata'; vo.unobserve(e.target); } });
    }, { rootMargin: '200px' });
    $$('.reel video').forEach(function (v) { vo.observe(v); });
  }

  /* Highlight the section being read */
  $$('[data-spy]').forEach(function (nav) {
    var links = $$('a[href^="#"]', nav);
    var pairs = links.map(function (a) { return [a, doc.getElementById(a.hash.slice(1))]; }).filter(function (p) { return p[1]; });
    var last;
    function spy() {
      var cur = null;
      pairs.forEach(function (p) { if (p[1].getBoundingClientRect().top < 150) cur = p[0]; });
      if (cur === last) return;
      last = cur;
      links.forEach(function (a) { a.classList.toggle('now', a === cur); });
      if (cur) { var box = nav.matches('.toc') ? nav : $('ul', nav); if (nav.matches('.toc')) box.scrollTop = cur.offsetTop - box.clientHeight / 2; else box.scrollLeft = cur.offsetLeft - 40; }
    }
    window.addEventListener('scroll', spy, { passive: true }); spy();
  });

  /* Story filters */
  var list = $('[data-list]');
  if (list) {
    var cards = $$('.story', list), more = $('[data-more]'), none = $('.none'), box = $('[data-find]'), chips = $$('.chip[data-cat]');
    var cat = '', limit = 12, status = $('[data-count]');
    var draw = function () {
      var q = box ? box.value.trim().toLowerCase() : '', n = 0;
      cards.forEach(function (c) {
        var ok = (!cat || (' ' + c.dataset.cats + ' ').indexOf(' ' + cat + ' ') > -1) && (!q || c.textContent.toLowerCase().indexOf(q) > -1);
        if (ok) n++;
        c.hidden = !ok || n > limit;
      });
      more.hidden = n <= limit; none.hidden = n > 0;
      if (status) status.textContent = n + (n === 1 ? ' story' : ' stories');
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        cat = c.dataset.cat; limit = 12;
        chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c); });
        draw();
      });
    });
    if (box) box.addEventListener('input', function () { limit = 12; draw(); });
    more.addEventListener('click', function () { var at = limit; limit += 12; draw(); var f = cards.filter(function (c) { return !c.hidden; })[at]; if (f) f.focus({ preventScroll: true }); });
    draw();
  }

  /* Region filter on the India page */
  var regions = $$('.chip[data-region]');
  regions.forEach(function (c) {
    c.addEventListener('click', function () {
      regions.forEach(function (o) { o.setAttribute('aria-pressed', o === c); });
      $$('[data-in]').forEach(function (d) { d.hidden = !!c.dataset.region && d.dataset.in !== c.dataset.region; });
    });
  });

  /* Share */
  var copy = $('[data-copy]');
  if (copy) copy.addEventListener('click', function () {
    var note = $('.share .note');
    navigator.clipboard.writeText(copy.dataset.copy).then(function () { note.textContent = 'Link copied'; }, function () { note.textContent = 'Could not copy. Use the address bar instead.'; });
  });

  /* Contact form. Set data-endpoint on the form to post JSON to a server; without it the visitor's email app opens. */
  var form = $('[data-contact]');
  if (form) {
    var trip = new URLSearchParams(location.search).get('trip');
    if (trip) form.message.value = 'I would like to know more about: ' + trip.slice(0, 120);
    if (new URLSearchParams(location.search).get('topic') === 'hire') form.topic.selectedIndex = 1;
    var rules = {
      name: function (v) { return v ? '' : 'Enter your name.'; },
      email: function (v) { return /^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com.'; },
      phone: function (v) { return v.replace(/\D/g, '').length >= 8 ? '' : 'Enter a phone number with at least 8 digits.'; }
    };
    var check = function (k) {
      var i = form[k], m = rules[k](i.value.trim()), e = doc.getElementById(i.id + '-err');
      e.textContent = m; e.hidden = !m;
      if (m) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
      return !m;
    };
    Object.keys(rules).forEach(function (k) {
      form[k].addEventListener('blur', function () { if (form[k].value) check(k); });
      form[k].addEventListener('input', function () { if (form[k].hasAttribute('aria-invalid')) check(k); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Object.keys(rules).filter(function (k) { return !check(k); });
      if (bad.length) { form[bad[0]].focus(); return; }
      var data = { name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(), topic: form.topic.value, message: form.message.value.trim() };
      var done = $('.done', form), url = form.dataset.endpoint, btn = $('[type=submit]', form);
      var say = function (t) { done.textContent = t; done.hidden = false; };
      if (!url) {
        var body = 'Name: ' + data.name + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\nTopic: ' + data.topic + '\n\n' + data.message;
        location.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent('Tripgyani enquiry: ' + data.topic) + '&body=' + encodeURIComponent(body);
        say('Your email app should now be open with the message filled in. Press send there to reach us. If nothing opened, write to ' + form.dataset.mail + '.');
        return;
      }
      btn.disabled = true;
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); say('Thank you. Your message has been sent.'); })
        .catch(function () { say('Your message was not sent. Please try again, or write to ' + form.dataset.mail + '.'); })
        .then(function () { btn.disabled = false; });
    });
  }
})();
