import {
  VEGETABLE_LASAGNA_IMAGES,
  VEGETABLE_LASAGNA_META,
  VEGETABLE_LASAGNA_PATH,
} from './vegetableLasagnaArticle';
import {
  PUNJABI_CHHOLE_IMAGES,
  PUNJABI_CHHOLE_META,
  PUNJABI_CHHOLE_PATH,
} from './punjabiChholeMasalaArticle';
import {
  PUNJABI_RAJMA_IMAGES,
  PUNJABI_RAJMA_META,
  PUNJABI_RAJMA_PATH,
} from './punjabiRajmaMasalaArticle';
import {
  BATATA_POHA_IMAGES,
  BATATA_POHA_META,
  BATATA_POHA_PATH,
} from './batataPohaArticle';
import {
  KANCHIPURAM_IDLI_IMAGES,
  KANCHIPURAM_IDLI_META,
  KANCHIPURAM_IDLI_PATH,
} from './kanchipuramIdliArticle';
import {
  CLOUD_SOFT_IDLI_IMAGES,
  CLOUD_SOFT_IDLI_META,
  CLOUD_SOFT_IDLI_PATH,
} from './cloudSoftIdliArticle';
import type {Recipe} from './recipes';

export type EggplantParmesanLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const EGGPLANT_PARMESAN_SLUG = 'best-eggplant-parmesan-recipe';
export const EGGPLANT_PARMESAN_PATH =
  '/recipes/category/lunch/vegetarian-lunch-recipes/best-eggplant-parmesan-recipe';

export const EGGPLANT_PARMESAN_IMAGES = {
  hero: '/src/assets/images/eggplant_parm_hero_1798896530097.jpg',
  ingredients: '/src/assets/images/eggplant_parm_ingredients_1798896531064.jpg',
  stepSalting: '/src/assets/images/eggplant_parm_salting_1798896533697.jpg',
  stepBaked: '/src/assets/images/eggplant_parm_breaded_baked_1798896533008.jpg',
  stepLayered: '/src/assets/images/eggplant_parm_layered_1798896534446.jpg',
  stepSliced: '/src/assets/images/eggplant_parm_sliced_1798896534899.jpg',
} as const;

export const EGGPLANT_PARMESAN_META = {
  slug: EGGPLANT_PARMESAN_SLUG,
  path: EGGPLANT_PARMESAN_PATH,
  title: 'Best Eggplant Parmesan Recipe (Crispy, Cheesy & Easy)',
  titleHi: 'बेस्ट एगप्लांट परमेज़ान रेसिपी (क्रिस्पी, चीज़ी और आसान)',
  seoTitle: 'Best Eggplant Parmesan Recipe (Crispy, Cheesy & Easy) | CRAVE & COOK',
  seoTitleHi: 'बेस्ट एगप्लांट परमेज़ान रेसिपी (क्रिस्पी, चीज़ी और आसान) | CRAVE & COOK',
  metaDescription:
    'Make the best homemade baked Eggplant Parmesan with salted, patted-dry crispy breaded eggplant slices, thin tangy marinara layers, and bubbly golden low-moisture mozzarella—never soggy.',
  metaDescriptionHi:
    'घर पर बनाएं क्रिस्पी, चीज़ी और आसान बेक्ड एगप्लांट परमेज़ान—नमक लगाकर सुखाए गए कुरकुरे बैंगन स्लाइस, पतली मैरिनारा सॉस और सुनहरे पिघले मोज़रेला चीज़ की परतों के साथ।',
  shortSummary:
    'Oven-baked homemade Eggplant Parmesan with golden, crisp Parmesan-breaded eggplant slices layered with thin tangy marinara and melted low-moisture mozzarella so every slice holds its crunch.',
  shortSummaryHi:
    'ओवन-बेक्ड होममेड एगप्लांट परमेज़ान—सुनहरे कुरकुरे परमेज़ान-ब्रेडेड बैंगन स्लाइस, पतली टैंगी मैरिनारा सॉस और पिघले मोज़रेला चीज़ की परतें जो बिल्कुल गीली या नरम नहीं पड़तीं।',
  primaryKeyword: 'Best Eggplant Parmesan Recipe',
  secondaryKeywords: [
    'Eggplant Parmesan',
    'Crispy Eggplant Parmesan',
    'Easy Eggplant Parmesan',
    'Homemade Eggplant Parmesan',
    'Baked Eggplant Parmesan',
    'Eggplant Parmigiana',
    'Vegetarian Eggplant Parmesan',
  ],
  categoryName: 'Lunch Recipes',
  categoryNameHi: 'लंच रेसिपीज़',
  categorySlug: 'lunch',
  subcategoryName: 'Vegetarian Lunch Recipes',
  subcategoryNameHi: 'वेजिटेरियन लंच रेसिपीज़',
  subcategorySlug: 'vegetarian-lunch-recipes',
  cuisine: 'Italian-American · Vegetarian',
  cuisineHi: 'इटैलियन-अमेरिकन · शाकाहारी',
  difficulty: 'Easy' as const,
  difficultyHi: 'आसान',
  dietaryLabel: 'Vegetarian (Contains Eggs & Dairy)',
  dietaryLabelHi: 'शाकाहारी (अंडे और डेयरी युक्त)',
  ovenTempC: 200,
  ovenTempF: 400,
  fanTempC: 180,
  fanTempF: 350,
  prepMinutes: 20,
  saltingRange: '20–30 mins',
  saltingRangeHi: '20–30 मिनट',
  cookMinutes: 42,
  restRange: '10–15 mins',
  restRangeHi: '10–15 मिनट',
  totalMinutes: 62,
  baseServings: 6,
  minServings: 1,
  maxServings: 20,
  panSizeEn: '9×13-inch (23×33 cm) baking dish + 2 rimmed baking trays',
  panSizeHi: '9×13-इंच (23×33 सेमी) बेकिंग डिश + 2 बेकिंग ट्रे',
  authorName: 'Vaishnavi Tomar',
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  heroAlt: {
    en: 'Finished baked homemade Eggplant Parmesan in a cream ceramic baking dish with bubbly golden melted cheese, fresh basil leaves, and one lifted corner slice showing crispy breaded eggplant layers and thin marinara sauce',
    hi: 'क्रीम सिरेमिक बेकिंग डिश में सुनहरा बेक किया हुआ होममेड एगप्लांट परमेज़ान, ऊपर पिघला चीज़ व तुलसी पत्ते और कटी स्लाइस में क्रिस्पी बैंगन व मैरिनारा परतें',
  },
  ingredientsAlt: {
    en: 'Overhead view of Eggplant Parmesan ingredients including purple globe eggplants with sliced rounds, flour, seasoned breadcrumbs and grated Parmesan, eggs, thick marinara sauce, shredded low-moisture mozzarella, olive oil, sea salt, spices, and fresh basil',
    hi: 'एगप्लांट परमेज़ान की मुख्य सामग्री: बैंगन स्लाइस, मैदा, सीज़न्ड ब्रेडक्रंब्स और परमेज़ान, अंडे, गाढ़ी मैरिनारा सॉस, श्रेडेड मोज़रेला चीज़, ऑलिव ऑयल, नमक, मसाले और ताज़ा बेसिल',
  },
  tags: [
    'Eggplant Parmesan',
    'Baked Eggplant Parmesan',
    'Vegetarian Lunch',
    'Crispy & Cheesy',
    'Italian Comfort Food',
    'Eggplant Parmigiana',
  ],
};

export interface EggplantParmQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// EXACTLY 5 QUICK JUMP OPTIONS
export const EGGPLANT_PARMESAN_QUICK_JUMP: EggplantParmQuickJumpItem[] = [
  {
    id: 'serving-calculator',
    label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'},
    iconKey: 'calculator',
  },
  {
    id: 'grams-converter',
    label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'},
    iconKey: 'scale',
  },
  {
    id: 'ingredients',
    label: {en: 'Ingredients', hi: 'सामग्री'},
    iconKey: 'list',
  },
  {
    id: 'recipe-steps',
    label: {en: 'Recipe', hi: 'रेसिपी'},
    iconKey: 'recipe',
  },
  {
    id: 'nutrition-calculator',
    label: {en: 'Nutrition & Calorie Calculator', hi: 'पोषण व कैलोरी कैलकुलेटर'},
    iconKey: 'nutrition',
  },
];

// EXACT SUPPLIED "About This Recipe" PARAGRAPH — preserved verbatim in English
export const EGGPLANT_PARMESAN_ABOUT = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'Nobody can make homemade Eggplant Parmesan better than my mummy. I used to avoid eggplant completely until she made this classic Italian dish at home—golden, crisp slices layered with tangy marinara sauce and plenty of melted cheese so it never turns soggy. When that bubbly, crispy Eggplant Parmesan came out of the oven, I actually went back for a second serving. I have tried making it many times since, and while nothing matches her magic, this easy Eggplant Parmesan recipe is the closest I have come. It feels restaurant-style, comforting, and is the best easy vegetarian dinner even for picky eaters.',
    hi: 'मेरी मम्मी से बेहतर होममेड एगप्लांट परमेज़ान कोई नहीं बना सकता। मैं पहले बैंगन खाने से बिल्कुल बचती थी, जब तक उन्होंने घर पर यह क्लासिक इटैलियन डिश नहीं बनाई—सुनहरे, कुरकुरे स्लाइस जिन्हें टैंगी मैरिनारा सॉस और भरपूर पिघले चीज़ के साथ लेयर किया जाता है ताकि यह कभी गीला न पड़े। जब वह गरमागरम, क्रिस्पी एगप्लांट परमेज़ान ओवन से बाहर आया, तो मैं वाकई दूसरी बार लेने गई थी। तब से मैंने इसे कई बार बनाया है, और हालांकि उनकी जादूगरी की बराबरी कोई नहीं कर सकता, यह आसान एगप्लांट परमेज़ान रेसिपी उसी स्वाद के सबसे करीब है। यह रेस्टोरेंट-स्टाइल, सुकूनभरा और नखरे करने वाले खाने वालों के लिए भी सबसे बढ़िया शाकाहारी भोजन है।',
  },
};

export interface EggplantParmIngredient {
  id: string;
  group: 'eggplant' | 'breading' | 'sauce' | 'cheese' | 'topping';
  name: BilingualText;
  note?: BilingualText;
  baseQty: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'whole';
  cupHintEn?: string;
  cupHintHi?: string;
  gramsPerBase: number;
}

export const EGGPLANT_PARMESAN_INGREDIENT_GROUPS: Array<{
  key: 'eggplant' | 'breading' | 'sauce' | 'cheese' | 'topping';
  label: BilingualText;
}> = [
  {key: 'eggplant', label: {en: 'Eggplant', hi: 'बैंगन (एगप्लांट)'}},
  {key: 'breading', label: {en: 'Crispy Breading', hi: 'क्रिस्पी ब्रेडिंग कोटिंग'}},
  {key: 'sauce', label: {en: 'Sauce', hi: 'सॉस'}},
  {key: 'cheese', label: {en: 'Cheese', hi: 'चीज़'}},
  {key: 'topping', label: {en: 'Fresh Topping', hi: 'ताज़ी टॉपिंग'}},
];

// Base yield: 6 servings (one 9×13-inch baking dish)
export const EGGPLANT_PARMESAN_INGREDIENTS: EggplantParmIngredient[] = [
  {
    id: 'eggplant',
    group: 'eggplant',
    name: {en: 'Firm purple globe eggplants', hi: 'ताज़े बैंगनी गोल बैंगन'},
    note: {
      en: 'about 2 medium eggplants, sliced into ½-inch (1.2 cm) rounds with skin on',
      hi: 'लगभग 2 मध्यम बैंगन, छिलके सहित ½-इंच (1.2 सेमी) गोल स्लाइस में कटे',
    },
    baseQty: 900,
    unit: 'g',
    cupHintEn: '2 medium',
    cupHintHi: '2 मध्यम',
    gramsPerBase: 900,
  },
  {
    id: 'salting-salt',
    group: 'eggplant',
    name: {en: 'Coarse kosher or sea salt', hi: 'मोटा समुद्री या कोशर नमक'},
    note: {
      en: 'for salting slices 20–30 minutes to draw out excess moisture before wiping dry',
      hi: '20–30 मिनट नमक लगाकर अतिरिक्त पानी निकालने और फिर पोंछकर सुखाने के लिए',
    },
    baseQty: 1.5,
    unit: 'tsp',
    cupHintEn: '9 g',
    cupHintHi: '9 ग्राम',
    gramsPerBase: 9,
  },
  {
    id: 'flour',
    group: 'breading',
    name: {en: 'All-purpose flour (maida)', hi: 'मैदा (ऑल-पर्पस फ्लोर)'},
    note: {en: 'first dredge so the egg wash clings evenly', hi: 'पहली कोटिंग ताकि अंडे की परत अच्छे से चिपके'},
    baseQty: 65,
    unit: 'g',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 65,
  },
  {
    id: 'eggs',
    group: 'breading',
    name: {en: 'Large eggs', hi: 'बड़े अंडे'},
    note: {en: 'whisked with 1 tbsp water until smooth', hi: '1 बड़े चम्मच पानी के साथ अच्छी तरह फेंटे हुए'},
    baseQty: 3,
    unit: 'whole',
    gramsPerBase: 150,
  },
  {
    id: 'breadcrumbs',
    group: 'breading',
    name: {en: 'Italian-seasoned breadcrumbs (or panko + Italian herbs)', hi: 'इटैलियन सीज़न्ड ब्रेडक्रंब्स (या पैंको + इटैलियन हर्ब्स)'},
    baseQty: 120,
    unit: 'g',
    cupHintEn: '1½ cups',
    cupHintHi: '1½ कप',
    gramsPerBase: 120,
  },
  {
    id: 'breading-parm',
    group: 'breading',
    name: {en: 'Finely grated vegetarian Parmesan-style cheese (for breading)', hi: 'बारीक कद्दूकस वेजिटेरियन परमेज़ान चीज़ (ब्रेडिंग के लिए)'},
    note: {en: 'mixed directly into the breadcrumbs for golden crunch', hi: 'सुनहरे कुरकुरेपन के लिए ब्रेडक्रंब्स में मिलाएं'},
    baseQty: 45,
    unit: 'g',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 45,
  },
  {
    id: 'garlic-powder',
    group: 'breading',
    name: {en: 'Garlic powder', hi: 'लहसुन पाउडर (गार्लिक पाउडर)'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '1.5 g',
    cupHintHi: '1.5 ग्राम',
    gramsPerBase: 1.5,
  },
  {
    id: 'oregano',
    group: 'breading',
    name: {en: 'Dried oregano', hi: 'सूखा ऑरेगैनो'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '1 g',
    cupHintHi: '1 ग्राम',
    gramsPerBase: 1,
  },
  {
    id: 'black-pepper',
    group: 'breading',
    name: {en: 'Freshly cracked black pepper', hi: 'ताज़ी कुटी काली मिर्च'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '1 g',
    cupHintHi: '1 ग्राम',
    gramsPerBase: 1,
  },
  {
    id: 'olive-oil',
    group: 'breading',
    name: {en: 'Olive oil', hi: 'ऑलिव ऑयल (जैतून का तेल)'},
    note: {
      en: 'for brushing trays and lightly drizzling slices so they bake golden crisp without deep-frying',
      hi: 'ट्रे ग्रीस करने और स्लाइस पर हल्का ब्रश करने के लिए ताकि बिना डीप-फ्राई किए कुरकुरे बेक हों',
    },
    baseQty: 45,
    unit: 'ml',
    cupHintEn: '3 tbsp',
    cupHintHi: '3 बड़े चम्मच',
    gramsPerBase: 41,
  },
  {
    id: 'marinara',
    group: 'sauce',
    name: {en: 'Thick, tangy marinara sauce', hi: 'गाढ़ी, टैंगी मैरिनारा सॉस'},
    note: {
      en: 'spread thinly so the crispy eggplant never turns soggy',
      hi: 'केवल पतली परत में फैलाएं ताकि क्रिस्पी बैंगन गीले न पड़ें',
    },
    baseQty: 480,
    unit: 'ml',
    cupHintEn: '2 cups',
    cupHintHi: '2 कप',
    gramsPerBase: 500,
  },
  {
    id: 'mozzarella',
    group: 'cheese',
    name: {en: 'Shredded low-moisture mozzarella cheese', hi: 'श्रेडेड लो-मॉइश्चर मोज़रेला चीज़'},
    note: {
      en: 'melts bubbly and golden without releasing excess water',
      hi: 'अतिरिक्त पानी छोड़े बिना सुनहरा और बबली पिघलता है',
    },
    baseQty: 225,
    unit: 'g',
    cupHintEn: '2 cups',
    cupHintHi: '2 कप',
    gramsPerBase: 225,
  },
  {
    id: 'layer-parm',
    group: 'cheese',
    name: {en: 'Finely grated vegetarian Parmesan-style cheese (for layering & top)', hi: 'बारीक कद्दूकस वेजिटेरियन परमेज़ान चीज़ (लेयरिंग व टॉप के लिए)'},
    baseQty: 45,
    unit: 'g',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 45,
  },
  {
    id: 'fresh-basil',
    group: 'topping',
    name: {en: 'Fresh basil leaves, torn (optional)', hi: 'ताज़े बेसिल (मीठी तुलसी) के पत्ते (वैकल्पिक)'},
    baseQty: 15,
    unit: 'g',
    cupHintEn: '¼ cup',
    cupHintHi: '¼ कप',
    gramsPerBase: 15,
  },
];

export interface EggplantParmEquipmentItem {
  name: BilingualText;
  detail: BilingualText;
  iconKey: 'knife' | 'tray' | 'dish' | 'bowl' | 'oven';
}

export const EGGPLANT_PARMESAN_EQUIPMENT: EggplantParmEquipmentItem[] = [
  {
    name: {en: 'Sharp chef knife & cutting board', hi: 'तेज़ चाकू और कटिंग बोर्ड'},
    detail: {en: 'For even ½-inch eggplant rounds', hi: 'समान ½-इंच बैंगन स्लाइस काटने के लिए'},
    iconKey: 'knife',
  },
  {
    name: {en: '2 rimmed baking trays & wire rack', hi: '2 बेकिंग ट्रे और वायर रैक'},
    detail: {en: 'For salting slices and crisp-baking', hi: 'नमक लगाकर सुखाने और क्रिस्पी बेक करने के लिए'},
    iconKey: 'tray',
  },
  {
    name: {en: '3 shallow mixing bowls', hi: '3 चौड़े मिक्सिंग बाउल'},
    detail: {en: 'For flour, beaten eggs, and seasoned breadcrumbs', hi: 'मैदा, फेंटे अंडे और सीज़न्ड ब्रेडक्रंब्स के लिए'},
    iconKey: 'bowl',
  },
  {
    name: {en: '9×13-inch (23×33 cm) baking dish', hi: '9×13-इंच (23×33 सेमी) बेकिंग डिश'},
    detail: {en: 'For layering and baking uncovered', hi: 'परतें सजाकर बिना ढके बेक करने के लिए'},
    iconKey: 'dish',
  },
  {
    name: {en: 'Oven preheated to 200°C (400°F)', hi: '200°C (400°F) पर प्रीहीट ओवन'},
    detail: {en: 'Or 180°C (350°F) in a fan-assisted oven', hi: 'या फैन-असिस्टेड ओवन में 180°C (350°F)'},
    iconKey: 'oven',
  },
];

export interface EggplantParmStep {
  stepNumber: number;
  title: BilingualText;
  instruction: BilingualText;
  cue: BilingualText;
  timingBadge: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
}

export const EGGPLANT_PARMESAN_STEPS: EggplantParmStep[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Slice the eggplant, salt for 20–30 minutes, and pat completely dry',
      hi: 'बैंगन स्लाइस काटें, 20–30 मिनट नमक लगाएं और पूरी तरह पोंछकर सुखाएं',
    },
    instruction: {
      en: 'Trim 900 g eggplants and cut into even ½-inch (1.2 cm) rounds with the skin on. Arrange in a single layer on a rack or paper-towel-lined tray, sprinkle both sides with 1½ tsp coarse salt, and rest 20–30 minutes. Wipe off the moisture beads and excess salt completely with clean kitchen towels.',
      hi: '900 ग्राम बैंगन को छिलके सहित ½-इंच (1.2 सेमी) गोल स्लाइस में काटें। रैक या ट्रे पर एक परत में बिछाकर दोनों तरफ 1½ छोटा चम्मच नमक छिड़कें और 20–30 मिनट छोड़ दें। फिर साफ किचन टॉवल से नमी की बूंदें और अतिरिक्त नमक पूरी तरह पोंछकर सुखा लें।',
    },
    cue: {
      en: 'Texture cue: Every slice should feel completely dry to the touch before breading so the crust clings tightly and never slides off.',
      hi: 'संकेत: कोटिंग से पहले हर स्लाइस छूने पर पूरी तरह सूखा होना चाहिए ताकि क्रस्ट चिपका रहे।',
    },
    timingBadge: {en: '20–30 mins salting', hi: '20–30 मिनट सॉल्टिंग'},
    image: EGGPLANT_PARMESAN_IMAGES.stepSalting,
    imageAlt: {
      en: 'Half-inch purple-skinned eggplant slices arranged on a wire rack over a baking tray sprinkled with coarse salt showing glistening drawn moisture beside a folded linen towel',
      hi: 'वायर रैक पर रखे ½-इंच बैंगन स्लाइस जिन पर नमक से नमी की बूंदें निकल आई हैं, पास में साफ टॉवल',
    },
    imageCaption: {
      en: 'Salting draws out bitter excess water so the baked eggplant stays tender inside and crisp outside.',
      hi: 'नमक अतिरिक्त पानी निकाल देता है जिससे बैंगन भीतर से नरम और बाहर से कुरकुरा बेक होता है।',
    },
  },
  {
    stepNumber: 2,
    title: {
      en: 'Bread the slices and crisp-bake at 200°C (400°F) until golden',
      hi: 'स्लाइस को ब्रेडक्रंब्स में कोट करें और 200°C (400°F) पर सुनहरा क्रिस्पी बेक करें',
    },
    instruction: {
      en: 'Preheat the oven to 200°C (400°F) and line two trays with parchment brushed lightly with olive oil. Set up three bowls: 65 g flour; 3 eggs whisked with 1 tbsp water; and 120 g breadcrumbs tossed with 45 g grated Parmesan, garlic powder, oregano, and black pepper. Dip each dry slice in flour, egg, then pressed breadcrumbs, brush lightly with remaining olive oil, and bake 22 minutes, flipping halfway.',
      hi: 'ओवन को 200°C (400°F) पर प्रीहीट करें और दो पार्चमेंट लगी ट्रे पर हल्का ऑलिव ऑयल लगाएं। तीन बाउल तैयार करें: 65 ग्राम मैदा; 1 बड़े चम्मच पानी के साथ फेंटे 3 अंडे; और 120 ग्राम ब्रेडक्रंब्स में 45 ग्राम परमेज़ान, गार्लिक पाउडर, ऑरेगैनो व काली मिर्च। सूखे स्लाइस पहले मैदा, फिर अंडे और फिर ब्रेडक्रंब्स में अच्छी तरह दबाकर कोट करें, हल्का तेल ब्रश करें और आधे समय में पलटते हुए 22 मिनट बेक करें।',
    },
    cue: {
      en: 'Visual cue: Both sides turn crisp, toasted golden brown and the eggplant pierces easily with a fork.',
      hi: 'संकेत: दोनों तरफ से सुनहरा कुरकुरा रंग आ जाए और कांटा आसानी से अंदर चला जाए।',
    },
    timingBadge: {en: '22 mins crisp-bake', hi: '22 मिनट क्रिस्पी बेक'},
    image: EGGPLANT_PARMESAN_IMAGES.stepBaked,
    imageAlt: {
      en: 'Parchment-lined dark baking sheet filled with freshly baked crispy golden-brown breaded eggplant rounds with toasted herb and Parmesan crust',
      hi: 'पार्चमेंट लगी बेकिंग ट्रे पर ओवन से निकले सुनहरे कुरकुरे ब्रेडेड बैंगन के गोल स्लाइस',
    },
    imageCaption: {
      en: 'High-heat tray baking gives crunchy golden eggplant slices without deep-frying.',
      hi: 'तेज़ आंच पर ट्रे में बेक करने से बिना डीप-फ्राई किए सुनहरे कुरकुरे स्लाइस तैयार होते हैं।',
    },
  },
  {
    stepNumber: 3,
    title: {
      en: 'Layer sparingly with marinara, shredded mozzarella, and Parmesan',
      hi: 'पतली मैरिनारा सॉस, श्रेडेड मोज़रेला और परमेज़ान के साथ परतें सजाएं',
    },
    instruction: {
      en: 'Spread a thin ½-cup layer of marinara sauce across the bottom of a 9×13-inch baking dish. Arrange half the crisp baked eggplant slices in an even layer, spoon just a thin coat of marinara over each slice (never drench them), and scatter half of the 225 g shredded low-moisture mozzarella and remaining 45 g Parmesan. Repeat with the second layer of eggplant, thin marinara, and remaining cheeses.',
      hi: '9×13-इंच बेकिंग डिश के तले पर ½ कप मैरिनारा सॉस की पतली परत फैलाएं। आधे कुरकुरे बेक्ड बैंगन स्लाइस बिछाएं, हर स्लाइस पर थोड़ी-थोड़ी पतली मैरिनारा सॉस लगाएं (ज़्यादा सॉस न डालें) और आधा श्रेडेड लो-मॉइश्चर मोज़रेला व आधा बचा परमेज़ान छिड़कें। बचे हुए बैंगन, पतली सॉस और बाकी चीज़ के साथ दूसरी परत दोहराएं।',
    },
    cue: {
      en: 'Assembly cue: You should still see crispy golden edges peeking around the thin marinara and shredded cheese.',
      hi: 'संकेत: पतली सॉस और चीज़ के किनारे से बैंगन के सुनहरे क्रिस्पी हिस्से दिखाई देने चाहिए।',
    },
    timingBadge: {en: '5 mins layering', hi: '5 मिनट लेयरिंग'},
    image: EGGPLANT_PARMESAN_IMAGES.stepLayered,
    imageAlt: {
      en: 'Assembled unbaked Eggplant Parmesan in a cream rectangular baking dish layered with thin red marinara sauce, crisp breaded eggplant rounds, shredded low-moisture mozzarella, and grated Parmesan',
      hi: 'क्रीम बेकिंग डिश में पतली मैरिनारा सॉस, क्रिस्पी बैंगन स्लाइस, श्रेडेड मोज़रेला और परमेज़ान की सजी हुई परतें',
    },
    imageCaption: {
      en: 'Thin sauce layers and low-moisture shredded mozzarella prevent excess water in the baking dish.',
      hi: 'पतली सॉस और लो-मॉइश्चर मोज़रेला से बेकिंग डिश में अतिरिक्त पानी नहीं बनता।',
    },
  },
  {
    stepNumber: 4,
    title: {
      en: 'Bake uncovered until bubbly and golden, rest 10–15 minutes, and slice',
      hi: 'बिना ढके सुनहरा बबली बेक करें, 10–15 मिनट रेस्ट दें और स्लाइस करें',
    },
    instruction: {
      en: 'Slide the dish into the 200°C (400°F) oven completely uncovered—skip the foil so steam escapes—and bake for 20 minutes until the marinara bubbles at the edges and the mozzarella melts into golden-spotted bliss. Remove from the oven, let rest undisturbed for 10–15 minutes so the layers set, scatter torn fresh basil on top, and cut clean squares.',
      hi: 'डिश को बिना फॉयल ढके सीधे 200°C (400°F) ओवन में 20 मिनट बेक करें ताकि भाप बाहर निकलती रहे और चीज़ बबली व सुनहरा हो जाए। ओवन से निकालकर 10–15 मिनट ऐसे ही रेस्ट करने दें ताकि परतें सेट हो जाएं, ऊपर ताज़ा बेसिल छिड़कें और साफ चौकोर स्लाइस काटें।',
    },
    cue: {
      en: 'Serving cue: After resting 10–15 minutes, every lifted square holds stacked crisp layers without sliding apart.',
      hi: 'परोसने का संकेत: 10–15 मिनट रेस्ट देने के बाद हर स्लाइस बिना बिखरे साफ निकलता है।',
    },
    timingBadge: {en: '20m bake + 10–15m rest', hi: '20 मि. बेक + 10–15 मि. रेस्ट'},
    image: EGGPLANT_PARMESAN_IMAGES.stepSliced,
    imageAlt: {
      en: 'Clean square slice of rested baked Eggplant Parmesan on a matte ceramic plate beside the baking dish revealing neat stacked crispy eggplant layers, thin marinara, and melted mozzarella topped with fresh basil',
      hi: 'बेकिंग डिश के पास सिरेमिक प्लेट पर रखी रेस्टेड एगप्लांट परमेज़ान की साफ स्लाइस जिसमें क्रिस्पी परतें, पतली सॉस और पिघला चीज़ दिख रहा है',
    },
    imageCaption: {
      en: 'Waiting 10–15 minutes lets the cheese and sauce settle so every slice lifts cleanly.',
      hi: '10–15 मिनट इंतज़ार करने से चीज़ व सॉस सेट हो जाते हैं और स्लाइस बेहद साफ कटते हैं।',
    },
  },
];

// PART 18 — FINISHING & SERVING
export const EGGPLANT_PARMESAN_FINISHING = {
  heading: {
    en: 'Finishing & Serving',
    hi: 'फिनिशिंग और परोसने के सुझाव',
  },
  body: {
    en: 'Because this Eggplant Parmesan bakes uncovered at 200°C (400°F), the shredded low-moisture mozzarella and Parmesan top turns bubbly and lightly browned right around the 20-minute mark. Always give the dish 10–15 minutes to rest on the counter before slicing, then finish with torn fresh basil leaves. Serve warm squares on their own as a hearty vegetarian lunch, or alongside spaghetti tossed in extra marinara, a crisp lemon-dressed green salad, or warm toasted garlic bread.',
    hi: 'चूँकि यह एगप्लांट परमेज़ान 200°C (400°F) पर बिना ढके बेक होता है, इसलिए 20 मिनट में ऊपर का मोज़रेला व परमेज़ान चीज़ बबली और सुनहरा हो जाता है। काटने से पहले हमेशा 10–15 मिनट काउंटर पर रेस्ट दें और ऊपर ताज़े बेसिल पत्ते डालें। गरम स्लाइस को सादा भरपेट लंच के रूप में, या मैरिनारा स्पैगेटी, ताज़े ग्रीन सलाद या गरम गार्लिक ब्रेड के साथ परोसें।',
  },
};

// EXACT SUPPLIED "My Cooking Tips" — ALL 5 TIPS PRESERVED VERBATIM
export const EGGPLANT_PARMESAN_TIPS = {
  heading: {
    en: 'My Cooking Tips',
    hi: 'मेरे कुकिंग टिप्स',
  },
  tips: [
    {
      en: "Salt and pat dry: Salt slices for 20–30 minutes, then wipe them completely dry so the coating stays crisp and doesn't slide off.",
      hi: 'नमक लगाकर सुखाएं: स्लाइस पर 20–30 मिनट नमक लगाएं, फिर उन्हें पूरी तरह पोंछकर सुखा लें ताकि कोटिंग कुरकुरी रहे और फिसले नहीं।',
    },
    {
      en: 'Use less sauce: Spread just a thin layer of marinara—too much sauce makes it soggy.',
      hi: 'कम सॉस इस्तेमाल करें: मैरिनारा की केवल पतली परत फैलाएं—बहुत ज़्यादा सॉस डालने से यह गीला पड़ जाता है।',
    },
    {
      en: 'Use shredded mozzarella: Fresh mozzarella releases too much water; regular shredded low-moisture mozzarella melts better without turning watery.',
      hi: 'श्रेडेड मोज़रेला इस्तेमाल करें: फ्रेश मोज़रेला बहुत ज़्यादा पानी छोड़ता है; सामान्य श्रेडेड लो-मॉइश्चर मोज़रेला बिना पानी छोड़े बेहतर पिघलता है।',
    },
    {
      en: 'Bake uncovered: Skip the foil so steam escapes and the top gets bubbly and golden.',
      hi: 'बिना ढके बेक करें: फॉयल न लगाएं ताकि भाप बाहर निकलती रहे और ऊपरी परत बबली व सुनहरी हो।',
    },
    {
      en: 'Rest before cutting: Wait 10–15 minutes after baking so the layers set and slice cleanly.',
      hi: 'काटने से पहले रेस्ट दें: बेक होने के बाद 10–15 मिनट इंतज़ार करें ताकि परतें सेट हो जाएं और साफ कटें।',
    },
  ],
};

// PART 20 — SAFE STORAGE & REHEATING
export const EGGPLANT_PARMESAN_STORAGE = {
  heading: {
    en: 'Storage, Reheating & Freezing',
    hi: 'स्टोरेज, रीहीटिंग और फ्रीज़िंग',
  },
  items: [
    {
      title: {en: 'Refrigeration', hi: 'फ्रिज में स्टोर करना'},
      body: {
        en: 'Cool leftovers to room temperature within 2 hours of baking, then store portions in a clean, tightly sealed airtight container in the refrigerator at or below 4°C (40°F). Keep slices in a single layer where possible so the cheesy top stays neat.',
        hi: 'बचे हुए हिस्से को बेक करने के 2 घंटे के भीतर ठंडा करके साफ, अच्छी तरह बंद होने वाले एयरटाइट डिब्बे में फ्रिज (4°C या कम) में रखें। संभव हो तो स्लाइस को एक परत में रखें।',
      },
    },
    {
      title: {en: 'Reheating for Crisp Edges', hi: 'कुरकुरापन बनाए रखते हुए रीहीट करना'},
      body: {
        en: 'Skip the microwave if you want to preserve crispness. Place chilled slices on a small parchment-lined tray and reheat uncovered in a 190°C (375°F) oven or toaster oven—or a 175°C (350°F) air fryer—until piping hot in the center (at least 74°C / 165°F) and freshly bubbling on top.',
        hi: 'क्रिस्पी टेक्सचर बनाए रखने के लिए माइक्रोवेव के बजाय पार्चमेंट लगी ट्रे पर रखकर 190°C (375°F) ओवन (या 175°C एयर फ्रायर) में बिना ढके अंदर तक पूरी तरह गर्म और ऊपर से बबली होने तक रीहीट करें।',
      },
    },
    {
      title: {en: 'Freezing Guidance', hi: 'फ्रीज़ करने का तरीका'},
      body: {
        en: 'Baked Eggplant Parmesan freezes well in tightly wrapped individual portions or a freezer-safe dish sealed against freezer burn. Thaw overnight in the refrigerator before reheating uncovered in a 190°C (375°F) oven until heated completely through; note that the breading will be slightly softer after thawing than when freshly baked.',
        hi: 'बेक्ड एगप्लांट परमेज़ान को अलग-अलग हिस्सों में कसकर लपेटकर फ्रीज़र-सेफ कंटेनर में फ्रीज़ किया जा सकता है। खाने से पहले रातभर फ्रिज में डीफ्रॉस्ट करें और 190°C (375°F) ओवन में बिना ढके अच्छी तरह गर्म करें।',
      },
    },
  ],
};

export interface EggplantParmFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

// EXACTLY 10 SUPPLIED FAQ QUESTIONS — preserved verbatim in English
export const EGGPLANT_PARMESAN_FAQS: EggplantParmFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Can we make restaurant-style Eggplant Parmesan at home?',
      hi: 'क्या हम घर पर रेस्टोरेंट-स्टाइल एगप्लांट परमेज़ान बना सकते हैं?',
    },
    answer: {
      en: 'Yes. The secrets behind restaurant-style Eggplant Parmesan at home are simple technique choices: salting and wiping the slices completely dry for 20–30 minutes, mixing finely grated Parmesan directly into the breadcrumbs, baking the breaded slices crisp before layering, spreading only a thin layer of marinara, using low-moisture shredded mozzarella, and baking uncovered.',
      hi: 'हाँ। घर पर रेस्टोरेंट-स्टाइल स्वाद पाने के लिए बस कुछ आसान तकनीकें अपनानी होती हैं: 20–30 मिनट नमक लगाकर स्लाइस पूरी तरह सुखाना, ब्रेडक्रंब्स में परमेज़ान मिलाना, लेयरिंग से पहले स्लाइस को क्रिस्पी बेक करना, पतली मैरिनारा सॉस व लो-मॉइश्चर मोज़रेला लगाना और बिना ढके बेक करना।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How to make Eggplant Parmesan without oil or deep-frying?',
      hi: 'बिना डीप-फ्राई किए या कम/बिना तेल के एगप्लांट परमेज़ान कैसे बनाएं?',
    },
    answer: {
      en: 'This recipe already skips deep-frying by baking the breaded eggplant slices at 200°C (400°F) on parchment-lined trays. If you want a fully oil-free version, omit brushing olive oil onto the tray and slices and bake on non-stick parchment (or in an air fryer)—just note that omitting oil entirely makes the breadcrumb crust slightly drier and paler than lightly oiled golden slices.',
      hi: 'यह रेसिपी पहले से ही डीप-फ्राइंग के बिना 200°C (400°F) पर ओवन में बेक करके बनाई गई है। यदि आप पूरी तरह ऑयल-फ्री बनाना चाहें, तो नॉन-स्टिक पार्चमेंट (या एयर फ्रायर) पर बिना तेल ब्रश किए बेक कर सकते हैं—बस इससे ब्रेडक्रंब परत हल्की कम सुनहरी और थोड़ी सूखी बनेगी।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can I make Eggplant Parmesan without eggs (eggless version)?',
      hi: 'क्या मैं बिना अंडे के (एगलेस) एगप्लांट परमेज़ान बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. In place of the beaten egg wash, dip the flour-dusted eggplant slices into plain buttermilk, whole milk, or a thin slurry of all-purpose flour and water (or cornstarch and milk) before pressing into the seasoned breadcrumbs. An eggless dip holds the coating well, though the baked crust may be slightly less crisp and a bit more delicate when flipping than with eggs.',
      hi: 'हाँ। अंडे की जगह मैदे में लिपटे स्लाइस को सादे बटरमिल्क (छाछ), दूध या मैदा-पानी (या कॉर्नस्टार्च-दूध) के पतले घोल में डुबोकर ब्रेडक्रंब्स में कोट करें। इससे कोटिंग अच्छे से चिपकती है, हालांकि पलटते समय परत अंडे की तुलना में थोड़ी ज़्यादा नाज़ुक हो सकती है।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Should I peel the eggplant before making Eggplant Parmesan?',
      hi: 'क्या एगप्लांट परमेज़ान बनाने से पहले बैंगन का छिलका उतारना चाहिए?',
    },
    answer: {
      en: 'For fresh, glossy medium globe eggplants, leaving the peel on is usually best—the skin softens nicely in the oven and helps each slice hold its round shape without falling apart during breading and layering. Only peel the eggplant (or peel alternating zebra stripes) if the skin is unusually thick, dull, or tough.',
      hi: 'ताज़े, चमकदार मध्यम बैंगन का छिलका रखना सबसे अच्छा रहता है—बेक होते समय छिलका नरम हो जाता है और स्लाइस को टूटने से बचाता है। केवल तभी छिलका उतारें (या धारियों में छीलें) जब बैंगन का छिलका बहुत मोटा या सख्त हो।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Can I make Eggplant Parmesan ahead of time?',
      hi: 'क्या मैं एगप्लांट परमेज़ान पहले से बनाकर तैयार रख सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes, and the crispest way to prep ahead is to salt, bread, and crisp-bake the eggplant slices up to a day in advance, cool them, and refrigerate them separately from the marinara sauce. When ready to eat, layer the dish with thin marinara and shredded cheese and bake uncovered at 200°C (400°F) until hot and bubbly—assembling right before baking keeps the breading much crisper than chilling it overnight in sauce.',
      hi: 'हाँ, सबसे क्रिस्पी तरीका यह है कि बैंगन स्लाइस को एक दिन पहले नमक लगाकर ब्रेड व क्रिस्पी बेक करके ठंडा कर फ्रिज में रख लें। खाने से ठीक पहले पतली मैरिनारा सॉस व चीज़ के साथ लेयर करें और 200°C (400°F) पर बिना ढके बबली होने तक बेक करें।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'What can I serve with Eggplant Parmesan?',
      hi: 'एगप्लांट परमेज़ान के साथ क्या परोसा जा सकता है?',
    },
    answer: {
      en: 'Classic pairings include spaghetti or penne tossed lightly in extra marinara, warm toasted garlic bread or crusty sourdough for scooping up sauce, a crisp arugula or garden salad with lemon vinaigrette, or roasted broccoli and zucchini to balance the rich melted cheese.',
      hi: 'इसे एक्स्ट्रा मैरिनारा में टॉस की गई स्पैगेटी या पेने पास्ता, गरम गार्लिक ब्रेड या क्रस्टी ब्रेड, नींबू ड्रेसिंग वाले ताज़े ग्रीन सलाद, या भुनी हुई ब्रोकली व ज़ुकिनी के साथ परोसना बेहद स्वादिष्ट लगता है।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'Can I make Eggplant Parmesan without breading or breadcrumbs?',
      hi: 'क्या बिना ब्रेडिंग या ब्रेडक्रंब्स के एगप्लांट परमेज़ान बनाया जा सकता है?',
    },
    answer: {
      en: 'Yes. After salting and patting the slices dry, brush them lightly with olive oil and roast bare at 200°C (400°F) until tender and browned at the edges, then layer with thin marinara and cheese. Skipping breadcrumbs creates a lighter, naturally gluten-free dish closer to traditional Italian Melanzane alla Parmigiana, with a softer, melt-in-the-mouth texture instead of a crunchy crust.',
      hi: 'हाँ। नमक लगाकर सुखाए गए स्लाइस पर हल्का ऑलिव ऑयल ब्रश करके 200°C (400°F) पर किनारों से सुनहरा होने तक रोस्ट करें, फिर पतली मैरिनारा व चीज़ के साथ लेयर करें। बिना ब्रेडक्रंब्स के यह हल्का, ग्लूटेन-फ्री और ज़्यादा मुलायम टेक्सचर वाला बनता है।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'How to store and reheat leftover Eggplant Parmesan?',
      hi: 'बचे हुए एगप्लांट परमेज़ान को कैसे स्टोर और रीहीट करें?',
    },
    answer: {
      en: 'Cool leftovers promptly and refrigerate in a tightly sealed airtight container. To reheat without turning the coating rubbery, place slices uncovered on a parchment-lined tray in a 190°C (375°F) oven or toaster oven (or 175°C / 350°F air fryer) until heated completely through and bubbling on top rather than microwaving.',
      hi: 'बचे हुए हिस्से को ठंडा करके एयरटाइट डिब्बे में फ्रिज में रखें। क्रिस्पी टेक्सचर बचाने के लिए माइक्रोवेव के बजाय पार्चमेंट ट्रे पर रखकर 190°C (375°F) ओवन या 175°C एयर फ्रायर में बिना ढके अंदर तक गर्म और ऊपर से बबली होने तक रीहीट करें।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'Can you freeze Eggplant Parmesan?',
      hi: 'क्या एगप्लांट परमेज़ान को फ्रीज़ किया जा सकता है?',
    },
    answer: {
      en: 'Yes. Cool the baked dish completely, wrap individual slices or the whole pan tightly to prevent freezer burn, and store in a freezer-safe container. Thaw overnight in the refrigerator and reheat uncovered in a 190°C (375°F) oven until piping hot throughout; expect the breaded crust to be slightly softer after freezing and thawing than when freshly baked.',
      hi: 'हाँ। बेक होने के बाद पूरी तरह ठंडा करें, अलग-अलग स्लाइस को कसकर लपेटकर फ्रीज़र-सेफ डिब्बे में रखें। खाने से पहले रातभर फ्रिज में डीफ्रॉस्ट करें और 190°C (375°F) ओवन में बिना ढके पूरी तरह गर्म करें; फ्रीज़ करने के बाद कोटिंग ताज़े बेक के मुकाबले हल्की नरम हो सकती है।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'What is the difference between Eggplant Parmesan and Eggplant Parmigiana?',
      hi: 'एगप्लांट परमेज़ान और एगप्लांट परमिजियाना में क्या अंतर है?',
    },
    answer: {
      en: 'They share the same southern Italian roots, with one classic technique difference: traditional Italian Melanzane alla Parmigiana usually layers unbreaded (or lightly flour-dusted) fried or roasted eggplant with tomato sauce, basil, and Parmigiano-Reggiano or mozzarella, whereas Italian-American Eggplant Parmesan—like this recipe—coats the eggplant slices in seasoned breadcrumbs for an extra-crispy baked crunch.',
      hi: 'दोनों की जड़ें दक्षिण इटली से जुड़ी हैं, बस कोटिंग का मुख्य अंतर है: पारंपरिक इटैलियन मेलंज़ाने अल्ला परमिजियाना में आमतौर पर बिना ब्रेडक्रंब्स (या हल्के मैदे) वाले बैंगन को टमाटर सॉस, बेसिल व चीज़ के साथ लेयर किया जाता है, जबकि इटैलियन-अमेरिकन एगप्लांट परमेज़ान—इस रेसिपी की तरह—अतिरिक्त कुरकुरेपन के लिए सीज़न्ड ब्रेडक्रंब्स में कोट किया जाता है।',
    },
  },
];

export interface EggplantParmRelatedRecipe {
  title: BilingualText;
  summary: BilingualText;
  path: string;
  image: string;
  subcategory: BilingualText;
  prepText: BilingualText;
  difficulty: BilingualText;
}

export const EGGPLANT_PARMESAN_RELATED: EggplantParmRelatedRecipe[] = [
  {
    title: {en: VEGETABLE_LASAGNA_META.title, hi: VEGETABLE_LASAGNA_META.titleHi},
    summary: {en: VEGETABLE_LASAGNA_META.shortSummary, hi: VEGETABLE_LASAGNA_META.shortSummaryHi},
    path: VEGETABLE_LASAGNA_PATH,
    image: VEGETABLE_LASAGNA_IMAGES.hero,
    subcategory: {en: 'Vegetarian Lunch Recipes', hi: 'वेजिटेरियन लंच रेसिपीज़'},
    prepText: {en: `${VEGETABLE_LASAGNA_META.prepMinutes} mins prep`, hi: `${VEGETABLE_LASAGNA_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: VEGETABLE_LASAGNA_META.difficulty, hi: VEGETABLE_LASAGNA_META.difficultyHi},
  },
  {
    title: {en: PUNJABI_CHHOLE_META.title, hi: PUNJABI_CHHOLE_META.titleHi},
    summary: {en: PUNJABI_CHHOLE_META.shortSummary, hi: PUNJABI_CHHOLE_META.shortSummaryHi},
    path: PUNJABI_CHHOLE_PATH,
    image: PUNJABI_CHHOLE_IMAGES.hero,
    subcategory: {en: 'Indian Lunch Recipes', hi: 'इंडियन लंच रेसिपीज़'},
    prepText: {en: `${PUNJABI_CHHOLE_META.prepMinutes} mins prep`, hi: `${PUNJABI_CHHOLE_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: PUNJABI_CHHOLE_META.difficulty, hi: PUNJABI_CHHOLE_META.difficultyHi},
  },
  {
    title: {en: PUNJABI_RAJMA_META.title, hi: PUNJABI_RAJMA_META.titleHi},
    summary: {en: PUNJABI_RAJMA_META.shortSummary, hi: PUNJABI_RAJMA_META.shortSummaryHi},
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    subcategory: {en: 'Indian Lunch Recipes', hi: 'इंडियन लंच रेसिपीज़'},
    prepText: {en: `${PUNJABI_RAJMA_META.prepMinutes} mins prep`, hi: `${PUNJABI_RAJMA_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: PUNJABI_RAJMA_META.difficulty, hi: PUNJABI_RAJMA_META.difficultyHi},
  },
  {
    title: {en: BATATA_POHA_META.title, hi: BATATA_POHA_META.titleHi},
    summary: {en: BATATA_POHA_META.shortSummary, hi: BATATA_POHA_META.shortSummaryHi},
    path: BATATA_POHA_PATH,
    image: BATATA_POHA_IMAGES.hero,
    subcategory: {en: 'Vegetarian Indian', hi: 'शाकाहारी इंडियन'},
    prepText: {en: `${BATATA_POHA_META.prepMinutes} mins prep`, hi: `${BATATA_POHA_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: BATATA_POHA_META.difficulty, hi: BATATA_POHA_META.difficultyHi},
  },
  {
    title: {en: KANCHIPURAM_IDLI_META.title, hi: KANCHIPURAM_IDLI_META.titleHi},
    summary: {en: KANCHIPURAM_IDLI_META.shortSummary, hi: KANCHIPURAM_IDLI_META.shortSummaryHi},
    path: KANCHIPURAM_IDLI_PATH,
    image: KANCHIPURAM_IDLI_IMAGES.hero,
    subcategory: {en: 'Vegetarian South Indian', hi: 'शाकाहारी साउथ इंडियन'},
    prepText: {en: `${KANCHIPURAM_IDLI_META.prepMinutes} mins prep`, hi: `${KANCHIPURAM_IDLI_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: KANCHIPURAM_IDLI_META.difficulty, hi: KANCHIPURAM_IDLI_META.difficultyHi},
  },
  {
    title: {en: CLOUD_SOFT_IDLI_META.title, hi: CLOUD_SOFT_IDLI_META.titleHi},
    summary: {en: CLOUD_SOFT_IDLI_META.shortSummary, hi: CLOUD_SOFT_IDLI_META.shortSummaryHi},
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    subcategory: {en: 'Vegetarian South Indian', hi: 'शाकाहारी साउथ इंडियन'},
    prepText: {en: `${CLOUD_SOFT_IDLI_META.prepMinutes} mins prep`, hi: `${CLOUD_SOFT_IDLI_META.prepMinutes} मि. तैयारी`},
    difficulty: {en: CLOUD_SOFT_IDLI_META.difficulty, hi: CLOUD_SOFT_IDLI_META.difficultyHi},
  },
];

// Nutrition totals for complete 6-serving base batch (USDA FoodData Central estimates)
const BASE_BATCH_NUTRITION = {
  calories: 2840,
  protein: 145.0,
  carbohydrates: 241.3,
  totalFat: 143.1,
  saturatedFat: 57.0,
  fibre: 44.0,
  sugar: 65.3,
  sodium: 6505,
};

export interface EggplantParmNutritionBreakdown {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodium: number;
}

export function calculateEggplantParmNutrition(servings: number): {
  perServing: EggplantParmNutritionBreakdown;
  totalBatch: EggplantParmNutritionBreakdown;
} {
  const safeServings = Math.max(
    EGGPLANT_PARMESAN_META.minServings,
    Math.min(EGGPLANT_PARMESAN_META.maxServings, Math.round(servings) || 6),
  );
  const base = EGGPLANT_PARMESAN_META.baseServings;
  const ratio = safeServings / base;

  const perServing: EggplantParmNutritionBreakdown = {
    calories: Math.round(BASE_BATCH_NUTRITION.calories / base),
    protein: Number((BASE_BATCH_NUTRITION.protein / base).toFixed(1)),
    carbohydrates: Number((BASE_BATCH_NUTRITION.carbohydrates / base).toFixed(1)),
    totalFat: Number((BASE_BATCH_NUTRITION.totalFat / base).toFixed(1)),
    saturatedFat: Number((BASE_BATCH_NUTRITION.saturatedFat / base).toFixed(1)),
    fibre: Number((BASE_BATCH_NUTRITION.fibre / base).toFixed(1)),
    sugar: Number((BASE_BATCH_NUTRITION.sugar / base).toFixed(1)),
    sodium: Math.round(BASE_BATCH_NUTRITION.sodium / base),
  };

  const totalBatch: EggplantParmNutritionBreakdown = {
    calories: Math.round(BASE_BATCH_NUTRITION.calories * ratio),
    protein: Number((BASE_BATCH_NUTRITION.protein * ratio).toFixed(1)),
    carbohydrates: Number((BASE_BATCH_NUTRITION.carbohydrates * ratio).toFixed(1)),
    totalFat: Number((BASE_BATCH_NUTRITION.totalFat * ratio).toFixed(1)),
    saturatedFat: Number((BASE_BATCH_NUTRITION.saturatedFat * ratio).toFixed(1)),
    fibre: Number((BASE_BATCH_NUTRITION.fibre * ratio).toFixed(1)),
    sugar: Number((BASE_BATCH_NUTRITION.sugar * ratio).toFixed(1)),
    sodium: Math.round(BASE_BATCH_NUTRITION.sodium * ratio),
  };

  return {perServing, totalBatch};
}

function formatKitchenFraction(value: number): string {
  if (value <= 0) return '0';
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, '1'],
  ];
  let best = fractions[0];
  let minDiff = Math.abs(rem - best[0]);
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (best[0] === 1) return String(whole + 1);
  if (!best[1]) return whole === 0 ? '⅛' : String(whole);
  return whole > 0 ? `${whole} ${best[1]}` : best[1];
}

export function formatScaledEggplantQuantity(
  ingredient: EggplantParmIngredient,
  servings: number,
  lang: EggplantParmesanLang,
): string {
  const ratio = servings / EGGPLANT_PARMESAN_META.baseServings;
  const scaled = ingredient.baseQty * ratio;

  if (ingredient.unit === 'g') {
    const rounded = scaled >= 10 ? Math.round(scaled) : Math.max(1, Math.round(scaled * 2) / 2);
    const baseText = lang === 'hi' ? `${rounded} ग्राम` : `${rounded} g`;
    if (servings === EGGPLANT_PARMESAN_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'ml') {
    const rounded = Math.max(5, Math.round(scaled));
    const baseText = lang === 'hi' ? `${rounded} मि.ली.` : `${rounded} ml`;
    if (servings === EGGPLANT_PARMESAN_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'tsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} छोटा चम्मच` : `${frac} tsp`;
  }

  if (ingredient.unit === 'tbsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} बड़ा चम्मच` : `${frac} tbsp`;
  }

  return formatKitchenFraction(scaled);
}

/**
 * Catalog entry registered in RECIPES so this article appears strictly inside:
 * - Lunch Recipes (/recipes/category/lunch)
 * - Vegetarian Lunch Recipes (/recipes/category/lunch/vegetarian-lunch-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 * Strictly NOT placed under Indian Lunch, Breakfast, or Dinner.
 */
export const EGGPLANT_PARMESAN_CATALOG_RECIPE: Recipe = {
  slug: EGGPLANT_PARMESAN_SLUG,
  customPath: EGGPLANT_PARMESAN_PATH,
  title: EGGPLANT_PARMESAN_META.title,
  summary: EGGPLANT_PARMESAN_META.shortSummary,
  intro: EGGPLANT_PARMESAN_ABOUT.body.en,
  image: EGGPLANT_PARMESAN_IMAGES.hero,
  imageAlt: EGGPLANT_PARMESAN_META.heroAlt.en,
  author: EGGPLANT_PARMESAN_META.authorName,
  publishedAt: EGGPLANT_PARMESAN_META.publishedDate,
  prepMinutes: EGGPLANT_PARMESAN_META.prepMinutes,
  cookMinutes: EGGPLANT_PARMESAN_META.cookMinutes,
  servings: EGGPLANT_PARMESAN_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'Italian',
  foodType: 'Lunch',
  keywords: [
    EGGPLANT_PARMESAN_META.primaryKeyword,
    ...EGGPLANT_PARMESAN_META.secondaryKeywords,
    'vegetarian lunch recipes',
    'lunch recipes',
  ],
  dietary: ['Vegetarian'],
  categories: ['lunch', 'vegetarian'],
  ingredients: EGGPLANT_PARMESAN_INGREDIENTS.map((ing) => ({
    amount: ing.baseQty,
    unit: ing.unit,
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: EGGPLANT_PARMESAN_STEPS.map((s) => s.instruction.en),
  cookingTips: EGGPLANT_PARMESAN_TIPS.tips.map((t) => t.en),
  substitutions: [
    'Use buttermilk or a flour-water slurry in place of eggs for an eggless baked Eggplant Parmesan.',
    'Roast oiled eggplant slices bare without breadcrumbs for a lighter gluten-free Parmigiana style.',
  ],
  storage: EGGPLANT_PARMESAN_STORAGE.items.map((i) => i.body.en).join(' '),
  servingSuggestions: EGGPLANT_PARMESAN_FINISHING.body.en,
  nutrition: {
    calories: calculateEggplantParmNutrition(EGGPLANT_PARMESAN_META.baseServings).perServing.calories,
    proteinG: calculateEggplantParmNutrition(EGGPLANT_PARMESAN_META.baseServings).perServing.protein,
    carbsG: calculateEggplantParmNutrition(EGGPLANT_PARMESAN_META.baseServings).perServing.carbohydrates,
    fatG: calculateEggplantParmNutrition(EGGPLANT_PARMESAN_META.baseServings).perServing.totalFat,
    fibreG: calculateEggplantParmNutrition(EGGPLANT_PARMESAN_META.baseServings).perServing.fibre,
  },
  faqs: EGGPLANT_PARMESAN_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
