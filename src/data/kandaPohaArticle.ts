import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import type {Recipe} from './recipes';

export type KandaPohaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const KANDA_POHA_SLUG = 'street-style-kanda-poha';
export const KANDA_POHA_PATH =
  '/recipes/category/breakfast/indian-breakfast-recipes/street-style-kanda-poha';

export const KANDA_POHA_IMAGES = {
  hero: '/src/assets/images/kanda_poha_hero_landscape_1798788186974.jpg',
  stepRinse: '/src/assets/images/kanda_poha_step_rinse_1798788221221.jpg',
  stepPeanuts: '/src/assets/images/kanda_poha_step_peanuts_1798788223212.jpg',
  stepOnion: '/src/assets/images/kanda_poha_step_onion_1798788223544.jpg',
  stepSteam: '/src/assets/images/kanda_poha_step_steam_1798788225803.jpg',
  stepServe: '/src/assets/images/kanda_poha_step_serve_1798788225627.jpg',
} as const;

export const KANDA_POHA_META = {
  slug: KANDA_POHA_SLUG,
  path: KANDA_POHA_PATH,
  title: 'make fluffy street-style Kanda poha in 10 minutes !',
  titleHi: 'सिर्फ 10 मिनट में बनाएं खिला-खिला स्ट्रीट-स्टाइल कांदा पोहा!',
  seoTitle: 'make fluffy street-style Kanda poha in 10 minutes ! | CRAVE & COOK',
  metaDescription:
    'Learn how to make fluffy street-style Kanda poha in 10 minutes with medium-thick poha, caramelized onions, crunchy peanuts, curry leaves, fresh coriander, and lemon juice.',
  shortSummary:
    'Light, fluffy Maharashtrian street-style Kanda Poha made on the stovetop in 10 minutes—properly rinsed thick poha tossed with slowly roasted crunchy peanuts, caramelized onions, curry leaves, turmeric, fresh coriander, and off-heat lemon juice.',
  shortSummaryHi:
    'सिर्फ 10 मिनट में गैस पर बनने वाला हल्का, खिला-खिला महाराष्ट्रीयन स्ट्रीट-स्टाइल कांदा पोहा—सही तरीके से धोए मोटे पोहे, धीमी आंच पर भुनी कुरकुरी मूंगफली, हल्के सुनहरे प्याज़, करी पत्ते, हल्दी, ताज़ा हरा धनिया और गैस बंद करके मिलाए गए नींबू के रस के साथ।',
  primaryKeyword: 'street-style Kanda poha',
  secondaryKeywords: [
    'kanda poha recipe',
    '10-minute kanda poha',
    'fluffy kanda poha',
    'Maharashtrian kanda poha',
    'easy Indian breakfast recipe',
    'how to make poha fluffy',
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
  dietLabel: 'Vegetarian · Vegan · Naturally Gluten-Free',
  dietLabelHi: 'शाकाहारी · वीगन · ग्लूटेन-फ्री',
  cookingMethod: 'Stovetop (Kadai / Pan)',
  cookingMethodHi: 'गैस स्टोव (कढ़ाई / पैन)',
  /**
   * Timing breakdown (100% consistent across visible card, steps, tips, FAQs & JSON-LD):
   * - Prep: 3 mins active prep (rinse & drain thick poha in strainer so its 5-minute rest begins
   *   immediately, while chopping onion, green chilli, and coriander).
   * - Cook: 7 mins stovetop (2 mins roasting peanuts on low heat while poha finishes its 5-minute
   *   rest + 3 mins tempering mustard seeds & sautéing onions on medium heat + 2 mins mixing and
   *   covered steaming on low heat, followed immediately by off-heat lemon & coriander finishing).
   * - Total: 10 mins (3 + 7 = 10 mins).
   */
  prepMinutes: 3,
  cookMinutes: 7,
  pohaRestMinutes: 5,
  totalMinutes: 10,
  baseServings: 2,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorRoleHi: 'संस्थापक एवं संपादक, CRAVE & COOK',
  publishedDate: '2026-12-31',
  lastUpdated: '2026-12-31',
  tags: ['Kanda Poha', 'Indian Breakfast', '10-Minute', 'Stovetop', 'Maharashtrian', 'Bilingual'],
  heroAlt:
    'Wide 16:9 landscape view of fluffy golden-yellow street-style Kanda Poha served on a matte deep navy stoneware plate with caramelized onions, crunchy roasted peanuts, curry leaves, fresh chopped coriander, a lemon wedge, brass spoon, and hot chai.',
  heroAltHi:
    'गहरे नीले सेरामिक प्लेट में परोसा गया खिला-खिला सुनहरा स्ट्रीट-स्टाइल कांदा पोहा—कैरेमलाइज्ड प्याज़, कुरकुरी भुनी मूंगफली, करी पत्ते, ताज़ा हरा धनिया, नींबू का टुकड़ा और गर्मागर्म चाय के साथ।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * with a faithful, natural Hindi translation.
 */
export const KANDA_POHA_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'If you had told me a few years ago that making fluffy Kanda Poha at home was actually easy, I wouldn’t have believed you. For the longest time, my poha always turned out either too dry or hopelessly mushy—nowhere close to the street-style Kanda Poha I grew up loving. It wasn’t until one lazy Sunday morning when I actually paid attention to how the flattened rice is rinsed and rested that everything clicked. Just draining it properly and adding a tiny splash of water at the end changed the whole game. Now, this 10-minute Kanda Poha recipe is my go-to easy Indian breakfast, especially on busy weekday mornings with a hot cup of chai. It’s light, tangy, packed with crunchy peanuts and caramelized onions, and honestly, tastes just like home.',
    hi: 'अगर कुछ साल पहले किसी ने मुझसे कहा होता कि घर पर खिला-खिला कांदा पोहा बनाना वाकई आसान है, तो मैं यकीन नहीं करती। लंबे समय तक मेरा पोहा या तो बहुत सूखा बनता था या फिर बिल्कुल चिपचिपा और हलवे जैसा—उस स्ट्रीट-स्टाइल कांदा पोहा के आसपास भी नहीं जिसे खाते हुए मैं बड़ी हुई हूँ। एक आलसी संडे की सुबह जब मैंने सच में ध्यान दिया कि पोहे को कैसे धोना और रेस्ट देना है, तब जाकर सारी बात समझ आई। बस इसे सही तरीके से छानना और आखिर में पानी का हल्का सा छींटा डालना—इसी ने पूरा खेल बदल दिया। अब यह 10-मिनट वाला कांदा पोहा मेरा सबसे भरोसेमंद और आसान इंडियन ब्रेकफास्ट है, खासकर व्यस्त वर्किंग मॉर्निंग्स में एक कप गर्मागर्म चाय के साथ। यह हल्का, चटपटा, कुरकुरी मूंगफली और भुने प्याज़ से भरपूर है, और सच कहूँ तो बिल्कुल घर जैसा स्वाद देता है।',
  },
} as const;

export interface KandaPohaQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const KANDA_POHA_QUICK_JUMP: KandaPohaQuickJumpItem[] = [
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

export type KandaPohaIngredientGroupId = 'poha' | 'tempering' | 'finishing';

export interface KandaPohaIngredient {
  id: string;
  groupId: KandaPohaIngredientGroupId;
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

export const KANDA_POHA_INGREDIENT_GROUPS: {
  id: KandaPohaIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'poha',
    label: {
      en: 'Poha Base',
      hi: 'पोहा बेस',
    },
  },
  {
    id: 'tempering',
    label: {
      en: 'Peanuts & Onion Tempering (Tadka)',
      hi: 'मूंगफली और प्याज़ का तड़का',
    },
  },
  {
    id: 'finishing',
    label: {
      en: 'Seasoning, Steam & Off-Heat Finish',
      hi: 'मसाले, स्टीम और फाइनल फिनिश',
    },
  },
];

export const KANDA_POHA_INGREDIENTS: KandaPohaIngredient[] = [
  {
    id: 'thick-poha',
    groupId: 'poha',
    name: {
      en: 'Medium or Thick Poha (Flattened Rice)',
      hi: 'मध्यम या मोटा पोहा (Medium/Thick Poha)',
    },
    baseGrams: 150,
    gramsPerCup: 100,
    note: {
      en: 'Avoid thin (patla) poha—medium-thick or thick poha softens neatly during the 5-minute rest without turning mushy.',
      hi: 'पतला पोहा न लें—मध्यम या मोटा पोहा 5 मिनट के रेस्ट में नरम होकर भी खिला-खिला रहता है।',
    },
    schemaLine: '150 g (1½ cups) medium or thick poha (flattened rice)',
  },
  {
    id: 'cooking-oil',
    groupId: 'tempering',
    name: {
      en: 'Neutral Cooking Oil (peanut or vegetable oil)',
      hi: 'कुकिंग ऑयल (मूंगफली या वेजिटेबल ऑयल)',
    },
    baseGrams: 15,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'Used to roast the peanuts slowly on low heat and then build the onion tempering in the same pan.',
      hi: 'इसी तेल में पहले धीमी आंच पर मूंगफली भूनें और फिर उसी पैन में प्याज़ का तड़का लगाएं।',
    },
    schemaLine: '1 tbsp (15 g) neutral cooking oil',
  },
  {
    id: 'raw-peanuts',
    groupId: 'tempering',
    name: {
      en: 'Raw Peanuts (skin-on)',
      hi: 'कच्ची मूंगफली (छिलके सहित)',
    },
    baseGrams: 30,
    gramsPerCup: 146,
    note: {
      en: 'Roast slowly on low heat for 2 minutes so they stay crunchy inside and out; omit if peanut-free.',
      hi: 'धीमी आंच पर 2 मिनट तक भूनें ताकि मूंगफली अंदर तक कुरकुरी रहे; एलर्जी हो तो इसे छोड़ सकते हैं।',
    },
    schemaLine: '30 g (3 tbsp) raw skin-on peanuts',
  },
  {
    id: 'mustard-seeds',
    groupId: 'tempering',
    name: {
      en: 'Black Mustard Seeds (Rai)',
      hi: 'राई (काली सरसों के दाने)',
    },
    baseGrams: 3,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Let them crackle fully in warm oil on medium heat to release their nutty aroma.',
      hi: 'मध्यम आंच पर गरम तेल में अच्छी तरह चटकने दें।',
    },
    schemaLine: '½ tsp (3 g) black mustard seeds',
  },
  {
    id: 'curry-leaves',
    groupId: 'tempering',
    name: {
      en: 'Fresh Curry Leaves (Kadi Patta)',
      hi: 'ताज़ा करी पत्ता',
    },
    baseGrams: 2,
    baseCount: 10,
    countUnit: {en: 'leaves', hi: 'पत्ते'},
    countUnitSingular: {en: 'leaf', hi: 'पत्ता'},
    note: {
      en: 'Pat dry before adding to warm oil so they crisp cleanly without splattering.',
      hi: 'तेल में डालने से पहले हल्का पोंछ लें ताकि छींटे न उड़ें।',
    },
    schemaLine: '10 fresh curry leaves',
  },
  {
    id: 'green-chilli',
    groupId: 'tempering',
    name: {
      en: 'Green Chilli (slit lengthwise or finely chopped)',
      hi: 'हरी मिर्च (लंबी कटी या बारीक कटी)',
    },
    baseGrams: 5,
    baseCount: 1,
    countUnit: {en: 'small green chillies', hi: 'छोटी हरी मिर्च'},
    countUnitSingular: {en: 'small green chilli', hi: 'छोटी हरी मिर्च'},
    note: {
      en: 'Adjust to your spice preference; slit lengthwise if you want gentle heat that is easy to pick out.',
      hi: 'अपने तीखेपन के स्वाद के अनुसार कम-ज़्यादा करें।',
    },
    schemaLine: '1 small green chilli, slit or finely chopped',
  },
  {
    id: 'onion',
    groupId: 'tempering',
    name: {
      en: 'Onion (Kanda, finely chopped)',
      hi: 'प्याज़ / कांदा (बारीक कटा हुआ)',
    },
    baseGrams: 90,
    gramsPerCup: 140,
    note: {
      en: 'About 1 medium red or yellow onion; sauté on medium heat until soft, translucent, and lightly caramelized at the edges.',
      hi: 'लगभग 1 मध्यम प्याज़; मध्यम आंच पर नरम और किनारों से हल्का सुनहरा होने तक भूनें।',
    },
    schemaLine: '90 g (1 medium / ~⅔ cup) onion, finely chopped',
  },
  {
    id: 'turmeric',
    groupId: 'finishing',
    name: {
      en: 'Turmeric Powder (Haldi)',
      hi: 'हल्दी पाउडर',
    },
    baseGrams: 1.5,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Bloom briefly on low heat right before adding the poha for an even sunny-yellow colour with no raw spice taste.',
      hi: 'पोहा डालने से ठीक पहले धीमी आंच पर 10–15 सेकंड भूनें ताकि कच्ची महक न रहे और रंग एकसार आए।',
    },
    schemaLine: '½ tsp (1.5 g) turmeric powder',
  },
  {
    id: 'salt',
    groupId: 'finishing',
    name: {
      en: 'Salt (to taste)',
      hi: 'नमक (स्वादानुसार)',
    },
    baseGrams: 4,
    customMeasure: {unit: 'tsp', baseAmount: 0.75, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Add a tiny pinch while sautéing onions to help them soften faster, and the rest with the poha.',
      hi: 'चुटकी भर प्याज़ भूनते समय डालें और बाकी पोहे के साथ मिलाएं।',
    },
    schemaLine: '¾ tsp (4 g) salt, or to taste',
  },
  {
    id: 'sugar',
    groupId: 'finishing',
    name: {
      en: 'Sugar (classic Maharashtrian balance)',
      hi: 'चीनी (पारंपरिक महाराष्ट्रीयन स्वाद संतुलन के लिए)',
    },
    baseGrams: 4,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    optional: true,
    note: {
      en: 'Just a touch balances the bright lemon juice in classic street-style Kanda Poha; leave out if you prefer purely savoury poha.',
      hi: 'नींबू की खटास को संतुलित करने के लिए हल्की सी चीनी स्ट्रीट-स्टाइल स्वाद लाती है; चाहें तो छोड़ दें।',
    },
    schemaLine: '1 tsp (4 g) sugar (optional, for classic street-style balance)',
  },
  {
    id: 'water-splash',
    groupId: 'finishing',
    name: {
      en: 'Water (final splash for steaming, plus room-temp water for rinsing)',
      hi: 'पानी (आखिर में भाप के लिए हल्का छींटा, व धोने के लिए सामान्य पानी)',
    },
    baseGrams: 22,
    isLiquidMl: true,
    customMeasure: {unit: 'tbsp', baseAmount: 1.5, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Sprinkle 1–2 tbsp water only if the poha looks slightly dry after mixing, then cover and steam for 2 minutes on low heat.',
      hi: 'मिलाने के बाद पैन हल्का सूखा लगे तो 1–2 बड़े चम्मच पानी छिड़कें और ढककर धीमी आंच पर 2 मिनट भाप दें।',
    },
    schemaLine: '1–2 tbsp (15–30 ml) water for steaming (if needed), plus room-temperature water for rinsing',
  },
  {
    id: 'lemon-juice',
    groupId: 'finishing',
    name: {
      en: 'Fresh Lemon Juice (added after turning off heat)',
      hi: 'ताज़ा नींबू का रस (गैस बंद करने के बाद डालें)',
    },
    baseGrams: 15,
    isLiquidMl: true,
    customMeasure: {unit: 'tbsp', baseAmount: 1, labelHi: 'बड़ा चम्मच'},
    note: {
      en: 'Always turn off the gas first before squeezing lemon juice so the poha tastes fresh and tangy, never bitter.',
      hi: 'हमेशा गैस बंद करने के बाद ही नींबू निचोड़ें ताकि स्वाद ताज़ा और खट्टा रहे, कड़वा न हो।',
    },
    schemaLine: '1 tbsp (15 ml) fresh lemon juice (plus extra wedges for serving)',
  },
  {
    id: 'fresh-coriander',
    groupId: 'finishing',
    name: {
      en: 'Fresh Coriander Leaves (finely chopped)',
      hi: 'ताज़ा हरा धनिया (बारीक कटा हुआ)',
    },
    baseGrams: 10,
    customMeasure: {unit: 'tbsp', baseAmount: 2, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Tossed in off the heat right alongside the lemon juice for bright herbal freshness.',
      hi: 'गैस बंद करने के बाद नींबू के रस के साथ ऊपर से मिलाएं।',
    },
    schemaLine: '2 tbsp (10 g) fresh coriander leaves, finely chopped',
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

export function formatScaledKandaPohaQuantity(
  ingredient: KandaPohaIngredient,
  servings: number,
  lang: KandaPohaLang = 'en',
): string {
  const factor = servings / KANDA_POHA_META.baseServings;
  const scaledGrams = Math.max(1, Math.round(ingredient.baseGrams * factor));
  const weightUnit = ingredient.isLiquidMl ? 'ml' : 'g';

  if (ingredient.baseCount !== undefined && ingredient.countUnit) {
    const rawCount = ingredient.baseCount * factor;
    const rounded = rawCount < 2 ? Math.max(0.5, Math.round(rawCount * 2) / 2) : Math.round(rawCount);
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
    const unitEn = ingredient.customMeasure.unit;
    const label =
      lang === 'hi'
        ? `${formatFraction(scaledAmt)} ${ingredient.customMeasure.labelHi}`
        : `${formatFraction(scaledAmt)} ${unitEn}`;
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

export interface KandaPohaConverterIngredient {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

export const KANDA_POHA_CONVERTER_INGREDIENTS: KandaPohaConverterIngredient[] = [
  {
    id: 'thick-poha',
    label: {en: 'Medium / Thick Poha (dry)', hi: 'मध्यम / मोटा पोहा (सूखा)'},
    gramsPerCup: 100,
    note: {
      en: '1 standard US cup (240 ml) dry medium-thick poha ≈ 100 g (1½ cups = 150 g).',
      hi: '1 स्टैंडर्ड कप (240 ml) सूखा मध्यम-मोटा पोहा ≈ 100 ग्राम (1½ कप = 150 ग्राम)।',
    },
  },
  {
    id: 'chopped-onion',
    label: {en: 'Finely Chopped Onion (Kanda)', hi: 'बारीक कटा प्याज़ (कांदा)'},
    gramsPerCup: 140,
    note: {
      en: '1 cup finely chopped onion ≈ 140 g (1 medium onion ≈ 90 g).',
      hi: '1 कप बारीक कटा प्याज़ ≈ 140 ग्राम (1 मध्यम प्याज़ ≈ 90 ग्राम)।',
    },
  },
  {
    id: 'raw-peanuts',
    label: {en: 'Raw Peanuts (whole)', hi: 'कच्ची मूंगफली (साबुत)'},
    gramsPerCup: 146,
    note: {
      en: '1 cup raw whole peanuts ≈ 146 g (3 tbsp ≈ 30 g).',
      hi: '1 कप कच्ची मूंगफली ≈ 146 ग्राम (3 बड़े चम्मच ≈ 30 ग्राम)।',
    },
  },
  {
    id: 'cooking-oil',
    label: {en: 'Cooking Oil', hi: 'कुकिंग ऑयल'},
    gramsPerCup: 216,
    note: {
      en: '1 cup neutral oil ≈ 216 g (1 tbsp ≈ 14–15 g).',
      hi: '1 कप कुकिंग ऑयल ≈ 216 ग्राम (1 बड़ा चम्मच ≈ 14–15 ग्राम)।',
    },
  },
  {
    id: 'sugar',
    label: {en: 'Granulated Sugar', hi: 'दानेदार चीनी'},
    gramsPerCup: 200,
    note: {
      en: '1 cup sugar ≈ 200 g (1 tsp ≈ 4 g).',
      hi: '1 कप चीनी ≈ 200 ग्राम (1 छोटा चम्मच ≈ 4 ग्राम)।',
    },
  },
  {
    id: 'water-lemon',
    label: {en: 'Water / Fresh Lemon Juice', hi: 'पानी / ताज़ा नींबू का रस'},
    gramsPerCup: 240,
    note: {
      en: '1 standard cup liquid = 240 ml (1 tbsp = 15 ml).',
      hi: '1 स्टैंडर्ड कप लिक्विड = 240 ml (1 बड़ा चम्मच = 15 ml)।',
    },
  },
];

/**
 * Essential Equipment Only (concise short lines, zero long descriptions).
 */
export interface KandaPohaEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'strainer' | 'bowl' | 'pan' | 'lid' | 'spatula' | 'spoons';
}

export const KANDA_POHA_EQUIPMENT: KandaPohaEquipmentItem[] = [
  {
    id: 'strainer',
    name: {en: 'Colander or strainer', hi: 'छलनी या कोलंडर (स्टेनर)'},
    iconKey: 'strainer',
  },
  {
    id: 'mixing-bowl',
    name: {en: 'Mixing bowl', hi: 'मिक्सिंग बाउल'},
    iconKey: 'bowl',
  },
  {
    id: 'kadai',
    name: {en: 'Frying pan or kadai', hi: 'कढ़ाई या फ्राइंग पैन'},
    iconKey: 'pan',
  },
  {
    id: 'lid',
    name: {en: 'Tight-fitting lid', hi: 'पैन का ढक्कन'},
    iconKey: 'lid',
  },
  {
    id: 'spatula',
    name: {en: 'Spatula', hi: 'स्पैचुला या कलछी'},
    iconKey: 'spatula',
  },
  {
    id: 'measuring-spoons',
    name: {en: 'Measuring spoons', hi: 'मेज़रिंग स्पून'},
    iconKey: 'spoons',
  },
];

export interface KandaPohaStep {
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

export const KANDA_POHA_STEPS: KandaPohaStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Rinse & Rest', hi: 'धोएं और रेस्ट दें'},
    durationHint: {en: '3 mins active · 5-min rest', hi: '3 मिनट तैयारी · 5 मिनट रेस्ट'},
    heatLevel: {en: 'Room-temp water', hi: 'सामान्य पानी'},
    title: {
      en: 'Rinse & Drain Thick Poha, Let It Rest 5 Minutes & Prep Aromatics',
      hi: 'मोटे पोहे को धोकर छानें, 5 मिनट रेस्ट दें और प्याज़-धनिया काटें',
    },
    instruction: {
      en: 'Place 150 g (1½ cups) medium or thick poha in a fine-mesh strainer or colander. Rinse it gently under normal room-temperature water for 15–20 seconds—never leave it soaking in a bowl of water. Shake off the excess water well, set the strainer over a mixing bowl, and let the poha rest undisturbed for 5 minutes so each grain softens while staying separate. While it rests, finely chop the onion, slit or chop the green chilli, chop fresh coriander, and cut a lemon wedge.',
      hi: '150 ग्राम (1½ कप) मध्यम या मोटे पोहे को छलनी या कोलंडर में डालें। इसे सामान्य रूम-टेम्परेचर पानी के नीचे 15–20 सेकंड के लिए हल्के हाथों से धो लें—पोहे को पानी भरे बाउल में बिल्कुल न भिगोएं। अतिरिक्त पानी अच्छी तरह झटक कर निकाल दें, छलनी को बाउल के ऊपर रखें और पोहे को 5 मिनट आराम से रेस्ट करने दें ताकि हर दाना नरम और खिला-खिला हो जाए। इसी दौरान प्याज़ बारीक काट लें, हरी मिर्च, हरा धनिया काट लें और नींबू तैयार कर लें।',
    },
    tip: {
      en: 'The 5-minute poha rest continues automatically while you roast the peanuts in Step 2, keeping the complete recipe genuinely within 10 minutes.',
      hi: 'स्टेप 2 में मूंगफली भूनते समय पोहे का 5 मिनट का रेस्ट पूरा हो जाता है, जिससे पूरी रेसिपी सचमुच 10 मिनट में तैयार हो जाती है।',
    },
    image: KANDA_POHA_IMAGES.stepRinse,
    imageAlt: {
      en: 'Freshly rinsed medium-thick white poha resting and draining inside a stainless fine-mesh strainer over a white ceramic bowl beside chopped red onions, green chillies, curry leaves, coriander, and lemon halves on a wooden cutting board.',
      hi: 'सफेद बाउल के ऊपर रखी स्टील की छलनी में ताज़ा धुला हुआ मोटा पोहा और पास के चॉपिंग बोर्ड पर कटा प्याज़, हरी मिर्च, करी पत्ता, हरा धनिया और नींबू।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Roast Peanuts', hi: 'मूंगफली भूनें'},
    durationHint: {en: '2 mins', hi: '2 मिनट'},
    heatLevel: {en: 'Low heat', hi: 'धीमी आंच'},
    title: {
      en: 'Roast the Peanuts Slowly on Low Heat Until Crunchy',
      hi: 'धीमी आंच पर मूंगफली को कुरकुरा होने तक भूनें',
    },
    instruction: {
      en: 'Place a frying pan or kadai on the stove and warm 1 tbsp cooking oil over low heat. Add 30 g raw peanuts and roast them slowly on low heat for 2 minutes, stirring regularly until golden, fragrant, and crisp inside and out. Transfer the crunchy roasted peanuts to a small bowl using a slotted spoon, leaving the warm oil in the kadai. By now your rinsed poha has finished its 5-minute rest and feels soft when pressed lightly.',
      hi: 'गैस पर कढ़ाई या फ्राइंग पैन रखें और धीमी आंच पर 1 बड़ा चम्मच तेल गरम करें। इसमें 30 ग्राम कच्ची मूंगफली डालें और लगातार चलाते हुए धीमी आंच पर 2 मिनट तक सुनहरा और अंदर तक कुरकुरा होने तक भूनें। भुनी हुई मूंगफली को एक छोटी कटोरी में निकाल लें और तेल कढ़ाई में ही रहने दें। अब तक आपका पोहा भी 5 मिनट रेस्ट करके एकदम नरम और अलग-अलग हो चुका होगा।',
    },
    tip: {
      en: 'Roasting on low heat avoids burnt skins with raw centres and keeps the peanuts crunchy even after mixing into the poha.',
      hi: 'धीमी आंच पर भूनने से मूंगफली बाहर से जलती नहीं और पोहे में मिलाने के बाद भी कुरकुरी बनी रहती है।',
    },
    image: KANDA_POHA_IMAGES.stepPeanuts,
    imageAlt: {
      en: 'Whole skin-on peanuts slowly roasting in a sheen of oil inside a dark heavy kadai on a stovetop burner on low flame with a wooden spatula and empty ceramic bowl nearby.',
      hi: 'गैस पर रखी भारी कढ़ाई में धीमी आंच पर सुनहरी भुनती हुई मूंगफली और पास में लकड़ी की कलछी व छोटी कटोरी।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Onion Tempering', hi: 'प्याज़ का तड़का'},
    durationHint: {en: '3 mins', hi: '3 मिनट'},
    heatLevel: {en: 'Medium heat', hi: 'मध्यम आंच'},
    title: {
      en: 'Crackle Mustard Seeds & Sauté the Onions Until Soft and Lightly Caramelized',
      hi: 'राई चटकाएं और प्याज़ को हल्का सुनहरा होने तक भूनें',
    },
    instruction: {
      en: 'Raise the flame to medium heat. Add ½ tsp black mustard seeds to the warm oil and let them crackle. Immediately add 10 fresh curry leaves and the slit green chilli, stirring for 10 seconds until fragrant. Add the finely chopped onion with a tiny pinch of salt and sauté on medium heat for about 2½–3 minutes, stirring frequently until the onions turn soft, translucent, and lightly caramelized at the edges.',
      hi: 'अब आंच को मध्यम (Medium heat) करें। गरम तेल में ½ छोटा चम्मच राई डालकर चटकने दें। तुरंत 10 ताज़ा करी पत्ते और कटी हरी मिर्च डालें और 10 सेकंड चलाएं। फिर बारीक कटा प्याज़ और चुटकी भर नमक डालें और मध्यम आंच पर लगातार चलाते हुए लगभग 2½–3 मिनट तक प्याज़ के नरम, पारदर्शी और किनारों से हल्का सुनहरा (कैरेमलाइज्ड) होने तक भूनें।',
    },
    image: KANDA_POHA_IMAGES.stepOnion,
    imageAlt: {
      en: 'Finely chopped onions sautéed until soft and lightly golden with popped black mustard seeds, crisp green curry leaves, and green chilli inside a dark kadai on a stovetop.',
      hi: 'कढ़ाई में चटकती राई, हरे करी पत्ते और हरी मिर्च के साथ नरम व हल्के सुनहरे भुने हुए प्याज़।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Mix & Steam', hi: 'मिलाएं और भाप दें'},
    durationHint: {en: '2 mins', hi: '2 मिनट'},
    heatLevel: {en: 'Low heat (covered)', hi: 'धीमी आंच (ढककर)'},
    title: {
      en: 'Add Turmeric, Fold in Rested Poha, Splash Water if Dry & Steam 2 Minutes',
      hi: 'हल्दी डालें, पोहा मिलाएं, ज़रूरत हो तो पानी छिड़कें और 2 मिनट ढककर भाप दें',
    },
    instruction: {
      en: 'Lower the flame to low heat. Stir in ½ tsp turmeric powder for 10 seconds so it blooms evenly in the oil. Gently add the rested, softened poha along with the remaining salt, optional 1 tsp sugar, and most of the roasted peanuts (saving a few for garnish). Fold gently from the bottom up with your spatula until every grain turns sunny yellow without breaking. If the pan looks slightly dry after mixing, sprinkle 1–2 tablespoons of water evenly over the poha, cover tightly with a lid, and let it steam on low heat for 2 minutes.',
      hi: 'अब आंच को बिल्कुल धीमा (Low heat) कर दें। ½ छोटा चम्मच हल्दी पाउडर डालकर 10 सेकंड चलाएं ताकि कच्चापन निकल जाए। फिर आराम से रेस्ट किया हुआ नरम पोहा, बाकी नमक, वैकल्पिक 1 छोटा चम्मच चीनी और ज़्यादातर भुनी मूंगफली (थोड़ी सजावट के लिए बचा लें) डालें। स्पैचुला से नीचे से ऊपर की ओर हल्के हाथों से मिलाएं ताकि हर दाना बिना टूटे पीला हो जाए। अगर मिलाने के बाद पोहा हल्का सूखा लगे, तो हाथ से 1–2 बड़े चम्मच पानी के छींटे मारें, ढक्कन बंद करें और धीमी आंच पर 2 मिनट भाप में पकने दें।',
    },
    image: KANDA_POHA_IMAGES.stepSteam,
    imageAlt: {
      en: 'Vibrant golden-yellow fluffy Kanda Poha gently mixed with caramelized onions, curry leaves, mustard seeds, and crunchy peanuts steaming gently inside a dark kadai with a glass lid resting beside it.',
      hi: 'कढ़ाई में भाप देता हुआ खिला-खिला सुनहरा कांदा पोहा—भुनी मूंगफली, करी पत्ते और प्याज़ के साथ, पास रखा कांच का ढक्कन।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Finish & Serve', hi: 'नींबू-धनिया मिलाकर परोसें'},
    durationHint: {en: 'Ready at 10 mins', hi: '10 मिनट में तैयार'},
    heatLevel: {en: 'Heat off', hi: 'गैस बंद'},
    title: {
      en: 'Turn Off the Heat, Add Fresh Lemon Juice & Coriander, Fluff & Serve Hot',
      hi: 'गैस बंद करें, नींबू का रस व हरा धनिया मिलाएं और गर्मागर्म परोसें',
    },
    instruction: {
      en: 'Uncover the pan and switch off the gas completely first. Squeeze 1 tbsp fresh lemon juice evenly over the steaming poha and scatter 2 tbsp finely chopped fresh coriander leaves on top. Fluff once very gently with a spatula so the grains stay light and separate. Serve immediately while hot, topped with the reserved crunchy peanuts and a fresh lemon wedge on the side.',
      hi: 'ढक्कन हटाएं और सबसे पहले गैस पूरी तरह बंद कर दें। अब गर्मागर्म पोहे के ऊपर 1 बड़ा चम्मच ताज़ा नींबू का रस निचोड़ें और 2 बड़े चम्मच बारीक कटा ताज़ा हरा धनिया डालें। स्पैचुला से एक बार बेहद हल्के हाथों से फ्लफ करें ताकि दाने अलग-अलग रहें। ऊपर से बची हुई कुरकुरी मूंगफली और साथ में नींबू के टुकड़े के साथ तुरंत गर्मागर्म परोसें।',
    },
    tip: {
      en: 'Turning off the gas before adding lemon juice preserves bright citrus aroma and prevents any hint of bitterness.',
      hi: 'गैस बंद करने के बाद नींबू डालने से पोहे में ताज़ा खट्टा स्वाद आता है और बिल्कुल कड़वाहट नहीं होती।',
    },
    image: KANDA_POHA_IMAGES.stepServe,
    imageAlt: {
      en: 'Steaming bowl of freshly fluffed street-style Kanda Poha in a deep navy ceramic bowl topped with fresh green coriander, crunchy peanuts, and a fresh yellow lemon wedge alongside a brass spoon and hot chai.',
      hi: 'गहरे नीले बाउल में परोसा गर्मागर्म स्ट्रीट-स्टाइल कांदा पोहा—ताज़ा हरा धनिया, कुरकुरी मूंगफली, नींबू का टुकड़ा और चाय के साथ।',
    },
  },
];

/**
 * Exact Heading ("My Baking Tips") & Exact 5 Owner-Supplied Tips preserved
 * with their first-person tone, practical cooking advice, and natural Hindi translations.
 */
export interface KandaPohaTipItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}

export const KANDA_POHA_TIPS_SECTION = {
  eyebrow: {
    en: 'Stovetop Kanda Poha Secrets',
    hi: 'खिला-खिला कांदा पोहा बनाने के खास टिप्स',
  },
  heading: {
    en: 'My Baking Tips',
    hi: 'मेरे बेकिंग टिप्स',
  },
  items: [
    {
      id: 'tip-rinse-dont-soak',
      heading: {
        en: "Don't soak, just rinse",
        hi: 'भिगोएं नहीं, बस हल्के से धोएं',
      },
      body: {
        en: 'I never leave poha sitting in a bowl of water. Just give it a quick wash in a strainer and leave it alone for 5 minutes—it softens up on its own without turning into a paste.',
        hi: 'मैं पोहे को कभी पानी भरे बाउल में भिगोकर नहीं छोड़ती। बस छलनी में रखकर जल्दी से धो लें और 5 मिनट के लिए छोड़ दें—यह अपने आप नरम हो जाता है और पेस्ट या चिपचिपा नहीं बनता।',
      },
    },
    {
      id: 'tip-thick-poha',
      heading: {
        en: 'Use thick poha',
        hi: 'मोटा पोहा इस्तेमाल करें',
      },
      body: {
        en: 'If you buy the thin variety (patla poha), it’ll just turn mushy no matter what you do. Always grab the medium or thick one.',
        hi: 'अगर आप पतला पोहा (patla poha) खरीदेंगे, तो चाहे जो कर लें वह चिपचिपा और गल ही जाएगा। हमेशा मध्यम (medium) या मोटा (thick) पोहा ही लें।',
      },
    },
    {
      id: 'tip-water-splash',
      heading: {
        en: 'A tiny splash of water at the end',
        hi: 'आखिर में पानी का हल्का छींटा',
      },
      body: {
        en: 'If the pan looks a little dry after mixing everything, I just sprinkle a spoon or two of water with my hands, slap a lid on it, and let it steam for 2 minutes on low heat. Makes it super soft.',
        hi: 'अगर सब कुछ मिलाने के बाद पैन थोड़ा सूखा लगे, तो मैं हाथ से एक-दो चम्मच पानी छिड़कती हूँ, ढक्कन बंद करती हूँ और धीमी आंच पर 2 मिनट भाप लेने देती हूँ। इससे पोहा बेहद सॉफ्ट हो जाता है।',
      },
    },
    {
      id: 'tip-lemon-off-heat',
      heading: {
        en: 'Take it off the heat for the lemon',
        hi: 'नींबू के लिए गैस बंद कर दें',
      },
      body: {
        en: 'Never squeeze lemon while the flame is still on—it can make the poha taste slightly bitter. I always turn off the gas first, then add the lemon juice and coriander.',
        hi: 'आंच चालू रहते हुए कभी नींबू न निचोड़ें—इससे पोहे में हल्की कड़वाहट आ सकती है। मैं हमेशा पहले गैस बंद करती हूँ, फिर नींबू का रस और हरा धनिया डालती हूँ।',
      },
    },
    {
      id: 'tip-peanuts-slowly',
      heading: {
        en: 'Fry the peanuts slowly',
        hi: 'मूंगफली को धीमी आंच पर भूनें',
      },
      body: {
        en: 'High heat just burns the outside of the peanuts and leaves them raw inside. Roasting them on a low flame for a couple of minutes keeps them crunchy even after mixing.',
        hi: 'तेज़ आंच पर मूंगफली बाहर से जल जाती है और अंदर से कच्ची रह जाती है। धीमी आंच पर दो मिनट तक भूनने से मिलाने के बाद भी वे कुरकुरी बनी रहती हैं।',
      },
    },
  ] as KandaPohaTipItem[],
};

/**
 * Practical Storage & Reheating Guidance (concise, food-safe, no invented durations).
 */
export const KANDA_POHA_STORAGE = {
  heading: {
    en: 'Storage & Reheating Leftover Kanda Poha',
    hi: 'बचे हुए कांदा पोहे को स्टोर और दोबारा गरम कैसे करें',
  },
  points: [
    {
      title: {en: 'Refrigerate Promptly', hi: 'जल्दी फ्रिज में रखें'},
      body: {
        en: 'Do not leave cooked Kanda Poha sitting at room temperature for extended periods. Once it cools down from hot, transfer leftovers promptly to a clean covered container and refrigerate.',
        hi: 'पके हुए कांदा पोहे को लंबे समय तक रूम टेम्परेचर पर बाहर न छोड़ें। हल्का ठंडा होते ही इसे साफ ढक्कन वाले डिब्बे में भरकर तुरंत फ्रिज में रख दें।',
      },
    },
    {
      title: {en: 'Reheat Gently Without Drying Out', hi: 'सूखे बिना दोबारा गरम करें'},
      body: {
        en: 'Transfer refrigerated poha to a pan and sprinkle a little water lightly over the top. Cover with a lid and warm on low heat until heated through, stirring gently so the grains stay soft instead of dry or mushy.',
        hi: 'फ्रिज से निकाले पोहे को पैन में डालें और ऊपर थोड़ा सा पानी छिड़कें। ढककर धीमी आंच पर हल्के से चलाते हुए गरम करें—ज़्यादा पानी न डालें ताकि पोहा चिपचिपा न हो।',
      },
    },
  ],
};

export interface KandaPohaNutritionTotals {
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
 * Honest USDA-derived nutrition totals for the whole 2-serving Kanda Poha batch WITHOUT peanuts:
 * - 150 g dry medium-thick poha (flattened rice): 525 kcal, 10.5 g protein, 115.5 g carbs, 1.8 g fat, 0.4 g sat fat, 3.6 g fibre, 0.5 g sugar, 15 mg sodium
 * - 15 g (1 tbsp) cooking oil: 132 kcal, 0 g protein, 0 g carbs, 15.0 g fat, 2.1 g sat fat, 0 g fibre, 0 g sugar, 0 mg sodium
 * - 90 g onion: 36 kcal, 1.0 g protein, 8.4 g carbs, 0.1 g fat, 0 g sat fat, 1.5 g fibre, 3.8 g sugar, 4 mg sodium
 * - Spices, curry leaves, chilli, lemon juice, coriander: 24 kcal, 0.9 g protein, 3.4 g carbs, 1.0 g fat, 0.1 g sat fat, 1.0 g fibre, 0.7 g sugar, 6 mg sodium
 * - 4 g (1 tsp) sugar + 4 g (¾ tsp) salt: 16 kcal, 4.0 g carbs, 4.0 g sugar, 1550 mg sodium
 */
const WHOLE_NO_PEANUT_NUTRITION: KandaPohaNutritionTotals = {
  calories: 733,
  proteinG: 12.4,
  carbsG: 131.3,
  fatG: 17.9,
  saturatedFatG: 2.6,
  fibreG: 6.1,
  sugarG: 9.0,
  sodiumMg: 1575,
};

/**
 * Nutrition delta for 30 g raw roasted peanuts across the 2-serving batch:
 */
const WHOLE_PEANUT_DELTA: KandaPohaNutritionTotals = {
  calories: 170,
  proteinG: 7.7,
  carbsG: 4.8,
  fatG: 14.8,
  saturatedFatG: 2.0,
  fibreG: 2.6,
  sugarG: 1.4,
  sodiumMg: 5,
};

function roundOne(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculateKandaPohaNutrition(
  servings: number,
  includePeanuts: boolean,
): {
  perServing: KandaPohaNutritionTotals;
  totalForSelectedServings: KandaPohaNutritionTotals;
} {
  const baseDivisor = KANDA_POHA_META.baseServings;
  const totalWhole: KandaPohaNutritionTotals = includePeanuts
    ? {
        calories: WHOLE_NO_PEANUT_NUTRITION.calories + WHOLE_PEANUT_DELTA.calories,
        proteinG: WHOLE_NO_PEANUT_NUTRITION.proteinG + WHOLE_PEANUT_DELTA.proteinG,
        carbsG: WHOLE_NO_PEANUT_NUTRITION.carbsG + WHOLE_PEANUT_DELTA.carbsG,
        fatG: WHOLE_NO_PEANUT_NUTRITION.fatG + WHOLE_PEANUT_DELTA.fatG,
        saturatedFatG:
          WHOLE_NO_PEANUT_NUTRITION.saturatedFatG + WHOLE_PEANUT_DELTA.saturatedFatG,
        fibreG: WHOLE_NO_PEANUT_NUTRITION.fibreG + WHOLE_PEANUT_DELTA.fibreG,
        sugarG: WHOLE_NO_PEANUT_NUTRITION.sugarG + WHOLE_PEANUT_DELTA.sugarG,
        sodiumMg: WHOLE_NO_PEANUT_NUTRITION.sodiumMg + WHOLE_PEANUT_DELTA.sodiumMg,
      }
    : WHOLE_NO_PEANUT_NUTRITION;

  const perServing: KandaPohaNutritionTotals = {
    calories: Math.round(totalWhole.calories / baseDivisor),
    proteinG: roundOne(totalWhole.proteinG / baseDivisor),
    carbsG: roundOne(totalWhole.carbsG / baseDivisor),
    fatG: roundOne(totalWhole.fatG / baseDivisor),
    saturatedFatG: roundOne(totalWhole.saturatedFatG / baseDivisor),
    fibreG: roundOne(totalWhole.fibreG / baseDivisor),
    sugarG: roundOne(totalWhole.sugarG / baseDivisor),
    sodiumMg: Math.round(totalWhole.sodiumMg / baseDivisor),
  };

  const scale = servings / baseDivisor;
  const totalForSelectedServings: KandaPohaNutritionTotals = {
    calories: Math.round(totalWhole.calories * scale),
    proteinG: roundOne(totalWhole.proteinG * scale),
    carbsG: roundOne(totalWhole.carbsG * scale),
    fatG: roundOne(totalWhole.fatG * scale),
    saturatedFatG: roundOne(totalWhole.saturatedFatG * scale),
    fibreG: roundOne(totalWhole.fibreG * scale),
    sugarG: roundOne(totalWhole.sugarG * scale),
    sodiumMg: Math.round(totalWhole.sodiumMg * scale),
  };

  return {perServing, totalForSelectedServings};
}

/**
 * Exact 9 Owner-Supplied FAQs (exact English wording preserved, natural Hindi translations,
 * synced 1:1 with FAQPage JSON-LD).
 */
export interface KandaPohaFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const KANDA_POHA_FAQS: KandaPohaFaq[] = [
  {
    id: 'faq-sticky-mushy',
    question: {
      en: 'Why does my Kanda Poha turn sticky or mushy?',
      hi: 'मेरा कांदा पोहा चिपचिपा या गीला (मशी) क्यों हो जाता है?',
    },
    answer: {
      en: 'Kanda Poha can turn sticky when the poha is soaked for too long or when thin poha is used. Rinse it quickly in a strainer, drain the excess water and let it rest for about 5 minutes. Medium or thick poha generally holds its shape better during cooking.',
      hi: 'जब पोहे को बहुत देर तक पानी में भिगो दिया जाए या पतले पोहे का इस्तेमाल किया जाए, तो कांदा पोहा चिपचिपा हो जाता है। इसे छलनी में जल्दी से धोकर अतिरिक्त पानी निकाल दें और करीब 5 मिनट रेस्ट करने दें। मध्यम या मोटा पोहा पकाते समय अपना आकार बेहतर बनाए रखता है।',
    },
  },
  {
    id: 'faq-best-poha-type',
    question: {
      en: 'Which type of poha is best for making Kanda Poha?',
      hi: 'कांदा पोहा बनाने के लिए कौन-सा पोहा सबसे अच्छा होता है?',
    },
    answer: {
      en: 'Medium-thick or thick poha is the best choice for Kanda Poha. It softens after rinsing while keeping its shape during cooking. Very thin poha can become mushy more easily, so avoid using it for this recipe.',
      hi: 'कांदा पोहा के लिए मध्यम-मोटा (medium-thick) या मोटा (thick) पोहा सबसे अच्छा विकल्प है। धोने के बाद यह नरम हो जाता है और पकाते समय दाने अलग-अलग रहते हैं। बहुत पतला पोहा जल्दी गलकर चिपचिपा हो जाता है, इसलिए इस रेसिपी में उससे बचें।',
    },
  },
  {
    id: 'faq-fluffy-not-dry',
    question: {
      en: 'How do you make poha fluffy and not dry?',
      hi: 'पोहे को बिना सूखा किए खिला-खिला कैसे बनाएं?',
    },
    answer: {
      en: 'Rinse the poha gently, drain it properly and let it rest for about 5 minutes before cooking. Once it is mixed with the onion tempering, sprinkle a little water over it if it looks dry. Cover the pan and let it steam on low heat for about 2 minutes, following the recipe method.',
      hi: 'पकाने से पहले पोहे को हल्के से धोएं, अच्छी तरह छान लें और करीब 5 मिनट रेस्ट करने दें। प्याज़ के तड़के में मिलाने के बाद अगर पोहा सूखा लगे, तो ऊपर थोड़ा पानी छिड़कें। पैन को ढक दें और रेसिपी विधि के अनुसार धीमी आंच पर करीब 2 मिनट भाप लेने दें।',
    },
  },
  {
    id: 'faq-kanda-vs-regular',
    question: {
      en: 'What is the difference between Kanda Poha and regular poha?',
      hi: 'कांदा पोहा और साधारण पोहे में क्या अंतर है?',
    },
    answer: {
      en: 'Kanda Poha is a popular Maharashtrian-style poha preparation in which onions (kanda) are an important ingredient. Regular poha is a broader name for flattened-rice dishes, and its ingredients and preparation can vary. Kanda Poha commonly includes onions, peanuts, spices, lemon juice and fresh coriander.',
      hi: 'कांदा पोहा एक लोकप्रिय महाराष्ट्रीयन स्टाइल पोहा रेसिपी है जिसमें प्याज़ (कांदा) मुख्य सामग्री होती है। साधारण पोहा चपटे चावल से बने कई अलग-अलग व्यंजनों का सामान्य नाम है और इसकी सामग्री व तरीका अलग हो सकता है। कांदा पोहा में आमतौर पर प्याज़, मूंगफली, मसाले, नींबू का रस और ताज़ा हरा धनिया डाला जाता है।',
    },
  },
  {
    id: 'faq-hot-or-cold-water',
    question: {
      en: 'Should I wash poha in hot water or cold water?',
      hi: 'क्या पोहे को गर्म पानी से धोना चाहिए या ठंडे पानी से?',
    },
    answer: {
      en: 'Use normal room-temperature water to rinse poha. Wash it gently in a strainer and drain it immediately. Avoid leaving it submerged in water, as excess soaking can make the flattened rice too soft and sticky.',
      hi: 'पोहा धोने के लिए सामान्य रूम-टेम्परेचर पानी का इस्तेमाल करें। इसे छलनी में हल्के हाथों से धोकर तुरंत छान लें। इसे पानी में डूबा हुआ न छोड़ें, क्योंकि ज़्यादा भीगने से पोहा बहुत नरम और चिपचिपा हो सकता है।',
    },
  },
  {
    id: 'faq-how-long-soak',
    question: {
      en: 'How long should you soak poha before cooking?',
      hi: 'पकाने से पहले पोहे को कितनी देर भिगोना चाहिए?',
    },
    answer: {
      en: 'For this recipe, do not soak poha in a bowl of water. Give medium or thick poha a quick rinse in a strainer, drain it well and let it rest for about 5 minutes. It will soften during this resting time.',
      hi: 'इस रेसिपी के लिए पोहे को पानी के बाउल में बिल्कुल न भिगोएं। मध्यम या मोटे पोहे को छलनी में जल्दी से धोकर अच्छी तरह छान लें और करीब 5 मिनट रेस्ट करने दें। इसी रेस्ट के समय में यह नरम हो जाता है।',
    },
  },
  {
    id: 'faq-without-peanuts',
    question: {
      en: 'Can I make Kanda Poha without peanuts?',
      hi: 'क्या मैं बिना मूंगफली के कांदा पोहा बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. You can leave out peanuts if you have an allergy or simply do not like them. The poha will still be flavourful with onions, spices, lemon juice and coriander, although it will not have the same crunchy texture.',
      hi: 'हाँ। अगर आपको एलर्जी है या मूंगफली पसंद नहीं है, तो आप इसे छोड़ सकते हैं। प्याज़, मसालों, नींबू के रस और हरे धनिये से पोहा तब भी बहुत स्वादिष्ट बनेगा, बस उसमें मूंगफली जैसा क्रंच नहीं रहेगा।',
    },
  },
  {
    id: 'faq-weight-loss',
    question: {
      en: 'Is Kanda Poha good for weight loss?',
      hi: 'क्या कांदा पोहा वजन घटाने के लिए अच्छा है?',
    },
    answer: {
      en: 'Kanda Poha can fit into a balanced diet when eaten in a suitable portion. Its overall calorie content depends on the quantity of poha, oil, peanuts and other ingredients used. No single dish guarantees weight loss, so consider your overall diet and portion size.',
      hi: 'सही मात्रा (पोर्शन) में खाने पर कांदा पोहा एक संतुलित आहार का हिस्सा हो सकता है। इसकी कुल कैलोरी इस बात पर निर्भर करती है कि इसमें कितना पोहा, तेल, मूंगफली और अन्य सामग्री डाली गई है। कोई भी एक व्यंजन अकेले वजन घटाने की गारंटी नहीं देता, इसलिए अपने पूरे आहार और पोर्शन का ध्यान रखें।',
    },
  },
  {
    id: 'faq-reheat-leftover',
    question: {
      en: 'How can I reheat leftover poha without drying it out?',
      hi: 'बचे हुए पोहे को बिना सूखा किए दोबारा कैसे गरम करें?',
    },
    answer: {
      en: 'Transfer the leftover poha to a pan and sprinkle a little water over it. Cover and warm it on low heat until heated through, stirring gently. Avoid adding too much water, as it can make the poha mushy. Refrigerate leftovers promptly in a covered container.',
      hi: 'बचे हुए पोहे को पैन में डालें और उस पर थोड़ा सा पानी छिड़कें। ढककर धीमी आंच पर हल्के से चलाते हुए पूरी तरह गरम होने तक सेकें। ज़्यादा पानी न डालें वरना पोहा चिपचिपा हो सकता है। बचे हुए पोहे को ढक्कन वाले डिब्बे में तुरंत फ्रिज में रखें।',
    },
  },
];

export interface KandaPohaRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const RELATED_SLUGS = [
  'bakery-blueberry-muffins',
  'flaky-butter-croissants',
  'glazed-cinnamon-rolls',
  'tropical-sunrise-mocktail',
  'strawberry-frozen-yogurt',
  'mango-cream-dessert-cups',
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
  'mango-cream-dessert-cups': {
    title: 'लेयर्ड मैंगो क्रीम कप्स',
    category: 'फ्रूट कप्स',
    summary: 'पके आम की ताज़गी के साथ बिना गैस के झटपट बनने वाले क्रीमी डेज़र्ट कप्स।',
  },
};

export const KANDA_POHA_RELATED: KandaPohaRelatedItem[] = RELATED_SLUGS.map((slug) => {
  const found = BAKERY_AND_DRINK_RECIPES.find((r) => r.slug === slug);
  const hiInfo = RELATED_HINDI_MAP[slug];
  const totalMins = found ? found.prepMinutes + found.cookMinutes : 15;
  return {
    title: {
      en: found?.title ?? slug,
      hi: hiInfo?.title ?? found?.title ?? slug,
    },
    path: `/recipes/${slug}`,
    image: found?.image ?? KANDA_POHA_IMAGES.hero,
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
      hi: found?.difficulty === 'Easy' ? 'आसान' : found?.difficulty === 'Medium' ? 'मध्यम' : 'खास',
    },
    summary: {
      en: found?.summary ?? '',
      hi: hiInfo?.summary ?? found?.summary ?? '',
    },
  };
});

/**
 * Catalog entry used by RECIPES so this article appears automatically inside:
 * - Breakfast Recipes (/recipes/category/breakfast)
 * - Indian Breakfast Recipes (/recipes/category/breakfast/indian-breakfast-recipes)
 * - Global Search, All Recipes & Favourites
 * Linking straight to the canonical bilingual article route via customPath.
 */
export const KANDA_POHA_CATALOG_RECIPE: Recipe = {
  slug: KANDA_POHA_SLUG,
  customPath: KANDA_POHA_PATH,
  title: KANDA_POHA_META.title,
  summary: KANDA_POHA_META.shortSummary,
  intro: KANDA_POHA_ABOUT.body.en,
  image: KANDA_POHA_IMAGES.hero,
  imageAlt: KANDA_POHA_META.heroAlt,
  author: KANDA_POHA_META.authorName,
  publishedAt: KANDA_POHA_META.publishedDate,
  prepMinutes: KANDA_POHA_META.prepMinutes,
  cookMinutes: KANDA_POHA_META.cookMinutes,
  servings: KANDA_POHA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'Indian',
  foodType: 'Breakfast',
  keywords: [
    KANDA_POHA_META.primaryKeyword,
    ...KANDA_POHA_META.secondaryKeywords,
    'indian breakfast',
    'poha',
    'pohe',
  ],
  dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
  categories: ['breakfast', 'indian', 'vegetarian'],
  ingredients: KANDA_POHA_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: KANDA_POHA_STEPS.map((s) => s.instruction.en),
  cookingTips: KANDA_POHA_TIPS_SECTION.items.map((t) => `${t.heading.en}: ${t.body.en}`),
  substitutions: [
    'Omit peanuts for a nut-free Kanda Poha.',
    'Leave out the 1 tsp sugar for a purely savoury flavour.',
  ],
  storage: KANDA_POHA_STORAGE.points.map((p) => p.body.en).join(' '),
  servingSuggestions: 'Serve hot with a fresh lemon wedge, extra roasted peanuts, and a hot cup of masala chai.',
  nutrition: {
    calories: calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing.calories,
    proteinG: calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing.proteinG,
    carbsG: calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing.carbsG,
    fatG: calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing.fatG,
    fibreG: calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing.fibreG,
  },
  faqs: KANDA_POHA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
