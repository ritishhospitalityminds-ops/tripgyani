/* Editorial choices: which existing Tripgyani photo goes with which page, region groups, theme names. */
'use strict';
const J = '2025/07/', T = '2025/10/', N = '2025/11/', E = '2025/12/', F = '2026/02/', M = '2026/03/', A = '2026/04/';
exports.region = {
  'jammu-kashmir': 'North', 'himachal-pradesh': 'North', punjab: 'North', haryana: 'North', uttarakhand: 'North', 'uttar-pradesh': 'North',
  rajasthan: 'West', gujarat: 'West', maharashtra: 'West', goa: 'West', 'madhya-pradesh': 'Central', chhattisgarh: 'Central',
  kerala: 'South', karnataka: 'South', 'tamil-nadu': 'South', 'andhra-pradesh': 'South', telangana: 'South',
  bihar: 'East', jharkhand: 'East', odisha: 'East', 'west-bengal': 'East',
  sikkim: 'Northeast', assam: 'Northeast', 'arunachal-pradesh': 'Northeast', nagaland: 'Northeast', manipur: 'Northeast', mizoram: 'Northeast', tripura: 'Northeast', meghalaya: 'Northeast',
};
/* Wide hero photo per state. States left out get a four-photo strip made from their own places. */
exports.banner = {
  kerala: N + 'kerla-Web-banner22222.webp', 'jammu-kashmir': N + 'jammu-and-kashmir-Web-Banner-2.webp', 'himachal-pradesh': N + 'Himachal-web-Banner-2.webp', karnataka: F + 'Karnatak-banner-2.webp',
  odisha: E + 'Odisha-Banner2.webp', nagaland: E + 'Nagaland-Banner-2.webp', mizoram: E + 'mizoram-Banner-2.webp', rajasthan: N + 'Rajsthan-web-banner.webp', maharashtra: N + 'Maharashtra-web-banner.webp',
  gujarat: N + 'Gujarat-WEB-banner-Tripgyani-1.webp', haryana: N + 'Haryana-web-banner.webp', sikkim: N + 'Sikkim-Web-banner.webp', 'uttar-pradesh': N + 'Uttar-Pradesh-Web-Banner.webp', uttarakhand: N + 'Uttrakhand-web-bannerv.webp',
  'andhra-pradesh': F + 'Aandhrapradesh-web-banner.webp', 'arunachal-pradesh': F + 'Arunachal-Pradesh-Web-Banner.jpg.webp', assam: F + 'Assam-web-banner.webp', bihar: F + 'Bihar-web-Banner.webp', chhattisgarh: F + 'Chhattisgarh-web-banner.webp',
  goa: F + 'Goa-Web-Banner.webp', jharkhand: F + 'Jharkhand-Web-Banner.webp', 'madhya-pradesh': M + 'Madhy-pradesh-web-banner.webp', manipur: M + 'Maharashtra-web-banner.webp', meghalaya: A + 'Meghalay-web-banner.webp',
  punjab: A + 'Punjab-web-banner.webp', 'tamil-nadu': A + 'Tamil-nadu-web-banner.webp',
};
/* Card photo when the first place is not the strongest picture. */
exports.cover = {
  kerala: N + 'Alleppey-Alappuzha.webp', 'jammu-kashmir': E + 'Pahalgam.webp', 'himachal-pradesh': N + 'Manali.webp', karnataka: F + '6.webp', gujarat: N + 'Kutch.webp', uttarakhand: N + 'Rishikesh-wew.webp', odisha: E + 'Konark-Sun.webp',
  meghalaya: A + 'Dawki.webp', 'tamil-nadu': A + 'Chidambaram.webp', assam: F + 'Kaziranga-National-Park.webp', goa: F + 'Palolem-Beach.webp', nagaland: E + 'Dzukou-Valley.webp', 'uttar-pradesh': N + 'Varanasi.webp', jharkhand: F + 'Patratu-Valley.webp',
  'arunachal-pradesh': F + 'Tawang.webp', manipur: M + 'Loktak-Lake.webp', haryana: N + 'Brahma-sarovar.webp', tripura: A + 'Unakoti.webp', sikkim: N + 'Lachung.webp', maharashtra: N + 'Mumbai.webp', mizoram: E + 'Reiek-Mountain.webp',
};
/* Places without their own guide that do have a Tripgyani story. */
exports.placeStory = {
  'Baga Beach': 'baga-beach', Pahalgam: 'discovering-pahalgam-a-heaven-in-dessert-of-kashmir', Gulmarg: 'everything-you-must-know-before-visiting-kashmir-especially-gulmarg-for-the-gondola-ride-and-skiing', Srinagar: 'uncovering-the-beauty-of-dal-lake',
  Hampi: 'in-the-footsteps-of-hampis-timeless-charisma', Coorg: 'experience-the-majestic-abbey-waterfalls-coorg', Amritsar: 'golden-temple-amritsar', Tirupati: 'tirupati-balaji', Vadodara: 'palace-in-baroda', Somnath: 'discover-the-divine-shivling-at-somnath',
  Guwahati: 'a-visit-to-the-kamakhya-temple-in-guwahati', 'Jagannath Temple, Puri': 'discover-why-jagannath-temple-deserves-a-spot-on-your-travel-list', Vrindavan: 'top-10-things-to-do-in-vrindavan', Kinnaur: 'chitkul-the-last-village-of-india',
  'Ujjain (Mahakaleshwar Temple)': 'mata-harsiddhi-temple-ujjain-tripgyani-guide-and-what-to-see-everything', 'Allahabad (Prayagraj)': 'prayagraj', Darjeeling: 'explore-darjeeling-zoo-a-himalayan-wildlife-adventure',
};
exports.themes = [
  { slug: 'beaches', url: 'category/beaches', name: 'Beaches', one: 'Beaches', img: F + 'Palolem-Beach.webp', text: 'Goa’s party shores, quiet Konkan coves and the best time to put your feet in the water.' },
  { slug: 'religious', url: 'category/religious', name: 'Religious', one: 'Religious', img: T + 'religious.jpeg', text: 'Temples, shrines and pilgrimages across India, with timings, traditions and the stories behind them.' },
  { slug: 'historic', url: 'historic', name: 'Historic', one: 'Historic', img: T + '5824.webp', text: 'Monuments, legends and old towns that still have something to say.' },
  { slug: 'hill-station', url: 'category/hill-station', name: 'Hill Stations', one: 'Hill Station', img: T + 'hills.jpeg', text: 'Cool air, pine valleys and mountain roads worth the drive.' },
  { slug: 'travel-tips', url: 'category/travel-tips', name: 'Travel Tips', one: 'Travel Tips', img: J + 'friends-lost-in-nature-with-a-map.jpg', text: 'Trekking advice, packing help, budget stays and ways to stay out of trouble on the road.' },
  { slug: 'travel-information', url: 'category/travel-information', name: 'Travel Information', one: 'Travel Information', img: J + 'airplane-wing-in-the-sky.jpg', text: 'Rules, bookings and updates that change how you travel.' },
  { slug: 'influencers', url: 'category/influencers', name: 'Influencers', one: 'Influencers', img: T + 'Tripgyani-3rd-image.jpg', text: 'Stays and places our creators have filmed and recommend.' },
  { slug: 'medical', url: 'category/medical', name: 'Medical', one: 'Medical', img: J + 'home-img.webp', text: 'Medical travel in India and what to know before you plan it.' },
  { slug: 'video-blog', url: 'category/video-blog', name: 'Video Blog', one: 'Video Blog', img: T + '4277.webp', text: 'Watch the place before you go. Every story here comes with a Tripgyani video.' },
];
exports.postImage = {
  'discover-indias-most-beautiful-lighthouses-a-complete-travel-guide-by-tripgyani': N + 'Kovalam.webp', 'the-story-of-jatayu-a-legendary-tale-from-kerala': N + 'kerla.webp', 'explore-the-divine-secrets-of-padmanabhaswamy-temple-with-tripgyani': N + 'Trivandrum.webp',
  'discover-why-jagannath-temple-deserves-a-spot-on-your-travel-list': E + 'Jagannath-temple-puri.webp', 'lets-explore-odisha-with-tripgyani': E + 'Odisha-Banner2.webp', 'chitkul-the-last-village-of-india': N + 'Kinnaur.webp', 'business-tips-for-corporate-travelers-by-tripgyani': J + 'couple-traveling-by-train.jpg',
  'lalbaghcha-raja': N + 'Mumbai.webp', 'guruvayur-temple': N + 'Sree-Krishna-Temple.webp', 'must-visit-beaches-in-konkan-maharashtra': N + 'Malvan.webp', 'taj-mahal-agra': N + 'Agra.webp', 'kashi-vishwanath-temple': N + 'Varanasi.webp', 'palace-in-baroda': N + 'Vadodara.webp',
  delhi: N + 'Raja-nahar-singh-palace.webp', 'golden-temple-amritsar': A + 'Amritsar.webp', 'candolim-beach': F + 'Fort-Aguada.webp', 'baga-beach': F + 'Baga-Beach.webp', 'trekking-tips-you-need-know': J + 'friends-lost-in-nature-with-a-map.jpg',
  'hindi-and-english-travel-playlist-for-monsoon-your-ultimate-road-trip-companion': N + 'Lonavala.webp', '13-reasons-why-website-is-important-for-your-business-growth': J + 'home-img.webp', 'travel-mishaps-and-how-to-handle-them': T + 'Tripgyani-2nd-image.jpg', 'mumbai-in-24-hours-how-to-spend-a-day-in-mumbai': N + 'Mumbai.webp',
  'how-to-remove-someone-from-your-reserved-train-seat-2025-tripgyani': J + 'couple-traveling-by-train.jpg', 'top-5-places-to-visit-in-2025-year-of-travel-tripgyani': N + 'Valley-of-Flowers.webp', 'american-lady-crying-at-kumbh-mela-tripgyani': N + 'Kumbh-Mela-Grounds.webp', 'reviving-fort-kochi-embracing-vasco-da-gamas-legacy-for-tourism': N + 'kochi.webp',
  'how-india-became-a-republic-a-journey-through-history': N + 'Kargil.webp', 'experience-the-magic-at-the-green-jungle-resort-karjat': N + 'Eco-Tourism.webp', 'unleash-your-inner-fury-smash-break-relax': N + 'Mahrashtra-web-image.webp', 'best-and-budget-hotels-in-gangtok-tripgyani': N + 'Gangtolk.webp',
  'vicky-kaushal-and-katrina-kaifs-favourite-gupta-ji-bhelpuri-vala-a-must-try-spot-in-mumbai-tripgyani': J + 'cheerful-young-woman-walking-on-local-market.jpg', 'exciting-travel-updates-for-2025-make-your-next-journey-even-easier': J + 'airplane-wing-in-the-sky.jpg', 'top-10-must-have-travel-gadgets-for-2025-tripgyani': J + 'home-img.webp',
  'kala-ghoda-arts-festival-2025-mumbais-iconic-celebration-of-art-culture-and-creativity': N + 'Mahrashtra-web-image.webp', 'discover-makar-sankranti-celebrations-across-india-unique-traditions-festive-vibes': N + 'Kutch.webp', 'big-news-for-train-passengers': J + 'couple-traveling-by-train.jpg',
  'big-updates-for-travelers-exciting-news-you-cant-miss': J + 'airplane-wing-in-the-sky.jpg', 'welcome-to-uttar-pradesh-cultural-journey-2025': N + 'Lucknow.webp', 'best-resort-in-igatpuri': N + 'Nashik.webp', 'kumbh-mela-ki-kahani-shuru-se': N + 'Triveni-Sangam.webp', 'experience-the-magic-of-maha-kumbh-2025-with-irctc-tent-city': N + 'Allahabad-Prayagraj.webp',
  'explore-darjeeling-zoo-a-himalayan-wildlife-adventure': T + 'hills.jpeg', 'mini-chaar-dham-a-divine-retreat-in-namchi-sikkim': N + 'pelling.webp', 'maxx-value-service-apartment-the-best-service-apartment-to-stay-in-mumbai': N + 'Mumbai.webp', 'escape-to-a-tranquil-paradise-at-green-jungle-resort-karjat': J + 'palm-trees-summer-background.jpg',
  'a-unique-border-experience-nathu-la-pass-india-china-border-in-sikkim': N + 'Lachung.webp', 'explore-madhya-pradesh-with-tripgyani': M + 'Khajuraho-Temples.webp', 'travel-news-updates-december-2024': J + 'airplane-wing-in-the-sky.jpg', 'must-visit-places-in-india-for-winter-2024-25': N + 'Manali.webp',
  'affordable-dormitory-stay-in-mumbai-with-tripgyani': N + 'Mahrashtra-web-image.webp', 'discover-shared-living-in-mumbai-with-tripgyani': N + 'Mumbai.webp', 'discover-hampi-with-tripgyani': T + 'Tripgyani-hampi-image-1.jpg', 'explore-the-best-hotels-in-hampi-and-hospet': F + 'Karnatak-banner-2.webp', 'discover-the-divine-shivling-at-somnath': N + 'Somnath.webp',
  'discover-serenity-at-ananya-greens': F + '4.webp', 'experience-the-majestic-abbey-waterfalls-coorg': F + '4.webp', 'experience-unique-luxury-at-ananya-comfortss-in-hampi': T + 'Tripgyani-hampi-image-1.jpg', 'discover-the-best-davangere-benne-dosa-in-hampi-at-stone-chariot-cafe': F + '6.webp', 'discover-the-sacred-kishkindha-temple-with-tripgyani': F + 'Karnatak-banner-2.webp',
  'elevate-your-dining-experience-at-thakar-thal-with-tripgyani': J + 'smiling-woman-buying-gifts-during-trip-stock-photo.jpg', 'climb-to-divine-heights-at-mansa-devi-temple': N + 'Haridwar-32.webp', 'discover-hampi-a-timeless-adventure-awaits': T + '5824.webp', 'affordable-travel-top-budget-friendly-destinations-for-indian-travelers': N + 'Rishikesh-wew.webp',
  'elevate-your-lifestyle-at-club-aquaria-with-tripgyani': J + 'palm-trees-summer-background.jpg', 'elegance-resort-vrindavan-best-resort-in-vrindavan-near-temples': N + 'Vrindavan.webp', 'skyscanner-your-go-to-site-for-booking-tickets-tripgyani': J + 'airplane-wing-in-the-sky.jpg', 'rainforest-resort-best-view-resort-in-igatpuri-recommended-by-tripgyani': N + 'Mahabaleshwar.webp',
  'silent-hill-resort-manor-the-best-family-resort-near-mumbai-recommended-by-tripgyani': N + 'Lonavala.webp', 'mata-harsiddhi-temple-ujjain-tripgyani-guide-and-what-to-see-everything': M + 'Ujjain-Mahakaleshwar-Temple.webp', 'everything-you-must-know-before-visiting-kashmir-especially-gulmarg-for-the-gondola-ride-and-skiing': N + 'Gulmarg.webp',
  'grand-darshan-hotel-vadodara-tripgyani-recommendation-for-hotel-in-vaodadra': N + 'Vadodara.webp', 'discover-maharashtra-a-land-of-endless-wonders': N + 'Kolhapur.webp', 'kedarnath-trek-most-beautiful-trek-to-the-home-of-lord-shiva': N + 'Panch-Kedar-33.webp',
  'the-12-jyotirlingas-of-india-divine-abodes-of-lord-shiva-every-hindu-must-visit-this-place-in-india-trip-gyani': N + 'Somnath.webp', 'top-5-best-hotels-in-shirdi-for-a-comfortable-stay-near-sai-baba-temple': N + 'Nashik.webp', 'tourist-places-to-visit-in-delhi-ncr': N + 'Sultanpur-national-park.webp',
  'best-affordable-hotels-in-mumbai-your-budget-friendly-stay-guide': N + 'Mumbai.webp', 'tirupati-balaji': F + 'Tirupati.webp', 'stay-healthy-on-your-summer-adventures-your-summer-travel-survival-guide': F + 'Colva-Beach.webp', 'before-you-travel-to-gulmarg-gondola-beware-of-fraudulent-ticket-sellers': E + 'Sonamarg.webp',
  'india-emerges-as-a-global-hub-world-class-healthcare': J + 'home-img.webp', 'top-10-things-to-do-in-vrindavan': N + 'Vrindavan.webp', 'a-visit-to-the-kamakhya-temple-in-guwahati': F + 'Guwahati.webp', 'top-5-best-places-to-visit-in-goa': F + 'Palolem-Beach.webp', 'discovering-pahalgam-a-heaven-in-dessert-of-kashmir': N + 'Pahalgam.webp',
  'a-spiritual-journey-to-sai-baba-samadhi-mandir-in-shirdi': T + 'religious.jpeg', 'uncovering-the-beauty-of-dal-lake': N + 'jammu-and-kashmir-Web-Banner-2.webp', 'air-travel-in-india-a-need-for-jain-meal-options': J + 'jain-food.jpg', 'in-the-footsteps-of-hampis-timeless-charisma': '2024/05/hampi.webp', 'discovering-vrindavans-historic-wonders': '2024/05/PremMandirSideViewFromCanteen.webp',
};
