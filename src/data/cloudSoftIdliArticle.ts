import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import type {Recipe} from './recipes';

export type CloudSoftIdliLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const CLOUD_SOFT_IDLI_SLUG = 'no-soda-no-eno-soft-fluffy-plain-idli';
export const CLOUD_SOFT_IDLI_PATH =
  '/recipes/category/breakfast/south-indian-breakfast-recipes/no-soda-no-eno-soft-fluffy-plain-idli';

export const CLOUD_SOFT_IDLI_IMAGES = {
  hero: '/src/assets/images/cloud_soft_idli_hero_1798801338668.jpg',
  stepSoaking: '/src/assets/images/idli_step_soaking_1798801338994.jpg',
  stepGrinding: '/src/assets/images/idli_step_grinding_1798801339365.jpg',
  stepFermented: '/src/assets/images/idli_step_fermented_1798801341119.jpg',
  stepMoulds: '/src/assets/images/idli_step_moulds_1798801340134.jpg',
  stepSteamed: '/src/assets/images/idli_step_steamed_1798801340381.jpg',
} as const;

export const CLOUD_SOFT_IDLI_META = {
  slug: CLOUD_SOFT_IDLI_SLUG,
  path: CLOUD_SOFT_IDLI_PATH,
  title: 'No Soda, No Eno! How to Make Soft and Fluffy Plain Idli at Home',
  titleHi: 'बिना सोडा, बिना ईनो! घर पर सॉफ्ट और फूली हुई प्लेन इडली कैसे बनाएं',
  seoTitle: 'No Soda, No Eno! How to Make Soft and Fluffy Plain Idli at Home | CRAVE & COOK',
  metaDescription:
    'Learn how to make soft and fluffy plain idli at home without soda or Eno. This homemade idli recipe uses proper grinding and fermentation for light, airy idlis.',
  shortSummary:
    'This homemade plain idli recipe shows how to make soft and fluffy plain idli at home without soda or Eno—using a balanced 3:1 idli rice-to-urad dal ratio, soaked thick poha, chilled-water grinding, natural overnight fermentation, and 10–12 minutes of medium-heat stovetop steaming.',
  shortSummaryHi:
    'बिना बेकिंग सोडा या ईनो के घर पर सॉफ्ट और फूली हुई प्लेन इडली बनाने की यह आसान होममेड रेसिपी संतुलित 3:1 इडली चावल व उड़द दाल अनुपात, भीगे हुए मोटे पोहे, ठंडे पानी से पिसाई, रातभर प्राकृतिक खमीर और मध्यम आंच पर 10–12 मिनट की भाप में पकाई पर आधारित है।',
  primaryKeyword: 'Plain Idli Recipe',
  secondaryKeywords: [
    'soft and fluffy idli',
    'homemade fluffy idli',
    'idli without eno and soda',
    'idli without soda',
    'idli without eno',
    'soft plain idli',
    'homemade idli recipe',
    'South Indian idli recipe',
    'fluffy idli recipe',
    'plain idli at home',
    'how to make soft idli at home',
    'homemade idli batter recipe',
    'best rice to urad dal ratio for idli',
    'soft idli recipe with poha',
    'how to ferment idli batter properly',
    'how long to steam plain idli',
    'how to make idli batter in a mixer grinder',
  ],
  categoryName: 'Breakfast Recipes',
  categoryNameHi: 'ब्रेकफास्ट रेसिपीज़',
  categorySlug: 'breakfast',
  subcategoryName: 'South Indian Breakfast Recipes',
  subcategoryNameHi: 'साउथ इंडियन ब्रेकफास्ट रेसिपीज़',
  subcategorySlug: 'south-indian-breakfast-recipes',
  cuisine: 'Indian · South Indian',
  cuisineHi: 'भारतीय · साउथ इंडियन',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietLabel: 'Vegetarian · Vegan · Naturally Gluten-Free',
  dietLabelHi: 'शाकाहारी · वीगन · प्राकृतिक रूप से ग्लूटेन-फ्री',
  cookingMethod: 'Stovetop Steamer / Idli Cooker',
  cookingMethodHi: 'गैस स्टोव स्टीमर / इडली कुकर',
  /**
   * Honest, 100% consistent timing breakdown across visible card, steps, tips, FAQs & JSON-LD:
   * - Active Prep: 25 mins (5 mins washing grains + 15 mins chilled-water grinding & combining + 5 mins greasing & filling moulds)
   * - Soaking: 5 hrs (idli rice & urad dal with fenugreek soaked 5 hrs; thick poha soaked 30 mins in the final half hour)
   * - Fermentation: 8–12 hrs (10 hrs midpoint used for elapsed total)
   * - Steaming / Cook Time: 10–12 mins on medium heat (12 mins upper bound used for schema cookTime)
   * - Resting Time: 2 mins before scooping cleanly with a wet spoon
   * - Total Elapsed Time: 15 hrs 39 mins (25m + 5h + 10h + 12m + 2m)
   */
  prepMinutes: 25,
  soakHours: 5,
  fermentHoursRange: '8–12 hrs',
  fermentHoursRangeHi: '8–12 घंटे',
  fermentMidpointMinutes: 600,
  cookMinutesMin: 10,
  cookMinutes: 12,
  restMinutes: 2,
  totalElapsedMinutes: 939,
  totalElapsedIso: 'PT15H39M',
  baseServings: 4,
  idlisPerServing: 4,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorRoleHi: 'संस्थापक एवं संपादक, CRAVE & COOK',
  publishedDate: '2027-01-01',
  lastUpdated: '2027-01-01',
  tags: [
    'Plain Idli',
    'South Indian Breakfast',
    'No Soda No Eno',
    'Naturally Fermented',
    'Stovetop Steamed',
    'Bilingual',
  ],
  heroAlt:
    'Wide 16:9 landscape view of soft and fluffy homemade plain idlis stacked on a fresh green banana leaf over a matte slate-blue stoneware plate with gentle steam rising and small bowls of tempered coconut chutney and sambar in the background.',
  heroAltHi:
    'गहरे नीले सेरामिक प्लेट पर ताज़े हरे केले के पत्ते के ऊपर रखी सॉफ्ट और फूली हुई होममेड प्लेन इडली—पृष्ठभूमि में नारियल चटनी और सांबर के साथ।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * with a faithful, natural Hindi translation.
 */
export const CLOUD_SOFT_IDLI_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'Nothing beats opening a steaming idli cooker on a quiet morning and seeing perfectly puffed, cloud-soft plain idli ready to eat. I used to think you needed baking soda or Eno to get that spongy texture, until I tried slowing down the grinding and adding a small handful of soaked poha to the batter. With the right rice-to-urad dal ratio and good overnight fermentation, these homemade idlis come out airy, light, and soft even after they cool down—no shortcuts needed.',
    hi: 'शांत सुबह में भाप से भरे इडली कुकर का ढक्कन खोलकर एकदम फूली हुई, रुई जैसी मुलायम प्लेन इडली देखने से बेहतर कुछ नहीं होता। पहले मुझे लगता था कि वह स्पंजी टेक्सचर पाने के लिए बेकिंग सोडा या ईनो ज़रूरी होता है, जब तक मैंने धीरे-धीरे पीसने और घोल में मुट्ठी भर भीगा हुआ पोहा मिलाने का तरीका नहीं आज़माया। सही चावल-उड़द दाल अनुपात और रातभर के अच्छे खमीर के साथ, ये होममेड इडलियां ठंडी होने के बाद भी हल्की, जालीदार और मुलायम बनी रहती हैं—बिना किसी शॉर्टकट के।',
  },
} as const;

export interface CloudSoftIdliQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const CLOUD_SOFT_IDLI_QUICK_JUMP: CloudSoftIdliQuickJumpItem[] = [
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

export type CloudSoftIdliIngredientGroupId = 'soaking' | 'batter' | 'steaming';

export interface CloudSoftIdliIngredient {
  id: string;
  groupId: CloudSoftIdliIngredientGroupId;
  name: BilingualText;
  baseGrams: number;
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

export const CLOUD_SOFT_IDLI_INGREDIENT_GROUPS: {
  id: CloudSoftIdliIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'soaking',
    label: {
      en: 'Grains, Lentils & Soaking Base (3:1 Rice-to-Dal Ratio)',
      hi: 'चावल, उड़द दाल और भिगोने की सामग्री (3:1 अनुपात)',
    },
  },
  {
    id: 'batter',
    label: {
      en: 'Chilled-Water Grinding & Natural Fermentation',
      hi: 'ठंडे पानी से पिसाई और प्राकृतिक खमीर',
    },
  },
  {
    id: 'steaming',
    label: {
      en: 'Steaming & Mould Greasing',
      hi: 'स्टीमिंग और सांचे चिकना करने के लिए',
    },
  },
];

/**
 * Verified Master Formula for 4 servings (16 cloud-soft medium plain idlis, 4 idlis/serving).
 * Exact 3:1 idli rice-to-urad dal ratio by both weight (300 g : 100 g) and volume (1½ cups : ½ cup).
 * Strictly ZERO baking soda and ZERO Eno.
 */
export const CLOUD_SOFT_IDLI_INGREDIENTS: CloudSoftIdliIngredient[] = [
  {
    id: 'idli-rice',
    groupId: 'soaking',
    name: {
      en: 'Idli Rice (short-grain parboiled idli rice)',
      hi: 'इडली चावल (छोटे दाने वाला पारबॉयल्ड इडली चावल)',
    },
    baseGrams: 300,
    gramsPerCup: 200,
    note: {
      en: 'Forms the 3-part base of the 3:1 ratio. Wash 3–4 times until water runs mostly clear, then soak 5 hours in fresh water.',
      hi: '3:1 अनुपात का 3 भाग आधार। पानी साफ होने तक 3–4 बार धोएं और ताज़े पानी में 5 घंटे भिगोएं।',
    },
    schemaLine: '300 g (1½ cups) short-grain parboiled idli rice',
  },
  {
    id: 'urad-dal',
    groupId: 'soaking',
    name: {
      en: 'Whole Skinned Urad Dal (white split or whole black gram)',
      hi: 'साबुत धुली उड़द दाल (सफेद उड़द दाल)',
    },
    baseGrams: 100,
    gramsPerCup: 200,
    note: {
      en: 'Forms the 1-part protein-rich lifting base of the 3:1 ratio—gives the batter its airy natural rise without baking soda or Eno.',
      hi: '3:1 अनुपात का 1 भाग—यही बिना सोडा या ईनो के घोल को हल्का, फूला और स्पंजी बनाता है।',
    },
    schemaLine: '100 g (½ cup) whole skinned white urad dal',
  },
  {
    id: 'thick-poha',
    groupId: 'soaking',
    name: {
      en: 'Thick Poha (flattened rice)',
      hi: 'मोटा पोहा (Thick Poha)',
    },
    baseGrams: 25,
    gramsPerCup: 100,
    note: {
      en: 'A small handful soaked separately for 30 minutes right before grinding—keeps plain idlis pillowy and soft even after cooling.',
      hi: 'पीसने से 30 मिनट पहले अलग से भिगोएं—यह इडलियों को ठंडा होने के बाद भी रुई जैसा मुलायम रखता है।',
    },
    schemaLine: '25 g (¼ cup) thick poha (flattened rice), soaked 30 minutes before grinding',
  },
  {
    id: 'fenugreek-seeds',
    groupId: 'soaking',
    name: {
      en: 'Fenugreek Seeds (Methi Dana)',
      hi: 'मेथी दाना',
    },
    baseGrams: 2,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Soak right alongside the urad dal to support smooth natural fermentation and a gentle aroma.',
      hi: 'उड़द दाल के साथ ही भिगो दें—यह प्राकृतिक खमीर उठने और नरम टेक्सचर में मदद करता है।',
    },
    schemaLine: '½ tsp (2 g) fenugreek seeds (methi dana)',
  },
  {
    id: 'chilled-water',
    groupId: 'batter',
    name: {
      en: 'Chilled Water (for grinding, plus separate water for soaking & steaming)',
      hi: 'ठंडा पानी (पीसने के लिए; भिगोने व स्टीमर के लिए अलग पानी)',
    },
    baseGrams: 360,
    gramsPerCup: 240,
    isLiquidMl: true,
    note: {
      en: 'Add gradually (~160 ml while grinding urad dal until fluffy and ~200 ml for rice & poha) with 1–2 ice cubes if needed so the mixer jar never overheats.',
      hi: 'धीरे-धीरे डालें (लगभग 160 ml उड़द दाल पीसते समय और लगभग 200 ml चावल-पोहा पीसते समय)—मिक्सर गर्म न हो इसके लिए 1–2 आइस क्यूब भी डाल सकते हैं।',
    },
    schemaLine: '360 ml (1½ cups) chilled water for grinding (plus separate water for soaking and steaming)',
  },
  {
    id: 'salt',
    groupId: 'batter',
    name: {
      en: 'Non-Iodised Salt (rock salt or sea salt)',
      hi: 'बिना आयोडीन वाला नमक (सेंधा या समुद्री नमक)',
    },
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Stir in cleanly when combining the freshly ground rice and urad dal batters before overnight fermentation.',
      hi: 'पिसे हुए चावल और उड़द दाल के घोल को मिलाते समय रातभर खमीर रखने से पहले ही डालकर अच्छी तरह मिला दें।',
    },
    schemaLine: '1 tsp (5 g) non-iodised rock or sea salt',
  },
  {
    id: 'greasing-oil',
    groupId: 'steaming',
    name: {
      en: 'Neutral Oil (for lightly brushing idli moulds)',
      hi: 'न्यूट्रल तेल (इडली सांचों पर हल्की चिकनाई के लिए)',
    },
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Just a thin swipe inside each cavity prevents sticking while keeping the idlis light and oil-free tasting.',
      hi: 'हर सांचे में बस हल्की सी परत लगाएं ताकि इडली आसानी से निकल आए और हल्की रहे।',
    },
    schemaLine: '1 tsp (5 g) neutral oil, for lightly greasing idli moulds',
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

export function formatScaledIdliQuantity(
  ingredient: CloudSoftIdliIngredient,
  servings: number,
  lang: CloudSoftIdliLang = 'en',
): string {
  const factor = servings / CLOUD_SOFT_IDLI_META.baseServings;
  const scaledGrams = Math.max(1, Math.round(ingredient.baseGrams * factor));
  const weightUnit = ingredient.isLiquidMl ? 'ml' : 'g';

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

export interface CloudSoftIdliConverterIngredient {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

export const CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS: CloudSoftIdliConverterIngredient[] = [
  {
    id: 'idli-rice',
    label: {en: 'Idli Rice (parboiled short-grain)', hi: 'इडली चावल (पारबॉयल्ड)'},
    gramsPerCup: 200,
    note: {
      en: '1 standard US cup (240 ml) raw idli rice ≈ 200 g (1½ cups = 300 g).',
      hi: '1 स्टैंडर्ड कप (240 ml) कच्चा इडली चावल ≈ 200 ग्राम (1½ कप = 300 ग्राम)।',
    },
  },
  {
    id: 'urad-dal',
    label: {en: 'Whole Skinned Urad Dal', hi: 'धुली सफेद उड़द दाल'},
    gramsPerCup: 200,
    note: {
      en: '1 cup dry whole urad dal ≈ 200 g (½ cup = 100 g — exact 3:1 ratio with 300 g rice).',
      hi: '1 कप सूखी धुली उड़द दाल ≈ 200 ग्राम (½ कप = 100 ग्राम — 300 ग्राम चावल के साथ सटीक 3:1 अनुपात)।',
    },
  },
  {
    id: 'thick-poha',
    label: {en: 'Thick Poha (dry)', hi: 'मोटा पोहा (सूखा)'},
    gramsPerCup: 100,
    note: {
      en: '1 cup dry thick poha ≈ 100 g (¼ cup = 25 g).',
      hi: '1 कप सूखा मोटा पोहा ≈ 100 ग्राम (¼ कप = 25 ग्राम)।',
    },
  },
  {
    id: 'chilled-water',
    label: {en: 'Chilled Water (for grinding)', hi: 'ठंडा पानी (पीसने के लिए)'},
    gramsPerCup: 240,
    note: {
      en: '1 standard cup water = 240 ml (1½ cups = 360 ml total grinding water for 4 servings).',
      hi: '1 स्टैंडर्ड कप पानी = 240 ml (4 सर्विंग के लिए कुल 1½ कप = 360 ml ठंडा पानी)।',
    },
  },
  {
    id: 'fenugreek-seeds',
    label: {en: 'Fenugreek Seeds (Methi Dana)', hi: 'मेथी दाना'},
    gramsPerCup: 192,
    note: {
      en: '½ tsp fenugreek seeds ≈ 2 g (1 tsp ≈ 4 g).',
      hi: '½ छोटा चम्मच मेथी दाना ≈ 2 ग्राम (1 छोटा चम्मच ≈ 4 ग्राम)।',
    },
  },
  {
    id: 'salt',
    label: {en: 'Non-Iodised Rock / Sea Salt', hi: 'बिना आयोडीन नमक (सेंधा / समुद्री)'},
    gramsPerCup: 240,
    note: {
      en: '1 tsp non-iodised rock or sea salt ≈ 5 g.',
      hi: '1 छोटा चम्मच सेंधा या समुद्री नमक ≈ 5 ग्राम।',
    },
  },
];

/**
 * Essential Equipment Only (concise short lines, zero long descriptions).
 */
export interface CloudSoftIdliEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'bowls' | 'mixer' | 'vessel' | 'steamer' | 'moulds' | 'spoon' | 'cups';
}

export const CLOUD_SOFT_IDLI_EQUIPMENT: CloudSoftIdliEquipmentItem[] = [
  {
    id: 'soaking-bowls',
    name: {en: 'Soaking bowls (3)', hi: 'भिगोने के बाउल (3)'},
    iconKey: 'bowls',
  },
  {
    id: 'mixer-grinder',
    name: {en: 'Mixer grinder or wet grinder', hi: 'मिक्सर ग्राइंडर या वेट ग्राइंडर'},
    iconKey: 'mixer',
  },
  {
    id: 'fermentation-vessel',
    name: {en: 'Deep fermentation vessel with lid', hi: 'ढक्कन वाला गहरा खमीर बर्तन'},
    iconKey: 'vessel',
  },
  {
    id: 'idli-steamer',
    name: {en: 'Idli cooker or stovetop steamer', hi: 'इडली कुकर या गैस स्टीमर'},
    iconKey: 'steamer',
  },
  {
    id: 'idli-moulds',
    name: {en: 'Idli plates / moulds', hi: 'इडली प्लेट / सांचे'},
    iconKey: 'moulds',
  },
  {
    id: 'ladle-spoon',
    name: {en: 'Ladle and wet spoon for scooping', hi: 'कलछी और निकालने के लिए गीला चम्मच'},
    iconKey: 'spoon',
  },
  {
    id: 'measuring-cups',
    name: {en: 'Measuring cups and spoons', hi: 'मेज़रिंग कप और चम्मच'},
    iconKey: 'cups',
  },
];

export interface CloudSoftIdliStep {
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

export const CLOUD_SOFT_IDLI_STEPS: CloudSoftIdliStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Wash & Soak', hi: 'धोएं और भिगोएं'},
    durationHint: {en: '5 mins prep · 5 hrs soak', hi: '5 मिनट तैयारी · 5 घंटे भिगोना'},
    heatLevel: {en: 'Room-temp water', hi: 'सामान्य पानी'},
    title: {
      en: 'Wash & Soak Idli Rice, Urad Dal with Fenugreek Seeds, and Thick Poha Separately',
      hi: 'इडली चावल, मेथी के साथ उड़द दाल और मोटे पोहे को अलग-अलग धोकर भिगोएं',
    },
    instruction: {
      en: 'Measure 300 g (1½ cups) idli rice into one bowl and 100 g (½ cup) whole skinned urad dal with ½ tsp fenugreek seeds into a second bowl—keeping the classic 3:1 rice-to-urad dal ratio. Rinse each bowl gently 3–4 times with fresh water until the water turns mostly clear, then cover both with plenty of room-temperature water and soak for 5 hours. About 30 minutes before you are ready to grind, rinse 25 g (¼ cup) thick poha once and soak it in a third small bowl of water so it softens completely.',
      hi: 'सटीक 3:1 अनुपात के लिए एक बाउल में 300 ग्राम (1½ कप) इडली चावल और दूसरे बाउल में 100 ग्राम (½ कप) धुली सफेद उड़द दाल व ½ छोटा चम्मच मेथी दाना नापकर लें। दोनों को ताज़े पानी से 3–4 बार हल्के हाथों से धो लें जब तक पानी काफी हद तक साफ न दिखे। फिर दोनों में पर्याप्त सामान्य पानी डालकर 5 घंटे के लिए भिगो दें। पीसने से लगभग 30 मिनट पहले 25 ग्राम (¼ कप) मोटे पोहे को एक बार धोकर तीसरे छोटे बाउल में भिगो दें ताकि वह पूरी तरह नरम हो जाए।',
    },
    tip: {
      en: 'Soaking the rice and urad dal separately lets you grind the dal until airy and fluffy first, while keeping the rice ever-so-slightly grainy for authentic soft idlis.',
      hi: 'चावल और उड़द दाल को अलग-अलग भिगोने से दाल को एकदम हल्का व फूला पीसा जा सकता है और चावल को हल्का सा रवेदार रखा जा सकता है।',
    },
    image: CLOUD_SOFT_IDLI_IMAGES.stepSoaking,
    imageAlt: {
      en: 'Three clean bowls on a light stone kitchen counter holding soaked short-grain idli rice, whole white urad dal with fenugreek seeds, and softened thick poha beside a stainless-steel strainer.',
      hi: 'किचन काउंटर पर रखे तीन साफ बाउल में भीगे इडली चावल, मेथी दाना सहित सफेद उड़द दाल और भीगा हुआ मोटा पोहा, पास में स्टील की छलनी।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Cold-Water Grinding', hi: 'ठंडे पानी से पिसाई'},
    durationHint: {en: '15 mins grinding', hi: '15 मिनट पिसाई'},
    heatLevel: {en: 'Chilled water', hi: 'ठंडा पानी'},
    title: {
      en: 'Grind Urad Dal Until Fluffy, Then Rice & Poha with Chilled Water & Combine with Salt',
      hi: 'ठंडे पानी से उड़द दाल को फूला हुआ और चावल-पोहे को चिकना पीसकर नमक मिलाएं',
    },
    instruction: {
      en: 'Drain the soaked urad dal and fenugreek seeds. Transfer to a mixer grinder jar (or wet grinder) and grind in short pulses, adding chilled water a little at a time (~160 ml total, plus 1–2 ice cubes if the jar feels warm) until the dal turns silky, pale, and visibly light and aerated. Scoop it into a large deep fermentation vessel. Next, drain the soaked idli rice and soaked thick poha, transfer them to the jar, and grind with the remaining chilled water (~200 ml) to a smooth, very fine semolina-like consistency—never thick paste or watery. Pour the rice-poha batter over the urad dal batter, add 1 tsp non-iodised salt, and mix thoroughly for 1–2 minutes until evenly combined into a thick, pourable batter that drops softly off a ladle.',
      hi: 'भीगी हुई उड़द दाल और मेथी दाना का पानी छान लें। इसे मिक्सर ग्राइंडर जार (या वेट ग्राइंडर) में डालें और थोड़ा-थोड़ा ठंडा पानी (लगभग 160 ml, ज़रूरत हो तो 1–2 आइस क्यूब) डालते हुए रुक-रुक कर तब तक पीसें जब तक दाल एकदम सफेद, चिकनी और फूली-हल्की न हो जाए। इसे एक बड़े गहरे बर्तन में निकाल लें। अब भीगे इडली चावल और भीगे मोटे पोहे का पानी छानकर जार में डालें और बचा ठंडा पानी (लगभग 200 ml) डालकर बहुत बारीक रवे जैसी चिकनी बनावट में पीस लें। चावल-पोहे के घोल को उड़द दाल के घोल में मिलाएं, 1 छोटा चम्मच बिना आयोडीन वाला नमक डालें और 1–2 मिनट अच्छी तरह फेंटकर एकसार, गाढ़ा पर आसानी से गिरने वाला घोल तैयार करें।',
    },
    tip: {
      en: 'Always pause between bursts and use chilled water—an overheated mixer jar slows down natural fermentation. Avoid running the mixer continuously.',
      hi: 'मिक्सर को लगातार न चलाएं और हमेशा ठंडा पानी इस्तेमाल करें—जार गर्म होने से प्राकृतिक खमीर धीमा पड़ जाता है।',
    },
    image: CLOUD_SOFT_IDLI_IMAGES.stepGrinding,
    imageAlt: {
      en: 'Stainless-steel Indian mixer grinder jar filled with smooth, aerated ivory-white idli batter next to a glass of iced chilled water and a metal spatula on a stone counter.',
      hi: 'स्टेनलेस-स्टील मिक्सर ग्राइंडर जार में ताज़ा पिसा हुआ चिकना और हल्का सफेद इडली बैटर, पास में बर्फ वाला ठंडा पानी और स्पैचुला।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Overnight Fermentation', hi: 'रातभर खमीर उठाएं'},
    durationHint: {en: '8–12 hrs ferment', hi: '8–12 घंटे खमीर'},
    heatLevel: {en: 'Warm, draft-free spot', hi: 'गर्म, हवा-रहित जगह'},
    title: {
      en: 'Ferment Overnight Until Doubled & Airy, Then Fold Gently Once or Twice',
      hi: 'रातभर खमीर उठने दें, फिर केवल एक-दो बार हल्के हाथ से चलाएं',
    },
    instruction: {
      en: 'Choose a deep vessel with plenty of headroom so the batter has room to double in volume without overflowing. Cover loosely with a lid and leave it in a warm, draft-free spot for 8–12 hours (longer in winter—you may place the covered vessel inside a switched-off oven with the light on if available). When ready, properly fermented batter nearly doubles in size, looks airy with tiny honeycomb bubbles throughout, and smells mildly sour—never sharply tangy. Do NOT stir vigorously: insert a ladle and fold gently just once or twice to preserve the trapped fermentation air. Check consistency—it should coat the ladle thickly and ribbon down cleanly.',
      hi: 'खमीर के लिए हमेशा गहरा बर्तन चुनें जिसमें घोल के दोगुना फूलने की पर्याप्त जगह हो। ढक्कन को हल्का ढककर बर्तन को किसी गर्म, हवा-रहित जगह पर 8–12 घंटे के लिए रख दें (सर्दियों में ज़्यादा समय लग सकता है—बंद ओवन के अंदर लाइट ऑन करके भी रख सकते हैं)। सही खमीर उठने पर बैटर लगभग दोगुना फूल जाता है, उसमें बारीक हवा के बुलबुले दिखते हैं और हल्की-मीठी खटास की खुशबू आती है। अब इसे तेज़ी से बिल्कुल न फेंटें—कलछी से बस एक-दो बार बेहद हल्के हाथ से फोल्ड करें ताकि अंदर की हवा बनी रहे।',
    },
    tip: {
      en: 'Over-mixing fermented batter knocks out the natural air bubbles and leads to flat, dense idlis. Zero baking soda or Eno is needed when you respect the air inside.',
      hi: 'खमीर उठे घोल को ज़ोर से फेंटने से हवा के बुलबुले निकल जाते हैं और इडली चपटी बनती है। हल्के हाथ से मिलाने पर बिना सोडा या ईनो के ही इडली फूली बनती है।',
    },
    image: CLOUD_SOFT_IDLI_IMAGES.stepFermented,
    imageAlt: {
      en: 'Deep brushed stainless-steel vessel filled with naturally fermented white idli batter doubled in volume and dotted with fine airy fermentation bubbles alongside a lid and ladle.',
      hi: 'गहरे स्टील के बर्तन में दोगुना फूला हुआ, बारीक बुलबुलों से भरा प्राकृतिक रूप से खमीर उठा सफेद इडली बैटर और पास रखी कलछी व ढक्कन।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Prepare Steamer & Fill Moulds', hi: 'स्टीमर तैयार करें व सांचे भरें'},
    durationHint: {en: '5 mins prep', hi: '5 मिनट तैयारी'},
    heatLevel: {en: 'Medium heat (simmering water)', hi: 'मध्यम आंच (भाप तैयार)'},
    title: {
      en: 'Bring Steamer Water to a Gentle Boil, Grease Idli Moulds & Fill ¾ Full',
      hi: 'स्टीमर में पानी उबालें, सांचों पर हल्का तेल लगाएं और ¾ हिस्से तक बैटर भरें',
    },
    instruction: {
      en: 'Pour about 1½–2 inches of water into the base of your idli cooker or stovetop steamer and bring it to a steady simmer over medium heat so steam is ready before the plates go in. While the water heats, brush each idli cavity very lightly with neutral oil. Gently ladle the airy fermented batter into each greased mould, filling every cavity about ¾ full to leave room for the idlis to puff upward cleanly. Stack the idli stand plates so the holes of each plate sit over the filled cavities below for even steam circulation.',
      hi: 'इडली कुकर या गैस स्टीमर के तले में लगभग 1½–2 इंच पानी डालें और मध्यम आंच पर उबलने रखें ताकि सांचे रखने से पहले अच्छी भाप बन जाए। पानी गर्म होते समय हर इडली सांचे में ब्रश से बेहद हल्का तेल लगाएं। अब कलछी से हल्के हाथ से फूला हुआ बैटर हर सांचे में लगभग ¾ हिस्से तक भरें ताकि भाप में इडलियों को ऊपर फूलने की जगह मिले। प्लेटों को स्टैंड में इस तरह जमाएं कि ऊपर वाली प्लेट के छेद नीचे भरी इडली के ठीक ऊपर आएं।',
    },
    image: CLOUD_SOFT_IDLI_IMAGES.stepMoulds,
    imageAlt: {
      en: 'Four-cavity stainless-steel idli mould lightly greased and filled three-quarters full with smooth aerated white batter beside a steaming stovetop idli pot, oil dish, and basting brush.',
      hi: 'हल्के तेल लगी स्टील की इडली प्लेट के सांचों में ¾ हिस्से तक भरा हुआ फूला सफेद बैटर, पास में भाप देता स्टीमर, तेल की कटोरी और ब्रश।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Steam, Rest & Unmould', hi: 'भाप में पकाएं, रेस्ट दें व निकालें'},
    durationHint: {en: '10–12 mins steam · 2 mins rest', hi: '10–12 मिनट भाप · 2 मिनट रेस्ट'},
    heatLevel: {en: 'Medium heat', hi: 'मध्यम आंच'},
    title: {
      en: 'Steam on Medium Heat for 10–12 Minutes, Rest 2 Minutes & Scoop with a Wet Spoon',
      hi: 'मध्यम आंच पर 10–12 मिनट भाप में पकाएं, 2 मिनट रेस्ट दें और गीले चम्मच से निकालें',
    },
    instruction: {
      en: 'Lower the filled idli stand carefully into the steaming pot and cover tightly with the lid (if using a pressure cooker without a whistle, leave the weight/whistle off). Steam on medium heat for 10–12 minutes—never on high heat, which dries out the edges. Check doneness by inserting a clean toothpick or skewer into the centre of an idli; it should come out clean with no wet batter clinging. Turn off the stove, uncover, and let the cooked idlis rest for 2 minutes so the surface sets cleanly. Dip a thin metal spoon in plain water and run it gently around the edge of each cavity to scoop out intact, cloud-soft plain idlis. Serve warm with hot sambar and fresh coconut chutney.',
      hi: 'भरे हुए इडली स्टैंड को सावधानी से भाप वाले बर्तन में रखें और ढक्कन अच्छी तरह बंद कर दें (प्रेशर कुकर इस्तेमाल करें तो सीटी हटाकर रखें)। मध्यम आंच (Medium heat) पर 10–12 मिनट तक भाप में पकाएं—तेज़ आंच पर न पकाएं वरना किनारे सूख जाएंगे। बीच में साफ टूथपिक डालकर जांचें; साफ बाहर आए तो इडली पक चुकी है। गैस बंद करें, ढक्कन हटाएं और पकी हुई इडलियों को 2 मिनट रेस्ट करने दें। इसके बाद एक पतले चम्मच को सादे पानी में डुबोकर किनारों से घुमाते हुए साबुत, रुई जैसी मुलायम प्लेन इडलियां निकाल लें और गर्मागर्म सांबर व ताज़ी नारियल चटनी के साथ परोसें।',
    },
    tip: {
      en: 'Waiting 2 minutes before unmoulding with a wet spoon keeps the bottom neat and prevents tearing.',
      hi: '2 मिनट रुककर गीले चम्मच से निकालने से इडली बिना टूटे सांचे से एकदम साफ बाहर निकल आती है।',
    },
    image: CLOUD_SOFT_IDLI_IMAGES.stepSteamed,
    imageAlt: {
      en: 'Freshly steamed puffed cloud-soft white plain idlis resting in a stainless-steel idli plate beside a dark ceramic plate displaying a whole idli and a halved idli revealing an airy spongy honeycomb crumb next to a wet spoon in a small water bowl.',
      hi: 'स्टील की इडली प्लेट में ताज़ी भाप में पकी फूली हुई सफेद प्लेन इडलियां और गहरे प्लेट में एक साबुत व एक आधी कटी जालीदार मुलायम इडली, पास में पानी की कटोरी में गीला चम्मच।',
    },
  },
];

/**
 * Exact Heading ("My Baking Tips") & Exact 5 Owner-Supplied Tips preserved
 * with their bold short headings, practical cooking guidance, and natural Hindi translations.
 */
export interface CloudSoftIdliTipItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}

export const CLOUD_SOFT_IDLI_TIPS_SECTION = {
  eyebrow: {
    en: 'Natural Fermentation & Steaming Secrets',
    hi: 'बिना सोडा-ईनो के मुलायम इडली बनाने के खास टिप्स',
  },
  heading: {
    en: 'My Baking Tips',
    hi: 'मेरे बेकिंग टिप्स',
  },
  items: [
    {
      id: 'tip-check-batter',
      heading: {
        en: 'Check the batter',
        hi: 'बैटर (घोल) की जांच करें',
      },
      body: {
        en: 'Properly fermented idli batter almost doubles in size, looks airy with tiny bubbles, and smells mildly sour—not sharply tangy.',
        hi: 'सही तरीके से खमीर उठा हुआ इडली बैटर लगभग दोगुना फूल जाता है, उसमें बारीक हवा के बुलबुले दिखते हैं और हल्की खटास की खुशबू आती है—तीखी या ज़्यादा खट्टी नहीं।',
      },
    },
    {
      id: 'tip-never-overmix',
      heading: {
        en: 'Never over-mix (my biggest mistake)',
        hi: 'ज़्यादा न फेंटें (मेरी सबसे बड़ी गलती)',
      },
      body: {
        en: 'Stirring hard knocks out the air bubbles and makes plain idli flat. Just fold gently once or twice before pouring.',
        hi: 'ज़ोर से चलाने से घोल के हवा के बुलबुले निकल जाते हैं और प्लेन इडली चपटी बनती है। सांचों में डालने से पहले बस एक-दो बार हल्के हाथ से फोल्ड करें।',
      },
    },
    {
      id: 'tip-grind-cold-water',
      heading: {
        en: 'Grind with cold water',
        hi: 'ठंडे पानी के साथ पीसें',
      },
      body: {
        en: 'If your mixer gets hot, it slows down idli batter fermentation. Use chilled water or a couple of ice cubes.',
        hi: 'अगर आपका मिक्सर गर्म हो जाए, तो इडली बैटर का खमीर धीमा पड़ जाता है। पीसते समय हमेशा ठंडा पानी या एक-दो आइस क्यूब का इस्तेमाल करें।',
      },
    },
    {
      id: 'tip-watch-heat',
      heading: {
        en: 'Watch the heat',
        hi: 'आंच पर ध्यान दें',
      },
      body: {
        en: 'Always steam the idli on medium heat for 10–12 minutes—too high dries out the edges instead of keeping it a soft spongy idli.',
        hi: 'इडली को हमेशा मध्यम आंच (medium heat) पर 10–12 मिनट के लिए भाप में पकाएं—बहुत तेज़ आंच सॉफ्ट स्पंजी इडली बनाने के बजाय किनारों को सुखा देती है।',
      },
    },
    {
      id: 'tip-wait-two-minutes',
      heading: {
        en: 'Wait 2 minutes before scooping',
        hi: 'निकालने से पहले 2 मिनट रुकें',
      },
      body: {
        en: 'Let the cooked idlis rest for a couple of minutes, then use a wet spoon so they come out clean without breaking.',
        hi: 'पकी हुई इडलियों को दो मिनट के लिए रेस्ट करने दें, फिर गीले चम्मच का इस्तेमाल करें ताकि वे बिना टूटे साफ बाहर निकल आएं।',
      },
    },
  ] as CloudSoftIdliTipItem[],
};

/**
 * Concise, Food-Safe Storage, Reheating & Serving Guidance (no invented storage durations).
 */
export const CLOUD_SOFT_IDLI_STORAGE = {
  heading: {
    en: 'Storage, Reheating & Serving Suggestions',
    hi: 'स्टोरेज, दोबारा गरम करने और परोसने का तरीका',
  },
  points: [
    {
      title: {en: 'Refrigerate Leftover Idlis & Extra Batter Promptly', hi: 'बची इडली और बैटर को तुरंत फ्रिज में रखें'},
      body: {
        en: 'Once steamed idlis cool down, transfer leftovers promptly to a clean covered container and refrigerate. Similarly, if your fermented batter has risen noticeably and you are not steaming all of it right away, refrigerate it promptly so it does not over-ferment or turn overly sour.',
        hi: 'पकी हुई इडलियां ठंडी होते ही उन्हें साफ ढक्कन वाले डिब्बे में भरकर तुरंत फ्रिज में रख दें। इसी तरह, यदि खमीर उठने के बाद सारा बैटर तुरंत नहीं बनाना हो, तो उसे जल्दी फ्रिज में रख दें ताकि वह ज़्यादा खट्टा न हो।',
      },
    },
    {
      title: {en: 'Reheat Briefly with a Sprinkle of Water', hi: 'पानी छिड़ककर हल्की भाप में दोबारा गरम करें'},
      body: {
        en: 'Sprinkle a little water lightly over chilled leftover plain idlis and reheat them briefly in a steamer just until warm and soft. Avoid steaming them for too long, as extended reheating can affect their light, airy texture.',
        hi: 'फ्रिज से निकाली बची हुई प्लेन इडलियों पर थोड़ा सा पानी छिड़कें और स्टीमर में बस गरम होने तक हल्की भाप दें। बहुत देर तक दोबारा स्टीम न करें वरना टेक्सचर बदल सकता है।',
      },
    },
    {
      title: {en: 'Classic South Indian Serving Pairing', hi: 'पारंपरिक साउथ इंडियन परोसने का तरीका'},
      body: {
        en: 'Serve these cloud-soft plain idlis warm straight from the steamer with steaming lentil sambar and freshly ground tempered coconut chutney—or a drizzle of spiced gun powder (idli podi) and gingelly oil.',
        hi: 'इन रुई जैसी मुलायम प्लेन इडलियों को गर्मागर्म सांबर और ताज़ी तड़के वाली नारियल चटनी के साथ परोसें—चाहें तो ऊपर से इडली पोड़ी और तिल के तेल के साथ भी स्वाद लें।',
      },
    },
  ],
};

export interface CloudSoftIdliNutritionTotals {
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
 * Honest USDA-derived nutrition totals for the whole 4-serving (16-idli) plain idli batch:
 * - 300 g raw parboiled idli rice: 1,113 kcal, 22.5 g protein, 245.1 g carbs, 1.7 g fat, 0.5 g sat fat, 5.4 g fibre, 0.3 g sugar, 15 mg sodium
 * - 100 g raw whole skinned urad dal: 341 kcal, 25.2 g protein, 59.0 g carbs, 1.6 g fat, 0.2 g sat fat, 17.0 g fibre, 1.8 g sugar, 38 mg sodium
 * - 25 g dry thick poha: 88 kcal, 1.8 g protein, 19.3 g carbs, 0.3 g fat, 0.1 g sat fat, 0.6 g fibre, 0.1 g sugar, 3 mg sodium
 * - 2 g fenugreek seeds: 6 kcal, 0.5 g protein, 1.2 g carbs, 0.1 g fat, 0.0 g sat fat, 0.5 g fibre, 0.0 g sugar, 1 mg sodium
 * - 5 g (1 tsp) neutral greasing oil: 44 kcal, 0 g protein, 0 g carbs, 5.0 g fat, 0.5 g sat fat, 0 g fibre, 0 g sugar, 0 mg sodium
 * - 5 g (1 tsp) non-iodised salt: 0 kcal, 0 g protein, 0 g carbs, 0 g fat, 0 g sat fat, 0 g fibre, 0 g sugar, 1938 mg sodium
 * Total for 4 servings (16 idlis): 1,592 kcal, 50.0 g protein, 324.6 g carbs, 8.7 g fat, 1.3 g sat fat, 23.5 g fibre, 2.2 g sugar, 1,995 mg sodium.
 * Per serving (4 plain idlis): 398 kcal, 12.5 g protein, 81.2 g carbs, 2.2 g fat, 0.3 g sat fat, 5.9 g fibre, 0.6 g sugar, 499 mg sodium.
 */
const WHOLE_BATCH_NUTRITION: CloudSoftIdliNutritionTotals = {
  calories: 1592,
  proteinG: 50.0,
  carbsG: 324.6,
  fatG: 8.7,
  saturatedFatG: 1.3,
  fibreG: 23.5,
  sugarG: 2.2,
  sodiumMg: 1995,
};

function roundOne(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculateCloudSoftIdliNutrition(servings: number): {
  perServing: CloudSoftIdliNutritionTotals;
  perIdli: CloudSoftIdliNutritionTotals;
  totalForSelectedServings: CloudSoftIdliNutritionTotals;
} {
  const baseDivisor = CLOUD_SOFT_IDLI_META.baseServings;
  const totalBaseIdlis = baseDivisor * CLOUD_SOFT_IDLI_META.idlisPerServing;

  const perServing: CloudSoftIdliNutritionTotals = {
    calories: Math.round(WHOLE_BATCH_NUTRITION.calories / baseDivisor),
    proteinG: roundOne(WHOLE_BATCH_NUTRITION.proteinG / baseDivisor),
    carbsG: roundOne(WHOLE_BATCH_NUTRITION.carbsG / baseDivisor),
    fatG: roundOne(WHOLE_BATCH_NUTRITION.fatG / baseDivisor),
    saturatedFatG: roundOne(WHOLE_BATCH_NUTRITION.saturatedFatG / baseDivisor),
    fibreG: roundOne(WHOLE_BATCH_NUTRITION.fibreG / baseDivisor),
    sugarG: roundOne(WHOLE_BATCH_NUTRITION.sugarG / baseDivisor),
    sodiumMg: Math.round(WHOLE_BATCH_NUTRITION.sodiumMg / baseDivisor),
  };

  const perIdli: CloudSoftIdliNutritionTotals = {
    calories: Math.round(WHOLE_BATCH_NUTRITION.calories / totalBaseIdlis),
    proteinG: roundOne(WHOLE_BATCH_NUTRITION.proteinG / totalBaseIdlis),
    carbsG: roundOne(WHOLE_BATCH_NUTRITION.carbsG / totalBaseIdlis),
    fatG: roundOne(WHOLE_BATCH_NUTRITION.fatG / totalBaseIdlis),
    saturatedFatG: roundOne(WHOLE_BATCH_NUTRITION.saturatedFatG / totalBaseIdlis),
    fibreG: roundOne(WHOLE_BATCH_NUTRITION.fibreG / totalBaseIdlis),
    sugarG: roundOne(WHOLE_BATCH_NUTRITION.sugarG / totalBaseIdlis),
    sodiumMg: Math.round(WHOLE_BATCH_NUTRITION.sodiumMg / totalBaseIdlis),
  };

  const scale = servings / baseDivisor;
  const totalForSelectedServings: CloudSoftIdliNutritionTotals = {
    calories: Math.round(WHOLE_BATCH_NUTRITION.calories * scale),
    proteinG: roundOne(WHOLE_BATCH_NUTRITION.proteinG * scale),
    carbsG: roundOne(WHOLE_BATCH_NUTRITION.carbsG * scale),
    fatG: roundOne(WHOLE_BATCH_NUTRITION.fatG * scale),
    saturatedFatG: roundOne(WHOLE_BATCH_NUTRITION.saturatedFatG * scale),
    fibreG: roundOne(WHOLE_BATCH_NUTRITION.fibreG * scale),
    sugarG: roundOne(WHOLE_BATCH_NUTRITION.sugarG * scale),
    sodiumMg: Math.round(WHOLE_BATCH_NUTRITION.sodiumMg * scale),
  };

  return {perServing, perIdli, totalForSelectedServings};
}

/**
 * Exact 12 Owner-Supplied FAQs (exact English wording preserved verbatim, natural Hindi translations,
 * synced 1:1 with FAQPage JSON-LD).
 */
export interface CloudSoftIdliFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const CLOUD_SOFT_IDLI_FAQS: CloudSoftIdliFaq[] = [
  {
    id: 'faq-soft-without-soda-eno',
    question: {
      en: 'How do you make soft and spongy idli without soda or Eno?',
      hi: 'बिना सोडा या ईनो के सॉफ्ट और स्पंजी इडली कैसे बनाते हैं?',
    },
    answer: {
      en: 'Soft and spongy idli can be made without baking soda or Eno by using a suitable rice-to-urad dal ratio, grinding the ingredients to a light batter and allowing it to ferment properly. Adding soaked poha can also help create a softer texture. Steam the fermented batter until the idlis are cooked through.',
      hi: 'सही चावल-उड़द दाल अनुपात लेकर, सामग्री को हल्के और हवादार घोल में पीसकर और उसे अच्छी तरह खमीर उठने देकर बिना बेकिंग सोडा या ईनो के सॉफ्ट और स्पंजी इडली बनाई जा सकती है। भीगा हुआ पोहा मिलाने से भी मुलायम टेक्सचर आता है। खमीर उठे बैटर को पूरी तरह पकने तक भाप में पकाएं।',
    },
  },
  {
    id: 'faq-rice-urad-ratio',
    question: {
      en: 'What is the perfect rice-to-urad dal ratio for soft plain idli?',
      hi: 'सॉफ्ट प्लेन इडली के लिए चावल और उड़द दाल का सही अनुपात क्या है?',
    },
    answer: {
      en: 'A commonly used starting ratio for plain idli is 3 parts idli rice to 1 part urad dal. The exact result can vary with the rice, dal, grinding method and fermentation. Follow the quantities specified in this recipe for the intended texture.',
      hi: 'प्लेन इडली के लिए सबसे लोकप्रिय शुरुआती अनुपात 3 भाग इडली चावल और 1 भाग उड़द दाल (3:1) है। हालांकि सटीक परिणाम चावल, दाल की किस्म, पीसने के तरीके और खमीर पर निर्भर कर सकता है। सही टेक्सचर के लिए इस रेसिपी में दी गई मात्रा का पालन करें।',
    },
  },
  {
    id: 'faq-hard-dense-idli',
    question: {
      en: 'Why does my homemade idli turn hard and dense instead of fluffy?',
      hi: 'मेरी घर की बनी इडली फूली होने के बजाय सख्त और भारी क्यों बन जाती है?',
    },
    answer: {
      en: "Idlis can turn hard or dense if the batter has not fermented sufficiently, the urad dal is not ground properly, the batter is too thick or the idlis are over-steamed. Check for a visibly risen, airy batter before steaming and follow the recipe's consistency and steaming instructions.",
      hi: 'यदि बैटर में पर्याप्त खमीर न उठा हो, उड़द दाल अच्छी तरह न पिसी हो, घोल बहुत गाढ़ा हो या इडली ज़्यादा देर तक भाप में पकाई गई हो, तो इडली सख्त या भारी बन सकती है। भाप देने से पहले फूले व हवादार बैटर की जांच करें और रेसिपी में बताए गाढ़ेपन व समय का पालन करें।',
    },
  },
  {
    id: 'faq-idli-rice-vs-regular',
    question: {
      en: 'Should I use idli rice or regular rice for soft South Indian idli?',
      hi: 'सॉफ्ट साउथ इंडियन इडली के लिए इडली चावल लेना चाहिए या साधारण चावल?',
    },
    answer: {
      en: 'Idli rice is a suitable choice because it is commonly used to prepare steamed idlis. Regular rice can also work in some recipes, but the texture may vary. For this recipe, use the type of rice specified in the ingredient list.',
      hi: 'इडली चावल सबसे उपयुक्त विकल्प है क्योंकि इसे खासतौर पर भाप में पकी इडली के लिए इस्तेमाल किया जाता है। कुछ रेसिपी में साधारण चावल भी काम आ सकता है, लेकिन टेक्सचर अलग हो सकता है। इस रेसिपी के लिए सामग्री सूची में बताए गए इडली चावल का ही प्रयोग करें।',
    },
  },
  {
    id: 'faq-fermentation-duration',
    question: {
      en: 'How long should I ferment idli batter for soft, airy idlis?',
      hi: 'मुलायम और जालीदार इडली के लिए बैटर को कितनी देर खमीर उठाना चाहिए?',
    },
    answer: {
      en: 'Fermentation time depends on room temperature and the batter. In a warm environment, it may take around 8–12 hours, while colder weather can require longer. Look for a noticeable rise, tiny bubbles and a mildly sour aroma rather than relying only on the clock.',
      hi: 'खमीर उठने का समय कमरे के तापमान और बैटर पर निर्भर करता है। गर्म मौसम में लगभग 8–12 घंटे लग सकते हैं, जबकि ठंड में ज़्यादा समय लग सकता है। केवल घड़ी देखने के बजाय घोल के स्पष्ट फूलने, बारीक बुलबुलों और हल्की खट्टी खुशबू पर ध्यान दें।',
    },
  },
  {
    id: 'faq-ferment-winter',
    question: {
      en: 'How do you ferment idli batter properly in winter or cold weather?',
      hi: 'सर्दियों या ठंडे मौसम में इडली बैटर में सही खमीर कैसे उठाएं?',
    },
    answer: {
      en: 'In cold weather, keep the batter in a warm, draft-free place. You can place the covered container inside an oven that is switched off, with the light on if available. Check the batter periodically for rising and bubbles. Do not expose it to excessive heat.',
      hi: 'ठंडे मौसम में बैटर को किसी गर्म और हवा-रहित जगह पर रखें। आप ढके हुए बर्तन को बंद ओवन के अंदर (यदि उपलब्ध हो तो अंदर की लाइट ऑन करके) रख सकते हैं। बीच-बीच में फूलने और बुलबुलों की जांच करें, और घोल को बहुत ज़्यादा गर्मी के संपर्क में न रखें।',
    },
  },
  {
    id: 'faq-poha-fenugreek',
    question: {
      en: 'Does adding poha (flattened rice) or fenugreek seeds make idli softer?',
      hi: 'क्या पोहा या मेथी दाना डालने से इडली ज़्यादा मुलायम बनती है?',
    },
    answer: {
      en: 'Soaked poha can help give idlis a softer texture. Fenugreek seeds are also commonly included in some idli batter recipes and may support fermentation and texture. Use the quantities specified in the recipe rather than adding them without measuring.',
      hi: 'भीगा हुआ पोहा इडलियों को ज़्यादा मुलायम टेक्सचर देने में मदद करता है। मेथी दाना भी कई इडली बैटर रेसिपी में डाला जाता है और खमीर व मुलायमियत में सहायक होता है। इन्हें अंदाज़े से डालने के बजाय रेसिपी में बताई गई मात्रा के अनुसार ही इस्तेमाल करें।',
    },
  },
  {
    id: 'faq-when-add-salt',
    question: {
      en: 'When is the best time to add salt to idli batter—before or after fermentation?',
      hi: 'इडली बैटर में नमक डालने का सही समय क्या है—खमीर उठने से पहले या बाद में?',
    },
    answer: {
      en: 'Salt can be added before or after fermentation depending on the climate, salt type and recipe method. Follow the method given in this recipe consistently. Avoid changing the salt quantity or timing without considering how it may affect fermentation.',
      hi: 'मौसम, नमक के प्रकार और रेसिपी विधि के अनुसार नमक खमीर उठने से पहले या बाद में डाला जा सकता है। इस रेसिपी में दिए गए तरीके का लगातार पालन करें। खमीर पर इसके असर को ध्यान में रखे बिना नमक की मात्रा या समय बदलने से बचें।',
    },
  },
  {
    id: 'faq-how-long-steam',
    question: {
      en: 'How long should you steam idli so it stays soft and moist?',
      hi: 'इडली को कितनी देर भाप में पकाना चाहिए ताकि वह नरम और नमीदार रहे?',
    },
    answer: {
      en: 'For this recipe, steam the idlis for 10–12 minutes on medium heat, as specified in My Baking Tips. Check that they are cooked through, then let them rest for about 2 minutes before removing them gently with a wet spoon.',
      hi: 'इस रेसिपी के लिए, जैसा कि मेरे बेकिंग टिप्स में बताया गया है, इडलियों को मध्यम आंच पर 10–12 मिनट भाप में पकाएं। पूरी तरह पकने की जांच करें, फिर लगभग 2 मिनट रेस्ट करने के बाद गीले चम्मच से आराम से निकालें।',
    },
  },
  {
    id: 'faq-mixer-grinder',
    question: {
      en: 'Can I make soft plain idli batter in a regular mixer grinder instead of a wet grinder?',
      hi: 'क्या मैं वेट ग्राइंडर के बजाय साधारण मिक्सर ग्राइंडर में सॉफ्ट इडली बैटर बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. A regular mixer grinder can be used to prepare idli batter. Grind in small batches and use chilled water as needed to prevent the mixer and batter from becoming too warm. Avoid running the mixer continuously for too long. Aim for a smooth, light batter with the consistency described in the recipe.',
      hi: 'हाँ। इडली बैटर बनाने के लिए साधारण मिक्सर ग्राइंडर का इस्तेमाल किया जा सकता है। छोटे बैच में पीसें और मिक्सर व बैटर को गर्म होने से बचाने के लिए ज़रूरत अनुसार ठंडा पानी डालें। मिक्सर को लगातार बहुत देर तक न चलाएं और रेसिपी में बताए गए चिकने, हल्के घोल जैसी बनावट तैयार करें।',
    },
  },
  {
    id: 'faq-stop-overfermenting',
    question: {
      en: 'How do I stop idli batter from over-fermenting or turning sour?',
      hi: 'मैं इडली बैटर को ज़्यादा खमीर उठने या खट्टा होने से कैसे रोकूँ?',
    },
    answer: {
      en: 'Check the batter as it ferments instead of leaving it unattended for too long. Once it has risen noticeably and looks airy, refrigerate it if you are not ready to steam the idlis. Excessively warm conditions and prolonged fermentation can make the batter overly sour.',
      hi: 'खमीर उठते समय बैटर को बहुत देर तक बिना देखे न छोड़ें, बीच-बीच में जांचते रहें। जैसे ही यह स्पष्ट रूप से फूलकर हवादार दिखे और आप तुरंत इडली नहीं बना रहे हों, तो इसे फ्रिज में रख दें। बहुत अधिक गर्मी और लंबे समय तक खमीर छोड़ने से बैटर ज़्यादा खट्टा हो सकता है।',
    },
  },
  {
    id: 'faq-reheat-leftover',
    question: {
      en: 'What is the best way to reheat leftover plain idli without making it dry or hard?',
      hi: 'बची हुई प्लेन इडली को बिना सूखा या सख्त किए दोबारा गरम करने का सबसे अच्छा तरीका क्या है?',
    },
    answer: {
      en: 'Sprinkle a little water over the idlis and reheat them briefly in a steamer until warm. Avoid steaming them for too long, as that can affect their texture. Refrigerate leftover idlis promptly in a covered container.',
      hi: 'इडलियों पर थोड़ा सा पानी छिड़कें और स्टीमर में बस गरम होने तक थोड़े समय के लिए भाप दें। बहुत देर तक दोबारा स्टीम न करें क्योंकि इससे टेक्सचर प्रभावित हो सकता है। बची हुई इडलियों को ढक्कन वाले डिब्बे में तुरंत फ्रिज में रखें।',
    },
  },
];

export interface CloudSoftIdliRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const RELATED_BAKERY_SLUGS = [
  'bakery-blueberry-muffins',
  'flaky-butter-croissants',
  'glazed-cinnamon-rolls',
  'tropical-sunrise-mocktail',
  'strawberry-frozen-yogurt',
] as const;

const RELATED_HINDI_MAP: Record<string, {title: string; category: string; summary: string}> = {
  'bakery-blueberry-muffins': {
    title: 'सॉफ्ट बेकरी ब्लूबेरी मफिन्स',
    category: 'ब्रेकफास्ट बेक्स',
    summary: 'सुबह की चाय या कॉफी के साथ परफेक्ट सॉफ्ट और रसीले ब्लूबेरी मफिन्स।',
  },
  'flaky-butter-croissants': {
    title: 'गोल्डन फ्लेकी बटर क्रोइसैंट्स',
    category: 'ब्रेकफास्ट बेक्स',
    summary: 'परतदार और कुरकुरे गोल्डन बटर क्रोइसैंट्स जो सुबह के नाश्ते को खास बना दें।',
  },
  'glazed-cinnamon-rolls': {
    title: 'सॉफ्ट ग्लेज़्ड सिनेमन रोल्स',
    category: 'सुबह के स्वीट रोल्स',
    summary: 'हल्की दालचीनी की खुशबू वाले मुलायम और गर्मागर्म सिनेमन रोल्स।',
  },
  'tropical-sunrise-mocktail': {
    title: 'ट्रॉपिकल सनराइज मॉकटेल',
    category: 'मॉर्निंग ड्रिंक्स',
    summary: 'ताज़गी से भरपूर फ्रूटी और सिट्रसी मॉकटेल जो 5 मिनट में तैयार हो जाए।',
  },
  'strawberry-frozen-yogurt': {
    title: 'स्ट्रॉबेरी फ्रोज़न योगर्ट',
    category: 'हल्के बाउल्स',
    summary: 'ताज़ी स्ट्रॉबेरी और दही से बना हल्का, ठंडा और झटपट तैयार होने वाला ट्रीट।',
  },
};

export const CLOUD_SOFT_IDLI_RELATED: CloudSoftIdliRelatedItem[] = [
  {
    title: {
      en: KANDA_POHA_META.title,
      hi: KANDA_POHA_META.titleHi,
    },
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    categoryLabel: {
      en: 'Indian Breakfast Recipes',
      hi: 'इंडियन ब्रेकफास्ट रेसिपीज़',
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
      image: found?.image ?? CLOUD_SOFT_IDLI_IMAGES.hero,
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
 * Catalog entry used by RECIPES so this article appears automatically inside:
 * - Breakfast Recipes (/recipes/category/breakfast)
 * - South Indian Breakfast Recipes (/recipes/category/breakfast/south-indian-breakfast-recipes)
 * - Indian Breakfast Recipes (/recipes/category/breakfast/indian-breakfast-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 * Linking straight to the canonical bilingual article route via customPath.
 */
export const CLOUD_SOFT_IDLI_CATALOG_RECIPE: Recipe = {
  slug: CLOUD_SOFT_IDLI_SLUG,
  customPath: CLOUD_SOFT_IDLI_PATH,
  title: CLOUD_SOFT_IDLI_META.title,
  summary: CLOUD_SOFT_IDLI_META.shortSummary,
  intro: CLOUD_SOFT_IDLI_ABOUT.body.en,
  image: CLOUD_SOFT_IDLI_IMAGES.hero,
  imageAlt: CLOUD_SOFT_IDLI_META.heroAlt,
  author: CLOUD_SOFT_IDLI_META.authorName,
  publishedAt: CLOUD_SOFT_IDLI_META.publishedDate,
  prepMinutes: CLOUD_SOFT_IDLI_META.prepMinutes,
  cookMinutes: CLOUD_SOFT_IDLI_META.cookMinutes,
  servings: CLOUD_SOFT_IDLI_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'South Indian',
  foodType: 'Breakfast',
  keywords: [
    CLOUD_SOFT_IDLI_META.primaryKeyword,
    ...CLOUD_SOFT_IDLI_META.secondaryKeywords,
    'south indian breakfast',
    'plain idli',
  ],
  dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
  categories: ['breakfast', 'indian', 'vegetarian'],
  ingredients: CLOUD_SOFT_IDLI_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: CLOUD_SOFT_IDLI_STEPS.map((s) => s.instruction.en),
  cookingTips: CLOUD_SOFT_IDLI_TIPS_SECTION.items.map((t) => `${t.heading.en}: ${t.body.en}`),
  substitutions: [
    'Use a wet grinder instead of a mixer grinder if preferred, still adding chilled water gradually.',
    'Omit fenugreek seeds only if unavailable, though ½ tsp helps support smooth fermentation and softness.',
  ],
  storage: CLOUD_SOFT_IDLI_STORAGE.points
    .slice(0, 2)
    .map((p) => p.body.en)
    .join(' '),
  servingSuggestions: CLOUD_SOFT_IDLI_STORAGE.points[2].body.en,
  nutrition: {
    calories: calculateCloudSoftIdliNutrition(CLOUD_SOFT_IDLI_META.baseServings).perServing.calories,
    proteinG: calculateCloudSoftIdliNutrition(CLOUD_SOFT_IDLI_META.baseServings).perServing.proteinG,
    carbsG: calculateCloudSoftIdliNutrition(CLOUD_SOFT_IDLI_META.baseServings).perServing.carbsG,
    fatG: calculateCloudSoftIdliNutrition(CLOUD_SOFT_IDLI_META.baseServings).perServing.fatG,
    fibreG: calculateCloudSoftIdliNutrition(CLOUD_SOFT_IDLI_META.baseServings).perServing.fibreG,
  },
  faqs: CLOUD_SOFT_IDLI_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
