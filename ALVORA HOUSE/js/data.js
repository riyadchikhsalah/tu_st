// ALVORA House - Data Store
// Luxury E-Commerce: Furniture, Women's Fashion & Girls' Dresses

export const STORE_CONFIG = {
  name: "ALVORA House",
  tagline: "Fashion • Home • Decor",
  taglineAr: "أزياء راقية • أثاث فاخر • ديكور حصري",
  phone: "+213776679431",
  whatsappNumber: "213776679431",
  formattedPhone: "+213 (0) 776 67 94 31",
  email: "contact@alvorahouse.com",
  currency: "د.ج",
  currencyEn: "DZD",
  logo: "img/photo_43_2026-11-29_18-22-35.jpg",
  freeShippingThreshold: 60000, // Free delivery for orders >= 60,000 DZD
  showroomLocation: "Boulevard Sidi Yahia, Hydra, Alger, Algérie",
  openingHours: "السبت - الخميس: 10:00 صباحاً - 8:30 مساءً"
};

// All 58 Algerian Wilayas with localized delivery pricing (Home delivery & Stop Desk Hub)
export const WILAYAS = [
  { id: 1, code: "01", nameAr: "01 - أدرار", nameFr: "01 - Adrar", homeFee: 1200, deskFee: 800 },
  { id: 2, code: "02", nameAr: "02 - الشلف", nameFr: "02 - Chlef", homeFee: 700, deskFee: 450 },
  { id: 3, code: "03", nameAr: "03 - الأغواط", nameFr: "03 - Laghouat", homeFee: 900, deskFee: 600 },
  { id: 4, code: "04", nameAr: "04 - أم البواقي", nameFr: "04 - Oum El Bouaghi", homeFee: 800, deskFee: 500 },
  { id: 5, code: "05", nameAr: "05 - باتنة", nameFr: "05 - Batna", homeFee: 750, deskFee: 500 },
  { id: 6, code: "06", nameAr: "06 - بجاية", nameFr: "06 - Béjaïa", homeFee: 700, deskFee: 450 },
  { id: 7, code: "07", nameAr: "07 - بسكرة", nameFr: "07 - Biskra", homeFee: 850, deskFee: 550 },
  { id: 8, code: "08", nameAr: "08 - بشار", nameFr: "08 - Béchar", homeFee: 1200, deskFee: 800 },
  { id: 9, code: "09", nameAr: "09 - البليدة", nameFr: "09 - Blida", homeFee: 500, deskFee: 350 },
  { id: 10, code: "10", nameAr: "10 - البويرة", nameFr: "10 - Bouira", homeFee: 650, deskFee: 400 },
  { id: 11, code: "11", nameAr: "11 - تمنراست", nameFr: "11 - Tamanrasset", homeFee: 1500, deskFee: 1000 },
  { id: 12, code: "12", nameAr: "12 - تبسة", nameFr: "12 - Tébessa", homeFee: 850, deskFee: 550 },
  { id: 13, code: "13", nameAr: "13 - تلمسان", nameFr: "13 - Tlemcen", homeFee: 750, deskFee: 500 },
  { id: 14, code: "14", nameAr: "14 - تيارت", nameFr: "14 - Tiaret", homeFee: 800, deskFee: 500 },
  { id: 15, code: "15", nameAr: "15 - تيزي وزو", nameFr: "15 - Tizi Ouzou", homeFee: 650, deskFee: 400 },
  { id: 16, code: "16", nameAr: "16 - الجزائر العاصمة", nameFr: "16 - Alger", homeFee: 450, deskFee: 300 },
  { id: 17, code: "17", nameAr: "17 - الجلفة", nameFr: "17 - Djelfa", homeFee: 850, deskFee: 550 },
  { id: 18, code: "18", nameAr: "18 - جيجل", nameFr: "18 - Jijel", homeFee: 750, deskFee: 500 },
  { id: 19, code: "19", nameAr: "19 - سطيف", nameFr: "19 - Sétif", homeFee: 700, deskFee: 450 },
  { id: 20, code: "20", nameAr: "20 - سعيدة", nameFr: "20 - Saïda", homeFee: 800, deskFee: 500 },
  { id: 21, code: "21", nameAr: "21 - سكيكدة", nameFr: "21 - Skikda", homeFee: 750, deskFee: 500 },
  { id: 22, code: "22", nameAr: "22 - سيدي بلعباس", nameFr: "22 - Sidi Bel Abbès", homeFee: 750, deskFee: 500 },
  { id: 23, code: "23", nameAr: "23 - عنابة", nameFr: "23 - Annaba", homeFee: 750, deskFee: 500 },
  { id: 24, code: "24", nameAr: "24 - قالمة", nameFr: "24 - Guelma", homeFee: 800, deskFee: 500 },
  { id: 25, code: "25", nameAr: "25 - قسنطينة", nameFr: "25 - Constantine", homeFee: 700, deskFee: 450 },
  { id: 26, code: "26", nameAr: "26 - المدية", nameFr: "26 - Médéa", homeFee: 650, deskFee: 400 },
  { id: 27, code: "27", nameAr: "27 - مستغانم", nameFr: "27 - Mostaganem", homeFee: 750, deskFee: 500 },
  { id: 28, code: "28", nameAr: "28 - المسيلة", nameFr: "28 - M'Sila", homeFee: 800, deskFee: 500 },
  { id: 29, code: "29", nameAr: "29 - معسكر", nameFr: "29 - Mascara", homeFee: 750, deskFee: 500 },
  { id: 30, code: "30", nameAr: "30 - ورقلة", nameFr: "30 - Ouargla", homeFee: 1100, deskFee: 750 },
  { id: 31, code: "31", nameAr: "31 - وهران", nameFr: "31 - Oran", homeFee: 650, deskFee: 400 },
  { id: 32, code: "32", nameAr: "32 - البيض", nameFr: "32 - El Bayadh", homeFee: 1000, deskFee: 700 },
  { id: 33, code: "33", nameAr: "33 - إليزي", nameFr: "33 - Illizi", homeFee: 1500, deskFee: 1000 },
  { id: 34, code: "34", nameAr: "34 - برج بوعريريج", nameFr: "34 - Bordj Bou Arreridj", homeFee: 700, deskFee: 450 },
  { id: 35, code: "35", nameAr: "35 - بومرداس", nameFr: "35 - Boumerdès", homeFee: 500, deskFee: 350 },
  { id: 36, code: "36", nameAr: "36 - الطارف", nameFr: "36 - El Tarf", homeFee: 850, deskFee: 550 },
  { id: 37, code: "37", nameAr: "37 - تندوف", nameFr: "37 - Tindouf", homeFee: 1500, deskFee: 1000 },
  { id: 38, code: "38", nameAr: "38 - تسمسيلت", nameFr: "38 - Tissemsilt", homeFee: 800, deskFee: 500 },
  { id: 39, code: "39", nameAr: "39 - الوادي", nameFr: "39 - El Oued", homeFee: 1000, deskFee: 700 },
  { id: 40, code: "40", nameAr: "40 - خنشلة", nameFr: "40 - Khenchela", homeFee: 850, deskFee: 550 },
  { id: 41, code: "41", nameAr: "41 - سوق أهراس", nameFr: "41 - Souk Ahras", homeFee: 850, deskFee: 550 },
  { id: 42, code: "42", nameAr: "42 - تيبازة", nameFr: "42 - Tipaza", homeFee: 550, deskFee: 350 },
  { id: 43, code: "43", nameAr: "43 - ميلة", nameFr: "43 - Mila", homeFee: 750, deskFee: 500 },
  { id: 44, code: "44", nameAr: "44 - عين الدفلى", nameFr: "44 - Aïn Defla", homeFee: 650, deskFee: 400 },
  { id: 45, code: "45", nameAr: "45 - النعامة", nameFr: "45 - Naâma", homeFee: 1100, deskFee: 750 },
  { id: 46, code: "46", nameAr: "46 - عين تموشنت", nameFr: "46 - Aïn Témouchent", homeFee: 750, deskFee: 500 },
  { id: 47, code: "47", nameAr: "47 - غرداية", nameFr: "47 - Ghardaïa", homeFee: 1000, deskFee: 700 },
  { id: 48, code: "48", nameAr: "48 - غليزان", nameFr: "48 - Relizane", homeFee: 750, deskFee: 500 },
  { id: 49, code: "49", nameAr: "49 - تيميمون", nameFr: "49 - Timimoun", homeFee: 1300, deskFee: 900 },
  { id: 50, code: "50", nameAr: "50 - برج باجي مختار", nameFr: "50 - Bordj Badji Mokhtar", homeFee: 1600, deskFee: 1100 },
  { id: 51, code: "51", nameAr: "51 - أولاد جلال", nameFr: "51 - Ouled Djellal", homeFee: 900, deskFee: 600 },
  { id: 52, code: "52", nameAr: "52 - بني عباس", nameFr: "52 - Béni Abbès", homeFee: 1300, deskFee: 900 },
  { id: 53, code: "53", nameAr: "53 - عين صالح", nameFr: "53 - In Salah", homeFee: 1400, deskFee: 950 },
  { id: 54, code: "54", nameAr: "54 - عين قزام", nameFr: "54 - In Guezzam", homeFee: 1600, deskFee: 1100 },
  { id: 55, code: "55", nameAr: "55 - تقرت", nameFr: "55 - Touggourt", homeFee: 1000, deskFee: 700 },
  { id: 56, code: "56", nameAr: "56 - جانت", nameFr: "56 - Djanet", homeFee: 1600, deskFee: 1100 },
  { id: 57, code: "57", nameAr: "57 - المغير", nameFr: "57 - El M'Ghair", homeFee: 1000, deskFee: 700 },
  { id: 58, code: "58", nameAr: "58 - المنيعة", nameFr: "58 - El Menia", homeFee: 1200, deskFee: 800 }
];

// Product Categories
export const CATEGORIES = [
  {
    id: "all",
    nameAr: "جميع المجموعات",
    nameEn: "All Collections",
    icon: "sparkles",
    count: 21
  },
  {
    id: "furniture",
    nameAr: "أثاث فاخر وديكور",
    nameEn: "Luxury Furniture",
    icon: "armchair",
    descriptionAr: "صالونات ملكية، أطقم زوايا عصرية، وطاولات مصممة بأعلى معايير الإتقان والفخامة",
    count: 10
  },
  {
    id: "women",
    nameAr: "أزياء نسائية راقية",
    nameEn: "Women's Fashion",
    icon: "crown",
    descriptionAr: "فساتين سهرة ملكية، أطقم هوت كوتور مخملية، وحقائب راقية لأرقى المناسبات",
    count: 5
  },
  {
    id: "girls",
    nameAr: "فساتين بنات للأميرات",
    nameEn: "Girls' Dresses",
    icon: "heart",
    descriptionAr: "فساتين كلاسيكية وأرستقراطية بطيات وأزرار لؤلؤية للأميرات الصغيرات",
    count: 6
  }
];

// Products List
export const PRODUCTS = [
  // =================== FURNITURE ===================
  {
    id: "prod-furn-1",
    sku: "ALV-FN-01",
    titleAr: "طقم صالون إميرالد رويال الملكي المخملي",
    titleEn: "The Royal Emerald Velvet Sofa Set",
    category: "furniture",
    subCategory: "sofas",
    price: 135000,
    oldPrice: 155000,
    badge: "الأكثر طلباً",
    rating: 4.9,
    reviewsCount: 38,
    primaryImage: "img/photo_20_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_20_2026-11-29_18-22-35.jpg",
      "img/photo_31_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "تحفة فنية تجمع بين سحر الأخضر الزمردي والتطريز اليدوي الكابتونيه الفاخر مع أرجل خشب زان طبيعي مطلية بحواف ذهبية ناعمة. وسائد فاخرة بنقشات حمار وحشي مخملية تعزز الطابع الملكي للمكان.",
    descriptionEn: "A royal statement piece crafted in imperial emerald velvet, featuring handcrafted diamond-tufted backrest, solid beechwood legs with gold-leaf trim, and coordinated accent pillows.",
    specs: {
      "الخامة الرئيسية": "قماش مخملي إيطالي فاخر مقاوم للسوائل",
      "الهيكل الداخلي": "خشب زان طبيعي روماني معالج ومجفف حرارياً",
      "الحشوة": "إسفنج طبي عالي المرونة HR كثافة 35 كغ/م³",
      "الأبعاد": "العرض 220 سم × العمق 90 سم × الارتفاع 85 سم",
      "الضمان": "ضمان 5 سنوات على الهيكل والإسفنج"
    },
    options: {
      type: "select",
      label: "التهيئة المطلوبة",
      values: [
        { name: "طقم كامل (كنبة 3 مقاعد + كرسي فوتوي)", priceDiff: 35000 },
        { name: "كنبة 3 مقاعد فقط (المعروضة)", priceDiff: 0 },
        { name: "كنبة مع كرسين فوتوي VIP", priceDiff: 65000 }
      ]
    },
    colors: [
      { name: "أخضر زمردي معتق", hex: "#0b4d3c" },
      { name: "أزرق ملكي رويال", hex: "#16284e" },
      { name: "بيج لؤلؤي دافئ", hex: "#e7dec8" }
    ]
  },
  {
    id: "prod-furn-2",
    sku: "ALV-FN-02",
    titleAr: "كرسي فوتوي إميرالد رويال بظهر كابتونيه ووسادة ذهبية",
    titleEn: "Royal Emerald Accent Wingback Armchair",
    category: "furniture",
    subCategory: "chairs",
    price: 42000,
    oldPrice: 48000,
    badge: "قطعة مميزة",
    rating: 4.8,
    reviewsCount: 22,
    primaryImage: "img/photo_31_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_31_2026-11-29_18-22-35.jpg",
      "img/photo_20_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "كرسي صالون منفرد بتصميم أجنحة ملكي فاخر، مغلف بمخمل مرخم عالي الجودة بدرجات الزمرد والذهب. مرفق بوسادة مخملية صفراء بلون شمس الصباح وأرجل خشب زان أنيقة.",
    descriptionEn: "Elegant wingback accent chair upholstered in marble-patterned emerald velvet, paired with a sun-gold velvet cushion and sleek natural wood legs.",
    specs: {
      "الخامة": "مخمل معتق فاخر بملمس حريري",
      "الهيكل": "خشب زان صلب",
      "الأبعاد": "الارتفاع 105 سم × العرض 82 سم × العمق 80 سم",
      "الوسادة": "مرفقة مجاناً مع الكرسي"
    },
    options: {
      type: "radio",
      label: "لون الأرجل",
      values: [
        { name: "خشب طبيعي فاتح (كما بالصورة)", priceDiff: 0 },
        { name: "خشب بني داكن مع أطراف ذهبية", priceDiff: 2000 }
      ]
    },
    colors: [
      { name: "زمردي معتق", hex: "#0b4d3c" },
      { name: "رمادي ملكي", hex: "#5a5d64" }
    ]
  },
  {
    id: "prod-furn-3",
    sku: "ALV-FN-03",
    titleAr: "صالون زاوية اسكندنافي نورديك بيج كريمي فاخر",
    titleEn: "Nordic Elegance Cream Sectional Corner Sofa",
    category: "furniture",
    subCategory: "sofas",
    price: 148000,
    oldPrice: 168000,
    badge: "جديد 2026",
    rating: 5.0,
    reviewsCount: 45,
    primaryImage: "img/photo_32_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_32_2026-11-29_18-22-35.jpg",
      "img/photo_27_2026-11-29_18-22-35.jpg",
      "img/photo_40_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "صالون زاوية اسكندنافي بتصميم دافئ وبسيط يعكس أقصى درجات الراحة المنزلية. نسيج كتان بوكليه كريمي ناعم الملمس، حشوة إسفنج طبي عالي المرونة، وأرجل خشبية أنيقة تمنح المكان اتساعاً وإشراقاً.",
    descriptionEn: "Contemporary Scandinavian L-shaped sectional sofa in luxurious cream textured linen, offering supreme lounging comfort, clean architectural lines, and sturdy tapered timber legs.",
    specs: {
      "النوع": "صالون زاوية L-Shape",
      "القماش": "كتان كريمي معالج ضد البقع وسهل التنظيف",
      "الأبعاد": "300 سم × 220 سم × الارتفاع 80 سم",
      "الحشوة": "إسفنج طبي متعدد الكثافات D35 لراحة قصوى",
      "الوسائد": "6 وسائد ظهر كبيرة قابلة للنزع والغسيل"
    },
    options: {
      type: "select",
      label: "اتجاه الزاوية (عند الجلوس)",
      values: [
        { name: "زاوية يسار (Left Chise)", priceDiff: 0 },
        { name: "زاوية يمين (Right Chise)", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "بيج كريمي عاجي", hex: "#ece5d8" },
      { name: "رمادي دافئ ساند", hex: "#c8c1b5" },
      { name: "عسلي فاتح", hex: "#d8c2a7" }
    ]
  },
  {
    id: "prod-furn-4",
    sku: "ALV-FN-04",
    titleAr: "صالون زاوية عصري فوغ مع طاولة قهوة سوداء مدمجة",
    titleEn: "Vogue Charcoal & Oatmeal Modern Sectional with Coffee Table",
    category: "furniture",
    subCategory: "sofas",
    price: 165000,
    oldPrice: 185000,
    badge: "مجموعة متكاملة",
    rating: 4.8,
    reviewsCount: 31,
    primaryImage: "img/photo_24_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_24_2026-11-29_18-22-35.jpg",
      "img/photo_39_2026-11-29_18-22-35.jpg",
      "img/photo_41_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "طقم صالون زاوية مودرن بتناغم رائع بين القماش الصوفي المحبوك باللون الرمادي الفحمي والقاعدة الكريمية الأنيقة. يتضمن طاولة قهوة سوداء مصفحة بزجاج عاكس مع درج تخزين مخفي وبوف جلدي إضافي.",
    descriptionEn: "Designer modern sectional combining charcoal tweed seats with ivory upholstered framing. Complete with a modular storage coffee table featuring tempered smoked glass top.",
    specs: {
      "المكونات": "صالون زاوية فسيح + طاولة قهوة سيكوريت + بوف جلدي هدية",
      "الأبعاد الإجمالية": "320 سم × 240 سم",
      "طاولة القهوة": "100 سم × 100 سم مع درج تخزين",
      "القماش": "نسيج شانيل تركي مستورد عالي التحمل"
    },
    options: {
      type: "select",
      label: "عرض الشراء",
      values: [
        { name: "الصالون + طاولة القهوة + البوف (طقم كامل)", priceDiff: 0 },
        { name: "الصالون فقط بدون الطاولة", priceDiff: -25000 }
      ]
    },
    colors: [
      { name: "رمادي فحمي وكريمي", hex: "#4b4947" },
      { name: "رمادي فضي وكحلي", hex: "#2b3b4f" }
    ]
  },
  {
    id: "prod-furn-5",
    sku: "ALV-FN-05",
    titleAr: "صالون باليه رويال الملكي الجزائري بالخشب المنقوش والذهب",
    titleEn: "Palais Royal Algerian Hand-Carved Living Salon with Gilded Tables",
    category: "furniture",
    subCategory: "sofas",
    price: 210000,
    oldPrice: 245000,
    badge: "حرفة يدوية أصيلة",
    rating: 5.0,
    reviewsCount: 19,
    primaryImage: "img/photo_22_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_22_2026-11-29_18-22-35.jpg",
      "img/photo_25_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "صالون تقليدي وعصري فخم يليق بأفخم المنازل الجزائرية. أخشاب صلبة محفورة يدوياً بزخارف أندلسية مغطاة بطلاء برونزي ذهبي معتق، وأقمشة دمشقية فاخرة تتضمن طاولة وسط ثمانية الأضلاع وطاولة قهوة جانبية متطابقة.",
    descriptionEn: "Masterpiece of traditional artisanal woodwork featuring handcrafted floral engravings, champagne-gold gilded accents, luxurious damask upholstery, and twin octagonal tables.",
    specs: {
      "المحتويات": "كنب زاوية كبير + طاولة وسط مثمنة + طاولة جانبية مثمنة",
      "الخشب": "خشب زان أصيل محفور يدوياً بواسطة كبار الحرفيين",
      "القماش": "قماش دمشقي حريري مزخرف مع وسائد أسطوانية ومربعة",
      "الأبعاد": "340 سم × 260 سم"
    },
    options: {
      type: "select",
      label: "خيارات الطاولات",
      values: [
        { name: "الصالون مع الطاولة الكبيرة والصغيرة (طقم كامل)", priceDiff: 0 },
        { name: "الصالون مع الطاولة الكبيرة فقط", priceDiff: -15000 }
      ]
    },
    colors: [
      { name: "شامبين ذهبي وبرونزي", hex: "#b49b77" },
      { name: "فضي ملكي معتق", hex: "#9b9ea3" }
    ]
  },
  {
    id: "prod-furn-6",
    sku: "ALV-FN-06",
    titleAr: "أريكة سيرينيتي ثنائية اللون - أزرق تيل مع بيج عاجي",
    titleEn: "Sérénité Dual-Tone Curved Designer Sofa",
    category: "furniture",
    subCategory: "sofas",
    price: 78000,
    oldPrice: 89000,
    badge: "تصميم مريح",
    rating: 4.7,
    reviewsCount: 17,
    primaryImage: "img/photo_21_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_21_2026-11-29_18-22-35.jpg",
      "img/photo_23_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "كنبة ثلاثية أنيقة بتصميم دائري انسيابي يمزج بين زرقة المحيط التيل والبيج العاجي النقي. وسائد ظهر أسطوانية مريحة تدعم الظهر ومزودة بوسائد نباتية مطرزة بدقة متناهية.",
    descriptionEn: "Sophisticated 3-seater curved sofa marrying serene dusty teal woven fabric with ivory shell casing, cylindrical head-cushions and botanical accent pillows.",
    specs: {
      "السعة": "3 إلى 4 أشخاص براحة تامة",
      "الأبعاد": "الطول 235 سم × العمق 92 سم × الارتفاع 82 سم",
      "القماش": "كتان منسوج ثقيل ضد التمزق وسهل الصيانة",
      "الهيكل": "خشب طبيعي مجفف"
    },
    options: {
      type: "radio",
      label: "المقاس",
      values: [
        { name: "كنبة 3 مقاعد (235 سم)", priceDiff: 0 },
        { name: "كنبة 2 مقاعد (180 سم)", priceDiff: -15000 }
      ]
    },
    colors: [
      { name: "أزرق تيل وعاجي", hex: "#4d7382" },
      { name: "أخضر زيتوني وعاجي", hex: "#5b6b55" }
    ]
  },
  {
    id: "prod-furn-7",
    sku: "ALV-FN-07",
    titleAr: "صالون إمبريال الفاخر بقماش دمشقي مطرز وأذرع منحنية",
    titleEn: "L'Impérial Damask Living Set with Scroll Arms",
    category: "furniture",
    subCategory: "sofas",
    price: 185000,
    oldPrice: 215000,
    badge: "قمة الفخامة",
    rating: 4.9,
    reviewsCount: 27,
    primaryImage: "img/photo_33_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_33_2026-11-29_18-22-35.jpg",
      "img/photo_26_2026-11-29_18-22-35.jpg",
      "img/photo_36_2026-11-29_18-22-35.jpg",
      "img/photo_37_2026-11-29_18-22-35.jpg",
      "img/photo_39_2026-11-29_18-22-35.jpg",
      "img/photo_41_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "من أرقى الصالونات التي تمثل هوية ألڤورا هاوس. قماش حريري دمشقي بنقشات ريشية ناعمة، حشوات وثير تدوم لسنوات، وأذرع دائرية ضخمة مع بطانة مزدوجة توفر فخامة استثنائية لغرفة الاستقبال.",
    descriptionEn: "Unrivaled luxury corner ensemble adorned with feathery damask jacquard weaving, generous scroll arms, double-layered plinth base, and cloud-soft high-resilience cushioning.",
    specs: {
      "الموديل": "إمبريال زاوية ملكي VIP",
      "الأبعاد": "330 سم × 250 سم",
      "نوع القماش": "جاكار دمشقي فاخر مضاف إليه خيوط الحرير واللوريكس",
      "الإسفنج": "طبقات متعددة من الإسفنج الطبي لراحة تدوم طويلاً"
    },
    options: {
      type: "select",
      label: "التهيئة",
      values: [
        { name: "طقم زاوية كامل مع كامل الوسائد (12 وسادة)", priceDiff: 0 },
        { name: "طقم زاوية + طاولة خشبية فخمة مطابقة", priceDiff: 32000 }
      ]
    },
    colors: [
      { name: "شامبين لؤلؤي", hex: "#d7cebd" },
      { name: "فضي حريري", hex: "#c4c7cc" }
    ]
  },
  {
    id: "prod-furn-8",
    sku: "ALV-TB-01",
    titleAr: "طاولة صالون من خشب الزان الطبيعي بسطح زجاجي عاكس",
    titleEn: "Artisan Solid Beechwood Coffee Table with Smoked Glass",
    category: "furniture",
    subCategory: "tables",
    price: 34000,
    oldPrice: 39000,
    badge: "خشب صلب 100%",
    rating: 4.8,
    reviewsCount: 16,
    primaryImage: "img/photo_29_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_29_2026-11-29_18-22-35.jpg"],
    descriptionAr: "طاولة وسط صالون أنيقة مصنوعة من أجود أنواع خشب الزان الصلب بلون الخشب الدافئ. مزودة بسطح زجاجي عاكس سيكوريت عالي المقاومة ورف سفلي عريض للكتب والضيافة.",
    descriptionEn: "Solid natural beechwood square coffee table with framed smoky tempered glass surface and a generous lower display shelf.",
    specs: {
      "المادة": "خشب زان روماني صلب طبيعي 100%",
      "السطح": "زجاج مقوى سيكوريت أسود مدخن سماكة 8 مم",
      "المقاسات": "الطول 90 سم × العرض 90 سم × الارتفاع 45 سم",
      "التشطيب": "ورنيش بولي يوريثان إيطالي عازل للحرارة والرطوبة"
    },
    options: {
      type: "radio",
      label: "درجة الخشب",
      values: [
        { name: "جوزي عسلي طبيعي (كما بالصورة)", priceDiff: 0 },
        { name: "بني شيكولاتة غامق", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "خشب زان طبيعي عسلي", hex: "#a45d2e" }
    ]
  },
  {
    id: "prod-furn-9",
    sku: "ALV-TB-02",
    titleAr: "طقم طاولات متداخلة ثنائي من الخشب الطبيعي الصافي",
    titleEn: "Duo Solid Natural Wood Nesting Coffee Tables",
    category: "furniture",
    subCategory: "tables",
    price: 28000,
    oldPrice: 32000,
    badge: "عملي وأنيق",
    rating: 4.7,
    reviewsCount: 14,
    primaryImage: "img/photo_30_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_30_2026-11-29_18-22-35.jpg"],
    descriptionAr: "طقم طاولتين صالون متداخلتين بتصميم نورديك مينيمالي مميز. تنزلق الطاولة الصغيرة بسهولة أسفل الكبيرة لتوفير المساحة وتمنحك مرونة فائقة عند استقبال الضيوف.",
    descriptionEn: "Space-saving duo nesting tables made of polished solid timber with clean cylindrical legs and silky smooth finish.",
    specs: {
      "العدد": "طاولتان متداخلتان",
      "المقاس الكبيرة": "85 سم × 85 سم × ارتفاع 48 سم",
      "المقاس الصغيرة": "75 سم × 50 سم × ارتفاع 38 سم",
      "الخشب": "خشب زان طبيعي صلب"
    },
    options: {
      type: "radio",
      label: "النوع",
      values: [
        { name: "طقم ثنائي (طاولتان)", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "خشب بلوط طبيعي", hex: "#ab6b3a" }
    ]
  },
  {
    id: "prod-furn-10",
    sku: "ALV-TB-03",
    titleAr: "طقم طاولات متداخلة ثلاثي بأسطح زجاجية كلاسيكية",
    titleEn: "Trio Glass-Top Wooden Nesting Tables",
    category: "furniture",
    subCategory: "tables",
    price: 32000,
    oldPrice: 36000,
    badge: "طقم 3 قطع",
    rating: 4.9,
    reviewsCount: 20,
    primaryImage: "img/photo_34_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_34_2026-11-29_18-22-35.jpg"],
    descriptionAr: "طقم ضيافة كلاسيكي مكون من ثلاث طاولات قهوة متدرجة الأحجام، بإطارات خشب زان ناعمة الحواف وأسطح زجاجية سوداء أنيقة تضفي لمسة رفيعة على مجالس الضيوف.",
    descriptionEn: "Classic 3-tier nesting side table trio crafted with beveled beechwood frames and sleek black tempered glass inserts.",
    specs: {
      "العدد": "3 طاولات متداخلة",
      "الخامة": "خشب زان مع زجاج أسود سيكوريت عالي المتانة",
      "المقاسات": "كبيرة (60×45 سم) | وسطى (50×40 سم) | صغيرة (40×35 سم)"
    },
    options: {
      type: "radio",
      label: "العدد",
      values: [
        { name: "طقم كامل (3 قطع)", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "زان طبيعي مع زجاج أسود", hex: "#9d5324" }
    ]
  },
  {
    id: "prod-furn-11",
    sku: "ALV-NS-01",
    titleAr: "طاولة سرير وافل ثلاثية الأبعاد - لون تيراكوتا وقاعدة بيضاء",
    titleEn: "Terracotta Geometric Waffle Bedside Nightstand",
    category: "furniture",
    subCategory: "nightstands",
    price: 24500,
    oldPrice: 28000,
    badge: "تصميم أيقوني",
    rating: 4.9,
    reviewsCount: 29,
    primaryImage: "img/photo_35_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_35_2026-11-29_18-22-35.jpg",
      "img/photo_38_2026-11-29_18-22-35.jpg",
      "img/photo_28_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "قطعة فنية استثنائية لغرف النوم الفاخرة. واجهة درج مصبوبة بنقشة وافل هندسية بارزة بلون التيراكوتا القرميدي، محاطة بإطار كريمي منحنٍ ذو زوايا دائرية آمنة ومقبض كروي ناعم الملمس.",
    descriptionEn: "Iconic designer nightstand featuring an embossed terracotta waffle drawer face, curved cream casing, soft-close hardware, and retro-modern tapered legs.",
    specs: {
      "المقاسات": "العرض 55 سم × العمق 42 سم × الارتفاع 52 سم",
      "الآلية": "درج واسع بسكة هيدروليكية ناعمة الإغلاق (Soft Close)",
      "المواد": "خشب MDF عالي الكثافة مطلي بطلاء بولي يوريثان مقاوم للخدش"
    },
    options: {
      type: "radio",
      label: "الكمية",
      values: [
        { name: "طاولة واحدة (1 قطعة)", priceDiff: 0 },
        { name: "طقم زوجي للجهتين (2 قطع)", priceDiff: 22000 }
      ]
    },
    colors: [
      { name: "تيراكوتا قرميدي", hex: "#b4593e" },
      { name: "رمادي مينك راقي", hex: "#7a7d81" },
      { name: "أخضر ميرمية هادئ", hex: "#62796e" }
    ]
  },
  {
    id: "prod-furn-12",
    sku: "ALV-NS-02",
    titleAr: "طاولة سرير وافل عصرية - رمادي مينك أنيق",
    titleEn: "Mink Grey Geometric Waffle Nightstand",
    category: "furniture",
    subCategory: "nightstands",
    price: 24500,
    oldPrice: 28000,
    badge: "أكثر مبيعاً",
    rating: 4.8,
    reviewsCount: 24,
    primaryImage: "img/photo_38_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_38_2026-11-29_18-22-35.jpg",
      "img/photo_35_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "نسخة رمادية فاخرة من طاولة السرير الأيقونية بنقشة الوافل العاجية. تلائم الديكورات المعاصرة وتوفر سعة تخزين مثالية مع مظهر انسيابي فائق النعومة.",
    descriptionEn: "Contemporary bedside cabinet in refined mink grey finish with ivory textured waffle panel and ergonomic spherical handle.",
    specs: {
      "المقاسات": "55 سم × 42 سم × 52 سم",
      "الآلية": "سكة إغلاق صامت Soft-Close",
      "الضمان": "ضمان 3 سنوات"
    },
    options: {
      type: "radio",
      label: "الكمية",
      values: [
        { name: "قطعة واحدة", priceDiff: 0 },
        { name: "زوج قطعتين (خصم 2000 د.ج)", priceDiff: 22500 }
      ]
    },
    colors: [
      { name: "رمادي مينك", hex: "#7a7d81" },
      { name: "أخضر ميرمية", hex: "#62796e" }
    ]
  },
  {
    id: "prod-furn-13",
    sku: "ALV-NS-03",
    titleAr: "طاولة سرير وافل عصرية - أخضر ميرمية ملكي",
    titleEn: "Sage Green Modern Waffle Nightstand",
    category: "furniture",
    subCategory: "nightstands",
    price: 24500,
    oldPrice: 28000,
    badge: "حصري",
    rating: 5.0,
    reviewsCount: 18,
    primaryImage: "img/photo_28_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_28_2026-11-29_18-22-35.jpg",
      "img/photo_35_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "لون أخضر ميرمية هادئ ومريح للأعصاب يضفي لمسة من الطبيعة والسكينة على غرفة النوم. متناسق بدقة مع خامات الأثاث الفاخر من ألڤورا هاوس.",
    descriptionEn: "Soothing sage green bedside table with contrasting ivory waffle relief drawer front, blending organic warmth with luxury detailing.",
    specs: {
      "المقاسات": "55 سم × 42 سم × 52 سم",
      "الطلاء": "ورنيش مات حريري إيطالي نخب أول",
      "سعة التحمل": "تتحمل أوزان حتى 50 كغ"
    },
    options: {
      type: "radio",
      label: "الكمية",
      values: [
        { name: "قطعة واحدة", priceDiff: 0 },
        { name: "طقم غرف النوم (قطعتين)", priceDiff: 22500 }
      ]
    },
    colors: [
      { name: "أخضر ميرمية", hex: "#62796e" }
    ]
  },

  // =================== WOMEN'S FASHION ===================
  {
    id: "prod-wom-1",
    sku: "ALV-WM-01",
    titleAr: "فستان سهرة حورية البحر الملكي - أحمر ياقوتي",
    titleEn: "Rouge Passion Royal Mermaid Evening Gown",
    category: "women",
    subCategory: "gowns",
    price: 19500,
    oldPrice: 24000,
    badge: "إطلالة ملكية",
    rating: 5.0,
    reviewsCount: 52,
    primaryImage: "img/photo_2_2026-11-11_19-50-16.jpg",
    gallery: ["img/photo_2_2026-11-11_19-50-16.jpg"],
    descriptionAr: "فستان سهرة ماكسي بقصة حورية البحر الفاتنة التي تنحت القوام بأنوثة بالغة. يتميز بأكمام فراشة كشكش كاب رقيقة وياقة قلب رومانسية مع سحاب خلفي مخفي وقماش كريب استريتش فاخر لا يتجعد.",
    descriptionEn: "Breathtaking floor-length mermaid silhouette evening gown in deep passion red, detailed with delicate ruffled flutter sleeves and a flattering sweetheart neckline.",
    specs: {
      "القماش": "كريب استريتش إسباني نخب أول ذو انسيابية عالية",
      "القصة": "سيرين / حورية البحر (Mermaid Silhouette)",
      "الأكمام": "أكمام فراشة كشكش (Flutter Ruffles)",
      "المناسبات": "حفلات الزفاف، الخطوبة، والمناسبات الرسمية الفاخرة",
      "العناية": "غسيل جاف (Dry Clean Only)"
    },
    options: {
      type: "select",
      label: "المقاس (الجزائر / فرنسا)",
      values: [
        { name: "مقاس 38 (S)", priceDiff: 0 },
        { name: "مقاس 40 (M)", priceDiff: 0 },
        { name: "مقاس 42 (L)", priceDiff: 0 },
        { name: "مقاس 44 (XL)", priceDiff: 0 },
        { name: "مقاس 46 (XXL)", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "أحمر ياقوتي رويال", hex: "#ba1324" }
    ]
  },
  {
    id: "prod-wom-2",
    sku: "ALV-WM-02",
    titleAr: "فستان سهرة مخملي هوت كوتور مع دانتيل شفاف - عنابي بوردو",
    titleEn: "Bordeaux Velvet & Sheer Lace Haute Couture Gown",
    category: "women",
    subCategory: "gowns",
    price: 22000,
    oldPrice: 27000,
    badge: "هوت كوتور",
    rating: 4.9,
    reviewsCount: 41,
    primaryImage: "img/photo_3_2026-11-11_19-50-16.jpg",
    gallery: [
      "img/photo_3_2026-11-11_19-50-16.jpg",
      "img/photo_18_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "تصميم استثنائي يجمع بين دفء المخمل الحريري الملكي ورقة الدانتيل الفرنسي المطرز بالخيوط البراقة. قصة مائلة على الصدر والكتف الأيسر تكشف عن تفاصيل دانتيل ساحرة ممتدة على كامل الذراع.",
    descriptionEn: "Sublime asymmetrical couture gown cut from midnight bordeaux silk velvet, accentuated by sheer floral French lace shoulder yoke and sleeves.",
    specs: {
      "القماش": "مخمل ملكي حريري مع دانتيل فرنسي مطرز",
      "الطول": "ماكسي طويل لكعب الحذاء (150 سم)",
      "البطانة": "مبطن بالكامل بقماش ناعم مريح للبشرة",
      "المقاسات المتوفرة": "38 إلى 48"
    },
    options: {
      type: "select",
      label: "المقاس المطلوب",
      values: [
        { name: "مقاس 38 (S)", priceDiff: 0 },
        { name: "مقاس 40 (M)", priceDiff: 0 },
        { name: "مقاس 42 (L)", priceDiff: 0 },
        { name: "مقاس 44 (XL)", priceDiff: 0 },
        { name: "مقاس 46 (XXL)", priceDiff: 0 },
        { name: "مقاس 48 (3XL)", priceDiff: 1000 }
      ]
    },
    colors: [
      { name: "عنابي بوردو فاخر", hex: "#5b1523" },
      { name: "أسود إيبوني ملكي", hex: "#161616" }
    ]
  },
  {
    id: "prod-wom-3",
    sku: "ALV-WM-03",
    titleAr: "فستان سهرة مخملي هوت كوتور مع دانتيل شفاف - أسود ملكي",
    titleEn: "Noir Ébène Velvet Haute Couture Evening Gown",
    category: "women",
    subCategory: "gowns",
    price: 22000,
    oldPrice: 27000,
    badge: "كلاسيك ساحر",
    rating: 5.0,
    reviewsCount: 36,
    primaryImage: "img/photo_18_2026-11-29_18-22-35.jpg",
    gallery: [
      "img/photo_18_2026-11-29_18-22-35.jpg",
      "img/photo_3_2026-11-11_19-50-16.jpg"
    ],
    descriptionAr: "النسخة السوداء الملكية من فستان الهوت كوتور الأيقوني. الدانتيل الأسود الشفاف ينساب بنعومة على الكتف والذراعين مع لمعة مخملية غنية تمنحك حضوراً آسراً في السهرات الكبرى.",
    descriptionEn: "The timeless Little Black Gown reimagined into grand evening couture. Deep black silk velvet meeting botanical transparent lace with subtle sparkle.",
    specs: {
      "اللون": "أسود داكن نقي (Noir Profond)",
      "القماش": "مخمل كوري عالي الجودة ودانتيل كوتور",
      "القصة": "مستقيمة محددة للخصر مع ذيل ناعم"
    },
    options: {
      type: "select",
      label: "المقاس المطلوب",
      values: [
        { name: "مقاس 38 (S)", priceDiff: 0 },
        { name: "مقاس 40 (M)", priceDiff: 0 },
        { name: "مقاس 42 (L)", priceDiff: 0 },
        { name: "مقاس 44 (XL)", priceDiff: 0 },
        { name: "مقاس 46 (XXL)", priceDiff: 0 },
        { name: "مقاس 48 (3XL)", priceDiff: 1000 }
      ]
    },
    colors: [
      { name: "أسود ملكي", hex: "#111111" },
      { name: "عنابي بوردو", hex: "#5b1523" }
    ]
  },
  {
    id: "prod-wom-4",
    sku: "ALV-WM-04",
    titleAr: "طقم قطعتين مخملي فاخر بأكمام دانتيل مقصبة وبنطلون واسع",
    titleEn: "Ensemble Velours de Luxe 2-Pieces Lounge & Reception Set",
    category: "women",
    subCategory: "sets",
    price: 16500,
    oldPrice: 19500,
    badge: "أناقة وراحة",
    rating: 4.9,
    reviewsCount: 48,
    primaryImage: "img/photo_42_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_42_2026-11-29_18-22-35.jpg"],
    descriptionAr: "طقم استقبال منزلي وسهرات عائلية راقٍ مكون من بلوزة مخملية عنابية بأكمام جيبير كيمونو مطرزة بزهور مفرغة وبنطلون بالاتزو واسع ومريح بمطاط مرن على الخصر.",
    descriptionEn: "Opulent two-piece velvet reception ensemble including a round-neck tunic with floral guipure lace bell sleeves and wide-leg palazzo trousers.",
    specs: {
      "المكونات": "بلوزة مخملية + بنطلون بالاتزو واسع",
      "القماش": "مخمل كوري مرن فائق النعومة",
      "الأكمام": "دانتيل جيبير مقصب وناعم الملمس",
      "الراحة": "خصر مطاطي مريح يناسب مختلف الأحجام"
    },
    options: {
      type: "select",
      label: "المقاس",
      values: [
        { name: "Standard (يلبس 38 إلى 42)", priceDiff: 0 },
        { name: "XL (يلبس 44 إلى 46)", priceDiff: 0 },
        { name: "XXL (يلبس 48 إلى 50)", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "عنابي ملكي", hex: "#631327" },
      { name: "أخضر زمردي", hex: "#0b4d3c" }
    ]
  },
  {
    id: "prod-wom-5",
    sku: "ALV-AC-01",
    titleAr: "طقم حقيبة توت مع محفظة يد صغيرة بنقشة مونوغرام هندسية",
    titleEn: "Monogram Canvas & Saffiano Leather Tote Bag Set",
    category: "women",
    subCategory: "bags",
    price: 8900,
    oldPrice: 11500,
    badge: "إكسسوار راقي",
    rating: 4.8,
    reviewsCount: 39,
    primaryImage: "img/photo_19_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_19_2026-11-29_18-22-35.jpg"],
    descriptionAr: "حقيبة يد نسائية فسيحة راقية مصنوعة من قماش الجاكار المنسوج بنقشة المروحة الآرت ديكو الكلاسيكية باللونين الأبيض والأسود. مقابض جلدية متينة سوداء مع محفظة يد بسحاب متطابقة.",
    descriptionEn: "Geometric jacquard canvas tote bag paired with a matching wristlet clutch pouch. Features reinforced faux-leather handles and spacious interior.",
    specs: {
      "المحتويات": "حقيبة توت كبيرة + محفظة يد صغيرة (Pouch) بسحاب",
      "الأبعاد": "الحقيبة: 40 × 32 × 15 سم | المحفظة: 22 × 14 سم",
      "البطانة الداخلية": "قماش ساتان أسود مع جيوب داخلية للهاتف والمفاتيح",
      "الإغلاق": "سحاب معدني ذهبي متين"
    },
    options: {
      type: "radio",
      label: "العرض",
      values: [
        { name: "طقم الحقيبة مع المحفظة (2 قطع)", priceDiff: 0 }
      ]
    },
    colors: [
      { name: "أبيض وأسود مونوغرام", hex: "#1f1f1f" }
    ]
  },

  // =================== GIRLS' DRESSES ===================
  {
    id: "prod-girl-1",
    sku: "ALV-GD-01",
    titleAr: "فستان الأميرة كليمانس العنابي بياقة كشكش وأزرار لؤلؤية",
    titleEn: "Princess Clémence Burgundy Collared Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7800,
    oldPrice: 9200,
    badge: "الأكثر مبيعاً",
    rating: 5.0,
    reviewsCount: 64,
    primaryImage: "img/photo_1_2026-11-11_19-50-16.jpg",
    gallery: [
      "img/photo_1_2026-11-11_19-50-16.jpg",
      "img/photo_5_2026-11-11_19-50-17.jpg",
      "img/photo_10_2026-11-11_19-50-17.jpg"
    ],
    descriptionAr: "فستان أرستقراطي للأميرات الصغيرات يجمع بين اللون العنابي البوردو والأكمام البيضاء المنفوخة بأسورة ناعمة. ياقة كشكش عالية مع ربطة فيونكة مخملية وأزرار لؤلؤية تضفي لمسة عريقة لا تُنسى في الأعياد والمناسبات.",
    descriptionEn: "Aristocratic midi dress for girls in regal burgundy featuring pure white puffed sleeves, high pleated ruffle collar, black velvet bow tie, and delicate faux-pearl buttons.",
    specs: {
      "القماش": "قطن كريب تركي عالي الجودة ناعم على بشرة الأطفال",
      "التفاصيل": "ياقة كشكش + أزرار لؤلؤية + أساور بيضاء",
      "المناسبات": "الأعياد، حفلات التخرج، الأعراس والزيارات العائلية",
      "المقاسات": "من سن 4 سنوات إلى 14 سنة"
    },
    options: {
      type: "select",
      label: "العمر / المقاس",
      values: [
        { name: "4 - 5 سنوات (المقاس 104-110)", priceDiff: 0 },
        { name: "6 - 7 سنوات (المقاس 116-122)", priceDiff: 0 },
        { name: "8 - 9 سنوات (المقاس 128-134)", priceDiff: 0 },
        { name: "10 - 11 سنة (المقاس 140-146)", priceDiff: 0 },
        { name: "12 - 14 سنة (المقاس 152-158)", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "عنابي بوردو", hex: "#731d2b" },
      { name: "أخضر ميرمية", hex: "#7d9b89" },
      { name: "بني شوكولا", hex: "#4a352a" }
    ]
  },
  {
    id: "prod-girl-2",
    sku: "ALV-GD-02",
    titleAr: "فستان مادوموازيل الملكي بياقة بيضاء - أخضر ميرمية ساحر",
    titleEn: "Mademoiselle Sauge Sage Green Princess Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7800,
    oldPrice: 9200,
    badge: "إطلالة ربيعية ناعمة",
    rating: 4.9,
    reviewsCount: 37,
    primaryImage: "img/photo_4_2026-11-11_19-50-16.jpg",
    gallery: [
      "img/photo_4_2026-11-11_19-50-16.jpg",
      "img/photo_9_2026-11-11_19-50-17.jpg"
    ],
    descriptionAr: "لون الأخضر الميرمية الهادئ الذي يعكس البراءة والجمال. نفس قصة كليمانس الفاخرة بأكمام بيضاء وياقة كشكش لؤلؤية مع ربطة فراشة متناسقة.",
    descriptionEn: "Enchanting sage green girl's dress with crisp white contrasting sleeves and ruffled high-neck bib adorned with pearlescent center buttons.",
    specs: {
      "اللون": "أخضر ميرمية (Vert Sauge Doux)",
      "القماش": "كريب قطني تركي معالج ومضاد للحساسية",
      "المقاسات": "من 4 إلى 14 سنة"
    },
    options: {
      type: "select",
      label: "العمر / المقاس",
      values: [
        { name: "4 - 5 سنوات", priceDiff: 0 },
        { name: "6 - 7 سنوات", priceDiff: 0 },
        { name: "8 - 9 سنوات", priceDiff: 0 },
        { name: "10 - 11 سنة", priceDiff: 0 },
        { name: "12 - 14 سنة", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "أخضر ميرمية", hex: "#7d9b89" }
    ]
  },
  {
    id: "prod-girl-3",
    sku: "ALV-GD-03",
    titleAr: "فستان باريسي كلاسيك بطيات بليسيه بيضاء - أسود أنيق",
    titleEn: "Élégance Parisienne Black & White Pleated Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7500,
    oldPrice: 8800,
    badge: "كلاسيك راقي",
    rating: 5.0,
    reviewsCount: 42,
    primaryImage: "img/photo_6_2026-11-11_19-50-17.jpg",
    gallery: [
      "img/photo_6_2026-11-11_19-50-17.jpg",
      "img/photo_14_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "فستان أنيق مستوحى من المدارس الكلاسيكية الفرنسية. ياقة بولو مدببة ناصعة البياض مع وردة كاميليا قماشية على الصدر، أزرار ذهبية لؤلؤية، وحافة سفلية مزينة بكشكش بليسيه أبيض مفرود.",
    descriptionEn: "Chic French schoolhouse style dress in bold black with stark white accents: sharp collar, camellia brooch flower, gold buttons, and pleated hem trim.",
    specs: {
      "القصة": "إيه لاين واسعة تتيح حرية الحركة واللعب",
      "القماش": "قماش بونتي روما ناعم ومقاوم للتجعد",
      "المقاسات": "متوفر لجميع الأعمار من 4 إلى 14 سنة"
    },
    options: {
      type: "select",
      label: "العمر / المقاس",
      values: [
        { name: "4 - 5 سنوات", priceDiff: 0 },
        { name: "6 - 7 سنوات", priceDiff: 0 },
        { name: "8 - 9 سنوات", priceDiff: 0 },
        { name: "10 - 11 سنة", priceDiff: 0 },
        { name: "12 - 14 سنة", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "أسود وأبيض", hex: "#1f1f1f" },
      { name: "أخضر زيتي وأبيض", hex: "#3e5239" },
      { name: "عنابي وأبيض", hex: "#681e28" },
      { name: "روز بودري وأبيض", hex: "#c49297" }
    ]
  },
  {
    id: "prod-girl-4",
    sku: "ALV-GD-04",
    titleAr: "فستان كلاسيك بطيات بليسيه بيضاء - أخضر زيتي ملكي",
    titleEn: "Royale Vert Forest Pleated Hem Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7500,
    oldPrice: 8800,
    badge: "لون حصري",
    rating: 4.8,
    reviewsCount: 29,
    primaryImage: "img/photo_7_2026-11-11_19-50-17.jpg",
    gallery: ["img/photo_7_2026-11-11_19-50-17.jpg"],
    descriptionAr: "درجة الأخضر الزيتي الغني بلمسة ملكية ساحرة. ياقة بيضاء أنيقة مع الوردة البارزة وكشكش البليسيه السفلي لإطلالة محتشمة وراقية تناسب جميع المناسبات الرسمية.",
    descriptionEn: "Regal forest olive green girl's dress accented with snowy white pleated hem ruffles and collar with signature camellia flower.",
    specs: {
      "القماش": "بونتي روما شتوي خفيف ناعم",
      "المقاسات": "من 4 إلى 14 سنة",
      "التوصيل": "متوفر شحن فوري لجميع الـ 58 ولاية"
    },
    options: {
      type: "select",
      label: "المقاس المطلوب",
      values: [
        { name: "4 - 5 سنوات", priceDiff: 0 },
        { name: "6 - 7 سنوات", priceDiff: 0 },
        { name: "8 - 9 سنوات", priceDiff: 0 },
        { name: "10 - 11 سنة", priceDiff: 0 },
        { name: "12 - 14 سنة", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "أخضر زيتي ملكي", hex: "#3e5239" }
    ]
  },
  {
    id: "prod-girl-5",
    sku: "ALV-GD-05",
    titleAr: "فستان روز بودري بناتي ناعم بطيات بليسيه بيضاء",
    titleEn: "Rose Poudré Sweet Pleated Hem Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7500,
    oldPrice: 8800,
    badge: "نعومة ملكية",
    rating: 4.9,
    reviewsCount: 33,
    primaryImage: "img/photo_8_2026-11-29_18-22-57.jpg",
    gallery: [
      "img/photo_8_2026-11-29_18-22-57.jpg",
      "img/photo_12_2026-11-29_18-22-35.jpg"
    ],
    descriptionAr: "لون الروز البودري الهادئ الذي تحبه الفتيات. تصميم مريح بأكمام طويلة وأزرار أنيقة مع لمسات بيضاء ناصعة على الياقة والكشكش السفلي.",
    descriptionEn: "Delicate dusty blush pink girls' dress finished with pleated white ruffles and sweet camellia floral pin.",
    specs: {
      "اللون": "روز بودري ناعم (Rose Poudré)",
      "المقاسات": "4 إلى 14 سنة"
    },
    options: {
      type: "select",
      label: "المقاس",
      values: [
        { name: "4 - 5 سنوات", priceDiff: 0 },
        { name: "6 - 7 سنوات", priceDiff: 0 },
        { name: "8 - 9 سنوات", priceDiff: 0 },
        { name: "10 - 11 سنة", priceDiff: 0 },
        { name: "12 - 14 سنة", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "روز بودري ناعم", hex: "#c49297" }
    ]
  },
  {
    id: "prod-girl-6",
    sku: "ALV-GD-06",
    titleAr: "فستان أميرة الشوكولا الكلاسيكي بأكمام بيضاء وأزرار لؤلؤ",
    titleEn: "Chocolat Doux Princess Collared Dress",
    category: "girls",
    subCategory: "dresses",
    price: 7800,
    oldPrice: 9200,
    badge: "ألوان خريفية دافئة",
    rating: 4.8,
    reviewsCount: 25,
    primaryImage: "img/photo_11_2026-11-29_18-22-35.jpg",
    gallery: ["img/photo_11_2026-11-29_18-22-35.jpg"],
    descriptionAr: "درجة البني الشوكولاتي الدافئة التي تمنح الطفلة مظهراً نبيلاً عريقاً. ياقة كشكش عالية بيضاء وأزرار لؤلؤية مع فيونكة عنق سوداء ناعمة.",
    descriptionEn: "Rich chocolate brown girl's dress featuring high ruffled lace collar, pearl buttons, and contrasting ivory sleeves.",
    specs: {
      "القماش": "كريب تركي ممتاز ناعم ولا يسبب حكة",
      "المقاسات": "4 إلى 14 سنة"
    },
    options: {
      type: "select",
      label: "المقاس",
      values: [
        { name: "4 - 5 سنوات", priceDiff: 0 },
        { name: "6 - 7 سنوات", priceDiff: 0 },
        { name: "8 - 9 سنوات", priceDiff: 0 },
        { name: "10 - 11 سنة", priceDiff: 0 },
        { name: "12 - 14 سنة", priceDiff: 500 }
      ]
    },
    colors: [
      { name: "بني شوكولا دافئ", hex: "#4a352a" }
    ]
  }
];

// Verified Customer Reviews from Algerian Wilayas
export const REVIEWS = [
  {
    id: 1,
    name: "سيدة أمينة بن زيان",
    location: "الجزائر العاصمة (حيدرة)",
    wilaya: "16 - Alger",
    product: "صالون زاوية اسكندنافي كريمي نورديك",
    rating: 5,
    date: "منذ 4 أيام",
    comment: "ما شاء الله قمة في الروعة والإتقان! الصالون في الواقع أجمل بكثير من الصور، القماش ثقيل ومريح جداً والتوصيل وصلني في أقل من 24 ساعة لباب الدار. شكراً لفريق ألڤورا هاوس على التعامل الراقي."
  },
  {
    id: 2,
    name: "د. سامية بوخلخال",
    location: "وهران (المرسى الكبير)",
    wilaya: "31 - Oran",
    product: "فستان سهرة حورية البحر الملكي",
    rating: 5,
    date: "منذ أسبوع",
    comment: "الفستان تحفة فنية حقيقية! الخياطة نظيفة والقصة مدروسة بالسنتيمتر، لبسته في عرس أخي والجميع سألني من أين اشتريته. خدمة الواتساب سريعة جداً وأجابوا على كل استفساراتي حول المقاس."
  },
  {
    id: 3,
    name: "مريم بلقاسم",
    location: "قسنطينة (علي منجلي)",
    wilaya: "25 - Constantine",
    product: "فستان الأميرة كليمانس العنابي",
    rating: 5,
    date: "منذ أسبوعين",
    comment: "اشتريت فستانين لبناتي التوأم لعيد ميلادهما، الفخامة والقماش خيالي وناعم على بشرتهما! الأزرار اللؤلؤية والياقة كأنهما أميرات إنجليزيات. أنصح به بشدة."
  },
  {
    id: 4,
    name: "السيد كريم رحموني",
    location: "سطيف (العلمة)",
    wilaya: "19 - Sétif",
    product: "طاولة صالون من خشب الزان وسطح زجاجي",
    rating: 5,
    date: "منذ 3 أسابيع",
    comment: "خشب زان أصلي ثقيل وتشطيب محترف جداً. الزجاج السيكوريت ممتاز والتغليف كان محكماً جداً حتى لا يتعرض لأي خدش أثناء التوصيل. مصداقية عالية."
  }
];

// FAQs for Algerian Luxury Shoppers
export const FAQS = [
  {
    qAr: "كيف تتم عملية الطلب عبر الواتساب؟",
    qEn: "How does ordering via WhatsApp work?",
    aAr: "بكل بساطة! عند الضغط على زر 'اطلب الآن' (Order Now) واختيار المنتج والمقاس، قم بملء استمارة التوصيل البسيطة (الاسم، الهاتف، الولاية، العنوان، وطريقة التوصيل). بالضغط على 'تأكيد الطلبية'، سيتم نقلك مباشرة إلى محادثة واتساب خاصة مع مستشار المبيعات VIP متضمنة كافة تفاصيل طلبك لتأكيد الشحن فوراً."
  },
  {
    qAr: "هل توفرون التوصيل إلى جميع ولايات الجزائر الـ 58؟",
    qEn: "Do you deliver to all 58 Algerian Wilayas?",
    aAr: "نعم بكل فخر! نوفر التوصيل السريع والآمن إلى كافة ولايات الجزائر الـ 58 مع شركائنا المعتمدين، سواء التوصيل المباشر إلى باب المنزل (Home Delivery) أو الاستلام من أقرب مركز توصيل (Stop Desk). يستغرق التوصيل عادة بين 24 إلى 48 ساعة لولايات الشمال والوسط، و 48 إلى 72 ساعة لولايات الجنوب."
  },
  {
    qAr: "ما هي طرق الدفع المتاحة؟",
    qEn: "What payment methods are available?",
    aAr: "نوفر الدفع عند الاستلام (Paiement à la livraison / Cash on Delivery) لضمان راحة بالك واطمئنانك الكامل: تستلم طلبيتك وتفحصها ثم تدفع لمندوب التوصيل. كما نقبل الدفع المسبق عبر بريدي موب (BaridiMob) أو CCP أو التحويل البنكي لمن يفضل ذلك."
  },
  {
    qAr: "هل يمكنني تعديل المقاسات أو طلب تفصيل خاص للصالونات؟",
    qEn: "Can I customize furniture dimensions or fabrics?",
    aAr: "بالتأكيد! دار ألڤورا توفر ورشة تفصيل خاصة لأطقم الصالونات والأثاث، حيث يمكنك اختيار نوع القماش (مخمل، كتان، جلد، بوكليه)، اللون المناسب لصالونك، وتحديد اتجاه الزاوية أو المقاسات بالسنتمتر لتلائم مساحة بيتك تماماً عبر محادثتنا على الواتساب."
  },
  {
    qAr: "ما هي سياسة الاستبدال والإرجاع؟",
    qEn: "What is your exchange and return policy?",
    aAr: "نلتزم برضاكم التام. في حال وجود أي خطأ في المقاس أو عيب مصنعي، يحق لكم طلب استبدال المقاس أو المنتج خلال 48 ساعة من تاريخ الاستلام، مع الحفاظ على المنتج في حالته وتغليفه الأصلي."
  }
];

