/*
 * Business details in one place.
 * Phone and the addresses marked `fromGoogle` come from the public Google listings.
 * Everything else is SAMPLE content for the proposal: confirm with the owner before going live.
 */

/* While true, the site shows a "demo" ribbon and small "sample" tags on placeholder content. */
export const DEMO = true

export const NAME = 'Padmavathiamma Hostels'
export const PHONE_DISPLAY = '98946 98569'
export const PHONE_TEL = '+919894698569'
export const WHATSAPP = '919894698569'

export const whatsappLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
export const mapEmbed = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`
export const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

/*
 * Branches. Men and women stay in separate buildings — this is not a co-living PG.
 * `address` is shown in both languages (Tamil in `addressTa`). `todo: true` = placeholder address, replace later.
 * `rating`/`reviews` are from Google at the time of writing; leave null to hide.
 */
export const BRANCHES = [
  {
    code: 'W1', who: 'women', fromGoogle: true, rating: 4.4, reviews: 250,
    address: 'No. 5C-1, Cross Street, Kaani Nilam, opp. Padhmavathiamma Garden, near Ruby School, Saravanampatti, Coimbatore – 641035',
    addressTa: 'எண் 5C-1, கிராஸ் தெரு, காணி நிலம், பத்மாவதியம்மா கார்டன் எதிரில், ரூபி பள்ளி அருகில், சரவணம்பட்டி, கோயம்புத்தூர் – 641035',
    map: 'Padhmavathiamma Womens Hostel, Kaani Nilam, Saravanampatti, Coimbatore',
  },
  {
    code: 'W2', who: 'women', fromGoogle: true, rating: 4.1, reviews: 174,
    address: 'No. 345/2, Thudiyalur Road, near Indian Oil petrol bunk & Vivegam CBSE School, Saravanampatti, Coimbatore – 641035',
    addressTa: 'எண் 345/2, துடியலூர் ரோடு, இந்தியன் ஆயில் பெட்ரோல் பங்க் & விவேகம் CBSE பள்ளி அருகில், சரவணம்பட்டி, கோயம்புத்தூர் – 641035',
    map: 'Padhmavathiamma Women’s Hostel, 345/2 Thudiyalur Road, Saravanampatti, Coimbatore',
  },
  {
    code: 'W3', who: 'women', fromGoogle: true, rating: null, reviews: null,
    address: 'No. 42, Hospital Street (behind Gandhi statue), Saravanampatti, Coimbatore – 641035',
    addressTa: 'எண் 42, ஹாஸ்பிடல் தெரு (காந்தி சிலை பின்புறம்), சரவணம்பட்டி, கோயம்புத்தூர் – 641035',
    map: 'Padhmavathiamma womens hostel, 42 Hospital Street, Saravanampatti, Coimbatore',
  },
  {
    code: 'W4', who: 'women', todo: true, rating: null, reviews: null,
    address: 'Saravanampatti, Coimbatore – 641035 (full address to be added)',
    addressTa: 'சரவணம்பட்டி, கோயம்புத்தூர் – 641035 (முழு முகவரி சேர்க்கப்படும்)',
    map: 'Saravanampatti, Coimbatore 641035',
  },
  {
    code: 'W5', who: 'women', todo: true, rating: null, reviews: null,
    address: 'Saravanampatti, Coimbatore – 641035 (full address to be added)',
    addressTa: 'சரவணம்பட்டி, கோயம்புத்தூர் – 641035 (முழு முகவரி சேர்க்கப்படும்)',
    map: 'Saravanampatti, Coimbatore 641035',
  },
  {
    code: 'M1', who: 'men', fromGoogle: true, rating: null, reviews: null,
    address: 'No. 15/56, Anna Nagar, near Food Street Fiesta, Saravanampatti, Coimbatore – 641035',
    addressTa: 'எண் 15/56, அண்ணா நகர், ஃபுட் ஸ்ட்ரீட் ஃபியஸ்டா அருகில், சரவணம்பட்டி, கோயம்புத்தூர் – 641035',
    map: "Padmavathiamma Men's Hostel, Anna Nagar, Saravanampatti, Coimbatore 641035",
  },
  {
    code: 'M2', who: 'men', todo: true, rating: null, reviews: null,
    address: 'Saravanampatti, Coimbatore – 641035 (full address to be added)',
    addressTa: 'சரவணம்பட்டி, கோயம்புத்தூர் – 641035 (முழு முகவரி சேர்க்கப்படும்)',
    map: 'Saravanampatti, Coimbatore 641035',
  },
]

/* SAMPLE monthly rent, food included. Same for men and women until the owner confirms. */
export const ROOMS = [
  { id: 'two', beds: 2, rent: 7000, popular: false },
  { id: 'three', beds: 3, rent: 6000, popular: true },
  { id: 'four', beds: 4, rent: 5200, popular: false },
]
export const ADVANCE_MONTHS = 1 /* SAMPLE */

/* SAMPLE weekly menu. Keys point to dish names in i18n.js. `nv` marks a non-veg day. */
export const MENU = [
  { b: ['idli', 'sambar', 'chutney'], l: ['rice', 'sambar', 'rasam', 'poriyal', 'curd'], d: ['chapati', 'kurma'] },
  { b: ['pongal', 'vada', 'chutney'], l: ['rice', 'kootu', 'rasam', 'poriyal', 'curd'], d: ['dosa', 'sambar'] },
  { b: ['dosa', 'chutney'], l: ['rice', 'eggCurry', 'rasam', 'poriyal', 'curd'], d: ['chapati', 'chickenCurry'], nv: true },
  { b: ['poori', 'masala'], l: ['rice', 'sambar', 'rasam', 'poriyal', 'curd'], d: ['idli', 'chutney'] },
  { b: ['idli', 'sambar', 'chutney'], l: ['rice', 'kootu', 'rasam', 'poriyal', 'curd'], d: ['parotta', 'kurma'] },
  { b: ['upma', 'chutney'], l: ['rice', 'sambar', 'rasam', 'poriyal', 'curd'], d: ['dosa', 'chutney'] },
  { b: ['dosa', 'sambar'], l: ['chickenBiryani', 'raita'], d: ['chapati', 'kurma'], nv: true },
]

/* Facilities (lucide icon names). SAMPLE: confirm each with the owner. */
export const FACILITIES = [
  { id: 'food', icon: 'UtensilsCrossed' },
  { id: 'wifi', icon: 'Wifi' },
  { id: 'water', icon: 'Droplets' },
  { id: 'hotwater', icon: 'ShowerHead' },
  { id: 'power', icon: 'Zap' },
  { id: 'cctv', icon: 'Cctv' },
  { id: 'laundry', icon: 'WashingMachine' },
  { id: 'cleaning', icon: 'Sparkles' },
  { id: 'bike', icon: 'Bike' },
  { id: 'cot', icon: 'BedDouble' },
]

/* Well-known places around Saravanampatti. Proper nouns stay in English. */
export const NEARBY = [
  { kind: 'work', name: 'KGiSL Tech Park' },
  { kind: 'work', name: 'Saravanampatti IT corridor (Sathy Road)' },
  { kind: 'study', name: 'Kumaraguru College of Technology' },
  { kind: 'study', name: 'Sri Ramakrishna Engineering College' },
  { kind: 'study', name: 'SNS College of Technology' },
  { kind: 'daily', name: 'Prozone Mall' },
  { kind: 'daily', name: 'Saravanampatti bus stop' },
  { kind: 'daily', name: 'Food Street Fiesta' },
]

/* Stock photos stand in until the owner's own photos are added (put them in public/photos and change `src`). */
const u = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`
export const PHOTOS = {
  hero: u('1555854877-bab0e564b8d5', 1100),
  gallery: [
    { key: 'room', src: u('1520277739336-7bf67edfa768') },
    { key: 'food', src: u('1589301760014-d929f3979dbc') },
    { key: 'study', src: u('1519389950473-47ba0277781c') },
    { key: 'bed', src: u('1595526114035-0d45ed16cfbf') },
  ],
}
