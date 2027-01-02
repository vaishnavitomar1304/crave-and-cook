import {OFFICIAL_AUTHOR} from './author';
import {
  CHOC_COOKIES_BUTTER_CAKE_IMAGES,
  CHOC_COOKIES_BUTTER_CAKE_META,
  CHOC_COOKIES_BUTTER_CAKE_PATH,
} from './chocolateCookiesButterCakeArticle';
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
  MOIST_VANILLA_IMAGES,
  MOIST_VANILLA_META,
  MOIST_VANILLA_PATH,
} from './moistVanillaCakeArticle';
import {
  RED_VELVET_IMAGES,
  RED_VELVET_META,
  RED_VELVET_PATH,
} from './redVelvetCakeArticle';

export type BiscoffCakeLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const BISCOFF_CAKE_SLUG = 'biscoff-cake-recipe';
export const BISCOFF_CAKE_PATH =
  '/recipes/category/cakes-baking/oreo-and-cookies-cakes/biscoff-cake-recipe';

export const BISCOFF_CAKE_IMAGES = {
  hero: '/src/assets/images/biscoff_cake_hero_1798910031581.jpg',
  ingredients: '/src/assets/images/biscoff_cake_ingredients_1798910031483.jpg',
  step1Batter: '/src/assets/images/biscoff_cake_batter_1798910032398.jpg',
  step2Cooling: '/src/assets/images/biscoff_cake_cooling_layers_1798910031656.jpg',
  step3Assembly: '/src/assets/images/biscoff_cake_frosting_assembly_1798910034876.jpg',
  step4Finished: '/src/assets/images/biscoff_cake_decorated_finish_1798910034946.jpg',
} as const;

export const BISCOFF_CAKE_META = {
  slug: BISCOFF_CAKE_SLUG,
  path: BISCOFF_CAKE_PATH,
  title: 'Biscoff Cake Recipe: Soft, Moist & Bakery-Style',
  titleHi: 'बिस्कॉफ केक रेसिपी: मुलायम, नम और बेकरी स्टाइल',
  seoTitle: 'Biscoff Cake Recipe: Soft, Moist & Bakery-Style | CRAVE & COOK',
  seoTitleHi: 'बिस्कॉफ केक रेसिपी: मुलायम, नम और बेकरी स्टाइल | CRAVE & COOK',
  metaDescription:
    'Bake a soft, moist bakery-style Lotus Biscoff cake at home with two 8-inch caramelised biscuit sponge layers, smooth Biscoff buttercream frosting, warm Biscoff drip, and crisp biscuit crumbs.',
  metaDescriptionHi:
    'घर पर मुलायम और नम बेकरी-स्टाइल लोटस बिस्कॉफ केक बनाएं, जिसमें दो 8-इंच स्पंज लेयर, स्मूद बिस्कॉफ बटरक्रीम फ्रॉस्टिंग, गुनगुना बिस्कॉफ ड्रिप और कुरकुरे बिस्किट क्रम्ब्स हों।',
  shortSummary:
    'A soft, moist two-layer bakery-style Lotus Biscoff cake made with fine biscuit crumbs and Biscoff spread in the sponge, layered with smooth Biscoff buttercream frosting, a glossy warm Biscoff drip, and crunchy crushed biscuits on top.',
  shortSummaryHi:
    'घर पर बनने वाला मुलायम और नम दो-लेयर बेकरी-स्टाइल लोटस बिस्कॉफ केक, जिसमें स्पंज के अंदर बारीक बिस्किट क्रम्ब्स और बिस्कॉफ स्प्रेड, स्मूद बिस्कॉफ बटरक्रीम फ्रॉस्टिंग, हल्का गरम बिस्कॉफ ड्रिप और ऊपर से कुरकुरे बिस्किट हैं।',
  categoryName: 'Cake Recipes',
  categoryNameHi: 'केक रेसिपी',
  categorySlug: 'cakes-baking',
  subcategoryName: 'Oreo and Cookies Cakes',
  subcategoryNameHi: 'ओरियो और कुकीज़ केक',
  subcategorySlug: 'oreo-and-cookies-cakes',
  cuisine: 'Bakery / Layer Cake',
  cuisineHi: 'बेकरी / लेयर केक',
  dietaryLabel: 'Vegetarian (Contains Eggs & Dairy)',
  dietaryLabelHi: 'अंडा व डेयरी युक्त (एगिटेरियन)',
  difficulty: 'Medium' as const,
  difficultyHi: 'मध्यम',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  /**
   * Master Timing Plan (non-overlapping total elapsed time):
   * - Prep Time: 20 mins (preheat oven, line two 8-inch tins, grind biscuit crumbs, mix batter)
   * - Baking Time: 30 mins (at 175°C / 350°F, oven door closed)
   * - Cooling Time: 60 mins (10 mins in tins + 50 mins on wire rack until completely cool)
   * - Frosting Prep Time: 10 mins (prepared during the cooling window, so not double-counted)
   * - Assembly & Decorating Time: 20 mins (fill, crumb-coat, frost, warm drip, pipe swirls)
   * - Total Elapsed Time: 20 + 30 + 60 + 20 = 130 mins (2 hrs 10 mins)
   */
  prepMinutes: 20,
  cookMinutes: 30,
  coolingMinutes: 60,
  frostingMinutes: 10,
  assemblyMinutes: 20,
  totalMinutes: 130,
  ovenTempC: 175,
  ovenTempF: 350,
  panSizeEn: 'Two 8-inch (20 cm) round cake tins',
  panSizeHi: 'दो 8-इंच (20 सेमी) गोल केक टिन',
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  authorName: OFFICIAL_AUTHOR.name,
  heroAlt: {
    en: 'Wide 16:9 photograph of a finished two-layer round 8-inch bakery-style Lotus Biscoff cake on a cream ceramic stand with smooth Biscoff buttercream, glossy caramel drips, piped swirls, whole Biscoff biscuits, crushed biscuit crumbs, and one neat slice on a side plate.',
    hi: 'सेरामिक केक स्टैंड पर सजा दो-लेयर गोल बेकरी-स्टाइल लोटस बिस्कॉफ केक, स्मूद बिस्कॉफ बटरक्रीम, कैरामेल ड्रिप, बिस्किट और पास की प्लेट में कटी हुई एक स्लाइस।',
  },
  ingredientsAlt: {
    en: 'Overhead view of Biscoff cake ingredients in prep bowls: flour, fine caramelised biscuit crumbs, brown sugar, smooth Biscoff spread, cubed softened butter, three eggs, milk, yogurt, icing sugar, cinnamon, vanilla extract, and whole Lotus Biscoff biscuits.',
    hi: 'बिस्कॉफ केक की सभी सामग्री: मैदा, बारीक बिस्कॉफ क्रम्ब्स, ब्राउन शुगर, स्मूद बिस्कॉफ स्प्रेड, नरम मक्खन, अंडे, दूध, दही, आइसिंग शुगर, दालचीनी, वनीला और साबुत लोटस बिस्कॉफ बिस्किट।',
  },
  tags: [
    'Biscoff Cake',
    'Lotus Biscoff Cake',
    'Biscoff Buttercream',
    'Bakery Style Cake',
    'Cookie Butter Cake',
    'Layer Cake',
  ],
  keywords: [
    'Biscoff Cake Recipe',
    'Lotus Biscoff Cake',
    'Homemade Biscoff Cake',
    'Biscoff Buttercream Frosting',
    'Soft Moist Biscoff Cake',
    'Bakery Style Biscoff Cake',
    'Cookie Butter Layer Cake',
  ],
} as const;

/**
 * Exact supplied personal story under "About This Recipe" (no time added, no invented memories).
 */
export const BISCOFF_CAKE_ABOUT = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'The first time I saw a slice of Lotus Biscoff cake at a bakery, I thought it looked too fancy and costly to make at home. So I finally tried baking it myself using a jar of Biscoff spread I already had at home.',
      hi: 'जब मैंने पहली बार किसी बेकरी में लोटस बिस्कॉफ केक की स्लाइस देखी, तो मुझे लगा कि इसे घर पर बनाना बहुत मुश्किल और महंगा होगा। फिर आखिरकार मैंने घर में रखे बिस्कॉफ स्प्रेड के जार से इसे खुद बेक करने की कोशिश की।',
    },
    {
      en: 'After trying a couple of times, this homemade Biscoff cake recipe became my favourite. It has a soft, moist sponge, smooth Biscoff buttercream frosting, and crushed biscuits on top, and you do not need any bakery skills to make it.',
      hi: 'दो-एक बार बनाने के बाद यह होममेड बिस्कॉफ केक रेसिपी मेरी सबसे पसंदीदा बन गई। इसमें मुलायम और नम स्पंज, स्मूद बिस्कॉफ बटरक्रीम फ्रॉस्टिंग और ऊपर से कुचले हुए बिस्किट होते हैं, और इसे बनाने के लिए किसी बेकरी स्किल की ज़रूरत नहीं पड़ती।',
    },
    {
      en: 'I served it to my cousins when they came to visit my home, and they could not believe I made it myself. They kept asking which bakery I bought it from, and the whole cake finished before I could even get a second slice!',
      hi: 'जब मेरे कज़िन घर आए तो मैंने उन्हें यही केक परोसा, और उन्हें यकीन ही नहीं हुआ कि मैंने इसे खुद बनाया है। वे बार-बार पूछते रहे कि यह किस बेकरी से मंगाया है, और मेरे दूसरी स्लाइस लेने से पहले ही पूरा केक खत्म हो गया!',
    },
  ] as readonly BilingualText[],
} as const;

export interface BiscoffQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const BISCOFF_QUICK_JUMP: BiscoffQuickJumpItem[] = [
  {id: 'serving-calculator', label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'}, iconKey: 'calculator'},
  {id: 'grams-converter', label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'}, iconKey: 'scale'},
  {id: 'ingredients', label: {en: 'Ingredients', hi: 'सामग्री'}, iconKey: 'list'},
  {id: 'recipe-steps', label: {en: 'Recipe', hi: 'रेसिपी विधि'}, iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: {en: 'Nutrition & Calorie Calculator', hi: 'पोषण व कैलोरी कैलकुलेटर'}, iconKey: 'nutrition'},
];

export type BiscoffIngredientGroupKey = 'sponge' | 'buttercream' | 'decoration';

export interface BiscoffCakeIngredient {
  id: string;
  group: BiscoffIngredientGroupKey;
  name: BilingualText;
  baseAmount: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'eggs' | 'biscuits';
  cupEquivalent?: number;
  note?: BilingualText;
}

export const BISCOFF_INGREDIENT_GROUPS: Array<{
  key: BiscoffIngredientGroupKey;
  label: BilingualText;
}> = [
  {key: 'sponge', label: {en: 'Soft & Moist Biscoff Sponge (Two 8-Inch Layers)', hi: 'मुलायम और नम बिस्कॉफ स्पंज (दो 8-इंच लेयर)'}},
  {key: 'buttercream', label: {en: 'Smooth Biscoff Buttercream Frosting', hi: 'स्मूद बिस्कॉफ बटरक्रीम फ्रॉस्टिंग'}},
  {key: 'decoration', label: {en: 'Filling Drizzle, Warm Drip & Biscuit Topping', hi: 'फिलिंग ड्रिज़ल, गुनगुना ड्रिप और बिस्किट टॉपिंग'}},
];

/**
 * Complete independently developed bakery-style Biscoff Cake formulation (12 slices).
 * Every listed ingredient is used in the steps and matches all 7 baking tips.
 */
export const BISCOFF_CAKE_INGREDIENTS: BiscoffCakeIngredient[] = [
  {
    id: 'flour',
    group: 'sponge',
    name: {en: 'All-purpose flour (maida)', hi: 'मैदा (ऑल-पर्पस फ्लोर)'},
    baseAmount: 240,
    unit: 'g',
    cupEquivalent: 2,
  },
  {
    id: 'fine-crumbs',
    group: 'sponge',
    name: {en: 'Finely ground Lotus Biscoff biscuit crumbs', hi: 'बारीक पिसे लोटस बिस्कॉफ बिस्किट क्रम्ब्स'},
    baseAmount: 45,
    unit: 'g',
    cupEquivalent: 0.33,
    note: {en: 'About 6 biscuits ground fine so slices cut cleanly', hi: 'लगभग 6 बिस्किट बारीक पिसे हुए ताकि स्लाइस साफ कटें'},
  },
  {
    id: 'baking-powder',
    group: 'sponge',
    name: {en: 'Baking powder', hi: 'बेकिंग पाउडर'},
    baseAmount: 2,
    unit: 'tsp',
    note: {en: '8 g', hi: '8 ग्राम'},
  },
  {
    id: 'baking-soda',
    group: 'sponge',
    name: {en: 'Baking soda', hi: 'बेकिंग सोडा'},
    baseAmount: 0.5,
    unit: 'tsp',
    note: {en: '2.5 g', hi: '2.5 ग्राम'},
  },
  {
    id: 'cinnamon',
    group: 'sponge',
    name: {en: 'Ground cinnamon', hi: 'दालचीनी पाउडर'},
    baseAmount: 0.5,
    unit: 'tsp',
    note: {en: '1.3 g, lifts the spiced biscuit aroma', hi: '1.3 ग्राम, बिस्किट की खुशबू निखारने के लिए'},
  },
  {
    id: 'salt-sponge',
    group: 'sponge',
    name: {en: 'Fine salt', hi: 'बारीक नमक'},
    baseAmount: 0.5,
    unit: 'tsp',
    note: {en: '3 g', hi: '3 ग्राम'},
  },
  {
    id: 'butter-sponge',
    group: 'sponge',
    name: {en: 'Unsalted butter, softened to room temperature', hi: 'अनसॉल्टेड मक्खन, रूम टेम्परेचर पर नरम'},
    baseAmount: 115,
    unit: 'g',
    cupEquivalent: 0.5,
  },
  {
    id: 'oil-sponge',
    group: 'sponge',
    name: {en: 'Neutral vegetable or sunflower oil', hi: 'रिफाइंड वेजिटेबल या सूरजमुखी तेल'},
    baseAmount: 60,
    unit: 'ml',
    cupEquivalent: 0.25,
    note: {en: 'Keeps the sponge tender even after chilling', hi: 'फ्रिज में रखने के बाद भी केक को मुलायम रखता है'},
  },
  {
    id: 'brown-sugar',
    group: 'sponge',
    name: {en: 'Light brown sugar, lightly packed', hi: 'लाइट ब्राउन शुगर, हल्की भरी हुई'},
    baseAmount: 180,
    unit: 'g',
    cupEquivalent: 0.88,
  },
  {
    id: 'biscoff-batter',
    group: 'sponge',
    name: {en: 'Smooth Lotus Biscoff spread, at room temperature', hi: 'स्मूद लोटस बिस्कॉफ स्प्रेड, रूम टेम्परेचर पर'},
    baseAmount: 90,
    unit: 'g',
    cupEquivalent: 0.33,
  },
  {
    id: 'eggs',
    group: 'sponge',
    name: {en: 'Large eggs, at room temperature', hi: 'बड़े अंडे, रूम टेम्परेचर पर'},
    baseAmount: 3,
    unit: 'eggs',
    note: {en: '150 g shelled weight', hi: 'लगभग 150 ग्राम'},
  },
  {
    id: 'vanilla',
    group: 'sponge',
    name: {en: 'Pure vanilla extract', hi: 'शुद्ध वनीला एक्सट्रैक्ट'},
    baseAmount: 2,
    unit: 'tsp',
    note: {en: '10 ml', hi: '10 मि.ली.'},
  },
  {
    id: 'milk',
    group: 'sponge',
    name: {en: 'Whole milk, at room temperature', hi: 'फुल-क्रीम दूध, रूम टेम्परेचर पर'},
    baseAmount: 200,
    unit: 'ml',
    cupEquivalent: 0.83,
  },
  {
    id: 'yogurt',
    group: 'sponge',
    name: {en: 'Plain full-fat yogurt (curd), at room temperature', hi: 'सादा गाढ़ा दही, रूम टेम्परेचर पर'},
    baseAmount: 60,
    unit: 'g',
    cupEquivalent: 0.25,
  },
  {
    id: 'butter-frosting',
    group: 'buttercream',
    name: {en: 'Unsalted butter, softened to room temperature', hi: 'अनसॉल्टेड मक्खन, रूम टेम्परेचर पर नरम'},
    baseAmount: 230,
    unit: 'g',
    cupEquivalent: 1,
  },
  {
    id: 'biscoff-frosting',
    group: 'buttercream',
    name: {en: 'Smooth Lotus Biscoff spread', hi: 'स्मूद लोटस बिस्कॉफ स्प्रेड'},
    baseAmount: 150,
    unit: 'g',
    cupEquivalent: 0.625,
  },
  {
    id: 'icing-sugar',
    group: 'buttercream',
    name: {en: 'Icing sugar (powdered sugar), sifted', hi: 'छनी हुई आइसिंग शुगर (पिसी चीनी)'},
    baseAmount: 340,
    unit: 'g',
    cupEquivalent: 2.75,
  },
  {
    id: 'cream-frosting',
    group: 'buttercream',
    name: {en: 'Heavy cream or whole milk, at room temperature', hi: 'हैवी क्रीम या दूध, रूम टेम्परेचर पर'},
    baseAmount: 45,
    unit: 'ml',
    note: {en: '3 tbsp, adjust slightly for smooth spreading', hi: '3 बड़े चम्मच, स्मूद फैलाने के लिए'},
  },
  {
    id: 'salt-frosting',
    group: 'buttercream',
    name: {en: 'Fine salt', hi: 'बारीक नमक'},
    baseAmount: 0.25,
    unit: 'tsp',
    note: {en: '1.5 g, balances sweetness', hi: '1.5 ग्राम, मिठास संतुलित करने के लिए'},
  },
  {
    id: 'biscoff-drip',
    group: 'decoration',
    name: {en: 'Smooth Lotus Biscoff spread (for filling drizzle and top drip)', hi: 'स्मूद लोटस बिस्कॉफ स्प्रेड (फिलिंग और टॉप ड्रिप के लिए)'},
    baseAmount: 110,
    unit: 'g',
    cupEquivalent: 0.4,
    note: {en: 'Warm 15 to 20 seconds: 35 g for the centre layer and 75 g for the top drip', hi: '15–20 सेकंड हल्का गरम करें: 35 ग्राम बीच की लेयर और 75 ग्राम टॉप ड्रिप के लिए'},
  },
  {
    id: 'biscoff-biscuits',
    group: 'decoration',
    name: {en: 'Lotus Biscoff biscuits (for topping near serving time)', hi: 'लोटस बिस्कॉफ बिस्किट (परोसने के पास सजाने के लिए)'},
    baseAmount: 8,
    unit: 'biscuits',
    note: {en: '60 g: crush 4 to 5 biscuits for crumbs and keep 3 to 4 whole for the swirls', hi: '60 ग्राम: 4–5 बिस्किट क्रम्ब्स के लिए कुचलें और 3–4 साबुत सजावट के लिए रखें'},
  },
];

function formatCleanFraction(val: number): string {
  if (val <= 0) return '0';
  const whole = Math.floor(val);
  const rem = val - whole;
  const fracs: Array<[number, string]> = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  for (const [f, sym] of fracs) {
    if (Math.abs(rem - f) < 0.055) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  if (rem < 0.05) return String(whole);
  if (rem > 0.95) return String(whole + 1);
  return val.toFixed(1).replace(/\.0$/, '');
}

export function formatScaledBiscoffQuantity(
  ing: BiscoffCakeIngredient,
  servings: number,
  lang: BiscoffCakeLang,
): string {
  const ratio = servings / BISCOFF_CAKE_META.baseServings;
  const scaled = ing.baseAmount * ratio;

  if (ing.unit === 'g') {
    const roundedG = scaled < 10 ? Math.round(scaled * 10) / 10 : Math.round(scaled);
    if (ing.cupEquivalent) {
      const scaledCups = ing.cupEquivalent * ratio;
      const cupStr = formatCleanFraction(scaledCups);
      const cupWord = lang === 'hi' ? 'कप' : scaledCups <= 1.05 ? 'cup' : 'cups';
      return `${roundedG} g (${cupStr} ${cupWord})`;
    }
    return `${roundedG} g`;
  }

  if (ing.unit === 'ml') {
    const roundedMl = Math.round(scaled);
    if (ing.cupEquivalent) {
      const scaledCups = ing.cupEquivalent * ratio;
      const cupStr = formatCleanFraction(scaledCups);
      const cupWord = lang === 'hi' ? 'कप' : scaledCups <= 1.05 ? 'cup' : 'cups';
      return `${roundedMl} ml (${cupStr} ${cupWord})`;
    }
    return `${roundedMl} ml`;
  }

  if (ing.unit === 'tsp') {
    const str = formatCleanFraction(scaled);
    return lang === 'hi' ? `${str} छोटा चम्मच` : `${str} tsp`;
  }

  if (ing.unit === 'tbsp') {
    const str = formatCleanFraction(scaled);
    return lang === 'hi' ? `${str} बड़ा चम्मच` : `${str} tbsp`;
  }

  if (ing.unit === 'eggs') {
    const eggCount = Math.max(0.5, Math.round(scaled * 2) / 2);
    const str = formatCleanFraction(eggCount);
    return lang === 'hi' ? `${str} अंडे` : `${str} ${eggCount <= 1 ? 'egg' : 'eggs'}`;
  }

  if (ing.unit === 'biscuits') {
    const count = Math.max(1, Math.round(scaled));
    return lang === 'hi' ? `${count} बिस्किट` : `${count} ${count === 1 ? 'biscuit' : 'biscuits'}`;
  }

  return `${Math.round(scaled)}`;
}

export interface BiscoffEquipmentItem {
  name: BilingualText;
  detail: BilingualText;
  iconKey: 'tins' | 'mixer' | 'bowl' | 'rack' | 'spatula' | 'piping';
}

export const BISCOFF_EQUIPMENT: BiscoffEquipmentItem[] = [
  {
    name: {en: 'Two 8-inch (20 cm) round cake tins & parchment paper', hi: 'दो 8-इंच (20 सेमी) गोल केक टिन और बटर पेपर'},
    detail: {en: 'Greased and base-lined so both layers release cleanly', hi: 'दोनों स्पंज लेयर को बिना टूटे बाहर निकालने के लिए'},
    iconKey: 'tins',
  },
  {
    name: {en: 'Electric hand mixer or stand mixer', hi: 'इलेक्ट्रिक हैंड मिक्सर या स्टैंड मिक्सर'},
    detail: {en: 'Creams butter cleanly and whips silky Biscoff buttercream', hi: 'मक्खन फेंटने और स्मूद बिस्कॉफ बटरक्रीम बनाने के लिए'},
    iconKey: 'mixer',
  },
  {
    name: {en: 'Two mixing bowls, sieve & silicone spatula', hi: 'दो मिक्सिंग बाउल, छलनी और सिलिकॉन स्पैचुला'},
    detail: {en: 'For sifting dry ingredients and gentle folding without overmixing', hi: 'सूखी सामग्री छानने और हल्के हाथ से बैटर मिलाने के लिए'},
    iconKey: 'bowl',
  },
  {
    name: {en: 'Wire cooling rack', hi: 'वायर कूलिंग रैक'},
    detail: {en: 'Lets air circulate beneath both layers so they cool evenly', hi: 'दोनों केक लेयर को पूरी तरह और बराबर ठंडा करने के लिए'},
    iconKey: 'rack',
  },
  {
    name: {en: 'Offset icing spatula & cake stand or turntable', hi: 'ऑफसेट आइसिंग स्पैचुला और केक स्टैंड या टर्नटेबल'},
    detail: {en: 'Spreads smooth buttercream sides and neat centre layers', hi: 'स्मूद फ्रॉस्टिंग और साफ लेयरिंग के लिए'},
    iconKey: 'spatula',
  },
  {
    name: {en: 'Piping bag with star nozzle (optional)', hi: 'स्टार नोज़ल वाला पाइपिंग बैग (वैकल्पिक)'},
    detail: {en: 'For bakery-style swirls around the top rim of the cake', hi: 'केक के ऊपर बेकरी-स्टाइल बटरक्रीम स्वर्ल्स बनाने के लिए'},
    iconKey: 'piping',
  },
];

export interface BiscoffCakeStep {
  stepNumber: number;
  title: BilingualText;
  timingBadge: BilingualText;
  instruction: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
}

/**
 * Natural human writing (Part 8): no separate cue headings, every ingredient matches the list,
 * single consistent oven temp 175°C (350°F), and each major stage has its own matching 4:3 photo.
 */
export const BISCOFF_CAKE_STEPS: BiscoffCakeStep[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Prepare the Tins & Mix the Biscoff Cake Batter',
      hi: 'केक टिन तैयार करें और बिस्कॉफ केक बैटर बनाएं',
    },
    timingBadge: {en: '20 mins prep', hi: '20 मिनट तैयारी'},
    instruction: {
      en: 'Preheat your oven to 175°C (350°F). Grease two 8-inch (20 cm) round cake tins and line the bottoms with parchment paper. In a medium bowl, whisk 240 g all-purpose flour, 45 g finely ground Lotus Biscoff biscuit crumbs, 2 tsp baking powder, ½ tsp baking soda, ½ tsp ground cinnamon, and ½ tsp fine salt. In a large bowl, beat 115 g room-temperature unsalted butter, 60 ml neutral oil, 180 g light brown sugar, and 90 g smooth Biscoff spread for 2 to 3 minutes until pale and creamy. Beat in 3 room-temperature eggs one at a time, then mix in 2 tsp vanilla extract. Whisk 200 ml room-temperature milk and 60 g plain yogurt together in a jug. Add the dry mixture in three additions alternating with the milk mixture in two additions, folding gently on low speed or with a spatula until the last streaks of flour just disappear. Stop mixing right away so the batter stays light and smooth.',
      hi: 'ओवन को 175°C (350°F) पर प्रीहीट करें। दो 8-इंच (20 सेमी) गोल केक टिन को ग्रीस करके तले में बटर पेपर लगाएं। एक बाउल में 240 ग्राम मैदा, 45 ग्राम बारीक पिसे लोटस बिस्कॉफ क्रम्ब्स, 2 छोटे चम्मच बेकिंग पाउडर, ½ छोटा चम्मच बेकिंग सोडा, ½ छोटा चम्मच दालचीनी और ½ छोटा चम्मच नमक मिलाएं। दूसरे बड़े बाउल में 115 ग्राम नरम अनसॉल्टेड मक्खन, 60 मि.ली. तेल, 180 ग्राम लाइट ब्राउन शुगर और 90 ग्राम स्मूद बिस्कॉफ स्प्रेड को 2 से 3 मिनट तक हल्का और क्रीमी होने तक फेंटें। एक-एक करके 3 रूम-टेम्परेचर अंडे और फिर 2 छोटे चम्मच वनीला एक्सट्रैक्ट मिलाएं। एक जग में 200 मि.ली. दूध और 60 ग्राम सादा दही फेंट लें। सूखी सामग्री को तीन बार और दूध-दही को दो बार बारी-बारी से डालते हुए हल्के हाथ से मिलाएं और मैदे की आखिरी लकीर गायब होते ही मिक्स करना बंद कर दें।',
    },
    image: BISCOFF_CAKE_IMAGES.step1Batter,
    imageAlt: {
      en: 'Smooth pale-caramel Biscoff cake batter speckled with fine biscuit crumbs in a glass mixing bowl beside two parchment-lined 8-inch round cake tins.',
      hi: 'कांच के बाउल में तैयार स्मूद बिस्कॉफ केक बैटर और पास रखे बटर पेपर लगे दो 8-इंच गोल केक टिन।',
    },
    imageCaption: {
      en: 'Gentle mixing keeps the fine biscuit crumbs evenly distributed in a smooth, airy batter.',
      hi: 'हल्के हाथ से मिलाने से बारीक बिस्किट क्रम्ब्स पूरे बैटर में बराबर फैल जाते हैं।',
    },
  },
  {
    stepNumber: 2,
    title: {
      en: 'Bake at 175°C (350°F) & Cool Both Layers Completely',
      hi: '175°C (350°F) पर बेक करें और दोनों लेयर पूरी तरह ठंडा करें',
    },
    timingBadge: {en: '30 mins bake + 60 mins cool', hi: '30 मिनट बेक + 60 मिनट ठंडा करना'},
    instruction: {
      en: 'Divide the batter evenly between the two lined 8-inch tins and smooth the tops lightly. Tap each tin once on the counter to release trapped air bubbles. Bake on the middle rack at 175°C (350°F) for 30 minutes, keeping the oven door closed during baking so the centres do not sink. The layers are ready when the tops spring back lightly to a gentle touch and a toothpick inserted in the centre comes out clean or with a few moist crumbs. Rest the cakes in their tins for 10 minutes, then invert them onto a wire rack, peel off the parchment paper, and cool for another 50 minutes until completely cool to room temperature before frosting.',
      hi: 'बैटर को दोनों तैयार 8-इंच टिन में बराबर बांटें और ऊपर से हल्का समतल करें। हवा के बुलबुले निकालने के लिए टिन को काउंटर पर एक बार हल्के से थपथपाएं। मिडिल रैक पर 175°C (350°F) पर 30 मिनट बेक करें और बेक होते समय ओवन का दरवाज़ा न खोलें ताकि केक बीच से बैठे नहीं। जब ऊपरी सतह हल्के स्पर्श पर वापस उठे और बीच में डाली गई टूथपिक साफ या हल्के नम क्रम्ब्स के साथ बाहर आए, तो केक तैयार है। दोनों लेयर को टिन में 10 मिनट रखने के बाद वायर रैक पर निकालें, बटर पेपर हटाएं और फ्रॉस्टिंग से पहले 50 मिनट तक पूरी तरह रूम टेम्परेचर पर ठंडा होने दें।',
    },
    image: BISCOFF_CAKE_IMAGES.step2Cooling,
    imageAlt: {
      en: 'Two evenly risen golden-caramel 8-inch round Biscoff sponge cake layers cooling side by side on a black wire rack on a light marble countertop.',
      hi: 'काले वायर कूलिंग रैक पर ठंडी होती हुई दो सुनहरी-कैरामेल 8-इंच गोल बिस्कॉफ स्पंज केक लेयर।',
    },
    imageCaption: {
      en: 'Cool both 8-inch sponge layers completely on a wire rack so the buttercream never softens or slides.',
      hi: 'दोनों स्पंज लेयर को पूरी तरह ठंडा करने से बटरक्रीम पिघलती या फिसलती नहीं है।',
    },
  },
  {
    stepNumber: 3,
    title: {
      en: 'Whip Smooth Biscoff Buttercream & Assemble the Layers',
      hi: 'स्मूद बिस्कॉफ बटरक्रीम फेंटें और लेयर असेंबल करें',
    },
    timingBadge: {en: '10 mins frosting (while cooling) + 10 mins assembly', hi: '10 मिनट फ्रॉस्टिंग + 10 मिनट लेयरिंग'},
    instruction: {
      en: 'During the final 10 minutes of cooling, beat 230 g softened unsalted butter on medium speed for 3 minutes until pale and fluffy. Mix in 150 g smooth Lotus Biscoff spread and ¼ tsp fine salt until completely uniform. Add 340 g sifted icing sugar in two batches on low speed, then add 45 ml heavy cream or whole milk and whip on medium speed for 2 minutes until smooth, airy, and easily spreadable. Warm 110 g smooth Biscoff spread in a microwave-safe bowl for 15 to 20 seconds until pourable and slightly cool to lukewarm. Place the first cooled sponge layer on a cake stand, spread a generous even layer of Biscoff buttercream over the top, drizzle 35 g of the warmed spread in swirls across the buttercream, and set the second cooled sponge layer gently on top.',
      hi: 'केक ठंडा होने के आखिरी 10 मिनट में 230 ग्राम नरम अनसॉल्टेड मक्खन को मध्यम गति पर 3 मिनट हल्का और फूला होने तक फेंटें। इसमें 150 ग्राम स्मूद बिस्कॉफ स्प्रेड और ¼ छोटा चम्मच नमक अच्छी तरह मिलाएं। धीमी गति पर 340 ग्राम छनी आइसिंग शुगर दो बार में मिलाएं, फिर 45 मि.ली. हैवी क्रीम या दूध डालकर मध्यम गति पर 2 मिनट स्मूद और हल्की बटरक्रीम बनने तक फेंटें। एक माइक्रोवेव-सेफ बाउल में 110 ग्राम स्मूद बिस्कॉफ स्प्रेड को 15 से 20 सेकंड हल्का गरम करके गुनगुना होने दें। केक स्टैंड पर पहली ठंडी स्पंज लेयर रखें, उस पर बटरक्रीम की बराबर परत फैलाएं, ऊपर 35 ग्राम गुनगुना बिस्कॉफ स्प्रेड ड्रिज़ल करें और दूसरी ठंडी स्पंज लेयर आराम से रख दें।',
    },
    image: BISCOFF_CAKE_IMAGES.step3Assembly,
    imageAlt: {
      en: 'First cooled round Biscoff sponge layer on a cake turntable frosted evenly with pale-caramel Biscoff buttercream and drizzled with warm Biscoff spread beside a bowl of whipped buttercream and an offset spatula.',
      hi: 'टर्नटेबल पर पहली ठंडी बिस्कॉफ स्पंज लेयर पर फैली स्मूद बटरक्रीम और गुनगुने बिस्कॉफ स्प्रेड की स्वर्ल, पास में बटरक्रीम बाउल और स्पैचुला।',
    },
    imageCaption: {
      en: 'A light swirl of slightly warmed Biscoff spread over the middle buttercream adds a bakery finish to every slice.',
      hi: 'बीच की बटरक्रीम पर हल्के गुनगुने बिस्कॉफ स्प्रेड की स्वर्ल हर स्लाइस को बेकरी जैसा स्वाद देती है।',
    },
  },
  {
    stepNumber: 4,
    title: {
      en: 'Frost Smoothly, Add the Warm Biscoff Drip & Top with Crushed Biscuits',
      hi: 'स्मूद फ्रॉस्टिंग करें, गुनगुना बिस्कॉफ ड्रिप डालें और कुचले बिस्किट सजाएं',
    },
    timingBadge: {en: '10 mins decorating', hi: '10 मिनट सजावट'},
    instruction: {
      en: 'Coat the top and sides of the stacked cake with a thin crumb coat of Biscoff buttercream, then smooth on the remaining buttercream (reserving about ½ cup for piping swirls) using an offset spatula. Chill the frosted cake for 15 minutes if your kitchen is warm so the buttercream holds crisp edges. Check that the remaining 75 g warmed Biscoff spread is lukewarm and pourable, never hot, then spoon it gently around the top edge so natural drips run down the sides before filling in the centre. Pipe neat swirls around the top rim with the reserved buttercream. Near serving time, crush 4 to 5 Lotus Biscoff biscuits coarsely and sprinkle them over the centre and base border, tucking the remaining 3 to 4 whole biscuits into the buttercream swirls so they stay crisp.',
      hi: 'असेंबल किए केक के ऊपर और किनारों पर बटरक्रीम की पतली क्रम्ब कोट लगाएं, फिर लगभग ½ कप बटरक्रीम पाइपिंग के लिए बचाकर बाकी से ऑफसेट स्पैचुला की मदद से स्मूद फ्रॉस्टिंग कर लें। यदि रसोई गरम हो तो केक को 15 मिनट फ्रिज में रखें ताकि किनारे सेट हो जाएं। सुनिश्चित करें कि बचा हुआ 75 ग्राम बिस्कॉफ स्प्रेड हल्का गुनगुना और बहने लायक हो (गरम नहीं), फिर चम्मच से किनारों पर धीरे-धीरे ड्रिप गिराएं और बीच में फैलाएं। बची बटरक्रीम से ऊपर गोल स्वर्ल्स पाइप करें। परोसने के समय के पास 4 से 5 लोटस बिस्कॉफ बिस्किट दरदरे कुचलकर ऊपर और निचले किनारे पर छिड़कें और बाकी 3 से 4 साबुत बिस्किट स्वर्ल्स में सजा दें ताकि वे कुरकुरे रहें।',
    },
    image: BISCOFF_CAKE_IMAGES.step4Finished,
    imageAlt: {
      en: 'Completed two-layer round 8-inch Lotus Biscoff cake on a cream ceramic cake stand with smooth Biscoff buttercream, glossy caramel drips, piped swirls, whole biscuits, and freshly sprinkled biscuit crumbs.',
      hi: 'सेरामिक केक स्टैंड पर सजा पूरा तैयार दो-लेयर गोल लोटस बिस्कॉफ केक, स्मूद बटरक्रीम, ग्लॉसी ड्रिप, पाइप किए स्वर्ल्स और कुरकुरे बिस्किट क्रम्ब्स के साथ।',
    },
    imageCaption: {
      en: 'Add the crushed and whole Lotus Biscoff biscuits close to serving time so every bite keeps its crisp crunch.',
      hi: 'कुरकुरापन बनाए रखने के लिए कुचले और साबुत लोटस बिस्कॉफ बिस्किट परोसने के समय के पास ही सजाएं।',
    },
  },
];

export const BISCOFF_FROSTING_SECTION = {
  heading: {
    en: 'Biscoff Frosting & Decoration Guide',
    hi: 'बिस्कॉफ फ्रॉस्टिंग और सजावट गाइड',
  },
  intro: {
    en: 'The silky Biscoff buttercream and warm spread drip are what give this homemade cake its bakery look without needing advanced piping skills. Follow three simple habits for a clean finish:',
    hi: 'स्मूद बिस्कॉफ बटरक्रीम और गुनगुने स्प्रेड का ड्रिप ही इस होममेड केक को बिना किसी मुश्किल पाइपिंग के बेकरी जैसा रूप देता है। साफ फिनिश के लिए इन तीन बातों का ध्यान रखें:',
  },
  points: [
    {
      title: {en: 'Soft butter, gentle cream adjustment', hi: 'नरम मक्खन और सही कंसिस्टेंसी'},
      body: {
        en: 'Beat the softened butter for a full 3 minutes before adding Biscoff spread and sifted icing sugar. If the buttercream feels slightly stiff in a cool kitchen, beat in 1 extra teaspoon of milk or cream at a time until it glides smoothly off your spatula.',
        hi: 'बिस्कॉफ स्प्रेड और आइसिंग शुगर डालने से पहले नरम मक्खन को पूरे 3 मिनट फेंटें। अगर ठंडे मौसम में बटरक्रीम थोड़ी सख्त लगे, तो 1-1 छोटा चम्मच दूध या क्रीम मिलाकर स्मूद बना लें।',
      },
    },
    {
      title: {en: 'Lukewarm drip only', hi: 'केवल हल्का गुनगुना ड्रिप'},
      body: {
        en: 'Warm smooth Biscoff spread for 15 to 20 seconds so it flows off a teaspoon, then let it sit 1 minute if it feels hot to the touch. Test one drip on the back edge of the cake first so you can control how far it travels.',
        hi: 'स्मूद बिस्कॉफ स्प्रेड को 15–20 सेकंड हल्का गरम करें ताकि वह चम्मच से आराम से गिरे, और अगर ज़्यादा गरम लगे तो 1 मिनट ठंडा होने दें। पहले केक के पिछले किनारे पर एक ड्रिप टेस्ट कर लें।',
      },
    },
    {
      title: {en: 'Crisp biscuit finish right before serving', hi: 'परोसने से पहले कुरकुरी बिस्किट सजावट'},
      body: {
        en: 'Crushed Lotus Biscoff biscuits absorb moisture from buttercream and refrigerator humidity over time. Keep the crushed crumbs and whole decorative biscuits in an airtight jar and place them on top shortly before slicing.',
        hi: 'कुचले हुए बिस्कॉफ बिस्किट फ्रॉस्टिंग और फ्रिज की नमी से नरम पड़ सकते हैं। इसलिए क्रम्ब्स और साबुत बिस्किट को एयरटाइट जार में रखें और परोसने से थोड़ी देर पहले ऊपर सजाएं।',
      },
    },
  ],
} as const;

/**
 * Exact 7 supplied Baking Tips under exact heading "My Baking Tips".
 * Tip 4 states the verified single oven temperature 175°C (350°F) consistently.
 */
export const BISCOFF_BAKING_TIPS = {
  heading: {
    en: 'My Baking Tips',
    hi: 'मेरे बेकिंग टिप्स',
  },
  tips: [
    {
      title: {en: 'Use room-temperature ingredients', hi: 'रूम-टेम्परेचर सामग्री इस्तेमाल करें'},
      body: {
        en: 'Cold butter, milk, or eggs can make the sponge dense instead of soft.',
        hi: 'ठंडा मक्खन, दूध या अंडे स्पंज को मुलायम बनाने के बजाय भारी बना सकते हैं।',
      },
    },
    {
      title: {en: 'Do not overmix the batter', hi: 'बैटर को ज़्यादा न फेंटें'},
      body: {
        en: 'Gentle mixing helps keep the homemade Biscoff cake light and fluffy.',
        hi: 'हल्के हाथ से मिलाने से होममेड बिस्कॉफ केक हल्का और फूला हुआ बनता है।',
      },
    },
    {
      title: {en: 'Warm the Biscoff spread slightly', hi: 'बिस्कॉफ स्प्रेड को हल्का गरम करें'},
      body: {
        en: 'Heat it for 15 to 20 seconds so it pours smoothly without disturbing the Biscoff buttercream frosting.',
        hi: 'इसे 15 से 20 सेकंड हल्का गरम करें ताकि यह बटरक्रीम फ्रॉस्टिंग को खराब किए बिना आराम से फैल सके।',
      },
    },
    {
      title: {en: 'Bake at 175°C (350°F) without opening the oven door', hi: '175°C (350°F) पर बिना ओवन दरवाज़ा खोले बेक करें'},
      body: {
        en: 'Opening the oven too early can make the cake sink in the middle. Keep your oven steady at 175°C (350°F) until the baking time is nearly complete.',
        hi: 'बहुत जल्दी ओवन खोलने से केक बीच से बैठ सकता है। बेकिंग पूरी होने के करीब आने तक ओवन को 175°C (350°F) पर स्थिर और बंद रखें।',
      },
    },
    {
      title: {en: 'Cool the cake fully before frosting', hi: 'फ्रॉस्टिंग से पहले केक पूरी तरह ठंडा करें'},
      body: {
        en: 'A warm sponge can melt the frosting and make it slide off the sides.',
        hi: 'गरम स्पंज पर फ्रॉस्टिंग पिघल सकती है और किनारों से फिसलने लगती है।',
      },
    },
    {
      title: {en: 'Use fine biscuit crumbs inside', hi: 'अंदर बारीक बिस्किट क्रम्ब्स डालें'},
      body: {
        en: 'Large biscuit pieces can make clean slicing difficult, while fine crumbs blend more evenly into the cake.',
        hi: 'बड़े बिस्किट के टुकड़े साफ स्लाइस काटने में दिक्कत देते हैं, जबकि बारीक क्रम्ब्स केक में बराबर घुल-मिल जाते हैं।',
      },
    },
    {
      title: {en: 'Add crushed Lotus Biscoff biscuits at the end', hi: 'कुचले हुए लोटस बिस्कॉफ बिस्किट अंत में डालें'},
      body: {
        en: 'Add the topping near serving time because the crumbs can become soft in the fridge if added too early.',
        hi: 'टॉपिंग को परोसने के समय के पास ही डालें क्योंकि पहले डालने पर फ्रिज में क्रम्ब्स नरम पड़ सकते हैं।',
      },
    },
  ],
} as const;

export const BISCOFF_STORAGE = {
  heading: {
    en: 'Storage, Serving & Make-Ahead Guide',
    hi: 'स्टोरेज, सर्विंग और मेक-अहेड गाइड',
  },
  items: [
    {
      title: {en: 'Refrigerator Storage (4 to 5 Days)', hi: 'फ्रिज में स्टोरेज (4 से 5 दिन)'},
      body: {
        en: 'Because the frosting contains butter and cream (or milk), store the frosted Biscoff cake in a covered cake box or airtight container in the refrigerator for up to 4 to 5 days. Bring slices to room temperature for 25 to 30 minutes before serving so the sponge and buttercream taste soft and creamy.',
        hi: 'चूंकि फ्रॉस्टिंग में मक्खन और क्रीम (या दूध) होता है, इसलिए फ्रॉस्टेड केक को ढके केक बॉक्स या एयरटाइट कंटेनर में फ्रिज में 4 से 5 दिनों तक रखें। परोसने से 25–30 मिनट पहले बाहर निकाल लें ताकि स्पंज और बटरक्रीम फिर से मुलायम हो जाएं।',
      },
    },
    {
      title: {en: 'Short Room-Temperature Holding', hi: 'रूम टेम्परेचर पर अल्पकालिक स्टोरेज'},
      body: {
        en: 'In a cool room (below 22°C), the assembled cake can sit covered on a cake stand for several hours before serving. In warm or humid weather, keep it chilled until 20 to 30 minutes before slicing and add crushed biscuit toppings last.',
        hi: 'ठंडे कमरे (22°C से कम) में सजा हुआ केक परोसने से पहले कुछ घंटों तक ढककर बाहर रखा जा सकता है। गरम या नमी वाले मौसम में इसे फ्रिज में रखें और काटने से 20–30 मिनट पहले निकालकर क्रश्ड बिस्किट सजाएं।',
      },
    },
    {
      title: {en: 'Freezing Unfrosted Layers (Up to 2 Months)', hi: 'बिना फ्रॉस्ट की लेयर फ्रीज़ करना (2 महीने तक)'},
      body: {
        en: 'Wrap each completely cooled unfrosted sponge layer tightly in cling film and a second layer of foil, then freeze for up to 2 months. Thaw wrapped in the refrigerator overnight, then frost and add the warm drip and crisp biscuits fresh.',
        hi: 'पूरी तरह ठंडी हुई अनफ्रॉस्टेड स्पंज लेयर्स को क्लिंग फिल्म और फिर फॉयल में कसकर लपेटकर 2 महीने तक फ्रीज़ किया जा सकता है। उपयोग से एक रात पहले फ्रिज में थॉ करें और ताज़ा फ्रॉस्टिंग व बिस्किट सजाएं।',
      },
    },
  ],
} as const;

export interface BiscoffCakeNutrition {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodium: number;
}

/**
 * Estimated per-slice nutritional values derived from standard USDA food composition data
 * using the exact developed 12-slice Biscoff Cake ingredient weights (sponge + buttercream + drip + topping).
 */
const PER_SLICE_NUTRITION: BiscoffCakeNutrition = {
  calories: 746,
  protein: 6.0,
  carbohydrates: 82.8,
  totalFat: 44.2,
  saturatedFat: 20.0,
  fibre: 1.0,
  sugar: 57.7,
  sodium: 385,
};

export function calculateBiscoffNutrition(servings: number): {
  perServing: BiscoffCakeNutrition;
  totalBatch: BiscoffCakeNutrition;
} {
  const safeServings = Math.max(1, Math.min(20, servings));
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return {
    perServing: PER_SLICE_NUTRITION,
    totalBatch: {
      calories: Math.round(PER_SLICE_NUTRITION.calories * safeServings),
      protein: round1(PER_SLICE_NUTRITION.protein * safeServings),
      carbohydrates: round1(PER_SLICE_NUTRITION.carbohydrates * safeServings),
      totalFat: round1(PER_SLICE_NUTRITION.totalFat * safeServings),
      saturatedFat: round1(PER_SLICE_NUTRITION.saturatedFat * safeServings),
      fibre: round1(PER_SLICE_NUTRITION.fibre * safeServings),
      sugar: round1(PER_SLICE_NUTRITION.sugar * safeServings),
      sodium: Math.round(PER_SLICE_NUTRITION.sodium * safeServings),
    },
  };
}

export interface BiscoffCakeFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * Exactly the 10 supplied FAQ questions preserved verbatim (no 11th question).
 */
export const BISCOFF_CAKE_FAQS: BiscoffCakeFaq[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Can I make an eggless Lotus Biscoff cake at home?',
      hi: 'क्या मैं घर पर एगलेस लोटस बिस्कॉफ केक बना सकता हूँ?',
    },
    answer: {
      en: 'Yes. To adapt this 2-layer 8-inch sponge to an eggless version, replace the 3 large eggs with 180 g extra plain room-temperature yogurt (making 240 g yogurt total) plus 1 tablespoon apple cider vinegar or lemon juice whisked into the milk. The baking soda reacts with the tangy curd and milk to give a soft, moist egg-free crumb; bake at 175°C (350°F) and check with a toothpick around 30 to 34 minutes.',
      hi: 'हाँ। इस दो-लेयर 8-इंच स्पंज को एगलेस बनाने के लिए 3 बड़े अंडों की जगह 180 ग्राम अतिरिक्त रूम-टेम्परेचर सादा दही (कुल 240 ग्राम दही) और दूध में 1 बड़ा चम्मच सिरका या नींबू का रस मिला दें। बेकिंग सोडा और दही मिलकर नरम और नम एगलेस क्रम्ब देते हैं; 175°C (350°F) पर लगभग 30 से 34 मिनट बेक करके टूथपिक से जांच लें।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Can I use crunchy Biscoff spread instead of smooth spread for Biscoff cake?',
      hi: 'क्या मैं बिस्कॉफ केक के लिए स्मूद स्प्रेड की जगह क्रंची बिस्कॉफ स्प्रेड इस्तेमाल कर सकता हूँ?',
    },
    answer: {
      en: 'You can use crunchy Biscoff spread inside the cake batter or in the middle filling layer for extra texture, although smooth spread works much better for the buttercream frosting and the poured top drip. Crunchy pieces can clog piping nozzles and interrupt smooth buttercream sides, so keep smooth spread for frosting and drips whenever possible.',
      hi: 'अतिरिक्त क्रंच के लिए केक बैटर या बीच की फिलिंग में क्रंची बिस्कॉफ स्प्रेड इस्तेमाल किया जा सकता है, लेकिन बटरक्रीम फ्रॉस्टिंग और ऊपर के ड्रिप के लिए स्मूद स्प्रेड ही सबसे बेहतर रहता है। क्रंची टुकड़े पाइपिंग नोज़ल में फंस सकते हैं और स्मूद साइड फिनिश में रुकावट डालते हैं।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'What does a Lotus Biscoff cake actually taste like?',
      hi: 'लोटस बिस्कॉफ केक का स्वाद असल में कैसा होता है?',
    },
    answer: {
      en: 'Lotus Biscoff cake tastes warmly caramelised, buttery, and gently spiced, similar to brown-sugar shortbread or mild cinnamon gingerbread with a creamy cookie-butter richness. Using light brown sugar, a pinch of cinnamon, fine biscuit crumbs inside the sponge, and a pinch of salt in the buttercream keeps the caramelised biscuit flavour distinct rather than overly sweet.',
      hi: 'लोटस बिस्कॉफ केक का स्वाद हल्का कैरामेल, बटरी और सौम्य दालचीनी-मसालों से भरा होता है, जो ब्राउन-शुगर कुकी बटर जैसा क्रीमी और सुगंधित लगता है। ब्राउन शुगर, थोड़ी दालचीनी, स्पंज में बारीक बिस्किट क्रम्ब्स और बटरक्रीम में चुटकी भर नमक इसे ज़्यादा मीठा हुए बिना संतुलित स्वाद देते हैं।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Can I make homemade Biscoff cake without an oven?',
      hi: 'क्या मैं बिना ओवन के होममेड बिस्कॉफ केक बना सकता हूँ?',
    },
    answer: {
      en: 'Yes. Bake one lined cake tin at a time (or halve the batter for a single deep 7-inch tin) inside a heavy, wide kadhai or pressure cooker with a metal wire stand at the bottom and the whistle and gasket removed. Preheat covered on medium heat for 10 minutes, place the tin on the stand, cover tightly, and bake on low flame for 35 to 42 minutes until a toothpick comes out clean.',
      hi: 'हाँ। एक भारी और चौड़ी कड़ाही या प्रेशर कुकर (बिना सीटी और गैस्केट के) के तले में स्टील स्टैंड रखकर मध्यम आंच पर 10 मिनट ढककर प्रीहीट करें। एक बार में एक तैयार टिन (या आधा बैटर) अंदर रखकर कसकर ढकें और धीमी आंच पर 35 से 42 मिनट तक टूथपिक साफ निकलने तक बेक करें।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Is Biscoff cake better with Biscoff buttercream frosting or cream cheese frosting?',
      hi: 'बिस्कॉफ केक के लिए बिस्कॉफ बटरक्रीम फ्रॉस्टिंग बेहतर है या क्रीम चीज़ फ्रॉस्टिंग?',
    },
    answer: {
      en: 'Both pair well, depending on what you enjoy. Biscoff buttercream (used in this recipe) delivers the classic bakery profile, pipes firm decorative swirls, holds up well under a warm Biscoff drip, and showcases pure caramelised biscuit flavour. Cream cheese frosting tastes slightly tangier and less sweet, though it is softer and needs chilling before adding a drip.',
      hi: 'दोनों ही अच्छे लगते हैं, यह आपकी पसंद पर निर्भर करता है। इस रेसिपी में दी गई बिस्कॉफ बटरक्रीम क्लासिक बेकरी स्वाद देती है, पाइपिंग स्वर्ल्स अच्छे से टिकाती है और गुनगुने ड्रिप को संभाल लेती है। क्रीम चीज़ फ्रॉस्टिंग हल्की खट्टी और कम मीठी होती है, लेकिन थोड़ी ज़्यादा नरम रहती है।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'How long does homemade Lotus Biscoff cake stay fresh in the fridge?',
      hi: 'होममेड लोटस बिस्कॉफ केक फ्रिज में कितने दिनों तक ताज़ा रहता है?',
    },
    answer: {
      en: 'Stored in a clean, covered airtight container or cake box, the frosted Biscoff cake stays fresh in the refrigerator for 4 to 5 days. Because buttercream firms up when chilled and milk or cream is in the frosting, keep it refrigerated and let individual slices sit at room temperature for 25 to 30 minutes before eating for the softest sponge texture.',
      hi: 'साफ एयरटाइट कंटेनर या ढके केक बॉक्स में फ्रॉस्टेड बिस्कॉफ केक फ्रिज में 4 से 5 दिनों तक ताज़ा रहता है। फ्रिज में बटरक्रीम सख्त हो जाती है, इसलिए सबसे मुलायम टेक्सचर के लिए खाने से 25 से 30 मिनट पहले स्लाइस बाहर निकालकर रूम टेम्परेचर पर आने दें।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'Can I freeze Biscoff cake layers ahead of time?',
      hi: 'क्या मैं बिस्कॉफ केक की लेयर्स पहले से बनाकर फ्रीज़ कर सकता हूँ?',
    },
    answer: {
      en: 'Yes. Cool both baked sponge layers completely, wrap each one tightly in plastic wrap followed by a layer of aluminium foil, and freeze flat for up to 2 months. Thaw the wrapped layers overnight in the refrigerator, then assemble with freshly whipped Biscoff buttercream, warm spread drip, and crisp biscuit toppings.',
      hi: 'हाँ। दोनों बेक की गई स्पंज लेयर्स को पूरी तरह ठंडा करके पहले क्लिंग फिल्म और फिर एल्युमिनियम फॉयल में कसकर लपेटकर 2 महीने तक फ्रीज़ किया जा सकता है। उपयोग से एक रात पहले फ्रिज में थॉ करें और ताज़ा बटरक्रीम व बिस्किट से सजाएं।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'What can I substitute if I do not have Lotus Biscoff spread?',
      hi: 'अगर मेरे पास लोटस बिस्कॉफ स्प्रेड न हो, तो इसकी जगह क्या इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'Any store-bought speculoos cookie butter works as a direct 1:1 substitute. You can also make a quick homemade cookie butter by blending 200 g finely crushed caramelised spiced biscuits with 55 g melted unsalted butter, 60 ml warm milk, 1 tablespoon brown sugar, and a pinch of cinnamon until smooth and creamy.',
      hi: 'किसी भी ब्रांड का स्पेक्युलोस कुकी बटर 1:1 अनुपात में सीधे इस्तेमाल किया जा सकता है। इसके अलावा आप 200 ग्राम बारीक पिसे कैरामेल स्पाइस्ड बिस्किट को 55 ग्राम पिघले अनसॉल्टेड मक्खन, 60 मि.ली. गुनगुने दूध, 1 बड़े चम्मच ब्राउन शुगर और चुटकी भर दालचीनी के साथ ब्लेंड करके होममेड कुकी बटर भी बना सकते हैं।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'How do you make Biscoff cake taste just like a bakery cake at home?',
      hi: 'घर पर बिस्कॉफ केक को बिल्कुल बेकरी केक जैसा स्वादिष्ट कैसे बनाएं?',
    },
    answer: {
      en: 'Layer the Biscoff flavour into every component instead of relying only on the topping: fold finely ground biscuit crumbs and smooth Biscoff spread into a butter-and-oil sponge, balance the buttercream with a pinch of fine salt so it tastes rich rather than sugary, drizzle slightly warmed Biscoff spread over the middle layer and top, and add crisp crushed biscuits right before serving.',
      hi: 'सिर्फ टॉपिंग पर निर्भर रहने के बजाय हर लेयर में बिस्कॉफ का स्वाद जोड़ें: मक्खन-तेल वाले स्पंज में बारीक बिस्किट क्रम्ब्स और स्मूद बिस्कॉफ स्प्रेड मिलाएं, बटरक्रीम में चुटकी भर नमक डालकर मिठास संतुलित करें, बीच की लेयर और ऊपर हल्का गुनगुना बिस्कॉफ स्प्रेड डालें और परोसने के समय कुरकुरे बिस्किट सजाएं।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'Which biscuits can I use instead of Lotus Biscoff biscuits?',
      hi: 'लोटस बिस्कॉफ बिस्किट की जगह मैं कौन-से बिस्किट इस्तेमाल कर सकता हूँ?',
    },
    answer: {
      en: 'Speculoos biscuits from other bakery brands are the closest match. If those are hard to find locally, crisp caramelised biscuits, cinnamon gingersnaps, or a mix of plain digestive biscuits tossed with ¼ teaspoon ground cinnamon and a pinch of nutmeg give a warm, spiced crunch that pairs naturally with the sponge and frosting.',
      hi: 'अन्य ब्रांड के स्पेक्युलोस बिस्किट सबसे करीबी विकल्प हैं। अगर वे न मिलें, तो कुरकुरे कैरामेल बिस्किट, दालचीनी वाले जिंजरस्नैप, या फिर ¼ छोटा चम्मच दालचीनी व चुटकी भर जायफल के साथ क्रश किए गए डाइजेस्टिव बिस्किट भी बढ़िया विकल्प हैं।',
    },
  },
];

export interface BiscoffRelatedCake {
  title: BilingualText;
  path: string;
  image: string;
  subcategory: BilingualText;
  summary: BilingualText;
  prepText: BilingualText;
  difficulty: BilingualText;
}

export const BISCOFF_RELATED_CAKES: BiscoffRelatedCake[] = [
  {
    title: {en: CHOC_COOKIES_BUTTER_CAKE_META.title, hi: CHOC_COOKIES_BUTTER_CAKE_META.titleHi},
    path: CHOC_COOKIES_BUTTER_CAKE_PATH,
    image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero,
    subcategory: {en: 'Oreo and Cookies Cakes', hi: 'ओरियो और कुकीज़ केक'},
    summary: {
      en: CHOC_COOKIES_BUTTER_CAKE_META.shortSummary,
      hi: 'हल्के क्रिस्पी किनारों, मुलायम चॉकलेट क्रम्ब और कुकी टुकड़ों के साथ बेकरी-स्टाइल बटर केक।',
    },
    prepText: {
      en: `${CHOC_COOKIES_BUTTER_CAKE_META.totalMinutes} mins`,
      hi: `${CHOC_COOKIES_BUTTER_CAKE_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: THREE_ING_OREO_META.title, hi: '3-सामग्री ओरियो केक रेसिपी'},
    path: THREE_ING_OREO_PATH,
    image: THREE_ING_OREO_IMAGES.hero,
    subcategory: {en: 'Oreo and Cookies Cakes', hi: 'ओरियो और कुकीज़ केक'},
    summary: {
      en: THREE_ING_OREO_META.shortSummary,
      hi: 'सिर्फ 3 आसान सामग्री से बनने वाला सॉफ्ट और चॉकलेटी ओरियो केक।',
    },
    prepText: {
      en: `${THREE_ING_OREO_META.totalMinutes} mins`,
      hi: `${THREE_ING_OREO_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: EASY_3ING_CHOC_META.title, hi: 'आसान 3-सामग्री चॉकलेट केक'},
    path: EASY_3ING_CHOC_PATH,
    image: EASY_3ING_CHOC_IMAGES.hero,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    summary: {
      en: EASY_3ING_CHOC_META.shortSummary,
      hi: 'बिना झंझट सिर्फ 3 सामग्री से बनने वाला मुलायम चॉकलेट केक।',
    },
    prepText: {
      en: `${EASY_3ING_CHOC_META.totalMinutes} mins`,
      hi: `${EASY_3ING_CHOC_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: GANACHE_CAKE_META.title, hi: 'चॉकलेट गनाश केक रेसिपी'},
    path: GANACHE_CAKE_PATH,
    image: GANACHE_CAKE_IMAGES.hero,
    subcategory: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    summary: {
      en: GANACHE_CAKE_META.shortSummary,
      hi: 'सिल्की डार्क चॉकलेट गनाश और मुलायम स्पंज के साथ क्लासिक बेकरी केक।',
    },
    prepText: {
      en: `${GANACHE_CAKE_META.totalMinutes} mins`,
      hi: `${GANACHE_CAKE_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Medium', hi: 'मध्यम'},
  },
  {
    title: {en: MOIST_VANILLA_META.title, hi: 'मॉइस्ट वनीला केक रेसिपी'},
    path: MOIST_VANILLA_PATH,
    image: MOIST_VANILLA_IMAGES.hero,
    subcategory: {en: 'Vanilla Cakes', hi: 'वनीला केक'},
    summary: {
      en: MOIST_VANILLA_META.shortSummary,
      hi: 'बटर और वनीला की खुशबू वाला नरम, जालीदार होममेड वनीला स्पंज केक।',
    },
    prepText: {
      en: `${MOIST_VANILLA_META.totalMinutes} mins`,
      hi: `${MOIST_VANILLA_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: RED_VELVET_META.title, hi: 'रेड वेल्वेट केक रेसिपी'},
    path: RED_VELVET_PATH,
    image: RED_VELVET_IMAGES.hero,
    subcategory: {en: 'Red Velvet Cakes', hi: 'रेड वेल्वेट केक'},
    summary: {
      en: RED_VELVET_META.shortSummary,
      hi: 'मुलायम कोको स्पंज और क्रीमी फ्रॉस्टिंग के साथ क्लासिक रेड वेल्वेट लेयर केक।',
    },
    prepText: {
      en: `${RED_VELVET_META.totalMinutes} mins`,
      hi: `${RED_VELVET_META.totalMinutes} मिनट`,
    },
    difficulty: {en: 'Medium', hi: 'मध्यम'},
  },
];
