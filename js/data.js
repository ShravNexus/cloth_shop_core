/* ==========================================================
   AAROHI — Product & category data (informative catalogue)
   Images: Pexels (free licence) — stored locally in assets/img
   ========================================================== */
const IMG = id => `assets/img/${id}.jpg`;

const CATEGORIES = [
  { key: 'kurtis', name: 'Kurtis', img: IMG(20690515), link: 'kurtis.html' },
  { key: 'lehengas', name: 'Lehengas', img: IMG(16803130), link: 'lehengas.html' },
  { key: 'suits', name: 'Suits', img: IMG(20777203), link: 'suits.html' },
  { key: 'anarkalis', name: 'Anarkalis', img: IMG(904117), link: 'anarkalis.html' },
  { key: 'coord-sets', name: 'Co-ord Sets', img: IMG(20690520), link: 'coord-sets.html' },
  { key: 'bridal', name: 'Bridal', img: IMG(13022535), link: 'bridal.html' },
  { key: 'accessories', name: 'Accessories', img: IMG(27164016), link: 'accessories.html' }
];

const CATEGORY_META = {
  kurtis: { title: 'Kurtis', tagline: 'Effortless style for every occasion', banner: IMG(18380707), desc: 'Hand-block prints, chikankari and breezy cottons — kurtis that move from desk to dinner with ease.' },
  lehengas: { title: 'Lehengas', tagline: 'For your most special moments', banner: IMG(17185630), desc: 'Zari, gota patti and mirror-work lehengas crafted for sangeets, receptions and the big day.' },
  suits: { title: 'Suits', tagline: 'Tradition, tailored for you', banner: IMG(20777208), desc: 'Straight, palazzo and dupatta suit sets in lawn, silk and chanderi — grace in every drape.' },
  anarkalis: { title: 'Anarkalis', tagline: 'Twirl-worthy, timeless silhouettes', banner: IMG(14284130), desc: 'Floor-sweeping flares and royal embroideries inspired by Mughal courts.' },
  'coord-sets': { title: 'Co-ord Sets', tagline: 'Matched to perfection', banner: IMG(20690519), desc: 'Easy two-piece sets in prints and pastels — the modern ethnic wardrobe essential.' },
  accessories: { title: 'Accessories', tagline: 'The finishing touch', banner: IMG(4627902), desc: 'Potlis, juttis and handcrafted bags to complete every look.' }
};

const SPEC = {
  kurtis: { fabric: 'Pure Cotton', work: 'Hand-block print', includes: 'Kurta, Pant', fit: 'Straight, regular fit', occasion: 'Everyday, Office' },
  lehengas: { fabric: 'Silk Organza', work: 'Zari & sequin embroidery', includes: 'Lehenga, Blouse, Dupatta', fit: 'Semi-stitched, custom fit', occasion: 'Wedding, Sangeet, Reception' },
  suits: { fabric: 'Lawn Cotton', work: 'Thread embroidery', includes: 'Kurta, Pant, Dupatta', fit: 'Straight, regular fit', occasion: 'Festive, Day events' },
  anarkalis: { fabric: 'Georgette', work: 'Resham & zari embroidery', includes: 'Anarkali, Churidar, Dupatta', fit: 'Flared, fitted bodice', occasion: 'Festive, Wedding guest' },
  'coord-sets': { fabric: 'Cotton Linen', work: 'Digital print', includes: 'Top, Pant', fit: 'Relaxed fit', occasion: 'Casual, Brunch, Travel' },
  accessories: { fabric: 'Silk & Brocade', work: 'Hand embroidery', includes: '1 piece', fit: 'One size', occasion: 'Festive, Wedding' }
};

// helper: P(id, name, cat, price, old, imgId, colors, tags, rating, reviews, desc)
const P = (id, name, cat, price, old, img, colors, tags, rating, reviews, desc, extra = {}) => ({ id, name, cat, price, old, img: IMG(img), colors, tags, rating, reviews, desc, ...SPEC[cat], ...extra });

const PRODUCTS = [
  // ---------- KURTIS ----------
  P('floral-embroidered-kurti', 'Floral Embroidered Kurti', 'kurtis', 2499, 3499, 20690515, ['#f3b48f', '#d9b4e8', '#2a1846'], ['best', 'new', 'offer'], 4.8, 124, 'A peach cotton kurti with delicate floral embroidery at the yoke and hem — paired with matching straight pants.', { work: 'Thread embroidery' }),
  P('handblock-kurta-set', 'Handblock Print Kurta Set', 'kurtis', 2799, null, 18380706, ['#e8efe6', '#2a1846'], ['best', 'everyday'], 4.7, 98, 'Hand-block printed by artisans in Sanganer using natural dyes. Breathable, soft and endlessly wearable.'),
  P('ivory-floral-kurta', 'Ivory Floral Kurta Set', 'kurtis', 2599, 2999, 18380705, ['#f4f1ea', '#7fa38b'], ['everyday', 'offer'], 4.6, 61, 'An ivory kurta scattered with sage florals, cut in a relaxed straight silhouette.'),
  P('mughal-garden-kurta', 'Mughal Garden Kurta', 'kurtis', 2899, null, 18380707, ['#f1efe4', '#5c8a6e'], ['new', 'everyday'], 4.8, 47, 'Inspired by Mughal garden motifs — a flowing kurta with a printed dupatta.', { includes: 'Kurta, Pant, Dupatta' }),
  P('sage-print-kurti', 'Sage Print Kurti', 'kurtis', 1899, null, 18380708, ['#dfe9dd', '#2a1846'], ['everyday'], 4.5, 39, 'A light sage printed kurti with a round neck and three-quarter sleeves.'),
  P('apricot-shirt-kurti', 'Apricot Shirt Kurti', 'kurtis', 2199, 2799, 20690524, ['#f6b98d', '#fff'], ['new', 'offer'], 4.6, 52, 'A modern shirt-collar kurti in apricot cotton with balloon sleeves.'),
  P('rose-floral-kurti', 'Rose Floral Printed Kurti', 'kurtis', 2399, null, 20690512, ['#f6d4d6', '#c23b4b'], ['best', 'pastel'], 4.7, 88, 'Rose-printed cotton with a contrast red dupatta — fresh, feminine and festive.', { includes: 'Kurta, Pant, Dupatta' }),
  P('lemon-chikankari-kurti', 'Chikankari Kurti', 'kurtis', 2199, 2999, 25184994, ['#f4f0c8', '#fff', '#d9b4e8'], ['best', 'pastel', 'offer'], 4.9, 176, 'Lucknowi chikankari hand-embroidered on soft cotton in a lemon-sorbet shade.', { work: 'Hand chikankari' }),
  P('monochrome-printed-kurti', 'Monochrome Printed Kurti', 'kurtis', 1999, null, 25184995, ['#ece8e8', '#222'], ['everyday'], 4.5, 33, 'A crisp black-and-white printed kurti for effortless office dressing.'),
  P('indigo-floral-kurti', 'Indigo Floral Kurti', 'kurtis', 1799, 2299, 15602468, ['#2c3e75', '#fff'], ['offer', 'everyday'], 4.6, 71, 'Classic indigo dabu print with a flattering A-line cut.'),
  P('pearl-grey-kurti', 'Pearl Grey Embroidered Kurti', 'kurtis', 2699, null, 25185001, ['#e7e3e1', '#b49be0'], ['new', 'pastel'], 4.7, 29, 'Soft grey with tonal floral embroidery and a printed dupatta.', { includes: 'Kurta, Pant, Dupatta' }),
  P('blush-pink-kurta-set', 'Blush Pink Kurta Set', 'kurtis', 3299, null, 9036925, ['#f1c6cf', '#fff'], ['festive', 'pastel'], 4.8, 64, 'A blush pink kurta set with a sheer organza dupatta — made for daytime festivities.', { fabric: 'Cotton Silk', includes: 'Kurta, Pant, Dupatta' }),

  // ---------- LEHENGAS ----------
  P('rani-pink-silk-lehenga', 'Silk Lehenga Set', 'lehengas', 8999, 10999, 16803130, ['#e23d7b', '#f2c14e'], ['best', 'festive', 'offer', 'guest'], 4.8, 98, 'A rani pink silk lehenga with a zari border and a contrast gold-edged dupatta.'),
  P('blush-bridal-lehenga', 'Blush Bridal Lehenga', 'lehengas', 42999, null, 13022535, ['#f1b5c4', '#d4af37'], ['bridal', 'best'], 5.0, 46, 'Hand-embroidered blush lehenga with intricate zardozi panels and a double dupatta.', { work: 'Zardozi & dabka', includes: 'Lehenga, Blouse, 2 Dupattas' }),
  P('rose-zari-lehenga', 'Embroidered Lehenga', 'lehengas', 9499, 10999, 11726610, ['#f2b8c6', '#b49be0'], ['best', 'bridal', 'pastel'], 4.9, 112, 'Rose-pink net lehenga with zari work and a sheer embellished dupatta.'),
  P('maroon-velvet-lehenga', 'Maroon Velvet Bridal Lehenga', 'lehengas', 48999, null, 12642966, ['#6d1a2c', '#d4af37'], ['bridal', 'new'], 5.0, 31, 'Plush velvet in a rich maroon, embroidered with antique gold zardozi.', { fabric: 'Velvet', work: 'Zardozi' }),
  P('crimson-bridal-lehenga', 'Crimson Bridal Lehenga', 'lehengas', 45999, 49999, 12792004, ['#b3122e', '#d4af37'], ['bridal', 'offer'], 4.9, 58, 'The timeless red bridal lehenga — heavy zari embroidery on raw silk.', { fabric: 'Raw Silk' }),
  P('rust-embroidered-lehenga', 'Zari Work Lehenga', 'lehengas', 8999, 12999, 13022612, ['#a8402f', '#d4af37'], ['festive', 'offer'], 4.7, 28, 'Rust-red lehenga with all-over zari jaal and a scalloped dupatta.'),
  P('pastel-organza-lehenga', 'Organza Lehenga', 'lehengas', 10499, 11999, 17185630, ['#d9cff2', '#f5d6df', '#bfe3dc'], ['new', 'pastel', 'guest'], 4.8, 37, 'Ombre pastel organza lehenga with a sequinned blouse — dreamy and light.'),
  P('ivory-sequin-lehenga', 'Ivory Sequin Lehenga', 'lehengas', 15999, null, 8881954, ['#efe9e0', '#c0c0c0'], ['new', 'guest'], 4.7, 22, 'Champagne-ivory sequin lehenga for cocktail nights and receptions.'),
  P('olive-mirror-lehenga', 'Mirror Work Lehenga', 'lehengas', 7999, 10999, 13162252, ['#7c7a3a', '#d4af37'], ['best', 'festive', 'offer'], 4.6, 91, 'Olive lehenga with hand-placed mirror work and a contrast dupatta.', { work: 'Mirror work' }),
  P('patola-print-lehenga', 'Patola Print Lehenga', 'lehengas', 6999, null, 13650900, ['#b3122e', '#1d1d1d'], ['festive'], 4.6, 44, 'Bold patola-inspired print lehenga with a velvet blouse.'),
  P('mustard-gota-lehenga', 'Gota Patti Lehenga', 'lehengas', 11999, null, 16651974, ['#e3b33b', '#e23d7b'], ['festive', 'guest'], 4.8, 53, 'A sunny mustard lehenga trimmed in gota patti — perfect for haldi and mehendi.', { work: 'Gota patti' }),
  P('ivory-ikat-lehenga', 'Ivory Ikat Lehenga', 'lehengas', 7499, null, 13156196, ['#f2eee6', '#2a1846'], ['new'], 4.5, 19, 'An ivory ikat-print lehenga with a crop blouse — modern and minimal.'),
  P('wine-bridal-lehenga', 'Wine Bridal Lehenga', 'lehengas', 39999, null, 19486434, ['#6b1d3a', '#d4af37'], ['bridal'], 4.9, 27, 'Deep wine lehenga with a heavily embroidered veil-dupatta.', { fabric: 'Velvet & Net' }),
  P('sindoori-silk-lehenga', 'Sindoori Silk Lehenga', 'lehengas', 24999, 27999, 28144256, ['#d9471f', '#d4af37'], ['bridal', 'offer'], 4.8, 34, 'Vermilion silk with a sequinned dupatta — glowing and auspicious.'),

  // ---------- SUITS ----------
  P('lilac-floral-suit', 'Lilac Floral Suit Set', 'suits', 3499, null, 20690511, ['#c9b6e8', '#c23b4b'], ['best', 'new', 'pastel'], 4.9, 142, 'Lilac floral print with a flowing red chiffon dupatta — our signature spring suit.'),
  P('teal-lawn-suit', 'Teal Lawn Suit Set', 'suits', 2999, null, 20690508, ['#2d7f7a', '#e8efe6'], ['everyday', 'new'], 4.7, 66, 'Teal lawn cotton printed with soft florals, paired with a chiffon dupatta.'),
  P('navy-block-print-suit', 'Navy Block Print Suit', 'suits', 3199, 3799, 20690518, ['#24306b', '#d9dbe8'], ['offer', 'everyday'], 4.6, 41, 'Navy block print suit with a contrast silver-grey dupatta.'),
  P('indigo-palazzo-suit', 'Palazzo Suit Set', 'suits', 2999, 4299, 20690521, ['#2c3e75', '#bfc3cf'], ['best', 'offer'], 4.8, 41, 'Indigo printed kurta with wide palazzos and an embroidered dupatta.', { includes: 'Kurta, Palazzo, Dupatta' }),
  P('noir-embroidered-suit', 'Noir Embroidered Suit', 'suits', 5499, null, 20690525, ['#1d1d1d', '#e8e2d6'], ['festive', 'new'], 4.9, 57, 'Black lawn with ivory embroidery and a heavy embroidered shawl-dupatta.'),
  P('charcoal-printed-suit', 'Charcoal Printed Suit', 'suits', 3299, null, 20690506, ['#3a3a3a', '#e7e1d6'], ['everyday'], 4.5, 23, 'A charcoal printed suit with a soft woven dupatta.'),
  P('sky-chikan-suit', 'Straight Kurti Set', 'suits', 2799, 3799, 20777201, ['#8ec1e6', '#fff'], ['best', 'offer', 'pastel'], 4.7, 64, 'Sky-blue straight suit with chikan-style embroidery and a printed dupatta.'),
  P('powder-blue-palazzo', 'Powder Blue Palazzo Suit', 'suits', 3599, null, 20777203, ['#a9cbe6', '#fff'], ['pastel', 'new'], 4.8, 38, 'Powder blue kurta with palazzos and fine thread embroidery.'),
  P('orchid-pink-suit', 'Orchid Pink Suit Set', 'suits', 3899, 4599, 20777205, ['#d36fb3', '#f5c6df'], ['festive', 'offer'], 4.7, 45, 'A vivid orchid pink suit set with a gota-edged dupatta.'),
  P('rust-straight-suit', 'Rust Straight Suit', 'suits', 3299, null, 20777207, ['#9b4a22', '#e8c39e'], ['everyday'], 4.6, 21, 'Rust cotton-silk with tonal embroidery — warm and understated.'),
  P('dove-grey-suit', 'Dove Grey Embroidered Suit', 'suits', 4299, null, 20777208, ['#cfcfcf', '#fff'], ['new', 'pastel'], 4.8, 30, 'Dove grey with silver thread embroidery and a sheer dupatta.'),
  P('azure-printed-suit', 'Azure Printed Suit', 'suits', 2899, 3499, 19556879, ['#3f7fd0', '#fff'], ['offer'], 4.6, 52, 'Bright azure printed lawn suit with a matching dupatta.'),
  P('royal-blue-suit', 'Royal Blue Suit Set', 'suits', 4499, null, 19556884, ['#273a8a', '#c23b4b'], ['festive'], 4.7, 26, 'Royal blue kurta with a printed dupatta in jewel tones.'),
  P('midnight-black-suit', 'Midnight Black Suit', 'suits', 4799, null, 19556885, ['#141414', '#c23b4b'], ['festive', 'new'], 4.8, 33, 'Midnight black suit with red and gold floral embroidery.'),
  P('sapphire-embroidered-suit', 'Sapphire Embroidered Suit', 'suits', 4999, 5999, 19556886, ['#25307a', '#d9dbe8'], ['festive', 'offer'], 4.8, 29, 'Sapphire suit with all-over silver thread embroidery.'),
  P('plum-jacquard-suit', 'Plum Jacquard Suit', 'suits', 5299, null, 19556876, ['#6b2152', '#d4af37'], ['festive', 'guest'], 4.9, 24, 'A jacquard woven plum suit with a gold-accented dupatta.', { fabric: 'Jacquard Silk' }),
  P('mist-grey-suit', 'Mist Grey Printed Suit', 'suits', 3199, null, 25184996, ['#c9ccd6', '#3f4a8a'], ['everyday'], 4.5, 18, 'Mist grey printed lawn with a contrast digital-print dupatta.'),
  P('mint-lawn-suit', 'Mint Lawn Suit', 'suits', 2999, null, 25184999, ['#cfe5d8', '#2a1846'], ['pastel', 'everyday'], 4.6, 27, 'Mint lawn suit with fine prints — light and summer-ready.'),
  P('lavender-printed-suit', 'Lavender Printed Suit', 'suits', 3399, 3999, 25185002, ['#c7c3e0', '#5b3a96'], ['pastel', 'offer'], 4.7, 35, 'Lavender digital print with an embroidered neckline.'),
  P('burgundy-embroidered-suit', 'Burgundy Embroidered Suit', 'suits', 4599, null, 25184991, ['#5e1b33', '#d4af37'], ['festive'], 4.7, 20, 'Burgundy with antique-gold embroidery and a printed dupatta.'),

  // ---------- ANARKALIS ----------
  P('powder-blue-anarkali', 'Anarkali Kurti', 'anarkalis', 3499, 4899, 904117, ['#a7c3e6', '#fff'], ['best', 'offer', 'pastel'], 4.8, 52, 'A powder blue flared anarkali with tonal embroidery and a matching dupatta.'),
  P('teal-embroidered-anarkali', 'Teal Embroidered Anarkali', 'anarkalis', 6999, null, 14284130, ['#3d7f8f', '#d4af37'], ['festive', 'guest', 'new'], 4.8, 31, 'Teal georgette anarkali embroidered in zari, with a sheer dupatta.'),
  P('emerald-dupatta-anarkali', 'Emerald Dupatta Anarkali Set', 'anarkalis', 7499, 8999, 13103383, ['#d97b2a', '#1e6e5a'], ['festive', 'offer'], 4.7, 26, 'Saffron anarkali paired with an emerald silk dupatta — vibrant and regal.'),
  P('maroon-farshi-anarkali', 'Maroon Farshi Anarkali', 'anarkalis', 8999, null, 31874446, ['#6b1d2c', '#d4af37'], ['festive', 'guest'], 4.9, 19, 'A floor-length maroon anarkali with a farshi flare and embroidered dupatta.'),
  P('pink-flared-anarkali', 'Pink Flared Anarkali', 'anarkalis', 5499, null, 20777197, ['#e58ac0', '#fff'], ['new', 'pastel'], 4.7, 23, 'A playful pink anarkali that twirls beautifully — made for sangeet nights.'),
  P('peacock-floral-anarkali', 'Peacock Floral Anarkali', 'anarkalis', 4999, null, 20690523, ['#2d7f7a', '#f2c14e'], ['best', 'festive'], 4.8, 44, 'Peacock-teal floral anarkali with a delicate printed dupatta.'),
  P('turquoise-gota-anarkali', 'Turquoise Gota Set', 'anarkalis', 5999, 6999, 7685492, ['#26b3c4', '#f2c14e'], ['festive', 'offer'], 4.6, 17, 'Turquoise skirt with a mustard choli and gota detailing — festive and fun.'),

  // ---------- CO-ORD SETS ----------
  P('blush-floral-coord', 'Printed Kurti Set', 'coord-sets', 2899, 3999, 20690520, ['#f4d6d6', '#c23b4b'], ['best', 'offer', 'pastel'], 4.8, 45, 'Blush floral kurta and pant co-ord with a sheer dupatta.'),
  P('indigo-print-coord', 'Indigo Print Co-ord Set', 'coord-sets', 2499, null, 20690516, ['#2c3e75', '#fff'], ['everyday', 'new'], 4.6, 28, 'Indigo printed shirt-kurta and pants — easy, breezy, effortless.'),
  P('garden-print-coord', 'Garden Print Co-ord', 'coord-sets', 2699, null, 20690519, ['#f5e8e6', '#c23b4b'], ['new', 'pastel'], 4.7, 21, 'A garden-print co-ord in soft cotton with a contrast dupatta.'),
  P('sage-lounge-coord', 'Sage Lounge Co-ord', 'coord-sets', 2199, 2699, 25184992, ['#d6e2d6', '#fff'], ['everyday', 'offer'], 4.5, 32, 'Relaxed sage co-ord for slow mornings and weekend brunches.'),
  P('mint-kaftan-coord', 'Mint Kaftan Co-ord', 'coord-sets', 2599, null, 25184998, ['#cfe5d8', '#3f4a8a'], ['everyday'], 4.6, 17, 'A mint printed kaftan top with straight pants.'),
  P('beige-kurta-coord', 'Beige Kurta Co-ord', 'coord-sets', 3199, null, 20777199, ['#e4d9c6', '#fff'], ['new'], 4.7, 14, 'Beige embroidered kurta co-ord with a soft-texture dupatta.'),
  P('teal-printed-coord', 'Teal Printed Co-ord', 'coord-sets', 2799, 3299, 25184993, ['#2d6f7a', '#c23b4b'], ['offer', 'best'], 4.7, 39, 'Teal printed co-ord with a vivid ajrakh-inspired dupatta.'),

  // ---------- ACCESSORIES ----------
  P('gold-crystal-potli', 'Gold Crystal Potli', 'accessories', 1999, 2499, 4627902, ['#d4af37'], ['bridal', 'offer', 'new'], 4.8, 41, 'A crystal-studded gold potli clutch with a chain strap — the perfect bridal companion.', { includes: 'Potli with chain' }),
  P('embroidered-bridal-juttis', 'Embroidered Bridal Juttis', 'accessories', 1499, null, 27164016, ['#f1ece4', '#c23b4b'], ['bridal', 'best'], 4.7, 63, 'Hand-embroidered juttis with cushioned soles for all-day comfort.', { fit: 'Sizes 36 – 41' }),
  P('phulkari-juttis', 'Phulkari Juttis', 'accessories', 1199, null, 12656647, ['#e23d7b', '#f2c14e'], ['festive'], 4.6, 27, 'Colourful Punjabi juttis with phulkari-inspired threadwork.', { fit: 'Sizes 36 – 41' }),
  P('handwoven-bag-set', 'Handwoven Bag Set', 'accessories', 1799, null, 8187056, ['#c9b49a', '#2a1846'], ['everyday', 'new'], 4.5, 12, 'A set of handwoven and embroidered bags made by women artisan collectives.'),
  P('pastel-beaded-clutch', 'Pastel Beaded Clutch', 'accessories', 1299, 1599, 9392091, ['#e6dcc7'], ['offer', 'guest'], 4.6, 18, 'A beaded box clutch in soft champagne — dainty and dazzling.')
];

// accessories also belong to the 'accessories' collection
PRODUCTS.forEach(p => { if (p.cat === 'accessories' && !p.tags.includes('accessories')) p.tags.push('accessories'); });

// auto gallery: product image + 2 more from the same category
PRODUCTS.forEach((p, i, all) => {
  const same = all.filter(x => x.cat === p.cat && x.id !== p.id);
  p.gallery = [p.img, ...[same[i % same.length], same[(i + 3) % same.length]].filter(Boolean).map(x => x.img)].filter((v, k, a) => a.indexOf(v) === k);
});

const TESTIMONIALS = [
  { name: 'Anjali Sharma', img: IMG(18380710), text: 'The fabric quality is amazing and the fit is just perfect. I received so many compliments!' },
  { name: 'Ritika Verma', img: IMG(20158866), text: 'Beautiful collection and super fast delivery. Will definitely shop again!' },
  { name: 'Pooja Singh', img: IMG(9036925), text: 'Loved the design and colour. Exactly as shown on the website.' },
  { name: 'Neha Kapoor', img: IMG(15602468), text: 'Great customer support and hassle-free exchange process. Highly recommended!' },
  { name: 'Simran Kaur', img: IMG(20777209), text: 'My bridal lehenga was a dream — the team helped with every fitting detail.' }
];

const formatPrice = n => '₹' + n.toLocaleString('en-IN');
const getProduct = id => PRODUCTS.find(p => p.id === id);
