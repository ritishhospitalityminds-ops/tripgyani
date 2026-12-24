/* Rebuilds every HTML page from tools/content.json.  Run:  node tools/build.js
   Plain JavaScript, no packages. The website itself does not need this file. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const SITE = 'https://tripgyani.in/', UP = SITE + 'wp-content/uploads/';
const FORM = 'https://forms.gle/rqq2j2TURjjg6g8d7', MAIL = 'nilesh@hospitalityminds.com';
const INSTA = 'https://www.instagram.com/tripgyani', FB = 'https://www.facebook.com/TripgyaniIndian', YT = 'https://www.youtube.com/@TripGyani';
const cfg = require('./maps.js');

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => s.replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '').replace(/[,;:.\s–-]+$/, '') + '…';
const slugify = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';
const key = u => u.replace(UP, '');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const ICONS = {
  arrow: '<path d="M4 12h16M13 5l7 7-7 7"/>', back: '<path d="M20 12H4M11 5l-7 7 7 7"/>', down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>', close: '<path d="M5 5l14 14M19 5L5 19"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', tag: '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8" cy="8" r="1.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.700L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.700L12 17"/>',
  insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
  tube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.200l5 2.8-5 2.800z"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.500h6M7.5 16h4"/>',
  map: '<path d="M3 6l6-2.5 6 2.5 6-2.500V18l-6 2.500L9 18l-6 2.500zM9 3.500V18M15 6v14.5"/>', star: '<path d="M12 3.500l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.800l6-.800z"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.4-4 3-6 6.5-6s6.1 2 6.5 6M16 4.800a3.5 3.5 0 0 1 0 6.400M18 14.500c2 .8 3.2 2.6 3.5 5.5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>', hands: '<path d="M3 8l4-2 5 2 5-2 4 2v7l-3 1-5 4-6-4-4-1zM12 8l-3.5 3.500a1.5 1.5 0 0 0 2.2 2L13 11.500l4.5 4"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M8.5 8h7M8.5 11h7M9 8c5.5 0 5.5 6 0 6l5 4"/>', chart: '<path d="M4 4v16h16M7.5 15l4-4.5 3 2.500L20 7M20 7h-4M20 7v4"/>',
  brush: '<path d="M20 4c-6 2-10 6-11 9l2 2c3-1 7-5 9-11zM8.5 14c-2.5 0-3 2-3 3.500S4.5 20 3.5 20c5 1.2 8-.7 7.5-4"/>', chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  medal: '<circle cx="12" cy="14.5" r="6"/><path d="M8.5 9.500L5 3h5l2 4 2-4h5l-3.5 6.500M12 12l.9 1.7 1.9.3-1.4 1.3.4 1.9-1.8-.9-1.8.9.4-1.900L9.2 14l1.9-.300z"/>',
  bed: '<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M3 12h7"/><circle cx="6.5" cy="9.5" r="1.5"/>',
};
const SOLID = {
  play: '<path d="M7 4.500v15l13-7.500z"/>', plane: '<path d="M21.5 3.200c-.9-.9-2.5-.7-3.6.400L14.5 7 5 4.6 3.3 6.300l7.7 4.2-3.7 3.7-2.9-.5-1.2 1.2 3.6 2 2 3.6 1.2-1.2-.5-2.9 3.7-3.7 4.2 7.700L19.1 18.7 16.7 9.200l3.4-3.400c1.1-1.1 2.3-1.7 1.4-2.600z"/>',
  fb: '<path d="M14 21v-7.500h2.700l.5-3.300H14V8.200c0-1 .4-1.7 1.9-1.700h1.500V3.600A19 19 0 0 0 15.1 3.500c-2.5 0-4.1 1.5-4.1 4.200v2.500H8.200v3.300H11V21z"/>',
  x: '<path d="M4 4h4.700l3.9 5.300L17.2 4h2.400l-5.9 6.800L20.3 20h-4.700l-4.3-5.900L6.2 20H3.800l6.4-7.400zm3.5 1.7 9 12.600h1L8.6 5.700z"/>',
  wa: '<path d="M12 3a9 9 0 0 0-7.7 13.600L3 21l4.5-1.200A9 9 0 1 0 12 3zm4.6 12.300c-.2.6-1.2 1.1-1.7 1.1-1.9.2-6.4-2.2-7.1-5.6-.2-1.3.7-2.5 1.3-2.600h.600c.2 0 .4.1.5.400l.7 1.700c.1.2 0 .4-.7 1.2.9 1.7 2.2 2.5 3.3 3 .7-.9.8-1 1.1-.900l1.7.800c.3.2.4.4.3.900z"/>',
};
const ic = (n, c = '') => `<svg class="icon ${SOLID[n] ? 'solid ' : ''}${c}" viewBox="0 0 24 24" aria-hidden="true">${SOLID[n] || ICONS[n] || (() => { throw Error('icon ' + n); })()}</svg>`;

function img(src, alt, o = {}) {
  const k = key(src), m = D.images[k];
  if (!m) throw Error('Unknown image ' + src);
  const dir = k.slice(0, k.lastIndexOf('/') + 1);
  const max = o.max || 1600, set = m[2].filter(s => s[0] <= max).map(s => [s[0], UP + dir + s[1]]);
  if (m[0] <= max || !set.length) set.push([m[0], UP + k]);
  const pick = set[set.length - 1];
  const ss = set.length > 1 ? set.map(s => `${s[1]} ${s[0]}w`).join(', ') : '';
  const at = o.lazySrc ? `src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" data-src="${pick[1]}" data-srcset="${ss}"` : `src="${pick[1]}"${ss ? ` srcset="${ss}"` : ''}`;
  return `<img ${at}${ss ? ` sizes="${o.sizes || '100vw'}"` : ''} alt="${esc(alt)}" width="${m[0]}" height="${m[1]}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
const thumb = src => { const k = key(src), m = D.images[k], s = m[2].find(x => x[0] >= 150); return k.slice(0, k.lastIndexOf('/') + 1) + (s ? s[1] : k.split('/').pop()); };

/* ---------- data ---------- */
const S = D.states.sort((a, b) => a.name.localeCompare(b.name)), C = D.cities.filter(c => c.slug !== 'blog'), P = D.posts;
const page = Object.fromEntries([...S, ...C].map(x => [x.slug, x])), post = Object.fromEntries(P.map(p => [p.slug, p]));
C.forEach(c => { c.state = S.find(s => s.places.some(p => p.slug === c.slug)); c.img = (c.state && c.state.places.find(p => p.slug === c.slug).img); });
page.chakrata.state = page.uttarakhand; page.chakrata.img = UP + '2025/10/hills.jpeg';
page.allahabad.state = page.prayagraj.state = page['uttar-pradesh'];
page.allahabad.img = UP + '2025/11/Allahabad-Fort.webp'; page.prayagraj.img = UP + '2025/11/Allahabad-Prayagraj.webp';
C.forEach(c => { if (!c.img) throw Error('city image ' + c.slug); });
S.forEach(s => {
  s.short = s.name.replace('Jammu and Kashmir', 'Jammu & Kashmir');
  s.pics = s.places.filter(p => p.img).map(p => p.img);
  s.cover = cfg.cover[s.slug] ? UP + cfg.cover[s.slug] : s.pics[0] || null;
  s.places.forEach(p => { p.url = p.slug || cfg.placeStory[p.name] || null; if (p.url && !page[p.url] && !post[p.url]) throw Error('place link ' + p.url); });
});
P.forEach(p => {
  p.img = UP + (cfg.postImage[p.slug] || (() => { throw Error('no image for ' + p.slug); })());
  p.title = p.title.replace(/\s*[|–-]\s*(Trip\s?gyani|Recommended by Tripgyani\.?)\s*$/i, '').replace(/^TOP 10 THINGS TO DO IN VRINDAVAN$/, 'Top 10 Things to Do in Vrindavan').replace(/\.$/, '');
  p.cat = cfg.themes.find(t => p.cats.some(c => c[0] === t.slug && t.slug !== 'video-blog')) || cfg.themes.find(t => p.cats.some(c => c[0] === t.slug));
  p.label = p.cat ? p.cat.one : 'Travel Stories';
  p.ex = p.ex.replace(/^(Introduction:?|Overview:?)\s+/i, '').replace(/\s+([,.!?])/g, '$1');
  p.mins = Math.max(1, Math.round(p.words / 200));
  const d = p.date.split('-'); p.day = +d[2]; p.mon = MON[d[1] - 1]; p.nice = `${+d[2]} ${FULL[d[1] - 1]} ${d[0]}`;
});
const THEMES = cfg.themes.map(t => ({ ...t, posts: P.filter(p => p.cats.some(c => c[0] === t.slug)) }));
const spans = r => { const g = new Set(); r.forEach(([a, b]) => { for (let i = a; ; i = (i + 1) % 12) { g.add(i); if (i === b) break; } }); return g; };
/* Where a guide's sentence names its months, those win over the month pictures on the old page */
const SAYS = {
  goa: { good: [[10, 1]] }, 'andhra-pradesh': { good: [[10, 1]], bad: [[2, 8]] }, bihar: { good: [[9, 2]] },
  manipur: { good: [[9, 2]], bad: [[5, 8]] }, assam: { good: [[9, 3]], bad: [[5, 8]] }, chhattisgarh: { good: [[9, 2]], bad: [[2, 5]] },
  'arunachal-pradesh': { good: [[9, 2]], bad: [[6, 8]] }, sikkim: { good: [[2, 5], [9, 11]] }, nagaland: { bad: [[4, 8]] }, mizoram: { bad: [[4, 8]] },
};
S.forEach(s => Object.assign(s, SAYS[s.slug]));
const cal = s => { const g = spans(s.good), b = spans(s.bad); return MON.map((m, i) => { const k = g.has(i) && b.has(i) ? 'both' : g.has(i) ? 'good' : b.has(i) ? 'bad' : ''; const t = { both: 'end of the season', good: 'best time', bad: 'not recommended', '': 'in between' }[k]; return `<li${k ? ` class="${k}"` : ''}>${m}<span class="sr">: ${t}</span></li>`; }).join(''); };
const rng = r => r.map(([a, b]) => a === b ? FULL[a] : `${FULL[a]} to ${FULL[b]}`).join(', and ');
const KEY = '<ul class="key"><li style="--k:var(--peacock)">Best time</li><li style="--k:#f4c9bd">Not recommended</li></ul>';
const stops = r => (r.includes('|') ? r.split('|') : r.split(/\s*[-–]+\s*(?=\d+N\b|drop)/i)).map(x => x.trim().replace(/\s*[-–]\s*$/, '').replace(/\s*[-–]\s*(\d+N)/g, ' – $1').replace(/^drop pune/, 'Drop Pune')).filter(Boolean);

/* ---------- partials ---------- */
const head = (t, p = '', cls = '') => `<div class="head ${cls}" data-rise><div><h2 class="title">${t}</h2>${p ? `<p>${p}</p>` : ''}</div></div>`;
const railHead = (t, p, label) => `<div class="head split" data-rise><div><h2 class="title">${t}</h2>${p ? `<p>${p}</p>` : ''}</div><div class="rail-nav"><button class="round" type="button" data-prev aria-label="Previous ${label}">${ic('back')}</button><button class="round" type="button" data-next aria-label="Next ${label}">${ic('arrow')}</button></div></div>`;
const socials = `<ul class="social"><li><a href="${INSTA}" aria-label="Tripgyani on Instagram">${ic('insta')}</a></li><li><a href="${FB}" aria-label="Tripgyani on Facebook">${ic('fb')}</a></li><li><a href="${YT}" aria-label="Tripgyani on YouTube">${ic('tube')}</a></li></ul>`;
const dest = (b, p, o = {}) => {
  const inner = `${p.img ? img(p.img, p.name, { sizes: '(max-width: 560px) 50vw, 300px', max: 1024 }) : `<div class="blank">${ic('pin')}</div>`}<span class="tab"><span><strong>${esc(p.name)}</strong>${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</span></span>${p.url ? `<span class="notch br">${ic('arrow')}</span>` : ''}`;
  const at = `class="dest ${o.sq ? 'sq' : ''}"${o.attr || ''}`;
  return p.url ? `<a ${at} href="${b}${p.url}/">${inner}</a>` : `<div ${at}>${inner}</div>`;
};
const story = (b, p, h = 'h3', attr = '') => `<a class="story" href="${b}${p.slug}/"${attr}><div class="story-pic">${img(p.img, '', { sizes: '(max-width: 720px) 100vw, 410px', max: 1024 })}${p.yt.length ? `<span class="vid">${ic('play')}Video</span>` : ''}<span class="notch br">${ic('arrow')}</span></div><div class="story-body"><small>${esc(p.label)} <i>${p.nice}</i></small><${h}>${esc(p.title)}</${h}><p>${esc(p.ex)}</p></div></a>`;
const trip = (b, s, it, i, h = 'h3', showName = true) => `<article class="trip"><div class="trip-pic">${s.pics.length ? img(s.pics[i % s.pics.length], '', { sizes: '(max-width: 560px) 80vw, 380px', max: 1024 }) : ''}<span class="badge"${s.pics.length ? '' : ' style="position:static;width:fit-content;margin-top:1.5rem"'}>${ic('cal')}${esc(it.d)}</span></div><div class="trip-body"><${h}>${esc(showName ? s.short : `${s.short} in ${it.d.split('/')[1].trim().toLowerCase()}`)}</${h}><ul class="stops">${stops(it.r).map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn dark" href="${b}contact-us/?trip=${encodeURIComponent(`${s.short}, ${it.d}`)}">Contact us<span class="sr"> about ${esc(s.short)}, ${esc(it.d)}</span></a></div></article>`;
const faqs = (list) => `<div class="faq">${list.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}${ic('plus')}</summary><div>${a}</div></details>`).join('')}</div>`;
const crumbs = (b, list) => `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${b || './'}">Home</a></li>${list.map(([n, u], i) => i === list.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${b}${u}">${esc(n)}</a></li>`).join('')}</ol></nav>`;
const crumbLd = list => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', ''], ...list].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const faqLd = list => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
const ORG = { '@type': 'Organization', '@id': SITE + '#org', name: 'Tripgyani', url: SITE, logo: UP + '2025/07/tripgyani-png-logo.png', email: MAIL, telephone: '+91 9967333442', sameAs: [INSTA, FB, YT], address: { '@type': 'PostalAddress', streetAddress: '206, Star Plaza, Opposite Sanjay Restaurant, MG Road, Borivali East', addressLocality: 'Mumbai', addressCountry: 'IN' } };
const LOGO = `<img src="${UP}2025/07/tripgyani-png-logo.png" alt="Tripgyani" width="438" height="124">`;

const REGION = r => S.filter(s => cfg.region[s.slug] === r);
const REGIONS = ['North', 'West', 'Central', 'South', 'East', 'Northeast'];
S.forEach(s => { if (!REGIONS.includes(cfg.region[s.slug])) throw Error('region ' + s.slug); });

function header(b, cur) {
  const on = k => cur === k ? ' aria-current="page"' : '';
  const theme = THEMES.map(t => `<a href="${b}${t.url}/">${t.name}</a>`).join('');
  const link = (h, t, k) => `<li><a class="nav-link" href="${b}${h}"${on(k)}>${t}</a></li>`;
  return `<header class="top${cur === '404' ? ' solid' : ''}"><div class="bar">
<a class="brand" href="${b || './'}" aria-label="Tripgyani home">${LOGO}</a>
<nav class="nav" aria-label="Main"><ul>
<li><a class="nav-link" href="${b || './'}"${on('home')}>Home</a></li>
${link('indias-top-hotel-influencer-marketing-agency/', 'About', 'about')}
<li class="wide" data-menu><button class="nav-link" type="button" aria-expanded="false">Destinations${ic('down')}</button><div class="drop mega"><a class="mega-pic" href="${b}india/">${img(UP + '2025/11/Jaipur.webp', '', { sizes: '250px', max: 500 })}<span>See all of India</span></a><div class="mega-cols">${REGIONS.map(r => `<section><h3>${r}</h3>${REGION(r).map(s => `<a href="${b}${s.slug}/">${esc(s.short)}</a>`).join('')}</section>`).join('')}</div></div></li>
<li data-menu><button class="nav-link" type="button" aria-expanded="false">Themes${ic('down')}</button><div class="drop">${theme}</div></li>
${link('category/travel-tips/', 'Travel Tips', 'tips')}${link('blog/', 'Stories', 'blog')}${link('contact-us/', 'Contact', 'contact')}
</ul></nav>
<div class="tools"><button class="ico-btn" type="button" data-search aria-label="Search">${ic('search')}</button><a class="btn" href="${b}travel-influencer-marketing-community-collaboration/"${on('join')}>Join as Influencer</a><button class="ico-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><div><span></span><span></span><span></span></div></button></div>
</div></header>
<div class="shade"></div>
<aside class="drawer" id="drawer" aria-label="Menu"><div class="drawer-top"><a class="brand" href="${b || './'}">${LOGO}</a><button type="button" aria-label="Close menu">${ic('close')}</button></div>
<nav aria-label="Mobile"><a href="${b || './'}">Home</a><a href="${b}indias-top-hotel-influencer-marketing-agency/">About</a><details><summary>Destinations${ic('down')}</summary><div><a href="${b}india/"><strong>All of India</strong></a>${S.map(s => `<a href="${b}${s.slug}/">${esc(s.short)}</a>`).join('')}</div></details><details><summary>Themes${ic('down')}</summary><div>${theme}</div></details><a href="${b}blog/">Stories</a><a href="${b}travel-influencer-marketing-community-collaboration/">Join as Influencer</a><a href="${b}contact-us/">Contact</a></nav>
<ul class="contact"><li><a href="tel:+919967333442">${ic('phone')}+91 9967333442</a></li><li><a href="mailto:${MAIL}">${ic('mail')}${MAIL}</a></li></ul><div style="margin-top:1.5rem">${socials}</div></aside>`;
}
const footer = (b, strip) => `${strip ? `<section class="join-strip" aria-labelledby="js"><div class="wrap"><div class="in" data-rise><div><h2 class="big" id="js">Join Now!</h2><p>Share your travel stories, stay at our partner hotels and grow your page. Joining Tripgyani is free.</p></div><a class="btn dark" href="${b}travel-influencer-marketing-community-collaboration/">Join as Influencer${ic('arrow')}</a></div></div></section>` : ''}
<footer class="foot"><div class="wrap"><div class="foot-grid">
<div><a class="brand" href="${b || './'}">${LOGO}</a><p>Tripgyani is your ultimate destination for authentic travel content.</p>${socials}</div>
<div class="links"><h2>Quick Links</h2><ul><li><a href="${b}indias-top-hotel-influencer-marketing-agency/">About Us</a></li><li><a href="${b || './'}#faq">FAQ</a></li><li><a href="${b}blog/">Stories</a></li><li><a href="${b}contact-us/">Contact Us</a></li><li><a href="${b}travel-influencer-marketing-community-collaboration/">Join As Influencer</a></li></ul></div>
<div class="links"><h2>Destinations</h2><ul>${['maharashtra', 'rajasthan', 'gujarat', 'kerala', 'goa'].map(s => `<li><a href="${b}${s}/">${page[s].name}</a></li>`).join('')}<li><a href="${b}india/">All of India</a></li></ul></div>
<div class="links"><h2>Our Category</h2><ul>${THEMES.filter(t => t.slug !== 'medical').map(t => `<li><a href="${b}${t.url}/">${t.name}</a></li>`).join('')}</ul></div>
<div><h2>Talk to Us</h2><ul class="reach"><li><a class="tel" href="tel:+919967333442"><span class="dot">${ic('phone')}</span>+91 9967333442</a></li><li><a href="mailto:${MAIL}"><span class="dot">${ic('mail')}</span>${MAIL}</a></li><li><a href="https://maps.app.goo.gl/u1S6JY3rC8coh8Sa9"><span class="dot">${ic('pin')}</span>206, Star Plaza, Opposite Sanjay Restaurant, MG Road, Borivali East</a></li></ul></div>
</div>
<p class="legal">Copyright © ${new Date().getFullYear()}. All rights reserved. Tripgyani</p></div></footer>
<button class="to-top" type="button" aria-label="Back to top">${ic('up')}</button>
<dialog class="finder" aria-label="Search Tripgyani"><button class="finder-x" type="button" aria-label="Close search">${ic('close')}</button><div class="finder-in"><form class="finder-row">${ic('search')}<input type="search" placeholder="Where to?" aria-label="Search guides and stories" autocomplete="off"></form><p role="status"></p><ul></ul></div></dialog>`;

const FONTS = 'https://fonts.googleapis.com/css2?family=El+Messiri:wght@700&family=Karla:wght@400;500;700&display=swap';
const out = [];
function write(slug, o) {
  const depth = slug ? slug.split('/').length : 0, b = o.abs ? '/' : '../'.repeat(depth);
  const canon = SITE + (o.canon !== undefined ? o.canon : slug ? slug + '/' : '');
  const ld = { '@context': 'https://schema.org', '@graph': o.ld || [] };
  const css = ['base', 'layout', 'pages', ...(o.css || [])], js = ['main', ...(o.js || [])];
  const share = o.image || UP + '2025/10/Tripgyani-hampi-image-1.jpg';
  const html = `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(cut(o.desc, 158))}">
${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canon}">`}
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:site_name" content="Tripgyani">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(cut(o.desc, 158))}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${share}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#47143d">
<link rel="icon" href="${UP}2025/07/cropped-tripgyani-png-logo-32x32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${UP}2025/07/cropped-tripgyani-png-logo-180x180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
${css.map(c => `<link rel="stylesheet" href="${b}assets/css/${c}.css">`).join('\n')}
<script>document.documentElement.className = 'js'</script>
${js.map(j => `<script src="${b}assets/js/${j}.js" defer></script>`).join('\n')}
${ld['@graph'].length ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(b, o.nav)}
<main id="main">
${o.body(b)}
</main>
${footer(b, o.strip !== false)}
<script src="${b}assets/js/search.js" data-base="${b}"></script>
</body>
</html>
`;
  const file = path.join(ROOT, slug === '404' ? '404.html' : path.join(slug, 'index.html'));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!o.noindex && (o.canon === undefined)) out.push([canon, o.date]);
}

module.exports = { spans, stops, FULL, MON, fs, path, ROOT, D, S, C, P, THEMES, REGIONS, REGION, page, post, cfg, UP, SITE, FORM, MAIL, INSTA, YT, esc, plain, cut, slugify, ic, img, thumb, cal, rng, KEY, head, railHead, socials, dest, story, trip, faqs, crumbs, crumbLd, faqLd, ORG, write, out, key };
if (require.main === module) { require.cache[__filename] = module; require('./pages.js'); }
