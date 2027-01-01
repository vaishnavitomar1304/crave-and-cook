import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {
  CLOUD_SOFT_IDLI_IMAGES,
  CLOUD_SOFT_IDLI_META,
  CLOUD_SOFT_IDLI_PATH,
} from './cloudSoftIdliArticle';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import {
  PUNJABI_RAJMA_IMAGES,
  PUNJABI_RAJMA_META,
  PUNJABI_RAJMA_PATH,
} from './punjabiRajmaMasalaArticle';
import type {Recipe} from './recipes';

export type VegetableLasagnaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const VEGETABLE_LASAGNA_SLUG = 'easy-vegetable-lasagna-recipe';
export const VEGETABLE_LASAGNA_PATH =
  '/recipes/category/lunch/vegetarian-lunch-recipes/easy-vegetable-lasagna-recipe';

export const VEGETABLE_LASAGNA_IMAGES = {
  hero: '/src/assets/images/veg_lasagna_hero_1798811013800.jpg',
  stepVeggies: '/src/assets/images/veg_lasagna_step_veggies_1798811014479.jpg',
  stepSauces: '/src/assets/images/veg_lasagna_step_sauces_1798811015351.jpg',
  stepLayering: '/src/assets/images/veg_lasagna_step_layering_1798811016391.jpg',
  stepAssembled: '/src/assets/images/veg_lasagna_step_assembled_1798811016817.jpg',
  stepBaked: '/src/assets/images/veg_lasagna_step_baked_1798811017844.jpg',
} as const;

export const VEGETABLE_LASAGNA_META = {
  slug: VEGETABLE_LASAGNA_SLUG,
  path: VEGETABLE_LASAGNA_PATH,
  title: 'Easy Vegetable Lasagna Recipe with Layers of Cheese and Vegetables',
  titleHi: 'चीज़ और सब्ज़ियों की परतों वाली आसान वेजिटेबल लज़ान्या रेसिपी',
  seoTitle: 'Easy Vegetable Lasagna Recipe with Layers of Cheese and Vegetables | CRAVE & COOK',
  metaDescription:
    'Make an easy homemade Vegetable Lasagna Recipe layered with sautéed vegetables, rich tomato sauce, creamy white sauce, and freshly grated melted cheese—baked at 190°C (375°F) without ricotta.',
  shortSummary:
    'This comforting homemade Vegetable Lasagna Recipe layers dry-sautéed bell peppers, zucchini, mushrooms, carrots, and spinach with herbed tomato sauce, velvety white sauce (no ricotta needed), firm par-boiled lasagna sheets, and freshly grated mozzarella and cheddar baked golden at 190°C (375°F).',
  shortSummaryHi:
    'यह होममेड वेजिटेबल लज़ान्या रेसिपी सूखी भुनी हुई शिमला मिर्च, ज़ुकिनी, मशरूम, गाजर और पालक को रिच टमाटर सॉस, क्रीमी व्हाइट सॉस (बिना रिकोटा चीज़), हल्की उबली लज़ान्या शीट्स और ताज़े कद्दूकस किए मोज़रेला व चेडर चीज़ की परतों के साथ 190°C (375°F) पर सुनहरा बेक करके बनाई जाती है।',
  primaryKeyword: 'Vegetable Lasagna Recipe',
  secondaryKeywords: [
    'Easy Vegetable Lasagna',
    'Homemade Vegetable Lasagna',
    'Vegetarian Lasagna Recipe',
    'Vegetable Lasagna with Cheese',
    'Cheesy Vegetable Lasagna',
    'Vegetable Lasagna with White Sauce',
    'Vegetable Lasagna with Tomato Sauce',
    'How to Make Vegetable Lasagna',
    'Vegetable Lasagna from Scratch',
    'Best Vegetables for Lasagna',
    'Vegetable Lasagna Layers',
    'Baked Vegetable Lasagna',
    'Easy Homemade Lasagna',
    'Vegetable Lasagna Without Ricotta',
    'Make Ahead Vegetable Lasagna',
    'How to Store Vegetable Lasagna',
    'How to Reheat Vegetable Lasagna',
  ],
  categoryName: 'Lunch Recipes',
  categoryNameHi: 'लंच रेसिपीज़',
  categorySlug: 'lunch',
  subcategoryName: 'Vegetarian Lunch Recipes',
  subcategoryNameHi: 'वेजिटेरियन लंच रेसिपीज़',
  subcategorySlug: 'vegetarian-lunch-recipes',
  cuisine: 'Italian · Vegetarian',
  cuisineHi: 'इटैलियन · शाकाहारी',
  difficulty: 'Easy',
  difficultyHi: 'आसान',
  dietLabel: 'Vegetarian · Eggless · Without Ricotta',
  dietLabelHi: 'शाकाहारी · एगलेस · बिना रिकोटा चीज़',
  cookingMethod: 'Stovetop + Oven Baked (190°C / 375°F)',
  cookingMethodHi: 'गैस स्टोव + ओवन बेक (190°C / 375°F)',
  /**
   * Consistent master timing & temperature values across card, steps, tips, FAQs, EN/HI & JSON-LD:
   * - Oven Temperature: 190°C / 375°F (conventional) · 175°C / 350°F (fan-assisted)
   * - Active Prep Time: 25 mins (chopping vegetables, grating block cheese, layering)
   * - Stovetop Cooking Time: 25 mins (sautéing veggies dry + simmering tomato sauce, whisking white sauce & par-boiling sheets)
   * - Baking Time: 35 mins total (25 mins tightly covered with aluminium foil + 10 mins uncovered to brown golden)
   * - Combined Cook + Bake Time (schema cookTime): 60 mins (25m stovetop + 35m oven)
   * - Resting Time: 15–20 mins before slicing cleanly (15m minimum counted in total elapsed time)
   * - Total Time (zero double-counting): 1 hr 40 mins (100 mins = 25m prep + 60m cook/bake + 15m rest; PT1H40M)
   */
  ovenTempC: 190,
  ovenTempF: 375,
  fanTempC: 175,
  fanTempF: 350,
  prepMinutes: 25,
  stovetopMinutes: 25,
  bakeCoveredMinutes: 25,
  bakeUncoveredMinutes: 10,
  bakeMinutes: 35,
  cookMinutes: 60,
  restMinutesMin: 15,
  restMinutesMax: 20,
  totalMinutes: 100,
  totalIso: 'PT1H40M',
  baseServings: 6,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorRoleHi: 'संस्थापक एवं संपादक, CRAVE & COOK',
  publishedDate: '2027-01-01',
  lastUpdated: '2027-01-01',
  tags: [
    'Vegetable Lasagna',
    'Vegetarian Lunch',
    'Cheesy Oven Bake',
    'White & Tomato Sauce',
    'No Ricotta',
    'Bilingual',
  ],
  heroAlt:
    'Wide 16:9 landscape view of a freshly baked homemade vegetable lasagna in a white rectangular ceramic dish with a bubbling golden-brown melted cheese top and fresh basil leaves, with one structured slice plated beside it showing distinct layers of sautéed vegetables, tomato sauce, creamy white sauce, and pasta sheets.',
  heroAltHi:
    'सफेद सेरामिक बेकिंग डिश में सुनहरे पिघले चीज़ और ताज़ा बेसिल पत्तों के साथ बेक किया हुआ होममेड वेजिटेबल लज़ान्या, साथ में प्लेट पर रखा एक साफ-सुथरा स्लाइस जिसमें सब्ज़ियों, टमाटर सॉस और व्हाइट सॉस की स्पष्ट परतें दिखाई दे रही हैं।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * with a natural, faithful Hindi translation.
 */
export const VEGETABLE_LASAGNA_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'I used to think making a great lasagna was only for fancy restaurants, until I tried it in my own kitchen—now, it’s easily my ultimate comfort dish. Layered with fresh veggies, rich tomato sauce, creamy white sauce, and plenty of melted cheese, it smells incredible straight out of the oven. I’ve kept this recipe simple with everyday ingredients, making it a cozy, crowd-pleasing meal for any weekend dinner or get-together.',
    hi: 'पहले मुझे लगता था कि बढ़िया लज़ान्या सिर्फ फैंसी रेस्टोरेंट में ही बन सकता है, जब तक मैंने इसे अपनी किचन में बनाकर नहीं देखा—अब यह आसानी से मेरी सबसे पसंदीदा कम्फर्ट डिश बन चुकी है। ताज़ी सब्ज़ियों, रिच टमाटर सॉस, क्रीमी व्हाइट सॉस और भरपूर पिघले हुए चीज़ की परतों से सजी यह डिश ओवन से निकलते ही शानदार खुशबू से भर देती है। मैंने इस रेसिपी को रोज़मर्रा की सरल सामग्री से आसान रखा है, जिससे यह किसी भी वीकेंड डिनर या गेट-टुगेदर के लिए एक सुकून भरा और सबको पसंद आने वाला भोजन बन जाती है।',
  },
} as const;

export interface VegetableLasagnaQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const VEGETABLE_LASAGNA_QUICK_JUMP: VegetableLasagnaQuickJumpItem[] = [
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
    label: {en: 'Instructions', hi: 'विधि'},
    href: '#instructions',
    iconKey: 'recipe',
  },
  {
    label: {en: 'Nutrition Calculator', hi: 'न्यूट्रिशन कैलकुलेटर'},
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

export type VegetableLasagnaIngredientGroupId =
  | 'vegetables'
  | 'tomato-sauce'
  | 'white-sauce'
  | 'sheets-cheese';

export interface VegetableLasagnaIngredient {
  id: string;
  groupId: VegetableLasagnaIngredientGroupId;
  name: BilingualText;
  note?: BilingualText;
  baseGrams: number;
  baseCupLabel: BilingualText;
  isLiquidMl?: boolean;
  displayUnitType: 'grams' | 'ml' | 'tsp' | 'tbsp' | 'sheets';
  baseTsp?: number;
  baseTbsp?: number;
  baseSheets?: number;
  schemaLine: string;
  /** Nutrition per 100g (or 100ml for liquids) based on standard reference estimates */
  nutritionPer100g: {
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    saturatedFatG: number;
    fibreG: number;
    sugarG: number;
    sodiumMg: number;
  };
}

export const VEGETABLE_LASAGNA_INGREDIENT_GROUPS: {
  id: VegetableLasagnaIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'vegetables',
    label: {
      en: 'Vegetable Filling (Sautéed Dry)',
      hi: 'सब्ज़ियों की फिलिंग (सूखी भुनी हुई)',
    },
  },
  {
    id: 'tomato-sauce',
    label: {
      en: 'Rich Homemade Tomato Sauce',
      hi: 'रिच होममेड टमाटर सॉस',
    },
  },
  {
    id: 'white-sauce',
    label: {
      en: 'Creamy White Sauce (Béchamel — No Ricotta)',
      hi: 'क्रीमी व्हाइट सॉस (बेशामेल — बिना रिकोटा)',
    },
  },
  {
    id: 'sheets-cheese',
    label: {
      en: 'Lasagna Sheets & Freshly Grated Cheese',
      hi: 'लज़ान्या शीट्स और ताज़ा कद्दूकस चीज़',
    },
  },
];

export const VEGETABLE_LASAGNA_INGREDIENTS: VegetableLasagnaIngredient[] = [
  // GROUP 1: VEGETABLE FILLING
  {
    id: 'veggie-olive-oil',
    groupId: 'vegetables',
    name: {en: 'Olive oil (for sautéing vegetables)', hi: 'ऑलिव ऑयल (सब्ज़ियां भूनने के लिए)'},
    note: {en: 'Neutral cooking oil works too.', hi: 'सामान्य रिफाइंड या कुकिंग ऑयल भी ले सकते हैं।'},
    baseGrams: 14,
    baseCupLabel: {en: '1 tbsp', hi: '1 बड़ा चम्मच'},
    isLiquidMl: true,
    displayUnitType: 'tbsp',
    baseTbsp: 1,
    schemaLine: '1 tbsp (15 ml) olive oil for sautéing vegetables',
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 13.8,
      fibreG: 0,
      sugarG: 0,
      sodiumMg: 2,
    },
  },
  {
    id: 'zucchini',
    groupId: 'vegetables',
    name: {en: 'Zucchini (courgette), finely diced', hi: 'ज़ुकिनी, बारीक चौकोर कटी हुई'},
    note: {en: 'Dice into small 1 cm pieces so moisture cooks off quickly.', hi: 'लगभग 1 सेमी के छोटे टुकड़ों में काटें ताकि नमी जल्दी सूख जाए।'},
    baseGrams: 180,
    baseCupLabel: {en: '1¼ cups diced', hi: '1¼ कप कटी हुई'},
    displayUnitType: 'grams',
    schemaLine: '180 g (1¼ cups) zucchini, finely diced',
    nutritionPer100g: {
      calories: 17,
      proteinG: 1.2,
      carbsG: 3.1,
      fatG: 0.3,
      saturatedFatG: 0.1,
      fibreG: 1.0,
      sugarG: 2.5,
      sodiumMg: 8,
    },
  },
  {
    id: 'bell-peppers',
    groupId: 'vegetables',
    name: {en: 'Red and yellow bell peppers, diced', hi: 'लाल और पीली शिमला मिर्च, बारीक कटी हुई'},
    note: {en: 'Adds natural sweetness and bright colour between cheese layers.', hi: 'चीज़ की परतों के बीच हल्की मिठास और सुंदर रंग देती है।'},
    baseGrams: 150,
    baseCupLabel: {en: '1 cup diced', hi: '1 कप कटी हुई'},
    displayUnitType: 'grams',
    schemaLine: '150 g (1 cup) red and yellow bell peppers, diced',
    nutritionPer100g: {
      calories: 31,
      proteinG: 1.0,
      carbsG: 6.0,
      fatG: 0.3,
      saturatedFatG: 0.1,
      fibreG: 2.1,
      sugarG: 4.2,
      sodiumMg: 4,
    },
  },
  {
    id: 'mushrooms',
    groupId: 'vegetables',
    name: {en: 'Button mushrooms, wiped clean and sliced', hi: 'बटन मशरूम, साफ करके पतले कटे हुए'},
    note: {en: 'Cook until all mushroom liquid evaporates for savoury depth.', hi: 'मशरूम का पूरा पानी सूखने तक भूनें ताकि स्वाद गहरा आए।'},
    baseGrams: 150,
    baseCupLabel: {en: '2 cups sliced', hi: '2 कप कटे हुए'},
    displayUnitType: 'grams',
    schemaLine: '150 g (2 cups) button mushrooms, sliced',
    nutritionPer100g: {
      calories: 22,
      proteinG: 3.1,
      carbsG: 3.3,
      fatG: 0.3,
      saturatedFatG: 0.1,
      fibreG: 1.0,
      sugarG: 2.0,
      sodiumMg: 5,
    },
  },
  {
    id: 'carrots',
    groupId: 'vegetables',
    name: {en: 'Carrots, peeled and finely diced', hi: 'गाजर, छीलकर बारीक कटी हुई'},
    note: {en: 'Cut small so carrots turn tender during the pan sauté.', hi: 'छोटा काटें ताकि पैन में भूनते समय ही नरम हो जाएं।'},
    baseGrams: 100,
    baseCupLabel: {en: '¾ cup finely diced', hi: '¾ कप बारीक कटी हुई'},
    displayUnitType: 'grams',
    schemaLine: '100 g (¾ cup) carrots, finely diced',
    nutritionPer100g: {
      calories: 41,
      proteinG: 0.9,
      carbsG: 9.6,
      fatG: 0.2,
      saturatedFatG: 0,
      fibreG: 2.8,
      sugarG: 4.7,
      sodiumMg: 69,
    },
  },
  {
    id: 'spinach',
    groupId: 'vegetables',
    name: {en: 'Fresh baby spinach, roughly chopped', hi: 'ताज़ा बेबी पालक, मोटा कटा हुआ'},
    note: {en: 'Stir in at the end of sautéing until completely wilted and dry.', hi: 'आखिर में डालकर पानी सूखने और मुलायम होने तक भूनें।'},
    baseGrams: 80,
    baseCupLabel: {en: '2½ cups packed', hi: '2½ कप दबाकर भरा हुआ'},
    displayUnitType: 'grams',
    schemaLine: '80 g (2½ cups packed) fresh baby spinach, roughly chopped',
    nutritionPer100g: {
      calories: 23,
      proteinG: 2.9,
      carbsG: 3.6,
      fatG: 0.4,
      saturatedFatG: 0.1,
      fibreG: 2.2,
      sugarG: 0.4,
      sodiumMg: 79,
    },
  },
  {
    id: 'veggie-garlic-herbs',
    groupId: 'vegetables',
    name: {
      en: 'Garlic (2 cloves minced), dried oregano (1 tsp), salt (½ tsp) & black pepper (½ tsp)',
      hi: 'लहसुन (2 कलियां बारीक कटी), सूखा ऑरेगैनो (1 छोटा चम्मच), नमक (½ छोटा चम्मच) और काली मिर्च (½ छोटा चम्मच)',
    },
    note: {en: 'Seasons the vegetable layer directly so every bite tastes balanced.', hi: 'सब्ज़ियों की परत को अंदर से स्वादिष्ट बनाता है।'},
    baseGrams: 14,
    baseCupLabel: {en: '2 cloves + 2 tsp seasoning', hi: '2 कलियां + 2 छोटे चम्मच मसाले'},
    displayUnitType: 'tsp',
    baseTsp: 2,
    schemaLine: '2 cloves garlic (minced), 1 tsp dried oregano, ½ tsp fine salt, and ½ tsp black pepper',
    nutritionPer100g: {
      calories: 110,
      proteinG: 4.5,
      carbsG: 24,
      fatG: 0.7,
      saturatedFatG: 0.1,
      fibreG: 4.2,
      sugarG: 0.8,
      sodiumMg: 8300,
    },
  },

  // GROUP 2: RICH TOMATO SAUCE
  {
    id: 'tomato-olive-oil',
    groupId: 'tomato-sauce',
    name: {en: 'Olive oil (for tomato sauce)', hi: 'ऑलिव ऑयल (टमाटर सॉस के लिए)'},
    baseGrams: 14,
    baseCupLabel: {en: '1 tbsp', hi: '1 बड़ा चम्मच'},
    isLiquidMl: true,
    displayUnitType: 'tbsp',
    baseTbsp: 1,
    schemaLine: '1 tbsp (15 ml) olive oil for tomato sauce',
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 13.8,
      fibreG: 0,
      sugarG: 0,
      sodiumMg: 2,
    },
  },
  {
    id: 'onion',
    groupId: 'tomato-sauce',
    name: {en: 'Yellow onion, finely chopped', hi: 'प्याज़, बारीक कटा हुआ'},
    note: {en: 'Softened gently in olive oil to build a sweet, savoury sauce base.', hi: 'धीमी आंच पर नरम होने तक भूनने से सॉस में प्राकृतिक मिठास आती है।'},
    baseGrams: 100,
    baseCupLabel: {en: '¾ cup finely chopped', hi: '¾ कप बारीक कटा'},
    displayUnitType: 'grams',
    schemaLine: '100 g (¾ cup) yellow onion, finely chopped',
    nutritionPer100g: {
      calories: 40,
      proteinG: 1.1,
      carbsG: 9.3,
      fatG: 0.1,
      saturatedFatG: 0,
      fibreG: 1.7,
      sugarG: 4.2,
      sodiumMg: 4,
    },
  },
  {
    id: 'sauce-garlic',
    groupId: 'tomato-sauce',
    name: {en: 'Garlic cloves, finely minced', hi: 'लहसुन की कलियां, बारीक कटी हुई'},
    baseGrams: 12,
    baseCupLabel: {en: '3 cloves', hi: '3 कलियां'},
    displayUnitType: 'grams',
    schemaLine: '3 cloves (12 g) garlic, finely minced',
    nutritionPer100g: {
      calories: 149,
      proteinG: 6.4,
      carbsG: 33.1,
      fatG: 0.5,
      saturatedFatG: 0.1,
      fibreG: 2.1,
      sugarG: 1.0,
      sodiumMg: 17,
    },
  },
  {
    id: 'crushed-tomatoes',
    groupId: 'tomato-sauce',
    name: {en: 'Crushed tomatoes or smooth fresh tomato puree', hi: 'क्रश्ड टमाटर या ताज़े टमाटर की प्यूरी'},
    note: {en: 'Simmered down slightly so the tomato sauce coats cleanly without running.', hi: 'हल्का गाढ़ा होने तक पकाएं ताकि लज़ान्या पानीदार न बने।'},
    baseGrams: 500,
    baseCupLabel: {en: '2 cups', hi: '2 कप'},
    displayUnitType: 'grams',
    schemaLine: '500 g (2 cups) crushed tomatoes or smooth tomato puree',
    nutritionPer100g: {
      calories: 32,
      proteinG: 1.6,
      carbsG: 7.3,
      fatG: 0.3,
      saturatedFatG: 0.04,
      fibreG: 1.9,
      sugarG: 4.0,
      sodiumMg: 50,
    },
  },
  {
    id: 'tomato-paste',
    groupId: 'tomato-sauce',
    name: {en: 'Tomato paste', hi: 'टोमैटो पेस्ट'},
    note: {en: 'Deepens colour and concentrates rich tomato flavour.', hi: 'सॉस को गहरा लाल रंग और गाढ़ा स्वाद देता है।'},
    baseGrams: 30,
    baseCupLabel: {en: '2 tbsp', hi: '2 बड़े चम्मच'},
    displayUnitType: 'tbsp',
    baseTbsp: 2,
    schemaLine: '2 tbsp (30 g) tomato paste',
    nutritionPer100g: {
      calories: 82,
      proteinG: 4.3,
      carbsG: 18.9,
      fatG: 0.5,
      saturatedFatG: 0.1,
      fibreG: 4.1,
      sugarG: 12.2,
      sodiumMg: 59,
    },
  },
  {
    id: 'tomato-seasonings',
    groupId: 'tomato-sauce',
    name: {
      en: 'Dried basil & oregano (1½ tsp), chilli flakes (½ tsp), sugar (1 tsp) & salt (¾ tsp)',
      hi: 'सूखा बेसिल व ऑरेगैनो (1½ छोटा चम्मच), चिली फ्लेक्स (½ छोटा चम्मच), चीनी (1 छोटा चम्मच) और नमक (¾ छोटा चम्मच)',
    },
    note: {en: 'A small pinch of sugar balances tomato acidity smoothly.', hi: 'हल्की सी चीनी टमाटर की खटास को संतुलित करती है।'},
    baseGrams: 12,
    baseCupLabel: {en: '3¾ tsp combined', hi: '3¾ छोटे चम्मच कुल'},
    displayUnitType: 'tsp',
    baseTsp: 3.75,
    schemaLine: '1½ tsp dried basil and oregano, ½ tsp red chilli flakes, 1 tsp sugar, and ¾ tsp fine salt',
    nutritionPer100g: {
      calories: 165,
      proteinG: 1.5,
      carbsG: 40,
      fatG: 1.2,
      saturatedFatG: 0.2,
      fibreG: 4.5,
      sugarG: 33,
      sodiumMg: 12800,
    },
  },

  // GROUP 3: CREAMY WHITE SAUCE (BÉCHAMEL)
  {
    id: 'butter',
    groupId: 'white-sauce',
    name: {en: 'Unsalted butter', hi: 'बिना नमक वाला मक्खन (अनसॉल्टेड बटर)'},
    note: {en: 'Forms the silky roux base for creamy white sauce without ricotta.', hi: 'बिना रिकोटा के मखमली व्हाइट सॉस का आधार बनाता है।'},
    baseGrams: 40,
    baseCupLabel: {en: '3 tbsp', hi: '3 बड़े चम्मच'},
    displayUnitType: 'grams',
    schemaLine: '40 g (3 tbsp) unsalted butter',
    nutritionPer100g: {
      calories: 717,
      proteinG: 0.9,
      carbsG: 0.1,
      fatG: 81.1,
      saturatedFatG: 51.4,
      fibreG: 0,
      sugarG: 0.1,
      sodiumMg: 11,
    },
  },
  {
    id: 'all-purpose-flour',
    groupId: 'white-sauce',
    name: {en: 'All-purpose flour (maida)', hi: 'मैदा (ऑल-पर्पस आटा)'},
    note: {en: 'Cooked for 1 minute with butter so there is zero raw flour taste.', hi: 'मक्खन के साथ 1 मिनट भूनने से कच्चापन पूरी तरह खत्म हो जाता है।'},
    baseGrams: 40,
    baseCupLabel: {en: '⅓ cup', hi: '⅓ कप'},
    displayUnitType: 'grams',
    schemaLine: '40 g (⅓ cup) all-purpose flour',
    nutritionPer100g: {
      calories: 364,
      proteinG: 10.3,
      carbsG: 76.3,
      fatG: 1.0,
      saturatedFatG: 0.2,
      fibreG: 2.7,
      sugarG: 0.3,
      sodiumMg: 2,
    },
  },
  {
    id: 'whole-milk',
    groupId: 'white-sauce',
    name: {en: 'Whole milk, warmed slightly', hi: 'फुल क्रीम दूध, हल्का गुनगुना'},
    note: {en: 'Whisk in gradually for a smooth, lump-free white sauce.', hi: 'थोड़ा-थोड़ा डालकर फेंटें ताकि गांठें न बनें।'},
    baseGrams: 600,
    baseCupLabel: {en: '2½ cups', hi: '2½ कप'},
    isLiquidMl: true,
    displayUnitType: 'ml',
    schemaLine: '600 ml (2½ cups) warm whole milk',
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.2,
      carbsG: 4.8,
      fatG: 3.3,
      saturatedFatG: 1.9,
      fibreG: 0,
      sugarG: 5.0,
      sodiumMg: 43,
    },
  },
  {
    id: 'white-sauce-seasoning',
    groupId: 'white-sauce',
    name: {
      en: 'Ground nutmeg (¼ tsp), salt (½ tsp) & black pepper (¼ tsp)',
      hi: 'पिसा जायफल (¼ छोटा चम्मच), नमक (½ छोटा चम्मच) और काली मिर्च (¼ छोटा चम्मच)',
    },
    note: {en: 'A hint of nutmeg gives classic béchamel its warm aroma.', hi: 'चुटकी भर जायफल व्हाइट सॉस को क्लासिक खुशबू देता है।'},
    baseGrams: 4,
    baseCupLabel: {en: '1 tsp combined', hi: '1 छोटा चम्मच कुल'},
    displayUnitType: 'tsp',
    baseTsp: 1,
    schemaLine: '¼ tsp ground nutmeg, ½ tsp fine salt, and ¼ tsp black pepper',
    nutritionPer100g: {
      calories: 95,
      proteinG: 2,
      carbsG: 12,
      fatG: 4,
      saturatedFatG: 2.5,
      fibreG: 3,
      sugarG: 0.5,
      sodiumMg: 26000,
    },
  },

  // GROUP 4: LASAGNA SHEETS & CHEESE
  {
    id: 'lasagna-sheets',
    groupId: 'sheets-cheese',
    name: {
      en: 'Regular dry lasagna pasta sheets (boil-first variety)',
      hi: 'रेगुलर सूखी लज़ान्या पास्ता शीट्स (उबालने वाली)',
    },
    note: {
      en: 'Par-boil 1–2 minutes shy of package al dente time so sheets stay slightly firm and finish cooking in the oven.',
      hi: 'पैकेट पर लिखे समय से 1–2 मिनट पहले निकाल लें ताकि शीट्स थोड़ी सख्त रहें और ओवन में सही पकें।',
    },
    baseGrams: 250,
    baseCupLabel: {en: '9–12 sheets', hi: '9–12 शीट्स'},
    displayUnitType: 'sheets',
    baseSheets: 12,
    schemaLine: '250 g (9–12 sheets) regular dry lasagna pasta sheets (par-boiled 1–2 minutes early)',
    nutritionPer100g: {
      calories: 371,
      proteinG: 13.0,
      carbsG: 74.7,
      fatG: 1.5,
      saturatedFatG: 0.3,
      fibreG: 3.2,
      sugarG: 2.7,
      sodiumMg: 6,
    },
  },
  {
    id: 'mozzarella-cheese',
    groupId: 'sheets-cheese',
    name: {
      en: 'Block mozzarella cheese, freshly grated',
      hi: 'ब्लॉक मोज़रेला चीज़, ताज़ा कद्दूकस किया हुआ',
    },
    note: {
      en: 'Grate fresh from a block—avoid bagged pre-shredded cheese for a smoother, creamier melt.',
      hi: 'पैकेट वाले कद्दूकस चीज़ की जगह ब्लॉक चीज़ को ताज़ा कद्दूकस करें—यह ज़्यादा क्रीमी पिघलता है।',
    },
    baseGrams: 220,
    baseCupLabel: {en: '2 cups freshly grated', hi: '2 कप ताज़ा कद्दूकस'},
    displayUnitType: 'grams',
    schemaLine: '220 g (2 cups) low-moisture block mozzarella cheese, freshly grated',
    nutritionPer100g: {
      calories: 300,
      proteinG: 22.2,
      carbsG: 2.2,
      fatG: 22.4,
      saturatedFatG: 13.2,
      fibreG: 0,
      sugarG: 1.0,
      sodiumMg: 627,
    },
  },
  {
    id: 'cheddar-cheese',
    groupId: 'sheets-cheese',
    name: {
      en: 'Block cheddar cheese (or vegetarian hard cheese), freshly grated',
      hi: 'ब्लॉक चेडर चीज़ (या वेजिटेरियन हार्ड चीज़), ताज़ा कद्दूकस किया हुआ',
    },
    note: {
      en: 'Adds rich savoury flavour and helps create a bubbling golden-brown top crust.',
      hi: 'सॉस में गहरा स्वादिष्ट फ्लेवर और ऊपर सुनहरी क्रस्ट बनाने में मदद करता है।',
    },
    baseGrams: 80,
    baseCupLabel: {en: '¾ cup freshly grated', hi: '¾ कप ताज़ा कद्दूकस'},
    displayUnitType: 'grams',
    schemaLine: '80 g (¾ cup) block cheddar cheese (or vegetarian hard cheese), freshly grated',
    nutritionPer100g: {
      calories: 403,
      proteinG: 24.9,
      carbsG: 1.3,
      fatG: 33.1,
      saturatedFatG: 21.1,
      fibreG: 0,
      sugarG: 0.5,
      sodiumMg: 621,
    },
  },
  {
    id: 'fresh-basil',
    groupId: 'sheets-cheese',
    name: {en: 'Fresh basil leaves, for garnish', hi: 'ताज़ा बेसिल (मीठी तुलसी) के पत्ते, गार्निश के लिए'},
    note: {en: 'Scatter on top after baking and resting for fresh aroma.', hi: 'बेक और रेस्ट होने के बाद ताज़ी खुशबू के लिए ऊपर डालें।'},
    baseGrams: 6,
    baseCupLabel: {en: '2 tbsp leaves', hi: '2 बड़े चम्मच पत्ते'},
    displayUnitType: 'grams',
    schemaLine: '2 tbsp (6 g) fresh basil leaves for garnish',
    nutritionPer100g: {
      calories: 23,
      proteinG: 3.2,
      carbsG: 2.7,
      fatG: 0.6,
      saturatedFatG: 0.04,
      fibreG: 1.6,
      sugarG: 0.3,
      sodiumMg: 4,
    },
  },
];

function formatSmartNumber(value: number): string {
  if (value >= 100) return String(Math.round(value));
  if (value >= 10) return Number(value.toFixed(1)).toString();
  return Number(value.toFixed(2)).toString();
}

function formatFraction(val: number): string {
  const whole = Math.floor(val);
  const frac = val - whole;
  const fractions: [number, string][] = [
    [0, ''],
    [0.25, '¼'],
    [0.33, '⅓'],
    [0.5, '½'],
    [0.67, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Math.abs(frac - fractions[0][0]);
  for (const f of fractions) {
    const d = Math.abs(frac - f[0]);
    if (d < minDiff) {
      minDiff = d;
      best = f;
    }
  }
  if (best[0] === 1) return String(whole + 1);
  if (whole === 0 && best[1]) return best[1];
  if (whole === 0 && !best[1]) return formatSmartNumber(val);
  return best[1] ? `${whole}${best[1]}` : String(whole);
}

export function formatScaledLasagnaQuantity(
  ing: VegetableLasagnaIngredient,
  servings: number,
  lang: VegetableLasagnaLang,
): string {
  const factor = servings / VEGETABLE_LASAGNA_META.baseServings;
  const scaledGrams = ing.baseGrams * factor;
  const isHi = lang === 'hi';

  if (ing.displayUnitType === 'sheets' && ing.baseSheets) {
    const sheets = Math.max(2, Math.round(ing.baseSheets * factor));
    return isHi
      ? `${Math.round(scaledGrams)} ग्राम (लगभग ${sheets} शीट्स)`
      : `${Math.round(scaledGrams)} g (approx. ${sheets} sheets)`;
  }

  if (ing.displayUnitType === 'tbsp' && ing.baseTbsp) {
    const scaledTbsp = ing.baseTbsp * factor;
    const tbspText = formatFraction(scaledTbsp);
    const unitMetric = ing.isLiquidMl ? (isHi ? 'मिली' : 'ml') : isHi ? 'ग्राम' : 'g';
    const metricVal = ing.isLiquidMl ? Math.round(15 * scaledTbsp) : Math.round(scaledGrams);
    return isHi
      ? `${tbspText} बड़े चम्मच (${metricVal} ${unitMetric})`
      : `${tbspText} tbsp (${metricVal} ${unitMetric})`;
  }

  if (ing.displayUnitType === 'tsp' && ing.baseTsp) {
    const scaledTsp = ing.baseTsp * factor;
    const tspText = formatFraction(scaledTsp);
    return isHi
      ? `${tspText} छोटे चम्मच (${formatSmartNumber(scaledGrams)} ग्राम)`
      : `${tspText} tsp (${formatSmartNumber(scaledGrams)} g)`;
  }

  if (ing.displayUnitType === 'ml') {
    const cups = (scaledGrams / 240);
    const cupText = formatFraction(cups);
    return isHi
      ? `${Math.round(scaledGrams)} मिली (${cupText} कप)`
      : `${Math.round(scaledGrams)} ml (${cupText} ${cups > 1.05 ? 'cups' : 'cup'})`;
  }

  // Default grams with cup reference when at base serving, or clean scaled grams
  if (servings === VEGETABLE_LASAGNA_META.baseServings) {
    return isHi
      ? `${Math.round(scaledGrams)} ग्राम (${ing.baseCupLabel.hi})`
      : `${Math.round(scaledGrams)} g (${ing.baseCupLabel.en})`;
  }
  return isHi ? `${formatSmartNumber(scaledGrams)} ग्राम` : `${formatSmartNumber(scaledGrams)} g`;
}

export interface VegetableLasagnaConverterIngredient {
  id: string;
  name: BilingualText;
  gramsPerCup: number;
  defaultGrams: number;
  isLiquid?: boolean;
  note: BilingualText;
}

export const VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS: VegetableLasagnaConverterIngredient[] = [
  {
    id: 'mozzarella',
    name: {en: 'Freshly Grated Mozzarella Cheese', hi: 'ताज़ा कद्दूकस मोज़रेला चीज़'},
    gramsPerCup: 110,
    defaultGrams: 220,
    note: {en: 'Loosely packed freshly grated block mozzarella.', hi: 'हल्के हाथ से भरा ताज़ा कद्दूकस ब्लॉक मोज़रेला।'},
  },
  {
    id: 'cheddar',
    name: {en: 'Freshly Grated Cheddar Cheese', hi: 'ताज़ा कद्दूकस चेडर चीज़'},
    gramsPerCup: 110,
    defaultGrams: 80,
    note: {en: 'Freshly shredded block cheddar or vegetarian hard cheese.', hi: 'ताज़ा कद्दूकस ब्लॉक चेडर या हार्ड चीज़।'},
  },
  {
    id: 'crushed-tomatoes',
    name: {en: 'Crushed Tomatoes / Tomato Puree', hi: 'क्रश्ड टमाटर / टमाटर प्यूरी'},
    gramsPerCup: 250,
    defaultGrams: 500,
    note: {en: 'Standard 240 ml measuring cup of crushed tomatoes.', hi: 'स्टैंडर्ड 240 मिली कप के अनुसार टमाटर प्यूरी।'},
  },
  {
    id: 'whole-milk',
    name: {en: 'Whole Milk (for White Sauce)', hi: 'फुल क्रीम दूध (व्हाइट सॉस के लिए)'},
    gramsPerCup: 240,
    defaultGrams: 600,
    isLiquid: true,
    note: {en: '1 standard cup = 240 ml.', hi: '1 स्टैंडर्ड कप = 240 मिली।'},
  },
  {
    id: 'flour',
    name: {en: 'All-Purpose Flour (Maida)', hi: 'मैदा (ऑल-पर्पस आटा)'},
    gramsPerCup: 120,
    defaultGrams: 40,
    note: {en: 'Spooned and levelled for lump-free white sauce roux.', hi: 'गांठ-रहित व्हाइट सॉस के लिए चम्मच से भरकर समतल किया हुआ।'},
  },
  {
    id: 'butter',
    name: {en: 'Unsalted Butter', hi: 'बिना नमक वाला मक्खन'},
    gramsPerCup: 227,
    defaultGrams: 40,
    note: {en: '1 tbsp butter ≈ 14 g; 3 tbsp ≈ 40–42 g.', hi: '1 बड़ा चम्मच मक्खन ≈ 14 ग्राम; 3 बड़े चम्मच ≈ 40–42 ग्राम।'},
  },
  {
    id: 'diced-veggies',
    name: {en: 'Diced Zucchini & Bell Peppers', hi: 'कटी हुई ज़ुकिनी और शिमला मिर्च'},
    gramsPerCup: 145,
    defaultGrams: 180,
    note: {en: 'Finely diced 1 cm cubes ready for dry sautéing.', hi: 'सूखा भूनने के लिए 1 सेमी के छोटे टुकड़ों में कटी सब्ज़ियां।'},
  },
  {
    id: 'olive-oil',
    name: {en: 'Olive Oil', hi: 'ऑलिव ऑयल'},
    gramsPerCup: 216,
    defaultGrams: 28,
    isLiquid: true,
    note: {en: '1 tbsp oil ≈ 15 ml (14 g).', hi: '1 बड़ा चम्मच तेल ≈ 15 मिली (14 ग्राम)।'},
  },
];

export interface VegetableLasagnaEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'board' | 'knife' | 'pan' | 'saucepan' | 'whisk' | 'dish' | 'foil' | 'scale';
}

export const VEGETABLE_LASAGNA_EQUIPMENT: VegetableLasagnaEquipmentItem[] = [
  {
    id: 'chopping-board',
    name: {en: 'Chopping board', hi: 'चॉपिंग बोर्ड'},
    iconKey: 'board',
  },
  {
    id: 'knife',
    name: {en: 'Sharp kitchen knife', hi: 'तेज़ किचन चाकू'},
    iconKey: 'knife',
  },
  {
    id: 'cooking-pan',
    name: {en: 'Wide cooking pan / skillet', hi: 'चौड़ा कुकिंग पैन / कड़ाही'},
    iconKey: 'pan',
  },
  {
    id: 'saucepan',
    name: {en: 'Medium saucepan (plus pot for boiling sheets)', hi: 'मध्यम सॉसपैन (व शीट्स उबालने का बर्तन)'},
    iconKey: 'saucepan',
  },
  {
    id: 'whisk',
    name: {en: 'Wire whisk', hi: 'वायर व्हिस्क (फेंटने का उपकरण)'},
    iconKey: 'whisk',
  },
  {
    id: 'baking-dish',
    name: {en: '9×13-inch (23×33 cm) rectangular baking dish', hi: '9×13 इंच (23×33 सेमी) आयताकार बेकिंग डिश'},
    iconKey: 'dish',
  },
  {
    id: 'aluminium-foil',
    name: {en: 'Aluminium foil', hi: 'एल्युमीनियम फॉयल'},
    iconKey: 'foil',
  },
  {
    id: 'measuring-cups',
    name: {en: 'Measuring cups or kitchen scale', hi: 'मेज़रिंग कप या किचन स्केल'},
    iconKey: 'scale',
  },
];

export interface VegetableLasagnaStep {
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

export const VEGETABLE_LASAGNA_STEPS: VegetableLasagnaStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Prep & Dry Sauté', hi: 'तैयारी और सब्ज़ियां भूनना'},
    title: {
      en: 'Chop and Sauté the Vegetables Until Dry',
      hi: 'सब्ज़ियां काटें और पानी सूखने तक भूनें',
    },
    durationHint: {en: '10 mins sauté', hi: '10 मिनट भूनना'},
    heatLevel: {en: 'Medium-High Heat', hi: 'मध्यम-तेज़ आंच'},
    image: VEGETABLE_LASAGNA_IMAGES.stepVeggies,
    imageAlt: {
      en: 'Colorful diced zucchini, red and yellow bell peppers, finely diced carrots, sliced mushrooms, and wilted baby spinach sautéed dry in a stainless-steel skillet beside a wooden chopping board.',
      hi: 'चॉपिंग बोर्ड के पास स्टेनलेस स्टील पैन में सूखी भुनी हुई रंगीन ज़ुकिनी, लाल-पीली शिमला मिर्च, बारीक गाजर, मशरूम और पालक।',
    },
    instruction: {
      en: 'Dice zucchini, bell peppers, and carrots finely, slice mushrooms, and chop spinach. Heat 1 tbsp olive oil over medium-high heat, sauté carrots, peppers, zucchini, and mushrooms with minced garlic, oregano, salt, and pepper for 7–8 minutes until completely dry, then fold in spinach for 1–2 minutes until wilted with no pooled moisture.',
      hi: 'ज़ुकिनी, शिमला मिर्च और गाजर को बारीक काटें, मशरूम स्लाइस करें और पालक काट लें। मध्यम-तेज़ आंच पर 1 बड़े चम्मच ऑलिव ऑयल में गाजर, शिमला मिर्च, ज़ुकिनी, मशरूम, लहसुन, ऑरेगैनो, नमक और काली मिर्च को 7–8 मिनट तक पूरा पानी सूखने तक भूनें, फिर पालक डालकर 1–2 मिनट मुलायम और सूखा होने तक पकाएं।',
    },
    tip: {
      en: 'Keep the heat steady at medium-high and avoid covering the pan so vegetable moisture evaporates cleanly instead of steaming.',
      hi: 'पैन को ढकें नहीं और आंच मध्यम-तेज़ रखें ताकि सब्ज़ियों की नमी भाप बनकर पूरी तरह उड़ जाए।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Sauces & Pasta Sheets', hi: 'सॉस और लज़ान्या शीट्स'},
    title: {
      en: 'Make the Tomato Sauce, White Sauce, and Par-Boil Lasagna Sheets',
      hi: 'टमाटर सॉस व व्हाइट सॉस बनाएं और लज़ान्या शीट्स हल्की उबालें',
    },
    durationHint: {en: '15 mins parallel', hi: '15 मिनट साथ-साथ'},
    heatLevel: {en: 'Medium / Low Simmer', hi: 'मध्यम / धीमी आंच'},
    image: VEGETABLE_LASAGNA_IMAGES.stepSauces,
    imageAlt: {
      en: 'Rich herbed red tomato sauce in one saucepan, velvety creamy white béchamel sauce with a wire whisk in a second saucepan, and par-boiled lasagna sheets arranged flat on a parchment-lined tray.',
      hi: 'एक सॉसपैन में गाढ़ी हर्ब्स वाली टमाटर सॉस, दूसरे सॉसपैन में व्हिस्क के साथ क्रीमी व्हाइट सॉस और पास में पार्चमेंट ट्रे पर रखी हल्की उबली लज़ान्या शीट्स।',
    },
    instruction: {
      en: 'Sauté onion and garlic in 1 tbsp olive oil, then simmer crushed tomatoes, tomato paste, basil, oregano, chilli flakes, sugar, and salt for 10 minutes until thick. In a second saucepan, melt butter, whisk in flour for 1 minute, gradually whisk in warm milk until smooth and thickened, and season with nutmeg, salt, and pepper. Meanwhile, boil regular lasagna sheets in salted water 1–2 minutes shy of package al dente time, then drain flat on a lightly oiled tray.',
      hi: '1 बड़े चम्मच ऑलिव ऑयल में प्याज़ व लहसुन भूनकर क्रश्ड टमाटर, टोमैटो पेस्ट, बेसिल, ऑरेगैनो, चिली फ्लेक्स, चीनी और नमक के साथ 10 मिनट गाढ़ा होने तक पकाएं। दूसरे सॉसपैन में मक्खन पिघलाकर मैदा 1 मिनट भूनें, धीरे-धीरे गुनगुना दूध फेंटते हुए गाढ़ी क्रीमी व्हाइट सॉस बनाएं और जायफल, नमक व काली मिर्च मिलाएं। साथ ही नमकीन उबलते पानी में लज़ान्या शीट्स को पैकेट के समय से 1–2 मिनट पहले निकालकर हल्के तेल लगी ट्रे पर फैला लें।',
    },
    tip: {
      en: 'Preheat your oven to 190°C (375°F) — or 175°C (350°F) fan-assisted — while the sauces simmer and grate your block mozzarella and cheddar fresh.',
      hi: 'सॉस पकते समय ओवन को 190°C (375°F) — फैन ओवन में 175°C (350°F) — पर प्रीहीट करें और ब्लॉक मोज़रेला व चेडर चीज़ ताज़ा कद्दूकस कर लें।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Base & First Layers', hi: 'बेस सॉस और पहली परत'},
    title: {
      en: 'Sauce the Bottom and Build the First Vegetable and Cheese Layer',
      hi: 'नीचे सॉस फैलाएं और सब्ज़ियों व चीज़ की पहली परत सजाएं',
    },
    durationHint: {en: '5 mins layering', hi: '5 मिनट लेयरिंग'},
    heatLevel: {en: 'Counter Assembly', hi: 'काउंटर पर असेंबली'},
    image: VEGETABLE_LASAGNA_IMAGES.stepLayering,
    imageAlt: {
      en: 'Rectangular white ceramic baking dish coated with a thin layer of tomato sauce on the base, topped with boiled lasagna sheets, sautéed colorful vegetables, spoons of tomato and white sauce, and freshly grated mozzarella and cheddar.',
      hi: 'सफेद सेरामिक बेकिंग डिश में सबसे नीचे पतली टमाटर सॉस, उसके ऊपर लज़ान्या शीट्स, भुनी हुई रंगीन सब्ज़ियां, टमाटर व व्हाइट सॉस और ताज़ा कद्दूकस चीज़ की परत।',
    },
    instruction: {
      en: 'Spread a thin, even layer of tomato sauce across the bottom of a 9×13-inch (23×33 cm) baking dish to prevent sticking. Arrange 3–4 slightly firm lasagna sheets side by side, top with half the sautéed vegetables, spoon over one-third of the remaining tomato sauce and white sauce, and scatter a generous layer of freshly grated mozzarella and cheddar cheese.',
      hi: '9×13 इंच (23×33 सेमी) बेकिंग डिश के तले पर पतली टमाटर सॉस फैलाएं ताकि शीट्स चिपकें नहीं। ऊपर 3–4 हल्की सख्त लज़ान्या शीट्स बिछाएं, आधी भुनी सब्ज़ियां डालें, बची हुई टमाटर सॉस और व्हाइट सॉस का एक-तिहाई हिस्सा फैलाएं और ऊपर से ताज़ा कद्दूकस मोज़रेला व चेडर चीज़ छिड़कें।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Repeat & Foil Cover', hi: 'परतें दोहराना और फॉयल से ढकना'},
    title: {
      en: 'Repeat the Layers, Finish with Sauce and Cheese, and Cover with Foil',
      hi: 'परतें दोहराएं, ऊपर सॉस व चीज़ डालें और फॉयल से ढकें',
    },
    durationHint: {en: '5 mins finishing', hi: '5 मिनट फाइनल लेयर'},
    heatLevel: {en: 'Oven Ready · 190°C', hi: 'ओवन के लिए तैयार · 190°C'},
    image: VEGETABLE_LASAGNA_IMAGES.stepAssembled,
    imageAlt: {
      en: 'Fully assembled uncooked vegetable lasagna in a white rectangular baking dish finished generously with creamy white sauce and freshly grated mozzarella and cheddar cheese beside a clean sheet of aluminium foil.',
      hi: 'सफेद बेकिंग डिश में पूरी तरह तैयार कच्चा वेजिटेबल लज़ान्या जिसके ऊपर क्रीमी व्हाइट सॉस और भरपूर कद्दूकस चीज़ फैला है, पास में एल्युमीनियम फॉयल रखा हुआ है।',
    },
    instruction: {
      en: 'Add a second layer of lasagna sheets, the remaining sautéed vegetables, another portion of tomato sauce, white sauce, and grated cheese. Place the final top layer of lasagna sheets, coat evenly with the remaining tomato sauce and creamy white sauce right to the edges, finish with the remaining mozzarella and cheddar, and cover tightly with lightly oiled aluminium foil (tented slightly so cheese does not stick).',
      hi: 'लज़ान्या शीट्स की दूसरी परत बिछाएं, बची हुई सब्ज़ियां, टमाटर सॉस, व्हाइट सॉस और कद्दूकस चीज़ डालें। ऊपर आखिरी परत की लज़ान्या शीट्स रखें, किनारों तक बची हुई टमाटर सॉस व व्हाइट सॉस फैलाएं, बचा हुआ पूरा मोज़रेला व चेडर चीज़ डालें और हल्के तेल लगे एल्युमीनियम फॉयल से अच्छी तरह (चीज़ से थोड़ा ऊपर उठाकर) ढक दें।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: 'Bake, Brown, Rest & Slice', hi: 'बेक, ब्राउनिंग, रेस्ट और स्लाइस'},
    title: {
      en: 'Bake Covered, Uncover to Brown Golden, Rest 15–20 Minutes, and Slice',
      hi: 'ढककर बेक करें, आखिरी 10 मिनट खुला सुनहरा करें, 15–20 मिनट रेस्ट देकर काटें',
    },
    durationHint: {en: '35 mins bake + 15–20 mins rest', hi: '35 मिनट बेक + 15–20 मिनट रेस्ट'},
    heatLevel: {en: '190°C / 375°F Oven', hi: '190°C / 375°F ओवन'},
    image: VEGETABLE_LASAGNA_IMAGES.stepBaked,
    imageAlt: {
      en: 'Baked and rested golden-brown homemade vegetable lasagna in a white ceramic baking dish garnished with fresh basil leaves, with one clean square slice plated beside it showing neat, sturdy layers.',
      hi: 'सुनहरे भूरे चीज़ और ताज़ा बेसिल पत्तों के साथ बेक व रेस्ट किया हुआ वेजिटेबल लज़ान्या, साथ में प्लेट पर रखा एक साफ-सुथरा चौकोर स्लाइस।',
    },
    instruction: {
      en: 'Bake covered at 190°C (375°F) for 25 minutes until bubbling around the edges. Remove the foil and bake uncovered for the final 10 minutes until the melted cheese top turns golden brown and bubbly. Remove from the oven, let the lasagna rest undisturbed for 15–20 minutes so the layers set firmly, garnish with fresh basil, and slice cleanly into 6 squares.',
      hi: '190°C (375°F) पर ढककर 25 मिनट बेक करें जब तक किनारों से बुलबुले न दिखें। फिर फॉयल हटाकर आखिरी 10 मिनट खुला बेक करें ताकि ऊपर का चीज़ सुनहरा और बबली हो जाए। ओवन से निकालकर परतों को अच्छे से सेट होने के लिए 15–20 मिनट रेस्ट दें, ताज़ा बेसिल से सजाएं और 6 साफ-सुथरे टुकड़ों में काटकर परोसें।',
    },
    tip: {
      en: 'Cutting straight out of the oven causes sauces to slide—waiting the full 15–20 minutes gives restaurant-neat slices.',
      hi: 'ओवन से तुरंत निकालकर काटने पर परतें फिसल सकती हैं—पूरे 15–20 मिनट रुकने से एकदम साफ स्लाइस निकलते हैं।',
    },
  },
];

/**
 * Exact 6 Supplied Tips preserved faithfully in English with natural Hindi translations.
 */
export const VEGETABLE_LASAGNA_TIPS_SECTION = {
  eyebrow: {
    en: 'Essential Lasagna Techniques',
    hi: 'परफेक्ट लज़ान्या के ज़रूरी टिप्स',
  },
  heading: {
    en: 'Important Tips',
    hi: 'ज़रूरी टिप्स',
  },
  items: [
    {
      id: 'tip-cook-veggies',
      heading: {
        en: 'Cook the veggies first',
        hi: 'पहले सब्ज़ियों को अच्छी तरह भूनें',
      },
      body: {
        en: "Sauté veggies until dry so your lasagna doesn't turn watery.",
        hi: 'सब्ज़ियों को उनका पानी सूखने तक भूनें ताकि आपका लज़ान्या पानीदार न बने।',
      },
    },
    {
      id: 'tip-sauce-bottom',
      heading: {
        en: 'Sauce the bottom first',
        hi: 'सबसे नीचे पहले सॉस फैलाएं',
      },
      body: {
        en: 'Spread a thin layer of sauce on the base to keep sheets from sticking.',
        hi: 'बेकिंग डिश के तले पर सॉस की एक पतली परत फैलाएं ताकि लज़ान्या शीट्स चिपकें नहीं।',
      },
    },
    {
      id: 'tip-grate-cheese',
      heading: {
        en: 'Grate fresh cheese',
        hi: 'ताज़ा ब्लॉक चीज़ कद्दूकस करें',
      },
      body: {
        en: 'Block cheese melts much smoother and creamier than bagged cheese.',
        hi: 'पैकेट में पहले से कद्दूकस मिलने वाले चीज़ की तुलना में ब्लॉक चीज़ कहीं ज़्यादा चिकना और क्रीमी पिघलता है।',
      },
    },
    {
      id: 'tip-firm-sheets',
      heading: {
        en: 'Keep sheets slightly firm',
        hi: 'लज़ान्या शीट्स को हल्का सख्त रखें',
      },
      body: {
        en: 'Boil sheets a minute or two early since they finish cooking in the oven. (Applies to regular boil-first lasagna sheets; skip boiling if using oven-ready no-boil sheets.)',
        hi: 'रेगुलर उबालने वाली शीट्स को पैकेट के समय से 1–2 मिनट पहले निकाल लें क्योंकि वे ओवन में बेक होते समय पूरी पक जाती हैं। (यदि आप नो-बॉयल शीट्स इस्तेमाल कर रहे हैं तो उन्हें उबालने की ज़रूरत नहीं होती।)',
      },
    },
    {
      id: 'tip-bake-covered',
      heading: {
        en: 'Bake covered, then uncover',
        hi: 'पहले ढककर बेक करें, फिर खोलकर सुनहरा करें',
      },
      body: {
        en: 'Use foil first to cook through, then uncover for the last 10 minutes to brown.',
        hi: 'अंदर तक अच्छी तरह पकाने के लिए पहले 25 मिनट फॉयल से ढककर बेक करें, फिर ऊपर से सुनहरा करने के लिए आखिरी 10 मिनट फॉयल हटाकर बेक करें।',
      },
    },
    {
      id: 'tip-rest-lasagna',
      heading: {
        en: 'Let it rest 15–20 minutes',
        hi: 'बेक करने के बाद 15–20 मिनट रेस्ट दें',
      },
      body: {
        en: 'Waiting lets the layers set so you get clean, neat slices.',
        hi: 'थोड़ा इंतज़ार करने से सभी परतें अच्छी तरह सेट हो जाती हैं और आपको साफ-सुथरे, सुंदर स्लाइस मिलते हैं।',
      },
    },
  ],
} as const;

export const VEGETABLE_LASAGNA_SERVING = {
  heading: {
    en: 'Serving Suggestions',
    hi: 'परोसने के सुझाव',
  },
  intro: {
    en: 'This rich, cheesy baked vegetable lasagna is a complete meal on its own, and pairs beautifully with crisp, bright sides that balance the creamy white sauce and melted cheese:',
    hi: 'यह चीज़ी और क्रीमी बेक्ड वेजिटेबल लज़ान्या अपने आप में एक पूरा भोजन है, और हल्के व ताज़ा साइड डिश के साथ इसका स्वाद और भी निखर जाता है:',
  },
  pairings: [
    {
      title: {en: 'Crisp Green Salad', hi: 'ताज़ा क्रिस्प ग्रीन सलाद'},
      body: {
        en: 'Toss crisp lettuce, cucumber, and cherry tomatoes in a simple lemon-olive oil dressing for refreshing contrast.',
        hi: 'नींबू और ऑलिव ऑयल ड्रेसिंग के साथ ताज़ा लेट्यूस, खीरा और चेरी टमाटर का सलाद चीज़ी परतों के साथ बढ़िया संतुलन देता है।',
      },
    },
    {
      title: {en: 'Warm Toasted Garlic Bread', hi: 'गरमागरम टोस्टेड गार्लिक ब्रेड'},
      body: {
        en: 'Serve crisp herb-butter garlic bread slices on the side to scoop up every bit of tomato and white sauce.',
        hi: 'प्लेट में बची हुई स्वादिष्ट टमाटर और व्हाइट सॉस का मज़ा लेने के लिए क्रिस्पी गार्लिक ब्रेड परोसें।',
      },
    },
    {
      title: {en: 'Roasted Herb Tomatoes or Light Soup', hi: 'रोस्टेड टमाटर या हल्का सूप'},
      body: {
        en: 'For weekend gatherings, start with a light clear vegetable soup or serve alongside roasted cherry tomatoes with fresh basil.',
        hi: 'वीकेंड डिनर या गेट-टुगेदर में हल्के वेजिटेबल सूप या भुने हुए चेरी टमाटर के साथ परोसें।',
      },
    },
  ],
} as const;

export const VEGETABLE_LASAGNA_STORAGE = {
  heading: {
    en: 'Storage, Reheating & Freezing Guide',
    hi: 'स्टोरेज, रीहीटिंग और फ्रीज़िंग गाइड',
  },
  points: [
    {
      title: {en: 'Refrigerating Leftovers', hi: 'फ्रिज में स्टोर करना'},
      body: {
        en: 'Let baked vegetable lasagna cool to room temperature within 2 hours, then cover tightly or transfer slices to an airtight container. Refrigerate safely for up to 3–4 days.',
        hi: 'बचे हुए वेजिटेबल लज़ान्या को 2 घंटे के भीतर कमरे के तापमान पर ठंडा होने दें, फिर अच्छी तरह ढककर या एयरटाइट कंटेनर में रखकर फ्रिज में 3–4 दिनों तक सुरक्षित स्टोर करें।',
      },
    },
    {
      title: {en: 'Reheating Without Drying Out', hi: 'बिना सुखाए दोबारा गर्म करना'},
      body: {
        en: 'Oven: place slices in a baking dish, add 1–2 teaspoons of water or milk around the edges, cover tightly with foil, and warm at 175°C (350°F) for 15–20 minutes until piping hot. Microwave: cover loosely with a damp paper towel or microwave-safe lid and heat in 45–60 second intervals.',
        hi: 'ओवन में: स्लाइस को बेकिंग डिश में रखें, किनारों पर 1–2 छोटे चम्मच पानी या दूध डालकर फॉयल से ढकें और 175°C (350°F) पर 15–20 मिनट गर्म करें। माइक्रोवेव में: हल्के गीले पेपर टॉवल या ढक्कन से ढककर 45–60 सेकंड के अंतराल पर गर्म करें।',
      },
    },
    {
      title: {en: 'Freezing Homemade Lasagna', hi: 'होममेड लज़ान्या फ्रीज़ करना'},
      body: {
        en: 'Wrap completely cooled baked slices—or a tightly assembled unbaked pan—in plastic wrap plus heavy-duty aluminium foil and freeze for up to 2–3 months. Thaw overnight in the refrigerator before baking or reheating until steaming hot throughout.',
        hi: 'पूरी तरह ठंडे किए हुए बेक्ड स्लाइस (या असेंबल की हुई कच्ची डिश) को प्लास्टिक रैप और एल्युमीनियम फॉयल में कसकर लपेटकर 2–3 महीने तक फ्रीज़ करें। बेक या गर्म करने से पहले रातभर फ्रिज में पिघला लें।',
      },
    },
  ],
} as const;

export interface VegetableLasagnaNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export interface VegetableLasagnaNutritionResult {
  servings: number;
  perServing: VegetableLasagnaNutritionTotals;
  wholeDish: VegetableLasagnaNutritionTotals;
}

export function calculateVegetableLasagnaNutrition(
  servings: number,
): VegetableLasagnaNutritionResult {
  const clamped = Math.max(
    VEGETABLE_LASAGNA_META.minServings,
    Math.min(VEGETABLE_LASAGNA_META.maxServings, Math.round(servings)),
  );
  const factor = clamped / VEGETABLE_LASAGNA_META.baseServings;

  const sum: VegetableLasagnaNutritionTotals = {
    calories: 0,
    proteinG: 0,
    carbsG: 0,
    fatG: 0,
    saturatedFatG: 0,
    fibreG: 0,
    sugarG: 0,
    sodiumMg: 0,
  };

  for (const ing of VEGETABLE_LASAGNA_INGREDIENTS) {
    const g = ing.baseGrams * factor;
    const m = g / 100;
    sum.calories += ing.nutritionPer100g.calories * m;
    sum.proteinG += ing.nutritionPer100g.proteinG * m;
    sum.carbsG += ing.nutritionPer100g.carbsG * m;
    sum.fatG += ing.nutritionPer100g.fatG * m;
    sum.saturatedFatG += ing.nutritionPer100g.saturatedFatG * m;
    sum.fibreG += ing.nutritionPer100g.fibreG * m;
    sum.sugarG += ing.nutritionPer100g.sugarG * m;
    sum.sodiumMg += ing.nutritionPer100g.sodiumMg * m;
  }

  const round1 = (n: number) => Math.round(n * 10) / 10;

  return {
    servings: clamped,
    wholeDish: {
      calories: Math.round(sum.calories),
      proteinG: round1(sum.proteinG),
      carbsG: round1(sum.carbsG),
      fatG: round1(sum.fatG),
      saturatedFatG: round1(sum.saturatedFatG),
      fibreG: round1(sum.fibreG),
      sugarG: round1(sum.sugarG),
      sodiumMg: Math.round(sum.sodiumMg),
    },
    perServing: {
      calories: Math.round(sum.calories / clamped),
      proteinG: round1(sum.proteinG / clamped),
      carbsG: round1(sum.carbsG / clamped),
      fatG: round1(sum.fatG / clamped),
      saturatedFatG: round1(sum.saturatedFatG / clamped),
      fibreG: round1(sum.fibreG / clamped),
      sugarG: round1(sum.sugarG / clamped),
      sodiumMg: Math.round(sum.sodiumMg / clamped),
    },
  };
}

export interface VegetableLasagnaFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * All 12 exact owner-supplied FAQ questions preserved verbatim in English,
 * paired with accurate recipe-consistent answers and natural Hindi translations.
 */
export const VEGETABLE_LASAGNA_FAQS: VegetableLasagnaFaq[] = [
  {
    id: 'faq-1',
    question: {
      en: 'How do you keep vegetable lasagna from becoming watery?',
      hi: 'वेजिटेबल लज़ान्या को पानीदार (वॉटरी) होने से कैसे बचाएं?',
    },
    answer: {
      en: 'Cook moisture-rich vegetables—especially zucchini, mushrooms, bell peppers, and spinach—in an uncovered pan over medium-high heat until completely dry before assembling. Simmer the tomato sauce until thick, keep your white sauce spoon-coating thick, and let the baked lasagna rest for 15–20 minutes so the sauces thicken and set cleanly before slicing.',
      hi: 'ज़ुकिनी, मशरूम, शिमला मिर्च और पालक जैसी नमी वाली सब्ज़ियों को लेयरिंग से पहले बिना ढके मध्यम-तेज़ आंच पर पूरा पानी सूखने तक भूनें। टमाटर सॉस व व्हाइट सॉस को गाढ़ा रखें और बेक होने के बाद काटने से पहले 15–20 मिनट रेस्ट ज़रूर दें।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Do I need to boil lasagna sheets before baking, or can I use them dry?',
      hi: 'क्या बेकिंग से पहले लज़ान्या शीट्स को उबालना ज़रूरी है, या इन्हें सूखा इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'It depends on the type you buy. This recipe uses regular dry lasagna sheets, which should be boiled 1–2 minutes shy of the package al dente time so they stay slightly firm and finish cooking in the oven. If you use oven-ready (no-boil) lasagna sheets instead, skip boiling and add an extra 3–4 tablespoons of tomato sauce or warm milk so the dry sheets have enough moisture to soften while covered.',
      hi: 'यह आपकी शीट्स के प्रकार पर निर्भर करता है। इस रेसिपी में रेगुलर सूखी लज़ान्या शीट्स इस्तेमाल हुई हैं, जिन्हें पैकेट के समय से 1–2 मिनट कम उबालना चाहिए ताकि वे हल्की सख्त रहें और ओवन में पक जाएं। यदि आप नो-बॉयल (ओवन-रेडी) शीट्स ले रहे हैं, तो उन्हें न उबालें—बस परतों में 3–4 बड़े चम्मच अतिरिक्त सॉस या दूध डालें।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can I make vegetable lasagna without an oven (on a stovetop or in a kadhai)?',
      hi: 'क्या मैं बिना ओवन के गैस स्टोव या कड़ाही में वेजिटेबल लज़ान्या बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Assemble the lasagna in a smaller oven-safe metal or heatproof dish that fits inside a wide, heavy-bottomed kadhai or Dutch oven with a wire rack at the bottom. Preheat the covered empty kadhai on medium heat for 8–10 minutes, place the foil-covered lasagna dish on the rack, cover the kadhai tightly with a lid, and bake on medium-low heat for 25–30 minutes until bubbling, then uncover the dish for the final 5–8 minutes so the cheese melts thoroughly (note that stovetop cooking melts cheese nicely though it will not brown as deeply as an oven).',
      hi: 'जी हाँ। लज़ान्या को ऐसी छोटी हीटप्रूफ डिश में असेंबल करें जो चौड़ी भारी तले वाली कड़ाही में वायर रैक पर आसानी से आ जाए। खाली ढकी कड़ाही को 8–10 मिनट मध्यम आंच पर प्रीहीट करें, फॉयल से ढकी डिश रैक पर रखकर कड़ाही ढक दें और धीमी-मध्यम आंच पर 25–30 मिनट पकाएं। अंत में फॉयल हटाकर 5–8 मिनट पकाएं जब तक चीज़ अच्छे से पिघल न जाए।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'What vegetables are best for homemade vegetable lasagna?',
      hi: 'होममेड वेजिटेबल लज़ान्या के लिए कौन-सी सब्ज़ियां सबसे अच्छी रहती हैं?',
    },
    answer: {
      en: 'This recipe uses zucchini, red and yellow bell peppers, button mushrooms, finely diced carrots, fresh baby spinach, and yellow onion (in the tomato sauce). These cook down quickly, hold pleasant texture during baking, and bring balanced sweetness, earthy savouriness, and colour. You can also swap in small broccoli florets or sweet corn as long as any watery vegetables are sautéed dry first.',
      hi: 'इस रेसिपी में ज़ुकिनी, लाल-पीली शिमला मिर्च, बटन मशरूम, बारीक कटी गाजर, ताज़ा बेबी पालक और प्याज़ (टमाटर सॉस में) इस्तेमाल किए गए हैं। ये जल्दी पकते हैं और बढ़िया स्वाद व रंग देते हैं। आप चाहें तो बारीक ब्रोकली या स्वीट कॉर्न भी डाल सकते हैं—बस नमी वाली सब्ज़ियों को पहले सूखा भून लें।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Can I make vegetable lasagna without ricotta cheese? (What can I use instead?)',
      hi: 'क्या मैं बिना रिकोटा चीज़ के वेजिटेबल लज़ान्या बना सकता/सकती हूँ? (इसकी जगह क्या इस्तेमाल करें?)',
    },
    answer: {
      en: 'Yes—this recipe is intentionally made without ricotta cheese. Instead, it uses a smooth, homemade creamy white sauce (béchamel) made from butter, all-purpose flour, warm milk, and a pinch of nutmeg, paired with freshly grated mozzarella and cheddar. Homemade white sauce is budget-friendly, easy to find everywhere, and keeps every layer luscious and creamy.',
      hi: 'हाँ—यह रेसिपी खास तौर पर बिना रिकोटा चीज़ के ही बनाई गई है। रिकोटा की जगह इसमें मक्खन, मैदा, दूध और चुटकी भर जायफल से बनी क्रीमी होममेड व्हाइट सॉस (बेशामेल) और ताज़ा कद्दूकस मोज़रेला व चेडर चीज़ इस्तेमाल हुआ है, जो हर परत को बेहद मखमली बनाता है।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'Which cheese is best for a cheesy vegetable lasagna?',
      hi: 'चीज़ी वेजिटेबल लज़ान्या के लिए कौन-सा चीज़ सबसे अच्छा होता है?',
    },
    answer: {
      en: 'A combination of freshly grated block mozzarella and block cheddar (or a vegetarian Parmesan-style hard cheese) gives the best balance: mozzarella delivers that soft, stretchy melt while cheddar adds rich savoury flavour and golden browning on top. Always grate block cheese fresh rather than using bagged pre-shredded cheese, which contains anti-caking starch that stops it from melting smoothly.',
      hi: 'ताज़ा कद्दूकस ब्लॉक मोज़रेला और ब्लॉक चेडर (या वेजिटेरियन हार्ड चीज़) का संयोजन सबसे बेहतरीन रहता है—मोज़रेला मुलायम स्ट्रेच देता है और चेडर गहरा स्वाद व सुनहरा रंग लाता है। हमेशा ब्लॉक चीज़ खुद कद्दूकस करें क्योंकि पैकेट वाले कद्दूकस चीज़ में स्टार्च होता है जो उसे चिकना पिघलने से रोकता है।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'What is the correct order to layer vegetable lasagna?',
      hi: 'वेजिटेबल लज़ान्या की परतें (लेयरिंग) लगाने का सही क्रम क्या है?',
    },
    answer: {
      en: 'Start with a thin layer of tomato sauce on the bottom of the baking dish so sheets do not stick. Next layer: par-boiled lasagna sheets → sautéed vegetables → tomato sauce → creamy white sauce → freshly grated cheese. Repeat that full layer once more, then place the final top layer of lasagna sheets and finish generously with the remaining tomato sauce, white sauce, and mozzarella-cheddar cheese.',
      hi: 'सबसे पहले बेकिंग डिश के तले पर पतली टमाटर सॉस फैलाएं। उसके बाद: लज़ान्या शीट्स → भुनी सब्ज़ियां → टमाटर सॉस → क्रीमी व्हाइट सॉस → कद्दूकस चीज़। इसी क्रम को एक बार फिर दोहराएं, फिर आखिरी परत की शीट्स रखकर ऊपर बची हुई टमाटर सॉस, व्हाइट सॉस और भरपूर चीज़ फैलाएं।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'How long does vegetable lasagna take to bake, and at what temperature?',
      hi: 'वेजिटेबल लज़ान्या को बेक होने में कितना समय लगता है और किस तापमान पर बेक करें?',
    },
    answer: {
      en: 'Bake in a preheated oven at 190°C (375°F) — or 175°C (350°F) in a fan-assisted oven — for a total of 35 minutes: bake tightly covered with aluminium foil for 25 minutes until hot and bubbling, then remove the foil and bake uncovered for the final 10 minutes until the cheese top turns golden brown.',
      hi: 'प्रीहीट किए हुए ओवन में 190°C (375°F) — फैन ओवन में 175°C (350°F) — पर कुल 35 मिनट बेक करें: पहले 25 मिनट एल्युमीनियम फॉयल से ढककर बेक करें, फिर फॉयल हटाकर आखिरी 10 मिनट खुला बेक करें जब तक ऊपर का चीज़ सुनहरा भूरा न हो जाए।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'Can I assemble vegetable lasagna a day ahead and bake it the next day?',
      hi: 'क्या मैं वेजिटेबल लज़ान्या एक दिन पहले असेंबल करके अगले दिन बेक कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes, it works wonderfully as a make-ahead meal. Assemble the lasagna completely (allowing the cooked veggies and sauces to cool slightly first), cover tightly with foil, and refrigerate for up to 24 hours. Before baking, let the chilled dish sit on the counter for 20–30 minutes while the oven preheats to 190°C (375°F), and add 5–10 extra minutes to the covered baking stage so the centre heats through completely before uncovering for the final 10 minutes.',
      hi: 'हाँ, इसे एक दिन पहले आसानी से तैयार किया जा सकता है। सब्ज़ियां व सॉस हल्के ठंडे होने के बाद पूरी डिश असेंबल करें, फॉयल से कसकर ढकें और 24 घंटे तक फ्रिज में रखें। बेक करने से 20–30 मिनट पहले बाहर निकाल लें और 190°C (375°F) पर ढककर बेक करने के समय में 5–10 मिनट अतिरिक्त जोड़ें, फिर आखिरी 10 मिनट खुला सुनहरा करें।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'How do I store and reheat leftover vegetable lasagna without drying it out?',
      hi: 'बचे हुए वेजिटेबल लज़ान्या को कैसे स्टोर करें और बिना सुखाए दोबारा गर्म कैसे करें?',
    },
    answer: {
      en: 'Cool leftovers within 2 hours and refrigerate in a covered airtight container for up to 3–4 days. To reheat without drying out, place slices in a baking dish with 1–2 teaspoons of water or milk around the edges, cover tightly with foil, and warm at 175°C (350°F) for 15–20 minutes; or microwave individual slices covered loosely with a damp paper towel in 45–60 second bursts.',
      hi: 'बचे हुए लज़ान्या को 2 घंटे के भीतर ठंडा करके एयरटाइट कंटेनर में फ्रिज में 3–4 दिनों तक रखें। दोबारा गर्म करते समय डिश के किनारों पर 1–2 छोटे चम्मच पानी या दूध डालकर फॉयल से ढकें और 175°C (350°F) पर 15–20 मिनट गर्म करें; या माइक्रोवेव में हल्के गीले पेपर टॉवल से ढककर 45–60 सेकंड के अंतराल पर गर्म करें।',
    },
  },
  {
    id: 'faq-11',
    question: {
      en: 'Can I freeze homemade vegetable lasagna?',
      hi: 'क्या मैं होममेड वेजिटेबल लज़ान्या को फ्रीज़ कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Both cooled baked slices and an unbaked assembled lasagna freeze well for up to 2–3 months when wrapped tightly in plastic wrap followed by heavy-duty aluminium foil. Thaw overnight in the refrigerator before reheating or baking until hot and bubbling all the way to the centre.',
      hi: 'जी हाँ। ठंडे किए हुए बेक्ड स्लाइस या असेंबल की हुई कच्ची लज़ान्या डिश दोनों को प्लास्टिक रैप और भारी एल्युमीनियम फॉयल में कसकर लपेटकर 2–3 महीने तक फ्रीज़ किया जा सकता है। गर्म या बेक करने से पहले रातभर फ्रिज में पिघला लें।',
    },
  },
  {
    id: 'faq-12',
    question: {
      en: "How long should vegetable lasagna rest after baking so it doesn't fall apart when sliced?",
      hi: 'बेक होने के बाद वेजिटेबल लज़ान्या को कितनी देर रेस्ट देना चाहिए ताकि काटते समय टूटे नहीं?',
    },
    answer: {
      en: 'Let the vegetable lasagna rest undisturbed at room temperature for 15–20 minutes after taking it out of the oven. During this rest, the bubbling tomato sauce, creamy white sauce, and melted cheese settle and thicken slightly so every square lifts cleanly with distinct layers intact.',
      hi: 'ओवन से निकालने के बाद वेजिटेबल लज़ान्या को कमरे के तापमान पर 15–20 मिनट बिना छेड़े रेस्ट करने दें। इस दौरान टमाटर सॉस, व्हाइट सॉस और पिघला चीज़ अच्छी तरह सेट हो जाते हैं और हर टुकड़ा बिना बिखरे साफ-सुथरा बाहर निकलता है।',
    },
  },
];

export interface VegetableLasagnaRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const RELATED_BAKERY_SLUGS = [
  'flaky-butter-croissants',
  'tropical-sunrise-mocktail',
  'mango-cream-dessert-cups',
] as const;

const RELATED_HINDI_MAP: Record<string, {title: string; category: string; summary: string}> = {
  'flaky-butter-croissants': {
    title: 'फ्लेकी बटर क्रोइसैंट्स',
    category: 'ब्रेड और बेकिंग',
    summary: 'सुनहरी और परतदार होममेड बटर क्रोइसैंट्स जो सूप या ब्रंच के साथ शानदार लगते हैं।',
  },
  'tropical-sunrise-mocktail': {
    title: 'ट्रॉपिकल सनराइज मॉकटेल',
    category: 'ड्रिंक्स और स्मूदी',
    summary: 'ताज़े सिट्रस और फलों से बना रंगीन, ठंडा मॉकटेल जो वीकेंड लंच के साथ खूब जंचता है।',
  },
  'mango-cream-dessert-cups': {
    title: 'नो-बेक मैंगो क्रीम डेज़र्ट कप्स',
    category: 'नो-बेक डेज़र्ट',
    summary: 'लंच या डिनर के बाद झटपट परोसने के लिए क्रीमी और ताज़गी भरा आम का डेज़र्ट।',
  },
};

export const VEGETABLE_LASAGNA_RELATED: VegetableLasagnaRelatedItem[] = [
  {
    title: {
      en: PUNJABI_RAJMA_META.title,
      hi: PUNJABI_RAJMA_META.titleHi,
    },
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    categoryLabel: {
      en: 'Indian Lunch Recipes',
      hi: 'इंडियन लंच रेसिपीज़',
    },
    timeLabel: {
      en: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} mins active`,
      hi: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} मिनट`,
    },
    difficultyLabel: {
      en: PUNJABI_RAJMA_META.difficulty,
      hi: PUNJABI_RAJMA_META.difficultyHi,
    },
    summary: {
      en: PUNJABI_RAJMA_META.shortSummary,
      hi: PUNJABI_RAJMA_META.shortSummaryHi,
    },
  },
  {
    title: {
      en: CLOUD_SOFT_IDLI_META.title,
      hi: CLOUD_SOFT_IDLI_META.titleHi,
    },
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    categoryLabel: {
      en: 'South Indian Breakfast',
      hi: 'साउथ इंडियन ब्रेकफास्ट',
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
    const totalMins = found ? found.prepMinutes + found.cookMinutes : 20;
    return {
      title: {
        en: found?.title ?? slug,
        hi: hiInfo?.title ?? found?.title ?? slug,
      },
      path: `/recipes/${slug}`,
      image: found?.image ?? VEGETABLE_LASAGNA_IMAGES.hero,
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
 * Catalog entry used by RECIPES so this article appears cleanly inside:
 * - Lunch Recipes (/recipes/category/lunch)
 * - Vegetarian Lunch Recipes (/recipes/category/lunch/vegetarian-lunch-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 * Strictly NOT placed under Indian Lunch, Breakfast, or Dinner.
 */
export const VEGETABLE_LASAGNA_CATALOG_RECIPE: Recipe = {
  slug: VEGETABLE_LASAGNA_SLUG,
  customPath: VEGETABLE_LASAGNA_PATH,
  title: VEGETABLE_LASAGNA_META.title,
  summary: VEGETABLE_LASAGNA_META.shortSummary,
  intro: VEGETABLE_LASAGNA_ABOUT.body.en,
  image: VEGETABLE_LASAGNA_IMAGES.hero,
  imageAlt: VEGETABLE_LASAGNA_META.heroAlt,
  author: VEGETABLE_LASAGNA_META.authorName,
  publishedAt: VEGETABLE_LASAGNA_META.publishedDate,
  prepMinutes: VEGETABLE_LASAGNA_META.prepMinutes,
  cookMinutes: VEGETABLE_LASAGNA_META.cookMinutes,
  servings: VEGETABLE_LASAGNA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'Italian',
  foodType: 'Lunch',
  keywords: [
    VEGETABLE_LASAGNA_META.primaryKeyword,
    ...VEGETABLE_LASAGNA_META.secondaryKeywords,
    'vegetarian lunch recipes',
    'lunch recipes',
  ],
  dietary: ['Vegetarian'],
  categories: ['lunch', 'vegetarian'],
  ingredients: VEGETABLE_LASAGNA_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: VEGETABLE_LASAGNA_STEPS.map((s) => s.instruction.en),
  cookingTips: VEGETABLE_LASAGNA_TIPS_SECTION.items.map(
    (t) => `${t.heading.en}: ${t.body.en}`,
  ),
  substitutions: [
    'Use oven-ready (no-boil) lasagna sheets by skipping boiling and adding 3–4 tablespoons of extra tomato sauce or milk across the layers.',
    'Swap cheddar for vegetarian Parmesan-style hard cheese if preferred.',
  ],
  storage: VEGETABLE_LASAGNA_STORAGE.points.map((p) => p.body.en).join(' '),
  servingSuggestions: VEGETABLE_LASAGNA_SERVING.intro.en,
  nutrition: {
    calories: calculateVegetableLasagnaNutrition(VEGETABLE_LASAGNA_META.baseServings).perServing
      .calories,
    proteinG: calculateVegetableLasagnaNutrition(VEGETABLE_LASAGNA_META.baseServings).perServing
      .proteinG,
    carbsG: calculateVegetableLasagnaNutrition(VEGETABLE_LASAGNA_META.baseServings).perServing
      .carbsG,
    fatG: calculateVegetableLasagnaNutrition(VEGETABLE_LASAGNA_META.baseServings).perServing.fatG,
    fibreG: calculateVegetableLasagnaNutrition(VEGETABLE_LASAGNA_META.baseServings).perServing
      .fibreG,
  },
  faqs: VEGETABLE_LASAGNA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};
