import {
  EGGLESS_CAKE_IMAGES,
  EGGLESS_CAKE_META,
  EGGLESS_CAKE_PATH,
} from './egglessChocolateCakeArticle';
import {
  THREE_ING_OREO_IMAGES,
  THREE_ING_OREO_META,
  THREE_ING_OREO_PATH,
} from './threeIngredientOreoCakeArticle';
import {
  GANACHE_CAKE_IMAGES,
  GANACHE_CAKE_META,
  GANACHE_CAKE_PATH,
} from './chocolateGanacheCakeArticle';
import {
  LAVA_CAKE_IMAGES,
  LAVA_CAKE_META,
  LAVA_CAKE_PATH,
} from './chocolateLavaCakeArticle';
import {
  FUDGE_CAKE_IMAGES,
  FUDGE_CAKE_META,
  FUDGE_CAKE_PATH,
} from './chocolateFudgeCakeArticle';
import {
  TRIPLE_CAKE_IMAGES,
  TRIPLE_CAKE_META,
  TRIPLE_CAKE_PATH,
} from './tripleChocolateCakeArticle';

export type Easy3IngChocLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const EASY_3ING_CHOC_SLUG = 'easy-3-ingredient-chocolate-cake';
export const EASY_3ING_CHOC_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/easy-3-ingredient-chocolate-cake';

export const EASY_3ING_CHOC_IMAGES = {
  hero: '/src/assets/images/choc_3ing_hero_landscape_1798739257035.jpg',
  ingredients: '/src/assets/images/choc_3ing_ingredients_1798725161774.jpg',
  stepPrep: '/src/assets/images/choc_3ing_step_prep_1798740508997.jpg',
  stepMelt: '/src/assets/images/choc_3ing_step_melt_1798725161956.jpg',
  stepFold: '/src/assets/images/choc_3ing_step_fold_1798740510288.jpg',
  stepBatter: '/src/assets/images/choc_3ing_step_batter_1798725162841.jpg',
  stepPan: '/src/assets/images/choc_3ing_step_pan_1798725164919.jpg',
  stepBaked: '/src/assets/images/choc_3ing_step_baked_1798725165036.jpg',
} as const;

export const EASY_3ING_CHOC_META = {
  slug: EASY_3ING_CHOC_SLUG,
  path: EASY_3ING_CHOC_PATH,
  title: 'No Oil, No Butter: This 3-Ingredient Chocolate Cake Tastes Straight Out of a Bakery',
  titleHi: 'बिना तेल, बिना मक्खन: सिर्फ 3 सामग्री से बना बेकरी जैसा स्वादिष्ट चॉकलेट केक',
  webStoryTitle: 'No Oil, No Butter: 3-Ingredient Chocolate Cake',
  seoTitle:
    'No Oil, No Butter: This 3-Ingredient Chocolate Cake Tastes Straight Out of a Bakery | CRAVE & COOK',
  metaDescription:
    'Make this no-oil, no-butter 3-ingredient chocolate cake with 10 mins prep, 25 mins baking at 170°C (340°F), and 25 mins cooling (60 mins total)—rich, soft, and simple.',
  shortSummary:
    'A rich, soft, oil-free and butter-free 3-ingredient chocolate cake made with dark chocolate, room-temperature eggs, and self-raising flour—10 minutes prep and 25 minutes in the oven at 170°C (340°F).',
  shortSummaryHi:
    'सिर्फ 3 साधारण चीज़ों—डार्क चॉकलेट, रूम टेम्परेचर अंडे और सेल्फ-रेज़िंग मैदा—से बना बेहद सॉफ्ट, रिच और बिना तेल व बिना मक्खन वाला होममेड चॉकलेट केक। 10 मिनट तैयारी और 170°C (340°F) पर 25 मिनट बेकिंग।',
  primaryKeyword: 'easy 3-ingredient chocolate cake',
  secondaryKeywords: [
    '3-ingredient chocolate cake',
    '3 ingredients chocolate cake',
    'no oil no butter chocolate cake',
    'simple chocolate cake recipe',
    'quick homemade chocolate cake',
    'oil-free chocolate cake',
  ],
  categoryName: 'Cake Recipes',
  categoryNameHi: 'केक रेसिपीज़',
  categorySlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategoryNameHi: 'चॉकलेट केक',
  subcategorySlug: 'chocolate-cakes',
  cuisine: 'International · Home Baking',
  cuisineHi: 'इंटरनेशनल · होम बेकिंग',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietLabel: 'Oil-Free · Butter-Free · Vegetarian (Contains Eggs)',
  dietLabelHi: 'बिना तेल · बिना मक्खन · अंडे सहित',
  prepMinutes: 10,
  cookMinutes: 25,
  coolingMinutes: 25,
  totalMinutes: 60,
  tableReadyMinutes: 60,
  baseServings: 8,
  minServings: 1,
  maxServings: 20,
  panSize: '6-inch (15 cm) round cake tin',
  panSizeHi: '6 इंच (15 सेमी) गोल केक टिन',
  ovenTempC: 170,
  ovenTempF: 340,
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorRoleHi: 'संस्थापक एवं संपादक, CRAVE & COOK',
  publishedDate: '2026-12-31',
  lastUpdated: '2026-12-31',
  tags: ['Chocolate', '3-Ingredient', 'No Oil', 'No Butter', 'Easy', 'Bilingual'],
  heroAlt:
    'Wide 16:9 landscape view of a freshly baked 6-inch round 3-ingredient dark chocolate cake with a light cocoa powder dusting on a cream ceramic cake stand beside a neatly cut slice on a plate with a brass fork showing soft, moist dark chocolate crumb.',
  heroAltHi:
    'क्रीम सेरामिक केक स्टैंड पर रखा ताज़ा बेक किया हुआ 6 इंच का 3-सामग्री डार्क चॉकलेट केक, हल्की कोको डस्टिंग और पास की प्लेट में कटे हुए सॉफ्ट स्लाइस व ब्रास फोर्क के साथ।',
  ingredientsAlt:
    'Overhead vertical flat-lay of the three main cake ingredients in separate white bowls on light marble: chopped dark chocolate chunks, four whole brown eggs, and sifted self-raising flour with a measuring spoon.',
  ingredientsAltHi:
    'हल्के मार्बल काउंटर पर तीन अलग सफेद कटोरियों में केक की तीनों मुख्य सामग्री: बारीक कटी डार्क चॉकलेट, चार अंडे और छना हुआ सेल्फ-रेज़िंग मैदा।',
} as const;

/**
 * Owner-provided intro text preserved verbatim under the requested
 * "My Personal Experience" heading (truthful, with no fabricated story).
 */
export const EASY_3ING_CHOC_ABOUT = {
  sectionTitle: {
    en: 'My Personal Experience',
    hi: 'मेरा व्यक्तिगत अनुभव',
  },
  subheading: {
    en: 'A Little Chocolate Happiness',
    hi: 'थोड़ी सी चॉकलेट वाली खुशी',
  },
  body: {
    en: 'Craving something sweet but short on time? This easy 3-ingredient chocolate cake is a lovely way to enjoy a homemade chocolate dessert without spending hours in the kitchen. It has a rich chocolate flavour and a soft, satisfying texture, making it a great choice for quick dessert cravings. With simple ingredients and an easy preparation process, this quick chocolate cake can make an ordinary day feel a little sweeter!',
    hi: 'कुछ मीठा खाने का मन है लेकिन समय कम है? यह आसान 3-सामग्री वाला चॉकलेट केक बिना किचन में घंटों बिताए घर का बना चॉकलेट डेज़र्ट एन्जॉय करने का एक प्यारा तरीका है। इसका स्वाद भरपूर चॉकलेटी है और टेक्सचर बेहद मुलायम व संतोषजनक है, जो झटपट मीठे की क्रेविंग के लिए इसे बेहतरीन बनाता है। साधारण सामग्री और आसान तरीके के साथ यह क्विक चॉकलेट केक किसी भी आम दिन को थोड़ा और मीठा बना सकता है!',
  },
} as const;

export interface Easy3IngChocQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EASY_3ING_CHOC_QUICK_JUMP: Easy3IngChocQuickJumpItem[] = [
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

export type Easy3IngChocIngredientGroupId = 'base' | 'optional';

export interface Easy3IngChocIngredient {
  id: string;
  groupId: Easy3IngChocIngredientGroupId;
  name: BilingualText;
  baseGrams: number;
  baseCount?: number;
  countUnit?: BilingualText;
  baseHousehold?: BilingualText;
  gramsPerCup?: number;
  note?: BilingualText;
  optional?: boolean;
  schemaLine: string;
}

export const EASY_3ING_CHOC_INGREDIENT_GROUPS: {
  id: Easy3IngChocIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'base',
    label: {
      en: '3 Main Ingredients (Oil-Free Cake Base)',
      hi: '3 मुख्य सामग्री (बिना तेल वाला केक बेस)',
    },
  },
  {
    id: 'optional',
    label: {
      en: 'Optional Finishing (Not Part of the 3-Ingredient Base)',
      hi: 'वैकल्पिक सजावट (3 मुख्य सामग्री से अलग)',
    },
  },
];

export const EASY_3ING_CHOC_INGREDIENTS: Easy3IngChocIngredient[] = [
  {
    id: 'dark-chocolate',
    groupId: 'base',
    name: {
      en: 'Dark or Semi-Sweet Chocolate (50–55% cocoa, finely chopped)',
      hi: 'डार्क या सेमी-स्वीट चॉकलेट (50–55% कोको, बारीक कटी हुई)',
    },
    baseGrams: 200,
    gramsPerCup: 170,
    baseHousehold: {en: '1¼ cups chopped', hi: '1¼ कप कटी हुई'},
    note: {
      en: 'Use good-quality baking chocolate or couverture bars for smooth melting and deep chocolate flavour. Let melted chocolate cool slightly before mixing.',
      hi: 'अच्छे स्वाद और स्मूद मेल्टिंग के लिए बढ़िया क्वालिटी की बेकिंग चॉकलेट बार लें। पिघलाने के बाद इसे हल्का गुनगुना होने दें।',
    },
    schemaLine: '200 g (1¼ cups) dark or semi-sweet chocolate (50–55% cocoa), finely chopped',
  },
  {
    id: 'large-eggs',
    groupId: 'base',
    name: {
      en: 'Large Eggs (at room temperature)',
      hi: 'बड़े अंडे (रूम टेम्परेचर पर)',
    },
    baseGrams: 200,
    baseCount: 4,
    countUnit: {en: 'large eggs', hi: 'बड़े अंडे'},
    note: {
      en: 'Room-temperature eggs whip faster and trap more air, giving the cake a soft, tender rise with zero oil or butter.',
      hi: 'रूम टेम्परेचर के अंडे जल्दी फेंटे जाते हैं और बैटर में हवा भरते हैं, जिससे बिना तेल या मक्खन के केक स्पंजी बनता है।',
    },
    schemaLine: '4 large eggs (200 g shelled weight), at room temperature',
  },
  {
    id: 'self-raising-flour',
    groupId: 'base',
    name: {
      en: 'Self-Raising Flour (sifted)',
      hi: 'सेल्फ-रेज़िंग मैदा (छना हुआ)',
    },
    baseGrams: 65,
    gramsPerCup: 125,
    baseHousehold: {en: '½ cup', hi: '½ कप'},
    note: {
      en: 'Sift before folding in for a lump-free batter. (No self-raising flour on hand? Whisk 65 g / ½ cup plain all-purpose flour with ¾ tsp baking powder and a tiny pinch of salt.)',
      hi: 'गांठ रहित स्मूद बैटर के लिए मैदा छानकर डालें। (सेल्फ-रेज़िंग मैदा न हो तो 65 ग्राम साधारण मैदे में ¾ छोटा चम्मच बेकिंग पाउडर और चुटकी भर नमक मिलाएं।)',
    },
    schemaLine: '65 g (½ cup) self-raising flour, sifted',
  },
  {
    id: 'cocoa-dusting',
    groupId: 'optional',
    name: {
      en: 'Unsweetened Cocoa Powder (for light dusting)',
      hi: 'अनस्वीटन्ड कोको पाउडर (ऊपर हल्की डस्टिंग के लिए)',
    },
    baseGrams: 8,
    gramsPerCup: 85,
    baseHousehold: {en: '1 tbsp', hi: '1 बड़ा चम्मच'},
    optional: true,
    note: {
      en: 'Optional finish dusted through a fine sieve once the cake has cooled completely.',
      hi: 'पूरी तरह वैकल्पिक—केक के ठंडा होने पर बारीक छलनी से हल्का छिड़कें।',
    },
    schemaLine: '8 g (1 tbsp) unsweetened cocoa powder for dusting (optional)',
  },
  {
    id: 'melted-choc-drizzle',
    groupId: 'optional',
    name: {
      en: 'Extra Melted Dark Chocolate (for drizzling)',
      hi: 'अतिरिक्त पिघली डार्क चॉकलेट (ड्रिज़ल के लिए)',
    },
    baseGrams: 40,
    gramsPerCup: 170,
    baseHousehold: {en: '¼ cup', hi: '¼ कप'},
    optional: true,
    note: {
      en: 'Optional extra chocolatey finish drizzled over the cooled cake just before slicing.',
      hi: 'ज़्यादा चॉकलेटी स्वाद के लिए ठंडे केक के ऊपर हल्का ड्रिज़ल करें।',
    },
    schemaLine: '40 g (¼ cup) melted dark chocolate for drizzling (optional)',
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

export function formatScaledEasy3IngChocQuantity(
  ingredient: Easy3IngChocIngredient,
  servings: number,
  lang: Easy3IngChocLang = 'en',
): string {
  const factor = servings / EASY_3ING_CHOC_META.baseServings;
  const scaledGrams = Math.max(1, Math.round(ingredient.baseGrams * factor));

  if (ingredient.baseCount !== undefined) {
    const rawEggs = ingredient.baseCount * factor;
    const roundedHalf = Math.max(0.5, Math.round(rawEggs * 2) / 2);
    const eggText =
      roundedHalf === 1
        ? lang === 'hi'
          ? '1 बड़ा अंडा'
          : '1 large egg'
        : Number.isInteger(roundedHalf)
          ? lang === 'hi'
            ? `${roundedHalf} बड़े अंडे`
            : `${roundedHalf} large eggs`
          : lang === 'hi'
            ? `${formatFraction(roundedHalf)} बड़े अंडे (फेंटकर नापें)`
            : `${formatFraction(roundedHalf)} large eggs (beaten & divided)`;
    return `${eggText} (${scaledGrams} g)`;
  }

  if (ingredient.gramsPerCup) {
    const cups = (ingredient.baseGrams * factor) / ingredient.gramsPerCup;
    if (cups < 0.2) {
      const tbsp = Math.max(0.5, Math.round(cups * 16 * 2) / 2);
      const tbspLabel =
        lang === 'hi'
          ? `${formatFraction(tbsp)} बड़ा चम्मच`
          : `${formatFraction(tbsp)} tbsp`;
      return `${scaledGrams} g (${tbspLabel})`;
    }
    const cupLabel =
      cups <= 1.05
        ? lang === 'hi'
          ? `${formatFraction(cups)} कप`
          : `${formatFraction(cups)} cup`
        : lang === 'hi'
          ? `${formatFraction(cups)} कप`
          : `${formatFraction(cups)} cups`;
    return `${scaledGrams} g (${cupLabel})`;
  }

  return `${scaledGrams} g`;
}

export interface ConverterIngredientDensity {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

export const EASY_3ING_CHOC_CONVERTER_INGREDIENTS: ConverterIngredientDensity[] = [
  {
    id: 'dark-chocolate',
    label: {en: 'Dark Chocolate (finely chopped)', hi: 'डार्क चॉकलेट (बारीक कटी हुई)'},
    gramsPerCup: 170,
    note: {
      en: '1 standard US cup (240 ml) finely chopped dark chocolate ≈ 170 g.',
      hi: '1 स्टैंडर्ड कप (240 ml) बारीक कटी डार्क चॉकलेट ≈ 170 ग्राम।',
    },
  },
  {
    id: 'self-raising-flour',
    label: {en: 'Self-Raising Flour (spooned & levelled)', hi: 'सेल्फ-रेज़िंग मैदा (चम्मच से भरकर)'},
    gramsPerCup: 125,
    note: {
      en: '1 cup sifted/spooned self-raising flour ≈ 125 g (½ cup = 63–65 g).',
      hi: '1 कप छना हुआ सेल्फ-रेज़िंग मैदा ≈ 125 ग्राम (½ कप = 63–65 ग्राम)।',
    },
  },
  {
    id: 'all-purpose-flour',
    label: {en: 'All-Purpose / Plain Flour (Maida)', hi: 'साधारण मैदा (All-Purpose Flour)'},
    gramsPerCup: 125,
    note: {
      en: '1 cup spooned & levelled all-purpose flour ≈ 125 g.',
      hi: '1 कप साधारण मैदा ≈ 125 ग्राम।',
    },
  },
  {
    id: 'cocoa-powder',
    label: {en: 'Unsweetened Cocoa Powder', hi: 'अनस्वीटन्ड कोको पाउडर'},
    gramsPerCup: 85,
    note: {
      en: '1 cup unsweetened cocoa powder ≈ 85 g (1 tbsp ≈ 5–8 g).',
      hi: '1 कप अनस्वीटन्ड कोको पाउडर ≈ 85 ग्राम (1 बड़ा चम्मच ≈ 5–8 ग्राम)।',
    },
  },
  {
    id: 'sugar',
    label: {en: 'Granulated White Sugar', hi: 'दानेदार सफेद चीनी'},
    gramsPerCup: 200,
    note: {
      en: '1 cup granulated white sugar ≈ 200 g.',
      hi: '1 कप दानेदार सफेद चीनी ≈ 200 ग्राम।',
    },
  },
  {
    id: 'milk',
    label: {en: 'Whole Milk / Liquid', hi: 'फुल-क्रीम दूध / लिक्विड'},
    gramsPerCup: 244,
    note: {
      en: '1 standard US cup liquid = 240 ml (whole milk ≈ 244 g).',
      hi: '1 स्टैंडर्ड कप दूध = 240 ml (लगभग 244 ग्राम)।',
    },
  },
];

/**
 * PART 11A — ESSENTIAL EQUIPMENT ONLY:
 * Strictly equipment names only (NO descriptions, NO notes, NO filler lines).
 */
export interface Easy3IngChocEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'pan' | 'bowl' | 'mixer' | 'sieve' | 'spatula' | 'scale' | 'rack';
}

export const EASY_3ING_CHOC_EQUIPMENT: Easy3IngChocEquipmentItem[] = [
  {
    id: 'cake-tin',
    name: {en: '6-inch Round Cake Tin', hi: '6 इंच का गोल केक टिन'},
    iconKey: 'pan',
  },
  {
    id: 'mixing-bowl',
    name: {en: 'Heat-Safe Mixing Bowl', hi: 'हीट-सेफ मिक्सिंग बाउल'},
    iconKey: 'bowl',
  },
  {
    id: 'hand-mixer',
    name: {en: 'Electric Hand Mixer or Whisk', hi: 'इलेक्ट्रिक हैंड मिक्सर या व्हिस्क'},
    iconKey: 'mixer',
  },
  {
    id: 'fine-sieve',
    name: {en: 'Fine-Mesh Sieve', hi: 'बारीक छलनी (सीव)'},
    iconKey: 'sieve',
  },
  {
    id: 'spatula',
    name: {en: 'Silicone Rubber Spatula', hi: 'सिलिकॉन रबर स्पैचुला'},
    iconKey: 'spatula',
  },
  {
    id: 'scale',
    name: {en: 'Kitchen Scale or Measuring Cups', hi: 'किचन स्केल या मेज़रिंग कप'},
    iconKey: 'scale',
  },
  {
    id: 'cooling-rack',
    name: {en: 'Wire Cooling Rack', hi: 'वायर कूलिंग रैक'},
    iconKey: 'rack',
  },
];

export interface Easy3IngChocStep {
  stepNumber: number;
  stageLabel: BilingualText;
  durationHint?: BilingualText;
  title: BilingualText;
  instruction: BilingualText;
  tip?: BilingualText;
  /** Unique 9:16 stage photograph assigned strictly once to its matching baking step. */
  image?: string;
  imageAlt?: BilingualText;
}

export const EASY_3ING_CHOC_STEPS: Easy3IngChocStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Preparation', hi: 'तैयारी'},
    durationHint: {en: '2 mins', hi: '2 मिनट'},
    title: {
      en: 'Preheat the Oven & Line the Cake Tin',
      hi: 'ओवन प्रीहीट करें और केक टिन तैयार करें',
    },
    instruction: {
      en: 'Preheat your oven to 170°C (340°F) with a rack positioned in the centre. Line the base and sides of a 6-inch (15 cm) round cake tin neatly with baking parchment so the baked cake lifts out effortlessly without sticking.',
      hi: 'ओवन को 170°C (340°F) पर प्रीहीट करें और रैक को बीच में रखें। 6 इंच (15 सेमी) के गोल केक टिन के तल और किनारों पर बेकिंग पार्चमेंट पेपर अच्छी तरह लगा लें ताकि बेक होने के बाद केक आसानी से बाहर निकल आए।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepPrep,
    imageAlt: {
      en: 'Empty 6-inch round silver cake tin neatly lined along its base and sides with crisp white baking parchment beside a parchment roll and kitchen scissors on veined cream marble.',
      hi: 'क्रीम मार्बल काउंटर पर पार्चमेंट रोल और कैंची के साथ बेकिंग पार्चमेंट पेपर से अच्छी तरह सजा हुआ 6 इंच का गोल सिल्वर केक टिन।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Melt & Aerate', hi: 'चॉकलेट पिघलाएं और अंडे फेंटें'},
    durationHint: {en: '5 mins', hi: '5 मिनट'},
    title: {
      en: 'Melt the Dark Chocolate & Whip the Eggs',
      hi: 'डार्क चॉकलेट पिघलाएं और अंडे हल्के-फुल्के होने तक फेंटें',
    },
    instruction: {
      en: 'Place 200 g finely chopped dark chocolate in a heat-safe bowl set over a saucepan of gently simmering water (make sure the bowl does not touch the water). Stir smoothly with a silicone spatula until completely melted and glossy, then remove from the heat and set aside for 3–4 minutes to cool until just lukewarm. Meanwhile, crack 4 room-temperature eggs into a separate clean mixing bowl and beat with an electric hand mixer (or brisk whisk) for 3–4 minutes until pale, foamy, and noticeably increased in volume.',
      hi: 'एक हीट-सेफ बाउल में 200 ग्राम बारीक कटी डार्क चॉकलेट रखें और उसे हल्के उबलते पानी के पैन (डबल बॉयलर) के ऊपर रखकर पिघलाएं (ध्यान रहे बाउल पानी को न छुए)। चॉकलेट पूरी तरह स्मूद और चमकदार हो जाए तो आंच से उतारकर 3–4 मिनट हल्का गुनगुना होने दें। इस बीच एक अलग साफ बाउल में 4 रूम टेम्परेचर अंडे तोड़ें और हैंड मिक्सर या व्हिस्क से 3–4 मिनट तक हल्के पीले, झागदार और फूले हुए होने तक फेंटें।',
    },
    tip: {
      en: 'Cooling the melted chocolate until lukewarm prevents it from scrambling the whipped eggs and keeps the batter silky.',
      hi: 'पिघली हुई चॉकलेट को हल्का ठंडा करने से अंडों में मिलाते समय गांठें नहीं पड़तीं और बैटर एकदम सिल्की बनता है।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepMelt,
    imageAlt: {
      en: 'Glossy melted dark chocolate in a glass bowl over a stainless saucepan with a silicone spatula alongside a white ceramic bowl of pale whipped eggs on light marble.',
      hi: 'स्टील पैन के ऊपर कांच के बाउल में चमकदार पिघली डार्क चॉकलेट और पास रखे सफेद बाउल में फेंटे हुए हल्के अंडे।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Combine Base', hi: 'चॉकलेट और अंडे मिलाएं'},
    durationHint: {en: '1 min', hi: '1 मिनट'},
    title: {
      en: 'Fold the Warm Melted Chocolate into the Whipped Eggs',
      hi: 'गुनगुनी पिघली चॉकलेट को फेंटे हुए अंडों में मिलाएं',
    },
    instruction: {
      en: 'Slowly pour the lukewarm melted dark chocolate down the side of the bowl of whipped eggs. Using a silicone spatula, gently fold from the bottom up in steady, unhurried strokes until the chocolate and eggs blend into a uniform, velvety brown mixture with no streaks.',
      hi: 'हल्की गुनगुनी पिघली डार्क चॉकलेट को धीरे-धीरे फेंटे हुए अंडों के बाउल में डालें। सिलिकॉन स्पैचुला की मदद से नीचे से ऊपर की ओर हल्के हाथों से आराम से फोल्ड करें जब तक दोनों पूरी तरह एकसार और मखमली न हो जाएं।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepFold,
    imageAlt: {
      en: 'Matte white ceramic mixing bowl showing glossy melted dark chocolate gently swirled and folded into pale whipped eggs with a wooden-handled silicone spatula on cream marble.',
      hi: 'सफेद सेरामिक बाउल में फेंटे हुए हल्के अंडों के साथ सिलिकॉन स्पैचुला से फोल्ड होती चमकदार पिघली डार्क चॉकलेट।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Smooth Batter', hi: 'स्मूद बैटर तैयार करें'},
    durationHint: {en: '2 mins', hi: '2 मिनट'},
    title: {
      en: 'Sift & Fold in Self-Raising Flour Until Silky Smooth',
      hi: 'सेल्फ-रेज़िंग मैदा छानकर स्मूद बैटर होने तक मिलाएं',
    },
    instruction: {
      en: 'Sift 65 g (½ cup) self-raising flour directly over the chocolate-egg mixture through a fine-mesh sieve. Gently fold the flour in with your spatula, scraping down the sides and all the way across the bottom of the bowl so no hidden dry flour pockets remain. Take your time until the batter looks glossy, ribbon-smooth, and completely even.',
      hi: '65 ग्राम (½ कप) सेल्फ-रेज़िंग मैदे को बारीक छलनी से सीधे चॉकलेट-अंडे के मिश्रण के ऊपर छान लें। स्पैचुला से हल्के हाथों से फोल्ड करते हुए बाउल के किनारों और तल को भी अच्छी तरह खुरच कर मिलाएं ताकि कोई सूखा मैदा बाकी न रहे। बैटर एकदम चमकदार और स्मूद दिखने लगे तो रुक जाएं।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepBatter,
    imageAlt: {
      en: 'White ceramic mixing bowl filled with glossy, silky smooth dark chocolate cake batter with a silicone spatula on the rim and a flour-dusted fine-mesh sieve nearby.',
      hi: 'सफेद सेरामिक बाउल में चमकदार और स्मूद डार्क चॉकलेट केक बैटर, साथ में स्पैचुला और हल्की मैदे से सजी बारीक छलनी।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Pan & Bake', hi: 'टिन में डालकर बेक करें'},
    durationHint: {en: '25 mins', hi: '25 मिनट'},
    title: {
      en: 'Pour into the Lined Tin, Tap Gently & Bake at 170°C (340°F)',
      hi: 'पार्चमेंट लगे टिन में डालें, हल्का टैप करें और 170°C (340°F) पर बेक करें',
    },
    instruction: {
      en: 'Pour the smooth chocolate batter into your prepared 6-inch lined cake tin and level the top gently with the spatula. Tap the tin lightly on the counter 2–3 times to release large trapped air bubbles. Bake on the centre rack at 170°C (340°F) for 25 minutes. Begin checking for doneness at minute 22—the cake is fully baked when the top looks set, springs back lightly when gently pressed, and a wooden toothpick or skewer inserted in the centre comes out clean or with 1–2 soft moist crumbs (no wet batter).',
      hi: 'स्मूद चॉकलेट बैटर को तैयार 6 इंच के टिन में डालें और ऊपर से बराबर कर लें। बड़े एयर बबल्स निकालने के लिए टिन को काउंटर पर हल्के से 2–3 बार टैप करें। अब 170°C (340°F) पर बीच वाले रैक में 25 मिनट तक बेक करें। 22वें मिनट से केक चेक करना शुरू करें—जब ऊपरी सतह सेट दिखे, हल्के दबाने पर वापस उठे और बीच में टूथपिक या सींक डालने पर वह साफ या 1–2 मुलायम क्रम्ब्स के साथ बाहर आए (गीला बैटर न लगा हो), तब केक पूरी तरह बेक हो चुका है।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepPan,
    imageAlt: {
      en: 'Round 6-inch parchment-lined silver cake tin filled with smooth, levelled glossy dark chocolate cake batter ready for the oven.',
      hi: 'पार्चमेंट पेपर लगे 6 इंच के गोल सिल्वर केक टिन में भरा हुआ स्मूद और बराबर डार्क चॉकलेट केक बैटर।',
    },
  },
  {
    stepNumber: 6,
    stageLabel: {en: 'Cool & Finish', hi: 'ठंडा करें और सजाएं'},
    durationHint: {en: '25 mins cooling', hi: '25 मिनट ठंडा करें'},
    title: {
      en: 'Cool Completely on a Wire Rack, Finish & Slice',
      hi: 'वायर रैक पर ठंडा करें, मनपसंद फिनिश दें और स्लाइस काटें',
    },
    instruction: {
      en: 'Let the cake rest in its tin for 10 minutes after removing from the oven, then lift out by the parchment edges onto a wire rack and cool for 15 more minutes (25 minutes total cooling) before slicing so every wedge holds its neat shape. Enjoy it plain for pure 3-ingredient simplicity, or add a light dusting of cocoa powder or a drizzle of melted dark chocolate right before serving.',
      hi: 'ओवन से निकालने के बाद केक को टिन में 10 मिनट आराम करने दें, फिर पार्चमेंट पेपर पकड़कर वायर कूलिंग रैक पर निकालें और 15 मिनट और (कुल 25 मिनट) पूरी तरह ठंडा होने दें। गर्म केक बिल्कुल न काटें ताकि हर स्लाइस साफ और सुंदर निकले। इसे सादा सर्व करें या सर्व करने से पहले हल्का कोको पाउडर छिड़कें या थोड़ी पिघली डार्क चॉकलेट ड्रिज़ल करें।',
    },
    image: EASY_3ING_CHOC_IMAGES.stepBaked,
    imageAlt: {
      en: 'Freshly baked 6-inch dark chocolate cake cooling on a black wire rack finished with a light dusting of cocoa powder and dark chocolate drizzle beside a small ceramic dish of melted chocolate.',
      hi: 'ब्लैक वायर रैक पर ठंडा होता ताज़ा बेक डार्क चॉकलेट केक, हल्की कोको डस्टिंग और चॉकलेट ड्रिज़ल के साथ।',
    },
  },
];

export const EASY_3ING_CHOC_FINISHING = {
  intro: {
    en: 'This 3-ingredient chocolate cake tastes deeply chocolatey and soft completely plain. If you want an extra chocolatey café-style look without extra effort, choose one of these optional finishes after the cake cools:',
    hi: 'यह 3-सामग्री वाला चॉकलेट केक बिना किसी सजावट के भी बेहद स्वादिष्ट और मुलायम लगता है। अगर आप थोड़ा एक्स्ट्रा चॉकलेटी लुक चाहते हैं, तो केक ठंडा होने के बाद इनमें से कोई भी वैकल्पिक आइडिया चुनें:',
  },
  ideas: [
    {
      title: {en: 'Light Cocoa Powder Dusting', hi: 'हल्की कोको पाउडर डस्टिंग'},
      detail: {
        en: 'Sift 1 tablespoon unsweetened cocoa powder evenly over the cooled cake for a velvety, bakery-style finish in 10 seconds.',
        hi: 'ठंडे केक के ऊपर बारीक छलनी से 1 बड़ा चम्मच अनस्वीटन्ड कोको पाउडर छिड़कें—10 सेकंड में बेकरी जैसा लुक मिल जाएगा।',
      },
    },
    {
      title: {en: 'Warm Melted Chocolate Drizzle', hi: 'पिघली डार्क चॉकलेट ड्रिज़ल'},
      detail: {
        en: 'Melt 40 g dark chocolate and drizzle thin ribbons across the cooled cake with a spoon for a richer chocolate bite.',
        hi: '40 ग्राम डार्क चॉकलेट पिघलाकर चम्मच से केक के ऊपर पतली धार में डालें और एक्स्ट्रा चॉकलेटी स्वाद पाएं।',
      },
    },
  ],
};

/**
 * Exact Owner-Provided 7 Important Tips (preserved verbatim in English,
 * naturally translated into Hindi).
 */
export const EASY_3ING_CHOC_TIPS_SECTION = {
  eyebrow: {
    en: 'Baking Success Checklist',
    hi: 'परफेक्ट बेकिंग टिप्स',
  },
  heading: {
    en: 'A Few Helpful Tips for Your Chocolate Cake',
    hi: 'आपके चॉकलेट केक के लिए कुछ ज़रूरी टिप्स',
  },
  items: [
    {
      en: "Don't rush the mixing. A smooth batter makes a big difference to the final cake.",
      hi: 'मिक्सिंग में जल्दबाज़ी न करें। एक स्मूद और एकसार बैटर केक के टेक्सचर में बड़ा फर्क लाता है।',
    },
    {
      en: "If you're using melted chocolate, let it cool slightly before mixing it with the other ingredients.",
      hi: 'पिघली हुई चॉकलेट को बाकी सामग्री में मिलाने से पहले हल्का ठंडा (गुनगुना) होने दें।',
    },
    {
      en: 'Scrape the sides and bottom of the bowl while mixing so no dry bits are left behind.',
      hi: 'मिलाते समय बाउल के किनारों और तल को स्पैचुला से अच्छी तरह खुरचें ताकि कहीं भी सूखा मैदा न बचा रहे।',
    },
    {
      en: 'Tap the cake tin gently on the counter to release large air bubbles.',
      hi: 'बड़े एयर बबल्स बाहर निकालने के लिए बेक करने से पहले केक टिन को काउंटर पर हल्के से टैप करें।',
    },
    {
      en: 'Keep an eye on the cake near the end of baking, as ovens can bake at different speeds.',
      hi: 'बेकिंग के आखिरी कुछ मिनटों में केक पर नज़र रखें, क्योंकि हर ओवन के बेक करने की गति थोड़ी अलग होती है।',
    },
    {
      en: "Don't cut the cake while it's still hot. Give it time to cool so the slices hold their shape.",
      hi: 'केक को गर्म रहते हुए न काटें। इसे पूरी तरह ठंडा होने का समय दें ताकि हर स्लाइस अपना आकार बनाए रखे।',
    },
    {
      en: 'For an extra chocolatey finish, add a little melted chocolate or a light dusting of cocoa powder before serving.',
      hi: 'ज़्यादा चॉकलेटी फिनिश के लिए सर्व करने से पहले थोड़ी पिघली चॉकलेट डालें या ऊपर हल्का कोको पाउडर छिड़कें।',
    },
  ] as BilingualText[],
};

/**
 * PART 11C — CONDITIONAL STORAGE (Strictly 3 concise practical points).
 */
export const EASY_3ING_CHOC_STORAGE = {
  heading: {
    en: 'How to Store 3-Ingredient Chocolate Cake',
    hi: '3-सामग्री चॉकलेट केक कैसे स्टोर करें',
  },
  points: [
    {
      title: {en: 'Room Temperature (Up to 2 Days)', hi: 'रूम टेम्परेचर (2 दिन तक)'},
      body: {
        en: 'Once completely cool, keep the cake in an airtight container at cool room temperature (below 22°C) for up to 2 days.',
        hi: 'पूरी तरह ठंडा होने के बाद केक को एयरटाइट डिब्बे में ठंडे रूम टेम्परेचर (22°C से कम) पर 2 दिन तक रख सकते हैं।',
      },
    },
    {
      title: {en: 'Refrigerator (Up to 5 Days)', hi: 'फ्रिज में (5 दिन तक)'},
      body: {
        en: 'In warm or humid weather, store tightly covered in the fridge for up to 5 days; let slices sit at room temperature for 15 minutes before serving so the chocolate crumb softens again.',
        hi: 'गर्म या उमस भरे मौसम में एयरटाइट डिब्बे में फ्रिज के अंदर 5 दिन तक रखें; सर्व करने से 15 मिनट पहले बाहर निकाल लें ताकि केक फिर से सॉफ्ट हो जाए।',
      },
    },
    {
      title: {en: 'Freezer (Up to 1 Month)', hi: 'फ्रीज़र में (1 महीने तक)'},
      body: {
        en: 'Wrap individual cooled slices tightly in parchment and a freezer-safe bag for up to 1 month, then thaw overnight in the refrigerator.',
        hi: 'ठंडे स्लाइस को अलग-अलग पार्चमेंट और फ्रीज़र-सेफ बैग में लपेटकर 1 महीने तक फ्रीज़ करें और खाने से पहले रातभर फ्रिज में थॉ करें।',
      },
    },
  ],
};

export interface Easy3IngChocNutritionTotals {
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
 * Honest USDA-derived nutrition totals for the whole 8-slice 3-ingredient base:
 * - 200 g 50–55% dark chocolate: 1092 kcal, 10.6 g protein, 122.4 g carbs, 62.6 g fat, 36.8 g sat fat, 14.0 g fibre, 96.0 g sugar, 48 mg sodium
 * - 4 large eggs (200 g): 286 kcal, 25.2 g protein, 1.4 g carbs, 19.0 g fat, 6.2 g sat fat, 0 g fibre, 0.8 g sugar, 284 mg sodium
 * - 65 g self-raising flour: 230 kcal, 6.8 g protein, 47.8 g carbs, 0.6 g fat, 0.3 g sat fat, 1.8 g fibre, 0.2 g sugar, 817 mg sodium
 */
const WHOLE_BASE_NUTRITION: Easy3IngChocNutritionTotals = {
  calories: 1608,
  proteinG: 42.6,
  carbsG: 171.6,
  fatG: 82.2,
  saturatedFatG: 43.3,
  fibreG: 15.8,
  sugarG: 97.0,
  sodiumMg: 1149,
};

/**
 * Optional finishing delta across the 8-slice cake (8 g cocoa powder + 40 g dark chocolate drizzle):
 */
const WHOLE_OPTIONAL_FINISH_DELTA: Easy3IngChocNutritionTotals = {
  calories: 237,
  proteinG: 3.8,
  carbsG: 29.0,
  fatG: 13.6,
  saturatedFatG: 8.1,
  fibreG: 5.5,
  sugarG: 19.3,
  sodiumMg: 10,
};

function roundOne(val: number): number {
  return Math.round(val * 10) / 10;
}

export function calculateEasy3IngChocNutrition(
  servings: number,
  includeOptionalFinishing: boolean,
): {
  perServing: Easy3IngChocNutritionTotals;
  totalForSelectedServings: Easy3IngChocNutritionTotals;
} {
  const baseDivisor = EASY_3ING_CHOC_META.baseServings;
  const totalWhole: Easy3IngChocNutritionTotals = includeOptionalFinishing
    ? {
        calories: WHOLE_BASE_NUTRITION.calories + WHOLE_OPTIONAL_FINISH_DELTA.calories,
        proteinG: WHOLE_BASE_NUTRITION.proteinG + WHOLE_OPTIONAL_FINISH_DELTA.proteinG,
        carbsG: WHOLE_BASE_NUTRITION.carbsG + WHOLE_OPTIONAL_FINISH_DELTA.carbsG,
        fatG: WHOLE_BASE_NUTRITION.fatG + WHOLE_OPTIONAL_FINISH_DELTA.fatG,
        saturatedFatG:
          WHOLE_BASE_NUTRITION.saturatedFatG + WHOLE_OPTIONAL_FINISH_DELTA.saturatedFatG,
        fibreG: WHOLE_BASE_NUTRITION.fibreG + WHOLE_OPTIONAL_FINISH_DELTA.fibreG,
        sugarG: WHOLE_BASE_NUTRITION.sugarG + WHOLE_OPTIONAL_FINISH_DELTA.sugarG,
        sodiumMg: WHOLE_BASE_NUTRITION.sodiumMg + WHOLE_OPTIONAL_FINISH_DELTA.sodiumMg,
      }
    : WHOLE_BASE_NUTRITION;

  const perServing: Easy3IngChocNutritionTotals = {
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
  const totalForSelectedServings: Easy3IngChocNutritionTotals = {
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
 * Complete bilingual FAQs: preserves all 5 original questions unchanged and adds
 * only the 5 missing questions from the required 7-question checklist (zero duplicates).
 */
export interface Easy3IngChocFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const EASY_3ING_CHOC_FAQS: Easy3IngChocFaq[] = [
  {
    id: 'faq-only-3-ingredients',
    question: {
      en: 'Can I make a chocolate cake with only 3 ingredients?',
      hi: 'क्या मैं केवल 3 सामग्री से चॉकलेट केक बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes! You can bake a soft, rich chocolate cake with just 3 everyday ingredients—dark or semi-sweet chocolate, large room-temperature eggs, and self-raising flour. Whipping the eggs builds light structure and lift while the melted dark chocolate brings deep cocoa flavour, sweetness, and natural cocoa butter moisture, so no oil, butter, or extra sugar is required.',
      hi: 'हाँ, बिल्कुल! आप सिर्फ 3 रोज़मर्रा की सामग्री—डार्क या सेमी-स्वीट चॉकलेट, रूम टेम्परेचर के बड़े अंडे और सेल्फ-रेज़िंग मैदा—से बेहद सॉफ्ट और रिच चॉकलेट केक बना सकते हैं। फेंटे हुए अंडे केक को हल्कापन और फुलावट देते हैं, जबकि पिघली डार्क चॉकलेट गहरा स्वाद, मिठास और प्राकृतिक कोको बटर की नमी देती है—इसलिए तेल, मक्खन या अलग से चीनी की ज़रूरत नहीं पड़ती।',
    },
  },
  {
    id: 'faq-three-ingredients-list',
    question: {
      en: 'What are the three ingredients in a 3 ingredient chocolate cake?',
      hi: '3-सामग्री चॉकलेट केक में वे तीन सामग्री कौन-सी होती हैं?',
    },
    answer: {
      en: 'This 6-inch (8-slice) cake base uses strictly three ingredients: 200 g (1¼ cups) finely chopped dark or semi-sweet chocolate (50–55% cocoa), 4 large room-temperature eggs (200 g), and 65 g (½ cup) sifted self-raising flour. Any cocoa powder dusting or melted chocolate drizzle is completely optional for finishing and not part of the 3-ingredient cake base.',
      hi: 'इस 6 इंच (8 स्लाइस) केक बेस में केवल तीन मुख्य सामग्री लगती हैं: 200 ग्राम (1¼ कप) बारीक कटी डार्क या सेमी-स्वीट चॉकलेट (50–55% कोको), 4 बड़े रूम टेम्परेचर अंडे (200 ग्राम), और 65 ग्राम (½ कप) छना हुआ सेल्फ-रेज़िंग मैदा। ऊपर से कोको पाउडर छिड़कना या पिघली चॉकलेट ड्रिज़ल करना पूरी तरह वैकल्पिक है और मुख्य 3 सामग्री का हिस्सा नहीं है।',
    },
  },
  {
    id: 'faq-without-oven',
    question: {
      en: 'Can I make chocolate cake without an oven?',
      hi: 'क्या मैं बिना ओवन के यह चॉकलेट केक बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. You can bake this exact batter on a stovetop in a heavy-bottomed deep kadhai, Dutch oven, or pressure cooker (without the gasket and whistle). Place a metal trivet or wire stand inside, preheat covered on medium-low heat for 10 minutes, then place the lined 6-inch cake tin on the stand and bake covered on low heat for 28–35 minutes until a skewer inserted in the centre comes out clean.',
      hi: 'हाँ, बिल्कुल। आप इसी बैटर को भारी तले की गहरी कढ़ाई या प्रेशर कुकर (रबर गैस्केट और सीटी निकालकर) में गैस पर बेक कर सकते हैं। अंदर एक वायर स्टैंड रखें, ढककर धीमी-मध्यम आंच पर 10 मिनट प्रीहीट करें, फिर तैयार 6 इंच का केक टिन स्टैंड पर रखकर धीमी आंच पर ढककर 28–35 मिनट तक पकाएं जब तक बीच में डाली गई टूथपिक साफ न निकले।',
    },
  },
  {
    id: 'faq-without-oil',
    question: {
      en: 'Can I make chocolate cake without oil?',
      hi: 'क्या मैं बिना तेल के चॉकलेट केक बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes—this recipe is already 100% oil-free and butter-free. The natural cocoa butter inside the melted dark chocolate together with the whipped egg yolks keeps the crumb rich, soft, and moist without needing any vegetable oil or butter.',
      hi: 'हाँ—यह रेसिपी पहले से ही पूरी तरह बिना तेल और बिना मक्खन की है। पिघली हुई डार्क चॉकलेट का प्राकृतिक कोको बटर और फेंटे हुए अंडे केक को बिना एक भी बूंद तेल के मुलायम, नमीदार और रिच बनाते हैं।',
    },
  },
  {
    id: 'faq-without-eggs',
    question: {
      en: 'Can I make this chocolate cake without eggs?',
      hi: 'क्या मैं यह चॉकलेट केक बिना अंडों के बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'In this specific 3-ingredient formula, the 4 whipped eggs provide both the liquid and the lift, so simply removing the eggs will not work with only dark chocolate and flour. If you want a completely eggless 3-ingredient chocolate cake, use a dedicated eggless formula such as our 3-Ingredient Oreo Cake (Oreo cookies, dark chocolate, and milk) or our Easy Homemade Eggless Chocolate Cake linked in the Related Recipes below.',
      hi: 'इस खास 3-सामग्री रेसिपी में फेंटे हुए 4 अंडे ही केक को नमी और फुलावट देते हैं, इसलिए सिर्फ अंडे हटाकर चॉकलेट और मैदे से यह केक नहीं बनेगा। अगर आप पूरी तरह एगलेस चॉकलेट केक बनाना चाहते हैं, तो नीचे संबंधित रेसिपीज़ में दिए हमारे 3-सामग्री ओरियो केक या आसान एगलेस चॉकलेट केक की टेस्टेड रेसिपी आज़माएं।',
    },
  },
  {
    id: 'faq-how-long',
    question: {
      en: 'How long does it take to make a 3-ingredient chocolate cake?',
      hi: '3-सामग्री वाला चॉकलेट केक बनाने में कुल कितना समय लगता है?',
    },
    answer: {
      en: 'Preparation takes 10 minutes (preheating the oven to 170°C / 340°F, melting the chocolate, whipping the eggs, and folding in the sifted self-raising flour), oven baking takes 25 minutes, and cooling takes 25 minutes before slicing—60 minutes (1 hour) total from start to serving.',
      hi: 'तैयारी में 10 मिनट लगते हैं (ओवन को 170°C / 340°F पर प्रीहीट करना, चॉकलेट पिघलाना, अंडे फेंटना और मैदा मिलाना), ओवन में बेक होने में 25 मिनट लगते हैं और साफ स्लाइस काटने से पहले ठंडा करने में 25 मिनट लगते हैं—यानी शुरू से सर्व करने तक कुल 60 मिनट (1 घंटा) लगते हैं।',
    },
  },
  {
    id: 'faq-fully-baked',
    question: {
      en: 'How do I know when my chocolate cake is fully baked?',
      hi: 'मुझे कैसे पता चलेगा कि मेरा चॉकलेट केक पूरी तरह बेक हो चुका है?',
    },
    answer: {
      en: 'Begin checking at 22 minutes during the 25-minute bake at 170°C (340°F). Your chocolate cake is fully baked when the top looks set and matte rather than glossy, springs back lightly when gently pressed in the centre, and a wooden toothpick or skewer inserted into the middle comes out clean or with 1–2 soft moist crumbs (no wet batter). Avoid overbaking so the crumb stays tender and rich.',
      hi: '170°C (340°F) पर 25 मिनट की बेकिंग के दौरान 22वें मिनट से केक चेक करना शुरू करें। जब ऊपरी सतह गीली चमक के बजाय सेट दिखे, बीच में हल्के दबाने पर वापस उठे और बीच में टूथपिक या सींक डालने पर वह साफ या 1–2 मुलायम क्रम्ब्स के साथ बाहर आए (गीला बैटर न लगा हो), तो समझ लें कि केक पूरी तरह बेक हो चुका है। ज़रूरत से ज़्यादा बेक न करें ताकि केक सॉफ्ट बना रहे।',
    },
  },
  {
    id: 'faq-oreo-substitution',
    question: {
      en: 'Can I use Oreos instead of regular chocolate biscuits?',
      hi: 'क्या मैं साधारण चॉकलेट बिस्किट की जगह ओरियो (Oreos) इस्तेमाल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'This specific cake recipe is made with melted dark chocolate, eggs, and self-raising flour rather than biscuits, so crushed Oreos should not be swapped directly into this batter. However, if you are making a biscuit-based 3-ingredient cake, yes—you can use Oreos instead of plain chocolate biscuits. Because Oreo cookies include a sweet cream filling, the finished cake will taste sweeter and have a slightly denser, fudgier texture than one made with plain chocolate biscuits. For a dedicated cookie version, try our 3-Ingredient Oreo Cake in the Related Recipes below.',
      hi: 'यह खास केक रेसिपी बिस्किट के बजाय पिघली डार्क चॉकलेट, अंडों और सेल्फ-रेज़िंग मैदे से बनती है, इसलिए इस बैटर में सीधे पिसे हुए ओरियो नहीं बदलने चाहिए। हाँ, अगर आप बिस्किट-आधारित 3-सामग्री केक बना रहे हैं, तो साधारण चॉकलेट बिस्किट की जगह ओरियो का उपयोग किया जा सकता है। ओरियो की मीठी क्रीम फिलिंग के कारण केक थोड़ा ज़्यादा मीठा और टेक्सचर में हल्का अधिक फजी व घना बनता है। इसके लिए आप नीचे संबंधित रेसिपीज़ में हमारी खास 3-सामग्री ओरियो केक रेसिपी देख सकते हैं।',
    },
  },
  {
    id: 'faq-how-to-store',
    question: {
      en: 'How should I store a 3 ingredient chocolate cake?',
      hi: '3-सामग्री चॉकलेट केक को कैसे स्टोर करना चाहिए?',
    },
    answer: {
      en: 'Once the cake has cooled completely, keep it in an airtight container at cool room temperature (below 22°C) for up to 2 days. In warm or humid weather, store it tightly covered in the refrigerator for up to 5 days and let slices sit at room temperature for about 15 minutes before serving so the crumb softens back up. You can also wrap individual cooled slices tightly and freeze them for up to 1 month, thawing overnight in the refrigerator.',
      hi: 'केक के पूरी तरह ठंडा होने के बाद इसे एयरटाइट डिब्बे में ठंडे रूम टेम्परेचर (22°C से कम) पर 2 दिन तक रख सकते हैं। गर्म या उमस वाले मौसम में इसे अच्छी तरह ढककर फ्रिज में 5 दिन तक स्टोर करें और सर्व करने से करीब 15 मिनट पहले बाहर निकाल लें ताकि स्लाइस फिर से मुलायम हो जाएं। आप ठंडे स्लाइस को अलग-अलग लपेटकर 1 महीने तक फ्रीज़र में भी रख सकते हैं और खाने से पहले रातभर फ्रिज में थॉ कर लें।',
    },
  },
  {
    id: 'faq-ganache-decoration',
    question: {
      en: 'Can I decorate a 3 ingredient chocolate cake with chocolate ganache?',
      hi: 'क्या मैं 3-सामग्री चॉकलेट केक को चॉकलेट गनाश से सजा सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes! Topping this cake with a smooth chocolate ganache is a delicious optional way to dress it up for birthdays or gatherings while keeping the original 3-ingredient cake base (dark chocolate, eggs, and self-raising flour) completely unchanged. Just let the baked cake cool fully on a wire rack first so the ganache sets neatly instead of melting into the warm crumb—or keep it effortless with a light cocoa powder dusting or melted dark chocolate drizzle.',
      hi: 'हाँ, बिल्कुल! आप मूल 3-सामग्री केक बेस (डार्क चॉकलेट, अंडे और सेल्फ-रेज़िंग मैदा) को बिल्कुल बदले बिना, जन्मदिन या खास मौकों के लिए तैयार केक को स्मूद चॉकलेट गनाश से सजा सकते हैं। बस ध्यान रखें कि गनाश लगाने से पहले केक वायर रैक पर पूरी तरह ठंडा हो चुका हो ताकि गनाश पिघलने के बजाय सुंदर तरीके से सेट हो—या आप हल्की कोको पाउडर डस्टिंग या पिघली डार्क चॉकलेट ड्रिज़ल भी चुन सकते हैं।',
    },
  },
];

export interface Easy3IngChocRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

export const EASY_3ING_CHOC_RELATED: Easy3IngChocRelatedItem[] = [
  {
    title: {
      en: EGGLESS_CAKE_META.title,
      hi: 'आसान होममेड एगलेस चॉकलेट केक',
    },
    path: EGGLESS_CAKE_PATH,
    image: EGGLESS_CAKE_IMAGES.hero,
    categoryLabel: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeLabel: {
      en: `${EGGLESS_CAKE_META.totalMinutes} mins`,
      hi: `${EGGLESS_CAKE_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {
      en: EGGLESS_CAKE_META.shortSummary,
      hi: 'बिना अंडे का बेहद सॉफ्ट और मोइस्ट होममेड चॉकलेट केक, रोज़मर्रा की रसोई सामग्री के साथ।',
    },
  },
  {
    title: {
      en: THREE_ING_OREO_META.title,
      hi: '3-सामग्री ओरियो केक (नो-बेक)',
    },
    path: THREE_ING_OREO_PATH,
    image: THREE_ING_OREO_IMAGES.hero,
    categoryLabel: {en: 'Oreo & Cookies Cakes', hi: 'ओरियो और कुकीज़ केक'},
    timeLabel: {en: '15 mins prep + chill', hi: '15 मिनट तैयारी + चिल'},
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {
      en: THREE_ING_OREO_META.shortSummary,
      hi: 'सिर्फ 3 चीज़ों से बिना ओवन और बिना अंडे के तैयार होने वाला रिच, फजी ओरियो केक।',
    },
  },
  {
    title: {
      en: GANACHE_CAKE_META.title,
      hi: 'आसान चॉकलेट गनाश केक',
    },
    path: GANACHE_CAKE_PATH,
    image: GANACHE_CAKE_IMAGES.hero,
    categoryLabel: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeLabel: {
      en: `${GANACHE_CAKE_META.totalMinutes} mins`,
      hi: `${GANACHE_CAKE_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy–Medium', hi: 'आसान–मध्यम'},
    summary: {
      en: GANACHE_CAKE_META.shortSummary,
      hi: 'चमकदार सिल्की चॉकलेट गनाश की परत वाला मुलायम डार्क चॉकलेट केक।',
    },
  },
  {
    title: {
      en: LAVA_CAKE_META.title,
      hi: 'होममेड चॉकलेट लावा केक',
    },
    path: LAVA_CAKE_PATH,
    image: LAVA_CAKE_IMAGES.hero,
    categoryLabel: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeLabel: {
      en: `${LAVA_CAKE_META.totalMinutes} mins`,
      hi: `${LAVA_CAKE_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {
      en: LAVA_CAKE_META.shortSummary,
      hi: 'बाहर से सॉफ्ट और अंदर से पिघली गर्म चॉकलेट से भरा झटपट लावा केक।',
    },
  },
  {
    title: {
      en: FUDGE_CAKE_META.title,
      hi: 'बेस्ट चॉकलेट फज केक',
    },
    path: FUDGE_CAKE_PATH,
    image: FUDGE_CAKE_IMAGES.hero,
    categoryLabel: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeLabel: {
      en: `${FUDGE_CAKE_META.totalMinutes} mins`,
      hi: `${FUDGE_CAKE_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Medium', hi: 'मध्यम'},
    summary: {
      en: FUDGE_CAKE_META.shortSummary,
      hi: 'बेकरी जैसा गहरा, रिच और मखमली चॉकलेट फज केक खास मौकों के लिए।',
    },
  },
  {
    title: {
      en: TRIPLE_CAKE_META.title,
      hi: 'ट्रिपल चॉकलेट केक रेसिपी',
    },
    path: TRIPLE_CAKE_PATH,
    image: TRIPLE_CAKE_IMAGES.hero,
    categoryLabel: {en: 'Chocolate Cakes', hi: 'चॉकलेट केक'},
    timeLabel: {
      en: `${TRIPLE_CAKE_META.totalMinutes} mins`,
      hi: `${TRIPLE_CAKE_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Medium', hi: 'मध्यम'},
    summary: {
      en: TRIPLE_CAKE_META.shortSummary,
      hi: 'चॉकलेट लवर्स के लिए तीन गुना चॉकलेट फ्लेवर वाला शानदार होममेड केक।',
    },
  },
];
