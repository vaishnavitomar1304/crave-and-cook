import {
  THREE_ING_OREO_IMAGES,
  THREE_ING_OREO_META,
  THREE_ING_OREO_PATH,
} from './threeIngredientOreoCakeArticle';
import {
  EASY_3ING_CHOC_IMAGES,
  EASY_3ING_CHOC_META,
  EASY_3ING_CHOC_PATH,
} from './easyThreeIngredientChocolateCakeArticle';
import {
  GANACHE_CAKE_IMAGES,
  GANACHE_CAKE_META,
  GANACHE_CAKE_PATH,
} from './chocolateGanacheCakeArticle';
import {
  FUDGE_CAKE_IMAGES,
  FUDGE_CAKE_META,
  FUDGE_CAKE_PATH,
} from './chocolateFudgeCakeArticle';
import {
  EGGLESS_CAKE_IMAGES,
  EGGLESS_CAKE_META,
  EGGLESS_CAKE_PATH,
} from './egglessChocolateCakeArticle';
import {
  MOIST_VANILLA_IMAGES,
  MOIST_VANILLA_META,
  MOIST_VANILLA_PATH,
} from './moistVanillaCakeArticle';

export type ChocCookiesCakeLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const CHOC_COOKIES_BUTTER_CAKE_SLUG = 'chocolate-cookies-butter-cake';
export const CHOC_COOKIES_BUTTER_CAKE_PATH =
  '/recipes/category/cakes-baking/oreo-and-cookies-cakes/chocolate-cookies-butter-cake';

export const CHOC_COOKIES_BUTTER_CAKE_IMAGES = {
  hero: '/src/assets/images/choc_cookies_butter_cake_hero_1798890701959.jpg',
  step1Ingredients: '/src/assets/images/choc_cookies_cake_ingredients_1798890701609.jpg',
  stepSiftDry: '/src/assets/images/choc_cookies_step_sift_dry_1798916076593.jpg',
  step2Creaming: '/src/assets/images/choc_cookies_cake_creaming_1798890703212.jpg',
  stepBeatEggs: '/src/assets/images/choc_cookies_step_beat_eggs_1798916077698.jpg',
  stepChocBatter: '/src/assets/images/choc_cookies_step_choc_batter_1798916078458.jpg',
  step3Folding: '/src/assets/images/choc_cookies_cake_folding_1798890704566.jpg',
  step4Pan: '/src/assets/images/choc_cookies_cake_pan_1798890706406.jpg',
  stepBakedTest: '/src/assets/images/choc_cookies_step_baked_test_1798916078824.jpg',
  stepWireRack: '/src/assets/images/choc_cookies_step_wire_rack_1798916080647.jpg',
  step5CooledSlice: '/src/assets/images/choc_cookies_round_cooled_slice_1798898657104.jpg',
};

export const CHOC_COOKIES_BUTTER_CAKE_META = {
  slug: CHOC_COOKIES_BUTTER_CAKE_SLUG,
  path: CHOC_COOKIES_BUTTER_CAKE_PATH,
  title: 'Chocolate cookies butter cake: soft and bakery style',
  titleHi: 'चॉकलेट कुकीज़ बटर केक: मुलायम और बेकरी स्टाइल',
  seoTitle: 'Chocolate cookies butter cake: soft and bakery style | CRAVE & COOK',
  seoTitleHi: 'चॉकलेट कुकीज़ बटर केक: मुलायम और बेकरी स्टाइल रेसिपी | CRAVE & COOK',
  metaDescription:
    'Bake a soft, bakery-style chocolate cookies butter cake at home with lightly crisp edges, moist chocolate crumb, flour-tossed cookie chunks, and melted chocolate pockets. Oven and kadhai method included.',
  metaDescriptionHi:
    'हल्के क्रिस्पी किनारों, मुलायम चॉकलेट क्रम्ब और पिघली चॉकलेट के साथ घर पर बनाएं बेकरी-स्टाइल चॉकलेट कुकीज़ बटर केक। ओवन और कड़ाही दोनों तरीकों के साथ।',
  shortSummary:
    'Soft, bakery-style homemade chocolate cookies butter cake with a lightly crisp edge, moist chocolate crumb, chopped cookie crunch, and rich pockets of melted chocolate.',
  categoryName: 'Cake Recipes',
  categoryNameHi: 'केक रेसिपी',
  categorySlug: 'cakes-baking',
  subcategoryName: 'Oreo and Cookies Cakes',
  subcategoryNameHi: 'ओरियो और कुकीज़ केक',
  subcategorySlug: 'oreo-and-cookies-cakes',
  cuisine: 'Bakery / Tea-Time Cake',
  cuisineHi: 'बेकरी / टी-टाइम केक',
  course: 'Dessert / Tea-Time Cake',
  courseHi: 'डेज़र्ट / टी-टाइम केक',
  dietaryLabel: 'Contains Eggs & Dairy',
  dietaryLabelHi: 'अंडे और डेयरी युक्त (शाकाहारी-अंडा)',
  difficulty: 'Easy' as const,
  difficultyHi: 'आसान',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 15,
  cookMinutes: 38,
  coolingMinutes: 20,
  totalMinutes: 53,
  ovenTempC: 175,
  ovenTempF: 350,
  panSizeEn: '8-inch (20 cm) round pan (or 9×5-inch loaf pan)',
  panSizeHi: '8-इंच (20 सेमी) गोल केक टिन (या 9×5-इंच लोफ पैन)',
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  authorName: 'Vaishnavi Tomar',
  heroAlt: {
    en: 'Freshly baked homemade chocolate cookies butter cake with a slice cut out revealing a moist dark chocolate crumb, chopped chocolate cookies, and pockets of melted dark chocolate',
    hi: 'ताज़ा बेक किया हुआ चॉकलेट कुकीज़ बटर केक, जिसकी कटी स्लाइस में मुलायम चॉकलेट क्रम्ब, चॉकलेट कुकी के टुकड़े और पिघली चॉकलेट दिख रही है',
  },
  tags: [
    'Chocolate Cookies Butter Cake',
    'Oreo Butter Cake',
    'Tea-Time Cake',
    'Bakery Style Cake',
    'Cookies and Cream Cake',
    'Oven & Kadhai Cake',
  ],
  keywords: [
    'chocolate cookies butter cake',
    'chocolate cookies butter cake soft and bakery style',
    'oreo butter cake recipe',
    'homemade chocolate cookie cake',
    'tea-time chocolate butter cake',
    'kadhai chocolate cookies butter cake',
    'bakery style chocolate butter cake',
  ],
};

export interface ChocCookiesQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const CHOC_COOKIES_QUICK_JUMP: ChocCookiesQuickJumpItem[] = [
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

// EXACT SUPPLIED "About This Recipe" CONTENT — preserved verbatim in English
export const CHOC_COOKIES_ABOUT = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'One evening over tea, I was craving something right between a soft butter cake and crunchy chocolate cookies. After a couple of failed trials—one slightly dry, another with the cookies sinking to the bottom—I finally nailed this homemade chocolate cookies butter cake.',
      hi: 'एक शाम चाय के समय मेरा मन मुलायम बटर केक और कुरकुरी चॉकलेट कुकीज़ के बीच कुछ खास खाने का कर रहा था। दो असफल ट्रायल्स के बाद—एक थोड़ा सूखा रह गया था और दूसरे में कुकीज़ नीचे तले में बैठ गई थीं—आखिरकार मैंने यह होममेड चॉकलेट कुकीज़ बटर केक बिल्कुल परफेक्ट बना लिया।',
    },
    {
      en: 'With a lightly crisp edge, a moist chocolate crumb, and rich pockets of melted chocolate, this easy butter cake recipe has quickly become our favorite tea-time cake. No fancy skills needed—just simple pantry ingredients for a rich, bakery-style chocolate cookies butter cake right at home.',
      hi: 'हल्के क्रिस्पी किनारों, मुलायम नमी-भरे चॉकलेट क्रम्ब और पिघली चॉकलेट की स्वादिष्ट पॉकेट्स के साथ यह आसान बटर केक रेसिपी बहुत जल्दी हमारा पसंदीदा टी-टाइम केक बन गई है। इसके लिए किसी खास बेकिंग स्किल की ज़रूरत नहीं—बस रसोई की साधारण सामग्री से घर पर ही भरपूर, बेकरी-स्टाइल चॉकलेट कुकीज़ बटर केक तैयार हो जाता है।',
    },
  ],
};

export interface ChocCookiesIngredient {
  id: string;
  group: 'batter' | 'cookies';
  name: BilingualText;
  note?: BilingualText;
  baseQty: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'whole';
  cupHintEn?: string;
  cupHintHi?: string;
  gramsPerBase: number;
}

export const CHOC_COOKIES_INGREDIENT_GROUPS: Array<{
  key: 'batter' | 'cookies';
  label: BilingualText;
}> = [
  {
    key: 'batter',
    label: {
      en: 'For the Soft Chocolate Butter Cake Batter',
      hi: 'मुलायम चॉकलेट बटर केक बैटर के लिए',
    },
  },
  {
    key: 'cookies',
    label: {
      en: 'For the Cookie Crunch & Melted Chocolate Pockets',
      hi: 'कुकी क्रंच और पिघली चॉकलेट पॉकेट्स के लिए',
    },
  },
];

// Base yield: 10 slices (one 8-inch round pan or 9x5-inch loaf pan)
export const CHOC_COOKIES_INGREDIENTS: ChocCookiesIngredient[] = [
  {
    id: 'butter',
    group: 'batter',
    name: {en: 'Unsalted butter', hi: 'अनसॉल्टेड मक्खन (बटर)'},
    note: {
      en: 'soft, room temperature — not melted',
      hi: 'नरम, रूम टेम्परेचर पर — पिघला हुआ नहीं',
    },
    baseQty: 115,
    unit: 'g',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 115,
  },
  {
    id: 'sugar',
    group: 'batter',
    name: {en: 'Fine white granulated sugar', hi: 'बारीक सफेद दानेदार चीनी'},
    note: {
      en: 'caster or finely ground regular sugar creams smoothly',
      hi: 'कैस्टर या बारीक दाने वाली चीनी आसानी से क्रीम होती है',
    },
    baseQty: 150,
    unit: 'g',
    cupHintEn: '¾ cup',
    cupHintHi: '¾ कप',
    gramsPerBase: 150,
  },
  {
    id: 'eggs',
    group: 'batter',
    name: {en: 'Large eggs', hi: 'बड़े अंडे'},
    note: {
      en: 'at room temperature so the creamed butter stays smooth',
      hi: 'रूम टेम्परेचर पर ताकि क्रीम किया मक्खन फटे नहीं',
    },
    baseQty: 2,
    unit: 'whole',
    gramsPerBase: 100,
  },
  {
    id: 'vanilla',
    group: 'batter',
    name: {en: 'Pure vanilla extract', hi: 'प्योर वनीला एक्सट्रैक्ट'},
    baseQty: 1,
    unit: 'tsp',
    cupHintEn: '5 ml',
    cupHintHi: '5 मि.ली.',
    gramsPerBase: 5,
  },
  {
    id: 'flour',
    group: 'batter',
    name: {en: 'All-purpose flour (maida)', hi: 'मैदा (ऑल-पर्पस फ्लोर)'},
    note: {
      en: 'sifted for a light crumb',
      hi: 'हल्के क्रम्ब के लिए छना हुआ',
    },
    baseQty: 160,
    unit: 'g',
    cupHintEn: '1¼ cups + 1 tbsp',
    cupHintHi: '1¼ कप + 1 बड़ा चम्मच',
    gramsPerBase: 160,
  },
  {
    id: 'cocoa',
    group: 'batter',
    name: {en: 'Unsweetened cocoa powder', hi: 'अनस्वीटेंड कोको पाउडर'},
    note: {
      en: 'natural or Dutch-processed, sifted to remove lumps',
      hi: 'नेचुरल या डच-प्रोसेस्ड, गांठ हटाने के लिए छना हुआ',
    },
    baseQty: 30,
    unit: 'g',
    cupHintEn: '⅓ cup',
    cupHintHi: '⅓ कप',
    gramsPerBase: 30,
  },
  {
    id: 'baking-powder',
    group: 'batter',
    name: {en: 'Baking powder', hi: 'बेकिंग पाउडर'},
    note: {
      en: 'fresh and active for an even bakery rise',
      hi: 'ताज़ा और एक्टिव ताकि केक समान रूप से फूले',
    },
    baseQty: 1.5,
    unit: 'tsp',
    cupHintEn: '6 g',
    cupHintHi: '6 ग्राम',
    gramsPerBase: 6,
  },
  {
    id: 'salt',
    group: 'batter',
    name: {en: 'Fine salt', hi: 'बारीक नमक'},
    note: {
      en: 'balances sweetness and sharpens cocoa flavor',
      hi: 'मिठास संतुलित करता है और कोको का स्वाद निखारता है',
    },
    baseQty: 0.25,
    unit: 'tsp',
    cupHintEn: '1.5 g',
    cupHintHi: '1.5 ग्राम',
    gramsPerBase: 1.5,
  },
  {
    id: 'milk',
    group: 'batter',
    name: {en: 'Whole milk', hi: 'फुल क्रीम दूध'},
    note: {
      en: 'at room temperature',
      hi: 'रूम टेम्परेचर पर',
    },
    baseQty: 120,
    unit: 'ml',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 120,
  },
  {
    id: 'cookies',
    group: 'cookies',
    name: {
      en: 'Chocolate sandwich cookies (Oreo or Bourbon)',
      hi: 'चॉकलेट सैंडविच कुकीज़ (ओरियो या बॉर्बन)',
    },
    note: {
      en: 'about 10 cookies, roughly chopped into bite-sized chunks (keep a few pieces for the top)',
      hi: 'लगभग 10 कुकीज़, मोटे टुकड़ों में कटी हुई (कुछ टुकड़े ऊपर सजाने के लिए अलग रखें)',
    },
    baseQty: 110,
    unit: 'g',
    cupHintEn: '1 cup chopped',
    cupHintHi: '1 कप कटी हुई',
    gramsPerBase: 110,
  },
  {
    id: 'tossing-flour',
    group: 'cookies',
    name: {
      en: 'All-purpose flour (for tossing cookies)',
      hi: 'मैदा (कुकीज़ पर हल्की कोटिंग के लिए)',
    },
    note: {
      en: 'coats the chopped cookies so they stay suspended instead of sinking',
      hi: 'कटी कुकीज़ पर कोटिंग के लिए ताकि वे तले में न बैठें',
    },
    baseQty: 1,
    unit: 'tbsp',
    cupHintEn: '8 g',
    cupHintHi: '8 ग्राम',
    gramsPerBase: 8,
  },
  {
    id: 'choc-chunks',
    group: 'cookies',
    name: {
      en: 'Dark or semi-sweet chocolate chips / chunks',
      hi: 'डार्क या सेमी-स्वीट चॉकलेट चिप्स / चंक्स',
    },
    note: {
      en: 'creates rich pockets of melted chocolate inside the moist crumb',
      hi: 'मुलायम क्रम्ब के भीतर पिघली चॉकलेट की स्वादिष्ट पॉकेट्स बनाती हैं',
    },
    baseQty: 75,
    unit: 'g',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
    gramsPerBase: 75,
  },
];

export interface ChocCookiesEquipmentItem {
  name: BilingualText;
  detail: BilingualText;
  iconKey: 'pan' | 'bowl' | 'mixer' | 'sieve' | 'spatula' | 'scale' | 'rack';
}

export const CHOC_COOKIES_EQUIPMENT: ChocCookiesEquipmentItem[] = [
  {
    name: {en: '8-inch round cake pan (or 9×5-inch loaf pan)', hi: '8-इंच गोल केक टिन (या 9×5-इंच लोफ पैन)'},
    detail: {en: 'Lined with parchment paper for easy release', hi: 'आसानी से डिमोल्ड करने के लिए पार्चमेंट पेपर लगा'},
    iconKey: 'pan',
  },
  {
    name: {en: 'Mixing bowls & fine-mesh sieve', hi: 'मिक्सिंग बाउल और बारीक छलनी'},
    detail: {en: 'For sifting flour and cocoa smoothly', hi: 'मैदा और कोको को बिना गांठ छानने के लिए'},
    iconKey: 'sieve',
  },
  {
    name: {en: 'Electric hand mixer or sturdy wire whisk', hi: 'इलेक्ट्रिक हैंड मिक्सर या मजबूत वायर व्हिस्क'},
    detail: {en: 'For creaming soft butter and sugar pale', hi: 'नरम मक्खन और चीनी को फेंटकर हल्का करने के लिए'},
    iconKey: 'mixer',
  },
  {
    name: {en: 'Silicone spatula', hi: 'सिलिकॉन स्पैचुला'},
    detail: {en: 'For gently folding dry mix and cookies without overmixing', hi: 'ड्राई मिक्स और कुकीज़ को हल्के हाथ से फोल्ड करने के लिए'},
    iconKey: 'spatula',
  },
  {
    name: {en: 'Digital kitchen scale & measuring spoons', hi: 'डिजिटल किचन स्केल और मापने के चम्मच'},
    detail: {en: 'Ensures accurate flour-to-butter ratio every bake', hi: 'हर बार सटीक मैदा और मक्खन के अनुपात के लिए'},
    iconKey: 'scale',
  },
  {
    name: {en: 'Wire cooling rack', hi: 'वायर कूलिंग रैक'},
    detail: {en: 'Keeps the bottom lightly crisp while cooling', hi: 'ठंडा होते समय बेस को हल्का क्रिस्प रखने के लिए'},
    iconKey: 'rack',
  },
];

export interface ChocCookiesStep {
  stepNumber: number;
  stage: BilingualText;
  title: BilingualText;
  timingBadge: BilingualText;
  instruction: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
}

export const CHOC_COOKIES_STEPS: ChocCookiesStep[] = [
  {
    stepNumber: 1,
    stage: {en: 'Prep & Preheat', hi: 'तैयारी और प्रीहीट'},
    title: {
      en: 'Preheat the Oven and Prepare the Pan & Cookies',
      hi: 'ओवन प्रीहीट करें और टिन व कुकीज़ तैयार करें',
    },
    timingBadge: {en: '3 mins · 175°C (350°F)', hi: '3 मिनट · 175°C (350°F)'},
    instruction: {
      en: 'Preheat your oven to 175°C (350°F) and line an 8-inch round pan with parchment paper, or preheat a covered kadhai with a stand on medium heat for 10 minutes. Bring butter, eggs, and milk to room temperature. Chop 110 g chocolate cookies, save a handful for topping, and toss the rest with 1 tbsp flour.',
      hi: 'ओवन को 175°C (350°F) पर प्रीहीट करें और 8-इंच गोल टिन में पार्चमेंट पेपर लगाएं, या ढकी कड़ाही में स्टैंड रखकर मध्यम आंच पर 10 मिनट प्रीहीट करें। मक्खन, अंडे और दूध रूम टेम्परेचर पर लाएं। 110 ग्राम चॉकलेट कुकीज़ मोटे काटें, ऊपर के लिए थोड़ी अलग रखें और बाकी में 1 बड़ा चम्मच मैदा मिला दें।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.step1Ingredients,
    imageAlt: {
      en: 'Measured room-temperature chocolate cookies butter cake ingredients including soft butter cubes, white sugar, eggs, flour, cocoa powder, milk, flour-dusted chopped chocolate cookies, and dark chocolate chunks',
      hi: 'चॉकलेट कुकीज़ बटर केक की रूम-टेम्परेचर सामग्री: नरम मक्खन, चीनी, अंडे, मैदा, कोको पाउडर, दूध, मैदे में कोट की गई कटी चॉकलेट कुकीज़ और डार्क चॉकलेट चंक्स',
    },
    imageCaption: {
      en: 'Tossing chopped cookies in 1 tbsp flour stops them from sinking to the bottom during baking.',
      hi: 'कटी कुकीज़ में 1 बड़ा चम्मच मैदा मिलाने से वे बेक होते समय तले में नहीं बैठतीं।',
    },
  },
  {
    stepNumber: 2,
    stage: {en: 'Dry Ingredients', hi: 'सूखी सामग्री'},
    title: {
      en: 'Sift the Dry Ingredients Together',
      hi: 'सूखी सामग्री को एक साथ छानें',
    },
    timingBadge: {en: '2 mins', hi: '2 मिनट'},
    instruction: {
      en: 'Place a fine-mesh sieve over a medium mixing bowl. Sift 160 g all-purpose flour, 30 g unsweetened cocoa powder, 1½ tsp baking powder, and ¼ tsp fine salt together to remove lumps and aerate the dry mix.',
      hi: 'एक मध्यम बाउल के ऊपर बारीक छलनी रखें। 160 ग्राम मैदा, 30 ग्राम अनस्वीटेंड कोको पाउडर, 1½ छोटा चम्मच बेकिंग पाउडर और ¼ छोटा चम्मच नमक को एक साथ छान लें ताकि कोई गांठ न रहे।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.stepSiftDry,
    imageAlt: {
      en: 'Fine-mesh stainless steel sieve resting over a speckled ceramic mixing bowl filled with sifted all-purpose flour, unsweetened cocoa powder, baking powder, and salt on a wooden baking counter',
      hi: 'लकड़ी के काउंटर पर सिरेमिक बाउल के ऊपर बारीक छलनी में छनता मैदा, अनस्वीटेंड कोको पाउडर, बेकिंग पाउडर और नमक',
    },
    imageCaption: {
      en: 'Sifting removes cocoa lumps and gives the chocolate butter cake a light, even crumb.',
      hi: 'छानने से कोको की गांठें खत्म होती हैं और केक का क्रम्ब हल्का व एकसार बनता है।',
    },
  },
  {
    stepNumber: 3,
    stage: {en: 'Creaming', hi: 'क्रीमिंग'},
    title: {
      en: 'Cream the Soft Butter and Sugar',
      hi: 'नरम मक्खन और चीनी को क्रीम करें',
    },
    timingBadge: {en: '3 mins', hi: '3 मिनट'},
    instruction: {
      en: 'In a large bowl, beat 115 g soft room-temperature unsalted butter (not melted) and 150 g fine white sugar on medium speed for 2 to 3 minutes. Scrape the bowl sides once until the mixture looks pale and airy.',
      hi: 'बड़े बाउल में 115 ग्राम नरम रूम-टेम्परेचर अनसॉल्टेड मक्खन (पिघला नहीं) और 150 ग्राम बारीक सफेद चीनी को मध्यम गति पर 2 से 3 मिनट फेंटें। बीच में किनारे स्क्रैप करें जब तक मिश्रण हल्का और क्रीमी न हो जाए।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.step2Creaming,
    imageAlt: {
      en: 'Pale airy creamed butter and sugar in a speckled ceramic mixing bowl with electric hand mixer beaters resting on the rim beside eggs and vanilla extract',
      hi: 'सिरेमिक बाउल में हल्का फेंटकर तैयार किया गया मक्खन और चीनी का क्रीमी मिश्रण, पास में अंडे और वनीला एक्सट्रैक्ट',
    },
    imageCaption: {
      en: 'Creaming soft butter with sugar traps fine air bubbles for a tender bakery-style rise.',
      hi: 'नरम मक्खन और चीनी को क्रीम करने से केक में हल्कापन और बेकरी जैसा फुलाव आता है।',
    },
  },
  {
    stepNumber: 4,
    stage: {en: 'Wet Ingredients', hi: 'गीली सामग्री'},
    title: {
      en: 'Beat in the Eggs and Vanilla Extract',
      hi: 'अंडे और वनीला एक्सट्रैक्ट मिलाएं',
    },
    timingBadge: {en: '2 mins', hi: '2 मिनट'},
    instruction: {
      en: 'Add 2 room-temperature large eggs one at a time, beating for 20 to 30 seconds after each egg until smooth and blended. Mix in 1 tsp pure vanilla extract and scrape down the sides.',
      hi: '2 रूम-टेम्परेचर बड़े अंडे एक-एक करके डालें और हर अंडे के बाद 20 से 30 सेकंड स्मूद होने तक फेंटें। अब 1 छोटा चम्मच प्योर वनीला एक्सट्रैक्ट मिलाएं और बाउल के किनारे साफ कर लें।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.stepBeatEggs,
    imageAlt: {
      en: 'Smooth glossy pale-yellow creamed butter, sugar, eggs, and vanilla batter in a speckled ceramic mixing bowl with stainless beaters resting across the rim beside a small amber bottle of vanilla extract',
      hi: 'सिरेमिक बाउल में अंडे और वनीला एक्सट्रैक्ट के साथ स्मूद फेंटा हुआ हल्का पीला बटर-शुगर मिश्रण, पास में वनीला की शीशी',
    },
    imageCaption: {
      en: 'Adding room-temperature eggs one at a time keeps the butter emulsion smooth without curdling.',
      hi: 'रूम-टेम्परेचर अंडे एक-एक करके फेंटने से मिश्रण फटता नहीं और बिल्कुल स्मूद रहता है।',
    },
  },
  {
    stepNumber: 5,
    stage: {en: 'Cake Batter', hi: 'केक बैटर'},
    title: {
      en: 'Combine the Dry Ingredients and Milk',
      hi: 'छनी सूखी सामग्री और दूध मिलाएं',
    },
    timingBadge: {en: '2 mins', hi: '2 मिनट'},
    instruction: {
      en: 'Switch to a silicone spatula and fold in half the sifted flour-cocoa mixture, followed by 120 ml room-temperature whole milk, then the remaining dry mix. Stop folding the moment the dry streaks disappear so the cake stays soft.',
      hi: 'अब सिलिकॉन स्पैचुला से आधी छनी सूखी सामग्री हल्के हाथ से फोल्ड करें, फिर 120 मि.ली. रूम-टेम्परेचर दूध और उसके बाद बाकी सूखी सामग्री मिलाएं। सूखे धब्बे गायब होते ही मिलाना बंद कर दें ताकि केक मुलायम रहे।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.stepChocBatter,
    imageAlt: {
      en: 'Thick smooth velvety dark chocolate cake batter inside a speckled stoneware mixing bowl with a beige silicone spatula resting inside beside a small glass milk pitcher',
      hi: 'सिरेमिक बाउल में तैयार गाढ़ा और मखमली डार्क चॉकलेट केक बैटर, अंदर सिलिकॉन स्पैचुला और पास में दूध का जग',
    },
    imageCaption: {
      en: 'Gentle folding prevents excess gluten development and keeps the chocolate crumb moist.',
      hi: 'हल्के हाथ से फोल्ड करने से केक सख्त नहीं होता और चॉकलेट क्रम्ब नरम बना रहता है।',
    },
  },
  {
    stepNumber: 6,
    stage: {en: 'Cookie Mix-Ins', hi: 'कुकी मिक्स-इन्स'},
    title: {
      en: 'Fold in the Chopped Cookies and Chocolate Chunks',
      hi: 'कटी कुकीज़ और चॉकलेट चंक्स फोल्ड करें',
    },
    timingBadge: {en: '1 min', hi: '1 मिनट'},
    instruction: {
      en: 'Add the flour-tossed chopped chocolate cookies and 75 g dark chocolate chunks to the thick batter. Fold gently with 4 to 5 light strokes so the pieces distribute evenly without overmixing.',
      hi: 'गाढ़े बैटर में मैदे में कोट की हुई कटी चॉकलेट कुकीज़ और 75 ग्राम डार्क चॉकलेट चंक्स डालें। सिर्फ 4 से 5 हल्के फोल्ड में मिलाएं ताकि टुकड़े पूरे बैटर में बराबर फैल जाएं।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.step3Folding,
    imageAlt: {
      en: 'Rich dark chocolate butter cake batter in a ceramic mixing bowl gently folded with chopped chocolate sandwich cookies and dark chocolate chunks using a silicone spatula',
      hi: 'सिरेमिक बाउल में गाढ़ा चॉकलेट बटर केक बैटर जिसमें स्पैचुला से कटी चॉकलेट कुकीज़ और डार्क चॉकलेट चंक्स फोल्ड किए जा रहे हैं',
    },
    imageCaption: {
      en: 'A thick velvety batter suspends the chunky cookies and melted chocolate pockets evenly.',
      hi: 'गाढ़ा मखमली बैटर कुकी के टुकड़ों को पूरे केक में बराबर फैलाकर रखता है।',
    },
  },
  {
    stepNumber: 7,
    stage: {en: 'Panning', hi: 'टिन में भरना'},
    title: {
      en: 'Fill the Cake Pan and Top with Reserved Cookies',
      hi: 'टिन में बैटर भरें और ऊपर बची कुकीज़ सजाएं',
    },
    timingBadge: {en: '2 mins', hi: '2 मिनट'},
    instruction: {
      en: 'Spread the thick chocolate batter evenly into the parchment-lined 8-inch pan and tap once on the counter to release air pockets. Scatter the reserved chopped chocolate cookies evenly over the top for a crisp crust.',
      hi: 'गाढ़े बैटर को पार्चमेंट लगे 8-इंच गोल टिन में बराबर फैलाएं और हवा के बुलबुले निकालने के लिए टिन को एक बार हल्के से टैप करें। ऊपर अलग रखी कटी चॉकलेट कुकीज़ फैला दें।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.step4Pan,
    imageAlt: {
      en: 'Parchment-lined 8-inch round cake pan filled with chocolate cookies butter cake batter topped with chopped chocolate sandwich cookies and chocolate chips ready for the oven',
      hi: 'पार्चमेंट लगे 8-इंच गोल केक टिन में भरा चॉकलेट कुकीज़ बटर केक बैटर, जिसके ऊपर कटी चॉकलेट कुकीज़ और चॉकलेट चिप्स सजे हैं',
    },
    imageCaption: {
      en: 'Topping the batter with reserved cookie chunks bakes into a lightly crisp bakery crust.',
      hi: 'ऊपर थोड़े कुकी के टुकड़े छिड़कने से बेकरी-स्टाइल हल्की क्रिस्पी ऊपरी परत बनती है।',
    },
  },
  {
    stepNumber: 8,
    stage: {en: 'Baking', hi: 'बेकिंग'},
    title: {
      en: 'Bake Until a Toothpick Shows Moist Crumbs',
      hi: '175°C (350°F) पर बेक करें और टूथपिक से जांचें',
    },
    timingBadge: {en: '35–40 mins · 175°C (350°F)', hi: '35–40 मिनट · 175°C (350°F)'},
    instruction: {
      en: 'Bake on the middle rack at 175°C (350°F) for 35 to 40 minutes, keeping the oven door closed for the first 30 minutes. Remove when a centre toothpick emerges with a few moist crumbs. (Loaf pan: 42–46 mins; preheated kadhai on low: 45–50 mins.)',
      hi: 'बीच की रैक पर 175°C (350°F) पर 35 से 40 मिनट बेक करें और पहले 30 मिनट ओवन का दरवाज़ा न खोलें। बीच में टूथपिक डालने पर थोड़े नम क्रम्ब्स लगकर आएं, तो केक निकाल लें। (लोफ पैन: 42–46 मिनट; धीमी आंच कड़ाही: 45–50 मिनट।)',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.stepBakedTest,
    imageAlt: {
      en: 'Freshly baked round 8-inch dark chocolate cookies butter cake inside its parchment-lined dark round cake pan on a linen cloth with a wooden toothpick showing a few moist chocolate crumbs across the rim',
      hi: 'पार्चमेंट लगे 8-इंच गोल टिन में ताज़ा बेक हुआ चॉकलेट कुकीज़ बटर केक, किनारे पर हल्के नम क्रम्ब्स वाली टूथपिक के साथ',
    },
    imageCaption: {
      en: 'Taking the cake out with a few moist crumbs on the toothpick prevents a dry butter crumb.',
      hi: 'टूथपिक पर थोड़े नम क्रम्ब्स आते ही केक निकाल लेने से क्रम्ब सूखता नहीं है।',
    },
  },
  {
    stepNumber: 9,
    stage: {en: 'Cooling', hi: 'ठंडा करना'},
    title: {
      en: 'Cool in the Pan, Then Transfer to a Wire Rack',
      hi: 'टिन में 10 मिनट ठंडा करें, फिर वायर रैक पर रखें',
    },
    timingBadge: {en: '20 mins cooling', hi: '20 मिनट ठंडा करना'},
    instruction: {
      en: 'Let the baked cake rest in the pan for 10 minutes so the tender crumb sets cleanly. Lift it out using the parchment paper and cool on a wire rack for at least 10 more minutes.',
      hi: 'बेक हुए केक को 10 मिनट टिन में ही रहने दें ताकि मुलायम क्रम्ब सेट हो जाए। अब पार्चमेंट पेपर की मदद से केक बाहर निकालें और वायर रैक पर कम से कम 10 मिनट और ठंडा करें।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.stepWireRack,
    imageAlt: {
      en: 'Whole round freshly baked 8-inch chocolate cookies butter cake removed from its tin and cooling on a black metal wire rack beside a linen towel',
      hi: 'टिन से निकालकर काले वायर कूलिंग रैक पर ठंडा होता पूरा गोल 8-इंच चॉकलेट कुकीज़ बटर केक',
    },
    imageCaption: {
      en: 'Cooling on a wire rack lets steam escape underneath so the outer edges stay lightly crisp.',
      hi: 'वायर रैक पर ठंडा करने से भाप नीचे जमा नहीं होती और किनारे हल्के क्रिस्प रहते हैं।',
    },
  },
  {
    stepNumber: 10,
    stage: {en: 'Serving', hi: 'परोसना'},
    title: {
      en: 'Slice and Serve Warm or at Room Temperature',
      hi: 'स्लाइस काटें और गुनगुना या ठंडा परोसें',
    },
    timingBadge: {en: 'Serve warm or cool', hi: 'गुनगुना या ठंडा परोसें'},
    instruction: {
      en: 'Cut neat slices with a serrated knife while still slightly warm for gooey melted chocolate pockets with tea. For an optional glaze or airtight room-temperature storage, let the cake cool completely before glazing or packing.',
      hi: 'चाय के साथ पिघली चॉकलेट पॉकेट्स का स्वाद लेने के लिए हल्के गुनगुने केक को दाँतेदार चाकू से स्लाइस करें। वैकल्पिक ग्लेज़ लगाने या रूम टेम्परेचर पर एयरटाइट स्टोर करने के लिए इसे पूरी तरह ठंडा होने दें।',
    },
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.step5CooledSlice,
    imageAlt: {
      en: 'Freshly baked round homemade chocolate cookies butter cake cooling on a black wire rack with a clean triangular slice plated beside a ceramic teacup showing moist chocolate crumb and cookie chunks',
      hi: 'वायर कूलिंग रैक पर ठंडा होता गोल होममेड चॉकलेट कुकीज़ बटर केक और पास की प्लेट में कटी स्लाइस व चाय का कप',
    },
    imageCaption: {
      en: 'Lightly crisp outer edge, moist chocolate crumb, and tender cookie pockets—ideal with afternoon tea.',
      hi: 'हल्का क्रिस्पी बाहरी किनारा, मुलायम चॉकलेट क्रम्ब और कुकी पॉकेट्स—शाम की चाय के लिए लाजवाब।',
    },
  },
];

// EXACT HEADING: "Frosting & Decoration"
export const CHOC_COOKIES_FROSTING = {
  heading: {
    en: 'Frosting & Decoration',
    hi: 'फ्रॉस्टिंग और सजावट',
  },
  intro: {
    en: 'This chocolate cookies butter cake is developed as a rich tea-time cake that shines completely plain—its lightly crisp baked edge, cookie-studded top, and melted chocolate pockets need nothing extra. If you want to dress it up for birthdays, guests, or weekend coffee, cool the cake completely to room temperature first so any glaze sets cleanly without sliding off.',
    hi: 'यह चॉकलेट कुकीज़ बटर केक एक भरपूर टी-टाइम केक के रूप में बनाया गया है जो बिना किसी फ्रॉस्टिंग के भी बेहद स्वादिष्ट लगता है—इसके हल्के क्रिस्पी किनारे, कुकीज़ से सजी ऊपरी परत और पिघली चॉकलेट की पॉकेट्स अपने आप में पूरी हैं। यदि आप इसे जन्मदिन या मेहमानों के लिए सजाना चाहते हैं, तो कोई भी ग्लेज़ या फ्रॉस्टिंग लगाने से पहले केक को पूरी तरह रूम टेम्परेचर पर ठंडा कर लें।',
  },
  options: [
    {
      title: {en: 'Optional 2-Ingredient Chocolate Ganache Glaze', hi: 'वैकल्पिक 2-सामग्री चॉकलेट गनाश ग्लेज़'},
      body: {
        en: 'Pour 80 ml hot fresh cream over 100 g finely chopped dark chocolate, rest 2 minutes, and stir smooth. Once lukewarm and pourable, spoon gently over the fully cooled cake and finish with crushed chocolate cookie crumbs.',
        hi: '100 ग्राम बारीक कटी डार्क चॉकलेट पर 80 मि.ली. गर्म फ्रेश क्रीम डालें, 2 मिनट ढकें और स्मूद मिलाएं। हल्का गुनगुना होने पर पूरी तरह ठंडे केक पर फैलाएं और ऊपर कुचली चॉकलेट कुकीज़ छिड़क दें।',
      },
    },
    {
      title: {en: 'Simple Cocoa & Icing Sugar Dusting', hi: 'हल्का कोको और आइसिंग शुगर डस्टिंग'},
      body: {
        en: 'For a minimalist café look with minimal added sweetness, sift 1 teaspoon of icing sugar mixed with a pinch of cocoa powder over the cooled cake just before slicing.',
        hi: 'बिना ज़्यादा मीठा बढ़ाए कैफे जैसा लुक पाने के लिए स्लाइस करने से ठीक पहले ठंडे केक पर 1 छोटा चम्मच आइसिंग शुगर और चुटकी भर कोको पाउडर छानकर छिड़कें।',
      },
    },
    {
      title: {en: 'Cookies & Cream Whipped Topping', hi: 'कुकीज़ एंड क्रीम व्हिप्ड टॉपिंग'},
      body: {
        en: 'Serving as a dinner dessert? Top individual warm or cooled slices with a small dollop of softly whipped cream (or a scoop of vanilla ice cream) and half a chocolate sandwich cookie.',
        hi: 'डिनर डेज़र्ट की तरह परोसना हो तो हर स्लाइस पर थोड़ा हल्का व्हिप्ड क्रीम (या वनीला आइसक्रीम का स्कूप) और आधी चॉकलेट सैंडविच कुकी रखें।',
      },
    },
  ],
};

// EXACT HEADING: "My Baking Tips" — ALL 6 SUPPLIED TIPS PRESERVED VERBATIM
export const CHOC_COOKIES_TIPS_SECTION = {
  heading: {
    en: 'My Baking Tips',
    hi: 'मेरे बेकिंग टिप्स',
  },
  intro: {
    en: 'These six practical habits came straight from testing this butter cake until the texture, cookie distribution, and crumb were dependable every single time:',
    hi: 'इस बटर केक को बार-बार टेस्ट करके परफेक्ट क्रम्ब और कुकी डिस्ट्रीब्यूशन पाने के बाद ये छह ज़रूरी बेकिंग टिप्स सामने आए:',
  },
  tips: [
    {
      en: "Toss chopped chocolate cookies in a little flour so they don't sink to the bottom.",
      hi: 'कटी हुई चॉकलेट कुकीज़ को थोड़े से मैदे में टॉस करें ताकि वे बेक होते समय तले में न बैठें।',
    },
    {
      en: 'Use soft, room-temperature unsalted butter (not melted) for a light crumb.',
      hi: 'हल्के और मुलायम क्रम्ब के लिए नरम, रूम टेम्परेचर पर रखा अनसॉल्टेड मक्खन (पिघला हुआ नहीं) इस्तेमाल करें।',
    },
    {
      en: 'Stop mixing as soon as the flour and cocoa blend in to avoid a dense, dry cake.',
      hi: 'मैदा और कोको पाउडर बैटर में मिलते ही मिक्स करना बंद कर दें, वरना केक भारी और सूखा बन सकता है।',
    },
    {
      en: 'No oven? Preheat a kadhai or cooker for 10 minutes on medium, then bake on low without the whistle.',
      hi: 'ओवन नहीं है? कड़ाही या कुकर को मध्यम आंच पर 10 मिनट प्रीहीट करें, फिर बिना सीटी लगाए धीमी आंच पर बेक करें।',
    },
    {
      en: 'Keep the oven door closed at 170°C–180°C and take it out with a few moist crumbs on the toothpick.',
      hi: '170°C–180°C पर बेक करते समय ओवन का दरवाज़ा बंद रखें और टूथपिक पर थोड़े नम क्रम्ब्स आने पर ही केक बाहर निकाल लें।',
    },
    {
      en: 'Store in an airtight container at room temperature, not the fridge, so it stays soft.',
      hi: 'केक को मुलायम बनाए रखने के लिए फ्रिज में नहीं, बल्कि रूम टेम्परेचर पर एयरटाइट कंटेनर में स्टोर करें।',
    },
  ],
};

export const CHOC_COOKIES_STORAGE = {
  heading: {
    en: 'Storage, Freezing & Reheating',
    hi: 'स्टोरेज, फ्रीज़िंग और दोबारा गर्म करना',
  },
  items: [
    {
      title: {en: 'Room Temperature (Best Texture)', hi: 'रूम टेम्परेचर पर (सबसे बढ़िया टेक्सचर)'},
      body: {
        en: 'Once completely cooled, store the unfrosted cake in an airtight container at cool room temperature rather than the refrigerator. Because butter firms up in cold air, room-temperature storage keeps the crumb noticeably soft and tender for up to 3 days (if you add a fresh-cream ganache glaze, refrigerate after day 1 and bring slices back to room temperature before eating).',
        hi: 'पूरी तरह ठंडा होने के बाद बिना फ्रॉस्टिंग वाले केक को फ्रिज के बजाय ठंडे रूम टेम्परेचर पर एयरटाइट डिब्बे में रखें। फ्रिज में मक्खन सख्त हो जाता है, जबकि रूम टेम्परेचर पर यह 3 दिन तक मुलायम बना रहता है (यदि आपने फ्रेश क्रीम गनाश लगाया है, तो 1 दिन बाद फ्रिज में रखें और खाने से पहले रूम टेम्परेचर पर लाएं)।',
      },
    },
    {
      title: {en: 'Freezing Individual Slices', hi: 'स्लाइस को फ्रीज़ करना'},
      body: {
        en: 'Wrap cooled individual slices tightly in cling film (or parchment) and seal inside a freezer-safe zip bag for up to 2 months. Freezing single slices lets you pull out just one tea-time portion whenever a craving hits.',
        hi: 'ठंडी हो चुकी स्लाइस को अलग-अलग क्लिंग फिल्म (या पार्चमेंट) में कसकर लपेटें और फ्रीज़र-सेफ ज़िप बैग में 2 महीने तक स्टोर करें। इससे ज़रूरत पड़ने पर सिर्फ एक स्लाइस निकालना आसान रहता है।',
      },
    },
    {
      title: {en: 'Reheating for Bakery-Fresh Warmth', hi: 'बेकरी जैसी गर्माहट के लिए रीहीट करें'},
      body: {
        en: 'Thaw frozen slices on the counter for 25–30 minutes, then warm a slice in the microwave for 10–12 seconds (or in a 150°C / 300°F oven for 4–5 minutes). The butter softens back up and the chocolate chunks turn gently melty again.',
        hi: 'फ्रीज़ की हुई स्लाइस को काउंटर पर 25–30 मिनट डीफ्रॉस्ट करें, फिर माइक्रोवेव में 10–12 सेकंड (या 150°C / 300°F ओवन में 4–5 मिनट) गर्म करें। मक्खन फिर से मुलायम हो जाएगा और चॉकलेट चंक्स हल्के पिघल जाएंगे।',
      },
    },
  ],
};

export interface ChocCookiesFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

// EXACTLY 12 SUPPLIED FAQ QUESTIONS — preserved verbatim in English
export const CHOC_COOKIES_FAQS: ChocCookiesFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Which chocolate cookies work best in a butter cake—Oreo, Bourbon, or chocolate chip cookies?',
      hi: 'बटर केक में कौन सी चॉकलेट कुकीज़ सबसे अच्छी लगती हैं—ओरियो, बॉर्बन या चॉकलेट चिप कुकीज़?',
    },
    answer: {
      en: 'All three work nicely, each giving a slightly different character. Dark cocoa sandwich cookies like Oreo give the deepest contrast, crisp dark edges, and creamy pockets; Bourbon biscuits deliver a nostalgic Indian bakery chocolate-cream flavor that pairs wonderfully with chai; and crisp chocolate chip cookies bake into softer, buttery cookie chunks. Avoid overly soft, cakey cookies because they disappear into the batter instead of holding distinct bite-sized pockets.',
      hi: 'तीनों बढ़िया काम करती हैं और हर एक अलग स्वाद देती है। ओरियो जैसी डार्क कोको सैंडविच कुकीज़ सबसे गहरा रंग और क्रीमी कॉन्ट्रास्ट देती हैं; बॉर्बन बिस्किट देसी बेकरी जैसा चॉकलेट-क्रीम स्वाद देते हैं जो चाय के साथ खूब जमता है; और कुरकुरी चॉकलेट चिप कुकीज़ मुलायम बटरी चंक्स बनाती हैं। बहुत ज़्यादा नरम कुकीज़ से बचें क्योंकि वे बैटर में घुल जाती हैं।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Do I need to remove the cream filling from sandwich cookies before adding them to the cake batter?',
      hi: 'क्या केक बैटर में डालने से पहले सैंडविच कुकीज़ की क्रीम निकालनी ज़रूरी है?',
    },
    answer: {
      en: 'No—leave the cream filling right inside the cookies! When roughly chopped and tossed in a tablespoon of flour, the cream melts gently into tiny sweet ribbons inside the chocolate crumb during baking. Only scrape out extra-thick double-stuffed filling if you prefer a noticeably less sweet cake.',
      hi: 'नहीं—क्रीम फिलिंग को कुकीज़ के अंदर ही रहने दें! मोटे टुकड़ों में काटकर थोड़े मैदे में टॉस करने पर यह क्रीम बेक होते समय चॉकलेट क्रम्ब के भीतर हल्की मीठी और मुलायम पॉकेट्स बना देती है। यदि आप बहुत कम मीठा पसंद करते हैं, तभी डबल-स्टफ्ड क्रीम हटाएं।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'What is the difference between a chocolate cookies butter cake and a regular chocolate butter cake?',
      hi: 'चॉकलेट कुकीज़ बटर केक और साधारण चॉकलेट बटर केक में क्या अंतर है?',
    },
    answer: {
      en: 'A regular chocolate butter cake has one uniform cocoa-butter crumb from top to bottom. A chocolate cookies butter cake builds on that same tender, creamed-butter base but folds in flour-dusted chopped chocolate cookies and chocolate chunks—giving you contrasting textures in every bite: a lightly crisp baked crust, a soft cocoa crumb, subtle cookie crunch on top, and melted chocolate pockets inside.',
      hi: 'साधारण चॉकलेट बटर केक का टेक्सचर ऊपर से नीचे तक एक जैसा मुलायम होता है। वहीं चॉकलेट कुकीज़ बटर केक उसी मुलायम बटर बेस में मैदे से कोट की हुई चॉकलेट कुकीज़ और चॉकलेट चंक्स जोड़ता है—जिससे हर बाइट में हल्की क्रिस्पी ऊपरी परत, नरम कोको क्रम्ब, कुकी का स्वाद और पिघली चॉकलेट मिलती है।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Can I use whole wheat flour (atta) instead of maida in a chocolate cookies butter cake recipe?',
      hi: 'क्या मैं इस चॉकलेट कुकीज़ बटर केक में मैदे की जगह गेहूँ का आटा इस्तेमाल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. For the best bakery-soft texture, replace half the maida (80 g whole wheat flour + 80 g maida) first. If you want 100% fine chakki atta, sift it twice and add an extra 1½ to 2 tablespoons (20–30 ml) of room-temperature milk because whole wheat absorbs more moisture. The crumb will be slightly heartier and nuttier, yet still soft and moist.',
      hi: 'हाँ। बेकरी जैसी नरमी बनाए रखने के लिए पहले आधा मैदा और आधा आटा (80 ग्राम गेहूँ का आटा + 80 ग्राम मैदा) आज़माएं। यदि 100% बारीक चक्की आटा इस्तेमाल करना हो, तो उसे दो बार छानें और 1½ से 2 बड़े चम्मच (20–30 मि.ली.) अतिरिक्त रूम टेम्परेचर दूध मिलाएं क्योंकि आटा ज़्यादा नमी सोखता है।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'How do you make an eggless chocolate cookies butter cake that stays soft and fluffy?',
      hi: 'अंडे के बिना मुलायम और फूला हुआ चॉकलेट कुकीज़ बटर केक कैसे बनाएं?',
    },
    answer: {
      en: 'Replace the 2 eggs with ½ cup (120 g) thick, fresh room-temperature plain yogurt (dahi) plus ¼ teaspoon baking soda (in addition to 1 teaspoon baking powder—reduce baking powder from 1½ tsp to 1 tsp so there is no soapy aftertaste). Cream the soft butter and sugar well, beat in the yogurt and vanilla until smooth, then fold in the dry ingredients, milk, and flour-tossed cookies gently. Bake at 175°C (350°F) for 38–42 minutes.',
      hi: '2 अंडों की जगह ½ कप (120 ग्राम) ताज़ा, गाढ़ा रूम टेम्परेचर दही और ¼ छोटा चम्मच बेकिंग सोडा डालें (और बेकिंग पाउडर 1½ छोटे चम्मच से घटाकर 1 छोटा चम्मच कर दें)। नरम मक्खन और चीनी को अच्छी तरह क्रीम करें, दही व वनीला मिलाएं, फिर सूखी सामग्री, दूध और मैदे में कोट की कुकीज़ हल्के हाथ से फोल्ड करें और 175°C (350°F) पर 38–42 मिनट बेक करें।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'Can I substitute oil for butter in a chocolate cookies butter cake?',
      hi: 'क्या चॉकलेट कुकीज़ बटर केक में मक्खन की जगह तेल इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'You can swap in 90 ml (⅓ cup + 1 tbsp) neutral oil such as sunflower or canola oil, whisking it directly with the sugar and eggs instead of creaming. The cake will stay very moist—even straight from the fridge—but you will lose the classic rich dairy aroma and lightly crisp bakery butter crust. A 50/50 split (60 g soft butter + 45 ml neutral oil) is a great middle ground if you want extra softness with real butter flavor.',
      hi: 'आप मक्खन की जगह 90 मि.ली. (⅓ कप + 1 बड़ा चम्मच) न्यूट्रल तेल (जैसे सनफ्लावर या कैनोला) इस्तेमाल कर सकते हैं, जिसे सीधे चीनी और अंडों के साथ फेंटना होगा। इससे केक बहुत नम रहेगा, लेकिन असली बटर केक वाली खुशबू और हल्की क्रिस्पी परत थोड़ी कम हो जाएगी। दोनों का फायदा पाने के लिए आधा मक्खन (60 ग्राम) और आधा तेल (45 मि.ली.) बेहतरीन विकल्प है।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'What frosting or glaze pairs best with a chocolate cookies butter cake?',
      hi: 'चॉकलेट कुकीज़ बटर केक के साथ कौन सी फ्रॉस्टिंग या ग्लेज़ सबसे अच्छी लगती है?',
    },
    answer: {
      en: 'Because the cake itself is rich with butter, cocoa, and cookie chunks, lighter finishes work best so it never feels heavy. A thin glossy dark chocolate ganache glaze (100 g dark chocolate + 80 ml warm cream), a simple dusting of icing sugar and cocoa, or a light cookies-and-cream whipped topping are all great choices—just make sure the cake is fully cool before applying.',
      hi: 'चूँकि यह केक मक्खन, कोको और कुकी चंक्स से पहले ही भरपूर है, इसलिए हल्की फ्रॉस्टिंग सबसे अच्छी लगती है। पतला डार्क चॉकलेट गनाश ग्लेज़ (100 ग्राम डार्क चॉकलेट + 80 मि.ली. गर्म क्रीम), हल्की आइसिंग शुगर-कोको डस्टिंग, या हल्की व्हिप्ड क्रीम टॉपिंग बेहतरीन विकल्प हैं—बस लगाने से पहले केक पूरी तरह ठंडा होना चाहिए।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'Can I bake this chocolate cookies butter cake batter as cupcakes or muffins instead?',
      hi: 'क्या मैं इस चॉकलेट कुकीज़ बटर केक बैटर से कपकेक या मफिन भी बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes! This 10-slice batch fills 12 standard cupcake liners about two-thirds full. Chop the chocolate cookies slightly smaller so each cupcake gets an even mix, top each with a small cookie piece, and bake at 175°C (350°F) for 18–22 minutes until a toothpick comes out with a few moist crumbs.',
      hi: 'बिल्कुल! इस 10-स्लाइस बैटर से 12 स्टैंडर्ड कपकेक आसानी से बन जाते हैं (लाइनर को दो-तिहाई भरें)। कुकीज़ के टुकड़े थोड़े छोटे काटें ताकि हर कपकेक में बराबर आएं, ऊपर एक छोटा कुकी टुकड़ा रखें और 175°C (350°F) पर 18–22 मिनट तक बेक करें।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'Why did the top of my chocolate cookies butter cake crack in the middle while baking?',
      hi: 'बेक होते समय मेरे चॉकलेट कुकीज़ बटर केक का ऊपरी हिस्सा बीच से क्यों फट गया?',
    },
    answer: {
      en: 'A small, natural crack along the center is completely normal for a thick, bakery-style butter cake—especially in a loaf pan—and often looks inviting. However, a deep jagged split usually means the oven ran slightly too hot (above 180°C), causing the outer crust to set before the center finished rising, or the pan was too small for the batter volume. Check your oven with an oven thermometer, keep it steady at 170°C–180°C, and bake on the center rack.',
      hi: 'गाढ़े बेकरी-स्टाइल बटर केक (खासकर लोफ पैन में) के ऊपर हल्की दरार आना बिल्कुल सामान्य है। लेकिन बहुत गहरी दरार का मतलब अक्सर यह होता है कि ओवन 180°C से ज़्यादा गर्म था जिससे ऊपरी परत जल्दी सेट हो गई, या टिन बैटर के हिसाब से थोड़ा छोटा था। हमेशा बीच की रैक पर और स्थिर 170°C–180°C तापमान पर बेक करें।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'Can I freeze homemade chocolate cookies butter cake slices, and how should I reheat them?',
      hi: 'क्या मैं होममेड चॉकलेट कुकीज़ बटर केक की स्लाइस को फ्रीज़ कर सकता/सकती हूँ, और उन्हें कैसे रीहीट करूँ?',
    },
    answer: {
      en: 'Yes, butter cakes freeze very well. Cool the cake completely, slice it, wrap each slice tightly in cling film or parchment, and place them in a freezer-safe bag for up to 2 months. Thaw a slice at room temperature for 25–30 minutes and warm it for 10–12 seconds in the microwave (or 4–5 minutes in a 150°C oven) to bring back the soft crumb and melty chocolate pockets.',
      hi: 'हाँ, बटर केक बहुत अच्छी तरह फ्रीज़ होता है। केक पूरी तरह ठंडा करके स्लाइस काटें, हर स्लाइस को क्लिंग फिल्म या पार्चमेंट में कसकर लपेटकर फ्रीज़र बैग में 2 महीने तक रखें। खाने से पहले 25–30 मिनट रूम टेम्परेचर पर रखें और माइक्रोवेव में 10–12 सेकंड (या 150°C ओवन में 4–5 मिनट) गर्म कर लें।',
    },
  },
  {
    id: 'faq-11',
    question: {
      en: 'Should I use Dutch-processed or natural cocoa powder for a richer chocolate flavor?',
      hi: 'गहरे चॉकलेट स्वाद के लिए डच-प्रोसेस्ड कोको पाउडर बेहतर है या नेचुरल कोको पाउडर?',
    },
    answer: {
      en: 'Because this recipe uses baking powder (not baking soda alone), both natural and Dutch-processed cocoa powder work cleanly without throwing off the rise. Dutch-processed cocoa gives a darker, smoother, bakery-style Oreo-like cocoa note, while natural unsweetened cocoa gives a slightly brighter, classic chocolate flavor. Use whichever good-quality unsweetened cocoa you have on hand.',
      hi: 'चूँकि इस रेसिपी में बेकिंग पाउडर का इस्तेमाल हुआ है, इसलिए नेचुरल और डच-प्रोसेस्ड दोनों कोको पाउडर बढ़िया राइज़ देते हैं। डच-प्रोसेस्ड कोको से ज़्यादा गहरा, स्मूद और ओरियो जैसा बेकरी स्वाद आता है, जबकि नेचुरल कोको से हल्का ब्राइट क्लासिक चॉकलेट फ्लेवर मिलता है।',
    },
  },
  {
    id: 'faq-12',
    question: {
      en: 'Can I use jaggery or brown sugar instead of white sugar in this butter cake recipe?',
      hi: 'क्या मैं इस बटर केक रेसिपी में सफेद चीनी की जगह गुड़ या ब्राउन शुगर इस्तेमाल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes! Swapping half or all of the white sugar for soft light brown sugar (150 g) works seamlessly and adds a warm caramel-fudge moisture that pairs beautifully with dark chocolate cookies. Fine powdered jaggery (150 g, sifted free of lumps) also works well—just expect a slightly denser, moister crumb and earthy caramel undertones rather than a classic light bakery sponge.',
      hi: 'हाँ! आधी या पूरी सफेद चीनी की जगह सॉफ्ट लाइट ब्राउन शुगर (150 ग्राम) डालने से बढ़िया कैरामेल नमी और फजी स्वाद आता है। बारीक छना हुआ गुड़ पाउडर (150 ग्राम) भी इस्तेमाल किया जा सकता है—बस इससे क्रम्ब क्लासिक हल्के बटर स्पंज के मुकाबले थोड़ा ज़्यादा नम और सघन बनेगा व गुड़ की हल्की खुशबू आएगी।',
    },
  },
];

export interface ChocCookiesRelatedRecipe {
  title: BilingualText;
  path: string;
  image: string;
  subcategory: BilingualText;
  timeText: BilingualText;
}

export const CHOC_COOKIES_RELATED: ChocCookiesRelatedRecipe[] = [
  {
    title: {en: THREE_ING_OREO_META.title, hi: '3-सामग्री ओरियो केक'},
    path: THREE_ING_OREO_PATH,
    image: THREE_ING_OREO_IMAGES.hero as string,
    subcategory: {en: 'Oreo and Cookies Cakes', hi: 'ओरियो और कुकीज़ केक'},
    timeText: {
      en: `${THREE_ING_OREO_META.totalMinutes} mins`,
      hi: `${THREE_ING_OREO_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: EASY_3ING_CHOC_META.title, hi: EASY_3ING_CHOC_META.titleHi},
    path: EASY_3ING_CHOC_PATH,
    image: EASY_3ING_CHOC_IMAGES.hero as string,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeText: {
      en: `${EASY_3ING_CHOC_META.totalMinutes} mins`,
      hi: `${EASY_3ING_CHOC_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: GANACHE_CAKE_META.title, hi: 'आसान चॉकलेट गनाश केक'},
    path: GANACHE_CAKE_PATH,
    image: GANACHE_CAKE_IMAGES.hero as string,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeText: {
      en: `${GANACHE_CAKE_META.totalMinutes} mins`,
      hi: `${GANACHE_CAKE_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: FUDGE_CAKE_META.title, hi: 'बेस्ट चॉकलेट फज केक'},
    path: FUDGE_CAKE_PATH,
    image: FUDGE_CAKE_IMAGES.hero as string,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeText: {
      en: `${FUDGE_CAKE_META.totalMinutes} mins`,
      hi: `${FUDGE_CAKE_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: EGGLESS_CAKE_META.title, hi: 'आसान होममेड एगलेस चॉकलेट केक'},
    path: EGGLESS_CAKE_PATH,
    image: EGGLESS_CAKE_IMAGES.hero as string,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeText: {
      en: `${EGGLESS_CAKE_META.totalMinutes} mins`,
      hi: `${EGGLESS_CAKE_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: MOIST_VANILLA_META.title, hi: 'मुलायम वनीला केक रेसिपी'},
    path: MOIST_VANILLA_PATH,
    image: MOIST_VANILLA_IMAGES.hero as string,
    subcategory: {en: 'Vanilla and Sponge Cakes', hi: 'वनीला और स्पंज केक'},
    timeText: {
      en: `${MOIST_VANILLA_META.totalMinutes} mins`,
      hi: `${MOIST_VANILLA_META.totalMinutes} मिनट`,
    },
  },
];

// Nutrition totals for the complete 10-slice base batch (USDA FoodData Central estimates)
const BASE_BATCH_NUTRITION = {
  calories: 3221,
  protein: 50.0,
  carbohydrates: 426.0,
  totalFat: 157.0,
  saturatedFat: 87.3,
  fibre: 23.1,
  sugar: 237.4,
  sodium: 1868,
};

export interface ChocCookiesNutritionBreakdown {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodium: number;
}

export function calculateChocCookiesCakeNutrition(servings: number): {
  perServing: ChocCookiesNutritionBreakdown;
  totalBatch: ChocCookiesNutritionBreakdown;
} {
  const safeServings = Math.max(
    CHOC_COOKIES_BUTTER_CAKE_META.minServings,
    Math.min(CHOC_COOKIES_BUTTER_CAKE_META.maxServings, Math.round(servings) || 10),
  );
  const perServing: ChocCookiesNutritionBreakdown = {
    calories: Math.round(BASE_BATCH_NUTRITION.calories / CHOC_COOKIES_BUTTER_CAKE_META.baseServings),
    protein: Number((BASE_BATCH_NUTRITION.protein / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    carbohydrates: Number((BASE_BATCH_NUTRITION.carbohydrates / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    totalFat: Number((BASE_BATCH_NUTRITION.totalFat / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    saturatedFat: Number((BASE_BATCH_NUTRITION.saturatedFat / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    fibre: Number((BASE_BATCH_NUTRITION.fibre / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    sugar: Number((BASE_BATCH_NUTRITION.sugar / CHOC_COOKIES_BUTTER_CAKE_META.baseServings).toFixed(1)),
    sodium: Math.round(BASE_BATCH_NUTRITION.sodium / CHOC_COOKIES_BUTTER_CAKE_META.baseServings),
  };

  const ratio = safeServings / CHOC_COOKIES_BUTTER_CAKE_META.baseServings;
  const totalBatch: ChocCookiesNutritionBreakdown = {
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

export function formatScaledChocCookiesQuantity(
  ingredient: ChocCookiesIngredient,
  servings: number,
  lang: ChocCookiesCakeLang,
): string {
  const ratio = servings / CHOC_COOKIES_BUTTER_CAKE_META.baseServings;
  const scaled = ingredient.baseQty * ratio;

  if (ingredient.unit === 'g') {
    const rounded = scaled >= 10 ? Math.round(scaled) : Math.max(1, Math.round(scaled * 2) / 2);
    const baseText = lang === 'hi' ? `${rounded} ग्राम` : `${rounded} g`;
    if (servings === CHOC_COOKIES_BUTTER_CAKE_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'ml') {
    const rounded = Math.max(5, Math.round(scaled));
    const baseText = lang === 'hi' ? `${rounded} मि.ली.` : `${rounded} ml`;
    if (servings === CHOC_COOKIES_BUTTER_CAKE_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'whole') {
    // Eggs scale sensibly: show clean quarters/halves for small batches, whole numbers for 10/20
    const eggText = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${eggText}` : `${eggText}`;
  }

  if (ingredient.unit === 'tsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} छोटा चम्मच` : `${frac} tsp`;
  }

  if (ingredient.unit === 'tbsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} बड़ा चम्मच` : `${frac} tbsp`;
  }

  return String(Math.round(scaled * 10) / 10);
}
