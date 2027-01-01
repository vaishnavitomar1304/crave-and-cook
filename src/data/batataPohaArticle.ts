import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {OFFICIAL_AUTHOR} from './author';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import {CLOUD_SOFT_IDLI_IMAGES, CLOUD_SOFT_IDLI_META, CLOUD_SOFT_IDLI_PATH} from './cloudSoftIdliArticle';
import {PUNJABI_RAJMA_IMAGES, PUNJABI_RAJMA_META, PUNJABI_RAJMA_PATH} from './punjabiRajmaMasalaArticle';
import {VEGETABLE_LASAGNA_IMAGES, VEGETABLE_LASAGNA_META, VEGETABLE_LASAGNA_PATH} from './vegetableLasagnaArticle';
import type {Recipe} from './recipes';

export type BatataPohaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const BATATA_POHA_SLUG = 'easy-batata-poha-recipe';
export const BATATA_POHA_PATH =
  '/recipes/category/breakfast/indian-breakfast-recipes/easy-batata-poha-recipe';

export const BATATA_POHA_IMAGES = {
  hero: '/src/assets/images/batata_poha_hero_landscape_1798825588621.jpg',
  stepRinse: '/src/assets/images/batata_poha_ingredients_rinse_1798825590719.jpg',
  stepPotatoes: '/src/assets/images/batata_poha_golden_potatoes_1798825591386.jpg',
  stepTempering: '/src/assets/images/batata_poha_tempering_seasoned_1798825592179.jpg',
  stepSteam: '/src/assets/images/batata_poha_combining_steam_1798825592864.jpg',
  stepServe: '/src/assets/images/batata_poha_garnished_serving_1798825592629.jpg',
} as const;

export const BATATA_POHA_META = {
  slug: BATATA_POHA_SLUG,
  path: BATATA_POHA_PATH,
  title: 'Easy Batata Poha Recipe – Fluffy Maharashtrian Potato Poha for Breakfast',
  titleHi: 'आसान बटाटा पोहा रेसिपी – सुबह के नाश्ते के लिए खिला-खिला महाराष्ट्रीयन आलू पोहा',
  seoTitle:
    'Easy Batata Poha Recipe – Fluffy Maharashtrian Potato Poha for Breakfast | CRAVE & COOK',
  metaDescription:
    'Make fluffy Maharashtrian Batata Poha at home with thick flattened rice, crisp golden potatoes, roasted peanuts, mustard seeds, curry leaves, fresh coriander, sev, and lemon.',
  shortSummary:
    'An easy Maharashtrian Batata Poha recipe featuring soft, fluffy thick flattened rice tossed with crisp golden potato cubes, crunchy roasted peanuts, crackling mustard seeds, curry leaves, fresh coriander, sev, and off-heat lemon juice.',
  shortSummaryHi:
    'आसान महाराष्ट्रीयन बटाटा पोहा रेसिपी—सही तरीके से धोए और 10 मिनट छाने गए मोटे पोहे, बिना ढके सुनेहरे व कुरकुरे भुने आलू, क्रंची भुनी मूंगफली, तड़कती राई, ताज़ा करी पत्ता, हरा धनिया, बारीक सेव और गैस बंद करके मिलाए गए ताज़े नींबू के रस के साथ।',
  primaryKeyword: 'Batata Poha Recipe',
  secondaryKeywords: [
    'Maharashtrian Batata Poha',
    'Potato Poha',
    'Maharashtrian Poha Recipe',
    'Indian Potato Poha',
    'Homemade Batata Poha',
    'Fluffy Batata Poha',
    'Indian Breakfast Recipe',
    'Easy Poha Recipe',
  ],
  longTailKeywords: [
    'How to make Batata Poha at home',
    'Easy Maharashtrian potato poha recipe',
    'How to make fluffy poha',
    'Batata poha with potatoes',
    'Homemade potato poha for breakfast',
    'How to prevent poha from becoming mushy',
    'How to make soft and fluffy flattened rice',
    'Quick Indian breakfast with potatoes',
    'Maharashtrian breakfast recipe',
    'Poha recipe with peanuts and potatoes',
  ],
  categoryName: 'Breakfast Recipes',
  categoryNameHi: 'ब्रेकफास्ट रेसिपीज़',
  categorySlug: 'breakfast',
  subcategoryName: 'Indian Breakfast Recipes',
  subcategoryNameHi: 'इंडियन ब्रेकफास्ट रेसिपीज़',
  subcategorySlug: 'indian-breakfast-recipes',
  cuisine: 'Indian · Maharashtrian',
  cuisineHi: 'भारतीय · महाराष्ट्रीयन',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietLabel: 'Vegetarian · Vegan (with oil) · Naturally Gluten-Free (check labels)',
  dietLabelHi: 'शाकाहारी · वीगन (तेल के साथ) · प्राकृतिक रूप से ग्लूटेन-फ्री',
  cookingMethod: 'Stovetop (Kadai / Frying Pan)',
  cookingMethodHi: 'गैस स्टोव (कढ़ाई / फ्राइंग पैन)',
  /**
   * Verified honest timing breakdown (consistent across card, steps, FAQs, EN/HI & JSON-LD):
   * - Prep & Drain Time: 10 mins (rinse thick poha under running water in a strainer and let drain
   *   for 10 minutes; during this passive 10-minute drain, peel and cube potatoes, slit green chillies,
   *   chop fresh coriander, and measure all spices).
   * - Active Stovetop Cook Time: 15 mins (8–9 mins frying potato cubes uncovered until golden & crisp
   *   + 1.5 mins crackling mustard seeds, curry leaves, green chillies & peanuts + 1.5 mins folding
   *   seasoned poha + 2 mins covered steaming on low heat with 2 tbsp water + 1 min off-heat lemon,
   *   coriander & sev finishing).
   * - Total Elapsed Time: 25 mins (10 mins prep/draining + 15 mins active cooking).
   */
  prepMinutes: 10,
  pohaDrainMinutes: 10,
  cookMinutes: 15,
  totalMinutes: 25,
  baseServings: 2,
  minServings: 1,
  maxServings: 20,
  authorName: OFFICIAL_AUTHOR.name,
  authorRole: OFFICIAL_AUTHOR.roleCard,
  authorRoleHi: OFFICIAL_AUTHOR.roleHi,
  publishedDate: '2027-01-01',
  lastUpdated: '2027-01-01',
  tags: ['Batata Poha', 'Potato Poha', 'Indian Breakfast', 'Maharashtrian', 'Stovetop', 'Bilingual'],
  heroAlt:
    'Wide 16:9 landscape view of fluffy yellow Maharashtrian Batata Poha served on a dark matte stoneware plate with crisp golden potato cubes, roasted peanuts, mustard seeds, glossy curry leaves, chopped coriander, crisp fine sev garnish, lemon wedge, brass spoon, and morning chai.',
  heroAltHi:
    'गहरे रंग की सेरामिक प्लेट में परोसा गया खिला-खिला सुनहरा महाराष्ट्रीयन बटाटा पोहा—कुरकुरे सुनहरे आलू के टुकड़े, भुनी मूंगफली, राई, ताज़ा करी पत्ता, हरा धनिया, बारीक सेव, नींबू का टुकड़ा और सुबह की चाय के साथ।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * accompanied by a natural Hindi translation.
 */
export const BATATA_POHA_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'Hot morning chai and a warm plate of Batata Poha are easily my favorite way to start the day. It took a few kitchen trials to nail the texture, moving from mushy or overly dry batches to soft, fluffy flattened rice tossed with crisp golden potatoes, crunchy roasted peanuts, and crackling mustard seeds.',
      hi: 'सुबह की गर्मागर्म चाय और एक प्लेट गरमागरम बटाटा पोहा मेरे दिन की शुरुआत करने का सबसे पसंदीदा तरीका है। सही टेक्सचर पाने में मुझे किचन में कई बार कोशिश करनी पड़ी—कभी चिपचिपे तो कभी ज़्यादा सूखे बैच से आगे बढ़कर आखिरकार मुलायम, खिले-खिले पोहे के साथ कुरकुरे सुनहरे आलू, क्रंची भुनी मूंगफली और तड़कती राई का बेहतरीन संतुलन मिल ही गया।',
    },
    {
      en: "This is my simple, comforting 15-minute homemade version that brings the aroma of curry leaves straight to your breakfast table. Finished with fresh coriander, crunchy sev, and a generous squeeze of lemon, it quickly becomes everyone's favorite morning meal.",
      hi: 'यह मेरी आसान और सुकून देने वाली 15-मिनट कुकिंग वाली होममेड रेसिपी है, जो ताज़े करी पत्ते की खुशबू सीधे आपके नाश्ते की मेज़ तक ले आती है। ताज़ा हरा धनिया, कुरकुरी सेव और भरपूर नींबू के रस के साथ तैयार यह बटाटा पोहा बहुत जल्दी हर किसी का पसंदीदा सुबह का नाश्ता बन जाता है।',
    },
  ] as readonly BilingualText[],
} as const;

export interface BatataPohaQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const BATATA_POHA_QUICK_JUMP: BatataPohaQuickJumpItem[] = [
  {
    label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'},
    href: '#serving-calculator',
    iconKey: 'calculator',
  },
  {
    label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'},
    href: '#grams-to-cups',
    iconKey: 'scale',
  },
  {
    label: {en: 'Ingredients', hi: 'सामग्री'},
    href: '#ingredients',
    iconKey: 'list',
  },
  {
    label: {en: 'Recipe', hi: 'रेसिपी विधि'},
    href: '#instructions',
    iconKey: 'recipe',
  },
  {
    label: {en: 'Nutrition & Calorie Calculator', hi: 'न्यूट्रिशन और कैलोरी कैलकुलेटर'},
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

export type BatataPohaIngredientGroupId = 'poha' | 'potatoes' | 'finishing';

export interface BatataPohaIngredient {
  id: string;
  groupId: BatataPohaIngredientGroupId;
  name: BilingualText;
  baseGrams: number;
  baseCount?: number;
  countUnit?: BilingualText;
  countUnitSingular?: BilingualText;
  gramsPerCup?: number;
  isLiquidMl?: boolean;
  customMeasure?: {
    unit: 'tsp' | 'tbsp';
    baseAmount: number;
    labelHi: string;
  };
  note?: BilingualText;
  optional?: boolean;
  schemaLine: string;
}

export const BATATA_POHA_INGREDIENT_GROUPS: {
  id: BatataPohaIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'poha',
    label: {
      en: 'Flattened Rice & Pre-Seasoning',
      hi: 'पोहा और सीज़निंग',
    },
  },
  {
    id: 'potatoes',
    label: {
      en: 'Potatoes, Peanuts & Indian Tempering',
      hi: 'आलू, मूंगफली और तड़का',
    },
  },
  {
    id: 'finishing',
    label: {
      en: 'Off-Heat Finishing & Garnish',
      hi: 'आखिरी फिनिशिंग और गार्निश',
    },
  },
];

/**
 * Verified Maharashtrian Batata Poha base ingredient list (2 servings):
 * 100 g dry thick poha (1 US cup) + 150 g finely cubed potatoes + 25 g roasted peanuts
 * + 15 ml (1 tbsp) oil + aromatics + 30 ml (2 tbsp) steaming water + 15 ml lemon + 14 g sev.
 */
export const BATATA_POHA_INGREDIENTS: BatataPohaIngredient[] = [
  {
    id: 'thick-poha',
    groupId: 'poha',
    name: {
      en: 'Thick poha (medium-thick white flattened rice / jada poha)',
      hi: 'मोटा पोहा (जाड़ा सफेद पोहा)',
    },
    baseGrams: 100,
    gramsPerCup: 100,
    note: {
      en: 'Use thick or medium-thick poha—thin/paper poha turns mushy when rinsed.',
      hi: 'मोटा या मध्यम पोहा ही लें—पतला पोहा धोते ही टूटकर चिपचिपा हो जाता है।',
    },
    schemaLine: '100 g (1 US cup) thick poha (medium-thick white flattened rice)',
  },
  {
    id: 'turmeric',
    groupId: 'poha',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseGrams: 1.5,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Tossed directly into the drained poha before cooking for even golden colour.',
      hi: 'बराबर पीले रंग के लिए छने हुए पोहे में पहले ही मिलाएं।',
    },
    schemaLine: '1/2 tsp (1.5 g) turmeric powder',
  },
  {
    id: 'salt',
    groupId: 'poha',
    name: {en: 'Salt', hi: 'नमक'},
    baseGrams: 3,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Adjust to taste; mixed directly into drained poha along with turmeric and sugar.',
      hi: 'स्वादानुसार; हल्दी और चीनी के साथ पोहे में पहले मिलाएं।',
    },
    schemaLine: '1/2 tsp (3 g) salt, or to taste',
  },
  {
    id: 'sugar',
    groupId: 'poha',
    name: {en: 'Sugar', hi: 'चीनी'},
    baseGrams: 3,
    customMeasure: {unit: 'tsp', baseAmount: 0.75, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'A light pinch balances the tart lemon juice in classic Maharashtrian style (optional).',
      hi: 'नींबू की खटास को संतुलित करने के लिए हल्की सी चीनी (वैकल्पिक)।',
    },
    optional: true,
    schemaLine: '3/4 tsp (3 g) sugar (balances lemon tang)',
  },
  {
    id: 'steam-water',
    groupId: 'poha',
    name: {en: 'Water (for brief covered steaming)', hi: 'पानी (अंत में हल्की भाप के लिए)'},
    baseGrams: 30,
    isLiquidMl: true,
    customMeasure: {unit: 'tbsp', baseAmount: 2, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Sprinkled evenly over the cooked poha right before the 2-minute low-heat covered steam.',
      hi: 'धीमी आंच पर 2 मिनट ढककर पकाने से ठीक पहले पोहे के ऊपर समान रूप से छिड़कें।',
    },
    schemaLine: '2 tbsp (30 ml) water for covered steaming',
  },
  {
    id: 'potatoes',
    groupId: 'potatoes',
    name: {en: 'Potatoes (peeled & cut into 1 cm / ⅓-inch cubes)', hi: 'आलू (छीलकर छोटे 1 सेमी टुकड़ों में कटे)'},
    baseGrams: 150,
    baseCount: 2,
    countUnit: {en: 'small potatoes (150 g)', hi: 'छोटे आलू (150 g)'},
    countUnitSingular: {en: 'small potato (75 g)', hi: 'छोटा आलू (75 g)'},
    gramsPerCup: 150,
    note: {
      en: 'Cut uniformly small so the cubes fry golden and crisp uncovered in 8–9 minutes.',
      hi: 'एक बराबर छोटे टुकड़ों में काटें ताकि बिना ढके 8–9 मिनट में सुनहरे और कुरकुरे पक जाएं।',
    },
    schemaLine: '150 g (1 cup / 2 small) potatoes, peeled and cut into 1 cm cubes',
  },
  {
    id: 'oil',
    groupId: 'potatoes',
    name: {en: 'Peanut oil or neutral vegetable oil', hi: 'मूंगफली या रिफाइंड कुकिंग ऑयल'},
    baseGrams: 15,
    isLiquidMl: true,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'Peanut oil gives traditional Maharashtrian aroma and keeps the dish vegan.',
      hi: 'मूंगफली का तेल पारंपरिक स्वाद देता है और रेसिपी को वीगन रखता है।',
    },
    schemaLine: '1 tbsp (15 ml) peanut or neutral vegetable oil',
  },
  {
    id: 'mustard-seeds',
    groupId: 'potatoes',
    name: {en: 'Black mustard seeds (rai)', hi: 'राई (सरसों के दाने)'},
    baseGrams: 2,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Let them crackle completely in hot oil for nutty flavour without raw bitterness.',
      hi: 'गरम तेल में पूरी तरह तड़कने दें ताकि कच्चापन न रहे।',
    },
    schemaLine: '1/2 tsp (2 g) black mustard seeds',
  },
  {
    id: 'curry-leaves',
    groupId: 'potatoes',
    name: {en: 'Fresh curry leaves (kadi patta)', hi: 'ताज़ा करी पत्ता'},
    baseGrams: 2,
    baseCount: 10,
    countUnit: {en: 'fresh leaves', hi: 'ताज़े पत्ते'},
    countUnitSingular: {en: 'fresh leaf', hi: 'ताज़ा पत्ता'},
    note: {
      en: 'Pat dry before adding to hot oil to minimise splatter.',
      hi: 'छींटे से बचने के लिए धोकर हल्का सुखा लें।',
    },
    schemaLine: '10 fresh curry leaves',
  },
  {
    id: 'green-chillies',
    groupId: 'potatoes',
    name: {en: 'Green chillies (slit or finely chopped)', hi: 'हरी मिर्च (चीरा लगी या बारीक कटी)'},
    baseGrams: 6,
    baseCount: 2,
    countUnit: {en: 'small chillies', hi: 'छोटी मिर्च'},
    countUnitSingular: {en: 'small chilli', hi: 'छोटी मिर्च'},
    note: {
      en: 'Use 1 chilli for mild spice or 2 for classic Maharashtrian warmth.',
      hi: 'हल्के तीखेपन के लिए 1 मिर्च और पारंपरिक स्वाद के लिए 2 मिर्च लें।',
    },
    schemaLine: '2 small green chillies, slit or finely chopped',
  },
  {
    id: 'roasted-peanuts',
    groupId: 'potatoes',
    name: {en: 'Roasted peanuts (crunchy, unsalted)', hi: 'भुनी हुई कुरकुरी मूंगफली'},
    baseGrams: 25,
    gramsPerCup: 145,
    customMeasure: {unit: 'tbsp', baseAmount: 2.5, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Use already dry-roasted peanuts (or lightly pan-roast raw peanuts first) for lasting crunch.',
      hi: 'पहले से भुनी मूंगफली इस्तेमाल करें (या कच्ची मूंगफली को पहले धीमी आंच पर भून लें)।',
    },
    schemaLine: '25 g (2.5 tbsp) crunchy roasted peanuts',
  },
  {
    id: 'lemon-juice',
    groupId: 'finishing',
    name: {en: 'Fresh lemon juice', hi: 'ताज़ा नींबू का रस'},
    baseGrams: 15,
    isLiquidMl: true,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'Always squeeze off the heat after turning off the flame to prevent bitterness.',
      hi: 'कड़वाहट से बचने के लिए हमेशा गैस बंद करने के बाद ही मिलाएं।',
    },
    schemaLine: '1 tbsp (15 ml) fresh lemon juice (added off the heat)',
  },
  {
    id: 'coriander',
    groupId: 'finishing',
    name: {en: 'Fresh coriander leaves (finely chopped)', hi: 'ताज़ा हरा धनिया (बारीक कटा)'},
    baseGrams: 10,
    customMeasure: {unit: 'tbsp', baseAmount: 2.5, labelHi: 'बड़े चम्मच'},
    schemaLine: '2.5 tbsp (10 g) fresh coriander leaves, finely chopped',
  },
  {
    id: 'sev',
    groupId: 'finishing',
    name: {en: 'Fine nylon sev (for crunchy garnish)', hi: 'बारीक सेव (गार्निश के लिए)'},
    baseGrams: 14,
    gramsPerCup: 75,
    customMeasure: {unit: 'tbsp', baseAmount: 2, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Sprinkle right before serving so it stays crisp; check label if cooking gluten-free.',
      hi: 'परोसने से ठीक पहले ऊपर से छिड़कें ताकि कुरकुरी बनी रहे।',
    },
    optional: true,
    schemaLine: '2 tbsp (14 g) fine sev for serving (optional)',
  },
];

function formatFraction(value: number): string {
  if (value <= 0) return '0';
  const rounded = Math.round(value * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const commonFractions: [number, string][] = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  for (const [f, sym] of commonFractions) {
    if (Math.abs(frac - f) < 0.055) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  if (Math.abs(frac) < 0.04) return String(whole);
  if (Math.abs(frac - 1) < 0.04) return String(whole + 1);
  return rounded.toFixed(1).replace(/\.0$/, '');
}

export function formatScaledBatataPohaQuantity(
  ing: BatataPohaIngredient,
  servings: number,
  lang: BatataPohaLang,
): string {
  const factor = servings / BATATA_POHA_META.baseServings;
  const scaledGrams = ing.baseGrams * factor;
  const roundedMass =
    scaledGrams < 10
      ? Math.round(scaledGrams * 10) / 10
      : Math.round(scaledGrams);
  const massUnit = ing.isLiquidMl ? 'ml' : 'g';

  if (ing.baseCount !== undefined && ing.countUnit) {
    const scaledCount = ing.baseCount * factor;
    const countStr = formatFraction(scaledCount);
    const unitLabel =
      scaledCount <= 1.05 && ing.countUnitSingular
        ? ing.countUnitSingular[lang]
        : ing.countUnit[lang];
    if (ing.id === 'potatoes') {
      const cups = scaledGrams / (ing.gramsPerCup ?? 150);
      return lang === 'hi'
        ? `${roundedMass} g (${formatFraction(cups)} कप · ${countStr} ${scaledCount <= 1.05 ? 'छोटा आलू' : 'छोटे आलू'})`
        : `${roundedMass} g (${formatFraction(cups)} ${cups <= 1.05 ? 'cup' : 'cups'})`;
    }
    return `${countStr} ${unitLabel}`;
  }

  if (ing.customMeasure) {
    const scaledMeasure = ing.customMeasure.baseAmount * factor;
    const measureStr = formatFraction(scaledMeasure);
    const unitStr = lang === 'hi' ? ing.customMeasure.labelHi : ing.customMeasure.unit;
    return `${measureStr} ${unitStr} (${roundedMass} ${massUnit})`;
  }

  if (ing.gramsPerCup) {
    const cups = scaledGrams / ing.gramsPerCup;
    const cupStr = formatFraction(cups);
    const cupWord = lang === 'hi' ? 'कप' : cups <= 1.05 ? 'cup' : 'cups';
    return `${roundedMass} ${massUnit} (${cupStr} ${cupWord})`;
  }

  return `${roundedMass} ${massUnit}`;
}

export interface BatataPohaConverterIngredient {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

/**
 * Ingredient-specific densities (g per US cup = 240 ml) — never a universal ratio.
 */
export const BATATA_POHA_CONVERTER_INGREDIENTS: BatataPohaConverterIngredient[] = [
  {
    id: 'thick-poha',
    label: {en: 'Thick Poha (Dry Flattened Rice)', hi: 'मोटा सूखा पोहा'},
    gramsPerCup: 100,
    note: {
      en: '1 US cup dry thick/medium poha weighs ~100 g (loosely scooped, not packed).',
      hi: '1 स्टैंडर्ड कप सूखे मोटे पोहे का वजन लगभग 100 ग्राम होता है।',
    },
  },
  {
    id: 'cubed-potatoes',
    label: {en: 'Cubed Raw Potatoes (1 cm)', hi: 'कटे हुए कच्चे आलू (1 सेमी टुकड़े)'},
    gramsPerCup: 150,
    note: {
      en: '1 US cup finely diced raw potatoes weighs ~150 g.',
      hi: '1 कप बारीक कटे कच्चे आलू का वजन लगभग 150 ग्राम होता है।',
    },
  },
  {
    id: 'roasted-peanuts',
    label: {en: 'Roasted Whole Peanuts', hi: 'भुनी हुई साबुत मूंगफली'},
    gramsPerCup: 145,
    note: {
      en: '1 US cup whole roasted peanuts weighs ~145 g (1 tbsp ≈ 9 g).',
      hi: '1 कप भुनी मूंगफली लगभग 145 ग्राम होती है (1 बड़ा चम्मच ≈ 9 ग्राम)।',
    },
  },
  {
    id: 'fine-sev',
    label: {en: 'Fine Nylon Sev', hi: 'बारीक नायलॉन सेव'},
    gramsPerCup: 75,
    note: {
      en: 'Fine sev is light and airy—1 US cup weighs ~75 g (2 tbsp ≈ 10–14 g).',
      hi: 'बारीक सेव हल्की होती है—1 कप का वजन लगभग 75 ग्राम होता है।',
    },
  },
  {
    id: 'peanut-oil',
    label: {en: 'Peanut / Vegetable Oil', hi: 'मूंगफली / कुकिंग ऑयल'},
    gramsPerCup: 218,
    note: {
      en: 'Oil is lighter than water—1 US cup weighs ~218 g (1 tbsp / 15 ml ≈ 13.6 g).',
      hi: 'तेल पानी से हल्का होता है—1 कप ≈ 218 ग्राम (1 बड़ा चम्मच ≈ 13.6 ग्राम)।',
    },
  },
  {
    id: 'sugar',
    label: {en: 'Granulated Sugar', hi: 'दानेदार चीनी'},
    gramsPerCup: 200,
    note: {
      en: '1 US cup granulated sugar weighs ~200 g (1 tsp ≈ 4 g).',
      hi: '1 कप दानेदार चीनी ≈ 200 ग्राम (1 छोटा चम्मच ≈ 4 ग्राम)।',
    },
  },
  {
    id: 'coriander',
    label: {en: 'Chopped Fresh Coriander', hi: 'बारीक कटा ताज़ा हरा धनिया'},
    gramsPerCup: 32,
    note: {
      en: 'Loosely packed chopped fresh coriander weighs ~32 g per cup.',
      hi: 'हल्के हाथ से भरा 1 कप कटा हरा धनिया लगभग 32 ग्राम होता है।',
    },
  },
];

export interface BatataPohaEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'bowl' | 'strainer' | 'knife' | 'spoons' | 'pan' | 'spatula';
}

/**
 * Exact 6 essential kitchen equipment items (short lines only, per Part 11).
 */
export const BATATA_POHA_EQUIPMENT: BatataPohaEquipmentItem[] = [
  {id: 'bowl', name: {en: 'Mixing bowl', hi: 'मिक्सिंग बाउल'}, iconKey: 'bowl'},
  {id: 'strainer', name: {en: 'Strainer', hi: 'छलनी (स्ट्रेनर)'}, iconKey: 'strainer'},
  {
    id: 'knife',
    name: {en: 'Knife and chopping board', hi: 'चाकू और चॉपिंग बोर्ड'},
    iconKey: 'knife',
  },
  {
    id: 'spoons',
    name: {en: 'Measuring spoons', hi: 'मेज़रिंग स्पून'},
    iconKey: 'spoons',
  },
  {
    id: 'pan',
    name: {en: 'Frying pan or kadai', hi: 'फ्राइंग पैन या कढ़ाई (ढक्कन सहित)'},
    iconKey: 'pan',
  },
  {id: 'spatula', name: {en: 'Spatula', hi: 'स्पैचुला / कलछी'}, iconKey: 'spatula'},
];

export interface BatataPohaStep {
  stepNumber: number;
  stageLabel: BilingualText;
  title: BilingualText;
  durationHint: BilingualText;
  heatLevel: BilingualText;
  image: string;
  imageAlt: BilingualText;
  instruction: BilingualText;
  tip?: BilingualText;
}

/**
 * Complete chronological instructions covering every essential stage from Part 7,
 * with 5 distinct human-free stage photographs (zero duplicated images).
 */
export const BATATA_POHA_STEPS: BatataPohaStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Prep, Rinse & 10-Min Drain', hi: 'तैयारी, पोहा धोना और 10 मिनट छानना'},
    title: {
      en: 'Measure Ingredients, Rinse Poha in a Strainer, Drain 10 Minutes & Cube Potatoes',
      hi: 'सामग्री नापें, पोहे को छलनी में धोकर 10 मिनट छानें और आलू काटें',
    },
    durationHint: {en: '10 mins (passive drain + prep)', hi: '10 मिनट (छानना + तैयारी)'},
    heatLevel: {en: 'No heat (Prep)', hi: 'बिना आंच (तैयारी)'},
    image: BATATA_POHA_IMAGES.stepRinse,
    imageAlt: {
      en: 'Freshly rinsed thick poha draining in a stainless steel mesh strainer over a bowl, surrounded by diced raw potatoes, roasted peanuts, mustard seeds, curry leaves, green chillies, turmeric, salt, sugar, lemon, and chopped coriander.',
      hi: 'मिक्सिंग बाउल के ऊपर छलनी में धुला हुआ मोटा पोहा और आसपास छोटे कटे आलू, भुनी मूंगफली, राई, करी पत्ते, हरी मिर्च, हल्दी, नमक, चीनी, नींबू और कटा हरा धनिया।',
    },
    instruction: {
      en: 'Measure all ingredients. Place 100 g (1 cup) thick poha in a strainer and rinse gently under running water for 15–20 seconds—never soak. Let it drain and rest for 10 minutes while peeling and cutting 150 g potatoes into even 1 cm cubes and slitting 2 green chillies.',
      hi: 'सभी सामग्री नापकर तैयार रखें। 100 ग्राम (1 कप) मोटे पोहे को छलनी में डालें और बहते पानी के नीचे 15–20 सेकंड हल्के से धोएं—भिगोएं नहीं। इसे 10 मिनट तक छनने और रेस्ट करने दें; इसी बीच 150 ग्राम आलू को छीलकर 1 सेमी के बराबर छोटे टुकड़ों में काटें और 2 हरी मिर्च चीर लें।',
    },
    tip: {
      en: 'After 10 minutes of draining, the grains should feel moist and separate easily when pressed lightly between two fingers—never soggy.',
      hi: '10 मिनट छनने के बाद पोहे के दाने नरम लेकिन बिल्कुल अलग-अलग और सूखे-खिले महसूस होने चाहिए, गीले नहीं।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Crisp Golden Potatoes', hi: 'सुनहरे कुरकुरे आलू'},
    title: {
      en: 'Pan-Fry Potato Cubes Uncovered Until Golden and Crisp',
      hi: 'आलू के टुकड़ों को बिना ढके सुनहरा और कुरकुरा भूनें',
    },
    durationHint: {en: '8–9 mins', hi: '8–9 मिनट'},
    heatLevel: {en: 'Medium heat', hi: 'मध्यम आंच'},
    image: BATATA_POHA_IMAGES.stepPotatoes,
    imageAlt: {
      en: 'Small evenly diced potato cubes pan-frying uncovered in a dark Indian kadai until golden-brown and crisp around the edges, with a stainless steel spatula resting on the rim.',
      hi: 'कढ़ाई में बिना ढके मध्यम आंच पर सुनहरे और कुरकुरे भुनते हुए आलू के छोटे टुकड़े।',
    },
    instruction: {
      en: 'Heat 1 tbsp (15 ml) oil in a wide frying pan or kadai over medium heat. Add the 150 g diced potatoes in a single layer and cook uncovered for 8–9 minutes, tossing occasionally, until golden-brown, crisp on the edges, and tender inside.',
      hi: 'एक चौड़े फ्राइंग पैन या कढ़ाई में मध्यम आंच पर 1 बड़ा चम्मच (15 ml) तेल गरम करें। इसमें 150 ग्राम कटे आलू फैलाकर डालें और बिना ढके 8–9 मिनट तक बीच-बीच में चलाते हुए पकाएं, जब तक किनारे सुनहरे-कुरकुरे और अंदर से आलू नरम न हो जाएं।',
    },
    tip: {
      en: 'Resist covering the pan while frying the potatoes—trapped steam softens the outer crust and prevents crisp golden edges.',
      hi: 'आलू भूनते समय ढक्कन न लगाएं—भाप से आलू की ऊपरी परत नरम और सौगी हो जाती है।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Tempering & Pre-Seasoned Poha', hi: 'तड़का और सीज़न किया पोहा'},
    title: {
      en: 'Prepare Mustard-Curry Leaf Tempering & Season the Drained Poha',
      hi: 'राई-करी पत्ते का तड़का तैयार करें और छने पोहे में मसाले मिलाएं',
    },
    durationHint: {en: '2 mins', hi: '2 मिनट'},
    heatLevel: {en: 'Medium-low heat', hi: 'मध्यम-धीमी आंच'},
    image: BATATA_POHA_IMAGES.stepTempering,
    imageAlt: {
      en: 'Golden crisp potatoes in a kadai sizzling with crackling black mustard seeds, fresh green curry leaves, slit green chillies, and roasted peanuts, beside a ceramic bowl of drained poha evenly coated with yellow turmeric, salt, and sugar.',
      hi: 'कढ़ाई में सुनहरे आलू के साथ तड़कती राई, ताज़े करी पत्ते, हरी मिर्च और भुनी मूंगफली, और पास में बाउल में हल्दी, नमक व चीनी से सीज़न किया हुआ खिला-खिला पोहा।',
    },
    instruction: {
      en: 'Lower the flame and push golden potatoes to one side of the pan. Add ½ tsp mustard seeds to the warm oil; once they crackle, add 10 curry leaves, 2 green chillies, and 25 g roasted peanuts, tossing for 45 seconds. Meanwhile, transfer drained poha to a bowl and gently mix in ½ tsp turmeric, ½ tsp salt, and ¾ tsp sugar.',
      hi: 'आंच धीमी करके सुनहरे आलू को पैन में एक तरफ कर दें। गरम तेल में ½ छोटा चम्मच राई डालें; तड़कते ही 10 करी पत्ते, 2 हरी मिर्च और 25 ग्राम भुनी मूंगफली डालकर 45 सेकंड भूनें। इसी बीच छने हुए पोहे को बाउल में निकालकर उसमें ½ छोटा चम्मच हल्दी, ½ छोटा चम्मच नमक और ¾ छोटा चम्मच चीनी हल्के हाथ से मिला लें।',
    },
    tip: {
      en: 'Seasoning the drained poha in a bowl first ensures every grain turns bright yellow evenly with minimal stirring in the pan.',
      hi: 'पोहे में पहले से हल्दी, नमक और चीनी मिलाने से हर दाने पर बराबर रंग आता है और कढ़ाई में ज़्यादा चलाने की ज़रूरत नहीं पड़ती।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Fold & 2-Min Covered Steam', hi: 'पोहा मिलाना और 2 मिनट भाप देना'},
    title: {
      en: 'Fold Seasoned Poha with Potatoes, Sprinkle 2 Tbsp Water & Steam Covered 2 Minutes',
      hi: 'सीज़न किया पोहा आलू के साथ मिलाएं, 2 बड़े चम्मच पानी छिड़कें और 2 मिनट ढककर भाप दें',
    },
    durationHint: {en: '3–4 mins', hi: '3–4 मिनट'},
    heatLevel: {en: 'Low heat', hi: 'धीमी आंच'},
    image: BATATA_POHA_IMAGES.stepSteam,
    imageAlt: {
      en: 'Fluffy golden-yellow Batata Poha gently combined with crisp golden potato cubes, roasted peanuts, mustard seeds, and curry leaves inside a dark kadai with gentle wisps of steam rising beside a stainless steel lid.',
      hi: 'कढ़ाई में सुनहरे आलू, भुनी मूंगफली, राई और करी पत्ते के साथ हल्के से मिलाया गया खिला-खिला पीला बटाटा पोहा, 2 मिनट ढककर पकाने के बाद हल्की भाप उठती हुई।',
    },
    instruction: {
      en: 'Tip the seasoned yellow poha into the pan with the golden potatoes, tempering, and peanuts. Lift and fold gently from underneath with a spatula for 1–2 minutes without crushing the flakes. Sprinkle 2 tbsp (30 ml) water evenly over the top, cover with a lid, and steam on low heat for 2 minutes.',
      hi: 'सीज़न किया हुआ पीला पोहा सुनहरे आलू, तड़के और मूंगफली वाली कढ़ाई में डालें। स्पैचुला से नीचे से ऊपर की ओर हल्के हाथ से 1–2 मिनट मिलाएं ताकि पोहा टूटे नहीं। ऊपर से 2 बड़े चम्मच (30 ml) पानी समान रूप से छिड़कें, ढक्कन लगाएं और धीमी आंच पर 2 मिनट तक भाप में पकने दें।',
    },
    tip: {
      en: 'Keep the flame strictly low during the 2-minute covered steam so the bottom never scorches while the steam makes the poha pillowy-soft.',
      hi: '2 मिनट ढककर भाप देते समय आंच बिल्कुल धीमी रखें ताकि नीचे से पोहा चिपके नहीं और भाप से हर दाना नरम हो जाए।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Off-Heat Lemon, Garnish & Serve', hi: 'नींबू, गार्निश और गरमागरम परोसना'},
    title: {
      en: 'Turn Off Heat, Add Fresh Lemon Juice, Garnish with Coriander & Sev, and Serve Warm',
      hi: 'गैस बंद कर ताज़ा नींबू का रस मिलाएं, धनिया व सेव से सजाएं और गरमागरम परोसें',
    },
    durationHint: {en: '1 min', hi: '1 मिनट'},
    heatLevel: {en: 'Heat off', hi: 'गैस बंद'},
    image: BATATA_POHA_IMAGES.stepServe,
    imageAlt: {
      en: 'Sunlit breakfast bowls filled with fluffy yellow Maharashtrian Batata Poha with golden potato cubes and roasted peanuts, freshly garnished with chopped coriander, crisp fine sev, and lemon wedges on the side.',
      hi: 'नाश्ते की मेज़ पर कटोरियों में परोसा गया खिला-खिला महाराष्ट्रीयन बटाटा पोहा—ताज़ा हरा धनिया, कुरकुरी बारीक सेव, भुनी मूंगफली और नींबू के टुकड़ों के साथ।',
    },
    instruction: {
      en: 'Turn off the heat and uncover the pan. Fluff gently with a spatula, then squeeze 1 tbsp (15 ml) fresh lemon juice off the heat and fold in most of the chopped coriander. Spoon warm Batata Poha into serving plates, top with remaining coriander and 2 tbsp crisp fine sev, and serve immediately with a lemon wedge.',
      hi: 'गैस बंद करें और ढक्कन हटा दें। स्पैचुला से पोहे को हल्के से खुला करें, फिर गैस बंद होने पर ही 1 बड़ा चम्मच (15 ml) ताज़ा नींबू का रस निचोड़ें और अधिकांश बारीक कटा हरा धनिया मिला दें। गरमागरम बटाटा पोहा प्लेट में निकालें, ऊपर से बचा हरा धनिया और 2 बड़े चम्मच कुरकुरी बारीक सेव छिड़कें और नींबू के टुकड़े के साथ तुरंत परोसें।',
    },
    tip: {
      en: 'Add the crisp sev only at the table right before eating so every forkful has contrast between soft poha, golden potatoes, and crunchy sev.',
      hi: 'कुरकुरी सेव हमेशा परोसने के ठीक समय ऊपर से डालें ताकि नरम पोहे और सुनहरे आलू के साथ इसका क्रंच बना रहे।',
    },
  },
];

export interface BatataPohaTipItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}

/**
 * Exact 5 Owner-Supplied Important Tips preserved under "Important Tips" (Part 3 & Part 14).
 */
export const BATATA_POHA_TIPS_SECTION = {
  eyebrow: {
    en: '5 Essential Kitchen Secrets',
    hi: 'परफेक्ट बटाटा पोहा के 5 ज़रूरी राज़',
  },
  heading: {
    en: 'Important Tips',
    hi: 'ज़रूरी टिप्स',
  },
  items: [
    {
      id: 'tip-rinse-dont-soak',
      heading: {
        en: "Rinse, don't soak",
        hi: 'पोहा धोएं, भिगोएं नहीं',
      },
      body: {
        en: 'Wash poha in a strainer under running water and let it drain for 10 minutes so it stays fluffy, not mushy.',
        hi: 'पोहे को छलनी में रखकर बहते पानी के नीचे धोएं और 10 मिनट तक छनने दें ताकि यह खिला-खिला रहे, चिपचिपा या हलवे जैसा न बने।',
      },
    },
    {
      id: 'tip-cook-potatoes-uncovered',
      heading: {
        en: 'Cook potatoes uncovered',
        hi: 'आलू बिना ढके पकाएं',
      },
      body: {
        en: 'Fry potato cubes without a lid until golden and crisp, otherwise steam makes them soggy.',
        hi: 'आलू के टुकड़ों को बिना ढक्कन लगाए सुनहरा और कुरकुरा होने तक भूनें, वरना अंदर जमी भाप से आलू नरम और सौगी हो जाते हैं।',
      },
    },
    {
      id: 'tip-season-poha-first',
      heading: {
        en: 'Season the poha first',
        hi: 'पोहे को पहले ही सीज़न कर लें',
      },
      body: {
        en: 'Mix salt, a pinch of sugar, and turmeric into the drained poha before adding it to the pan for even colour and less stirring.',
        hi: 'कढ़ाई में डालने से पहले ही छने हुए पोहे में नमक, चुटकी भर चीनी और हल्दी मिला लें—इससे पूरे पोहे में एक बराबर रंग आता है और ज़्यादा चलाना नहीं पड़ता।',
      },
    },
    {
      id: 'tip-steam-briefly',
      heading: {
        en: 'Steam briefly at the end',
        hi: 'अंत में हल्की भाप दें',
      },
      body: {
        en: 'Sprinkle 2 tablespoons of water over the cooked poha, cover for 2 minutes on low heat, and it will stay soft even after cooling.',
        hi: 'पके हुए पोहे के ऊपर 2 बड़े चम्मच पानी छिड़कें और धीमी आंच पर 2 मिनट तक ढककर पकाएं—इससे पोहा ठंडा होने के बाद भी मुलायम बना रहता है।',
      },
    },
    {
      id: 'tip-lemon-off-heat',
      heading: {
        en: 'Add lemon off the heat',
        hi: 'नींबू का रस गैस बंद करके डालें',
      },
      body: {
        en: 'Squeeze fresh lemon juice only after turning off the flame to prevent bitterness and keep the flavour fresh.',
        hi: 'ताज़ा नींबू का रस हमेशा गैस बंद करने के बाद ही निचोड़ें—इससे कड़वाहट नहीं आती और स्वाद बिल्कुल ताज़ा बना रहता है।',
      },
    },
  ] as BatataPohaTipItem[],
} as const;

export const BATATA_POHA_STORAGE = {
  heading: {
    en: 'Storage & Safe Reheating',
    hi: 'स्टोरेज और सुरक्षित रीहीटिंग गाइड',
  },
  points: [
    {
      title: {
        en: 'Refrigerate Leftovers Promptly',
        hi: 'बचा हुआ पोहा समय पर फ्रिज में रखें',
      },
      body: {
        en: 'Allow leftover Batata Poha to cool down without sitting out at room temperature for long, then store it in a clean, covered airtight container in the refrigerator. Keep crisp sev separate so it does not turn soft.',
        hi: 'बचे हुए बटाटा पोहे को ज़्यादा देर बाहर न छोड़ें—हल्का ठंडा होते ही साफ ढक्कन वाले एयरटाइट डिब्बे में भरकर फ्रिज में रखें। कुरकुरी सेव को अलग रखें ताकि वह नरम न पड़े।',
      },
    },
    {
      title: {
        en: 'Gentle Reheating with a Splash of Water',
        hi: 'थोड़े पानी के साथ हल्की आंच पर गरम करें',
      },
      body: {
        en: 'Transfer chilled poha to a pan or microwave-safe bowl, sprinkle 1 to 2 teaspoons of water over it, and cover. Warm gently on low heat until steaming hot throughout—avoid overcooking or stirring aggressively, which dries or breaks the flakes.',
        hi: 'ठंडे पोहे को पैन या माइक्रोवेव-सेफ बाउल में निकालें, ऊपर से 1–2 छोटे चम्मच पानी छिड़कें और ढक दें। धीमी आंच पर पूरी तरह गरम होने तक सेकें—ज़्यादा देर पकाने या तेज़ चलाने से पोहा सूख या टूट सकता है।',
      },
    },
    {
      title: {
        en: 'Food-Safety Check Before Eating',
        hi: 'खाने से पहले ताज़गी की जांच करें',
      },
      body: {
        en: 'Cooked rice dishes are best enjoyed fresh or reheated promptly after refrigeration. Always reheat leftovers thoroughly once only, and discard any batch that smells sour or looks slimy.',
        hi: 'पके हुए चावल या पोहे को ताज़ा या फ्रिज से निकालने के बाद जल्दी ही खा लेना सबसे बेहतर होता है। बचे हुए पोहे को एक ही बार अच्छे से गरम करें, और यदि खट्टी गंध या चिपचिपाहट लगे तो न खाएं।',
      },
    },
    {
      title: {
        en: 'Refresh Garnishes at Serving',
        hi: 'परोसते समय ताज़ा गार्निश डालें',
      },
      body: {
        en: 'After reheating, brighten the warm bowl with a fresh squeeze of lemon juice, chopped coriander, and crisp sev right before serving.',
        hi: 'दोबारा गरम करने के बाद परोसने से ठीक पहले ताज़ा नींबू का रस, हरा धनिया और कुरकुरी सेव डालें—स्वाद फिर से ताज़ा हो जाता है।',
      },
    },
  ],
} as const;

export interface BatataPohaNutritionSnapshot {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

/**
 * Real calculated nutrition for the verified 2-serving Batata Poha recipe:
 * - Base without peanuts/sev (2 servings): 100 g dry thick poha + 150 g potatoes + 15 ml oil
 *   + spices, herbs, green chillies, 15 ml lemon juice + 3 g sugar + 3 g salt.
 * - Optional roasted peanuts (25 g for 2 servings).
 * - Optional fine sev garnish (14 g for 2 servings).
 */
const BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV: BatataPohaNutritionSnapshot = {
  calories: 628,
  proteinG: 10.7,
  carbsG: 110.1,
  fatG: 16.0,
  saturatedFatG: 2.4,
  fibreG: 6.7,
  sugarG: 5.3,
  sodiumMg: 1187,
};

const PEANUTS_TWO_SERVINGS: BatataPohaNutritionSnapshot = {
  calories: 146,
  proteinG: 6.1,
  carbsG: 5.3,
  fatG: 12.4,
  saturatedFatG: 1.7,
  fibreG: 2.0,
  sugarG: 1.2,
  sodiumMg: 4,
};

const SEV_TWO_SERVINGS: BatataPohaNutritionSnapshot = {
  calories: 77,
  proteinG: 1.8,
  carbsG: 6.8,
  fatG: 4.7,
  saturatedFatG: 0.8,
  fibreG: 1.0,
  sugarG: 0.2,
  sodiumMg: 96,
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function calculateBatataPohaNutrition(
  servings: number,
  includePeanuts = true,
  includeSev = true,
): {
  perServing: BatataPohaNutritionSnapshot;
  totalForSelectedServings: BatataPohaNutritionSnapshot;
} {
  const twoBatch: BatataPohaNutritionSnapshot = {
    calories:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.calories +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.calories : 0) +
      (includeSev ? SEV_TWO_SERVINGS.calories : 0),
    proteinG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.proteinG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.proteinG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.proteinG : 0),
    carbsG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.carbsG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.carbsG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.carbsG : 0),
    fatG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.fatG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.fatG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.fatG : 0),
    saturatedFatG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.saturatedFatG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.saturatedFatG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.saturatedFatG : 0),
    fibreG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.fibreG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.fibreG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.fibreG : 0),
    sugarG:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.sugarG +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.sugarG : 0) +
      (includeSev ? SEV_TWO_SERVINGS.sugarG : 0),
    sodiumMg:
      BASE_TWO_SERVINGS_NO_PEANUTS_NO_SEV.sodiumMg +
      (includePeanuts ? PEANUTS_TWO_SERVINGS.sodiumMg : 0) +
      (includeSev ? SEV_TWO_SERVINGS.sodiumMg : 0),
  };

  const perServing: BatataPohaNutritionSnapshot = {
    calories: Math.round(twoBatch.calories / 2),
    proteinG: round1(twoBatch.proteinG / 2),
    carbsG: round1(twoBatch.carbsG / 2),
    fatG: round1(twoBatch.fatG / 2),
    saturatedFatG: round1(twoBatch.saturatedFatG / 2),
    fibreG: round1(twoBatch.fibreG / 2),
    sugarG: round1(twoBatch.sugarG / 2),
    sodiumMg: Math.round(twoBatch.sodiumMg / 2),
  };

  const scale = servings / 2;
  const totalForSelectedServings: BatataPohaNutritionSnapshot = {
    calories: Math.round(twoBatch.calories * scale),
    proteinG: round1(twoBatch.proteinG * scale),
    carbsG: round1(twoBatch.carbsG * scale),
    fatG: round1(twoBatch.fatG * scale),
    saturatedFatG: round1(twoBatch.saturatedFatG * scale),
    fibreG: round1(twoBatch.fibreG * scale),
    sugarG: round1(twoBatch.sugarG * scale),
    sodiumMg: Math.round(twoBatch.sodiumMg * scale),
  };

  return {perServing, totalForSelectedServings};
}

export interface BatataPohaFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * Exact 10 Owner-Supplied FAQ questions preserved verbatim in English,
 * with accurate, recipe-consistent answers and natural Hindi translations.
 */
export const BATATA_POHA_FAQS: BatataPohaFaqItem[] = [
  {
    id: 'faq-authentic-at-home',
    question: {
      en: 'Can we make authentic Maharashtrian batata poha at home?',
      hi: 'क्या हम घर पर पारंपरिक महाराष्ट्रीयन बटाटा पोहा बना सकते हैं?',
    },
    answer: {
      en: 'Yes. Using thick flattened rice (jada poha), small golden-fried potato cubes, black mustard seeds, fresh curry leaves, green chillies, turmeric, roasted peanuts, a pinch of sugar, and off-heat lemon juice gives you classic Maharashtrian Batata Poha right on a regular home stovetop—no special equipment needed.',
      hi: 'हाँ, बिल्कुल। मोटा पोहा (जाड़ा पोहा), छोटे सुनहरे भुने आलू, राई, ताज़ा करी पत्ता, हरी मिर्च, हल्दी, भुनी मूंगफली, हल्की सी चीनी और गैस बंद करके मिलाए गए नींबू के रस से आप सामान्य घरेलू गैस स्टोव पर आसानी से पारंपरिक महाराष्ट्रीयन बटाटा पोहा बना सकते हैं।',
    },
  },
  {
    id: 'faq-everyday-breakfast',
    question: {
      en: 'What makes this the best batata poha recipe for everyday breakfast?',
      hi: 'यह रेसिपी रोज़ाना के नाश्ते के लिए सबसे बेहतरीन बटाटा पोहा कैसे बनाती है?',
    },
    answer: {
      en: 'Every step solves the common texture pitfalls: rinsing thick poha in a strainer and draining for 10 minutes prevents mushiness, pan-frying potatoes uncovered keeps them crisp, pre-seasoning the drained poha ensures even golden colour with minimal stirring, and a 2-minute covered steam with 2 tablespoons of water keeps the grains soft. Active stovetop cooking takes just 15 minutes (25 minutes total including draining).',
      hi: 'इसमें हर आम गलती का समाधान शामिल है—छलनी में धोकर 10 मिनट छानने से पोहा चिपचिपा नहीं होता, बिना ढके भूनने से आलू कुरकुरे रहते हैं, पहले से मसाले मिलाने से रंग बराबर चढ़ता है और 2 बड़े चम्मच पानी छिड़ककर 2 मिनट ढककर भाप देने से पोहा मुलायम बना रहता है। गैस पर सक्रिय कुकिंग में केवल 15 मिनट लगते हैं (छानने सहित कुल 25 मिनट)।',
    },
  },
  {
    id: 'faq-brown-red-poha',
    question: {
      en: 'Can I use brown or red poha instead of white flattened rice for this dish?',
      hi: 'क्या मैं सफेद पोहे की जगह ब्राउन या रेड (लाल) पोहा इस्तेमाल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes, you can substitute thick red or brown poha. Because whole-grain red and brown flakes are firmer and absorb moisture more slowly than white poha, rinse them thoroughly in a strainer, give them an extra 3–5 minutes of resting time if still firm, and sprinkle an additional 1–2 tablespoons of water before the covered low-heat steam.',
      hi: 'हाँ, आप मोटा लाल या ब्राउन पोहा भी इस्तेमाल कर सकते हैं। चूँकि साबुत अनाज वाला लाल या ब्राउन पोहा थोड़ा सख्त होता है और पानी धीरे सोखता है, इसलिए इसे अच्छे से धोकर ज़रूरत हो तो 3–5 मिनट अतिरिक्त रेस्ट दें और ढककर भाप देते समय 1–2 बड़े चम्मच अतिरिक्त पानी छिड़कें।',
    },
  },
  {
    id: 'faq-calories',
    question: {
      en: 'How many calories are in one serving of homemade batata poha?',
      hi: 'घर पर बने एक सर्विंग बटाटा पोहा में कितनी कैलोरी होती है?',
    },
    answer: {
      en: 'Based on this 2-serving recipe (100 g dry thick poha, 150 g potatoes, 1 tablespoon oil, and 25 g roasted peanuts), one serving provides an estimated 387 calories without sev, or about 426 calories when garnished with 1 tablespoon (7 g) of fine sev. Omitting peanuts and sev brings the estimate to about 314 calories per serving. Exact values vary with ingredient brands and portion size.',
      hi: 'इस 2-सर्विंग रेसिपी (100 ग्राम सूखा मोटा पोहा, 150 ग्राम आलू, 1 बड़ा चम्मच तेल और 25 ग्राम भुनी मूंगफली) के आधार पर, एक सर्विंग में बिना सेव लगभग 387 कैलोरी और बारीक सेव गार्निश के साथ लगभग 426 कैलोरी (अनुमानित) होती हैं। मूंगफली और सेव हटाने पर यह अनुमान लगभग 314 कैलोरी प्रति सर्विंग रहता है।',
    },
  },
  {
    id: 'faq-weight-loss-diabetes',
    question: {
      en: 'Is batata poha good for weight loss or diabetes-friendly breakfasts?',
      hi: 'क्या बटाटा पोहा वज़न घटाने या डायबिटीज़-फ्रेंडली नाश्ते के लिए अच्छा है?',
    },
    answer: {
      en: 'Nutritional suitability always depends on portion size and individual dietary needs. Both flattened rice and potatoes are primarily carbohydrate-rich ingredients, so Batata Poha is not automatically low-carb or diabetes-friendly on its own. If you are managing weight or blood glucose, consider a moderate portion, skip the sugar and sev, reduce oil, add fibre-rich non-starchy vegetables, or pair it with a protein source—and consult a healthcare professional or dietitian for personal guidance.',
      hi: 'किसी भी व्यंजन की पोषण उपयुक्तता पोर्शन के आकार और आपकी व्यक्तिगत स्वास्थ्य ज़रूरतों पर निर्भर करती है। पोहा और आलू दोनों मुख्य रूप से कार्बोहाइड्रेट-युक्त सामग्री हैं, इसलिए बटाटा पोहा अपने आप लो-कार्ब या डायबिटीज़-फ्रेंडली नहीं होता। वज़न या ब्लड शुगर नियंत्रित करते समय सीमित मात्रा लें, चीनी व सेव हटाएं, अतिरिक्त हरी सब्ज़ियां या प्रोटीन साथ में लें, और व्यक्तिगत सलाह के लिए डॉक्टर या डाइटिशियन से परामर्श करें।',
    },
  },
  {
    id: 'faq-gluten-free-vegan',
    question: {
      en: 'Can I make this recipe completely gluten-free or vegan?',
      hi: 'क्या इस रेसिपी को पूरी तरह ग्लूटेन-फ्री या वीगन बनाया जा सकता है?',
    },
    answer: {
      en: 'Yes. This recipe is naturally vegan when prepared with peanut or neutral vegetable oil instead of ghee and without any dairy toppings. Flattened rice, potatoes, peanuts, and whole spices are also naturally gluten-free; however, if you follow a strict gluten-free diet for celiac disease or gluten sensitivity, verify certified gluten-free labels on your poha, packaged sev, and spice powders to avoid cross-contact.',
      hi: 'हाँ। घी की जगह मूंगफली या रिफाइंड वनस्पति तेल से बनाने पर यह रेसिपी पूरी तरह वीगन होती है। पोहा, आलू, मूंगफली और साबुत मसाले प्राकृतिक रूप से ग्लूटेन-फ्री होते हैं; लेकिन अगर आपको सीलिएक डिज़ीज़ या ग्लूटेन एलर्जी है, तो क्रॉस-कॉन्टैक्ट से बचने के लिए पोहा, पैक्ड सेव और मसालों के लेबल पर सर्टिफाइड ग्लूटेन-फ्री जरूर जांच लें।',
    },
  },
  {
    id: 'faq-indore-vs-maharashtrian',
    question: {
      en: 'What is the difference between Indore-style poha and Maharashtrian batata poha?',
      hi: 'इंदौरी पोहा और महाराष्ट्रीयन बटाटा पोहा में क्या अंतर होता है?',
    },
    answer: {
      en: 'While home methods vary from kitchen to kitchen, Maharashtrian Batata Poha typically centres on crisp pan-fried potato cubes, mustard seeds, curry leaves, green chillies, roasted peanuts, turmeric, a hint of sugar, fresh coriander, and lemon juice. Indore-style (Indori) poha is usually steamed over simmering water for an extra-light finish, often includes fennel seeds and a slightly sweeter profile, and is topped with jeeravan masala, raw chopped onions, and crunchy ratlami sev.',
      hi: 'हालांकि हर घर की शैली थोड़ी अलग हो सकती है, महाराष्ट्रीयन बटाटा पोहा मुख्य रूप से कुरकुरे भुने आलू, राई, करी पत्ता, हरी मिर्च, भुनी मूंगफली, हल्दी, हल्की चीनी, हरा धनिया और नींबू के रस पर आधारित होता है। वहीं इंदौरी पोहा आमतौर पर भाप पर पकाया जाता है, इसमें सौंफ और हल्की मिठास ज़्यादा होती है, और ऊपर से जीरावन मसाला, कच्चा प्याज़ व रतलामी सेव डालकर परोसा जाता है।',
    },
  },
  {
    id: 'faq-add-vegetables',
    question: {
      en: 'Can I add vegetables like peas, carrots, or capsicum to batata poha?',
      hi: 'क्या मैं बटाटा पोहा में मटर, गाजर या शिमला मिर्च जैसी सब्ज़ियां डाल सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Green peas, finely diced carrots, or chopped capsicum work nicely with the potatoes and add extra colour and fibre. Sauté carrots or peas right after the potatoes start browning, and add capsicum with the tempering so it stays tender-crisp without releasing excess moisture into the poha.',
      hi: 'हाँ, बिल्कुल। हरी मटर, बारीक कटी गाजर या शिमला मिर्च आलू के साथ बहुत अच्छी लगती हैं और अतिरिक्त रंग व फाइबर जोड़ती हैं। गाजर या मटर को आलू के हल्के सुनहरे होते समय डालें और शिमला मिर्च को तड़के के साथ भूनें ताकि सब्ज़ियां पानी न छोड़ें और क्रंची बनी रहें।',
    },
  },
  {
    id: 'faq-fridge-storage',
    question: {
      en: 'Can I store leftover batata poha in the fridge, and for how many days?',
      hi: 'क्या बचा हुआ बटाटा पोहा फ्रिज में स्टोर किया जा सकता है, और कितने समय तक?',
    },
    answer: {
      en: 'Yes—cool leftover Batata Poha promptly and refrigerate it in a clean, covered airtight container (keeping sev separate). For the best texture and food safety with cooked rice dishes, consume refrigerated leftovers promptly rather than holding them for extended periods, reheat thoroughly with 1–2 teaspoons of sprinkled water until steaming hot, and discard if it develops a sour smell or slimy feel.',
      hi: 'हाँ—बचे हुए बटाटा पोहे को जल्दी ठंडा करके साफ एयरटाइट डिब्बे में ढककर फ्रिज में रखें (सेव अलग रखें)। पके हुए चावल/पोहे की बेहतर गुणवत्ता और फूड सेफ्टी के लिए इसे लंबे समय तक रखने के बजाय जल्दी ही इस्तेमाल कर लें, 1–2 छोटे चम्मच पानी छिड़ककर अच्छे से गरम करें, और खट्टी गंध या चिपचिपाहट महसूस होने पर न खाएं।',
    },
  },
  {
    id: 'faq-best-oil',
    question: {
      en: 'What oil is best for tempering (mustard oil, peanut oil, or ghee)?',
      hi: 'तड़के के लिए कौन-सा तेल सबसे अच्छा है (सरसों का तेल, मूंगफली का तेल या घी)?',
    },
    answer: {
      en: 'Peanut oil is a popular choice for Maharashtrian Batata Poha because its mild nutty aroma complements the roasted peanuts and crisp potatoes while keeping the dish vegan. Neutral vegetable or sunflower oil works well for an everyday light flavour. Mustard oil can be used if heated until lightly smoking first to mellow its sharpness, and ghee adds rich warmth if you do not need a vegan version.',
      hi: 'महाराष्ट्रीयन बटाटा पोहा के लिए मूंगफली का तेल सबसे पसंद किया जाता है क्योंकि इसकी हल्की नटी खुशबू भुनी मूंगफली और कुरकुरे आलू के साथ खूब जमती है और रेसिपी वीगन भी रहती है। हल्के स्वाद के लिए रिफाइंड या सनफ्लावर ऑयल भी बढ़िया है। सरसों का तेल इस्तेमाल करना हो तो पहले हल्का धुआं उठने तक गरम करें, और यदि वीगन की ज़रूरत न हो तो घी से भी बढ़िया खुशबू आती है।',
    },
  },
];

export interface BatataPohaRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const BLUEBERRY_MUFFINS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'bakery-blueberry-muffins',
);
const BUTTER_CROISSANTS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'flaky-butter-croissants',
);

export const BATATA_POHA_RELATED: BatataPohaRelatedItem[] = [
  {
    title: {en: KANDA_POHA_META.title, hi: KANDA_POHA_META.titleHi},
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    categoryLabel: {en: 'Indian Breakfast', hi: 'इंडियन ब्रेकफास्ट'},
    timeLabel: {
      en: `${KANDA_POHA_META.totalMinutes} mins`,
      hi: `${KANDA_POHA_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {en: KANDA_POHA_META.shortSummary, hi: KANDA_POHA_META.shortSummaryHi},
  },
  {
    title: {en: CLOUD_SOFT_IDLI_META.title, hi: CLOUD_SOFT_IDLI_META.titleHi},
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    categoryLabel: {en: 'South Indian Breakfast', hi: 'साउथ इंडियन ब्रेकफास्ट'},
    timeLabel: {
      en: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} mins active`,
      hi: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} मिनट सक्रिय`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {en: CLOUD_SOFT_IDLI_META.shortSummary, hi: CLOUD_SOFT_IDLI_META.shortSummaryHi},
  },
  {
    title: {en: PUNJABI_RAJMA_META.title, hi: PUNJABI_RAJMA_META.titleHi},
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    categoryLabel: {en: 'Indian Lunch', hi: 'इंडियन लंच'},
    timeLabel: {
      en: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} mins active`,
      hi: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} मिनट सक्रिय`,
    },
    difficultyLabel: {en: 'Medium', hi: 'मध्यम'},
    summary: {en: PUNJABI_RAJMA_META.shortSummary, hi: PUNJABI_RAJMA_META.shortSummaryHi},
  },
  {
    title: {en: VEGETABLE_LASAGNA_META.title, hi: VEGETABLE_LASAGNA_META.titleHi},
    path: VEGETABLE_LASAGNA_PATH,
    image: VEGETABLE_LASAGNA_IMAGES.hero,
    categoryLabel: {en: 'Vegetarian Lunch', hi: 'शाकाहारी लंच'},
    timeLabel: {
      en: `${VEGETABLE_LASAGNA_META.totalMinutes} mins`,
      hi: `${VEGETABLE_LASAGNA_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Medium', hi: 'मध्यम'},
    summary: {en: VEGETABLE_LASAGNA_META.shortSummary, hi: VEGETABLE_LASAGNA_META.shortSummaryHi},
  },
  {
    title: {
      en: BLUEBERRY_MUFFINS?.title ?? 'Bakery-Style Blueberry Muffins',
      hi: 'सॉफ्ट बेकरी ब्लूबेरी मफिन्स',
    },
    path: '/recipes/bakery-blueberry-muffins',
    image: BLUEBERRY_MUFFINS?.image ?? BATATA_POHA_IMAGES.hero,
    categoryLabel: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    timeLabel: {
      en: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} mins`,
      hi: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {
      en: BLUEBERRY_MUFFINS?.summary ?? 'Soft, tender bakery-style blueberry muffins for morning tea or coffee.',
      hi: 'सुबह की चाय या कॉफी के साथ परफेक्ट सॉफ्ट और रसीले बेकरी-स्टाइल ब्लूबेरी मफिन्स।',
    },
  },
  {
    title: {
      en: BUTTER_CROISSANTS?.title ?? 'Flaky Butter Croissants',
      hi: 'गोल्डन फ्लेकी बटर क्रोइसैंट्स',
    },
    path: '/recipes/flaky-butter-croissants',
    image: BUTTER_CROISSANTS?.image ?? BATATA_POHA_IMAGES.hero,
    categoryLabel: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    timeLabel: {
      en: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} mins`,
      hi: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} मिनट`,
    },
    difficultyLabel: {en: 'Refined', hi: 'खास'},
    summary: {
      en: BUTTER_CROISSANTS?.summary ?? 'Golden, flaky layered butter croissants baked crisp for weekend mornings.',
      hi: 'परतदार और कुरकुरे गोल्डन बटर क्रोइसैंट्स जो सुबह के नाश्ते को खास बना दें।',
    },
  },
];

/**
 * Catalog entry registered in RECIPES so this article appears automatically inside:
 * - Breakfast Recipes (/recipes/category/breakfast)
 * - Indian Breakfast Recipes (/recipes/category/breakfast/indian-breakfast-recipes)
 * - Global Search, All Recipes, Favourites & XML Sitemap
 */
export const BATATA_POHA_CATALOG_RECIPE: Recipe = {
  slug: BATATA_POHA_SLUG,
  customPath: BATATA_POHA_PATH,
  title: BATATA_POHA_META.title,
  summary: BATATA_POHA_META.shortSummary,
  intro: BATATA_POHA_ABOUT.paragraphs.map((p) => p.en).join(' '),
  image: BATATA_POHA_IMAGES.hero,
  imageAlt: BATATA_POHA_META.heroAlt,
  author: OFFICIAL_AUTHOR.name,
  publishedAt: BATATA_POHA_META.publishedDate,
  prepMinutes: BATATA_POHA_META.prepMinutes,
  cookMinutes: BATATA_POHA_META.cookMinutes,
  servings: BATATA_POHA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'Indian',
  foodType: 'Breakfast',
  keywords: [
    BATATA_POHA_META.primaryKeyword,
    ...BATATA_POHA_META.secondaryKeywords,
    ...BATATA_POHA_META.longTailKeywords,
    'indian breakfast',
    'batata poha',
    'potato poha',
    'maharashtrian poha',
  ],
  dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
  categories: ['breakfast', 'indian', 'vegetarian'],
  ingredients: BATATA_POHA_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: BATATA_POHA_STEPS.map((s) => s.instruction.en),
  cookingTips: BATATA_POHA_TIPS_SECTION.items.map((t) => `${t.heading.en}: ${t.body.en}`),
  substitutions: [
    'Use red or brown thick poha with slightly longer resting time and an extra 1–2 tbsp steaming water.',
    'Omit peanuts for a nut-free Batata Poha, or omit fine sev for a lighter bowl.',
    'Add green peas, finely diced carrots, or capsicum while cooking the potatoes for extra vegetables.',
  ],
  storage: BATATA_POHA_STORAGE.points.map((p) => p.body.en).join(' '),
  servingSuggestions:
    'Serve warm with fresh chopped coriander, crisp fine sev, a lemon wedge, and a hot cup of morning chai.',
  nutrition: {
    calories: calculateBatataPohaNutrition(BATATA_POHA_META.baseServings, true, true).perServing
      .calories,
    proteinG: calculateBatataPohaNutrition(BATATA_POHA_META.baseServings, true, true).perServing
      .proteinG,
    carbsG: calculateBatataPohaNutrition(BATATA_POHA_META.baseServings, true, true).perServing
      .carbsG,
    fatG: calculateBatataPohaNutrition(BATATA_POHA_META.baseServings, true, true).perServing.fatG,
    fibreG: calculateBatataPohaNutrition(BATATA_POHA_META.baseServings, true, true).perServing
      .fibreG,
  },
  faqs: BATATA_POHA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
