import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {OFFICIAL_AUTHOR} from './author';
import {BATATA_POHA_IMAGES, BATATA_POHA_META, BATATA_POHA_PATH} from './batataPohaArticle';
import {CLOUD_SOFT_IDLI_IMAGES, CLOUD_SOFT_IDLI_META, CLOUD_SOFT_IDLI_PATH} from './cloudSoftIdliArticle';
import {KANCHIPURAM_IDLI_IMAGES, KANCHIPURAM_IDLI_META, KANCHIPURAM_IDLI_PATH} from './kanchipuramIdliArticle';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import type {Recipe} from './recipes';

export type IndoriPohaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const INDORI_POHA_SLUG = 'indori-poha-recipe';
export const INDORI_POHA_PATH =
  '/recipes/category/breakfast/indian-breakfast-recipes/indori-poha-recipe';

export const INDORI_POHA_IMAGES = {
  hero: '/src/assets/images/indori_poha_hero_1798897329374.jpg',
  ingredients: '/src/assets/images/indori_poha_ingredients_1798897328683.jpg',
  stepRinse: '/src/assets/images/indori_poha_rinse_season_1798897331454.jpg',
  stepTemper: '/src/assets/images/indori_poha_saunf_tempering_1798897329769.jpg',
  stepSteam: '/src/assets/images/indori_poha_steaming_1798897331562.jpg',
  stepGarnish: '/src/assets/images/indori_poha_garnished_1798897333137.jpg',
} as const;

export const INDORI_POHA_META = {
  slug: INDORI_POHA_SLUG,
  path: INDORI_POHA_PATH,
  title: 'Indori Poha Recipe – Easy & Authentic Street Style',
  titleHi: 'इंदौरी पोहा रेसिपी – आसान और ऑथेंटिक स्ट्रीट स्टाइल',
  seoTitle: 'Indori Poha Recipe – Easy & Authentic Street Style | CRAVE & COOK',
  seoTitleHi: 'इंदौरी पोहा रेसिपी – आसान और ऑथेंटिक स्ट्रीट स्टाइल | CRAVE & COOK',
  metaDescription:
    'Make soft, fluffy, gently steamed Indori Poha at home with fennel seeds, mustard seeds, Ratlami sev, roasted peanuts, pomegranate, chopped onion, lemon, and Jeeravan masala.',
  metaDescriptionHi:
    'घर पर भाप में पका नरम, खिला-खिला इंदौरी पोहा बनाएं—सौंफ के खुशबूदार तड़के, रतलामी सेव, भुनी मूंगफली, अनार के दाने, बारीक कटे प्याज़, नींबू और जीरावन मसाला के साथ।',
  shortSummary:
    'Steamed over boiling water rather than pan-fried, this authentic street-style Indori Poha stays soft, airy, gently sweet, and fragrant with fennel seeds—finished with crunchy Ratlami sev, peanuts, raw onions, pomegranate pearls, lemon juice, and Jeeravan masala.',
  shortSummaryHi:
    'कढ़ाई में भूनने के बजाय उबलते पानी के ऊपर भाप में पकाया गया ऑथेंटिक इंदौरी पोहा—हल्का मीठा, सौंफ की खुशबू से भरपूर और मुलायम, जिसे परोसते समय रतलामी सेव, भुनी मूंगफली, कच्चे प्याज़, अनार, नींबू और जीरावन मसाला से सजाया जाता है।',
  primaryKeyword: 'Indori Poha Recipe',
  secondaryKeywords: [
    'Authentic Indori Poha',
    'Street Style Indori Poha',
    'Steamed Indori Poha',
    'Indori Poha with Jeeravan Masala',
    'Indori Poha with Ratlami Sev',
    'Madhya Pradesh Breakfast Recipe',
    'Indian Breakfast Poha',
  ],
  categoryName: 'Breakfast Recipes',
  categoryNameHi: 'ब्रेकफास्ट रेसिपीज़',
  categorySlug: 'breakfast',
  subcategoryName: 'Indian Breakfast Recipes',
  subcategoryNameHi: 'इंडियन ब्रेकफास्ट रेसिपीज़',
  subcategorySlug: 'indian-breakfast-recipes',
  cuisine: 'Indian · Indori (Madhya Pradesh)',
  cuisineHi: 'भारतीय · इंदौरी (मध्य प्रदेश)',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietaryLabel: 'Vegetarian · Vegan',
  dietaryLabelHi: 'शाकाहारी · वीगन',
  cookingMethod: 'Gentle Stovetop Steaming over Boiling Water',
  cookingMethodHi: 'उबलते पानी के ऊपर भाप में पकाना (स्टीमिंग)',
  /**
   * Realistic, non-overlapping timing breakdown matching the complete recipe:
   * - Prep & Rest Time: 15 mins (2 mins rinsing thick poha 2–3 times + 12 mins draining/resting
   *   inside the required 10–15 min rest window while chopping onion, green chillies, coriander,
   *   squeezing lemon & arranging garnishes + 1 min pre-seasoning with turmeric, sugar & salt).
   * - Cook & Steam Time: 10 mins (~2–3 mins low-heat mustard & saunf tempering and folding +
   *   bringing 2 cups of water to a steady boil and steaming covered for 5–7 mins + fluffing).
   * - Total Time: 25 mins (15 mins prep & rest + 10 mins cook & steam).
   */
  prepMinutes: 15,
  cookMinutes: 10,
  totalMinutes: 25,
  timingNote: {
    en: 'Prep & rest takes 15 minutes (chop onions, chillies, coriander, and arrange toppings while the rinsed poha drains and rests for 10–15 minutes), followed by 10 minutes of tempering and gentle steaming—25 minutes total.',
    hi: 'तैयारी व रेस्ट में 15 मिनट लगते हैं (धुले पोहे को 10–15 मिनट छानकर रेस्ट देते समय प्याज़, हरी मिर्च, धनिया काटें और टॉपिंग्स सजा लें), फिर 10 मिनट तड़का व भाप में पकाने के साथ कुल 25 मिनट लगते हैं।',
  },
  baseServings: 4,
  minServings: 1,
  maxServings: 20,
  authorName: OFFICIAL_AUTHOR.name,
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  heroAlt: {
    en: 'Wide 16:9 photograph of a single ceramic bowl of authentic steamed Indori Poha with fluffy pale-yellow flattened rice flakes, whole fennel seeds, crunchy Ratlami sev, roasted peanuts, finely chopped raw red onion, ruby pomegranate pearls, fresh coriander, and Jeeravan masala.',
    hi: 'सेरामिक बाउल में परोसे गए भाप में पके खिले-खिले इंदौरी पोहे की 16:9 तस्वीर—सौंफ, कुरकुरी रतलामी सेव, भुनी मूंगफली, बारीक कटा लाल प्याज़, अनार के दाने, ताज़ा हरा धनिया और जीरावन मसाला के साथ।',
  },
  ingredientsAlt: {
    en: 'Overhead view of Indori Poha ingredients in small prep bowls: dry thick white poha, whole fennel seeds, black mustard seeds, fresh curry leaves, chopped green chillies, turmeric, sugar, salt, Ratlami sev, roasted peanuts, diced red onion, pomegranate pearls, coriander, lemon halves, and Jeeravan masala.',
    hi: 'इंदौरी पोहा की सभी सामग्री—सूखा मोटा पोहा, सौंफ, राई, ताज़ा करी पत्ता, हरी मिर्च, हल्दी, चीनी, नमक, रतलामी सेव, भुनी मूंगफली, बारीक कटा प्याज़, अनार के दाने, हरा धनिया, नींबू और जीरावन मसाला।',
  },
} as const;

/**
 * "About This Recipe" wording preserved in its original personal voice,
 * with only the total recipe timing aligned to the verified 25-minute total.
 */
export const INDORI_POHA_ABOUT = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'Soft, fluffy, slightly sweet, and gently tangy—Indori Poha is one of India’s most loved street-style breakfasts. Unlike regular pan-tossed Kanda or Batata Poha, this version is gently steamed over boiling water, which gives every flake a light, moist texture that melts in your mouth without turning dry or mushy. The subtle aroma of fennel seeds (saunf) makes it stand out right from the first bite.',
      hi: 'मुलायम, खिला-खिला, हल्का मीठा और हल्का खट्टा—इंदौरी पोहा भारत के सबसे पसंदीदा स्ट्रीट-स्टाइल नाश्तों में से एक है। कढ़ाई में भूनकर बनाए जाने वाले कांदा या बटाटा पोहे के विपरीत, इसे उबलते पानी के ऊपर धीमी भाप में पकाया जाता है, जिससे हर दाना हल्का, नम और मुंह में घुल जाने वाला बनता है—न सूखा, न चिपचिपा। सौंफ की भीनी खुशबू इसे पहले ही निवाले से खास बना देती है।',
    },
    {
      en: 'Ready in about 25 minutes, this easy homemade recipe brings the authentic taste of Indore straight to your kitchen. Topped with crunchy Ratlami sev, roasted peanuts, fresh pomegranate pearls, finely chopped onions, a squeeze of lemon juice, and a pinch of Jeeravan masala, it makes a comforting morning meal that pairs wonderfully with a hot cup of chai—or even jalebi if you want the full street-style experience.',
      hi: 'लगभग 25 मिनट में तैयार होने वाली यह आसान होममेड रेसिपी इंदौर का असली स्वाद सीधे आपकी रसोई तक ले आती है। कुरकुरी रतलामी सेव, भुनी मूंगफली, ताज़े अनार के दाने, बारीक कटे प्याज़, नींबू के रस और चुटकी भर जीरावन मसाले के साथ सजा यह नाश्ता गरमागरम चाय—या पूरे स्ट्रीट-स्टाइल अनुभव के लिए जलेबी—के साथ लाजवाब लगता है।',
    },
  ] as readonly BilingualText[],
} as const;

export interface IndoriPohaQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const INDORI_POHA_QUICK_JUMP: IndoriPohaQuickJumpItem[] = [
  {id: 'serving-calculator', label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'}, iconKey: 'calculator'},
  {id: 'grams-converter', label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'}, iconKey: 'scale'},
  {id: 'ingredients', label: {en: 'Ingredients', hi: 'सामग्री'}, iconKey: 'list'},
  {id: 'recipe-steps', label: {en: 'Recipe', hi: 'रेसिपी विधि'}, iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: {en: 'Nutrition & Calorie Calculator', hi: 'पोषण व कैलोरी कैलकुलेटर'}, iconKey: 'nutrition'},
];

export type IndoriIngredientGroupKey = 'poha' | 'tempering' | 'garnish';

export interface IndoriPohaIngredient {
  id: string;
  group: IndoriIngredientGroupKey;
  name: BilingualText;
  baseAmount: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'leaves' | 'chillies';
  gramsEquivalent: number;
  cupEquivalent?: number;
  note?: BilingualText;
}

export const INDORI_INGREDIENT_GROUPS: Array<{
  key: IndoriIngredientGroupKey;
  label: BilingualText;
}> = [
  {key: 'poha', label: {en: 'Poha & Pre-Steam Seasoning', hi: 'पोहा और स्टीम से पहले की सीज़निंग'}},
  {key: 'tempering', label: {en: 'Low-Heat Saunf & Mustard Tempering', hi: 'धीमी आंच का सौंफ-राई तड़का'}},
  {key: 'garnish', label: {en: 'Street-Style Garnishes (Add Right Before Serving)', hi: 'स्ट्रीट-स्टाइल गार्निश (परोसने से ठीक पहले डालें)'}},
];

/**
 * Culinary-developed Indori Poha formulation for 4 servings:
 * 200 g (2 US cups) thick white poha + pre-steam seasoning (turmeric, sugar, salt)
 * + fragrant low-heat fennel & mustard tempering + authentic Indori toppings added at serving.
 */
export const INDORI_POHA_INGREDIENTS: IndoriPohaIngredient[] = [
  {
    id: 'thick-poha',
    group: 'poha',
    name: {en: 'Thick white poha (jada / medium-thick flattened rice)', hi: 'मोटा सफेद पोहा (जाड़ा पोहा)'},
    baseAmount: 200,
    unit: 'g',
    gramsEquivalent: 200,
    cupEquivalent: 2,
    note: {en: 'Use thick flakes only; thin poha turns sticky when steamed', hi: 'केवल मोटा पोहा लें; पतला पोहा चिपचिपा हो जाता है'},
  },
  {
    id: 'turmeric',
    group: 'poha',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseAmount: 0.5,
    unit: 'tsp',
    gramsEquivalent: 1.5,
    note: {en: 'Mixed into damp poha before steaming for a soft pale-yellow hue', hi: 'हल्के पीले रंग के लिए स्टीम से पहले नम पोहे में मिलाएं'},
  },
  {
    id: 'sugar',
    group: 'poha',
    name: {en: 'Granulated sugar', hi: 'दानेदार चीनी'},
    baseAmount: 2,
    unit: 'tsp',
    gramsEquivalent: 8,
    note: {en: 'Gives authentic subtle Indori sweetness; reduce or skip if preferred', hi: 'असली हल्की इंदौरी मिठास के लिए; चाहें तो कम कर सकते हैं'},
  },
  {
    id: 'salt',
    group: 'poha',
    name: {en: 'Salt', hi: 'नमक'},
    baseAmount: 0.75,
    unit: 'tsp',
    gramsEquivalent: 4.5,
    note: {en: 'Or to taste; tossed into damp poha before steaming', hi: 'स्वादानुसार; स्टीम से पहले नम पोहे में मिलाएं'},
  },
  {
    id: 'oil',
    group: 'tempering',
    name: {en: 'Neutral vegetable oil or peanut oil', hi: 'मूंगफली या रिफाइंड कुकिंग ऑयल'},
    baseAmount: 1.5,
    unit: 'tbsp',
    gramsEquivalent: 20.5,
    note: {en: '22.5 ml — just enough to bloom mustard and fennel seeds cleanly', hi: '22.5 मि.ली. — राई और सौंफ के खुशबूदार तड़के के लिए'},
  },
  {
    id: 'mustard-seeds',
    group: 'tempering',
    name: {en: 'Black mustard seeds (rai)', hi: 'राई (काली सरसों के दाने)'},
    baseAmount: 0.75,
    unit: 'tsp',
    gramsEquivalent: 3,
  },
  {
    id: 'fennel-seeds',
    group: 'tempering',
    name: {en: 'Whole fennel seeds (saunf)', hi: 'साबुत सौंफ'},
    baseAmount: 1.5,
    unit: 'tsp',
    gramsEquivalent: 4.5,
    note: {en: 'Keep flame low so fennel turns aromatic without burning', hi: 'आंच धीमी रखें ताकि सौंफ जले बिना सुगंधित हो'},
  },
  {
    id: 'curry-leaves',
    group: 'tempering',
    name: {en: 'Fresh curry leaves (kadi patta)', hi: 'ताज़ा करी पत्ता'},
    baseAmount: 10,
    unit: 'leaves',
    gramsEquivalent: 2,
    note: {en: 'Patted dry to reduce oil splatter', hi: 'धोकर हल्का पोंछ लें'},
  },
  {
    id: 'green-chillies',
    group: 'tempering',
    name: {en: 'Fresh green chillies (finely chopped or slit)', hi: 'ताज़ी हरी मिर्च (बारीक कटी या चीरा लगी)'},
    baseAmount: 2,
    unit: 'chillies',
    gramsEquivalent: 6,
    note: {en: 'Adjust to your spice preference', hi: 'तीखेपन के अनुसार कम-ज़्यादा करें'},
  },
  {
    id: 'ratlami-sev',
    group: 'garnish',
    name: {en: 'Ratlami sev (spiced chickpea-flour sev)', hi: 'रतलामी सेव'},
    baseAmount: 60,
    unit: 'g',
    gramsEquivalent: 60,
    cupEquivalent: 0.75,
    note: {en: 'Signature Indori crunch—add right before serving', hi: 'असली इंदौरी क्रंच—परोसने से ठीक पहले डालें'},
  },
  {
    id: 'roasted-peanuts',
    group: 'garnish',
    name: {en: 'Crunchy roasted peanuts', hi: 'भुनी हुई कुरकुरी मूंगफली'},
    baseAmount: 40,
    unit: 'g',
    gramsEquivalent: 40,
    cupEquivalent: 0.25,
    note: {en: 'Dry-roasted or lightly oil-roasted unsalted peanuts', hi: 'ड्राई-रोस्टेड या हल्की भुनी मूंगफली'},
  },
  {
    id: 'red-onion',
    group: 'garnish',
    name: {en: 'Finely chopped raw red onion', hi: 'बारीक कटा कच्चा लाल प्याज़'},
    baseAmount: 60,
    unit: 'g',
    gramsEquivalent: 60,
    cupEquivalent: 0.5,
    note: {en: '1 small onion; omit for a no-onion, no-garlic version', hi: '1 छोटा प्याज़; बिना प्याज़-लहसुन के लिए स्किप करें'},
  },
  {
    id: 'pomegranate',
    group: 'garnish',
    name: {en: 'Fresh pomegranate pearls (anar dana)', hi: 'ताज़े अनार के दाने'},
    baseAmount: 50,
    unit: 'g',
    gramsEquivalent: 50,
    cupEquivalent: 0.33,
  },
  {
    id: 'coriander',
    group: 'garnish',
    name: {en: 'Fresh coriander leaves (finely chopped)', hi: 'ताज़ा हरा धनिया (बारीक कटा)'},
    baseAmount: 16,
    unit: 'g',
    gramsEquivalent: 16,
    cupEquivalent: 0.25,
  },
  {
    id: 'lemon-juice',
    group: 'garnish',
    name: {en: 'Fresh lemon juice', hi: 'ताज़ा नींबू का रस'},
    baseAmount: 2,
    unit: 'tbsp',
    gramsEquivalent: 30,
    note: {en: '30 ml — fold 1 tbsp into steamed poha and squeeze 1 tbsp over bowls', hi: '30 मि.ली. — आधा भाप के बाद मिलाएं और आधा परोसते समय निचोड़ें'},
  },
  {
    id: 'jeeravan',
    group: 'garnish',
    name: {en: 'Indori Jeeravan masala', hi: 'इंदौरी जीरावन मसाला'},
    baseAmount: 1.5,
    unit: 'tsp',
    gramsEquivalent: 4.5,
    note: {en: 'Sprinkled generously on top right before eating', hi: 'परोसने से ठीक पहले ऊपर से छिड़कें'},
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

export function formatScaledIndoriPohaQuantity(
  ing: IndoriPohaIngredient,
  servings: number,
  lang: IndoriPohaLang,
): string {
  const ratio = servings / INDORI_POHA_META.baseServings;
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
    return `${Math.round(scaled)} ml`;
  }

  if (ing.unit === 'tsp') {
    const str = formatCleanFraction(scaled);
    return lang === 'hi' ? `${str} छोटा चम्मच` : `${str} tsp`;
  }

  if (ing.unit === 'tbsp') {
    const str = formatCleanFraction(scaled);
    return lang === 'hi' ? `${str} बड़ा चम्मच` : `${str} tbsp`;
  }

  if (ing.unit === 'leaves') {
    const count = Math.max(1, Math.round(scaled));
    return lang === 'hi' ? `${count} पत्ते` : `${count} ${count === 1 ? 'leaf' : 'leaves'}`;
  }

  if (ing.unit === 'chillies') {
    const str = formatCleanFraction(scaled);
    return lang === 'hi' ? `${str} हरी मिर्च` : `${str} ${scaled <= 1.05 ? 'chilli' : 'chillies'}`;
  }

  return `${Math.round(scaled)}`;
}

export interface IndoriEquipmentItem {
  name: BilingualText;
  detail: BilingualText;
  iconKey: 'bowl' | 'strainer' | 'kadhai' | 'steamer' | 'spatula';
}

export const INDORI_POHA_EQUIPMENT: IndoriEquipmentItem[] = [
  {
    name: {en: 'Strainer or Colander', hi: 'छलनी या कोलैंडर'},
    detail: {en: 'For rinsing thick poha 2–3 times and draining completely', hi: 'मोटे पोहे को 2–3 बार धोकर पानी पूरी तरह निथारने के लिए'},
    iconKey: 'strainer',
  },
  {
    name: {en: 'Mixing Bowl', hi: 'मिक्सिंग बाउल'},
    detail: {en: 'For tossing drained poha gently with turmeric, salt, and sugar', hi: 'छने हुए पोहे में हल्दी, नमक और चीनी हल्के से मिलाने के लिए'},
    iconKey: 'bowl',
  },
  {
    name: {en: 'Wide Kadhai or Deep Pot with Lid', hi: 'ढक्कन वाली चौड़ी कढ़ाई या गहरा पतीला'},
    detail: {en: 'Used for tempering and holding simmering water for steaming', hi: 'तड़के और भाप बनाने के लिए उबलते पानी हेतु'},
    iconKey: 'kadhai',
  },
  {
    name: {en: 'Steamer Basket or Metal Colander', hi: 'स्टीमर बास्केट या स्टील की छलनी'},
    detail: {en: 'Rests over boiling water without touching it so poha steams gently', hi: 'उबलते पानी के ऊपर रखकर पोहे को नरम भाप देने के लिए'},
    iconKey: 'steamer',
  },
  {
    name: {en: 'Flat Spoon or Spatula', hi: 'चपटा चम्मच या स्पैचुला'},
    detail: {en: 'Lifts and fluffs steamed poha without breaking the soft flakes', hi: 'मुलायम पोहे के दानों को बिना तोड़े हल्के हाथ से मिलाने के लिए'},
    iconKey: 'spatula',
  },
];

export interface IndoriPohaStep {
  stepNumber: number;
  title: BilingualText;
  timingBadge: BilingualText;
  instruction: BilingualText;
  cue: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
}

export const INDORI_POHA_STEPS: IndoriPohaStep[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Rinse Thick Poha, Drain & Pre-Season with Turmeric, Sugar and Salt',
      hi: 'मोटा पोहा धोकर छानें और हल्दी, चीनी व नमक से सीज़न करें',
    },
    timingBadge: {en: '10–15 mins rest · No heat', hi: '10–15 मिनट रेस्ट · बिना आंच'},
    instruction: {
      en: 'Place 200 g (2 cups) thick poha in a strainer and rinse gently 2–3 times under cool water—never soak. Drain well and rest 10–15 minutes while chopping onion, chillies, and coriander. Transfer damp flakes to a bowl and gently toss with ½ tsp turmeric, 2 tsp sugar, and ¾ tsp salt.',
      hi: '200 ग्राम (2 कप) मोटे पोहे को छलनी में 2–3 बार हल्के से धोएं—भिगोएं नहीं। पानी अच्छी तरह निथारकर 10–15 मिनट रेस्ट दें और इसी बीच प्याज़, मिर्च व धनिया काट लें। नम पोहे को बाउल में निकालकर ½ छोटा चम्मच हल्दी, 2 छोटे चम्मच चीनी और ¾ छोटा चम्मच नमक हल्के हाथ से मिलाएं।',
    },
    cue: {
      en: 'Visual cue: Flakes should feel moist, soft, and separated—never mushy or clumped.',
      hi: 'पहचान: दाने नम, मुलायम और अलग-अलग दिखने चाहिए—बिल्कुल चिपचिपे नहीं।',
    },
    image: INDORI_POHA_IMAGES.stepRinse,
    imageAlt: {
      en: 'Freshly rinsed thick poha draining in a metal strainer beside a ceramic mixing bowl of damp poha tossed evenly with yellow turmeric, sugar, and salt.',
      hi: 'स्टील की छलनी में छनता मोटा पोहा और पास के बाउल में हल्दी, चीनी व नमक से सीज़न किया नम पोहा।',
    },
    imageCaption: {
      en: 'Rinsed thick poha drained thoroughly and pre-seasoned evenly before steaming.',
      hi: 'अच्छी तरह छना और हल्दी, चीनी व नमक से पहले से सीज़न किया हुआ मोटा पोहा।',
    },
  },
  {
    stepNumber: 2,
    title: {
      en: 'Temper Mustard & Fennel Seeds on Low Heat and Fold into Poha',
      hi: 'धीमी आंच पर राई-सौंफ का तड़का तैयार कर पोहे में मिलाएं',
    },
    timingBadge: {en: '2 mins · Low heat', hi: '2 मिनट · धीमी आंच'},
    instruction: {
      en: 'Heat 1½ tbsp oil in a kadhai over medium-low heat. Add ¾ tsp mustard seeds to splutter, then drop the flame to low and add 1½ tsp fennel seeds (saunf), 10 curry leaves, and 2 chopped green chillies for 20–30 seconds until fragrant. Turn off heat and gently fold the warm tempering into the seasoned poha.',
      hi: 'कढ़ाई में मध्यम-धीमी आंच पर 1½ बड़ा चम्मच तेल गरम करें। ¾ छोटा चम्मच राई तड़काएं, फिर आंच बिल्कुल धीमी कर 1½ छोटा चम्मच सौंफ, 10 करी पत्ते और 2 कटी हरी मिर्च डालकर 20–30 सेकंड खुशबू आने तक भूनें। गैस बंद कर इस गुनगुने तड़के को सीज़न किए पोहे में हल्के हाथ से मिला दें।',
    },
    cue: {
      en: 'Aroma cue: Keep heat low so fennel seeds turn sweet and fragrant, never dark or bitter.',
      hi: 'खुशबू संकेत: आंच धीमी रखें ताकि सौंफ जले बिना मीठी खुशबू छोड़े।',
    },
    image: INDORI_POHA_IMAGES.stepTemper,
    imageAlt: {
      en: 'Indian stainless steel kadhai on a burner holding shimmering oil with whole green fennel seeds, popped black mustard seeds, fresh curry leaves, and chopped green chillies beside a bowl of yellow seasoned poha.',
      hi: 'कढ़ाई में धीमी आंच पर तड़कते राई, हरी सौंफ, करी पत्ते और हरी मिर्च का तड़का, पास में हल्दी लगा पोहा।',
    },
    imageCaption: {
      en: 'Low-heat saunf and mustard tempering keeps the fennel green, sweet, and aromatic.',
      hi: 'धीमी आंच का सौंफ-राई तड़का बिना जले असली इंदौरी सुगंध देता है।',
    },
  },
  {
    stepNumber: 3,
    title: {
      en: 'Steam the Tempered Poha Covered Over Boiling Water',
      hi: 'तड़के वाले पोहे को उबलते पानी के ऊपर ढककर भाप दें',
    },
    timingBadge: {en: '5–7 mins · Medium-low steam', hi: '5–7 मिनट · मध्यम-धीमी भाप'},
    instruction: {
      en: 'Bring 2 cups of water to a steady boil in a wide kadhai or steamer pot. Place the tempered poha in a heatproof steamer basket or metal colander set snugly above the water (water must not touch the poha). Cover tightly and steam on medium-low heat for 5–7 minutes until piping hot and cloud-soft.',
      hi: 'चौड़ी कढ़ाई या स्टीमर में 2 कप पानी उबालें। तड़का मिला पोहा स्टीमर बास्केट या स्टील की छलनी में रखकर उबलते पानी के ऊपर सेट करें (पानी पोहे को न छुए)। कसकर ढक्कन लगाएं और मध्यम-धीमी आंच पर 5–7 मिनट तक भाप में पकाएं जब तक पोहा गरमागरम और रुई जैसा नरम न हो जाए।',
    },
    cue: {
      en: 'Texture cue: Lift the lid carefully—each flake should look plumper, airy, and steaming hot.',
      hi: 'टेक्सचर संकेत: ढक्कन हटाते ही भाप उठती हुई और हर दाना फूला हुआ व मुलायम दिखना चाहिए।',
    },
    image: INDORI_POHA_IMAGES.stepSteam,
    imageAlt: {
      en: 'Fluffy pale-yellow Indori Poha with fennel seeds and curry leaves steaming inside a perforated stainless steel steamer basket over a wide kadhai of simmering water.',
      hi: 'कढ़ाई में उबलते पानी के ऊपर स्टील स्टीमर बास्केट में भाप से पकता नरम और खिला-खिला इंदौरी पोहा।',
    },
    imageCaption: {
      en: 'Gentle steaming over boiling water creates the signature soft, melt-in-mouth Indori texture.',
      hi: 'उबलते पानी पर धीमी भाप इंदौरी पोहे को उसका असली मुलायम व हल्का टेक्सचर देती है।',
    },
  },
  {
    stepNumber: 4,
    title: {
      en: 'Fluff, Fold in Lemon Juice & Top Fresh Right Before Serving',
      hi: 'हल्के से फ्लेक्स खोलें, नींबू मिलाएं और परोसते समय गार्निश करें',
    },
    timingBadge: {en: '1–2 mins · Heat off', hi: '1–2 मिनट · गैस बंद'},
    instruction: {
      en: 'Remove from steam, fluff gently with a spoon, and fold in 1 tbsp fresh lemon juice and half the chopped coriander. Spoon into bowls and top immediately with 60 g Ratlami sev, 40 g roasted peanuts, 60 g finely chopped raw onion, 50 g pomegranate pearls, remaining coriander, 1 tbsp lemon juice, and 1½ tsp Jeeravan masala.',
      hi: 'स्टीमर से उतारकर चम्मच से पोहा हल्के हाथ से खुला करें और 1 बड़ा चम्मच नींबू का रस व आधा हरा धनिया मिलाएं। बाउल में परोसें और तुरंत ऊपर से 60 ग्राम रतलामी सेव, 40 ग्राम भुनी मूंगफली, 60 ग्राम बारीक कटा कच्चा प्याज़, 50 ग्राम अनार के दाने, बचा धनिया, 1 बड़ा चम्मच नींबू रस और 1½ छोटा चम्मच जीरावन मसाला डालकर सर्व करें।',
    },
    cue: {
      en: 'Serving cue: Keep sev, peanuts, onions, pomegranate, and Jeeravan strictly on top right at serving time for crisp contrast.',
      hi: 'परोसने का संकेत: कुरकुरेपन के लिए सेव, मूंगफली, प्याज़, अनार और जीरावन बिल्कुल परोसने के समय ही डालें।',
    },
    image: INDORI_POHA_IMAGES.stepGarnish,
    imageAlt: {
      en: 'Two ceramic bowls of freshly steamed Indori Poha topped with crunchy Ratlami sev, roasted peanuts, raw diced red onion, ruby pomegranate pearls, chopped coriander, Jeeravan masala, and fresh lemon wedges.',
      hi: 'दो सेरामिक बाउल में गरमागरम इंदौरी पोहा—रतलामी सेव, भुनी मूंगफली, कटे प्याज़, अनार, धनिया, जीरावन और नींबू के टुकड़ों से सजा हुआ।',
    },
    imageCaption: {
      en: 'Serve piping hot immediately after adding the crunchy street-style toppings and Jeeravan masala.',
      hi: 'कुरकुरी रतलामी सेव, ताज़े अनार और जीरावन मसाला डालकर तुरंत गरमागरम परोसें।',
    },
  },
];

/**
 * Exact 6 supplied My Cooking Tips preserved verbatim under heading "My Cooking Tips".
 */
export const INDORI_POHA_TIPS = {
  heading: {
    en: 'My Cooking Tips',
    hi: 'मेरी कुकिंग टिप्स',
  },
  tips: [
    {
      en: 'Use thick poha: Thin flakes turn sticky; thick ones stay fluffy.',
      hi: 'मोटा पोहा इस्तेमाल करें: पतले दाने चिपचिपे हो जाते हैं; मोटे दाने खिले-खिले रहते हैं।',
    },
    {
      en: 'Rinse, don’t soak: Wash 2–3 times, drain well, and rest 10–15 mins.',
      hi: 'धोएं, भिगोएं नहीं: 2–3 बार धोएं, पानी अच्छी तरह निथारें और 10–15 मिनट रेस्ट दें।',
    },
    {
      en: 'Season before steaming: Mix salt, sugar, and turmeric into the damp poha first.',
      hi: 'स्टीम से पहले सीज़न करें: पहले ही नम पोहे में नमक, चीनी और हल्दी मिला लें।',
    },
    {
      en: 'Steam, don’t fry: Cover and steam for 5–7 mins over boiling water to keep it soft.',
      hi: 'भूनें नहीं, भाप दें: नरम रखने के लिए उबलते पानी के ऊपर ढककर 5–7 मिनट भाप में पकाएं।',
    },
    {
      en: 'Watch the saunf: Keep the heat low so the fennel seeds don’t burn.',
      hi: 'सौंफ का ध्यान रखें: आंच धीमी रखें ताकि सौंफ के दाने जलें नहीं।',
    },
    {
      en: 'Top at the end: Add sev, peanuts, onions, pomegranate, and jeeravan right before serving.',
      hi: 'अंत में टॉपिंग डालें: सेव, मूंगफली, प्याज़, अनार और जीरावन बिल्कुल परोसने से ठीक पहले डालें।',
    },
  ] as readonly BilingualText[],
} as const;

export const INDORI_POHA_STORAGE = {
  heading: {
    en: 'Storage & Safe Reheating',
    hi: 'स्टोरेज और सुरक्षित रीहीटिंग',
  },
  items: [
    {
      title: {en: 'Keep Toppings Separate', hi: 'टॉपिंग्स अलग रखें'},
      body: {
        en: 'Store only plain steamed poha—keep Ratlami sev, roasted peanuts, raw chopped onions, pomegranate pearls, and Jeeravan masala separate so the garnishes stay crisp and fresh.',
        hi: 'केवल सादा भाप में पका पोहा स्टोर करें—रतलामी सेव, भुनी मूंगफली, कटे प्याज़, अनार और जीरावन अलग रखें ताकि वे कुरकुरे और ताज़े बने रहें।',
      },
    },
    {
      title: {en: 'Safe Refrigeration', hi: 'सुरक्षित रेफ्रिजरेशन'},
      body: {
        en: 'Because cooked rice products are perishable at room temperature, cool leftover poha promptly and refrigerate in a clean, covered airtight container within 2 hours of cooking; consume promptly while fresh.',
        hi: 'चूंकि पके चावल से बने व्यंजन कमरे के तापमान पर जल्दी खराब हो सकते हैं, बचे हुए पोहे को ठंडा होते ही 2 घंटे के भीतर साफ एयरटाइट डिब्बे में फ्रिज में रखें और ताज़ा रहते ही उपयोग करें।',
      },
    },
    {
      title: {en: 'Steam-Reheat for Soft Flakes', hi: 'भाप से नरम रीहीटिंग'},
      body: {
        en: 'Sprinkle 1–2 teaspoons of water per serving over chilled poha and reheat covered over gentle steam for 2–3 minutes (or microwave covered for 45–60 seconds with a damp paper towel) until steaming hot throughout before adding fresh garnishes.',
        hi: 'ठंडे पोहे पर प्रति सर्विंग 1–2 छोटे चम्मच पानी छिड़कें और 2–3 मिनट ढककर हल्की भाप में (या माइक्रोवेव में ढककर 45–60 सेकंड) पूरी तरह गरम होने तक रीहीट करें, फिर ताज़ी टॉपिंग्स डालें।',
      },
    },
  ],
} as const;

export interface IndoriPohaNutrition {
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
 * Estimated per-serving nutritional values derived from USDA reference data
 * for the complete 4-serving Indori Poha formulation including Ratlami sev,
 * roasted peanuts, pomegranate, chopped onion, oil, and Jeeravan masala.
 */
const PER_SERVING_NUTRITION: IndoriPohaNutrition = {
  calories: 400,
  protein: 9.0,
  carbohydrates: 56.1,
  totalFat: 16.1,
  saturatedFat: 2.5,
  fibre: 4.5,
  sugar: 5.5,
  sodium: 645,
};

export function calculateIndoriPohaNutrition(servings: number): {
  perServing: IndoriPohaNutrition;
  totalBatch: IndoriPohaNutrition;
} {
  const safeServings = Math.max(1, Math.min(20, servings));
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return {
    perServing: PER_SERVING_NUTRITION,
    totalBatch: {
      calories: Math.round(PER_SERVING_NUTRITION.calories * safeServings),
      protein: round1(PER_SERVING_NUTRITION.protein * safeServings),
      carbohydrates: round1(PER_SERVING_NUTRITION.carbohydrates * safeServings),
      totalFat: round1(PER_SERVING_NUTRITION.totalFat * safeServings),
      saturatedFat: round1(PER_SERVING_NUTRITION.saturatedFat * safeServings),
      fibre: round1(PER_SERVING_NUTRITION.fibre * safeServings),
      sugar: round1(PER_SERVING_NUTRITION.sugar * safeServings),
      sodium: Math.round(PER_SERVING_NUTRITION.sodium * safeServings),
    },
  };
}

export interface IndoriPohaFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * Exactly the 11 supplied FAQ questions preserved verbatim (no 12th question).
 */
export const INDORI_POHA_FAQS: IndoriPohaFaq[] = [
  {
    id: 'faq-1',
    question: {
      en: 'What is the difference between Indori poha and Kanda poha?',
      hi: 'इंदौरी पोहा और कांदा पोहा में क्या अंतर है?',
    },
    answer: {
      en: 'Kanda poha is sautéed directly in a pan with cooked onions and mustard seeds, whereas Indori poha is gently steamed over boiling water for a softer, moister texture. Indori poha also features whole fennel seeds (saunf) in the tempering, a mild sweet-tangy balance, and raw finely chopped onions, Ratlami sev, pomegranate, and Jeeravan masala added on top at serving.',
      hi: 'कांदा पोहा कढ़ाई में भुने प्याज़ और राई के साथ सीधे पकाया जाता है, जबकि इंदौरी पोहा उबलते पानी के ऊपर भाप में पकाया जाता है जिससे यह अधिक नरम और हल्का बनता है। इंदौरी पोहे में सौंफ का तड़का, हल्का मीठा-खट्टा संतुलन और परोसते समय ऊपर से कच्चे प्याज़, रतलामी सेव, अनार व जीरावन मसाला इसकी खास पहचान हैं।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'What is Jeeravan masala, and what can I use as a substitute?',
      hi: 'जीरावन मसाला क्या है और इसके विकल्प के रूप में क्या इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'Jeeravan is a signature spiced, tangy Malwa/Indori dry seasoning blend made from roasted cumin, fennel, coriander, dry mango powder (amchur), black salt, dry ginger, black pepper, clove, cinnamon, and mild chilli. If you do not have Jeeravan on hand, mix ½ teaspoon chaat masala with ¼ teaspoon roasted cumin powder and a tiny pinch of Kashmiri red chilli powder and black salt as a close home substitute.',
      hi: 'जीरावन इंदौर और मालवा क्षेत्र का प्रसिद्ध चटपटा सूखा मसाला मिश्रण है, जो भुने जीरे, सौंफ, धनिया, अमचूर, काला नमक, सोंठ, काली मिर्च, लौंग, दालचीनी और हल्की लाल मिर्च से बनता है। अगर जीरावन उपलब्ध न हो, तो ½ छोटा चम्मच चाट मसाला, ¼ छोटा चम्मच भुना जीरा पाउडर और चुटकी भर कश्मीरी मिर्च व काला नमक मिलाकर अच्छा विकल्प तैयार किया जा सकता है।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Why is Indori poha steamed instead of fried in a pan?',
      hi: 'इंदौरी पोहे को कढ़ाई में भूनने के बजाय भाप में क्यों पकाया जाता है?',
    },
    answer: {
      en: 'Direct pan contact dries out the outer edges of flattened rice and often causes flakes to break during stirring. Gentle indirect steam over boiling water heats the poha evenly from below, plumping each flake so it stays airy, moist, and light with minimal oil.',
      hi: 'कढ़ाई की सीधी आंच से पोहे के दाने सूखने लगते हैं और बार-बार चलाने से टूट सकते हैं। उबलते पानी के ऊपर धीमी भाप पोहे को समान रूप से गरम करती है और कम तेल में ही हर दाने को फूला हुआ, हल्का और मुलायम बनाए रखती है।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Can I make Indori poha without a steamer using a regular kadhai or colander?',
      hi: 'क्या मैं बिना स्टीमर के साधारण कढ़ाई या छलनी से इंदौरी पोहा बना सकता हूँ?',
    },
    answer: {
      en: 'Yes. Bring 1½ to 2 cups of water to a boil in a regular wide kadhai or deep pot, set a heatproof stainless-steel colander or mesh strainer holding the tempered poha over the rim so the bottom does not touch the boiling water, and cover snugly with a dome lid or large plate for 5–7 minutes.',
      hi: 'हाँ, बिल्कुल। किसी चौड़ी कढ़ाई या गहरे पतीले में 1½ से 2 कप पानी उबालें, ऊपर से स्टील की छलनी या कोलैंडर में तड़के वाला पोहा इस तरह रखें कि पानी छलनी को न छुए, और बड़ी थाली या ढक्कन से ढककर 5–7 मिनट भाप में पका लें।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Is Indori poha healthy for breakfast and weight loss?',
      hi: 'क्या इंदौरी पोहा नाश्ते और वजन घटाने के लिए सेहतमंद है?',
    },
    answer: {
      en: 'Steamed poha itself is light, easy to digest, low in oil, and a good source of quick morning energy, while roasted peanuts add plant protein and healthy fats. For a lighter weight-conscious bowl, keep the steamed poha portion moderate, go easy on the Ratlami sev, and add extra raw onion, coriander, pomegranate, or steamed sprouts for fibre and satiety.',
      hi: 'भाप में पका पोहा हल्का, आसानी से पचने वाला और कम तेल वाला नाश्ता है, और भुनी मूंगफली इसमें प्रोटीन व हेल्दी फैट जोड़ती है। वजन नियंत्रण के लिए पोहे की मात्रा संतुलित रखें, रतलामी सेव सीमित डालें और फाइबर के लिए प्याज़, धनिया, अनार या उबले स्प्राउट्स बढ़ा सकते हैं।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'Why is sugar added to Indori poha, and can I skip it?',
      hi: 'इंदौरी पोहे में चीनी क्यों डाली जाती है, और क्या इसे छोड़ा जा सकता है?',
    },
    answer: {
      en: 'A small amount of sugar is part of the classic Indori sweet-tangy-spicy profile—it softens the sharpness of fresh lemon juice and complements aromatic fennel seeds and Jeeravan masala. You can reduce or skip the sugar entirely if you prefer a purely savoury poha; the steamed texture remains just as fluffy.',
      hi: 'हल्की चीनी इंदौरी पोहे के पारंपरिक खट्टे-मीठे और चटपटे संतुलन का हिस्सा है—यह नींबू की खटास को संतुलित करती है और सौंफ व जीरावन के स्वाद को निखारती है। यदि आप पूरी तरह नमकीन स्वाद पसंद करते हैं, तो चीनी कम या पूरी तरह स्किप कर सकते हैं; पोहे के मुलायम टेक्सचर पर कोई असर नहीं पड़ता।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'What are the best side dishes to serve with Indori poha (besides jalebi)?',
      hi: 'जलेबी के अलावा इंदौरी पोहे के साथ परोसने के लिए सबसे अच्छे साइड डिश क्या हैं?',
    },
    answer: {
      en: 'Hot ginger or masala chai is the everyday favourite alongside Indori poha. In Indore street-food style, it is also commonly served with spicy usal (sprouted moth-bean gravy), crispy kachori or samosa, fried salted green chillies, fresh buttermilk (chaas), or a bowl of sprouted moong salad.',
      hi: 'गरमागरम अदरक या मसाला चाय इंदौरी पोहे का रोज़मर्रा का सबसे पसंदीदा साथी है। इसके अलावा इंदौरी स्ट्रीट-स्टाइल में इसे तीखे उसल (अंकुरित मोठ की तरी), कचौड़ी या समोसा, तली हुई नमक वाली हरी मिर्च, ताज़ी छाछ या अंकुरित मूंग सलाद के साथ भी परोसा जाता है।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'How do I reheat leftover Indori poha without making it dry?',
      hi: 'बचे हुए इंदौरी पोहे को बिना सुखाए दोबारा गरम कैसे करें?',
    },
    answer: {
      en: 'Always reheat with a touch of moisture instead of dry pan-frying. Sprinkle 1–2 teaspoons of water per serving over the chilled plain poha and steam it covered over simmering water for 2–3 minutes—or microwave covered with a damp paper towel for 45–60 seconds—then add crisp sev and fresh toppings afterward.',
      hi: 'सूखे पैन में भूनने के बजाय हमेशा थोड़ी नमी के साथ रीहीट करें। ठंडे सादे पोहे पर प्रति सर्विंग 1–2 छोटे चम्मच पानी छिड़कें और उबलते पानी पर 2–3 मिनट ढककर भाप दें—या माइक्रोवेव में गीले पेपर टॉवल से ढककर 45–60 सेकंड गरम करें—और कुरकुरी सेव व टॉपिंग्स बाद में डालें।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'Can I make Indori poha without onion for a no-onion, no-garlic version?',
      hi: 'क्या मैं बिना प्याज़-लहसुन के इंदौरी पोहा बना सकता हूँ?',
    },
    answer: {
      en: 'Yes, very easily. Authentic Indori poha uses no garlic at all and does not cook onions into the base—chopped raw onion is only a finishing garnish. Simply leave off the onion topping (and check that your Jeeravan blend is onion- and garlic-free) and finish with Ratlami sev, roasted peanuts, pomegranate, coriander, and lemon.',
      hi: 'हाँ, बहुत आसानी से। असली इंदौरी पोहे के बेस में लहसुन बिल्कुल नहीं होता और प्याज़ भी पकाया नहीं जाता—कच्चा प्याज़ सिर्फ ऊपर से गार्निश में डाला जाता है। बस प्याज़ की टॉपिंग छोड़ दें (और सुनिश्चित करें कि जीरावन मसाले में प्याज़-लहसुन न हो) और सेव, मूंगफली, अनार, धनिया व नींबू के साथ परोसें।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'Which sev is best for Indori poha—Ratlami sev, Laung sev, or regular bhujia?',
      hi: 'इंदौरी पोहे के लिए कौन-सी सेव सबसे अच्छी है—रतलामी सेव, लौंग सेव या साधारण भुजिया?',
    },
    answer: {
      en: 'Classic Indori street vendors use medium-thick Ratlami sev or Laung (clove-spiced) sev because their warm clove, black pepper, and carom notes pair naturally with slightly sweet steamed poha and stay crunchy longer. Regular besan sev or aloo bhujia work well in a pinch, though they give a milder, less spiced finish.',
      hi: 'पारंपरिक इंदौरी स्ट्रीट स्टाइल में मध्यम मोटी रतलामी सेव या लौंग सेव सबसे बेहतरीन मानी जाती है क्योंकि इनमें मौजूद लौंग, काली मिर्च और अजवाइन का तीखापन हल्के मीठे भाप वाले पोहे के साथ खूब जमता है और क्रंच देर तक बना रहता है। विकल्प के तौर पर साधारण बेसन सेव या भुजिया भी इस्तेमाल की जा सकती है।',
    },
  },
  {
    id: 'faq-11',
    question: {
      en: 'Can we make authentic street-style Indori poha at home?',
      hi: 'क्या हम घर पर ऑथेंटिक स्ट्रीट-स्टाइल इंदौरी पोहा बना सकते हैं?',
    },
    answer: {
      en: 'Yes. The authentic Indore street-style taste comes down to four simple home techniques: using thick poha rinsed and rested properly, seasoning damp flakes with turmeric, salt, and sugar beforehand, blooming fennel seeds gently on low heat, steaming the poha over boiling water instead of pan-frying, and finishing each bowl with Ratlami sev, raw onions, pomegranate, lemon, and Jeeravan masala.',
      hi: 'हाँ, बिल्कुल। असली इंदौरी स्ट्रीट-स्टाइल स्वाद चार आसान घरेलू तकनीकों से मिलता है—मोटे पोहे को धोकर सही समय तक रेस्ट देना, पहले से हल्दी-नमक-चीनी मिलाना, धीमी आंच पर सौंफ का तड़का लगाकर उबलते पानी के ऊपर भाप देना, और परोसते समय रतलामी सेव, कच्चे प्याज़, अनार, नींबू व जीरावन मसाले से सजाना।',
    },
  },
];

export interface IndoriRelatedRecipe {
  title: BilingualText;
  path: string;
  image: string;
  subcategory: BilingualText;
  summary: BilingualText;
  prepText: BilingualText;
  difficulty: BilingualText;
}

const BLUEBERRY_MUFFINS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'bakery-blueberry-muffins',
);
const BUTTER_CROISSANTS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'flaky-butter-croissants',
);

export const INDORI_POHA_RELATED: IndoriRelatedRecipe[] = [
  {
    title: {en: KANDA_POHA_META.title, hi: KANDA_POHA_META.titleHi},
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    subcategory: {en: 'Indian Breakfast Recipes', hi: 'इंडियन ब्रेकफास्ट रेसिपीज़'},
    summary: {en: KANDA_POHA_META.shortSummary, hi: KANDA_POHA_META.shortSummaryHi},
    prepText: {en: `${KANDA_POHA_META.totalMinutes} mins`, hi: `${KANDA_POHA_META.totalMinutes} मिनट`},
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: BATATA_POHA_META.title, hi: BATATA_POHA_META.titleHi},
    path: BATATA_POHA_PATH,
    image: BATATA_POHA_IMAGES.hero,
    subcategory: {en: 'Indian Breakfast Recipes', hi: 'इंडियन ब्रेकफास्ट रेसिपीज़'},
    summary: {en: BATATA_POHA_META.shortSummary, hi: BATATA_POHA_META.shortSummaryHi},
    prepText: {en: `${BATATA_POHA_META.totalMinutes} mins`, hi: `${BATATA_POHA_META.totalMinutes} मिनट`},
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: CLOUD_SOFT_IDLI_META.title, hi: CLOUD_SOFT_IDLI_META.titleHi},
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    subcategory: {en: 'South Indian Breakfast', hi: 'साउथ इंडियन ब्रेकफास्ट'},
    summary: {en: CLOUD_SOFT_IDLI_META.shortSummary, hi: CLOUD_SOFT_IDLI_META.shortSummaryHi},
    prepText: {
      en: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} mins active`,
      hi: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} मिनट सक्रिय`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {en: KANCHIPURAM_IDLI_META.title, hi: KANCHIPURAM_IDLI_META.titleHi},
    path: KANCHIPURAM_IDLI_PATH,
    image: KANCHIPURAM_IDLI_IMAGES.hero,
    subcategory: {en: 'South Indian Breakfast', hi: 'साउथ इंडियन ब्रेकफास्ट'},
    summary: {en: KANCHIPURAM_IDLI_META.shortSummary, hi: KANCHIPURAM_IDLI_META.shortSummaryHi},
    prepText: {
      en: `${KANCHIPURAM_IDLI_META.prepMinutes + KANCHIPURAM_IDLI_META.cookMinutes} mins active`,
      hi: `${KANCHIPURAM_IDLI_META.prepMinutes + KANCHIPURAM_IDLI_META.cookMinutes} मिनट सक्रिय`,
    },
    difficulty: {en: 'Medium', hi: 'मध्यम'},
  },
  {
    title: {
      en: BLUEBERRY_MUFFINS?.title ?? 'Bakery-Style Blueberry Muffins',
      hi: 'सॉफ्ट बेकरी ब्लूबेरी मफिन्स',
    },
    path: '/recipes/bakery-blueberry-muffins',
    image: BLUEBERRY_MUFFINS?.image ?? INDORI_POHA_IMAGES.hero,
    subcategory: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    summary: {
      en: BLUEBERRY_MUFFINS?.summary ?? 'Soft, tender bakery-style blueberry muffins for morning tea or coffee.',
      hi: 'सुबह की चाय या कॉफी के साथ परफेक्ट सॉफ्ट और रसीले बेकरी-स्टाइल ब्लूबेरी मफिन्स।',
    },
    prepText: {
      en: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} mins`,
      hi: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} मिनट`,
    },
    difficulty: {en: 'Easy', hi: 'आसान'},
  },
  {
    title: {
      en: BUTTER_CROISSANTS?.title ?? 'Flaky Butter Croissants',
      hi: 'गोल्डन फ्लेकी बटर क्रोइसैंट्स',
    },
    path: '/recipes/flaky-butter-croissants',
    image: BUTTER_CROISSANTS?.image ?? INDORI_POHA_IMAGES.hero,
    subcategory: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    summary: {
      en: BUTTER_CROISSANTS?.summary ?? 'Golden, flaky layered butter croissants baked crisp for weekend mornings.',
      hi: 'परतदार और कुरकुरे गोल्डन बटर क्रोइसैंट्स जो सुबह के नाश्ते को खास बना दें।',
    },
    prepText: {
      en: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} mins`,
      hi: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} मिनट`,
    },
    difficulty: {en: 'Refined', hi: 'खास'},
  },
];

/**
 * Catalog entry registered in CORE_RECIPES so Indori Poha appears strictly under:
 * - Breakfast Recipes (/recipes/category/breakfast)
 * - Indian Breakfast Recipes (/recipes/category/breakfast/indian-breakfast-recipes)
 * - Global Search, All Recipes, Favourites & XML Sitemap
 * Does NOT match Lunch, Dinner, South Indian Breakfast, Low Carb, or Cakes.
 */
export const INDORI_POHA_CATALOG_RECIPE: Recipe = {
  slug: INDORI_POHA_SLUG,
  customPath: INDORI_POHA_PATH,
  title: INDORI_POHA_META.title,
  summary: INDORI_POHA_META.shortSummary,
  intro: INDORI_POHA_ABOUT.paragraphs.map((p) => p.en).join(' '),
  image: INDORI_POHA_IMAGES.hero,
  imageAlt: INDORI_POHA_META.heroAlt.en,
  author: OFFICIAL_AUTHOR.name,
  publishedAt: INDORI_POHA_META.publishedDate,
  prepMinutes: INDORI_POHA_META.prepMinutes,
  cookMinutes: INDORI_POHA_META.cookMinutes,
  servings: INDORI_POHA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'Indian',
  foodType: 'Breakfast',
  keywords: [
    INDORI_POHA_META.primaryKeyword,
    ...INDORI_POHA_META.secondaryKeywords,
    'indori poha',
    'steamed poha',
    'indian breakfast',
    'jeeravan masala',
    'ratlami sev',
  ],
  dietary: ['Vegetarian', 'Vegan'],
  categories: ['breakfast', 'indian', 'vegetarian'],
  ingredients: INDORI_POHA_INGREDIENTS.map((ing) => ({
    amount: ing.baseAmount,
    unit: ing.unit,
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: INDORI_POHA_STEPS.map((s) => s.instruction.en),
  cookingTips: INDORI_POHA_TIPS.tips.map((t) => t.en),
  substitutions: [
    'Use Laung sev or regular besan sev if Ratlami sev is unavailable.',
    'Omit raw chopped onion for a no-onion, no-garlic Indori Poha.',
    'Substitute Jeeravan masala with a mix of chaat masala, roasted cumin powder, and a pinch of black salt.',
  ],
  storage: INDORI_POHA_STORAGE.items.map((item) => item.body.en).join(' '),
  servingSuggestions:
    'Top piping-hot steamed Indori Poha right before serving with Ratlami sev, roasted peanuts, raw chopped onions, pomegranate pearls, coriander, lemon juice, and Jeeravan masala.',
  nutrition: {
    calories: PER_SERVING_NUTRITION.calories,
    proteinG: Math.round(PER_SERVING_NUTRITION.protein),
    carbsG: Math.round(PER_SERVING_NUTRITION.carbohydrates),
    fatG: Math.round(PER_SERVING_NUTRITION.totalFat),
    fibreG: Math.round(PER_SERVING_NUTRITION.fibre),
  },
  faqs: INDORI_POHA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
