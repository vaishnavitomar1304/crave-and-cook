export const EGGLESS_ORANGE_CAKE_SLUG = 'eggless-orange-cake';
export const EGGLESS_ORANGE_CAKE_PATH = `/recipes/category/cakes-baking/fruit-cakes/${EGGLESS_ORANGE_CAKE_SLUG}`;

export interface EgglessOrangeQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export type EgglessOrangeIngredientGroup = 'Cake Ingredients' | 'Optional Fresh Orange Glaze';

export interface EgglessOrangeIngredient {
  id: string;
  group: EgglessOrangeIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml';
  cupEquivalent?: number;
  cupUnitLabel?: string;
  note?: string;
  optional?: boolean;
  schemaLine: string;
}

export interface EgglessOrangeConverterDensity {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export interface EgglessOrangeEquipmentItem {
  name: string;
  note?: string;
  iconKey: 'pan' | 'bowls' | 'whisk' | 'scale' | 'sieve' | 'spatula' | 'zester' | 'rack';
}

export interface EgglessOrangeStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  image: string;
  imageAlt: string;
  isOptional?: boolean;
}

export interface EgglessOrangeFaq {
  id: string;
  question: string;
  answer: string;
}

export interface EgglessOrangeRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

export interface EgglessOrangeNutritionValues {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export const EGGLESS_ORANGE_CAKE_IMAGES = {
  hero: '/src/assets/images/eggless_orange_cake_hero_1798340285719.jpg',
  ingredients: '/src/assets/images/eggless-orange-cake-ingredients.webp',
  steps: [
    '/src/assets/images/eggless-orange-cake-step-01.webp',
    '/src/assets/images/eggless-orange-cake-step-02.webp',
    '/src/assets/images/eggless-orange-cake-step-03.webp',
    '/src/assets/images/eggless-orange-cake-step-04.webp',
    '/src/assets/images/eggless-orange-cake-step-05.webp',
    '/src/assets/images/eggless-orange-cake-step-06.webp',
    '/src/assets/images/eggless-orange-cake-step-07.webp',
    '/src/assets/images/eggless-orange-cake-step-08.webp',
    '/src/assets/images/eggless-orange-cake-step-09.webp',
    '/src/assets/images/eggless-orange-cake-step-10.webp',
    '/src/assets/images/eggless-orange-cake-step-11.webp',
    '/src/assets/images/eggless-orange-cake-step-12.webp',
    '/src/assets/images/eggless-orange-cake-step-13.webp',
    '/src/assets/images/eggless-orange-cake-step-14.webp',
    '/src/assets/images/eggless-orange-cake-step-15.webp',
    '/src/assets/images/eggless-orange-cake-step-16.webp',
    '/src/assets/images/eggless-orange-cake-step-17.webp',
    '/src/assets/images/eggless-orange-cake-step-18.webp',
    '/src/assets/images/eggless-orange-cake-step-19.webp',
    '/src/assets/images/eggless-orange-cake-step-20.webp',
  ],
  glazePrep: '/src/assets/images/eggless-orange-cake-glaze-prep.webp',
  glazeApply: '/src/assets/images/eggless_orange_cake_glaze_apply_1798340290283.jpg',
} as const;

export const EGGLESS_ORANGE_CAKE_META = {
  title: 'Eggless Orange Cake Recipe – Fresh Orange Juice, Zesty Flavor & Soft Crumb',
  seoTitle:
    'Eggless Orange Cake Recipe – Fresh Orange Juice, Zesty Flavor & Soft Crumb | CRAVE & COOK',
  metaDescription:
    'Bake a soft, moist Eggless Orange Cake from scratch with freshly squeezed orange juice, aromatic orange zest, and an optional fresh citrus glaze—no eggs, no condensed milk, no butter.',
  shortSummary:
    'A soft, tender homemade Eggless Orange Cake baked from scratch in one 8-inch round pan using freshly squeezed orange juice, fragrant orange zest, neutral vegetable oil, and milk—100% egg-free and without condensed milk.',
  primaryKeyword: 'Eggless Orange Cake Recipe',
  secondaryKeywords: [
    'Eggless Orange Cake',
    'Orange Cake Without Eggs',
    'Fresh Orange Juice Cake Eggless',
    'Moist Eggless Orange Cake',
    'Homemade Eggless Orange Cake',
    'Eggless Orange Cake Without Condensed Milk',
    'Orange Zest Cake Without Eggs',
    'Easy Eggless Orange Cake',
    'Soft Eggless Citrus Cake',
    'Orange Glaze for Eggless Cake',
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
  cookMinutes: 38,
  coolingMinutes: 50,
  totalMinutes: 58,
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy' as const,
  cuisine: 'International Home Baking',
  dietLabel: 'Vegetarian · 100% Eggless',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan, greased and lined with baking paper',
  tags: [
    'Eggless Orange Cake',
    'Fresh Orange Juice',
    'Orange Zest',
    'No Condensed Milk',
    'Fruit Cakes',
    'Eggless Cake',
  ],
  heroAlt:
    'Single round 8-inch homemade Eggless Orange Cake glazed with glossy fresh orange glaze and topped with fresh orange zest curls and thin orange slices beside a plated slice revealing a soft, moist golden-orange crumb',
  ingredientsAlt:
    'Overhead flat-lay of measured Eggless Orange Cake ingredients on white marble: all-purpose flour, granulated sugar, fresh sweet oranges, freshly squeezed orange juice, whole milk, neutral vegetable oil, finely grated orange zest, baking powder, baking soda, salt, and pure vanilla extract with zero eggs',
};

// EXACTLY FIVE COMPACT QUICK JUMP OPTIONS
export const EGGLESS_ORANGE_CAKE_QUICK_JUMP: EgglessOrangeQuickJumpItem[] = [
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

// BALANCED 10-SLICE FORMULA (ZERO EGGS, ZERO CONDENSED MILK)
export const EGGLESS_ORANGE_CAKE_INGREDIENTS: EgglessOrangeIngredient[] = [
  {
    id: 'all-purpose-flour',
    group: 'Cake Ingredients',
    name: 'All-purpose flour (plain flour)',
    baseAmount: 220,
    unit: 'g',
    cupEquivalent: 1.75,
    cupUnitLabel: 'cups',
    note: 'Weigh on a kitchen scale (125 g per cup) or spoon and level lightly for a soft crumb.',
    schemaLine: '220 g (1 3/4 cups) all-purpose flour',
  },
  {
    id: 'granulated-sugar',
    group: 'Cake Ingredients',
    name: 'Granulated white sugar',
    baseAmount: 150,
    unit: 'g',
    cupEquivalent: 0.75,
    cupUnitLabel: 'cup',
    note: 'Balances fresh citrus acidity and keeps the crumb tender without overpowering the orange aroma.',
    schemaLine: '150 g (3/4 cup) granulated white sugar',
  },
  {
    id: 'fresh-orange-juice',
    group: 'Cake Ingredients',
    name: 'Freshly squeezed, strained orange juice',
    baseAmount: 120,
    unit: 'ml',
    cupEquivalent: 0.5,
    cupUnitLabel: 'cup',
    note: 'From about 2 large sweet navel or Valencia oranges; strain out seeds and coarse pith.',
    schemaLine: '120 ml (1/2 cup) freshly squeezed, strained orange juice',
  },
  {
    id: 'orange-zest',
    group: 'Cake Ingredients',
    name: 'Finely grated fresh orange zest',
    baseAmount: 10,
    unit: 'g',
    cupEquivalent: 2,
    cupUnitLabel: 'tbsp',
    note: 'Grate only the bright orange outer peel from 2 clean oranges—never grate into the bitter white pith.',
    schemaLine: '10 g (2 tbsp) finely grated fresh orange zest',
  },
  {
    id: 'whole-milk',
    group: 'Cake Ingredients',
    name: 'Room-temperature whole milk',
    baseAmount: 120,
    unit: 'ml',
    cupEquivalent: 0.5,
    cupUnitLabel: 'cup',
    note: 'Balances the acidity of fresh orange juice so the cake stays velvety without turning gummy.',
    schemaLine: '120 ml (1/2 cup) room-temperature whole milk',
  },
  {
    id: 'vegetable-oil',
    group: 'Cake Ingredients',
    name: 'Neutral vegetable oil (sunflower or canola)',
    baseAmount: 100,
    unit: 'ml',
    cupEquivalent: 0.42,
    cupUnitLabel: 'cup',
    note: 'About ⅓ cup + 1½ tbsp (92 g). Keeps this eggless cake noticeably moist even after chilling.',
    schemaLine: '100 ml (1/3 cup + 1 1/2 tbsp) neutral vegetable oil',
  },
  {
    id: 'baking-powder',
    group: 'Cake Ingredients',
    name: 'Fresh double-acting baking powder',
    baseAmount: 8,
    unit: 'g',
    cupEquivalent: 2,
    cupUnitLabel: 'tsp',
    note: 'Primary egg-free leavener; verify freshness so the cake rises evenly.',
    schemaLine: '8 g (2 tsp) fresh baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Cake Ingredients',
    name: 'Baking soda (bicarbonate of soda)',
    baseAmount: 2.5,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'tsp',
    note: 'Reacts gently with the natural acidity of fresh orange juice for airy lift and golden color.',
    schemaLine: '2.5 g (1/2 tsp) baking soda',
  },
  {
    id: 'fine-salt',
    group: 'Cake Ingredients',
    name: 'Fine sea salt',
    baseAmount: 2,
    unit: 'g',
    cupEquivalent: 0.25,
    cupUnitLabel: 'tsp',
    note: 'Sharpens citrus brightness and balances sweetness.',
    schemaLine: '2 g (1/4 tsp) fine sea salt',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake Ingredients',
    name: 'Pure vanilla extract',
    baseAmount: 5,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tsp',
    note: 'Rounds out the fresh orange flavor with a soft bakery warmth.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract',
  },
  // Optional Glaze Group (clearly marked optional)
  {
    id: 'glaze-icing-sugar',
    group: 'Optional Fresh Orange Glaze',
    name: 'Sifted icing sugar (powdered / confectioners’ sugar)',
    baseAmount: 100,
    unit: 'g',
    cupEquivalent: 0.83,
    cupUnitLabel: 'cup',
    note: 'About ¾ cup + 1 tbsp; sift first for a glossy, lump-free citrus glaze.',
    optional: true,
    schemaLine: '100 g (3/4 cup + 1 tbsp) sifted icing sugar for optional glaze',
  },
  {
    id: 'glaze-orange-juice',
    group: 'Optional Fresh Orange Glaze',
    name: 'Freshly squeezed, strained orange juice (for glaze)',
    baseAmount: 20,
    unit: 'ml',
    cupEquivalent: 1.33,
    cupUnitLabel: 'tbsp',
    note: 'Start with 1 tbsp and add a few drops at a time until thick yet pourable.',
    optional: true,
    schemaLine: '20 ml (1 1/3 tbsp) fresh strained orange juice for optional glaze',
  },
];

// INGREDIENT-SPECIFIC BAKING DENSITIES (PART 8)
export const EGGLESS_ORANGE_CAKE_CONVERTER_INGREDIENTS: EgglessOrangeConverterDensity[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-purpose flour',
    gramsPerCup: 125,
    note: 'Spoon-and-level density (125 g per US cup). Scooping directly can pack up to 150 g.',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated sugar',
    gramsPerCup: 200,
    note: 'Standard fine white granulated sugar (200 g per US cup).',
  },
  {
    id: 'butter',
    label: 'Butter (unsalted)',
    gramsPerCup: 227,
    note: '1 US cup = 2 sticks = 227 g (½ cup = 113.5 g).',
  },
  {
    id: 'milk',
    label: 'Milk (whole)',
    gramsPerCup: 244,
    note: 'Standard 240 ml US cup of whole milk weighs approximately 244 g.',
  },
  {
    id: 'orange-juice',
    label: 'Fresh orange juice',
    gramsPerCup: 248,
    note: 'Freshly squeezed strained orange juice (≈ 248 g per 240 ml US cup).',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable oil',
    gramsPerCup: 218,
    note: 'Oil is lighter than water (≈ 218 g per 240 ml US cup; 100 ml ≈ 92 g).',
  },
  {
    id: 'water',
    label: 'Water',
    gramsPerCup: 240,
    note: '1 US metric cup of water = 240 ml = 240 g.',
  },
  {
    id: 'icing-sugar',
    label: 'Icing / powdered sugar (sifted)',
    gramsPerCup: 120,
    note: 'Sifted confectioners’ / icing sugar (120 g per US cup).',
  },
  {
    id: 'orange-zest',
    label: 'Fresh grated orange zest',
    gramsPerCup: 96,
    note: 'Loosely packed finely grated zest (≈ 5–6 g per tbsp).',
  },
  {
    id: 'baking-powder',
    label: 'Baking powder',
    gramsPerCup: 192,
    note: '1 tsp ≈ 4 g · 2 tsp ≈ 8 g.',
  },
];

// PART 10 — SHORT, MINIMAL EQUIPMENT NEEDED
export const EGGLESS_ORANGE_CAKE_EQUIPMENT: EgglessOrangeEquipmentItem[] = [
  {name: '8-inch (20 cm) Round Cake Pan', note: 'Greased & bottom-lined with baking paper', iconKey: 'pan'},
  {name: '2 Mixing Bowls', note: 'One large for wet/batter, one medium for dry', iconKey: 'bowls'},
  {name: 'Balloon Whisk', note: 'For smooth wet-ingredient emulsification', iconKey: 'whisk'},
  {name: 'Digital Scale or Measuring Cups', note: 'Weighing gives the softest crumb', iconKey: 'scale'},
  {name: 'Fine-Mesh Sieve', note: 'Aerates flour & strains orange juice', iconKey: 'sieve'},
  {name: 'Silicone Spatula', note: 'Gentle folding without overmixing', iconKey: 'spatula'},
  {name: 'Fine Grater / Microplane', note: 'Zests orange peel without bitter white pith', iconKey: 'zester'},
  {name: 'Oven & Wire Cooling Rack', note: 'Preheated to 175°C / 350°F', iconKey: 'rack'},
];

// PART 11 — COMPLETE 20-STEP CHRONOLOGICAL VISUAL GUIDE (20 UNIQUE PHOTOGRAPHS)
export const EGGLESS_ORANGE_CAKE_STEPS: EgglessOrangeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Prepare the Ingredients',
    instruction:
      'Weigh and arrange all eggless orange cake ingredients on your work surface and bring the milk and fresh oranges to room temperature. Having everything measured upfront ensures the baking soda and fresh orange juice react cleanly right before the batter enters the oven.',
    tip: 'Use a digital kitchen scale for flour (220 g) and sugar (150 g) to guarantee a light, tender crumb.',
    durationHint: '4 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[0],
    imageAlt:
      'Step 1: Hands weighing all-purpose flour on a digital kitchen scale beside fresh navel oranges, granulated sugar, and neutral oil on marble',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan & Oven Setup',
    title: 'Prepare the Cake Pan & Preheat Oven',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with a rack in the center. Lightly grease an 8-inch (20 cm) round cake pan with neutral oil, fit a round sheet of baking paper cleanly across the bottom, and lightly grease the paper too so the soft egg-free cake releases effortlessly.',
    durationHint: '3 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[1],
    imageAlt:
      'Step 2: Baker hands pressing a round circle of baking paper neatly into the bottom of a greased 8-inch silver round cake pan',
  },
  {
    stepNumber: 3,
    stageLabel: 'Citrus Prep',
    title: 'Wash and Dry the Oranges',
    instruction:
      'Rinse 2 to 3 fresh, firm, sweet oranges (such as navel or Valencia) thoroughly under cool running water to remove surface wax or dust, then pat them completely dry with a clean kitchen towel before zesting.',
    durationHint: '2 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[2],
    imageAlt:
      'Step 3: Fresh bright navel oranges rinsed in a stainless steel colander and patted dry on a clean linen kitchen towel',
  },
  {
    stepNumber: 4,
    stageLabel: 'Citrus Prep',
    title: 'Grate the Orange Zest',
    instruction:
      'Using a fine grater or microplane, lightly zest only the bright orange outer skin of 2 clean oranges until you have 10 g (2 tbsp loosely packed). Rotate the orange after each light stroke so you never grate into the pale white pith underneath, which turns baked cakes noticeably bitter.',
    tip: 'Always zest the whole oranges before cutting and juicing them—zesting squeezed halves is much harder.',
    durationHint: '2 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[3],
    imageAlt:
      'Step 4: Finely grating bright orange outer peel with a microplane grater into a small bowl while leaving the bitter white pith untouched',
  },
  {
    stepNumber: 5,
    stageLabel: 'Citrus Prep',
    title: 'Extract Fresh Orange Juice',
    instruction:
      'Halve the zested oranges and squeeze them on a citrus reamer or juicer. Strain the freshly squeezed juice through a fine-mesh sieve to remove seeds and coarse pulp bits so the flavor stays clean and sweet.',
    durationHint: '3 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[4],
    imageAlt:
      'Step 5: Hands squeezing fresh halved oranges on a clear glass citrus reamer with bright natural orange juice collecting below',
  },
  {
    stepNumber: 6,
    stageLabel: 'Measuring',
    title: 'Measure the Wet Ingredients',
    instruction:
      'Measure exactly 120 ml (½ cup) strained fresh orange juice, 120 ml (½ cup) room-temperature whole milk, 100 ml (⅓ cup + 1½ tbsp) neutral vegetable oil, and 5 ml (1 tsp) pure vanilla extract. Set aside 20 ml (1⅓ tbsp) extra strained orange juice only if you plan to make the optional glaze.',
    tip: 'Stick strictly to 120 ml orange juice in the batter—adding extra juice upsets the liquid-to-flour ratio and makes the cake soggy.',
    durationHint: '2 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[5],
    imageAlt:
      'Step 6: Glass measuring cups displaying measured fresh orange juice, whole milk, neutral vegetable oil, and a measuring spoon of pure vanilla extract',
  },
  {
    stepNumber: 7,
    stageLabel: 'Dry Mixture',
    title: 'Sift the Dry Ingredients',
    instruction:
      'Place a fine-mesh sieve over a medium mixing bowl and sift together 220 g (1¾ cups) all-purpose flour, 8 g (2 tsp) fresh baking powder, 2.5 g (½ tsp) baking soda, and 2 g (¼ tsp) fine sea salt. Sifting aerates the flour and eliminates baking-soda lumps for an even, fine-grained crumb.',
    durationHint: '2 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[6],
    imageAlt:
      'Step 7: Sifting all-purpose flour, baking powder, baking soda, and salt through a stainless steel mesh sieve into a white bowl',
  },
  {
    stepNumber: 8,
    stageLabel: 'Wet Mixture',
    title: 'Combine the Wet Ingredients',
    instruction:
      'In a large mixing bowl, add 150 g (¾ cup) granulated sugar, 120 ml (½ cup) fresh orange juice, 120 ml (½ cup) room-temperature milk, 100 ml neutral vegetable oil, and 5 ml (1 tsp) vanilla extract. Whisk briskly for 45 to 60 seconds until the sugar starts dissolving and the mixture looks smooth and lightly emulsified.',
    durationHint: '1 min',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[7],
    imageAlt:
      'Step 8: Balloon whisk blending sugar, fresh orange juice, milk, neutral oil, and vanilla into a smooth golden-orange liquid mixture in a ceramic bowl',
  },
  {
    stepNumber: 9,
    stageLabel: 'Flavor Infusion',
    title: 'Add Fresh Orange Zest',
    instruction:
      'Spoon the 10 g (2 tbsp) freshly grated orange zest directly into the whisked wet mixture and stir briefly. Combining the aromatic peel oils with the neutral oil and liquid unlocks rich natural citrus flavor throughout every bite of the cake.',
    durationHint: '30 secs',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[8],
    imageAlt:
      'Step 9: Spooning vibrant freshly grated orange zest directly into the golden-orange wet cake mixture in a white ceramic bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'Mixing Batter',
    title: 'Combine Wet and Dry Mixtures',
    instruction:
      'Add the sifted dry ingredients into the wet orange mixture in two additions. Using a silicone spatula, gently cut and fold from the bottom and around the sides of the bowl just until the flour disappears. Stop mixing as soon as no dry streaks remain.',
    tip: 'Overmixing after the flour hits the liquid develops tough gluten and drives out the natural citrus-baking-soda bubbles.',
    durationHint: '1–2 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[9],
    imageAlt:
      'Step 10: Silicone spatula gently folding sifted dry flour ingredients into the golden-orange wet mixture inside a ceramic bowl',
  },
  {
    stepNumber: 11,
    stageLabel: 'Batter Check',
    title: 'Check the Cake Batter Consistency',
    instruction:
      'Lift the silicone spatula above the bowl: the finished eggless orange cake batter should be pale golden-orange, speckled with fine zest, completely lump-free, and fall back into the bowl in a smooth, thick, velvety ribbon that settles gently.',
    durationHint: '30 secs',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[10],
    imageAlt:
      'Step 11: Lifting a white silicone spatula to check the smooth, lump-free, ribboning pale golden-orange eggless cake batter',
  },
  {
    stepNumber: 12,
    stageLabel: 'Panning',
    title: 'Pour Batter into the Cake Pan',
    instruction:
      'Immediately pour the freshly mixed batter into the greased, parchment-lined 8-inch (20 cm) round cake pan, scraping the bowl clean with your silicone spatula so none of the zest-flecked batter is left behind.',
    durationHint: '1 min',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[11],
    imageAlt:
      'Step 12: Pouring smooth pale golden-orange eggless cake batter from a ceramic bowl into a parchment-lined 8-inch round cake pan',
  },
  {
    stepNumber: 13,
    stageLabel: 'Panning',
    title: 'Level the Batter',
    instruction:
      'Smooth the surface lightly with an offset spatula or the back of a spoon, then tap the pan gently twice on the countertop to release large trapped air bubbles for an even, level rise.',
    durationHint: '30 secs',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[12],
    imageAlt:
      'Step 13: Smoothing and leveling the pale orange cake batter evenly inside the 8-inch round cake pan with a small offset spatula',
  },
  {
    stepNumber: 14,
    stageLabel: 'Baking',
    title: 'Bake the Orange Cake',
    instruction:
      'Place the pan on the center rack of the preheated 175°C (155°C fan / 350°F) oven and bake for 35 to 40 minutes. Avoid opening the oven door during the first 25 minutes—sudden cool air can cause a delicate egg-free cake center to sink.',
    durationHint: '35–40 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[13],
    imageAlt:
      'Step 14: The 8-inch round cake pan baking on the center rack inside a warm preheated oven as the orange cake rises golden-brown',
  },
  {
    stepNumber: 15,
    stageLabel: 'Doneness Test',
    title: 'Check Cake Doneness',
    instruction:
      'At 35 minutes, insert a thin wooden toothpick into the exact center of the cake. The cake is done when the toothpick comes out clean or with just a couple of dry, tender crumbs attached, the edges pull slightly from the pan rim, and the golden-orange top springs back softly to a light touch.',
    durationHint: '1 min',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[14],
    imageAlt:
      'Step 15: Inserting a wooden toothpick into the center of the freshly baked golden-orange round cake in its pan to verify doneness',
  },
  {
    stepNumber: 16,
    stageLabel: 'Cooling',
    title: 'Cool the Cake Completely',
    instruction:
      'Let the cake rest in the pan for 10 minutes so the tender eggless crumb firms up, then run a thin knife around the rim, invert gently, peel off the baking paper, and turn right-side up onto a wire cooling rack. Cool completely for 40 to 45 minutes before glazing or slicing.',
    tip: 'Never pour glaze onto a warm cake—warmth melts icing sugar glaze straight off the sides.',
    durationHint: '50 mins',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[15],
    imageAlt:
      'Step 16: Freshly baked golden-orange 8-inch round eggless orange cake cooling upright on a black wire cooling rack',
  },
  {
    stepNumber: 17,
    stageLabel: 'Optional Finishing',
    title: 'Prepare Fresh Orange Glaze (Optional)',
    instruction:
      'If glazing, place 100 g (¾ cup + 1 tbsp) sifted icing sugar into a small bowl. Whisk in 1 tbsp (15 ml) fresh strained orange juice first, then add remaining juice a few drops at a time (up to 20 ml / 1⅓ tbsp total) until smooth, glossy, and thick enough to coat the back of a spoon while dripping slowly.',
    durationHint: '2 mins',
    isOptional: true,
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[16],
    imageAlt:
      'Step 17: Whisking sifted white icing sugar with fresh orange juice in a small ceramic bowl to create a smooth, glossy orange glaze',
  },
  {
    stepNumber: 18,
    stageLabel: 'Optional Finishing',
    title: 'Apply Orange Glaze (Optional)',
    instruction:
      'Slide a sheet of baking paper beneath the cooling rack to catch drips. Spoon or drizzle the orange glaze slowly over the top center of the completely cooled cake, nudging it gently toward the rim so natural translucent drips run down the sides. Let the glaze set for 20 to 30 minutes.',
    durationHint: '20–30 mins to set',
    isOptional: true,
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[17],
    imageAlt:
      'Step 18: Spooning glossy translucent fresh orange glaze slowly over the top of the completely cooled round cake on a wire rack over parchment',
  },
  {
    stepNumber: 19,
    stageLabel: 'Presentation',
    title: 'Final Orange Cake Presentation',
    instruction:
      'Transfer the glazed (or plain unglazed) eggless orange cake onto a clean serving plate or pedestal stand. Finish with a light scatter of fresh orange zest curls for bright aroma and natural citrus color.',
    durationHint: '1 min',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[18],
    imageAlt:
      'Step 19: Whole finished 8-inch round Eggless Orange Cake with glossy set citrus glaze topped with fresh orange zest curls on a white ceramic pedestal',
  },
  {
    stepNumber: 20,
    stageLabel: 'Serving',
    title: 'Slice and Serve',
    instruction:
      'Use a clean, sharp serrated cake knife to cut 10 neat triangular slices, wiping the blade between cuts if glazed. Serve at room temperature with afternoon tea, coffee, or fresh orange segments to enjoy the soft, fragrant golden-orange crumb.',
    durationHint: 'Ready to enjoy',
    image: EGGLESS_ORANGE_CAKE_IMAGES.steps[19],
    imageAlt:
      'Step 20: Hands lifting a freshly cut triangular slice from the glazed Eggless Orange Cake showing the soft, airy, moist golden-orange crumb',
  },
];

// PART 13 — CONCISE ORANGE GLAZE & FINISHING SECTION
export const EGGLESS_ORANGE_CAKE_GLAZE_GUIDE = {
  ingredientsSummary: '100 g (¾ cup + 1 tbsp) sifted icing sugar + 15–20 ml (1–1⅓ tbsp) freshly squeezed, strained orange juice (+ optional ½ tsp finely grated orange zest).',
  mixingNote:
    'Always sift the icing sugar first to prevent lumps. Start with just 1 tablespoon of strained fresh orange juice and whisk briskly, adding extra juice literally a few drops at a time—icing sugar liquefies fast.',
  consistencyNote:
    'The ideal orange glaze looks opaque, glossy, and thick like cool honey: it ribbons slowly off a spoon and holds softly on top of the cake rather than disappearing completely into the surface.',
  applicationAndSettingNote:
    'Pour slowly over the center of a completely cooled cake resting on a wire rack over baking paper, nudging edges gently with the back of a spoon so glossy drips cascade down the sides. Leave uncovered at cool room temperature for 20–30 minutes until the glaze sets to a delicate crisp sheen.',
  photos: [
    {
      id: 'glaze-prep',
      title: '1. Preparing Smooth Fresh Orange Glaze',
      image: EGGLESS_ORANGE_CAKE_IMAGES.glazePrep,
      alt: 'Overhead photo of sifted powdered sugar, halved fresh orange, strained orange juice, and a small bowl of freshly whisked glossy orange glaze',
      caption:
        'Sifted icing sugar whisked gradually with strained fresh orange juice yields a lump-free, bright citrus glaze.',
    },
    {
      id: 'glaze-apply',
      title: '2. Pouring Glaze Over the Cooled Cake',
      image: EGGLESS_ORANGE_CAKE_IMAGES.glazeApply,
      alt: 'Close-up of glossy zest-speckled fresh orange glaze pouring smoothly from a white ceramic pitcher over a cooled golden round eggless orange cake on a wire rack',
      caption:
        'Pour slowly over a completely cooled cake so silky citrus glaze coats the top and drips gracefully down the golden edges.',
    },
  ],
};

// PART 14 — IMPORTANT TIPS (CONCISE)
export const EGGLESS_ORANGE_CAKE_TIPS = [
  {
    title: 'Choose Sweet, Fragrant Fresh Oranges',
    detail:
      'Navel or Valencia oranges deliver bright juice and fragrant peel oils without harsh sourness.',
  },
  {
    title: 'Never Grate the White Pith',
    detail:
      'Use light passes with a fine grater to collect only the colored orange skin—the spongy white pith beneath causes bitterness.',
  },
  {
    title: 'Weigh Flour Accurately',
    detail:
      'Use a kitchen scale (220 g) or spoon-and-level; packed flour makes eggless citrus cakes heavy and dry.',
  },
  {
    title: 'Do Not Add Excessive Orange Juice',
    detail:
      'Stick to 120 ml in the batter. Extra liquid weakens egg-free structure and creates a soggy, gummy center.',
  },
  {
    title: 'Fold Gently — Avoid Overmixing',
    detail:
      'Once sifted flour enters the bowl, fold only until smooth so the crumb stays airy and tender.',
  },
  {
    title: 'Use Fresh Baking Powder & Baking Soda',
    detail:
      'Eggless cakes depend entirely on active chemical leaveners for height; replace tins past their prime.',
  },
  {
    title: 'Preheat Properly & Keep Door Closed Early',
    detail:
      'Bake in a fully preheated 175°C (350°F) oven and wait at least 25 minutes before peeking so the center never collapses.',
  },
  {
    title: 'Cool Completely Before Glazing or Slicing',
    detail:
      'Cooling lets the tender eggless crumb set cleanly and prevents citrus glaze from melting away.',
  },
];

// PART 15 — STORAGE & FOOD SAFETY
export const EGGLESS_ORANGE_CAKE_STORAGE = {
  plainCake:
    'Once completely cool, store plain unglazed Eggless Orange Cake in a clean airtight container at cool room temperature (18–22°C / 65–72°F) for best soft texture up to 2–3 days.',
  glazedCake:
    'Let the fresh orange glaze set completely before covering. Store glazed cake in a cool room-temperature airtight container for up to 2 days (keep away from heat or direct sun so the glaze does not weep), or refrigerate in a warm/humid climate.',
  refrigeration:
    'For up to 5 days of safe storage—especially in hot or humid kitchens—store tightly wrapped inside an airtight container in the refrigerator. Let refrigerated slices sit at room temperature for 15–20 minutes before serving so the crumb softens back nicely.',
  freezingAndThawing:
    'For longer storage (best quality up to 2 months), wrap completely cooled plain slices individually in cling film and seal inside a freezer-safe bag. Thaw slices still wrapped at room temperature for 1–2 hours (or overnight in the fridge) to prevent moisture loss, then glaze fresh if desired.',
  spoilageSigns:
    'Quality is best within 2–3 days at cool room temperature or 5 days refrigerated. Always discard the cake immediately if you notice visible mold spots, a sour fermented citrus smell, sticky sliminess on the crust, or an off flavor.',
};

// HONEST USDA NUTRITION TOTALS FOR COMPLETE 8-INCH CAKE (10 SLICES, INCLUDING OPTIONAL GLAZE)
const WHOLE_CAKE_NUTRITION: EgglessOrangeNutritionValues = {
  calories: 2751,
  proteinG: 27.7,
  carbsG: 444.4,
  fatG: 98.5,
  saturatedFatG: 14.6,
  fibreG: 7.5,
  sugarG: 267.0,
  sodiumMg: 2368,
};

export function calculateEgglessOrangeCakeNutrition(servings: number): {
  perServing: EgglessOrangeNutritionValues;
  selectedTotal: EgglessOrangeNutritionValues;
} {
  const safeServings = Math.max(
    EGGLESS_ORANGE_CAKE_META.minServings,
    Math.min(EGGLESS_ORANGE_CAKE_META.maxServings, Math.round(servings)),
  );

  const perServing: EgglessOrangeNutritionValues = {
    calories: Math.round(WHOLE_CAKE_NUTRITION.calories / EGGLESS_ORANGE_CAKE_META.baseServings),
    proteinG: Number(
      (WHOLE_CAKE_NUTRITION.proteinG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1),
    ),
    carbsG: Number(
      (WHOLE_CAKE_NUTRITION.carbsG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1),
    ),
    fatG: Number((WHOLE_CAKE_NUTRITION.fatG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number(
      (WHOLE_CAKE_NUTRITION.saturatedFatG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1),
    ),
    fibreG: Number(
      (WHOLE_CAKE_NUTRITION.fibreG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1),
    ),
    sugarG: Number(
      (WHOLE_CAKE_NUTRITION.sugarG / EGGLESS_ORANGE_CAKE_META.baseServings).toFixed(1),
    ),
    sodiumMg: Math.round(WHOLE_CAKE_NUTRITION.sodiumMg / EGGLESS_ORANGE_CAKE_META.baseServings),
  };

  const selectedTotal: EgglessOrangeNutritionValues = {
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
    [0.42, '⅓ + 1½ tbsp'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [0.83, '¾ + 1 tbsp'],
    [0.875, '⅞'],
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

export function formatScaledEgglessOrangeQuantity(
  ing: EgglessOrangeIngredient,
  servings: number,
): string {
  const factor = servings / EGGLESS_ORANGE_CAKE_META.baseServings;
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

// PART 17 — EXACTLY 10 VERBATIM FAQs WITH COMPLETE ANSWERS
export const EGGLESS_ORANGE_CAKE_FAQS: EgglessOrangeFaq[] = [
  {
    id: 'faq-1',
    question: 'Can I make eggless orange cake using fresh orange juice?',
    answer:
      'Yes. Fresh orange juice can provide natural citrus flavour and moisture. Use freshly extracted, strained juice and measure the amount specified in the recipe. Avoid adding extra juice because excess liquid can make the crumb heavy or soggy. Fresh juice should be balanced with the dry ingredients and other liquids.',
  },
  {
    id: 'faq-2',
    question: 'How do you get a strong orange flavor in homemade orange cake?',
    answer:
      'Use fragrant fresh orange zest along with freshly squeezed juice. The aromatic oils in the coloured outer peel contribute a strong citrus aroma. Grate only the orange outer skin and avoid the bitter white pith. Use a balanced amount of zest and juice so the cake keeps a soft texture.',
  },
  {
    id: 'faq-3',
    question: 'Can I use orange zest instead of orange extract in orange cake?',
    answer:
      'Yes. Fresh orange zest is a useful natural flavouring and can replace orange extract in many recipes, although the flavour intensity differs. Finely grate only the coloured peel. Adjust the quantity carefully because zest and extract are not direct one-to-one substitutes.',
  },
  {
    id: 'faq-4',
    question: 'Why does my eggless orange cake taste bitter?',
    answer:
      'Common reasons include grating the white pith, using bitter or unsuitable oranges, adding too much zest, or including seeds and excessive pith in the juice. Use fresh sweet oranges, strain the juice and grate only the coloured outer peel.',
  },
  {
    id: 'faq-5',
    question: 'How do you make eggless orange cake with whole wheat flour?',
    answer:
      'Whole wheat flour can be used, but it absorbs more liquid and generally produces a slightly denser crumb. Use a formula developed for whole wheat flour, measure accurately and allow sufficient moisture. Avoid simply replacing all-purpose flour cup-for-cup without checking batter consistency and baking results.',
  },
  {
    id: 'faq-6',
    question: 'Can I make orange cake without butter or condensed milk?',
    answer:
      'Yes. A homemade eggless orange cake can be made without butter or condensed milk. A suitable neutral vegetable oil can provide moisture, while a balanced combination of fresh orange juice and milk or another suitable liquid helps form the batter. Follow the quantities in the main recipe rather than making random substitutions.',
  },
  {
    id: 'faq-7',
    question: 'How do you make orange glaze for eggless orange cake?',
    answer:
      'A simple orange glaze can be made by gradually mixing sifted icing sugar with a small amount of fresh orange juice until smooth and pourable. Add the juice little by little to avoid making it too thin. Pour it over a completely cooled cake and allow it to set before slicing.',
  },
  {
    id: 'faq-8',
    question: 'Why does orange cake become dense after baking?',
    answer:
      'Overmixing, too much liquid, inaccurate flour measurements, expired baking powder, incorrect oven temperature or underbaking can produce a dense cake. Measure ingredients accurately, mix only until combined, preheat the oven and check the centre with a toothpick before removing the cake.',
  },
  {
    id: 'faq-9',
    question: 'Can I make eggless orange cake in a pressure cooker?',
    answer:
      "Yes, it may be possible in a suitable heavy-bottomed cooker using a heat-safe cake pan and an appropriate indirect-baking setup. Follow the cooker manufacturer's safety instructions. Never use water or a cooking arrangement that is incompatible with the cooker. Baking time varies, so check doneness carefully. Never seal or pressurize the cooker for this dry-baking method.",
  },
  {
    id: 'faq-10',
    question: 'How do you keep homemade orange cake fresh and moist?',
    answer:
      'Let the cake cool completely before storing it in an airtight container. Keep it away from heat and direct sunlight. Refrigerate when required by the ingredients or local food-safety guidance, and wrap it properly to prevent drying. For longer storage, wrap individual portions and freeze them. Thaw while wrapped to reduce moisture loss.',
  },
];

// PART 18 — 6 VERIFIED EXISTING CRAVE & COOK RELATED RECIPES (FRUIT CAKES FIRST, THEN CITRUS/EGGLESS)
export const EGGLESS_ORANGE_CAKE_RELATED: EgglessOrangeRelatedRecipe[] = [
  {
    title: 'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 7 mins',
    difficultyLabel: 'Easy',
    summary:
      'Classic homemade orange fruit cake baked with fresh orange zest, orange juice, optional soaked dried fruits, and glossy orange glaze.',
  },
  {
    title: 'Easy Eggless Strawberry Shortcake Recipe – Fluffy Biscuits, Fresh Strawberries & Whipped Cream',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-eggless-strawberry-shortcake',
    image: '/src/assets/images/eggless_strawberry_shortcake_hero_1798319748229.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '45 mins',
    difficultyLabel: 'Easy',
    summary:
      'Flaky golden eggless shortcake biscuits layered with macerated fresh strawberries and airy homemade vanilla whipped cream.',
  },
  {
    title: 'Homemade Eggless Fruit Cake Recipe – Rich, Soft & Loaded with Dry Fruits',
    path: '/recipes/category/cakes-baking/fruit-cakes/homemade-eggless-fruit-cake',
    image: '/src/assets/images/homemade_eggless_fruit_cake_hero_1798318617459.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 20 mins',
    difficultyLabel: 'Easy',
    summary:
      'Alcohol-free eggless dry fruit cake plumped in fresh orange juice with mixed dried fruits, toasted nuts, and warm spices.',
  },
  {
    title: 'Eggless Pineapple Cream Cake Recipe – Tropical Fruit Filling & Whipped Cream Layers',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake',
    image: '/src/assets/images/eggless_pineapple_cream_hero_1798317327517.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 15 mins',
    difficultyLabel: 'Medium',
    summary:
      'Soft bakery-style eggless vanilla sponge layered with caramelized fresh pineapple filling and whipped cream.',
  },
  {
    title: 'Easy Eggless Apple Cake Recipe – Soft, Moist & Fluffy Homemade Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake',
    image: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Cinnamon-kissed eggless homemade apple cake packed with juicy apple chunks and a tender yogurt-oil crumb.',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Soft, Zesty & Moist Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, fragrant egg-free lemon cake glazed with zesty fresh lemon icing for effortless citrus baking.',
  },
];
