/*
 * All words on the site in English and Tamil.
 * Text that differs for the men's and women's hostels is an object: { women: '…', men: '…' }.
 */

export const LANGS = [
  { code: 'en', label: 'English', htmlLang: 'en-IN' },
  { code: 'ta', label: 'தமிழ்', htmlLang: 'ta' },
]

export const T = {
  en: {
    brand: 'Padmavathiamma',
    brandSub: 'Women’s and men’s hostels, Saravanampatti',
    langLabel: 'Choose language',
    demo: 'Demo website · prices and photos are samples',
    sample: 'sample',
    addrTodo: 'address to be updated',
    nav: { branches: 'Branches', rooms: 'Rooms & rent', food: 'Food', facilities: 'Facilities', faq: 'Questions' },

    heroEyebrow: 'Saravanampatti, Coimbatore',
    heroTitle: 'Safe, homely hostels — separate for women and men.',
    heroText:
      'Seven branches in Saravanampatti, close to KGiSL Tech Park and the colleges on Sathy Road. Clean rooms, home-style food three times a day and people who look after you.',
    separateNote: 'Women’s and men’s hostels are in separate buildings. This is not a co-living PG.',
    choose: 'Which hostel are you looking for?',
    whoName: { women: 'Women’s Hostel', men: 'Men’s Hostel' },
    whoShort: { women: 'Women', men: 'Men' },
    whoFor: { women: 'For working women & students', men: 'For working men & students' },
    branchCount: (n) => `${n} branches`,
    viewBranches: 'See branches',
    fromRent: (r) => `From ${r}`,
    call: 'Call now',
    whatsapp: 'WhatsApp',
    showingFor: 'Showing details for',

    stats: [
      { big: '7', small: 'branches in Saravanampatti' },
      { big: '3', small: 'meals every day' },
      { big: '24×7', small: 'water & security' },
      { big: '4.4★', small: 'W1 rating on Google (250 reviews)' },
    ],

    branchesTitle: { women: 'Women’s hostel branches', men: 'Men’s hostel branches' },
    branchesNote: 'Tap a branch to see it on the map. One number for all branches.',
    onGoogle: (r, n) => `${r}★ on Google (${n} reviews)`,
    directions: 'Directions',
    onMap: 'On the map',
    selected: 'Showing on map',

    roomsTitle: 'Rooms & monthly rent',
    roomsNote: 'Rent includes food, Wi-Fi, water and electricity. No surprise bills.',
    perMonth: '/ month',
    sharing: (n) => `${n} sharing`,
    popular: 'Most chosen',
    roomIncludes: ['Cot, mattress & pillow', 'Personal cupboard', 'Breakfast, lunch & dinner', 'Wi-Fi & power backup'],
    advance: (m) => `Advance: ${m} month rent (refundable when you leave).`,
    askRoom: 'Ask for this room',
    waRoom: (who, n) =>
      `Hello, I want to know about a ${n}-sharing room in the Padmavathiamma ${who === 'women' ? "Women's" : "Men's"} Hostel.`,

    foodTitle: 'Home-style food, every day',
    foodNote: 'South Indian breakfast, full meals for lunch and a light dinner. Non-veg twice a week.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    daysShort: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    daysLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    meals: { b: 'Breakfast', l: 'Lunch', d: 'Dinner' },
    mealTimes: { b: '7:30 – 9:30 AM', l: '12:30 – 2:30 PM', d: '7:30 – 9:30 PM' },
    nonVeg: 'Non-veg day',
    vegOnly: 'Veg',
    today: 'Today',
    foodPromise: ['Cooked fresh in our own kitchen', 'RO drinking water', 'Weekly menu, no repeats on the same day'],

    facilitiesTitle: 'Everything you need, already here',
    facilities: {
      food: 'Breakfast, lunch & dinner',
      wifi: 'High-speed Wi-Fi',
      water: 'RO drinking water',
      hotwater: 'Hot water',
      power: 'Power backup',
      cctv: 'CCTV & night security',
      laundry: 'Washing machine',
      cleaning: 'Daily room cleaning',
      bike: 'Two-wheeler parking',
      cot: 'Cot, bed & cupboard',
    },
    galleryTitle: 'Take a look inside',
    gallery: { room: 'Rooms', food: 'Food', study: 'Study & work space', bed: 'Clean beds' },

    parentsTitle: 'For parents',
    parentsText: {
      women: 'Sending your daughter to a new city? Here is how we keep her safe and comfortable.',
      men: 'Sending your son to a new city? Here is how we keep him safe and comfortable.',
    },
    parents: {
      women: [
        { t: 'Women-only building', d: 'Only women stay here. Men are not allowed beyond the visiting area.' },
        { t: 'Lady warden on site', d: 'A lady warden is always here to help — day and night.' },
        { t: 'CCTV & gate security', d: 'CCTV at the gate and common areas. Gate closes at night.' },
        { t: 'Call any time', d: 'Parents can call the hostel directly to check in.' },
      ],
      men: [
        { t: 'Safe and watched', d: 'CCTV at the gate and common areas. Gate closes at night.' },
        { t: 'Warden on site', d: 'Someone is always here to help — day and night.' },
        { t: 'Good food', d: 'Fresh, home-style meals three times a day.' },
        { t: 'Call any time', d: 'Parents can call the hostel directly to check in.' },
      ],
    },
    rulesTitle: 'Simple house rules',
    rules: {
      women: [
        'Women only. Visitors in the visiting area.',
        'Gate closes at 9:30 PM. Inform the warden if you are late.',
        'Night-shift workers: tell the warden your shift timing.',
        'One month notice before leaving.',
      ],
      men: [
        'Men only. Visitors in the visiting area.',
        'Gate closes at 10:30 PM. Inform the warden if you are late.',
        'No smoking or alcohol inside the hostel.',
        'One month notice before leaving.',
      ],
    },

    nearbyTitle: 'Close to where you study and work',
    nearbyKinds: { work: 'Work', study: 'Study', daily: 'Daily needs' },

    formTitle: 'Book a visit',
    formText: 'Fill this and send it to us on WhatsApp. We will call you back.',
    timings: 'Visiting time: every day, 9:00 AM – 8:00 PM',
    fName: 'Your name',
    fHostel: 'Hostel',
    fBranch: 'Branch',
    fAnyBranch: 'Any branch',
    fFor: 'I am a',
    fForOpts: ['Student', 'Working', 'Parent'],
    fRoom: 'Room type',
    fWhen: 'When do you want to join?',
    fWhenOpts: ['This week', 'This month', 'Next month'],
    fSend: 'Send on WhatsApp',
    fNeedName: 'Please type your name.',
    waForm: ({ name, who, hostel, branch, room, when }) =>
      `Hello, I am ${name} (${who}). I am looking for a ${room} room in the Padmavathiamma ${hostel}${branch ? `, branch ${branch}` : ''}. I want to join ${when.toLowerCase()}. Please call me.`,

    faqTitle: 'Common questions',
    faq: [
      { q: 'Are the men’s and women’s hostels together?', a: 'No. They are separate buildings with separate entrances. Women’s branches are W1–W5 and men’s branches are M1–M2.' },
      { q: 'Is food included in the rent?', a: 'Yes. Breakfast, lunch and dinner are included every day.' },
      { q: 'Can I see the room before joining?', a: 'Yes. Call or WhatsApp us and visit any day between 9 AM and 8 PM.' },
      { q: 'What documents are needed?', a: 'One ID proof (Aadhaar), a photo, and your college or office ID.' },
      { q: 'Is there a minimum stay?', a: 'No long lock-in. Please give one month notice before you leave.' },
    ],

    footerNote: 'Separate hostels for women (W1–W5) and men (M1–M2) in Saravanampatti, Coimbatore',
  },

  ta: {
    brand: 'பத்மாவதியம்மா',
    brandSub: 'மகளிர் & ஆண்கள் விடுதி, சரவணம்பட்டி',
    langLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    demo: 'மாதிரி இணையதளம் · விலை, படங்கள் மாதிரி மட்டுமே',
    sample: 'மாதிரி',
    addrTodo: 'முகவரி புதுப்பிக்கப்படும்',
    nav: { branches: 'கிளைகள்', rooms: 'அறை & வாடகை', food: 'உணவு', facilities: 'வசதிகள்', faq: 'கேள்விகள்' },

    heroEyebrow: 'சரவணம்பட்டி, கோயம்புத்தூர்',
    heroTitle: 'பாதுகாப்பான, வீடு போன்ற விடுதிகள் — பெண்களுக்கும் ஆண்களுக்கும் தனித்தனியாக.',
    heroText:
      'சரவணம்பட்டியில் ஏழு கிளைகள், KGiSL டெக் பார்க் மற்றும் சத்தி ரோடு கல்லூரிகளுக்கு அருகில். சுத்தமான அறைகள், தினமும் மூன்று வேளை வீட்டுச் சாப்பாடு, அக்கறையுடன் பார்த்துக்கொள்ளும் மனிதர்கள்.',
    separateNote: 'மகளிர் மற்றும் ஆண்கள் விடுதிகள் தனித்தனி கட்டிடங்களில் உள்ளன. இது கோ-லிவிங் PG அல்ல.',
    choose: 'எந்த விடுதி தேடுகிறீர்கள்?',
    whoName: { women: 'மகளிர் விடுதி', men: 'ஆண்கள் விடுதி' },
    whoShort: { women: 'பெண்கள்', men: 'ஆண்கள்' },
    whoFor: { women: 'வேலை செய்யும் பெண்கள் & மாணவிகளுக்கு', men: 'வேலை செய்யும் ஆண்கள் & மாணவர்களுக்கு' },
    branchCount: (n) => `${n} கிளைகள்`,
    viewBranches: 'கிளைகளைப் பார்க்க',
    fromRent: (r) => `${r} முதல்`,
    call: 'இப்போது அழைக்கவும்',
    whatsapp: 'வாட்ஸ்அப்',
    showingFor: 'விவரங்கள்:',

    stats: [
      { big: '7', small: 'கிளைகள் சரவணம்பட்டியில்' },
      { big: '3', small: 'வேளை உணவு தினமும்' },
      { big: '24×7', small: 'தண்ணீர் & பாதுகாப்பு' },
      { big: '4.4★', small: 'W1 கூகுள் மதிப்பீடு (250 விமர்சனங்கள்)' },
    ],

    branchesTitle: { women: 'மகளிர் விடுதி கிளைகள்', men: 'ஆண்கள் விடுதி கிளைகள்' },
    branchesNote: 'வரைபடத்தில் பார்க்க ஒரு கிளையைத் தொடுங்கள். எல்லா கிளைகளுக்கும் ஒரே எண்.',
    onGoogle: (r, n) => `கூகுளில் ${r}★ (${n} விமர்சனங்கள்)`,
    directions: 'வழி காட்டு',
    onMap: 'வரைபடத்தில்',
    selected: 'வரைபடத்தில் காட்டப்படுகிறது',

    roomsTitle: 'அறைகள் & மாத வாடகை',
    roomsNote: 'வாடகையில் உணவு, Wi-Fi, தண்ணீர், மின்சாரம் எல்லாம் அடங்கும். கூடுதல் பில் இல்லை.',
    perMonth: '/ மாதம்',
    sharing: (n) => `${n} பேர் அறை`,
    popular: 'அதிகம் தேர்வு',
    roomIncludes: ['கட்டில், மெத்தை, தலையணை', 'தனி அலமாரி', 'காலை, மதியம், இரவு உணவு', 'Wi-Fi & பவர் பேக்கப்'],
    advance: (m) => `முன்பணம்: ${m} மாத வாடகை (விடுதியை விட்டுச் செல்லும்போது திருப்பித் தரப்படும்).`,
    askRoom: 'இந்த அறை பற்றி கேட்க',
    waRoom: (who, n) =>
      `வணக்கம், பத்மாவதியம்மா ${who === 'women' ? 'மகளிர்' : 'ஆண்கள்'} விடுதியில் ${n} பேர் அறை பற்றி தெரிந்துகொள்ள விரும்புகிறேன்.`,

    foodTitle: 'தினமும் வீட்டுச் சாப்பாடு',
    foodNote: 'காலையில் டிபன், மதியம் முழு சாப்பாடு, இரவு லேசான உணவு. வாரம் இரண்டு நாள் அசைவம்.',
    days: ['திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி', 'ஞாயிறு'],
    daysShort: ['தி', 'செ', 'பு', 'வி', 'வெ', 'ச', 'ஞா'],
    daysLong: ['திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி', 'ஞாயிறு'],
    meals: { b: 'காலை உணவு', l: 'மதிய உணவு', d: 'இரவு உணவு' },
    mealTimes: { b: 'காலை 7:30 – 9:30', l: 'மதியம் 12:30 – 2:30', d: 'இரவு 7:30 – 9:30' },
    nonVeg: 'அசைவ நாள்',
    vegOnly: 'சைவம்',
    today: 'இன்று',
    foodPromise: ['எங்கள் சமையலறையில் புதிதாக சமைக்கப்படுகிறது', 'RO குடிநீர்', 'வார மெனு — ஒரே உணவு திரும்ப வராது'],

    facilitiesTitle: 'தேவையான எல்லாம் இங்கே உள்ளது',
    facilities: {
      food: 'காலை, மதியம், இரவு உணவு',
      wifi: 'வேகமான Wi-Fi',
      water: 'RO குடிநீர்',
      hotwater: 'சுடுதண்ணீர்',
      power: 'பவர் பேக்கப்',
      cctv: 'CCTV & இரவு காவல்',
      laundry: 'வாஷிங் மெஷின்',
      cleaning: 'தினசரி அறை சுத்தம்',
      bike: 'இருசக்கர வாகன நிறுத்தம்',
      cot: 'கட்டில், மெத்தை, அலமாரி',
    },
    galleryTitle: 'உள்ளே ஒரு பார்வை',
    gallery: { room: 'அறைகள்', food: 'உணவு', study: 'படிக்க & வேலை செய்ய இடம்', bed: 'சுத்தமான படுக்கை' },

    parentsTitle: 'பெற்றோர்களுக்கு',
    parentsText: {
      women: 'உங்கள் மகளை புதிய ஊருக்கு அனுப்புகிறீர்களா? அவரை பாதுகாப்பாகவும் வசதியாகவும் நாங்கள் பார்த்துக்கொள்கிறோம்.',
      men: 'உங்கள் மகனை புதிய ஊருக்கு அனுப்புகிறீர்களா? அவரை பாதுகாப்பாகவும் வசதியாகவும் நாங்கள் பார்த்துக்கொள்கிறோம்.',
    },
    parents: {
      women: [
        { t: 'பெண்களுக்கு மட்டுமான கட்டிடம்', d: 'பெண்கள் மட்டுமே தங்குவர். ஆண்கள் வரவேற்பு பகுதிக்கு மேல் அனுமதி இல்லை.' },
        { t: 'பெண் வார்டன் எப்போதும் இருப்பார்', d: 'பகலும் இரவும் உதவிக்கு பெண் வார்டன் இருப்பார்.' },
        { t: 'CCTV & கேட் பாதுகாப்பு', d: 'வாசலிலும் பொது இடங்களிலும் CCTV. இரவில் கேட் மூடப்படும்.' },
        { t: 'எப்போது வேண்டுமானாலும் அழைக்கலாம்', d: 'பெற்றோர் நேரடியாக விடுதிக்கு அழைத்துப் பேசலாம்.' },
      ],
      men: [
        { t: 'பாதுகாப்பு', d: 'வாசலிலும் பொது இடங்களிலும் CCTV. இரவில் கேட் மூடப்படும்.' },
        { t: 'வார்டன் எப்போதும் இருப்பார்', d: 'பகலும் இரவும் உதவிக்கு ஒருவர் இருப்பார்.' },
        { t: 'நல்ல உணவு', d: 'தினமும் மூன்று வேளை புதிய வீட்டுச் சாப்பாடு.' },
        { t: 'எப்போது வேண்டுமானாலும் அழைக்கலாம்', d: 'பெற்றோர் நேரடியாக விடுதிக்கு அழைத்துப் பேசலாம்.' },
      ],
    },
    rulesTitle: 'எளிய விதிமுறைகள்',
    rules: {
      women: [
        'பெண்களுக்கு மட்டும். பார்வையாளர்கள் வரவேற்பு பகுதியில் மட்டும்.',
        'இரவு 9:30-க்கு கேட் மூடப்படும். தாமதமானால் வார்டனிடம் சொல்லுங்கள்.',
        'இரவுப் பணி செய்பவர்கள் தங்கள் ஷிப்ட் நேரத்தை வார்டனிடம் சொல்லவும்.',
        'விடுதியை விட்டுச் செல்ல ஒரு மாதம் முன் சொல்ல வேண்டும்.',
      ],
      men: [
        'ஆண்களுக்கு மட்டும். பார்வையாளர்கள் வரவேற்பு பகுதியில் மட்டும்.',
        'இரவு 10:30-க்கு கேட் மூடப்படும். தாமதமானால் வார்டனிடம் சொல்லுங்கள்.',
        'விடுதிக்குள் புகைபிடித்தல், மது அருந்துதல் கூடாது.',
        'விடுதியை விட்டுச் செல்ல ஒரு மாதம் முன் சொல்ல வேண்டும்.',
      ],
    },

    nearbyTitle: 'படிக்கும், வேலை செய்யும் இடங்களுக்கு அருகில்',
    nearbyKinds: { work: 'வேலை', study: 'படிப்பு', daily: 'அன்றாட தேவைகள்' },

    formTitle: 'நேரில் பார்க்க முன்பதிவு',
    formText: 'இதை நிரப்பி வாட்ஸ்அப்பில் அனுப்புங்கள். நாங்கள் உங்களை அழைப்போம்.',
    timings: 'பார்வை நேரம்: எல்லா நாட்களும், காலை 9:00 – மாலை 8:00',
    fName: 'உங்கள் பெயர்',
    fHostel: 'விடுதி',
    fBranch: 'கிளை',
    fAnyBranch: 'எந்த கிளையும்',
    fFor: 'நான் ஒரு',
    fForOpts: ['மாணவர்', 'வேலை செய்பவர்', 'பெற்றோர்'],
    fRoom: 'அறை வகை',
    fWhen: 'எப்போது சேர விரும்புகிறீர்கள்?',
    fWhenOpts: ['இந்த வாரம்', 'இந்த மாதம்', 'அடுத்த மாதம்'],
    fSend: 'வாட்ஸ்அப்பில் அனுப்பு',
    fNeedName: 'உங்கள் பெயரை தட்டச்சு செய்யுங்கள்.',
    waForm: ({ name, who, hostel, branch, room, when }) =>
      `வணக்கம், நான் ${name} (${who}). பத்மாவதியம்மா ${hostel}${branch ? ` ${branch} கிளையில்` : 'யில்'} ${room} தேவை. ${when} சேர விரும்புகிறேன். தயவுசெய்து என்னை அழைக்கவும்.`,

    faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faq: [
      { q: 'ஆண்கள், மகளிர் விடுதி ஒன்றாக உள்ளதா?', a: 'இல்லை. தனித்தனி கட்டிடங்கள், தனித்தனி வாசல்கள். மகளிர் கிளைகள் W1–W5, ஆண்கள் கிளைகள் M1–M2.' },
      { q: 'வாடகையில் உணவு அடங்குமா?', a: 'ஆம். தினமும் காலை, மதியம், இரவு உணவு அடங்கும்.' },
      { q: 'சேருவதற்கு முன் அறையைப் பார்க்கலாமா?', a: 'ஆம். அழைத்தோ வாட்ஸ்அப் செய்தோ காலை 9 முதல் மாலை 8 வரை வரலாம்.' },
      { q: 'என்ன ஆவணங்கள் தேவை?', a: 'ஒரு அடையாள அட்டை (ஆதார்), ஒரு புகைப்படம், கல்லூரி அல்லது அலுவலக ID.' },
      { q: 'குறைந்தபட்சம் எத்தனை மாதம் தங்க வேண்டும்?', a: 'நீண்ட கட்டாயம் இல்லை. செல்வதற்கு ஒரு மாதம் முன் சொன்னால் போதும்.' },
    ],

    footerNote: 'மகளிர் (W1–W5) மற்றும் ஆண்கள் (M1–M2) தனித்தனி விடுதிகள், சரவணம்பட்டி, கோயம்புத்தூர்',
  },
}

/* Dish names for the weekly menu. */
export const DISHES = {
  en: {
    idli: 'Idli', dosa: 'Dosa', pongal: 'Pongal', upma: 'Upma', poori: 'Poori', vada: 'Vada',
    chutney: 'Chutney', sambar: 'Sambar', masala: 'Potato masala', rice: 'Rice', rasam: 'Rasam',
    poriyal: 'Poriyal', kootu: 'Kootu', curd: 'Curd', chapati: 'Chapati', kurma: 'Veg kurma',
    parotta: 'Parotta', eggCurry: 'Egg curry', chickenCurry: 'Chicken curry', chickenBiryani: 'Chicken biryani', raita: 'Raita',
  },
  ta: {
    idli: 'இட்லி', dosa: 'தோசை', pongal: 'பொங்கல்', upma: 'உப்புமா', poori: 'பூரி', vada: 'வடை',
    chutney: 'சட்னி', sambar: 'சாம்பார்', masala: 'உருளைக்கிழங்கு மசாலா', rice: 'சாதம்', rasam: 'ரசம்',
    poriyal: 'பொரியல்', kootu: 'கூட்டு', curd: 'தயிர்', chapati: 'சப்பாத்தி', kurma: 'வெஜ் குருமா',
    parotta: 'பரோட்டா', eggCurry: 'முட்டை குழம்பு', chickenCurry: 'சிக்கன் குழம்பு', chickenBiryani: 'சிக்கன் பிரியாணி', raita: 'தயிர் பச்சடி',
  },
}
