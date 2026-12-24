/* Page templates. Loaded by build.js. */
'use strict';
const t = require('./build.js');
const { fs, path, ROOT, S, C, P, THEMES, REGIONS, REGION, page, post, cfg, UP, SITE, FORM, MAIL, YT, esc, plain, cut, slugify, ic, img, thumb, cal, rng, KEY, head, railHead, stops, spans, FULL, MON, socials, dest, story, trip, faqs, crumbs, crumbLd, faqLd, ORG, write, out } = t;
const JOIN = 'travel-influencer-marketing-community-collaboration', ABOUT = 'indias-top-hotel-influencer-marketing-agency';
const sCard = (s, sub) => ({ name: s.short, img: s.cover, url: s.slug, sub: sub || `${s.places.length} places to see` });
const strip = s => s.pics.slice(0, 4).map(p => img(p, '', { sizes: '25vw', eager: true })).join('');
const clip = p => ({ '@type': 'ImageObject', url: p });

/* ---------- Home ---------- */
const HERO = [
  ['karnataka', 'Karnataka', UP + '2025/10/Tripgyani-hampi-image-1.jpg', 'Stone chariots, royal cities and the quiet boulder hills of Hampi.'],
  ['kerala', 'Kerala', UP + '2025/11/kerla-Web-banner22222.webp', 'Slow boats, palm shade and tea hills in God’s Own Country.'],
  ['jammu-kashmir', 'Kashmir', UP + '2025/11/jammu-and-kashmir-Web-Banner-2.webp', 'Shikaras on Dal Lake and valleys that earn the word paradise.'],
  ['himachal-pradesh', 'Himachal', UP + '2025/11/Himachal-web-Banner-2.webp', 'Snow roads, pine ridges and villages at the edge of the map.'],
  ['odisha', 'Odisha', UP + '2025/12/Odisha-Banner2.webp', 'Carved temples, wide beaches and the lagoons of Chilika.'],
];
/* Skylines traced from the hero photos (% of the photo). Everything below the line stands in front of the place name.
   key: a colour filter that drops blue sky, for outlines too fine to trace (palms, temple finials). */
const SKY = {
  karnataka: { ar: 1.7778, fx: .62, wy: .37, tall: .265, line: '0 62.5,3 63.5,5.5 65.5,5.9 68,7.4 66,7.5 50,8.2 49,8.3 45,8.6 43.5,9.2 42.5,9.5 38.5,10.2 37,10.5 33.2,11.7 32.6,12 30.5,12.6 28.6,13.6 28.2,14.2 29.2,14.8 29.8,14.9 33.8,16 33.6,17.9 33.8,17.7 36,17.9 38.5,17.4 41.2,18.8 41,18.7 38,18.2 34.2,19.7 34.5,20.4 33.5,20.7 31,21.6 30,22.4 29.2,22.7 30,22.5 33,22.8 36,24 37.4,24.2 41.5,24.9 43,25 46.8,25.8 47.3,26 51.5,26.1 53.5,26.9 53.8,27.2 59.5,26.8 63.5,27.5 63.6,28 60,29.5 58.7,31 59.5,33 60,35.2 60.8,36 63.6,38 63.6,40 61.2,42 62,44.5 62.2,45 63.5,47.5 64,47.5 61.5,49.9 60,49.9 56,50.2 53,50.8 52,50.9 44.5,50 44,50 42.5,48.8 41.8,49.5 40.3,50 38.3,50.6 37.5,50.6 35.3,54 32.5,54.2 30,60 25.3,62.3 23.5,63.3 24.2,64.3 23.6,68 25.3,69.3 24.8,69.6 26,71.3 27,73 26.2,74 27,74.2 28.8,75.4 29,75.8 31.5,76.4 32.3,76.5 34,77.9 34.3,77.7 36.3,78.2 36.5,78.2 38.7,76.9 39,76.4 41.5,75.5 43,75.3 50.5,76.6 51.8,76.4 55.5,76.8 58.2,80 59.3,80.2 60,85 60.2,89 56.5,93 54,96 51,100 49' },
  kerala: { ar: 1.6667, fx: .5, wy: .39, tall: .365, drop: 6, key: 'sky-green', line: '0 38,10 38,14 40,20 39,27 42,38 42,45 39,55 39,64 44,71 44,76 42,80 42,84 44,88 48,92 48,94 42,100 40' },
  'jammu-kashmir': { ar: 1.6138, fx: .72, wy: .29, tall: .215, drop: 12, ink: 'var(--plum)', line: '0 21.5,5.4 21.2,10 22,13.9 24,18 23,21.2 24.6,27 24.2,30 24.5,33 22.1,36.3 21.2,40.5 23,50.5 26.2,51.9 24.7,57.5 25.6,61 22.5,64 21.7,67.9 18.5,71.4 19.2,76 19.2,79 21.7,83 22.2,87.2 25,91 25.8,95 28,100 28.4' },
  'himachal-pradesh': { ar: 1.6138, fx: .3, wy: .39, tall: .385, line: '0 40.6,1.2 40.8,4.2 42.5,4.2 37,5.8 36.2,7.1 37,7.3 40,6.6 44.5,8.5 44.5,9.6 42,11.6 43.9,12.7 41.2,13.9 41.4,14.5 42.7,17.1 43.3,17.4 34,17.9 32,18.8 31.5,19.7 31.7,20.3 33.3,20.8 39,21.2 42.7,23.1 41.4,26 39.2,28.5 40.4,33.2 40.7,38.6 39,43.2 39.3,47.8 38,52.5 37,57.1 34.6,59.8 32.5,63.3 32.5,66.4 29.6,72.1 29,76 26.5,78.7 24.8,81 25.5,83.3 24.2,84.5 25.5,87.6 25,90.7 22.7,94.1 22.2,98.8 24,100 24' },
  odisha: { ar: 1.6138, fx: .66, wy: .35, tall: .19, drop: 11, key: 'sky-red', line: '0 62,8 62,10 52,14 52,15 60,38 60,44 44,46 44,47.5 50,49 50,50 30,53 22,57 22,60 28,62 50,64 56,66 50,71 50,75 56,78 52,78 36,81 32,92 31,95 38,97 58,100 62' },
};
const below = l => `clip-path:polygon(${l.split(',').map(p => p.split(' ').map(n => n + '%').join(' ')).join(',')},100% 101%,0 101%)`;
const RIDGE = '0 36.5,5 37.5,10 37.5,15 37,20 39,25 39,32 39.5,38 38,41 37,46 36.6,50 36.2,53 36.2,57 37.2,62 38.5,67 40.5,70 41.8,76 41.2,83 42,90 41.2,95 42.6,100 43.2';
/* Itinerary stops: nights, name and, where the state guide has one, a photo of that very place */
const ALIAS = { cochin: 'kochi', 'north goa': 'baga', 'south goa': 'palolem', thanjavur: 'tanjore' };
const stopsOf = (s, it) => stops(it.r).map(x => {
  const nights = +(x.match(/(\d+)N\b/) || [])[1] || 0, name = x.replace(/\s*[–-]?\s*\d+N\b\s*/g, ' ').replace(/ Sightseeing/, '').replace(/\/ /, ' / ').trim();
  const bare = name.toLowerCase().replace(/^(pick up( from)?|drop( at)?) /, ''), first = (ALIAS[bare] || bare).split(/[ (,]/)[0];
  const p = /^drop/i.test(name) ? null : s.places.find(q => q.img && q.name.toLowerCase().split(/[ (,]/)[0] === first) || (/^drop/i.test(name) ? null : s.places.find(q => q.img && q.name.toLowerCase().includes(first)));
  return { nights, name, img: p && p.img };
});
const road = (b, s, it, on) => { const st = stopsOf(s, it), n = st.length, y = i => i % 2 ? 236 : 188, x = i => i * 100 + 50;
  let d = `M0 188H50`; for (let i = 1; i < n; i++) d += `C${x(i) - 50} ${y(i - 1)} ${x(i) - 50} ${y(i)} ${x(i)} ${y(i)}`; d += `C${n * 100 - 25} ${y(n - 1)} ${n * 100 - 25} 188 ${n * 100} 188`;
  return `<div class="route"${on ? '' : ' hidden'}><svg viewBox="0 0 ${n * 100} 340" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/><path d="${d}"/></svg><ol style="--n:${n}">${st.map((q, i) => `<li style="--i:${i};--y:${y(i)}px">${q.img ? `<span class="shot-at">${img(q.img, '', { sizes: '230px', max: 768 })}</span>` : ''}<i></i><strong>${esc(q.name)}</strong>${q.nights ? `<small>${q.nights} night${q.nights > 1 ? 's' : ''}</small>` : ''}</li>`).join('')}</ol><div class="route-foot"><b>${esc(it.d)}</b><a class="btn dark" href="${b}contact-us/?trip=${encodeURIComponent(`${s.short}, ${it.d}`)}">Ask about this trip${ic('arrow')}</a></div></div>`; };
/* State collages lose their white paper; two need a stronger setting */
const paper = s => `url(#paper${['gujarat', 'uttarakhand'].includes(s.slug) ? '2' : ''})`;
const FAQ = [
  ['What is Tripgyani?', '<p>India’s leading community of travel influencers. Bloggers, creators and storytellers share their travel tips, news and journeys here.</p>'],
  ['Can I book a trip here?', '<p>No, we don’t take bookings. We publish travel guides, news, tips and stories from creators.</p>'],
  ['Who is behind Tripgyani?', '<p>A community of travel creators, explorers and content curators who share real stories from the road.</p>'],
  ['How can you help me plan a trip?', '<p>With itineraries, travel tips, festival guides and ideas on where to go next.</p>'],
  ['Can I share my own travel story?', '<p>Yes, please do. Contact us through our collaboration page to get featured.</p>'],
  ['How do I join as a creator?', '<p>Fill in the Join as Influencer form. If your content is a good fit, we’ll get in touch.</p>'],
  ['I’m a small creator. Can I still join?', '<p>Yes. You need an Instagram account that is at least 1 year old, 5,000 or more followers, and a love of making travel content.</p>'],
  ['What do creators get?', '<ul><li>More reach, with features on our platforms</li><li>Chances to work with brands</li><li>A part in viral campaigns</li></ul>'],
  ['Do you work with travel brands?', '<p>Yes. We run influencer campaigns with travel companies, hotels, airlines, tourism boards and lifestyle brands.</p>'],
  ['How can my brand work with you?', '<p>Visit our Collaborate with Us page, or email us your campaign goals.</p>'],
];
const PICK = ['maharashtra', 'rajasthan', 'himachal-pradesh', 'gujarat', 'punjab', 'uttarakhand', 'odisha', 'tamil-nadu', 'andhra-pradesh', 'karnataka', 'madhya-pradesh', 'assam', 'nagaland', 'goa'].map(k => page[k]);
const pickText = s => cut(plain(s.intro[0]), 230);
const small = u => UP + (() => { const k = t.key(u), m = t.D.images[k], z = m[2].filter(x => x[0] <= 1024).pop(); return z && z[0] >= 500 ? k.slice(0, k.lastIndexOf('/') + 1) + z[1] : k; })();
const TRIPS = [['rajasthan', 1], ['kerala', 4], ['jammu-kashmir', 0], ['meghalaya', 1], ['goa', 1], ['tamil-nadu', 1], ['odisha', 1], ['madhya-pradesh', 1]];
const cityCount = C.length, videoCount = P.filter(p => p.yt.length).length;

write('', {
  nav: 'home', css: ['home'], js: ['sliders'], strip: false,
  title: 'Best Travel News Channel & Influencer Marketing Agency In India | Tripgyani',
  desc: 'India travel guides, itineraries and stories from Tripgyani, plus influencer marketing that connects hotels and travel brands with top creators.',
  ld: [ORG, { '@type': 'WebSite', url: SITE, name: 'Tripgyani' }, faqLd(FAQ)],
  body: b => {
    const F = PICK[0], NOW = 11;
    const months = S.map(s => { const bad = spans(s.bad); return [...spans(s.good)].filter(m => !bad.has(m)); });
    const count = m => months.filter(x => x.includes(m)).length;
    const sum = k => S.reduce((n, s) => n + s[k].length, 0);
    const stat = (n, l, x = '') => `<div class="stat"><strong data-count-up>${n}${x}</strong><span>${l}</span></div>`;
    const WHAT = [
      ['blog', 'Travel News', 'Trends, updates and stories on popular and hidden destinations.', '2025/07/couple-traveling-by-train.jpg'],
      ['india', 'Travel Guides', `Seasons, routes and must-visit places for ${S.length} states of India.`, '2025/11/Jaipur.webp'],
      [JOIN, 'Influencer Marketing', 'We match hotels and travel brands with travel influencers and bloggers.', '2025/10/Tripgyani-3rd-image.jpg'],
    ];
    const scene = (h, i) => { const k = SKY[h[0]], o = { sizes: '(max-width: 760px) 180vw, 100vw', max: 2048, eager: !i, lazySrc: !!i };
      return `<div class="scene${i ? '' : ' on'}" style="--ar:${k.ar};--fx:${k.fx};--wide:${k.wy};--tall:${k.tall};--len:${h[1].length};--drop:${k.drop || 0}${k.ink ? `;--word:${k.ink}` : ''}"><div class="view">${img(h[2], '', o)}${k.drop ? img(h[2], '', o).replace('<img ', '<img class="flip" ') : ''}</div><b class="word" aria-hidden="true">${h[1]}</b><div class="view fore">${img(h[2], '', o).replace('<img ', `<img style="${below(k.line)}" `)}${k.key ? img(h[2], '', o).replace('<img ', `<img style="filter:url(#${k.key})" `) : ''}</div></div>`; };
    const wall = S.map((s, i) => { const seen = new Set(), p = [[s.short, s.cover], ...s.places.map(x => [x.name, x.img])].filter(x => x[1] && !seen.has(x[1]) && seen.add(x[1])).slice(0, 7).map(x => [plain(x[0]).split('(')[0].trim(), small(x[1]).replace(UP, '')]); return { n: s.short, u: b + s.slug + '/', m: months[i], p }; });
    const five = [1, 3, 0, 4, 2].map(k => THEMES[k]);
    const big = x => /beach/i.test(x.name) ? page.goa.cover : x.img;
    const steps = [['Fill the form', 'Tell us about your page. There is no joining fee.', '2025/07/couple-traveling-by-train.jpg'], ['Collaborate with us', 'Make one video with Tripgyani so we can check your engagement.', '2025/10/Tripgyani-3rd-image.jpg'], ['Get recommended', 'We suggest your profile to our partner hotels for paid or barter stays.', '2025/11/kerla-Web-banner22222.webp']];
    return `<section class="hero" data-hero><svg width="0" height="0" aria-hidden="true"><filter id="sky-green" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 1 5 -6 0 .2"/></filter><filter id="sky-red" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 8 0 -8 0 .1"/></filter></svg>
<div class="scenes">${HERO.map(scene).join('')}</div>
<div class="wrap hero-in"><div class="hero-copy"><h1>Tripgyani: India’s Travel News Platform &amp; Influencer Marketing Agency</h1><p class="slogan" data-words>Travel ki asli duniya</p><div class="btn-row"><a class="btn" href="#season">Find where to go${ic('arrow')}</a><button class="btn glass" type="button" data-search>${ic('search')}Search</button></div></div>
<div class="places"><a class="here" href="${b}${HERO[0][0]}/"><span>${HERO[0][3]}</span>${ic('arrow')}</a><div class="tabs" role="group" aria-label="Choose a place">${HERO.map((h, i) => `<button type="button" aria-pressed="${!i}" data-href="${b}${h[0]}/" data-line="${esc(h[3])}">${h[1]}</button>`).join('')}<button class="hold" type="button" aria-label="Pause the slideshow"><i></i></button></div></div></div></section>

<section class="season winter" id="season" data-season><div class="wrap season-top"><h2 class="title" data-rise>Where to go in <em data-month>${FULL[NOW]}</em></h2><p data-tally aria-live="polite"><b>${count(NOW)} states</b> are in their best months.</p><div class="arrows"><button type="button" data-turn="1" aria-label="Previous states">${ic('arrow')}</button><button type="button" data-turn="-1" aria-label="More states">${ic('arrow')}</button></div></div>
<div class="wrap months" role="group" aria-label="Month of travel">${MON.map((m, i) => `<button type="button" aria-pressed="${i === NOW}" data-full="${FULL[i]}"><span aria-hidden="true">${m}</span><small aria-hidden="true">${count(i)}<i> states</i></small><span class="sr">${FULL[i]}, ${count(i)} states</span></button>`).join('')}</div>
<div class="wall"><div class="ring"></div></div>
<script type="application/json" id="wall-data">${JSON.stringify(wall).replace(/</g, '\\u003c')}</script></section>

<section class="ridge"><h2 data-rise>Stay informed, <em>stay inspired</em></h2>
<div class="hills" style="${below(RIDGE)}">${img(UP + '2025/10/4277.webp', '', { sizes: '(max-width: 760px) 200vw, 100vw', max: 1536 })}</div>
<div class="wrap ridge-in"><div><p class="lead">Welcome to Tripgyani, your ultimate destination for the best travel news channel that keeps you updated with the latest trends, news, and expert insights from the world of travel. Whether you’re a seasoned traveler or just starting your journey, Tripgyani has everything you need to stay informed and inspired.</p></div>
<div class="ridge-play"><button class="play" type="button" data-yt="IaDjiiw97eM" aria-label="Play the Tripgyani video">${ic('play')}</button><button class="again" type="button" data-yt="1wcOShirUZY">Watch another video</button></div>
<div><p>We provide comprehensive coverage of the travel industry, offering the latest news on popular and hidden destinations, travel tips, and guides to make your travels more enjoyable. Our content covers the newest trends in the travel world, including insights on sustainable tourism, adventure travel, and the ever-changing hotel industry.</p><p class="more"><a href="${b}${ABOUT}/">About Tripgyani${ic('arrow')}</a></p></div>
<div class="tally">${stat(sum('places'), 'Places to see')}${stat(sum('itins'), 'Itineraries')}${stat(videoCount, 'Video stories')}${stat(20, 'Extra reach on collabs', '%')}</div></div></section>

<section class="atlas" data-pick><svg width="0" height="0" aria-hidden="true">${[['', 19], ['2', 17.4]].map(p => `<filter id="paper${p[0]}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -6.67 -6.67 -6.67 1 ${p[1]}"/><feComposite operator="in" in2="SourceGraphic" result="k"/><feMorphology operator="erode" radius="1.6"/><feMorphology operator="dilate" radius="2.4" result="m"/><feComposite in="k" in2="m" operator="in"/></filter>`).join('')}</svg>
<b class="atlas-word" aria-hidden="true" style="--len:${F.short.length}">${esc(F.short)}</b>
<div class="wrap"><h2>Choose a state, see it whole</h2><div class="atlas-in" aria-live="polite"><div class="atlas-txt"><h3 class="name">${esc(F.short)}</h3><p data-text>${esc(pickText(F))}</p></div>
<div class="pick-map"><img src="${small(F.map)}" alt="Photo collage in the shape of ${esc(F.short)}" width="500" height="450" loading="lazy" decoding="async" style="filter:${paper(F)}"></div>
<div class="atlas-when"><ul class="cal mini">${cal(F)}</ul>${KEY.replace('var(--peacock)', 'var(--marigold)')}<a class="btn" href="${b}${F.slug}/"><span>Open the ${esc(F.short)} guide</span>${ic('arrow')}</a></div></div>
<div class="pick-list" role="group" aria-label="States">${PICK.map((s, i) => `<button type="button" aria-pressed="${!i}">${esc(s.short)}</button>`).join('')}</div></div>
<script type="application/json" id="pick-data">${JSON.stringify(PICK.map(s => ({ n: s.short, t: pickText(s), c: cal(s), m: small(s.map), u: `${b}${s.slug}/`, f: paper(s) }))).replace(/</g, '\\u003c')}</script></section>

<section class="themes"><h2>Get inspired with every story</h2>
<div class="mosaic" data-mosaic>${[five.slice(0, 3), five.slice(3)].map((set, r) => `<div class="course">${set.map((x, i) => `<a class="tile${r + i ? '' : ' on'}" href="${b}${x.url}/">${img(big(x), '', { sizes: '(max-width: 760px) 100vw, 55vw', max: 1536 })}<span class="says"><strong>${x.name}</strong><span>${x.posts.length} stories</span></span></a>`).join('')}</div>`).join('')}</div></section>

<section class="best"><div class="wrap"><h2 data-rise>What we do <em>best</em></h2></div>
<div class="blades">${WHAT.map((w, i) => `<a class="blade c${i + 1}" href="${b}${w[0]}/">${i === 1 ? img(page.rajasthan.cover, '', { sizes: '(max-width: 760px) 100vw, 50vw', max: 1536 }) : img(UP + w[3], '', { sizes: '(max-width: 760px) 100vw, 50vw', max: 1536 })}<div><h3>${w[1]}</h3><p>${w[2]}</p></div></a>`).join('')}</div></section>

<section class="roads" data-roads><div class="wrap"><h2 class="grand" data-rise>Popular <em>itineraries</em></h2><p class="roads-sub">Night-by-night routes from our state guides. Ask us about any of them.</p>
<div class="road-tabs" role="group" aria-label="Itineraries">${TRIPS.map(([k], i) => `<button type="button" aria-pressed="${!i}">${esc(page[k].short)}</button>`).join('')}</div>
${TRIPS.map(([k, i], n) => road(b, page[k], page[k].itins[i], !n)).join('')}</div></section>

<section class="join" data-join><div class="wrap"><div class="join-txt"><h2 data-words>Join us in 3 easy steps</h2><p>We’re all about sharing authentic experiences with fellow travellers. As an influencer, you’ll enjoy perks like complimentary stays at hotels and exclusive access to amazing destinations.</p>
<ol>${steps.map((x, i) => `<li class="${i ? '' : 'on'}"><h3><button type="button" aria-pressed="${!i}">${x[0]}</button></h3><p>${x[1]}</p></li>`).join('')}</ol>
<div class="btn-row"><a class="btn dark" href="${FORM}">Join Now${ic('arrow')}</a><a class="plain" href="${b}${JOIN}/">See the benefits</a></div></div>
<div class="phones" aria-hidden="true">${steps.map((x, i) => `<div class="phone" data-at="${i}">${img(UP + x[2], '', { sizes: '420px', max: 1024 })}<span class="bars">${[0, 1, 2].map(k => `<i class="${k <= i ? 'f' : ''}"></i>`).join('')}</span><b>${i + 1}</b><strong>${x[0]}</strong></div>`).join('')}</div></div></section>

<section class="post" data-enter><div class="wrap"><h2 class="grand">Explore the <em>latest stories</em></h2><p class="more"><a href="${b}blog/">See all stories${ic('arrow')}</a></p></div>
<div class="cards">${P.slice(0, 6).map((p, i) => { const [d, m, y] = p.nice.split(' '); return `<a href="${b}${p.slug}/" style="--i:${i};--t:${[-2.4, 1.6, -1.1, 1.9, -1.5, 2.3][i]}deg"><span class="front">${img(p.img, '', { sizes: '320px', max: 768 })}</span><span class="back"><span class="mark"><b>${d}</b>${m.slice(0, 3)}<br>${y}</span><span class="stamp" aria-hidden="true">${ic('pin')}</span><h3>${esc(p.title)}</h3></span></a>`; }).join('')}</div></section>

<section class="ask" id="faq" data-ask data-enter><div class="ask-pic">${img(UP + '2025/07/woman-with-amazing-view-of-padar-island-in-komodo-national-park-indonesia-enjoying-tropical.jpg', '', { sizes: '(max-width: 760px) 160vw, (max-width: 980px) 100vw, 68vw', max: 1536 })}<div><h2>New here? <span>Ask away.</span></h2><a class="btn" href="${b}contact-us/">Send us a question${ic('arrow')}</a></div></div>
<div class="faq">${FAQ.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(q)}${ic('plus')}</summary><div>${a}</div></details>`).join('')}</div></section>`;
  },
});

/* ---------- India ---------- */
write('india', {
  title: 'India Travel Guide: States, Best Time & Top Places | Tripgyani', desc: 'Browse Tripgyani’s travel guides to every corner of India. Find the best time to visit, itineraries and top places in 29 states.', image: UP + '2025/11/Jaipur.webp',
  ld: [crumbLd([['India', 'india/']])],
  body: b => `<section class="page-hero has"><div class="bg">${img(UP + '2025/10/Tripgyani-hampi-image-1.jpg', '', { eager: true, max: 2048 })}</div><div class="wrap">${crumbs(b, [['India', '']])}<h1 class="script">India</h1><p class="lede">Your gateway to travel news and updates.</p></div></section>
<section class="sec white"><div class="wrap about-grid"><div class="txt" data-rise><h2 class="title">Bharat, the <em>spiritual capital</em> of the world</h2><p>India, also known as Bharat, is a land of unparalleled beauty and diversity. From the majestic mountains of Kashmir to the pristine beaches of the Andaman Islands, India offers an incredible array of experiences for every traveler. In 2023 alone, nearly 9.3 million foreign tourists visited India, drawn by its rich culture, history, and natural beauty across the country. You always have something to see in India throughout the year.</p><p>At <strong>TripGyani</strong>, we recommend some of the most stunning places and activities across India for every season. Whether you seek adventure, tranquility, or cultural immersion, we are here to guide you with all our experience. Feel free to ask for personalized recommendations tailored to your preferences.</p><div class="btn-row"><a class="btn dark" href="${b}contact-us/">Ask for a recommendation${ic('arrow')}</a></div></div><div class="duo" data-rise>${img(UP + '2025/11/Agra.webp', 'Aerial view of the Taj Mahal and Agra', { sizes: '300px' })}${img(UP + '2025/11/Kumarakom.webp', 'Houseboat among palms in Kumarakom', { sizes: '300px' })}</div></div></section>
<section class="sec petal"><div class="wrap">${head('Top places to see in <em>India</em>', 'Loved by millions of travelers.', 'mid')}
<div class="chips" role="group" aria-label="Region" style="justify-content:center;margin-bottom:2rem"><button class="chip" type="button" data-region="" aria-pressed="true">All</button>${REGIONS.map(r => `<button class="chip" type="button" data-region="${r}" aria-pressed="false">${r}</button>`).join('')}</div>
<div class="grid4" data-stagger>${[...S.map(s => [sCard(s), cfg.region[s.slug]]), [{ name: 'Delhi', url: 'delhi', img: post.delhi.img, sub: 'Read the story' }, 'North']].sort((a, b) => a[0].name.localeCompare(b[0].name)).map(([c, r]) => dest(b, c, { attr: ` data-in="${r}"` })).join('')}</div></div></section>`,
});

/* ---------- States ---------- */
S.forEach(s => {
  const u = s.slug + '/', bn = cfg.banner[s.slug], long = s.short.length > 11, h = esc(s.heading.replace(/\.$/, ''));
  const rel = P.filter(p => { const x = (p.title + ' ' + p.slug.replace(/-/g, ' ')).toLowerCase(); return s.places.some(q => q.url === p.slug) || [s.name, ...s.places.map(q => q.name.split(/[ (,]/)[0])].some(n => n.length > 4 && !['mount', 'north', 'south', 'temple'].includes(n.toLowerCase()) && new RegExp(`\\b${n.toLowerCase().replace(/[^\w ]/g, '.')}\\b`).test(x)); }).slice(0, 3);
  const desc = `Plan a trip to ${s.name}: best time to visit (${rng(s.good)}), ${s.itins.length} itineraries and ${s.places.length} top places including ${s.places.slice(0, 3).map(p => p.name).join(', ')}.`;
  const picture = s.map ? `<div class="collage" data-rise>${img(s.map, `Photo collage in the shape of ${s.name}`, { sizes: '(max-width: 980px) 90vw, 500px', max: 1024 })}</div>` : s.pics.length > 1 ? `<div class="duo" data-rise>${s.pics.slice(0, 2).map(p => img(p, s.places.find(q => q.img === p).name, { sizes: '300px' })).join('')}</div>` : '';
  write(s.slug, {
    js: ['sliders'], title: `${s.name} Travel Guide: Places, Best Time & Itineraries | Tripgyani`, desc, image: bn ? UP + bn : s.cover || undefined,
    ld: [crumbLd([['India', 'india/'], [s.name, u]]), { '@type': 'TouristDestination', name: s.name, description: cut(plain(s.intro[0]), 300), url: SITE + u, includesAttraction: s.places.map(p => ({ '@type': 'TouristAttraction', name: p.name })) }],
    body: b => `<section class="page-hero${bn || s.pics.length ? ' has' : ''}">${bn ? `<div class="bg">${img(UP + bn, '', { eager: true })}</div>` : s.pics.length ? `<div class="bg strip">${strip(s)}</div>` : ''}<div class="wrap">${crumbs(b, [['India', 'india/'], [s.short, '']])}<h1 class="script${long ? ' long' : ''}">${esc(s.short)}</h1><p class="lede">Best time to visit: ${rng(s.good)}.</p></div></section>
<nav class="jump" data-spy aria-label="On this page"><div class="wrap"><ul><li><a href="#about">Information</a></li><li><a href="#when">Best Time to Visit</a></li><li><a href="#routes">Itinerary</a></li><li><a href="#places">Top Places</a></li></ul></div></nav>
<section class="sec white" id="about"><div class="wrap ${picture ? 'about-grid' : ''}"><div class="txt" data-rise><h2 class="title">${h}</h2>${s.intro.join('')}<div class="btn-row"><a class="btn dark" href="#places">See the places${ic('arrow')}</a></div></div>${picture}</div></section>
<section class="sec plum" id="when"><div class="wrap">${head(`When to visit <em>${esc(s.short)}</em>`, 'As recommended by Tripgyani.')}<div class="when" data-rise><ul class="cal">${cal(s)}</ul>${KEY}<div class="when-two"><div><h3>Go: ${rng(s.good)}</h3>${s.best.join('')}</div><div><h3>Skip: ${rng(s.bad)}</h3>${s.avoid.join('').replace(/<p>the worst/, '<p>This is the worst').replace(/<p>Is not/, '<p>This is not')}</div></div></div></div></section>
<section class="sec petal" id="routes" data-rail><div class="wrap">${railHead(`Best itineraries for <em>${esc(s.short)}</em>`, s.slug === 'kerala' ? plain(s.note[0]) : 'Packages as recommended by Tripgyani. Tell us your dates and we’ll help you plan.', 'itineraries')}<div class="rail" style="--w:350px">${s.itins.map((it, i) => trip(b, s, it, i, 'h3', false)).join('')}</div></div></section>
<section class="sec white" id="places"><div class="wrap">${head(`Top places to see in <em>${esc(s.short)}</em>`, '', 'mid')}<div class="grid4" data-stagger>${s.places.map(p => dest(b, { ...p, sub: p.url ? (page[p.url] ? 'Open the city guide' : 'Read the story') : '' }, { sq: true })).join('')}</div></div></section>
${rel.length ? `<section class="sec petal"><div class="wrap">${head(`Stories from <em>${esc(s.short)}</em>`)}<div class="grid3" data-stagger>${rel.map(p => story(b, p)).join('')}</div></div></section>` : ''}`,
  });
});

/* ---------- Cities ---------- */
const fact = h => h.replace(/<p><strong>((?:Entry|Best|Ideal|Timing|Opening|With sunset|Mornings|Winter|Sunset)[^<]*)<\/strong>([^<]{0,60})<\/p>/gi, '<p class="fact">$1$2</p>');
C.forEach(c => {
  const u = c.slug + '/', st = c.state, long = c.name.length > 11, used = {};
  c.places.forEach(p => { let id = slugify(p.name); used[id] = (used[id] || 0) + 1; p.id = used[id] > 1 ? id + used[id] : id; });
  const more = st.places.filter(p => p.url && page[p.url] && p.url !== c.slug).slice(0, 8);
  write(c.slug, {
    js: ['sliders'], title: `${c.name}: ${c.places.length} Must-Visit Places | Tripgyani`, desc: cut(plain(c.intro[0]), 158), image: c.img,
    ld: [crumbLd([['India', 'india/'], [st.name, st.slug + '/'], [c.name, u]]), { '@type': 'TouristDestination', name: c.name, url: SITE + u, image: c.img, includesAttraction: c.places.map(p => ({ '@type': 'TouristAttraction', name: p.name })) }],
    body: b => `<section class="page-hero city-hero"><div class="wrap"><div class="words">${crumbs(b, [['India', 'india/'], [st.short, st.slug + '/'], [c.name, '']])}<h1 class="script${long ? ' long' : ''}"${long ? ' style="white-space:normal"' : ''}>${esc(c.name)}</h1><p class="lede">${c.places.length} must-visit places in ${esc(c.name)}, picked by Tripgyani.</p></div><div class="shot">${img(c.img, c.name, { eager: true, sizes: '(max-width: 760px) 340px, 470px', max: 1024 })}<a class="notch bl" href="${b}${st.slug}/">${ic('pin')}${esc(st.short)}</a></div></div></section>
<section class="sec white"><div class="wrap two"><div><div class="lead">${c.intro.join('')}</div>${c.best.length ? `<div class="box" style="margin-top:2rem"><h2>Best time to visit</h2>${c.best.join('')}</div>` : ''}
<h2 class="title" style="margin-top:2rem">Must-visit places in <em>${esc(c.name)}</em></h2><ol class="sights">${c.places.map(p => `<li id="${p.id}"><h3>${esc(p.name)}</h3>${p.img ? img(p.img, p.name, { sizes: '(max-width: 980px) 100vw, 780px', max: 1024 }) : ''}${fact(p.html)}</li>`).join('')}</ol></div>
<aside class="side"><nav class="box toc" data-spy aria-label="Places in ${esc(c.name)}"><h2>In this guide</h2><ol>${c.places.map(p => `<li><a href="#${p.id}">${esc(p.name)}</a></li>`).join('')}</ol></nav><div class="box ask"><h2>Planning ${esc(c.name)}?</h2><p>Tell us your dates and we’ll share recommendations.</p><a class="btn" href="${b}contact-us/?trip=${encodeURIComponent(c.name)}">Contact Us</a></div></aside></div></section>
${more.length ? `<section class="sec petal" data-rail><div class="wrap">${railHead(`More in <em>${esc(st.short)}</em>`, '', 'places')}<div class="rail" style="--w:270px">${more.map(p => dest(b, p)).join('')}</div></div></section>` : ''}`,
  });
});

/* ---------- Stories ---------- */
P.forEach((p, i) => {
  const u = p.slug + '/', toc = [], used = {};
  const html = p.html.replace(/<(h[23])>(.*?)<\/\1>/g, (_, h, x) => { const n = plain(x); let id = slugify(n).slice(0, 60); used[id] = (used[id] || 0) + 1; if (used[id] > 1) id += '-' + used[id]; toc.push([id, n]); return `<${h} id="${id}">${x}</${h}>`; }).replace(/<img src="([^"]+)">/g, (_, s) => s === p.img ? '' : img(s, '', { sizes: '740px', max: 1024 }));
  const rel = P.filter(q => q !== p && q.cats.some(c => p.cats.some(d => d[0] === c[0] && !['uncategorized', 'video-blog'].includes(c[0])))).concat(P.filter(q => q !== p && q.label === p.label), P).filter((q, k, a) => q !== p && a.indexOf(q) === k).slice(0, 3);
  const prev = P[i - 1], next = P[i + 1], cat = p.cat, url = encodeURIComponent(SITE + u), ti = encodeURIComponent(p.title);
  write(p.slug, {
    nav: 'blog', type: 'article', date: p.date, title: `${cut(p.title, 60)} | Tripgyani`, desc: p.ex, image: p.img,
    ld: [crumbLd([['Stories', 'blog/'], [p.title, u]]), { '@type': 'BlogPosting', headline: p.title, datePublished: p.date, image: clip(p.img), mainEntityOfPage: SITE + u, author: { '@id': SITE + '#org' }, publisher: { '@id': SITE + '#org' } }, ORG],
    body: b => `<div class="read-bar" aria-hidden="true"></div><section class="page-hero post-hero"><div class="wrap">${crumbs(b, [['Stories', 'blog/'], ...(cat ? [[cat.name, cat.url + '/']] : []), [cut(p.title, 40), '']])}<h1${p.title.length > 60 ? ' style="font-size:clamp(1.9rem,4vw,3.1rem);max-width:24em"' : ''}>${esc(p.title)}</h1><ul class="metas"><li>${ic('cal')}<time datetime="${p.date}">${p.nice}</time></li><li>${ic('clock')}${p.mins} min read</li><li>${ic('tag')}${esc(p.label)}</li></ul></div></section>
<div class="wrap post-card"><div class="post-pic${p.yt.length ? ' video' : ''}">${img(p.img, '', { eager: true, sizes: '(max-width: 1300px) 100vw, 1280px' })}${p.yt.length ? `<button class="play" type="button" data-inline data-yt="${p.yt[0]}" aria-label="Play video: ${esc(p.title)}">${ic('play')}</button>` : ''}</div></div>
<section class="sec white" style="padding-top:clamp(2.5rem,5vw,4rem)"><div class="wrap two"><div><article class="prose">${html}</article>
<div class="share"><strong>Share</strong><a class="round" href="https://wa.me/?text=${ti}%20${url}" aria-label="Share on WhatsApp">${ic('wa')}</a><a class="round" href="https://www.facebook.com/sharer/sharer.php?u=${url}" aria-label="Share on Facebook">${ic('fb')}</a><a class="round" href="https://twitter.com/intent/tweet?url=${url}&amp;text=${ti}" aria-label="Share on X">${ic('x')}</a><button class="round" type="button" data-copy="${SITE + u}" aria-label="Copy link">${ic('link')}</button><span class="note" role="status"></span></div>
<nav class="nextprev" aria-label="More stories">${prev ? `<a href="${b}${prev.slug}/"><small>Newer</small><strong>${esc(prev.title)}</strong></a>` : ''}${next ? `<a href="${b}${next.slug}/"><small>Older</small><strong>${esc(next.title)}</strong></a>` : ''}</nav></div>
<aside class="side">${toc.length > 2 ? `<nav class="box toc" data-spy aria-label="On this page"><h2>In this story</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${esc(cut(n, 70))}</a></li>`).join('')}</ol></nav>` : ''}<div class="box ask"><h2>Travel and create?</h2><p>Join Tripgyani for free and get stays, reach and paid collaborations.</p><a class="btn" href="${b}${JOIN}/">Join as Influencer</a></div></aside></div></section>
<section class="sec petal"><div class="wrap">${head('Keep <em>reading</em>')}<div class="grid3" data-stagger>${rel.map(q => story(b, q)).join('')}</div></div></section>`,
  });
});

/* ---------- Listings ---------- */
const listing = (b, posts, extra = '') => `${extra}<p class="sr" role="status" data-count></p><div class="grid3" data-list>${posts.map(p => story(b, p, 'h2', ` data-cats="${p.cats.map(c => c[0]).join(' ')}"`)).join('')}</div><p class="none" hidden>No stories match. Try another word or theme.</p><div class="btn-row mid"><button class="btn dark" type="button" data-more hidden>Show more stories</button></div>`;
const find = `<label class="field-in">${ic('search')}<span class="sr">Search stories</span><input type="search" data-find placeholder="Search stories"></label>`;
write('blog', {
  nav: 'blog', title: 'Travel Stories, News & Tips from India | Tripgyani', desc: `Read ${P.length} travel stories from Tripgyani: beaches, temples, hill stations, hotel reviews, travel tips and news from across India.`,
  ld: [crumbLd([['Stories', 'blog/']])],
  body: b => `<section class="page-hero has"><div class="bg">${img(UP + '2025/10/Tripgyani-second-last-image.jpg', '', { eager: true })}</div><div class="wrap">${crumbs(b, [['Stories', '']])}<h1 class="script">Stories</h1><p class="lede">Get inspired with every story you read.</p></div></section>
<section class="sec petal"><div class="wrap">${listing(b, P, `<div class="filters"><div class="chips" role="group" aria-label="Theme"><button class="chip" type="button" data-cat="" aria-pressed="true">All</button>${THEMES.map(x => `<button class="chip" type="button" data-cat="${x.slug}" aria-pressed="false">${x.name}</button>`).join('')}</div>${find}</div>`)}</div></section>`,
});
THEMES.forEach(x => [x.url, ...(x.slug === 'historic' ? ['category/historic'] : [])].forEach(where => write(where, {
  nav: x.slug === 'travel-tips' ? 'tips' : '', canon: where === x.url ? undefined : x.url + '/', title: `${x.name}: Travel Stories from India | Tripgyani`, desc: x.text, image: x.img ? UP + x.img.replace(UP, '') : undefined,
  ld: [crumbLd([['Stories', 'blog/'], [x.name, x.url + '/']])],
  body: b => `<section class="page-hero has"><div class="bg">${img(x.img, '', { eager: true })}</div><div class="wrap">${crumbs(b, [['Stories', 'blog/'], [x.name, '']])}<h1 class="script${x.name.length > 11 ? ' long' : ''}">${x.name}</h1><p class="lede">${x.text}</p></div></section>
<section class="sec petal"><div class="wrap"><nav class="chips" aria-label="Themes" style="margin-bottom:2.2rem"><a class="chip" href="${b}blog/">All stories</a>${THEMES.map(y => `<a class="chip" href="${b}${y.url}/"${y === x ? ' aria-current="page"' : ''}>${y.name}</a>`).join('')}</nav>${listing(b, x.posts)}</div></section>`,
})));

/* ---------- About ---------- */
const PERKS = [['eye', 'Increased Visibility'], ['hands', 'Brand Partnerships'], ['coin', 'Monetization Opportunities'], ['people', 'Networking Opportunities'], ['chart', 'Professional Growth'], ['brush', 'Creative Freedom'], ['medal', 'Recognition and Validation'], ['link', 'Long-Term Partnerships'], ['chat', 'Community Engagement'], ['star', 'Exclusive Experiences']];
write(ABOUT, {
  nav: 'about', title: 'About India’s Top Hotel Influencer Marketing Agency | Tripgyani', desc: 'Tripgyani is India’s top hotel influencer marketing agency, boosting visibility with strategic influencer partnerships. We also offer expert travel tips & advice.',
  ld: [ORG, crumbLd([['About Us', ABOUT + '/']])],
  body: b => `<section class="page-hero has"><div class="bg">${img(UP + '2025/11/Himachal-web-Banner-2.webp', '', { eager: true })}</div><div class="wrap">${crumbs(b, [['About Us', '']])}<h1>Your Gateway to Extraordinary Travel Experiences.</h1></div></section>
<section class="sec white"><div class="wrap about-grid"><div class="txt" data-rise><h2 class="title">Life is more interesting with <em>every news</em></h2><p>Tripgyani is the premier platform for influencer marketing services aimed at the hospitality industry. As experienced travellers and enthusiastic creators, we link companies to our carefully chosen network of important travel influencers that truly engage with audiences across several platforms.</p><p>Our influencer marketing services are focused on connecting companies with the right influencers who reflect the spirit of travel and adventure, resulting in authentic and powerful collaborations. Whether you’re a boutique hotel, luxury resort, or villa, we’re here to help you use the power of prominent voices to connect and inspire travellers across the world. Let’s collaborate to create real and unforgettable events that will improve your brand and resonate with our community of adventurers.</p><div class="btn-row"><a class="btn dark" href="${b}contact-us/">Contact Us${ic('arrow')}</a></div></div><div class="pic-frame" data-rise>${img(UP + '2025/10/4277.webp', 'Traveller sitting on a net above green forested hills', { sizes: '(max-width: 980px) 100vw, 580px' })}</div></div></section>
<section class="sec petal"><div class="wrap">${head('Tripgyani brings you <em>Travel ki asli duniya</em>', 'We’re all about sharing authentic experiences with fellow travellers. If you’re enthusiastic about travel and love discovering new places, join Tripgyani for free! Here is what creators get.')}<ul class="perks" data-stagger>${PERKS.map(([i, n]) => `<li>${ic(i)}${n}</li>`).join('')}</ul><div class="btn-row"><a class="btn dark" href="${FORM}">Join Now${ic('arrow')}</a></div></div></section>
<section class="sec white"><div class="wrap mv" data-rise><article><h2>Our Mission</h2><p>We link companies to our carefully chosen network of important travel influencers that truly engage with audiences across several platforms. Our influencer marketing services are focused on connecting companies with the right influencers who reflect the spirit of travel and adventure, resulting in authentic and powerful collaborations.</p></article><article><h2>Our Vision</h2><p>Imagine a world where planning your next adventure is as thrilling as the trip itself. That’s the vision we’re chasing at Tripgyani. We’re not just another travel platform – we’re your passport to a world of endless possibilities. From the iconic landmarks to the secret spots only locals know about, we’re here to guide you every step of the way.</p><p>We’re on a mission to redefine what it means to be a traveler, to inspire you to explore beyond your wildest dreams, and to create memories that last a lifetime. So buckle up, because the journey of a lifetime starts right here, right now, with Tripgyani.</p></article></div></section>`,
});

/* ---------- Influencers ---------- */
const JFAQ = [
  ['Is there any joining fee to join Tripgyani as an influencer?', '<p>Absolutely no, there is no joining fee. But you must have a 1 year old Instagram account with a minimum of 5,000+ followers on the page, and you must have a passion to travel and make travel content. You also need to collaborate with us in one of your videos, where we will check the engagement. Once it’s done we will start recommending you to our partner hotels.</p>'],
  ['Will it be a paid or barter collab with hotels?', '<p>Based on your profile and the hotel’s interest we will recommend your profile to hotel owners, and it will be their call to invite you on paid or barter. Sometimes it is semi paid: they reimburse your travel, and your stay and food is on barter. Sometimes they pay you decently well for the collaboration.</p>'],
  ['Do I need to sign any agreements before going for shoots?', '<p>Yes, you need to sign an e-agreement with Tripgyani on behalf of the hotel.</p>'],
  ['What do hotels generally ask for in deliverables?', '<p>The basic requirement from hotels is 2 reels, 5 stories and raw pictures of your trip. Things may be added or removed purely at the sole discretion of the hotel. A hotel may ask you to promote something specific, which we will brief you on at the time of collaboration.</p>'],
  ['What kind of stay do I get, and how many people are allowed?', '<p>You will be given the best available room at the hotel, with access to all amenities so you can show the full experience. Generally 2-3 team members are allowed to stay along with the influencer. Food and stay are included.</p>'],
];
const BEN = [['bed', 'Free stay at our hotels with upgraded rooms and food.'], ['chart', '20% extra reach on your post or reel just by collaborating with us.'], ['people', 'You get real followers.'], ['coin', 'Get paid for your travel and for collaborations from hotels.'], ['plane', 'Travel to different places as per your availability.'], ['chat', 'A dedicated influencer management team takes care of your needs.']];
write(JOIN, {
  nav: 'join', js: ['sliders'], strip: false, title: 'Join As A Travel Influencer & Blogger In India – Paid & Barter | Tripgyani', desc: 'Join Tripgyani as a travel influencer or blogger in India for paid and barter hotel collaborations, free stays, real followers, and influencer management support.', image: UP + '2025/10/Tripgyani-3rd-image.jpg',
  ld: [crumbLd([['Join as Influencer', JOIN + '/']]), faqLd(JFAQ)],
  body: b => `<section class="page-hero has on-dark"><div class="bg">${img(UP + '2025/10/Tripgyani-3rd-image.jpg', '', { eager: true })}</div><div class="wrap">${crumbs(b, [['Join as Influencer', '']])}<h1>Welcome to Tripgyani – India’s Ultimate Travel Influencers Hub.</h1><div class="btn-row"><a class="btn" href="${FORM}">Join Now${ic('arrow')}</a><a class="btn line" href="#hire">Hire influencers</a></div></div></section>
<section class="sec white"><div class="wrap about-grid"><div class="txt" data-rise><h2 class="title">Connect with the <em>best travel influencers</em> &amp; bloggers</h2><p>At Tripgyani, we understand the power of influencer marketing and how it can transform your brand’s reach. Our platform partners you with the best travel influencers in India and top travel bloggers in India to help you take your travel brand or hotel marketing to the next level.</p><p>India is home to a vibrant community of travel influencers and travel bloggers, who have an extensive and engaged following. By collaborating with these passionate individuals, you can amplify your brand’s visibility and create impactful campaigns that resonate with your target audience.</p><p>Whether you’re looking for content creation, brand endorsements, or destination promotions, we have the perfect match for your needs. <a href="${b}contact-us/"><strong>Contact Tripgyani</strong></a> today.</p></div><div class="pic-frame" data-rise>${img(UP + '2025/10/Tripgyani-2nd-image.jpg', 'Traveller with a backpack holding up a camera', { sizes: '(max-width: 980px) 100vw, 580px' })}</div></div></section>
<section class="sec petal"><div class="wrap">${head('Exclusive benefits for <em>Tripgyani influencers</em>')}<ul class="perks" data-stagger>${BEN.map(([i, n]) => `<li class="long">${ic(i)}<span>${n}</span></li>`).join('')}</ul><div class="btn-row"><a class="btn dark" href="${FORM}">Fill the form${ic('arrow')}</a></div></div></section>
<section class="sec plum reels" data-rail><div class="wrap">${railHead('A glimpse of <em>our influencers</em>', '', 'videos')}<div class="rail">${[426, 667, 828, 11, 239, 272].map((n, i) => `<div class="reel"><video src="${UP}2025/10/Video-${n}.mp4" preload="none" playsinline loop controlslist="nodownload" aria-label="Influencer video ${i + 1}"></video><button class="play" type="button" aria-label="Play influencer video ${i + 1}">${ic('play')}</button></div>`).join('')}</div></div></section>
<section class="wild" id="hire">${img(UP + '2025/10/Tripgyani-second-last-image.jpg', '')}<div class="wrap on-dark" data-rise><h2>Hire Influencers</h2><p>If you are a hotel owner and want the best travel influencers in your budget then simply fill up the form &amp; our team will assist you for the same.</p><div class="btn-row mid"><a class="btn" href="${b}contact-us/?topic=hire">Hire influencer now${ic('arrow')}</a></div></div></section>
<section class="sec white"><div class="wrap faq-grid"><div class="faq-side" data-rise><h2 class="title">Before <em>you join</em></h2><div class="btn-row"><a class="btn dark" href="${FORM}">Join Now${ic('arrow')}</a></div></div>${faqs(JFAQ)}</div></section>`,
});

/* ---------- Contact ---------- */
const field = (n, l, type, ac, half) => `<div${half ? ' class="half"' : ''}><label for="f-${n}">${l}</label><input id="f-${n}" name="${n}" type="${type}" autocomplete="${ac}" required aria-describedby="f-${n}-err"><p class="err" id="f-${n}-err" hidden></p></div>`;
write('contact-us', {
  nav: 'contact', title: 'Contact Tripgyani: Travel Help & Influencer Marketing', desc: 'Contact Tripgyani in Borivali East, Mumbai, for trip recommendations, hotel influencer marketing and creator collaborations.',
  ld: [ORG, crumbLd([['Contact Us', 'contact-us/']])],
  body: b => `<section class="page-hero has"><div class="bg">${img(UP + '2025/11/jammu-and-kashmir-Web-Banner-2.webp', '', { eager: true })}</div><div class="wrap">${crumbs(b, [['Contact Us', '']])}<h1 class="script">Contact Us</h1></div></section>
<section class="sec white"><div class="wrap contact-grid"><div data-rise><h2 class="title">Get closer <em>with us</em></h2><p style="margin-top:1rem;color:var(--muted)">Boost hotel bookings and brand visibility with tailored influencer marketing strategies. Connect with top influencers for impactful collaborations.</p>
<ul class="reach-list"><li><a href="https://maps.app.goo.gl/u1S6JY3rC8coh8Sa9">${ic('pin')}206, Star Plaza, Opposite Sanjay Restaurant, above MM Mithaiwala, MG Road, Borivali East</a></li><li><a href="tel:+919967333442">${ic('phone')}+91 9967333442</a></li><li><a href="tel:+919594994925">${ic('phone')}+91 95949 94925</a></li><li><a href="mailto:${MAIL}">${ic('mail')}${MAIL}</a></li></ul><h3 style="margin-bottom:1rem">Follow Our Social Media</h3>${socials}</div>
<form class="form" data-contact data-mail="${MAIL}" data-endpoint="" novalidate><h2>Send a message</h2>${field('name', 'First name', 'text', 'given-name')}${field('email', 'Email address', 'email', 'email', 1)}${field('phone', 'Phone number', 'tel', 'tel', 1)}<div><label for="f-topic">What is it about?</label><select id="f-topic" name="topic"><option>Trip recommendation</option><option>Hire influencers for my hotel or brand</option><option>Join as an influencer</option><option>Something else</option></select></div><div><label for="f-message">Message (optional)</label><textarea id="f-message" name="message"></textarea></div><button class="btn dark" type="submit">Submit Now${ic('arrow')}</button><p class="hint">This opens your email app with the message ready to send.</p><p class="done" role="status" hidden></p></form></div></section>
<section class="white" style="padding-bottom:var(--sec)"><div class="wrap"><div class="map"><iframe loading="lazy" title="Map showing the Tripgyani office in Borivali East, Mumbai" src="https://maps.google.com/maps?q=Hospitality%20Minds%20Star%20Plaza%20Borivali%20East%20Mumbai&amp;z=15&amp;output=embed"></iframe></div></div></section>`,
});

/* ---------- 404, search index, sitemap ---------- */
write('404', { nav: '404', abs: true, noindex: true, strip: false, title: 'Page not found | Tripgyani', desc: 'This page could not be found.', body: b => `<section class="lost petal"><div class="wrap"><p class="big">404</p><h1>This road doesn’t go anywhere</h1><p style="margin-top:1rem">The page may have moved. Start again from the map or read a story.</p><div class="btn-row mid"><a class="btn dark" href="${b}india/">See all destinations</a><a class="btn line" href="${b}blog/">Read stories</a></div></div></section>` });
const idx = [
  ...S.map(s => [s.short, s.slug + '/', 'State guide', s.cover && thumb(s.cover), s.places.map(p => p.name).join(' ')]), ...C.map(c => [c.name, c.slug + '/', 'City guide', thumb(c.img), c.state.name + ' ' + c.places.map(p => p.name).join(' ')]),
  ...P.map(p => [p.title, p.slug + '/', p.label, thumb(p.img), p.cats.map(c => c[1]).join(' ') + ' ' + p.slug.replace(/-/g, ' ')]), ...THEMES.map(x => [x.name, x.url + '/', 'Theme', thumb(UP + x.img.replace(UP, '')), '']),
  ['About Tripgyani', ABOUT + '/', 'Page', null, 'mission vision agency'], ['Join as Influencer', JOIN + '/', 'Page', null, 'creator blogger hire collaboration'], ['Contact Us', 'contact-us/', 'Page', null, 'phone email address'],
];
fs.writeFileSync(path.join(ROOT, 'assets/js/search-index.js'), 'window.TG_INDEX=' + JSON.stringify(idx) + ';\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.map(([u, d]) => `<url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`Built ${out.length + 2} pages`);
