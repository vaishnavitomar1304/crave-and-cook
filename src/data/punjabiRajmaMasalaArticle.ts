import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {
  CLOUD_SOFT_IDLI_IMAGES,
  CLOUD_SOFT_IDLI_META,
  CLOUD_SOFT_IDLI_PATH,
} from './cloudSoftIdliArticle';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import type {Recipe} from './recipes';

export type PunjabiRajmaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const PUNJABI_RAJMA_SLUG = 'punjabi-rajma-masala-dhaba-style';
export const PUNJABI_RAJMA_PATH =
  '/recipes/category/lunch/indian-lunch-recipes/punjabi-rajma-masala-dhaba-style';

export const PUNJABI_RAJMA_IMAGES = {
  hero: '/src/assets/images/punjabi_rajma_hero_1798802998364.jpg',
  stepSoaking: '/src/assets/images/rajma_step_soaking_1798802999500.jpg',
  stepBoiled: '/src/assets/images/rajma_step_boiled_1798803000107.jpg',
  stepMasala: '/src/assets/images/rajma_step_masala_1798803000785.jpg',
  stepSimmer: '/src/assets/images/rajma_step_simmer_1798803002578.jpg',
  stepServe: '/src/assets/images/rajma_step_serve_1798803003695.jpg',
} as const;

export const PUNJABI_RAJMA_META = {
  slug: PUNJABI_RAJMA_SLUG,
  path: PUNJABI_RAJMA_PATH,
  title: 'Punjabi rajma masala recipe-authentic dhaba style creamy gravy',
  titleHi: 'पंजाबी राजमा मसाला रेसिपी — असली ढाबा स्टाइल गाढ़ी क्रीमी ग्रेवी',
  seoTitle: 'Punjabi rajma masala recipe-authentic dhaba style creamy gravy | CRAVE & COOK',
  metaDescription:
    'Make authentic dhaba-style Punjabi rajma masala with a naturally creamy gravy—no cream or flour needed. Includes 8–10 hour soaking, medium-low onion-tomato masala, mashed-rajma thickening, and 10–15 minutes low-heat simmering.',
  shortSummary:
    'Authentic North Indian dhaba-style Punjabi rajma masala with a rich, naturally creamy reddish-brown gravy—thickened simply by mashing a small ladle of tender boiled rajma into slow-cooked golden onion-tomato masala and simmering uncovered on low heat for 10–15 minutes.',
  shortSummaryHi:
    'असली उत्तर भारतीय ढाबा-स्टाइल पंजाबी राजमा मसाला—जिसकी गाढ़ी और प्राकृतिक रूप से क्रीमी ग्रेवी बिना क्रीम या आटे के, बस एक छोटी कलछी उबले हुए नरम राजमा को सुनहरे प्याज़-टमाटर मसाले में मैश करके धीमी आंच पर 10–15 मिनट खुला उबालकर बनाई जाती है।',
  primaryKeyword: 'Punjabi rajma masala recipe',
  secondaryKeywords: [
    'dhaba style rajma masala',
    'authentic Punjabi rajma chawal',
    'creamy rajma gravy without cream',
    'North Indian rajma curry',
    'how to thicken rajma gravy naturally',
    'Indian vegetarian lunch recipe',
  ],
  categoryName: 'Lunch Recipes',
  categoryNameHi: 'लंच रेसिपीज़',
  categorySlug: 'lunch',
  subcategoryName: 'Indian Lunch Recipes',
  subcategoryNameHi: 'इंडियन लंच रेसिपीज़',
  subcategorySlug: 'indian-lunch-recipes',
  cuisine: 'North Indian · Punjabi',
  cuisineHi: 'उत्तर भारतीय · पंजाबी',
  recipeType: 'Vegetarian Main Course',
  recipeTypeHi: 'शाकाहारी मुख्य व्यंजन',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietLabel: 'Vegetarian · Naturally Gluten-Free · Vegan Option (with oil)',
  dietLabelHi: 'शाकाहारी · प्राकृतिक रूप से ग्लूटेन-फ्री · वीगन विकल्प (तेल के साथ)',
  cookingMethod: 'Pressure Cooker + Stovetop Kadai',
  cookingMethodHi: 'प्रेशर कुकर + गैस स्टोव कढ़ाई',
  /**
   * Honest, 100% consistent master timings across visible card, steps, tips, FAQs & JSON-LD:
   * - Active Prep Time: 15 mins (sorting, washing, draining soaked rajma + chopping onions, grating ginger-garlic, pureeing tomatoes)
   * - Soaking Time: 8–10 hrs (overnight; 9 hrs midpoint for total elapsed calculation)
   * - Pressure-Cooking Time: ~25–30 mins (plus natural pressure release; varies with bean variety, age, soaking & cooker—always verify tenderness rather than counting whistles)
   * - Masala Preparation Time: 15 mins on medium-low heat (until onions turn golden brown and oil separates)
   * - Gravy Simmering Time: 10–15 mins uncovered on low heat
   * - Total Active Stovetop Cooking: 55 mins (PT55M — non-overlapping sequential estimate)
   * - Total Elapsed Time: ~10 hrs 10 mins (PT10H10M = 15m prep + 9h soak midpoint + 55m cook)
   */
  prepMinutes: 15,
  soakHoursRange: '8–10 hrs',
  soakHoursRangeHi: '8–10 घंटे',
  pressureCookRange: '25–30 mins',
  pressureCookRangeHi: '25–30 मिनट',
  masalaMinutes: 15,
  simmerRange: '10–15 mins',
  simmerRangeHi: '10–15 मिनट',
  cookMinutes: 55,
  totalElapsedIso: 'PT10H10M',
  baseServings: 4,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorRoleHi: 'संस्थापक एवं संपादक, CRAVE & COOK',
  publishedDate: '2027-01-01',
  lastUpdated: '2027-01-01',
  tags: [
    'Punjabi Rajma Masala',
    'Dhaba Style',
    'Indian Lunch',
    'Rajma Chawal',
    'Vegetarian Main Course',
    'Bilingual',
  ],
  heroAlt:
    'Wide 16:9 landscape view of authentic dhaba-style Punjabi rajma masala with plump red kidney beans in a thick, glossy creamy reddish-brown spiced gravy inside a cream ceramic bowl topped with fresh coriander and ginger juliennes, served beside steamed basmati rice, sliced red onions, a lemon wedge, and mango pickle.',
  heroAltHi:
    'क्रीम सेरामिक बाउल में परोसा गया असली ढाबा स्टाइल पंजाबी राजमा मसाला—गाढ़ी क्रीमी लाल-भूरी ग्रेवी, ताज़ा हरा धनिया, अदरक के लच्छे, साथ में उबले चावल, कटे लाल प्याज़, नींबू का टुकड़ा और आम का अचार।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * with a faithful, natural Hindi translation.
 */
export const PUNJABI_RAJMA_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'At my home, Sunday lunch pretty much means rajma chawal. For the longest time, my gravy would turn out watery—the beans on one side and thin broth on the other. Then I started mashing a small ladle of boiled rajma right into the masala and letting it simmer a bit longer. That one small step completely changed the texture, and now everyone says it tastes just like a good dhaba. We always have ours with sliced red onions, a wedge of lemon, and mango pickle.',
    hi: 'मेरे घर में संडे लंच का मतलब लगभग हमेशा राजमा चावल ही होता है। बहुत लंबे समय तक मेरी ग्रेवी पतली और पानी जैसी बनती थी—राजमा एक तरफ और पतला रसा दूसरी तरफ। फिर मैंने एक छोटी कलछी उबले हुए राजमा को सीधे मसाले में मैश करना और उसे थोड़ी देर और धीमी आंच पर उबालना शुरू किया। उस एक छोटे से कदम ने पूरी बनावट बदल दी, और अब सब कहते हैं कि इसका स्वाद बिल्कुल किसी अच्छे ढाबे जैसा लगता है। हम इसे हमेशा कटे लाल प्याज़, नींबू के टुकड़े और आम के अचार के साथ खाते हैं।',
  },
} as const;

export interface PunjabiRajmaQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const PUNJABI_RAJMA_QUICK_JUMP: PunjabiRajmaQuickJumpItem[] = [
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

export type PunjabiRajmaIngredientGroupId = 'rajma' | 'masala' | 'spices' | 'garnish';

export interface PunjabiRajmaIngredient {
  id: string;
  groupId: PunjabiRajmaIngredientGroupId;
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
  schemaLine: string;
}

export const PUNJABI_RAJMA_INGREDIENT_GROUPS: {
  id: PunjabiRajmaIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'rajma',
    label: {
      en: '1. Rajma Preparation',
      hi: '1. राजमा तैयार करने के लिए',
    },
  },
  {
    id: 'masala',
    label: {
      en: '2. Masala Ingredients',
      hi: '2. मसाला बेस की सामग्री',
    },
  },
  {
    id: 'spices',
    label: {
      en: '3. Whole & Powdered Spices',
      hi: '3. साबुत और पिसे मसाले',
    },
  },
  {
    id: 'garnish',
    label: {
      en: '4. Garnish',
      hi: '4. गार्निश के लिए',
    },
  },
];

/**
 * Verified Master Formula for 4 servings of Punjabi Rajma Masala.
 * Thickened naturally by mashing a small ladle of tender boiled rajma into the gravy—ZERO cream, ZERO flour.
 */
export const PUNJABI_RAJMA_INGREDIENTS: PunjabiRajmaIngredient[] = [
  {
    id: 'dried-rajma',
    groupId: 'rajma',
    name: {
      en: 'Dried Rajma (Chitra rajma or red kidney beans)',
      hi: 'सूखा राजमा (चित्रा राजमा या लाल राजमा)',
    },
    baseGrams: 200,
    gramsPerCup: 200,
    note: {
      en: 'Sort, rinse well, soak 8–10 hours (or overnight) in plenty of water, then discard soaking water before cooking.',
      hi: 'साफ करके धोएं, पर्याप्त पानी में 8–10 घंटे या रातभर भिगोएं, और पकाने से पहले भिगोने वाला पानी छानकर फेंक दें।',
    },
    schemaLine: '200 g (1 cup) dried rajma (chitra rajma or red kidney beans)',
  },
  {
    id: 'cooking-water',
    groupId: 'rajma',
    name: {
      en: 'Fresh Water (for pressure-cooking rajma, plus hot water only if needed to adjust gravy)',
      hi: 'ताज़ा पानी (राजमा उबालने के लिए; बाद में ग्रेवी पतली करनी हो तो केवल गर्म पानी)',
    },
    baseGrams: 720,
    gramsPerCup: 240,
    isLiquidMl: true,
    note: {
      en: 'Retain the flavourful cooking stock after boiling the rajma—it gives the gravy rich body and colour.',
      hi: 'उबालने के बाद बचा हुआ राजमा स्टॉक फेंकें नहीं—यही ग्रेवी को गहरा स्वाद और सुंदर रंग देता है।',
    },
    schemaLine: '720 ml (3 cups) fresh water for pressure-cooking (plus hot water as needed)',
  },
  {
    id: 'salt',
    groupId: 'rajma',
    name: {
      en: 'Salt (divided: ½ tsp for boiling rajma, ½ tsp for masala)',
      hi: 'नमक (आधा उबालते समय, आधा मसाले में)',
    },
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Adjust to taste during the final low-heat simmer.',
      hi: 'आखिर में धीमी आंच पर उबालते समय स्वादानुसार समायोजित करें।',
    },
    schemaLine: '1 tsp (5 g) salt, divided (or to taste)',
  },
  {
    id: 'oil-or-ghee',
    groupId: 'masala',
    name: {
      en: 'Cooking Oil or Ghee',
      hi: 'कुकिंग ऑयल या देसी घी',
    },
    baseGrams: 30,
    customMeasure: {unit: 'tbsp', baseAmount: 2, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Ghee gives classic Punjabi dhaba richness; neutral oil keeps the recipe vegan.',
      hi: 'देसी घी असली पंजाबी ढाबे जैसा स्वाद देता है; वीगन विकल्प के लिए कुकिंग ऑयल इस्तेमाल करें।',
    },
    schemaLine: '2 tbsp (30 g) cooking oil or ghee',
  },
  {
    id: 'onion',
    groupId: 'masala',
    name: {
      en: 'Onions (finely chopped)',
      hi: 'प्याज़ (बारीक कटे हुए)',
    },
    baseGrams: 180,
    gramsPerCup: 140,
    note: {
      en: 'About 2 medium onions; cook patiently on medium-low heat until deep golden brown.',
      hi: 'लगभग 2 मध्यम प्याज़; मध्यम-धीमी आंच पर गहरा सुनहरा भूरा होने तक धैर्य से भूनें।',
    },
    schemaLine: '180 g (2 medium / ~1¼ cups) onions, finely chopped',
  },
  {
    id: 'tomatoes',
    groupId: 'masala',
    name: {
      en: 'Ripe Tomatoes (finely grated or pureed)',
      hi: 'पके लाल टमाटर (कद्दूकस या प्यूरी किए हुए)',
    },
    baseGrams: 240,
    gramsPerCup: 240,
    note: {
      en: 'About 3 medium tomatoes; add strictly during the masala/tadka stage—never while pressure-cooking the beans.',
      hi: 'लगभग 3 मध्यम टमाटर; इन्हें केवल मसाला/तड़का बनाते समय ही डालें, राजमा उबालते समय कभी नहीं।',
    },
    schemaLine: '240 g (3 medium / 1 cup) ripe tomatoes, finely grated or pureed',
  },
  {
    id: 'ginger',
    groupId: 'masala',
    name: {
      en: 'Fresh Ginger (grated or crushed)',
      hi: 'ताज़ा अदरक (कद्दूकस या कुटा हुआ)',
    },
    baseGrams: 12,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'About a 1½-inch piece of fresh ginger.',
      hi: 'लगभग 1½ इंच का ताज़ा अदरक का टुकड़ा।',
    },
    schemaLine: '1 tbsp (12 g) fresh ginger, grated or crushed',
  },
  {
    id: 'garlic',
    groupId: 'masala',
    name: {
      en: 'Fresh Garlic (finely minced or crushed)',
      hi: 'ताज़ा लहसुन (बारीक कटा या कुटा हुआ)',
    },
    baseGrams: 12,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'About 6–7 medium cloves of garlic.',
      hi: 'लगभग 6–7 मध्यम लहसुन की कलियां।',
    },
    schemaLine: '1 tbsp (12 g) fresh garlic, finely minced or crushed (6–7 cloves)',
  },
  {
    id: 'green-chilli',
    groupId: 'masala',
    name: {
      en: 'Green Chillies (slit lengthwise or finely chopped)',
      hi: 'हरी मिर्च (लंबी कटी या बारीक कटी)',
    },
    baseGrams: 8,
    baseCount: 2,
    countUnit: {en: 'green chillies', hi: 'हरी मिर्च'},
    countUnitSingular: {en: 'green chilli', hi: 'हरी मिर्च'},
    note: {
      en: 'Adjust quantity to suit your preferred spice level.',
      hi: 'अपने तीखेपन के स्वाद के अनुसार कम या ज़्यादा करें।',
    },
    schemaLine: '2 green chillies, slit or finely chopped',
  },
  {
    id: 'cumin-seeds',
    groupId: 'spices',
    name: {
      en: 'Cumin Seeds (Jeera)',
      hi: 'साबुत जीरा',
    },
    baseGrams: 3,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Let crackle gently in warm oil or ghee before adding the onions.',
      hi: 'प्याज़ डालने से पहले गरम तेल या घी में हल्का चटकने दें।',
    },
    schemaLine: '1 tsp (3 g) cumin seeds (jeera)',
  },
  {
    id: 'turmeric',
    groupId: 'spices',
    name: {
      en: 'Turmeric Powder (Haldi)',
      hi: 'हल्दी पाउडर',
    },
    baseGrams: 1.5,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    schemaLine: '½ tsp (1.5 g) turmeric powder',
  },
  {
    id: 'red-chilli-powder',
    groupId: 'spices',
    name: {
      en: 'Kashmiri Red Chilli Powder',
      hi: 'कश्मीरी लाल मिर्च पाउडर',
    },
    baseGrams: 3,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Gives authentic dhaba-style deep reddish colour with balanced warmth.',
      hi: 'संतुलित तीखेपन के साथ असली ढाबा-स्टाइल गहरा लाल रंग देता है।',
    },
    schemaLine: '1 tsp (3 g) Kashmiri red chilli powder',
  },
  {
    id: 'coriander-powder',
    groupId: 'spices',
    name: {
      en: 'Coriander Powder (Dhania Powder)',
      hi: 'धनिया पाउडर',
    },
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1.5, labelHi: 'छोटा चम्मच'},
    schemaLine: '1½ tsp (5 g) coriander powder',
  },
  {
    id: 'garam-masala',
    groupId: 'spices',
    name: {
      en: 'Garam Masala',
      hi: 'गरम मसाला',
    },
    baseGrams: 2.5,
    customMeasure: {unit: 'tsp', baseAmount: 0.75, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Stir in near the end of simmering so its warm aroma stays bright.',
      hi: 'उबालने के अंतिम चरण में डालें ताकि इसकी खुशबू ताज़ा बनी रहे।',
    },
    schemaLine: '¾ tsp (2.5 g) garam masala',
  },
  {
    id: 'fresh-coriander',
    groupId: 'garnish',
    name: {
      en: 'Fresh Coriander Leaves (finely chopped)',
      hi: 'ताज़ा हरा धनिया (बारीक कटा हुआ)',
    },
    baseGrams: 15,
    customMeasure: {unit: 'tbsp', baseAmount: 3, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Stir half into the simmering rajma and scatter the rest on top before serving.',
      hi: 'आधा ग्रेवी में मिलाएं और बाकी परोसते समय ऊपर से डालें।',
    },
    schemaLine: '3 tbsp (15 g) fresh coriander leaves, finely chopped',
  },
];

function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: [number, string][] = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];

  let bestFrac = '';
  let bestDiff = Infinity;
  let bumpWhole = false;

  for (const [fVal, fStr] of fractions) {
    const diff = Math.abs(rem - fVal);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestFrac = fStr;
      bumpWhole = fVal === 1;
    }
  }

  const finalWhole = bumpWhole ? whole + 1 : whole;
  if (finalWhole === 0 && bestFrac) return bestFrac;
  if (finalWhole > 0 && bestFrac) return `${finalWhole}${bestFrac}`;
  return String(finalWhole || 0);
}

export function formatScaledRajmaQuantity(
  ingredient: PunjabiRajmaIngredient,
  servings: number,
  lang: PunjabiRajmaLang = 'en',
): string {
  const factor = servings / PUNJABI_RAJMA_META.baseServings;
  const scaledGrams = Math.max(1, Math.round(ingredient.baseGrams * factor));
  const weightUnit = ingredient.isLiquidMl ? 'ml' : 'g';

  if (ingredient.baseCount !== undefined && ingredient.countUnit) {
    const rawCount = ingredient.baseCount * factor;
    const rounded =
      rawCount < 2 ? Math.max(0.5, Math.round(rawCount * 2) / 2) : Math.round(rawCount);
    const unitText =
      rounded === 1 && ingredient.countUnitSingular
        ? ingredient.countUnitSingular[lang]
        : ingredient.countUnit[lang];
    return `${formatFraction(rounded)} ${unitText}`;
  }

  if (ingredient.customMeasure) {
    const scaledAmt = ingredient.customMeasure.baseAmount * factor;
    if (ingredient.customMeasure.unit === 'tsp' && scaledAmt >= 3) {
      const tbsp = scaledAmt / 3;
      const label =
        lang === 'hi'
          ? `${formatFraction(tbsp)} बड़े चम्मच`
          : `${formatFraction(tbsp)} tbsp`;
      return `${label} (${scaledGrams} ${weightUnit})`;
    }
    if (ingredient.customMeasure.unit === 'tbsp' && scaledAmt >= 8) {
      const cups = scaledAmt / 16;
      const label =
        lang === 'hi'
          ? `${formatFraction(cups)} कप`
          : `${formatFraction(cups)} ${cups <= 1.05 ? 'cup' : 'cups'}`;
      return `${label} (${scaledGrams} ${weightUnit})`;
    }
    const label =
      lang === 'hi'
        ? `${formatFraction(scaledAmt)} ${ingredient.customMeasure.labelHi}`
        : `${formatFraction(scaledAmt)} ${ingredient.customMeasure.unit}`;
    return `${label} (${scaledGrams} ${weightUnit})`;
  }

  if (ingredient.gramsPerCup) {
    const cups = (ingredient.baseGrams * factor) / ingredient.gramsPerCup;
    if (cups < 0.25) {
      const tbsp = Math.max(0.5, Math.round(cups * 16 * 2) / 2);
      const tbspLabel =
        lang === 'hi'
          ? `${formatFraction(tbsp)} बड़े चम्मच`
          : `${formatFraction(tbsp)} tbsp`;
      return `${scaledGrams} ${weightUnit} (${tbspLabel})`;
    }
    const cupLabel =
      lang === 'hi'
        ? `${formatFraction(cups)} कप`
        : `${formatFraction(cups)} ${cups <= 1.05 ? 'cup' : 'cups'}`;
    return `${scaledGrams} ${weightUnit} (${cupLabel})`;
  }

  return `${scaledGrams} ${weightUnit}`;
}

export interface PunjabiRajmaConverterIngredient {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

export const PUNJABI_RAJMA_CONVERTER_INGREDIENTS: PunjabiRajmaConverterIngredient[] = [
  {
    id: 'dried-rajma',
    label: {en: 'Dried Rajma (Kidney Beans)', hi: 'सूखा राजमा (किडनी बीन्स)'},
    gramsPerCup: 200,
    note: {
      en: '1 standard US cup (240 ml) dried rajma ≈ 200 g (serves 4 once cooked in gravy).',
      hi: '1 स्टैंडर्ड कप (240 ml) सूखा राजमा ≈ 200 ग्राम (पकने पर 4 लोगों के लिए पर्याप्त)।',
    },
  },
  {
    id: 'chopped-onion',
    label: {en: 'Finely Chopped Onions', hi: 'बारीक कटा प्याज़'},
    gramsPerCup: 140,
    note: {
      en: '1 cup finely chopped onions ≈ 140 g (2 medium onions ≈ 180 g).',
      hi: '1 कप बारीक कटा प्याज़ ≈ 140 ग्राम (2 मध्यम प्याज़ ≈ 180 ग्राम)।',
    },
  },
  {
    id: 'tomato-puree',
    label: {en: 'Pureed / Grated Fresh Tomatoes', hi: 'ताज़ा टमाटर प्यूरी / कद्दूकस टमाटर'},
    gramsPerCup: 240,
    note: {
      en: '1 cup fresh pureed tomatoes ≈ 240 g (about 3 medium ripe tomatoes).',
      hi: '1 कप ताज़ा टमाटर प्यूरी ≈ 240 ग्राम (लगभग 3 मध्यम पके टमाटर)।',
    },
  },
  {
    id: 'oil-ghee',
    label: {en: 'Cooking Oil / Melted Ghee', hi: 'कुकिंग ऑयल / पिघला घी'},
    gramsPerCup: 216,
    note: {
      en: '1 cup oil or melted ghee ≈ 216 g (2 tbsp ≈ 28–30 g).',
      hi: '1 कप तेल या घी ≈ 216 ग्राम (2 बड़े चम्मच ≈ 28–30 ग्राम)।',
    },
  },
  {
    id: 'water-stock',
    label: {en: 'Water / Rajma Cooking Stock', hi: 'पानी / राजमा स्टॉक'},
    gramsPerCup: 240,
    note: {
      en: '1 standard US cup water or stock = 240 ml (3 cups = 720 ml).',
      hi: '1 स्टैंडर्ड कप पानी या स्टॉक = 240 ml (3 कप = 720 ml)।',
    },
  },
  {
    id: 'coriander-powder',
    label: {en: 'Ground Coriander / Spice Powders', hi: 'धनिया पाउडर / पिसे मसाले'},
    gramsPerCup: 112,
    note: {
      en: '1 tsp coriander powder ≈ 3.3 g (1½ tsp ≈ 5 g).',
      hi: '1 छोटा चम्मच धनिया पाउडर ≈ 3.3 ग्राम (1½ छोटा चम्मच ≈ 5 ग्राम)।',
    },
  },
];

/**
 * Exact 6 Essential Equipment items from Part 10 (concise short lines, zero long descriptions).
 */
export interface PunjabiRajmaEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'bowl' | 'strainer' | 'cooker' | 'kadai' | 'spoon' | 'cups';
}

export const PUNJABI_RAJMA_EQUIPMENT: PunjabiRajmaEquipmentItem[] = [
  {
    id: 'mixing-bowl',
    name: {en: 'Mixing bowl', hi: 'मिक्सिंग बाउल'},
    iconKey: 'bowl',
  },
  {
    id: 'strainer',
    name: {en: 'Strainer', hi: 'छलनी (स्ट्रेनर)'},
    iconKey: 'strainer',
  },
  {
    id: 'pressure-cooker',
    name: {en: 'Pressure cooker', hi: 'प्रेशर कुकर'},
    iconKey: 'cooker',
  },
  {
    id: 'kadai',
    name: {en: 'Heavy-bottomed pan or kadai', hi: 'भारी तले वाला पैन या कढ़ाई'},
    iconKey: 'kadai',
  },
  {
    id: 'cooking-spoon',
    name: {en: 'Cooking spoon', hi: 'पकाने की कलछी / चम्मच'},
    iconKey: 'spoon',
  },
  {
    id: 'measuring-cups',
    name: {en: 'Measuring cups and spoons', hi: 'मेज़रिंग कप और चम्मच'},
    iconKey: 'cups',
  },
];

export interface PunjabiRajmaStep {
  stepNumber: number;
  stageLabel: BilingualText;
  durationHint: BilingualText;
  heatLevel: BilingualText;
  title: BilingualText;
  instruction: BilingualText;
  tip?: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export const PUNJABI_RAJMA_STEPS: PunjabiRajmaStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Sort, Soak & Drain', hi: 'साफ करें, भिगोएं और छानें'},
    durationHint: {en: '5 mins prep · 8–10 hrs soak', hi: '5 मिनट तैयारी · 8–10 घंटे भिगोना'},
    heatLevel: {en: 'Room-temp water', hi: 'सामान्य पानी'},
    title: {
      en: 'Sort, Wash, Soak Rajma for 8–10 Hours & Drain Thoroughly',
      hi: 'राजमा को साफ करके धोएं, 8–10 घंटे भिगोएं और अच्छी तरह छान लें',
    },
    instruction: {
      en: 'Pick over 200 g (1 cup) dried rajma and rinse well under running water. Soak in a mixing bowl with plenty of water for 8–10 hours or overnight until plump. Discard the soaking water, drain in a strainer, and rinse once more with fresh water.',
      hi: '200 ग्राम (1 कप) सूखे राजमा को बीनकर साफ करें और बहते पानी से अच्छी तरह धो लें। मिक्सिंग बाउल में पर्याप्त पानी डालकर 8–10 घंटे या रातभर फूलने तक भिगो दें। भिगोने वाला पानी फेंक दें, छलनी में छानें और एक बार फिर ताज़े पानी से धो लें।',
    },
    tip: {
      en: 'Always discard the soaking water and boil soaked kidney beans in fresh water for cleaner flavour and even softening.',
      hi: 'हमेशा भिगोने वाला पानी फेंककर ताज़े पानी में राजमा उबालें—इससे स्वाद साफ रहता है और दाने समान रूप से नरम होते हैं।',
    },
    image: PUNJABI_RAJMA_IMAGES.stepSoaking,
    imageAlt: {
      en: 'Dried speckled red rajma in a ceramic bowl, plump kidney beans soaking in water in a clear glass bowl, and drained soaked rajma resting in a stainless-steel strainer on a clean stone counter.',
      hi: 'किचन काउंटर पर सिरेमिक बाउल में सूखा राजमा, कांच के बाउल में भीगता राजमा और स्टील की छलनी में छना हुआ भीगा राजमा।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Pressure-Cook Until Tender', hi: 'पूरी तरह नरम होने तक उबालें'},
    durationHint: {en: '25–30 mins + natural release', hi: '25–30 मिनट + प्राकृतिक भाप'},
    heatLevel: {en: 'Medium heat (pressure cooker)', hi: 'मध्यम आंच (प्रेशर कुकर)'},
    title: {
      en: 'Pressure-Cook Rajma in Fresh Water & Verify Complete Tenderness',
      hi: 'ताज़े पानी में राजमा को प्रेशर-कुक करें और पूरी तरह नरम होने की जांच करें',
    },
    instruction: {
      en: 'Add the drained rajma, 720 ml (3 cups) fresh water, and ½ tsp salt to a pressure cooker—do not add tomatoes here. Pressure-cook until fully soft and let pressure release naturally. Press a bean between your fingers or with a spoon; it must mash effortlessly with no hard centre. Keep the rich cooking stock.',
      hi: 'छने हुए राजमा, 720 ml (3 कप) ताज़ा पानी और ½ छोटा चम्मच नमक प्रेशर कुकर में डालें—इस चरण में टमाटर बिल्कुल न डालें। पूरी तरह नरम होने तक पकाएं और भाप अपने आप निकलने दें। एक दाने को चम्मच या उंगली से दबाकर जांचें—यह बिना किसी सख्त बीच के आसानी से मैश होना चाहिए। इसका स्वादिष्ट स्टॉक बचाकर रखें।',
    },
    tip: {
      en: 'Cooking duration varies with rajma variety, age, and cooker—never rely solely on whistle counts, and never serve undercooked kidney beans. Continue cooking if any firmness remains.',
      hi: 'पकने का समय राजमा की किस्म, पुरानापन और कुकर पर निर्भर करता है—सिर्फ सीटी की गिनती पर निर्भर न रहें और अधपका राजमा कभी न परोसें। सख्त लगे तो और पकाएं।',
    },
    image: PUNJABI_RAJMA_IMAGES.stepBoiled,
    imageAlt: {
      en: 'Open stainless-steel pressure cooker filled with freshly boiled tender red kidney beans in dark reddish-brown cooking stock with a ladle resting on the rim and two soft beans pressed open on a small saucer.',
      hi: 'खुले स्टील प्रेशर कुकर में गहरे रंग के स्टॉक के साथ उबले हुए नरम राजमा, किनारे पर कलछी और पास की प्लेट में दबे हुए मुलायम दाने।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Golden Onion-Tomato Masala', hi: 'सुनहरा प्याज़-टमाटर मसाला'},
    durationHint: {en: '15 mins bhuna', hi: '15 मिनट भुनाई'},
    heatLevel: {en: 'Medium-low heat', hi: 'मध्यम-धीमी आंच'},
    title: {
      en: 'Cook Onion, Ginger-Garlic, Tomatoes & Spices on Medium-Low Until Oil Separates',
      hi: 'मध्यम-धीमी आंच पर प्याज़, अदरक-लहसुन, टमाटर और मसालों को तेल अलग होने तक भूनें',
    },
    instruction: {
      en: 'Warm 2 tbsp oil or ghee in a heavy-bottomed kadai over medium-low heat and crackle 1 tsp cumin seeds. Sauté 180 g finely chopped onions slowly until deep golden brown, then cook 1 tbsp ginger, 1 tbsp garlic, and 2 green chillies for 1 minute. Add 240 g pureed tomatoes, ½ tsp salt, ½ tsp turmeric, 1 tsp Kashmiri red chilli powder, and 1½ tsp coriander powder; bhuna on medium-low heat until thick and oil begins separating along the edges.',
      hi: 'भारी तले की कढ़ाई में मध्यम-धीमी आंच पर 2 बड़े चम्मच तेल या घी गरम करें और 1 छोटा चम्मच जीरा चटकाएं। 180 ग्राम बारीक कटे प्याज़ को धीरे-धीरे गहरा सुनहरा भूरा होने तक भूनें, फिर 1 बड़ा चम्मच अदरक, 1 बड़ा चम्मच लहसुन और 2 हरी मिर्च डालकर 1 मिनट भूनें। अब 240 ग्राम टमाटर प्यूरी, ½ छोटा चम्मच नमक, ½ छोटा चम्मच हल्दी, 1 छोटा चम्मच कश्मीरी लाल मिर्च और 1½ छोटा चम्मच धनिया पाउडर डालें और मध्यम-धीमी आंच पर गाढ़ा होने व किनारों से तेल अलग होने तक भूनें।',
    },
    tip: {
      en: 'Rushing the onion-tomato bhuna on high heat leaves a flat, raw taste—patience on medium-low builds authentic dhaba depth.',
      hi: 'तेज़ आंच पर मसाला जल्दी भूनने से कच्चापन रह जाता है—मध्यम-धीमी आंच पर धैर्य से भुनाई ही असली ढाबा स्वाद लाती है।',
    },
    image: PUNJABI_RAJMA_IMAGES.stepMasala,
    imageAlt: {
      en: 'Heavy cast-iron kadai on a stovetop burner over medium-low heat holding thick glossy brick-red Punjabi onion-tomato masala with golden oil clearly separating along the edges and small spice bowls nearby.',
      hi: 'गैस पर मध्यम-धीमी आंच में रखी भारी कढ़ाई में गहरा भुना हुआ प्याज़-टमाटर मसाला जिसके किनारों से सुनहरा तेल अलग होता दिख रहा है।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Mash Rajma & Simmer', hi: 'राजमा मैश करें और उबालें'},
    durationHint: {en: '10–15 mins uncovered', hi: '10–15 मिनट खुला उबालें'},
    heatLevel: {en: 'Low heat', hi: 'धीमी आंच'},
    title: {
      en: 'Add Tender Rajma with Stock, Mash One Small Ladle & Simmer Uncovered 10–15 Minutes',
      hi: 'स्टॉक सहित नरम राजमा डालें, एक छोटी कलछी मैश करें और धीमी आंच पर 10–15 मिनट उबालें',
    },
    instruction: {
      en: 'Pour the completely tender rajma along with its flavourful cooking stock into the glossy masala and stir well. Scoop a small ladle of boiled rajma and mash it against the side of the kadai right into the gravy using the back of your spoon. Simmer uncovered on low heat for 10–15 minutes, stirring occasionally, until the gravy turns naturally thick, unified, and creamy. If it feels too thick, add a splash of hot water—never cold water.',
      hi: 'पूरी तरह नरम उबले राजमा को उसके स्वादिष्ट स्टॉक सहित भुने मसाले में डालें और अच्छी तरह मिलाएं। अब एक छोटी कलछी राजमा लेकर चम्मच के पिछले हिस्से से कढ़ाई के किनारे दबाते हुए सीधे ग्रेवी में मैश कर दें। इसे बिना ढके धीमी आंच पर 10–15 मिनट तक बीच-बीच में चलाते हुए उबलने दें जब तक ग्रेवी प्राकृतिक रूप से गाढ़ी और क्रीमी न हो जाए। अगर ग्रेवी ज़्यादा गाढ़ी लगे तो थोड़ा गर्म पानी मिलाएं—ठंडा पानी कभी न डालें।',
    },
    tip: {
      en: 'Mashing a small portion of cooked beans releases natural starch that binds the curry into velvety dhaba-style creaminess—zero cream or flour required.',
      hi: 'थोड़े से उबले राजमा मैश करने से प्राकृतिक गाढ़ापन आता है और बिना क्रीम या आटे के ढाबा स्टाइल मखमली ग्रेवी तैयार हो जाती है।',
    },
    image: PUNJABI_RAJMA_IMAGES.stepSimmer,
    imageAlt: {
      en: 'Heavy dark kadai on a low stovetop flame filled with Punjabi rajma masala simmering uncovered with gentle bubbles as a metal ladle presses and mashes a small scoop of soft kidney beans directly into the thickening gravy.',
      hi: 'धीमी आंच पर भारी कढ़ाई में खुला उबलता पंजाबी राजमा मसाला जिसमें कलछी से थोड़े नरम राजमा को ग्रेवी में मैश किया जा रहा है।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Finish & Serve Hot', hi: 'गरम मसाला मिलाएं और परोसें'},
    durationHint: {en: '2 mins finish', hi: '2 मिनट फाइनल टच'},
    heatLevel: {en: 'Low heat → off', hi: 'धीमी आंच → गैस बंद'},
    title: {
      en: 'Stir in Garam Masala & Fresh Coriander, Rest Briefly & Serve Sunday Style',
      hi: 'गरम मसाला और ताज़ा हरा धनिया मिलाएं व संडे स्टाइल गरमागरम परोसें',
    },
    instruction: {
      en: 'During the final 2 minutes of simmering, sprinkle ¾ tsp garam masala and half of the 3 tbsp chopped fresh coriander into the creamy rajma masala. Taste and adjust salt if needed, then switch off the heat. Garnish with the remaining coriander and serve steaming hot alongside fluffy steamed rice or jeera rice, sliced red onions, fresh lemon wedges, and tangy mango pickle.',
      hi: 'उबलने के आखिरी 2 मिनट में ¾ छोटा चम्मच गरम मसाला और 3 बड़े चम्मच कटे हरे धनिये में से आधा ग्रेवी में मिलाएं। नमक चखकर संतुलित करें और गैस बंद कर दें। ऊपर से बाकी ताज़ा हरा धनिया छिड़कें और गरमागरम राजमा मसाला को उबले चावल या जीरा राइस, कटे लाल प्याज़, नींबू के टुकड़ों और आम के अचार के साथ परोसें।',
    },
    image: PUNJABI_RAJMA_IMAGES.stepServe,
    imageAlt: {
      en: 'Finished thick creamy dhaba-style Punjabi rajma masala in a matte ceramic bowl garnished with fresh green coriander served beside fluffy steamed white rice, crisp red onion rings, a lemon wedge, and a small katori of Indian mango pickle.',
      hi: 'सेरामिक बाउल में तैयार गाढ़ा क्रीमी पंजाबी राजमा मसाला—उबले बासमती चावल, लाल प्याज़ के छल्ले, नींबू का टुकड़ा और आम के अचार के साथ।',
    },
  },
];

/**
 * Exact Heading ("Important Tips") & All 5 Owner-Supplied Tips preserved faithfully
 * with natural Hindi translations and explicit food-safety clarity.
 */
export interface PunjabiRajmaTipItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}

export const PUNJABI_RAJMA_TIPS_SECTION = {
  eyebrow: {
    en: 'Authentic Dhaba Texture & Flavour Guide',
    hi: 'असली ढाबा स्टाइल स्वाद और गाढ़ी ग्रेवी के राज़',
  },
  heading: {
    en: 'Important Tips',
    hi: 'महत्वपूर्ण टिप्स',
  },
  foodSafetyNote: {
    en: 'Food Safety Reminder: Baking soda is only an optional aid for softening old stock—it never makes undercooked kidney beans safe. Always cook rajma thoroughly until completely tender before serving.',
    hi: 'खाद्य सुरक्षा नोट: पुराने राजमा को नरम करने में चुटकी भर बेकिंग सोडा केवल सहायक हो सकता है, लेकिन अधपका राजमा कभी सुरक्षित नहीं होता। परोसने से पहले राजमा को हमेशा पूरी तरह नरम होने तक अच्छी तरह पकाएं।',
  },
  items: [
    {
      id: 'tip-stays-hard',
      heading: {
        en: 'Rajma stays hard after boiling',
        hi: 'उबालने के बाद भी राजमा सख्त रह जाता है',
      },
      body: {
        en: 'Soak the beans for at least 8–10 hours (or overnight) and let the pressure release naturally. If the beans are old stock, a tiny pinch of baking soda while boiling usually helps them soften. Always ensure the rajma is cooked thoroughly until completely tender before serving.',
        hi: 'राजमा को कम से कम 8–10 घंटे (या रातभर) भिगोएं और प्रेशर कुकर की भाप अपने आप निकलने दें। अगर राजमा पुराना स्टॉक है, तो उबालते समय चुटकी भर बेकिंग सोडा डालने से दाने नरम होने में मदद मिलती है। परोसने से पहले हमेशा सुनिश्चित करें कि राजमा पूरी तरह नरम पक चुका है।',
      },
    },
    {
      id: 'tip-gravy-watery',
      heading: {
        en: 'Gravy turns out watery',
        hi: 'ग्रेवी पतली या पानी जैसी बनती है',
      },
      body: {
        en: 'Mash a small ladle of boiled rajma right into the masala with the back of your spoon and simmer uncovered on low heat for 10–15 minutes. It thickens naturally without cream or flour.',
        hi: 'एक छोटी कलछी उबले हुए राजमा को चम्मच के पिछले हिस्से से सीधे मसाले में मैश कर दें और बिना ढके धीमी आंच पर 10–15 मिनट उबालें। बिना क्रीम या आटे के ग्रेवी अपने आप गाढ़ी हो जाती है।',
      },
    },
    {
      id: 'tip-flat-masala',
      heading: {
        en: 'Flat or raw masala taste',
        hi: 'मसाले का स्वाद फीका या कच्चा लगता है',
      },
      body: {
        en: "Don't rush the onion-tomato base on high heat. Cook on medium-low until the onions turn golden brown and oil starts separating from the masala.",
        hi: 'तेज़ आंच पर प्याज़-टमाटर बेस को जल्दबाज़ी में न भूनें। मध्यम-धीमी आंच पर तब तक पकाएं जब तक प्याज़ सुनहरे भूरे न हो जाएं और मसाले से तेल अलग न होने लगे।',
      },
    },
    {
      id: 'tip-boiling-water',
      heading: {
        en: 'Throwing away the boiling water',
        hi: 'उबालने वाला पानी फेंक देना',
      },
      body: {
        en: "Keep that stock for the gravy—it holds the flavor and rich color. If you need to thin the curry out, use hot water instead of cold so the beans don't firm up again.",
        hi: 'उस स्टॉक को ग्रेवी के लिए बचाकर रखें—उसी में असली स्वाद और गहरा रंग होता है। अगर करी को पतला करना हो, तो ठंडे की जगह गर्म पानी ही डालें ताकि राजमा फिर से सख्त न पड़ें।',
      },
    },
    {
      id: 'tip-tomatoes-early',
      heading: {
        en: 'Adding tomatoes too early',
        hi: 'टमाटर बहुत जल्दी डाल देना',
      },
      body: {
        en: 'Skip tomatoes while pressure-cooking the beans, as the acidity can keep them from softening quickly. Add them only during the tadka stage.',
        hi: 'राजमा को प्रेशर-कुक करते समय टमाटर न डालें, क्योंकि टमाटर की खटास से दाने जल्दी नरम नहीं होते। टमाटर हमेशा केवल तड़का/मसाला बनाते समय ही डालें।',
      },
    },
  ] as PunjabiRajmaTipItem[],
};

/**
 * Dedicated Serving Suggestions & Concise Food-Safe Storage Guidance (Parts 11 & 12).
 */
export const PUNJABI_RAJMA_SERVING = {
  heading: {
    en: 'Serving Suggestions',
    hi: 'परोसने के सुझाव',
  },
  intro: {
    en: 'Keep the comforting Sunday lunch tradition alive by spooning hot, thick Punjabi rajma masala generously over fluffy steamed rice or fragrant jeera rice. It also pairs wonderfully with soft roti, chapati, flaky paratha, or warm naan.',
    hi: 'संडे लंच की पारंपरिक रौनक के लिए गर्मागर्म, गाढ़े पंजाबी राजमा मसाले को उबले बासमती चावल या खुशबूदार जीरा राइस के ऊपर परोसें। यह नरम रोटी, चपाती, परतदार पराठे और गर्मागर्म नान के साथ भी बेहद स्वादिष्ट लगता है।',
  },
  pairings: [
    {en: 'Steamed Basmati Rice (Classic Sunday Rajma Chawal)', hi: 'उबले बासमती चावल (क्लासिक संडे राजमा चावल)'},
    {en: 'Fragrant Jeera Rice', hi: 'खुशबूदार जीरा राइस'},
    {en: 'Soft Roti, Chapati, Paratha, or Naan', hi: 'नरम रोटी, चपाती, पराठा या नान'},
    {en: 'Crisp Sliced Red Onions, Fresh Lemon Wedges & Tangy Mango Pickle', hi: 'कटे हुए लाल प्याज़, ताज़ा नींबू का टुकड़ा और चटपटा आम का अचार'},
  ],
};

export const PUNJABI_RAJMA_STORAGE = {
  heading: {
    en: 'Storage & Reheating',
    hi: 'स्टोरेज और दोबारा गरम करने का तरीका',
  },
  points: [
    {
      title: {en: 'Refrigerate Promptly in an Airtight Container', hi: 'एयरटाइट डिब्बे में तुरंत फ्रिज में रखें'},
      body: {
        en: 'Do not leave cooked rajma sitting at room temperature for extended periods. Once it cools down from hot, transfer leftovers promptly into a clean, airtight container and refrigerate.',
        hi: 'पके हुए राजमा को लंबे समय तक रूम टेम्परेचर पर बाहर न छोड़ें। हल्का ठंडा होते ही बचे हुए राजमा को साफ एयरटाइट डिब्बे में भरकर तुरंत फ्रिज में रख दें।',
      },
    },
    {
      title: {en: 'Reheat Thoroughly with a Splash of Hot Water', hi: 'थोड़े गर्म पानी के साथ अच्छी तरह दोबारा गरम करें'},
      body: {
        en: 'Rajma gravy naturally thickens further in the refrigerator. Reheat thoroughly on the stovetop until piping hot throughout, stirring in a little hot water to restore its creamy consistency.',
        hi: 'फ्रिज में रखने पर राजमा की ग्रेवी और गाढ़ी हो जाती है। गैस पर पूरी तरह अच्छी तरह गरम होने तक पकाएं और क्रीमी गाढ़ापन वापस लाने के लिए थोड़ा सा गर्म पानी मिलाएं।',
      },
    },
  ],
};

export interface PunjabiRajmaNutritionTotals {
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
 * Honest USDA-derived nutrition totals for the complete 4-serving pot of Punjabi Rajma Masala
 * (curry alone, excluding rice/roti):
 * - 200 g dried red kidney beans: 666 kcal, 47.2 g protein, 120.0 g carbs, 1.7 g fat, 0.2 g sat fat, 30.4 g fibre, 4.2 g sugar, 48 mg sodium
 * - 30 g (2 tbsp) oil/ghee: 265 kcal, 0 g protein, 0 g carbs, 30.0 g fat, 4.2 g sat fat, 0 g fibre, 0 g sugar, 0 mg sodium
 * - 180 g onions: 72 kcal, 2.0 g protein, 16.8 g carbs, 0.2 g fat, 0.1 g sat fat, 3.1 g fibre, 7.6 g sugar, 7 mg sodium
 * - 240 g ripe tomatoes: 43 kcal, 2.1 g protein, 9.3 g carbs, 0.5 g fat, 0.1 g sat fat, 2.9 g fibre, 6.3 g sugar, 12 mg sodium
 * - Ginger, garlic, green chillies, whole & powdered spices, fresh coriander: 54 kcal, 2.3 g protein, 10.1 g carbs, 1.4 g fat, 0.2 g sat fat, 2.8 g fibre, 0.7 g sugar, 18 mg sodium
 * - 5 g (1 tsp) salt: 0 kcal, 1,938 mg sodium
 * Whole 4-serving pot: 1,100 kcal, 53.6 g protein, 156.2 g carbs, 33.8 g fat, 4.8 g sat fat, 39.2 g fibre, 18.8 g sugar, 2,023 mg sodium.
 * Per serving (1 generous bowl, ¼ pot): 275 kcal, 13.4 g protein, 39.1 g carbs, 8.5 g fat, 1.2 g sat fat, 9.8 g fibre, 4.7 g sugar, 506 mg sodium.
 */
const WHOLE_POT_NUTRITION: PunjabiRajmaNutritionTotals = {
  calories: 1100,
  proteinG: 53.6,
  carbsG: 156.2,
  fatG: 33.8,
  saturatedFatG: 4.8,
  fibreG: 39.2,
  sugarG: 18.8,
  sodiumMg: 2023,
};

function roundOne(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculatePunjabiRajmaNutrition(servings: number): {
  perServing: PunjabiRajmaNutritionTotals;
  totalForSelectedServings: PunjabiRajmaNutritionTotals;
} {
  const baseDivisor = PUNJABI_RAJMA_META.baseServings;

  const perServing: PunjabiRajmaNutritionTotals = {
    calories: Math.round(WHOLE_POT_NUTRITION.calories / baseDivisor),
    proteinG: roundOne(WHOLE_POT_NUTRITION.proteinG / baseDivisor),
    carbsG: roundOne(WHOLE_POT_NUTRITION.carbsG / baseDivisor),
    fatG: roundOne(WHOLE_POT_NUTRITION.fatG / baseDivisor),
    saturatedFatG: roundOne(WHOLE_POT_NUTRITION.saturatedFatG / baseDivisor),
    fibreG: roundOne(WHOLE_POT_NUTRITION.fibreG / baseDivisor),
    sugarG: roundOne(WHOLE_POT_NUTRITION.sugarG / baseDivisor),
    sodiumMg: Math.round(WHOLE_POT_NUTRITION.sodiumMg / baseDivisor),
  };

  const scale = servings / baseDivisor;
  const totalForSelectedServings: PunjabiRajmaNutritionTotals = {
    calories: Math.round(WHOLE_POT_NUTRITION.calories * scale),
    proteinG: roundOne(WHOLE_POT_NUTRITION.proteinG * scale),
    carbsG: roundOne(WHOLE_POT_NUTRITION.carbsG * scale),
    fatG: roundOne(WHOLE_POT_NUTRITION.fatG * scale),
    saturatedFatG: roundOne(WHOLE_POT_NUTRITION.saturatedFatG * scale),
    fibreG: roundOne(WHOLE_POT_NUTRITION.fibreG * scale),
    sugarG: roundOne(WHOLE_POT_NUTRITION.sugarG * scale),
    sodiumMg: Math.round(WHOLE_POT_NUTRITION.sodiumMg * scale),
  };

  return {perServing, totalForSelectedServings};
}

/**
 * Exact 10 Owner-Supplied FAQs (exact English wording preserved verbatim, natural Hindi translations,
 * synced 1:1 with FAQPage JSON-LD, zero invented whistle counts).
 */
export interface PunjabiRajmaFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const PUNJABI_RAJMA_FAQS: PunjabiRajmaFaq[] = [
  {
    id: 'faq-soak-hours',
    question: {
      en: 'How many hours should rajma be soaked before cooking?',
      hi: 'पकाने से पहले राजमा को कितने घंटे भिगोना चाहिए?',
    },
    answer: {
      en: 'Soak dried rajma for at least 8–10 hours or overnight in plenty of water. Drain and rinse before cooking. Proper soaking helps the beans cook more evenly and become tender. If the beans are still hard, they need further cooking.',
      hi: 'सूखे राजमा को पर्याप्त पानी में कम से कम 8–10 घंटे या रातभर भिगोएं। पकाने से पहले पानी छानकर ताज़े पानी से धो लें। अच्छी तरह भिगोने से दाने एकसमान पकते हैं और नरम हो जाते हैं। अगर राजमा तब भी सख्त लगे, तो उसे और पकाने की ज़रूरत है।',
    },
  },
  {
    id: 'faq-pressure-whistles',
    question: {
      en: 'How many whistles are needed to cook rajma in a pressure cooker?',
      hi: 'प्रेशर कुकर में राजमा पकाने के लिए कितनी सीटी चाहिए?',
    },
    answer: {
      en: 'The number of whistles depends on the rajma variety, age, soaking time, cooker and heat level. Instead of relying only on whistles, check that the beans are completely soft and mash easily between your fingers or with a spoon. Continue cooking if they remain firm.',
      hi: 'सीटी की संख्या राजमा की किस्म, पुरानापन, भिगोने के समय, कुकर और आंच पर निर्भर करती है। केवल सीटी की गिनती पर निर्भर रहने के बजाय जांचें कि राजमा पूरी तरह नरम हो गया है और उंगली या चम्मच से आसानी से दब रहा है। सख्त रहने पर इसे आगे और पकाएं।',
    },
  },
  {
    id: 'faq-thick-without-cream',
    question: {
      en: 'How to make Punjabi rajma masala gravy thick and creamy without cream?',
      hi: 'बिना क्रीम के पंजाबी राजमा मसाला की ग्रेवी गाढ़ी और क्रीमी कैसे बनाएं?',
    },
    answer: {
      en: 'Mash a small ladle of fully cooked rajma and mix it into the masala. Simmer the curry uncovered on low heat for about 10–15 minutes, stirring occasionally. The mashed beans naturally thicken the gravy without requiring cream or flour.',
      hi: 'एक छोटी कलछी पूरी तरह पके हुए राजमा को मैश करके मसाले में मिला दें। करी को बिना ढके धीमी आंच पर बीच-बीच में चलाते हुए लगभग 10–15 मिनट उबालें। मैश किए हुए राजमा बिना क्रीम या आटे के ही ग्रेवी को प्राकृतिक रूप से गाढ़ा और क्रीमी बना देते हैं।',
    },
  },
  {
    id: 'faq-quick-soak',
    question: {
      en: 'How to boil rajma quickly without soaking overnight?',
      hi: 'बिना रातभर भिगोए राजमा को जल्दी कैसे उबालें?',
    },
    answer: {
      en: 'If you have not soaked rajma overnight, use a quick-soaking method: boil the beans briefly, turn off the heat and leave them covered in the hot water for about an hour. Drain, rinse and pressure-cook in fresh water until completely tender. Cooking time varies with the bean variety and age. Never serve undercooked rajma.',
      hi: 'यदि आपने राजमा रातभर नहीं भिगोया है, तो क्विक-सोक तरीका अपनाएं: राजमा को पानी में थोड़ी देर उबालें, गैस बंद करें और ढककर उसी गर्म पानी में लगभग एक घंटे छोड़ दें। फिर पानी छानें, ताज़े पानी से धोएं और नए पानी में पूरी तरह नरम होने तक प्रेशर-कुक करें। पकने का समय राजमा की किस्म व उम्र पर निर्भर करता है। अधपका राजमा कभी न परोसें।',
    },
  },
  {
    id: 'faq-stays-hard',
    question: {
      en: 'Why does rajma stay hard even after pressure cooking?',
      hi: 'प्रेशर कुकिंग के बाद भी राजमा सख्त क्यों रह जाता है?',
    },
    answer: {
      en: 'Rajma may remain hard because it is old, was not soaked sufficiently, or has not been cooked long enough. Acidic ingredients such as tomatoes should be added after the beans have softened. Continue cooking until the rajma is completely tender.',
      hi: 'राजमा पुराना होने, पर्याप्त न भीगने या कम समय पकने के कारण सख्त रह सकता है। टमाटर जैसी खट्टी सामग्री हमेशा राजमा के नरम होने के बाद ही डालनी चाहिए। जब तक राजमा पूरी तरह नरम न हो जाए, उसे आगे पकाते रहें।',
    },
  },
  {
    id: 'faq-canned-beans',
    question: {
      en: 'Can I make Punjabi rajma masala with canned kidney beans?',
      hi: 'क्या मैं डिब्बाबंद (canned) राजमा से पंजाबी राजमा मसाला बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Canned kidney beans can be used as a shortcut. Drain and rinse them before adding them to the prepared onion-tomato masala. Since they are already cooked, simmer gently until the beans absorb the gravy flavour. Adjust the cooking time accordingly.',
      hi: 'हाँ। शॉर्टकट के तौर पर डिब्बाबंद किडनी बीन्स का इस्तेमाल किया जा सकता है। तैयार प्याज़-टमाटर मसाले में डालने से पहले उन्हें छानकर साफ पानी से धो लें। चूंकि वे पहले से पके होते हैं, इसलिए मसाले का स्वाद अच्छे से समाने तक धीमी आंच पर उबालें और समय उसी अनुसार कम रखें।',
    },
  },
  {
    id: 'faq-best-rajma-type',
    question: {
      en: 'Which type of rajma is best for making Punjabi rajma masala?',
      hi: 'पंजाबी राजमा मसाला बनाने के लिए कौन-सा राजमा सबसे अच्छा होता है?',
    },
    answer: {
      en: 'Chitra rajma and red kidney beans are both used for rajma masala. Choose good-quality beans that cook evenly and become soft. The final texture depends on the bean variety, freshness, soaking and cooking method.',
      hi: 'राजमा मसाला के लिए चित्रा राजमा और लाल राजमा दोनों का उपयोग किया जाता है। अच्छी गुणवत्ता वाला ताज़ा राजमा चुनें जो एकसमान पककर मुलायम हो जाए। अंतिम टेक्सचर राजमा की किस्म, ताज़गी, भिगोने और पकाने के तरीके पर निर्भर करता है।',
    },
  },
  {
    id: 'faq-boiling-water',
    question: {
      en: 'Should I throw away the water used to boil rajma?',
      hi: 'क्या राजमा उबालने वाला पानी फेंक देना चाहिए?',
    },
    answer: {
      en: 'If the rajma has been properly soaked and cooked, its cooking liquid can be used in the gravy for extra flavour and colour. Keep enough stock to adjust the consistency. Discard soaking water and use fresh water for cooking.',
      hi: 'यदि राजमा को सही तरीके से भिगोकर और ताज़े पानी में पकाया गया है, तो उसके उबलने वाले स्टॉक को अतिरिक्त स्वाद और रंग के लिए ग्रेवी में इस्तेमाल किया जा सकता है। गाढ़ापन संतुलित करने के लिए पर्याप्त स्टॉक बचाएं। हमेशा भिगोने वाला पानी फेंकें और उबालने के लिए ताज़ा पानी लें।',
    },
  },
  {
    id: 'faq-dhaba-secret',
    question: {
      en: 'What is the secret to authentic dhaba-style rajma masala?',
      hi: 'असली ढाबा-स्टाइल राजमा मसाला बनाने का राज़ क्या है?',
    },
    answer: {
      en: 'A well-cooked onion-tomato masala, properly softened rajma and slow simmering help create a rich dhaba-style gravy. Mashing a small portion of cooked beans into the masala gives it a naturally thick texture. Finish with suitable spices and a gentle simmer so the flavours come together.',
      hi: 'अच्छी तरह भुना हुआ प्याज़-टमाटर मसाला, पूरी तरह नरम पका राजमा और धीमी आंच पर उबालना असली ढाबा-स्टाइल गाढ़ी ग्रेवी बनाते हैं। थोड़े उबले राजमा को मसाले में मैश करने से प्राकृतिक गाढ़ापन आता है। अंत में सही मसाले मिलाकर हल्की आंच पर पकाने से सभी स्वाद आपस में घुल-मिल जाते हैं।',
    },
  },
  {
    id: 'faq-what-goes-best',
    question: {
      en: 'What goes best with Punjabi rajma masala besides steamed rice?',
      hi: 'उबले चावल के अलावा पंजाबी राजमा मसाला के साथ और क्या सबसे अच्छा लगता है?',
    },
    answer: {
      en: 'Punjabi rajma masala also pairs well with jeera rice, roti, chapati, paratha and naan. Serve it with sliced red onions, lemon wedges and mango pickle for a traditional meal.',
      hi: 'पंजाबी राजमा मसाला जीरा राइस, रोटी, चपाती, पराठा और नान के साथ भी बेहद स्वादिष्ट लगता है। पारंपरिक स्वाद के लिए इसे कटे लाल प्याज़, नींबू के टुकड़ों और आम के अचार के साथ परोसें।',
    },
  },
];

export interface PunjabiRajmaRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const RELATED_BAKERY_SLUGS = [
  'tropical-sunrise-mocktail',
  'mango-cream-dessert-cups',
  'strawberry-frozen-yogurt',
  'bakery-blueberry-muffins',
] as const;

const RELATED_HINDI_MAP: Record<string, {title: string; category: string; summary: string}> = {
  'tropical-sunrise-mocktail': {
    title: 'ट्रॉपिकल सनराइज मॉकटेल',
    category: 'लंच पेयरिंग ड्रिंक',
    summary: 'मसालेदार पंजाबी लंच के साथ ताज़गी देने वाला फ्रूटी और सिट्रसी मॉकटेल।',
  },
  'mango-cream-dessert-cups': {
    title: 'लेयर्ड मैंगो क्रीम कप्स',
    category: 'स्वीट लंच फिनिश',
    summary: 'संडे लंच के बाद झटपट परोसने के लिए पके आम से बने क्रीमी डेज़र्ट कप्स।',
  },
  'strawberry-frozen-yogurt': {
    title: 'स्ट्रॉबेरी फ्रोज़न योगर्ट',
    category: 'कूलिंग डेज़र्ट',
    summary: 'ताज़ी स्ट्रॉबेरी और दही से बना हल्का, ठंडा और रिफ्रेशिंग मीठा ट्रीट।',
  },
  'bakery-blueberry-muffins': {
    title: 'सॉफ्ट बेकरी ब्लूबेरी मफिन्स',
    category: 'बेकरी ट्रीट्स',
    summary: 'नरम और रसीले होममेड ब्लूबेरी मफिन्स जो चाय के समय के लिए परफेक्ट हैं।',
  },
};

export const PUNJABI_RAJMA_RELATED: PunjabiRajmaRelatedItem[] = [
  {
    title: {
      en: CLOUD_SOFT_IDLI_META.title,
      hi: CLOUD_SOFT_IDLI_META.titleHi,
    },
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    categoryLabel: {
      en: 'South Indian Breakfast',
      hi: 'साउथ इंडियन रेसिपी',
    },
    timeLabel: {
      en: '10–12 mins steam',
      hi: '10–12 मिनट भाप',
    },
    difficultyLabel: {
      en: CLOUD_SOFT_IDLI_META.difficulty,
      hi: CLOUD_SOFT_IDLI_META.difficultyHi,
    },
    summary: {
      en: CLOUD_SOFT_IDLI_META.shortSummary,
      hi: CLOUD_SOFT_IDLI_META.shortSummaryHi,
    },
  },
  {
    title: {
      en: KANDA_POHA_META.title,
      hi: KANDA_POHA_META.titleHi,
    },
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    categoryLabel: {
      en: 'Indian Recipes',
      hi: 'इंडियन रेसिपीज़',
    },
    timeLabel: {
      en: `${KANDA_POHA_META.totalMinutes} mins`,
      hi: `${KANDA_POHA_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {
      en: KANDA_POHA_META.difficulty,
      hi: KANDA_POHA_META.difficultyHi,
    },
    summary: {
      en: KANDA_POHA_META.shortSummary,
      hi: KANDA_POHA_META.shortSummaryHi,
    },
  },
  ...RELATED_BAKERY_SLUGS.map((slug) => {
    const found = BAKERY_AND_DRINK_RECIPES.find((r) => r.slug === slug);
    const hiInfo = RELATED_HINDI_MAP[slug];
    const totalMins = found ? found.prepMinutes + found.cookMinutes : 15;
    return {
      title: {
        en: found?.title ?? slug,
        hi: hiInfo?.title ?? found?.title ?? slug,
      },
      path: `/recipes/${slug}`,
      image: found?.image ?? PUNJABI_RAJMA_IMAGES.hero,
      categoryLabel: {
        en: found?.cuisine ?? 'CRAVE & COOK',
        hi: hiInfo?.category ?? 'CRAVE & COOK',
      },
      timeLabel: {
        en: `${totalMins} mins`,
        hi: `${totalMins} मिनट`,
      },
      difficultyLabel: {
        en: found?.difficulty ?? 'Easy',
        hi:
          found?.difficulty === 'Easy'
            ? 'आसान'
            : found?.difficulty === 'Medium'
              ? 'मध्यम'
              : 'खास',
      },
      summary: {
        en: found?.summary ?? '',
        hi: hiInfo?.summary ?? found?.summary ?? '',
      },
    };
  }),
];

/**
 * Catalog entry used by RECIPES so this article appears strictly inside:
 * - Lunch Recipes (/recipes/category/lunch)
 * - Indian Lunch Recipes (/recipes/category/lunch/indian-lunch-recipes)
 * - Vegetarian Lunch Recipes (/recipes/category/lunch/vegetarian-lunch-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 * Strictly NOT placed under Breakfast or Dinner.
 */
export const PUNJABI_RAJMA_CATALOG_RECIPE: Recipe = {
  slug: PUNJABI_RAJMA_SLUG,
  customPath: PUNJABI_RAJMA_PATH,
  title: PUNJABI_RAJMA_META.title,
  summary: PUNJABI_RAJMA_META.shortSummary,
  intro: PUNJABI_RAJMA_ABOUT.body.en,
  image: PUNJABI_RAJMA_IMAGES.hero,
  imageAlt: PUNJABI_RAJMA_META.heroAlt,
  author: PUNJABI_RAJMA_META.authorName,
  publishedAt: PUNJABI_RAJMA_META.publishedDate,
  prepMinutes: PUNJABI_RAJMA_META.prepMinutes,
  cookMinutes: PUNJABI_RAJMA_META.cookMinutes,
  servings: PUNJABI_RAJMA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'North Indian',
  foodType: 'Lunch',
  keywords: [
    PUNJABI_RAJMA_META.primaryKeyword,
    ...PUNJABI_RAJMA_META.secondaryKeywords,
    'indian lunch',
    'rajma masala',
    'punjabi rajma',
    'rajma chawal',
  ],
  dietary: ['Vegetarian', 'Gluten-Free'],
  categories: ['lunch', 'indian', 'vegetarian'],
  ingredients: PUNJABI_RAJMA_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: PUNJABI_RAJMA_STEPS.map((s) => s.instruction.en),
  cookingTips: PUNJABI_RAJMA_TIPS_SECTION.items.map((t) => `${t.heading.en}: ${t.body.en}`),
  substitutions: [
    'Use cooking oil instead of ghee for a fully vegan Punjabi rajma masala.',
    'Use drained, rinsed canned kidney beans as a shortcut and simmer gently in the prepared masala.',
  ],
  storage: PUNJABI_RAJMA_STORAGE.points.map((p) => p.body.en).join(' '),
  servingSuggestions: PUNJABI_RAJMA_SERVING.intro.en,
  nutrition: {
    calories: calculatePunjabiRajmaNutrition(PUNJABI_RAJMA_META.baseServings).perServing.calories,
    proteinG: calculatePunjabiRajmaNutrition(PUNJABI_RAJMA_META.baseServings).perServing.proteinG,
    carbsG: calculatePunjabiRajmaNutrition(PUNJABI_RAJMA_META.baseServings).perServing.carbsG,
    fatG: calculatePunjabiRajmaNutrition(PUNJABI_RAJMA_META.baseServings).perServing.fatG,
    fibreG: calculatePunjabiRajmaNutrition(PUNJABI_RAJMA_META.baseServings).perServing.fibreG,
  },
  faqs: PUNJABI_RAJMA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
