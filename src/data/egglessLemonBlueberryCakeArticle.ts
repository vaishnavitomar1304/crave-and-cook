export const EGGLESS_LEMON_BLUEBERRY_SLUG = 'eggless-lemon-blueberry-cake';
export const EGGLESS_LEMON_BLUEBERRY_PATH = `/recipes/category/cakes-baking/fruit-cakes/${EGGLESS_LEMON_BLUEBERRY_SLUG}`;

export interface EgglessLemonBlueberryQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export type EgglessLemonBlueberryIngredientGroup = 'Cake' | 'Lemon Glaze';

export interface EgglessLemonBlueberryIngredient {
  id: string;
  group: EgglessLemonBlueberryIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml';
  cupEquivalent?: number;
  cupUnitLabel?: string;
  note?: string;
  optional?: boolean;
  schemaLine: string;
}

export interface EgglessLemonBlueberryConverterDensity {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export interface EgglessLemonBlueberryEquipmentItem {
  name: string;
  note?: string;
  iconKey: 'pan' | 'bowls' | 'whisk' | 'scale' | 'sieve' | 'spatula' | 'zester' | 'rack';
}

export interface EgglessLemonBlueberryStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  image: string;
  imageAlt: string;
}

export interface EgglessLemonBlueberryFaq {
  id: string;
  question: string;
  answer: string;
}

export interface EgglessLemonBlueberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

export interface EgglessLemonBlueberryNutritionValues {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export const EGGLESS_LEMON_BLUEBERRY_IMAGES = {
  hero: '/src/assets/images/eggless_lemon_blueberry_hero_1798341456944.jpg',
  ingredients: '/src/assets/images/eggless-lemon-blueberry-ingredients.webp',
  steps: [
    '/src/assets/images/eggless-lemon-blueberry-step-01.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-02.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-03.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-04.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-05.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-06.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-07.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-08.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-09.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-10.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-11.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-12.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-13.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-14.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-15.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-16.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-17.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-18.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-19.webp',
    '/src/assets/images/eggless-lemon-blueberry-step-20.webp',
  ],
  glazePrep: '/src/assets/images/eggless-lemon-blueberry-glaze-prep.webp',
  glazeApply: '/src/assets/images/eggless_lemon_blueberry_glaze_apply_1798341464412.jpg',
} as const;

export const EGGLESS_LEMON_BLUEBERRY_META = {
  title: 'Eggless Lemon Blueberry Cake Recipe – Fresh Blueberries & Homemade Lemon Glaze',
  seoTitle:
    'Eggless Lemon Blueberry Cake Recipe – Fresh Blueberries & Homemade Lemon Glaze | CRAVE & COOK',
  metaDescription:
    'Bake a soft, moist Eggless Lemon Blueberry Cake from scratch with juicy fresh blueberries, fragrant lemon zest, strained lemon juice, yogurt, and a glossy homemade lemon glaze.',
  shortSummary:
    'A soft, moist homemade Eggless Lemon Blueberry Cake baked from scratch in one 8-inch round pan with fragrant fresh lemon zest, bright lemon juice, plain yogurt, juicy fresh blueberries, and a glossy homemade lemon glaze—100% egg-free.',
  primaryKeyword: 'Eggless Lemon Blueberry Cake',
  secondaryKeywords: [
    'Eggless Lemon Blueberry Cake Recipe',
    'Lemon Blueberry Cake',
    'Eggless Blueberry Cake',
    'Fresh Blueberry Cake',
    'Lemon Blueberry Loaf Cake',
    'Homemade Lemon Glaze',
    'Soft Eggless Lemon Cake',
    'Lemon Blueberry Cake from Scratch',
    'Eggless Lemon Cake with Blueberries',
    'Moist Blueberry Lemon Cake',
  ],
  parentCategorySlug: 'cakes-baking',
  parentCategoryName: 'Cake Recipes',
  subcategorySlug: 'fruit-cakes',
  subcategoryName: 'Fruit Cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  prepMinutes: 20,
  cookMinutes: 42,
  coolingMinutes: 55,
  totalMinutes: 62,
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy' as const,
  cuisine: 'International Home Baking',
  dietLabel: 'Vegetarian · 100% Eggless',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan, greased and lined with parchment paper',
  tags: [
    'Eggless Lemon Blueberry Cake',
    'Fresh Blueberries',
    'Homemade Lemon Glaze',
    'Fruit Cakes',
    'Eggless Cake',
    'Lemon Blueberry Cake',
  ],
  heroAlt:
    'Single-layer 8-inch round homemade Eggless Lemon Blueberry Cake finished with glossy homemade lemon glaze, fresh blueberries, and lemon zest beside a plated slice revealing a soft, tender crumb studded with juicy blueberries',
  ingredientsAlt:
    'Overhead flat-lay of measured Eggless Lemon Blueberry Cake ingredients on white marble: all-purpose flour, granulated sugar, fresh blueberries, bright yellow lemons, plain thick yogurt, milk, finely grated lemon zest, fresh lemon juice, neutral oil, baking powder, baking soda, salt, and vanilla extract with zero eggs',
};

// EXACTLY FIVE COMPACT QUICK JUMP OPTIONS
export const EGGLESS_LEMON_BLUEBERRY_QUICK_JUMP: EgglessLemonBlueberryQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {
    label: 'Nutrition & Calorie Calculator',
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

// BALANCED 10-SLICE FORMULA (100% EGGLESS, SINGLE 8-INCH ROUND CAKE + HOMEMADE LEMON GLAZE)
export const EGGLESS_LEMON_BLUEBERRY_INGREDIENTS: EgglessLemonBlueberryIngredient[] = [
  {
    id: 'all-purpose-flour',
    group: 'Cake',
    name: 'All-purpose flour (plain flour)',
    baseAmount: 220,
    unit: 'g',
    cupEquivalent: 1.75,
    cupUnitLabel: 'cups',
    note: 'Reserve 1 tbsp (8 g) from this measured flour to lightly dust the dry blueberries before folding.',
    schemaLine: '220 g (1 3/4 cups) all-purpose flour, with 1 tbsp reserved for blueberries',
  },
  {
    id: 'granulated-sugar',
    group: 'Cake',
    name: 'Granulated white sugar',
    baseAmount: 150,
    unit: 'g',
    cupEquivalent: 0.75,
    cupUnitLabel: 'cup',
    note: 'Balances tart lemon juice and sweet berries while keeping the egg-free crumb tender.',
    schemaLine: '150 g (3/4 cup) granulated white sugar',
  },
  {
    id: 'fresh-blueberries',
    group: 'Cake',
    name: 'Fresh blueberries (washed and patted completely dry)',
    baseAmount: 150,
    unit: 'g',
    cupEquivalent: 1,
    cupUnitLabel: 'cup',
    note: 'Or use 150 g frozen blueberries straight from the freezer without thawing to reduce juice bleeding.',
    schemaLine: '150 g (1 cup) fresh blueberries, washed and patted dry',
  },
  {
    id: 'lemon-zest',
    group: 'Cake',
    name: 'Finely grated fresh lemon zest',
    baseAmount: 10,
    unit: 'g',
    cupEquivalent: 2,
    cupUnitLabel: 'tbsp',
    note: 'From about 2 medium fresh lemons; grate only the bright yellow outer peel and avoid the bitter white pith.',
    schemaLine: '10 g (2 tbsp) finely grated fresh lemon zest',
  },
  {
    id: 'fresh-lemon-juice',
    group: 'Cake',
    name: 'Freshly squeezed, strained lemon juice',
    baseAmount: 45,
    unit: 'ml',
    cupEquivalent: 3,
    cupUnitLabel: 'tbsp',
    note: 'Strained to remove seeds and pulp; provides clean citrus acidity and lift with baking soda.',
    schemaLine: '45 ml (3 tbsp) freshly squeezed, strained lemon juice',
  },
  {
    id: 'plain-yogurt',
    group: 'Cake',
    name: 'Room-temperature plain thick yogurt (curd)',
    baseAmount: 120,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'cup',
    note: 'Adds moisture, tender structure, and gentle acidity that helps the eggless batter suspend blueberries.',
    schemaLine: '120 g (1/2 cup) room-temperature plain thick yogurt',
  },
  {
    id: 'whole-milk',
    group: 'Cake',
    name: 'Room-temperature whole milk',
    baseAmount: 80,
    unit: 'ml',
    cupEquivalent: 0.333,
    cupUnitLabel: 'cup',
    note: 'Loosens the yogurt batter to a thick, smooth ribboning consistency.',
    schemaLine: '80 ml (1/3 cup) room-temperature whole milk',
  },
  {
    id: 'vegetable-oil',
    group: 'Cake',
    name: 'Neutral vegetable oil (sunflower or canola)',
    baseAmount: 90,
    unit: 'ml',
    cupEquivalent: 0.375,
    cupUnitLabel: 'cup',
    note: 'About ⅓ cup + 1 tbsp (~83 g). Keeps the crumb soft and moist even when chilled.',
    schemaLine: '90 ml (1/3 cup + 1 tbsp) neutral vegetable oil',
  },
  {
    id: 'baking-powder',
    group: 'Cake',
    name: 'Fresh double-acting baking powder',
    baseAmount: 8,
    unit: 'g',
    cupEquivalent: 2,
    cupUnitLabel: 'tsp',
    note: 'Primary eggless leavener—verify freshness for an even, tall rise.',
    schemaLine: '8 g (2 tsp) fresh double-acting baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Cake',
    name: 'Baking soda (bicarbonate of soda)',
    baseAmount: 2.5,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'tsp',
    note: 'Reacts with plain yogurt and fresh lemon juice for a light, tender crumb.',
    schemaLine: '2.5 g (1/2 tsp) baking soda',
  },
  {
    id: 'fine-salt',
    group: 'Cake',
    name: 'Fine sea salt',
    baseAmount: 2,
    unit: 'g',
    cupEquivalent: 0.25,
    cupUnitLabel: 'tsp',
    note: 'Sharpens the bright lemon flavor and sweet berry notes.',
    schemaLine: '2 g (1/4 tsp) fine sea salt',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake',
    name: 'Pure vanilla extract',
    baseAmount: 5,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tsp',
    note: 'Softens citrus sharpness with a subtle bakery warmth.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract',
  },
  // Homemade Lemon Glaze Group
  {
    id: 'glaze-icing-sugar',
    group: 'Lemon Glaze',
    name: 'Sifted icing sugar (powdered / confectioners’ sugar)',
    baseAmount: 110,
    unit: 'g',
    cupEquivalent: 0.917,
    cupUnitLabel: 'cup',
    note: 'About ¾ cup + 2 tbsp; sift thoroughly before mixing so the lemon glaze is silky and lump-free.',
    schemaLine: '110 g (3/4 cup + 2 tbsp) sifted icing sugar for lemon glaze',
  },
  {
    id: 'glaze-lemon-juice',
    group: 'Lemon Glaze',
    name: 'Freshly squeezed, strained lemon juice (for glaze)',
    baseAmount: 20,
    unit: 'ml',
    cupEquivalent: 1.333,
    cupUnitLabel: 'tbsp',
    note: 'Start with 1 tbsp (15 ml) and add remaining juice a few drops at a time until thick yet pourable.',
    schemaLine: '20 ml (1 1/3 tbsp) fresh strained lemon juice for lemon glaze',
  },
  {
    id: 'glaze-lemon-zest',
    group: 'Lemon Glaze',
    name: 'Finely grated fresh lemon zest (for garnish)',
    baseAmount: 2,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'tsp',
    note: 'Optional sprinkle over the freshly drizzled glaze along with a few fresh blueberries.',
    optional: true,
    schemaLine: '2 g (1/2 tsp) finely grated fresh lemon zest for optional garnish',
  },
];

// INGREDIENT-SPECIFIC BAKING DENSITIES (10 ESSENTIAL BAKING INGREDIENTS)
export const EGGLESS_LEMON_BLUEBERRY_CONVERTER_INGREDIENTS: EgglessLemonBlueberryConverterDensity[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-purpose flour',
    gramsPerCup: 125,
    note: 'Spoon-and-level density (125 g per US cup). Scooping directly can pack up to 150 g.',
  },
  {
    id: 'whole-wheat-flour',
    label: 'Whole wheat flour',
    gramsPerCup: 130,
    note: 'Heavier than all-purpose flour (130 g per US cup) and absorbs noticeably more liquid.',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated sugar',
    gramsPerCup: 200,
    note: 'Standard fine white granulated sugar (200 g per US cup).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered sugar (sifted)',
    gramsPerCup: 120,
    note: 'Sifted icing / confectioners’ sugar (120 g per US cup).',
  },
  {
    id: 'butter',
    label: 'Butter',
    gramsPerCup: 227,
    note: '1 US cup = 2 sticks = 227 g (½ cup = 113.5 g).',
  },
  {
    id: 'milk',
    label: 'Milk',
    gramsPerCup: 244,
    note: 'Standard 240 ml US cup of whole milk weighs approximately 244 g.',
  },
  {
    id: 'oil',
    label: 'Oil (neutral vegetable oil)',
    gramsPerCup: 218,
    note: 'Vegetable oil is lighter than water (≈ 218 g per 240 ml US cup; 90 ml ≈ 83 g).',
  },
  {
    id: 'lemon-juice',
    label: 'Lemon juice (fresh strained)',
    gramsPerCup: 244,
    note: 'Freshly squeezed lemon juice (≈ 244 g per 240 ml US cup; 1 tbsp ≈ 15 ml).',
  },
  {
    id: 'blueberries',
    label: 'Blueberries (fresh whole)',
    gramsPerCup: 150,
    note: 'Fresh whole washed and dried blueberries average 145–150 g per US cup.',
  },
  {
    id: 'plain-yogurt',
    label: 'Plain yogurt',
    gramsPerCup: 245,
    note: 'Plain thick yogurt / curd averages 245 g per US cup (½ cup ≈ 120–122 g).',
  },
];

// COMPACT, VISUALLY MINIMAL EQUIPMENT NEEDED
export const EGGLESS_LEMON_BLUEBERRY_EQUIPMENT: EgglessLemonBlueberryEquipmentItem[] = [
  {name: '8-inch (20 cm) Round Cake Pan', note: 'Greased & bottom-lined with parchment', iconKey: 'pan'},
  {name: '2 Mixing Bowls', note: 'Large for batter, medium for dry mix', iconKey: 'bowls'},
  {name: 'Balloon Whisk', note: 'Blends wet ingredients & lemon glaze', iconKey: 'whisk'},
  {name: 'Digital Scale or Measuring Cups', note: 'Weighing gives the softest crumb', iconKey: 'scale'},
  {name: 'Fine-Mesh Sieve', note: 'Sifts flour, leaveners & icing sugar', iconKey: 'sieve'},
  {name: 'Silicone Spatula', note: 'Folds blueberries gently without crushing', iconKey: 'spatula'},
  {name: 'Fine Zester & Citrus Juicer', note: 'Grates yellow peel without white pith', iconKey: 'zester'},
  {name: 'Oven & Wire Cooling Rack', note: 'Preheated to 175°C / 350°F', iconKey: 'rack'},
];

// COMPLETE 20-STEP CHRONOLOGICAL VISUAL GUIDE (20 UNIQUE PHOTOGRAPHS)
export const EGGLESS_LEMON_BLUEBERRY_STEPS: EgglessLemonBlueberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Gather and Measure Ingredients',
    instruction:
      'Measure every cake and glaze ingredient on a digital kitchen scale before you start mixing, and bring the plain yogurt and milk to room temperature. Having everything measured prevents overmixing once the baking soda meets the lemon juice and yogurt.',
    tip: 'Weighing 220 g all-purpose flour and 150 g sugar gives far more consistent softness than scooping directly from the flour bag.',
    durationHint: '4 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[0],
    imageAlt:
      'Step 1: Hands weighing all-purpose flour on a digital kitchen scale beside bowls of fresh blueberries, bright yellow lemons, plain yogurt, and neutral oil on marble',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan & Oven Setup',
    title: 'Prepare the Cake Pan',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with a rack positioned in the center. Lightly grease an 8-inch (20 cm) round cake pan with neutral oil, press a cut circle of parchment paper neatly onto the base, and lightly grease the paper as well so the tender eggless cake lifts out cleanly.',
    durationHint: '3 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[1],
    imageAlt:
      'Step 2: Baker hands pressing a round circle of parchment paper smoothly into the bottom of a greased 8-inch silver round cake pan',
  },
  {
    stepNumber: 3,
    stageLabel: 'Berry Prep',
    title: 'Wash and Dry the Blueberries',
    instruction:
      'Rinse 150 g (1 cup) fresh blueberries gently in a colander under cool water, pick out any stems or bruised berries, and pat them completely dry on a clean linen kitchen towel or paper towels. Removing surface water prevents soggy pockets and helps reduce sinking.',
    tip: 'Using frozen blueberries instead? Keep them frozen straight from the freezer—do not rinse or thaw them.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[2],
    imageAlt:
      'Step 3: Fresh plump blueberries rinsed in a stainless steel colander and patted completely dry on a clean linen kitchen towel',
  },
  {
    stepNumber: 4,
    stageLabel: 'Citrus Prep',
    title: 'Prepare the Lemon Zest',
    instruction:
      'Wash and dry 2 fresh lemons thoroughly. Using a fine microplane or zester, grate only the bright yellow outer peel until you have 10 g (2 tbsp loosely packed) for the batter (plus ½ tsp extra for optional garnish). Rotate the lemon frequently so you never grate into the bitter white pith underneath.',
    tip: 'Always zest whole lemons before slicing them in half for juicing.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[3],
    imageAlt:
      'Step 4: Finely grating bright yellow lemon outer peel with a microplane grater into a small ceramic bowl while avoiding the white pith',
  },
  {
    stepNumber: 5,
    stageLabel: 'Citrus Prep',
    title: 'Extract Fresh Lemon Juice',
    instruction:
      'Slice the zested lemons in half and squeeze them on a citrus reamer or juicer. Pass the juice through a fine-mesh strainer to catch seeds and coarse pulp. Measure 45 ml (3 tbsp) for the cake batter and reserve 20 ml (1⅓ tbsp) separately for the homemade lemon glaze.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[4],
    imageAlt:
      'Step 5: Hands squeezing fresh halved yellow lemons on a clear glass citrus reamer with bright lemon juice collecting below',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Mixture',
    title: 'Prepare the Dry Ingredients',
    instruction:
      'Set aside 1 tbsp (8 g) from your measured 220 g all-purpose flour in a small dish for the blueberries. Sift the remaining 212 g all-purpose flour together with 8 g (2 tsp) fresh baking powder, 2.5 g (½ tsp) baking soda, and 2 g (¼ tsp) fine sea salt into a medium mixing bowl to aerate the flour and break up any leavening lumps.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[5],
    imageAlt:
      'Step 6: Sifting all-purpose flour, baking powder, baking soda, and fine salt through a stainless steel mesh sieve into a white bowl',
  },
  {
    stepNumber: 7,
    stageLabel: 'Wet Mixture',
    title: 'Mix the Wet Ingredients',
    instruction:
      'In a large mixing bowl, combine 150 g (¾ cup) granulated sugar, 120 g (½ cup) room-temperature plain thick yogurt, 80 ml (⅓ cup) room-temperature milk, 90 ml (⅓ cup + 1 tbsp) neutral vegetable oil, and 5 ml (1 tsp) pure vanilla extract. Whisk briskly for 45 to 60 seconds until creamy, smooth, and well emulsified.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[6],
    imageAlt:
      'Step 7: Balloon whisk blending granulated sugar, thick plain yogurt, milk, neutral oil, and vanilla extract in a white ceramic bowl',
  },
  {
    stepNumber: 8,
    stageLabel: 'Citrus Infusion',
    title: 'Add Lemon Zest and Juice',
    instruction:
      'Add the 10 g (2 tbsp) finely grated fresh lemon zest and pour in the 45 ml (3 tbsp) strained fresh lemon juice. Whisk gently for 10 to 15 seconds until evenly dispersed—combining lemon zest with the oil and yogurt carries vibrant natural citrus fragrance throughout the baked crumb.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[7],
    imageAlt:
      'Step 8: Adding bright yellow grated lemon zest and pouring fresh strained lemon juice into the creamy wet cake mixture',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mixing Batter',
    title: 'Combine Wet and Dry Mixtures',
    instruction:
      'Add the sifted dry ingredients to the lemon wet mixture in two additions. Using a silicone spatula, gently cut and fold from the bottom of the bowl just until no dry flour pockets remain. Stop mixing immediately as soon as the batter comes together.',
    tip: 'Overmixing develops gluten and makes eggless lemon blueberry cake dense instead of light and fluffy.',
    durationHint: '1–2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[8],
    imageAlt:
      'Step 9: Silicone spatula gently folding sifted dry flour ingredients into the creamy lemon wet mixture inside a white ceramic bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'Batter Check',
    title: 'Check the Cake Batter',
    instruction:
      'Lift the spatula above the bowl to check the consistency: the finished lemon cake batter should look pale creamy yellow, lightly speckled with fresh lemon zest, smooth and lump-free, and fall slowly in a thick velvety ribbon. A slightly thick, structured batter helps keep blueberries suspended during baking.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[9],
    imageAlt:
      'Step 10: Lifting a silicone spatula to check the smooth, thick, velvety ribboning pale-yellow lemon cake batter speckled with zest',
  },
  {
    stepNumber: 11,
    stageLabel: 'Berry Coating',
    title: 'Prepare the Blueberries',
    instruction:
      'Place the completely dry fresh blueberries in a small bowl and toss them lightly with the reserved 1 tbsp (8 g) all-purpose flour until barely dusted. Shake off any excess loose flour so it does not leave dry streaks in the batter.',
    tip: 'A light flour dusting absorbs tiny traces of surface moisture, though proper thick batter consistency is what helps most against sinking.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[10],
    imageAlt:
      'Step 11: Dry fresh blueberries lightly dusted with a thin coat of all-purpose flour inside a small ceramic bowl',
  },
  {
    stepNumber: 12,
    stageLabel: 'Folding Berries',
    title: 'Fold Blueberries into the Batter',
    instruction:
      'Scatter the lightly floured blueberries over the lemon cake batter (optionally reserving 10 to 12 berries to dot across the very top). Use a silicone spatula to make 5 or 6 slow, gentle folding turns from the bottom up—just enough to distribute the berries evenly without crushing skins or streaking the batter purple.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[11],
    imageAlt:
      'Step 12: Silicone spatula gently folding lightly floured fresh blueberries into the pale-yellow lemon cake batter',
  },
  {
    stepNumber: 13,
    stageLabel: 'Panning',
    title: 'Transfer Batter into the Pan',
    instruction:
      'Immediately transfer the blueberry-studded batter into your prepared 8-inch (20 cm) parchment-lined round cake pan, scraping every bit cleanly from the mixing bowl with your silicone spatula so baking begins while the leaveners are freshly activated.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[12],
    imageAlt:
      'Step 13: Pouring blueberry-studded pale-yellow eggless lemon cake batter from a ceramic bowl into a parchment-lined 8-inch round pan',
  },
  {
    stepNumber: 14,
    stageLabel: 'Panning',
    title: 'Level the Batter',
    instruction:
      'Smooth the surface lightly with a small offset spatula or the back of a spoon so the cake bakes evenly, then gently tap the pan once on the worktop to release large air pockets. Dot any reserved blueberries gently across the top surface if desired.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[13],
    imageAlt:
      'Step 14: Smoothing and leveling the blueberry lemon cake batter evenly inside the 8-inch round cake pan with an offset spatula',
  },
  {
    stepNumber: 15,
    stageLabel: 'Baking',
    title: 'Bake the Cake',
    instruction:
      'Place the pan on the center rack of the preheated 175°C (155°C fan / 350°F) oven and bake for 38 to 44 minutes until well risen, golden around the edges, and lightly golden across the top. Avoid opening the oven door during the first 28 minutes so the eggless center does not dip.',
    tip: 'If the top browns earlier than 38 minutes in a hot oven, tent loosely with foil for the final few minutes while the center finishes baking.',
    durationHint: '38–44 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[14],
    imageAlt:
      'Step 15: The 8-inch round eggless lemon blueberry cake baking golden-brown on the center rack of a warm preheated oven',
  },
  {
    stepNumber: 16,
    stageLabel: 'Doneness Test',
    title: 'Check Doneness',
    instruction:
      'At 38 minutes, insert a thin wooden toothpick into the center of the cake—choosing a spot between berries where possible. The cake is done when the toothpick emerges clean or with just a couple of dry crumbs (no wet batter; a tiny purple smear from a burst berry is normal) and the top springs back gently to a light touch.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[15],
    imageAlt:
      'Step 16: Inserting a thin wooden toothpick into the center of the freshly baked golden 8-inch lemon blueberry cake to check doneness',
  },
  {
    stepNumber: 17,
    stageLabel: 'Cooling',
    title: 'Cool the Cake',
    instruction:
      'Let the baked cake rest in its pan on a wire rack for 10 minutes so the tender berry-studded eggless crumb firms up. Run a thin offset spatula around the rim, invert gently, peel away the parchment circle, and turn upright onto the wire rack to cool completely for 45 minutes before glazing.',
    tip: 'Never pour lemon glaze onto a warm cake—residual heat melts icing sugar straight into a runny syrup.',
    durationHint: '55 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[16],
    imageAlt:
      'Step 17: Freshly baked golden 8-inch round eggless lemon blueberry cake cooling upright on a black wire cooling rack',
  },
  {
    stepNumber: 18,
    stageLabel: 'Glaze Prep',
    title: 'Prepare the Lemon Glaze',
    instruction:
      'Once the cake is completely cool, place 110 g (¾ cup + 2 tbsp) sifted icing sugar into a small mixing bowl. Add 1 tbsp (15 ml) fresh strained lemon juice and whisk smoothly, then add extra lemon juice a few drops at a time (up to 20 ml / 1⅓ tbsp total) until thick, glossy, and slowly pourable.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[17],
    imageAlt:
      'Step 18: Whisking sifted white icing sugar with fresh strained lemon juice in a small ceramic bowl until smooth and glossy',
  },
  {
    stepNumber: 19,
    stageLabel: 'Glazing',
    title: 'Apply Lemon Glaze',
    instruction:
      'Slide a sheet of parchment paper under the wire rack to catch drips. Spoon or drizzle the homemade lemon glaze slowly over the top center of the completely cooled cake, nudging it gently toward the rim so natural glossy drips fall down the golden sides. Garnish with optional lemon zest and a few fresh blueberries, then allow 20 to 30 minutes to set.',
    durationHint: '20–30 mins to set',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[18],
    imageAlt:
      'Step 19: Spooning glossy homemade lemon glaze slowly over the cooled 8-inch round lemon blueberry cake on a wire rack lined with parchment',
  },
  {
    stepNumber: 20,
    stageLabel: 'Serving',
    title: 'Slice and Serve',
    instruction:
      'Transfer the glazed Eggless Lemon Blueberry Cake to a clean serving plate or cake stand. Use a sharp serrated knife to slice 10 neat wedges, wiping the blade between slices for clean edges, and serve at room temperature to enjoy the bright lemon glaze and juicy blueberry crumb.',
    durationHint: 'Ready to serve',
    image: EGGLESS_LEMON_BLUEBERRY_IMAGES.steps[19],
    imageAlt:
      'Step 20: Lifting a freshly cut triangular slice of glazed Eggless Lemon Blueberry Cake onto a white dessert plate showing juicy blueberries in a soft golden crumb',
  },
];

// CONCISE HOMEMADE LEMON GLAZE SECTION WITH 2 SEPARATE MATCHING PHOTOGRAPHS
export const EGGLESS_LEMON_BLUEBERRY_GLAZE_GUIDE = {
  ingredientsSummary:
    '110 g (¾ cup + 2 tbsp) sifted icing sugar + 15–20 ml (1–1⅓ tbsp) freshly squeezed, strained lemon juice + optional ½ tsp finely grated lemon zest and a few fresh blueberries for garnish.',
  mixingNote:
    'Sift the icing sugar first to remove every lump. Whisk in 1 tablespoon of strained fresh lemon juice, then add remaining juice literally a few drops at a time—icing sugar thins out quickly. If the glaze gets too runny, whisk in 1 extra tablespoon of sifted icing sugar.',
  consistencyNote:
    'Aim for a smooth, bright white, opaque ribbon similar to cool honey: thick enough to coat the back of a spoon and cling softly to the top of the cake, yet fluid enough to form clean drips along the edge.',
  applicationAndSettingNote:
    'Always wait until the cake is completely cool to the touch. Drizzle the glaze slowly over the top center while the cake rests on a wire rack over parchment, scatter optional lemon zest and fresh blueberries while still wet so they adhere, and let set uncovered for 20–30 minutes before slicing.',
  photos: [
    {
      id: 'glaze-prep',
      title: '1. Mixing Smooth Homemade Lemon Glaze',
      image: EGGLESS_LEMON_BLUEBERRY_IMAGES.glazePrep,
      alt: 'Overhead photo of sifted powdered sugar, halved bright yellow fresh lemons, strained lemon juice, and a ceramic bowl of smoothly mixed glossy lemon glaze',
      caption:
        'Sifted icing sugar whisked gradually with fresh strained lemon juice creates a silky, lump-free, zesty glaze in two minutes.',
    },
    {
      id: 'glaze-apply',
      title: '2. Drizzling Lemon Glaze Over the Cooled Cake',
      image: EGGLESS_LEMON_BLUEBERRY_IMAGES.glazeApply,
      alt: 'Close-up pouring glossy white homemade lemon glaze from a small white ceramic pitcher over a completely cooled 8-inch round Eggless Lemon Blueberry Cake on a wire rack',
      caption:
        'Pour gently over the completely cooled cake so glossy lemon glaze coats the top and drapes naturally down the sides.',
    },
  ],
};

// SHORT IMPORTANT TIPS (9 CONCISE TIPS)
export const EGGLESS_LEMON_BLUEBERRY_TIPS = [
  {
    title: 'Use Fresh Lemons for Zest & Juice',
    detail:
      'Freshly grated lemon peel oils supply bright citrus aroma that bottled juice alone cannot replicate.',
  },
  {
    title: 'Avoid the Bitter White Pith',
    detail:
      'Grate only the thin bright yellow outer skin of washed lemons; stopping before the white pith keeps the flavor clean and fresh.',
  },
  {
    title: 'Dry Fresh Blueberries Thoroughly',
    detail:
      'Pat washed berries completely dry before lightly dusting with 1 tbsp flour so excess water does not weigh them down or make damp pockets.',
  },
  {
    title: 'Use Frozen Blueberries Straight from the Freezer',
    detail:
      'If substituting frozen berries, do not thaw or rinse them first—fold them in frozen at the very end to limit purple streaking.',
  },
  {
    title: 'Weigh Flour & Measure Accurately',
    detail:
      'Using a digital scale (220 g flour) prevents heavy, dense eggless cakes caused by packed measuring cups.',
  },
  {
    title: 'Fold Gently — Never Overmix',
    detail:
      'Once flour enters the bowl, fold only until smooth, then fold in blueberries in 5–6 gentle turns so berries stay whole and the crumb stays fluffy.',
  },
  {
    title: 'Check Leavening Freshness',
    detail:
      'Egg-free cakes rely completely on active baking powder and baking soda; replace old tins for reliable lift.',
  },
  {
    title: 'Test the Center Properly Before Removing',
    detail:
      'Ovens vary—always verify with a toothpick inserted between berries in the center rather than relying on the timer alone.',
  },
  {
    title: 'Cool Completely Before Applying Lemon Glaze',
    detail:
      'Glazing a warm cake melts the icing sugar into a thin syrup; cooling fully gives a crisp, bakery-style translucent finish.',
  },
];

// CONCISE STORAGE & FOOD SAFETY
export const EGGLESS_LEMON_BLUEBERRY_STORAGE = {
  roomTemp:
    'Because this cake contains juicy fresh blueberries and plain yogurt, store completely cooled cake in a clean airtight container at cool room temperature (under 21°C / 70°F) for best soft texture for up to 1–2 days only in cool, dry conditions.',
  refrigeration:
    'For safer everyday storage—especially in warm or humid kitchens, or after day 1–2—store tightly covered in an airtight container in the refrigerator for up to 4–5 days. Bring chilled slices to room temperature for 15–20 minutes before serving so the crumb softens nicely.',
  freezing:
    'Freeze preferably unglazed for the cleanest texture (best quality up to 2 months). Cool completely, wrap individual slices or the whole unglazed cake tightly in cling film, then seal inside a freezer-safe bag or container.',
  thawing:
    'Thaw wrapped slices overnight in the refrigerator or for 1–2 hours at cool room temperature without unwrapping first—keeping slices wrapped prevents condensation from drying out the crumb. Whisk and drizzle fresh lemon glaze after thawing if desired.',
  spoilageAndSafety:
    'Quality duration (1–2 days cool room temp, 4–5 days refrigerated, up to 2 months frozen) is distinct from food safety limits, which depend on kitchen temperature, moisture from berries, and clean handling. Always inspect before serving and discard immediately if you detect mold spots, a sour fermented berry smell, slimy moisture, or an off flavor—never rely on appearance alone.',
};

// HONEST USDA NUTRITION TOTALS FOR COMPLETE 8-INCH CAKE (10 SLICES, INCLUDING HOMEMADE LEMON GLAZE)
const WHOLE_CAKE_NUTRITION: EgglessLemonBlueberryNutritionValues = {
  calories: 2789,
  proteinG: 31.0,
  carbsG: 468.0,
  fatG: 92.4,
  saturatedFatG: 15.1,
  fibreG: 11.0,
  sugarG: 285.1,
  sodiumMg: 2409,
};

export function calculateEgglessLemonBlueberryNutrition(servings: number): {
  perServing: EgglessLemonBlueberryNutritionValues;
  selectedTotal: EgglessLemonBlueberryNutritionValues;
} {
  const safeServings = Math.max(
    EGGLESS_LEMON_BLUEBERRY_META.minServings,
    Math.min(EGGLESS_LEMON_BLUEBERRY_META.maxServings, Math.round(servings)),
  );

  const perServing: EgglessLemonBlueberryNutritionValues = {
    calories: Math.round(
      WHOLE_CAKE_NUTRITION.calories / EGGLESS_LEMON_BLUEBERRY_META.baseServings,
    ),
    proteinG: Number(
      (WHOLE_CAKE_NUTRITION.proteinG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    carbsG: Number(
      (WHOLE_CAKE_NUTRITION.carbsG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    fatG: Number(
      (WHOLE_CAKE_NUTRITION.fatG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    saturatedFatG: Number(
      (WHOLE_CAKE_NUTRITION.saturatedFatG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    fibreG: Number(
      (WHOLE_CAKE_NUTRITION.fibreG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    sugarG: Number(
      (WHOLE_CAKE_NUTRITION.sugarG / EGGLESS_LEMON_BLUEBERRY_META.baseServings).toFixed(1),
    ),
    sodiumMg: Math.round(
      WHOLE_CAKE_NUTRITION.sodiumMg / EGGLESS_LEMON_BLUEBERRY_META.baseServings,
    ),
  };

  const selectedTotal: EgglessLemonBlueberryNutritionValues = {
    calories: Math.round(perServing.calories * safeServings),
    proteinG: Number((perServing.proteinG * safeServings).toFixed(1)),
    carbsG: Number((perServing.carbsG * safeServings).toFixed(1)),
    fatG: Number((perServing.fatG * safeServings).toFixed(1)),
    saturatedFatG: Number((perServing.saturatedFatG * safeServings).toFixed(1)),
    fibreG: Number((perServing.fibreG * safeServings).toFixed(1)),
    sugarG: Number((perServing.sugarG * safeServings).toFixed(1)),
    sodiumMg: Math.round(perServing.sodiumMg * safeServings),
  };

  return {perServing, selectedTotal};
}

function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.375, '⅓ + 1 tbsp'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [0.875, '⅞'],
    [0.917, '¾ + 2 tbsp'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (best[0] === 1) return `${whole + 1}`;
  if (whole === 0) return best[1] || value.toFixed(2).replace(/\.?0+$/, '');
  return best[1] ? `${whole} ${best[1]}` : `${whole}`;
}

export function formatScaledEgglessLemonBlueberryQuantity(
  ing: EgglessLemonBlueberryIngredient,
  servings: number,
): string {
  const factor = servings / EGGLESS_LEMON_BLUEBERRY_META.baseServings;
  const scaled = ing.baseAmount * factor;

  const metricStr =
    scaled >= 10
      ? `${Math.round(scaled)} ${ing.unit}`
      : `${Number(scaled.toFixed(1))} ${ing.unit}`;

  if (ing.cupEquivalent && ing.cupUnitLabel) {
    const scaledCup = ing.cupEquivalent * factor;
    const cupStr = formatFraction(scaledCup);
    let unitWord = ing.cupUnitLabel;
    if (unitWord === 'cups' && scaledCup <= 1) unitWord = 'cup';
    else if (unitWord === 'cup' && scaledCup > 1.05) unitWord = 'cups';
    return `${metricStr} (${cupStr} ${unitWord})`;
  }
  return metricStr;
}

// EXACTLY 15 VERBATIM FAQs WITH COMPLETE ANSWERS
export const EGGLESS_LEMON_BLUEBERRY_FAQS: EgglessLemonBlueberryFaq[] = [
  {
    id: 'faq-1',
    question: 'Can I make eggless lemon blueberry cake without yogurt?',
    answer:
      'Yes. Depending on the formula, milk or another suitable liquid can be used instead of yogurt. However, yogurt contributes moisture and acidity, so the liquid and leavening balance may need adjustment. Follow a formula designed for the chosen substitute rather than replacing ingredients randomly.',
  },
  {
    id: 'faq-2',
    question: 'How do you make eggless lemon blueberry cake from scratch?',
    answer:
      'Combine the measured dry ingredients with the separately mixed wet ingredients, including lemon juice and zest. Gently fold in the prepared blueberries, transfer the batter to a prepared pan and bake in a preheated oven until the centre is cooked. Cool completely before adding lemon glaze. Follow the quantities and method in the main recipe.',
  },
  {
    id: 'faq-3',
    question: 'Can I use frozen blueberries instead of fresh blueberries?',
    answer:
      'Yes. Frozen blueberries can be used. Add them frozen if the recipe allows, and fold them gently into the batter to reduce colour bleeding. Avoid thawing them unless the recipe specifically requires it, because thawed berries can release extra liquid.',
  },
  {
    id: 'faq-4',
    question: 'How do I stop blueberries from sinking to the bottom of the cake?',
    answer:
      'Use a batter with the correct consistency, dry fresh berries properly and fold them in gently at the end. Small berries may distribute more evenly. A light coating of flour can sometimes help, but it does not guarantee that berries will stay suspended. Avoid adding too many large or wet berries.',
  },
  {
    id: 'faq-5',
    question: 'How do you make eggless lemon blueberry cake with fresh blueberries?',
    answer:
      'Wash and dry the fresh blueberries thoroughly. Prepare the lemon cake batter according to the recipe, then gently fold in the measured berries without crushing them. Transfer the batter to the pan and bake until done. Do not add extra berries beyond the formula because excess fruit can make the cake wet.',
  },
  {
    id: 'faq-6',
    question: 'Can I use bottled lemon juice instead of fresh lemon juice?',
    answer:
      'Fresh lemon juice is preferable for a brighter, fresher flavour. Bottled juice can work in some recipes, but its flavour and acidity may differ. Fresh zest is especially important for the aromatic lemon flavour, so do not automatically replace zest with bottled juice.',
  },
  {
    id: 'faq-7',
    question: 'How do you make eggless blueberry loaf cake?',
    answer:
      'Use an eggless blueberry cake batter balanced for a loaf pan. Fold the blueberries gently into the batter, transfer it to a prepared loaf pan and bake until the centre is cooked. Baking time can differ from a round cake, so use the doneness test rather than relying only on the clock.',
  },
  {
    id: 'faq-8',
    question: 'Can you bake eggless lemon blueberry cake in a Bundt pan?',
    answer:
      "Yes, if the recipe quantity and batter consistency are suitable for the Bundt pan. Grease all grooves thoroughly and avoid overfilling. Baking time may change because of the pan's shape and depth. Check the thickest part for doneness before removing it.",
  },
  {
    id: 'faq-9',
    question: 'How do you make lemon glaze for blueberry cake?',
    answer:
      'Gradually mix sifted icing sugar with fresh lemon juice until you get a smooth, pourable consistency. Add juice a little at a time because too much can make the glaze thin. Drizzle it over the completely cooled cake and allow it to set before slicing.',
  },
  {
    id: 'faq-10',
    question: 'Why does my eggless lemon blueberry cake turn out dense?',
    answer:
      'Common causes include overmixing, excess liquid, incorrect flour measurements, expired leavening agents, an incorrect oven temperature or underbaking. Measure carefully, mix only until combined, use fresh leavening and check the centre for doneness.',
  },
  {
    id: 'faq-11',
    question: 'How do you prevent blueberries from bleeding into cake batter?',
    answer:
      'Keep fresh blueberries dry and fold them gently at the end. If using frozen berries, add them frozen when suitable for the formula. Avoid crushing the berries or stirring the batter excessively. Some natural colour transfer is normal and cannot always be eliminated.',
  },
  {
    id: 'faq-12',
    question: 'Can I make eggless lemon blueberry cake without butter?',
    answer:
      'Yes. A suitable neutral oil can be used in an eggless cake formula. Oil can help retain moisture, while butter contributes a different flavour and texture. Use a formula with balanced quantities rather than substituting equal amounts without adjustment.',
  },
  {
    id: 'faq-13',
    question: 'How do you get a stronger lemon flavor in blueberry cake?',
    answer:
      'Use fresh, finely grated lemon zest along with the measured lemon juice. The aromatic oils in the outer peel provide much of the lemon fragrance. Avoid the white pith, which can taste bitter. Do not add excessive juice because it can disturb the batter balance.',
  },
  {
    id: 'faq-14',
    question: 'How long does homemade lemon blueberry cake stay fresh?',
    answer:
      'Storage depends on the ingredients, glaze and room conditions. Store the completely cooled cake in an airtight container and follow suitable food-safety guidance. Refrigerate when required by the ingredients or local conditions. Check for changes in smell, appearance or texture before serving; do not rely on appearance alone to determine safety.',
  },
  {
    id: 'faq-15',
    question: 'Can you freeze eggless lemon blueberry cake?',
    answer:
      'Yes. Cool the cake completely, preferably freeze it without glaze, and wrap individual portions tightly before placing them in a freezer-safe container. Thaw while wrapped to reduce drying. Add fresh glaze after thawing if a freshly finished appearance is desired.',
  },
];

// 6 VERIFIED EXISTING CRAVE & COOK RELATED RECIPES (FRUIT CAKES FIRST, THEN LEMON/CITRUS CAKES)
export const EGGLESS_LEMON_BLUEBERRY_RELATED: EgglessLemonBlueberryRelatedRecipe[] = [
  {
    title: 'Easy Blueberry Cake Recipe – Soft, Moist & Bursting with Fresh Berries',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake',
    image: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Classic homemade blueberry cake loaded with juicy fresh berries and a tender golden vanilla crumb.',
  },
  {
    title: 'Eggless Orange Cake Recipe – Fresh Orange Juice, Zesty Flavor & Soft Crumb',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-orange-cake',
    image: '/src/assets/images/eggless_orange_cake_hero_1798340285719.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '58 mins',
    difficultyLabel: 'Easy',
    summary:
      '100% egg-free homemade orange cake baked with freshly squeezed orange juice, aromatic zest, and an optional citrus glaze.',
  },
  {
    title: 'Easy Eggless Strawberry Shortcake Recipe – Fluffy Biscuits, Fresh Strawberries & Whipped Cream',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-eggless-strawberry-shortcake',
    image: '/src/assets/images/eggless_strawberry_shortcake_hero_1798319748229.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '45 mins',
    difficultyLabel: 'Easy',
    summary:
      'Flaky golden eggless shortcake biscuits layered with macerated fresh strawberries and airy homemade whipped cream.',
  },
  {
    title: 'Homemade Egg-Free Raspberry Cake – Light, Tender & Bursting with Berry Flavor',
    path: '/recipes/category/cakes-baking/fruit-cakes/egg-free-raspberry-cake',
    image: '/src/assets/images/egg_free_raspberry_hero_1798316331313.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Soft, tender egg-free berry cake dotted with vibrant fresh raspberries and finished with light bakery elegance.',
  },
  {
    title: 'Lemon Blueberry Cake Recipe – Moist, Zesty & Bursting with Fresh Blueberries',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe',
    image: '/src/assets/images/lemon-blueberry-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    timeLabel: '1 hr 10 mins',
    difficultyLabel: 'Medium',
    summary:
      'Classic citrus-and-berry celebration cake combining fresh lemon zest, plump blueberries, and luscious bakery layers.',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Soft, Zesty & Moist Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, fragrant egg-free lemon cake glazed with zesty homemade lemon icing for effortless everyday citrus baking.',
  },
];
