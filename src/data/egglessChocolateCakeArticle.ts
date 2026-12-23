export const EGGLESS_CAKE_SLUG = 'easy-homemade-eggless-chocolate-cake';
export const EGGLESS_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake';

export const EGGLESS_CAKE_IMAGES = {
  hero: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
  ingredients: '/src/assets/images/eggless_choc_cake_ingredients_1798009514081.jpg',
  panPrep: '/src/assets/images/eggless_cake_pan_prep_1798012380647.jpg',
  dryWet: '/src/assets/images/eggless_choc_cake_dry_wet_1798009514727.jpg',
  wetMix: '/src/assets/images/eggless_cake_wet_mix_1798012380856.jpg',
  combineBatter: '/src/assets/images/eggless_cake_combine_batter_1798012381303.jpg',
  batterPan: '/src/assets/images/eggless_choc_cake_batter_pan_1798009517730.jpg',
  bakingOven: '/src/assets/images/eggless_cake_baking_oven_1798012380741.jpg',
  bakedCooling: '/src/assets/images/eggless_choc_cake_baked_cooling_1798009515433.jpg',
  unmould: '/src/assets/images/eggless_cake_unmould_slice_1798012383641.jpg',
  frostingButtercream: '/src/assets/images/eggless_choc_cake_frosting_1798009515349.jpg',
  frostingGanache: '/src/assets/images/eggless_cake_ganache_pour_1798012382828.jpg',
} as const;

export const EGGLESS_CAKE_META = {
  title: 'Easy Homemade Eggless Chocolate Cake',
  seoTitle: 'Easy Homemade Eggless Chocolate Cake Recipe – Soft, Moist & Rich',
  metaDescription:
    'Bake a soft, moist, deeply rich Easy Homemade Eggless Chocolate Cake using everyday pantry ingredients. Includes 1–20 serving calculator, grams-to-cups converter, step-by-step photos, nutrition estimates, frosting recipes, and storage tips.',
  shortSummary:
    'A soft, moist, deeply chocolatey eggless sponge made in two bowls with pantry staples—complete with step-by-step photos, 1–20 serving scaling, grams-to-cups conversion, nutrition estimates, and frosting guides.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategorySlug: 'chocolate-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Creator, CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-22',
  lastUpdated: '2026-12-22',
  baseServings: 8,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 15,
  cookMinutes: 35,
  totalMinutes: 50,
  coolingMinutes: 25,
  ovenTempCelsius: 180,
  ovenTempFahrenheit: 350,
  panSize: '8-inch (20 cm) round cake pan',
  difficulty: 'Beginner Friendly',
  tags: ['Beginner Friendly', 'Eggless', 'Vegetarian', 'Dessert'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_CAKE_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface Per100gNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export interface EgglessCakeIngredient {
  id: string;
  name: string;
  group: 'Dry Ingredients' | 'Wet Ingredients';
  amount: number;
  unit: string;
  metricGrams: number;
  altMeasure: string;
  nutritionPer100g: Per100gNutrition;
}

/**
 * Base recipe formulated for 8 generous slices (one 8-inch / 20 cm round cake).
 * Per-100g nutrition values reflect standard USDA FoodData Central baseline estimates
 * for plain, unfrosted cake ingredients.
 */
export const EGGLESS_CAKE_INGREDIENTS: EgglessCakeIngredient[] = [
  {
    id: 'flour',
    name: 'All-Purpose Flour (Maida)',
    group: 'Dry Ingredients',
    amount: 190,
    unit: 'g',
    metricGrams: 190,
    altMeasure: '1½ cups + 1 tbsp',
    nutritionPer100g: {
      calories: 364,
      proteinG: 10.3,
      carbsG: 76.3,
      fatG: 1.0,
      saturatedFatG: 0.2,
      sugarG: 0.3,
      fibreG: 2.7,
      sodiumMg: 2,
    },
  },
  {
    id: 'cocoa',
    name: 'Dutch-Process Cocoa Powder',
    group: 'Dry Ingredients',
    amount: 55,
    unit: 'g',
    metricGrams: 55,
    altMeasure: '⅔ cup',
    nutritionPer100g: {
      calories: 228,
      proteinG: 19.6,
      carbsG: 57.9,
      fatG: 13.7,
      saturatedFatG: 8.1,
      sugarG: 1.8,
      fibreG: 33.2,
      sodiumMg: 21,
    },
  },
  {
    id: 'white-sugar',
    name: 'Granulated White Sugar',
    group: 'Dry Ingredients',
    amount: 150,
    unit: 'g',
    metricGrams: 150,
    altMeasure: '¾ cup',
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 99.8,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'brown-sugar',
    name: 'Light Brown Sugar',
    group: 'Dry Ingredients',
    amount: 60,
    unit: 'g',
    metricGrams: 60,
    altMeasure: '¼ cup + 1 tbsp',
    nutritionPer100g: {
      calories: 380,
      proteinG: 0.1,
      carbsG: 98.1,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 97.0,
      fibreG: 0,
      sodiumMg: 28,
    },
  },
  {
    id: 'baking-powder',
    name: 'Baking Powder',
    group: 'Dry Ingredients',
    amount: 4,
    unit: 'g',
    metricGrams: 4,
    altMeasure: '1 tsp',
    nutritionPer100g: {
      calories: 53,
      proteinG: 0,
      carbsG: 27.7,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0.2,
      sodiumMg: 10600,
    },
  },
  {
    id: 'baking-soda',
    name: 'Baking Soda',
    group: 'Dry Ingredients',
    amount: 5,
    unit: 'g',
    metricGrams: 5,
    altMeasure: '1 tsp',
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 27360,
    },
  },
  {
    id: 'salt',
    name: 'Fine Salt',
    group: 'Dry Ingredients',
    amount: 3,
    unit: 'g',
    metricGrams: 3,
    altMeasure: '½ tsp',
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 38758,
    },
  },
  {
    id: 'espresso',
    name: 'Instant Espresso Powder (optional)',
    group: 'Dry Ingredients',
    amount: 2,
    unit: 'g',
    metricGrams: 2,
    altMeasure: '1 tsp',
    nutritionPer100g: {
      calories: 353,
      proteinG: 12.2,
      carbsG: 75.4,
      fatG: 0.5,
      saturatedFatG: 0.2,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 37,
    },
  },
  {
    id: 'yogurt',
    name: 'Plain Thick Yogurt (Curd)',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'g',
    metricGrams: 120,
    altMeasure: '½ cup',
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.5,
      carbsG: 4.7,
      fatG: 3.3,
      saturatedFatG: 2.1,
      sugarG: 4.7,
      fibreG: 0,
      sodiumMg: 46,
    },
  },
  {
    id: 'milk',
    name: 'Whole Milk',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'ml',
    metricGrams: 124,
    altMeasure: '½ cup',
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.2,
      carbsG: 4.8,
      fatG: 3.3,
      saturatedFatG: 1.9,
      sugarG: 5.1,
      fibreG: 0,
      sodiumMg: 43,
    },
  },
  {
    id: 'oil',
    name: 'Neutral Vegetable Oil',
    group: 'Wet Ingredients',
    amount: 80,
    unit: 'ml',
    metricGrams: 74,
    altMeasure: '⅓ cup',
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 10.3,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'vanilla',
    name: 'Pure Vanilla Extract',
    group: 'Wet Ingredients',
    amount: 10,
    unit: 'ml',
    metricGrams: 9,
    altMeasure: '2 tsp',
    nutritionPer100g: {
      calories: 288,
      proteinG: 0.1,
      carbsG: 12.7,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 12.7,
      fibreG: 0,
      sodiumMg: 9,
    },
  },
  {
    id: 'warm-water',
    name: 'Warm Water',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'ml',
    metricGrams: 120,
    altMeasure: '½ cup',
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
];

export interface DensityIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const CONVERTER_INGREDIENTS: DensityIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & levelled)', gramsPerCup: 120, note: 'Avoid scooping directly from the bag, which compacts flour up to 150 g/cup.'},
  {id: 'cocoa-powder', label: 'Unsweetened Cocoa Powder', gramsPerCup: 85, note: 'Sift lightly before measuring to remove packed lumps.'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: 'Level off across the top of a dry measuring cup.'},
  {id: 'brown-sugar', label: 'Brown Sugar (lightly packed)', gramsPerCup: 213, note: 'Pack gently so it holds the cup shape without crushing.'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar', gramsPerCup: 120, note: 'Ideal for buttercream and dusting finished cakes.'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '1 US cup = 2 sticks = 16 tbsp.'},
  {id: 'plain-yogurt', label: 'Plain Thick Yogurt (Curd)', gramsPerCup: 245, note: 'Use at room temperature for smooth batter mixing.'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: 'Equivalent to roughly 240 ml in a standard liquid cup.'},
  {id: 'neutral-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: 'Oil weighs less than water per cup (~0.92 g/ml).'},
  {id: 'dark-chocolate', label: 'Chopped Dark Chocolate / Chips', gramsPerCup: 170, note: 'Used for ganache and chocolate chip mix-ins.'},
  {id: 'heavy-cream', label: 'Heavy Whipping Cream', gramsPerCup: 238, note: 'Best chilled when whipping for frosting.'},
];

export interface EquipmentItem {
  id: string;
  name: string;
  iconKey: 'flame' | 'bowl' | 'scale' | 'utensils' | 'circle' | 'sparkles';
  alternative: string;
}

export const EGGLESS_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'oven',
    name: 'Oven (180°C / 350°F)',
    iconKey: 'flame',
    alternative: 'Covered heavy kadai or Dutch oven on low heat with a trivet.',
  },
  {
    id: 'mixing-bowls',
    name: '2 Mixing Bowls',
    iconKey: 'bowl',
    alternative: 'Any deep steel, glass, or ceramic bowls.',
  },
  {
    id: 'scale-cups',
    name: 'Measuring Cups or Kitchen Scale',
    iconKey: 'scale',
    alternative: 'Use the built-in grams-to-cups converter above.',
  },
  {
    id: 'whisk',
    name: 'Hand Whisk or Electric Mixer',
    iconKey: 'utensils',
    alternative: 'A balloon whisk works cleanly—no stand mixer required.',
  },
  {
    id: 'cake-pan',
    name: '8-Inch (20 cm) Round Cake Pan',
    iconKey: 'circle',
    alternative: '8×8-inch square tin or two 6-inch round pans.',
  },
  {
    id: 'spatula',
    name: 'Silicone Spatula',
    iconKey: 'sparkles',
    alternative: 'A wide wooden spoon for gentle folding.',
  },
];

export interface RecipeStep {
  stepNumber: number;
  title: string;
  timeHint: string;
  instruction: string;
  visualCue: string;
  image: string;
  imageAlt: string;
}

/**
 * 8 complete sequential steps covering every stage of preparation, baking,
 * cooling, and unmoulding — each with its own unique, dedicated photograph.
 */
export const EGGLESS_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    title: 'Prepare Ingredients & Line the Cake Pan',
    timeHint: '6 min',
    instruction:
      'Preheat your oven to 180°C (350°F) conventional (165°C fan). Bring the plain yogurt and milk to room temperature and weigh or level all ingredients. Lightly grease an 8-inch (20 cm) round cake pan with oil, press a fitted parchment circle flat into the bottom, and dust the inner rim lightly with cocoa powder for easy release without white flour marks.',
    visualCue: 'Wrinkle-free parchment base, lightly cocoa-dusted rim, and ingredients measured.',
    image: EGGLESS_CAKE_IMAGES.panPrep,
    imageAlt: '8-inch round metal cake pan lined with parchment paper and lightly dusted with cocoa powder alongside oil and brush',
  },
  {
    stepNumber: 2,
    title: 'Sift and Mix the Dry Ingredients',
    timeHint: '3 min',
    instruction:
      'Set a fine-mesh sieve over a large mixing bowl. Sift in the all-purpose flour, Dutch-process cocoa powder, baking powder, baking soda, fine salt, and optional espresso powder. Whisk in the granulated white sugar and light brown sugar until completely even and free of cocoa lumps.',
    visualCue: 'Uniform, fluffy cocoa-tinted dry mixture with no white streaks.',
    image: EGGLESS_CAKE_IMAGES.dryWet,
    imageAlt: 'Dry flour and cocoa mixture sifted cleanly into a glass mixing bowl beside baking bowls',
  },
  {
    stepNumber: 3,
    title: 'Whisk the Wet Ingredients',
    timeHint: '2 min',
    instruction:
      'In a second mixing bowl, whisk the room-temperature plain yogurt, whole milk, neutral vegetable oil, and pure vanilla extract together for 30–40 seconds until smooth and fully loosened.',
    visualCue: 'Creamy, glossy off-white liquid with tiny air bubbles along the rim.',
    image: EGGLESS_CAKE_IMAGES.wetMix,
    imageAlt: 'Stainless balloon whisk blending yogurt, milk, oil, and vanilla extract smoothly in a glass bowl',
  },
  {
    stepNumber: 4,
    title: 'Combine Batter & Check Consistency',
    timeHint: '2 min',
    instruction:
      'Pour the wet mixture into the dry ingredients and stir gently just until combined. Slowly stream in the warm water (not boiling) while whisking lightly so the cocoa blooms. Switch to a silicone spatula, scrape the bottom once, and stop—do not overmix.',
    visualCue: 'Silky, dark chocolate batter that falls from the spatula in a smooth, thick ribbon.',
    image: EGGLESS_CAKE_IMAGES.combineBatter,
    imageAlt: 'Baker lifting a silicone spatula to show glossy dark chocolate cake batter pouring in a smooth thick ribbon',
  },
  {
    stepNumber: 5,
    title: 'Pour Batter Into the Cake Pan',
    timeHint: '1 min',
    instruction:
      'Pour the glossy batter steadily into the centre of the prepared cake pan so it levels naturally. Gently tap the filled pan on the countertop 2 to 3 times to release large trapped air bubbles before baking.',
    visualCue: 'Even, glossy batter roughly two-thirds up the pan with small bubbles popping on top.',
    image: EGGLESS_CAKE_IMAGES.batterPan,
    imageAlt: 'Glossy chocolate cake batter poured evenly into a parchment-lined round metal baking pan',
  },
  {
    stepNumber: 6,
    title: 'Bake the Cake',
    timeHint: '32–38 min',
    instruction:
      'Place the pan on the middle rack of the preheated 180°C (350°F) oven. Bake undisturbed for the first 28 minutes—opening the oven door early causes sudden heat loss that can make an eggless sponge sink. Total baking time is usually 32–38 minutes.',
    visualCue: 'Top domes evenly, smells richly of cocoa, and begins pulling slightly from the rim.',
    image: EGGLESS_CAKE_IMAGES.bakingOven,
    imageAlt: 'Round eggless chocolate cake rising evenly inside a warmly lit home oven on the middle rack',
  },
  {
    stepNumber: 7,
    title: 'Check Doneness & Cool on a Wire Rack',
    timeHint: '15 min rest',
    instruction:
      'Insert a clean wooden toothpick into the centre of the cake at 32 minutes. It is done when it comes out clean or with 1–2 tiny moist crumbs (never wet batter). Let the cake rest inside the pan on a wire rack for 10–15 minutes so the tender crumb sets.',
    visualCue: 'Clean toothpick with minimal moist crumbs; cake springs back when lightly pressed.',
    image: EGGLESS_CAKE_IMAGES.bakedCooling,
    imageAlt: 'Freshly baked eggless chocolate cake resting on a wire rack next to a clean wooden toothpick',
  },
  {
    stepNumber: 8,
    title: 'Unmould & Prepare for Decoration',
    timeHint: '30–45 min full cool',
    instruction:
      'Run a thin knife around the edge, invert the cake onto a wire rack, peel away the parchment paper, and flip upright onto a serving stand. Cool completely to room temperature before slicing or spreading buttercream or ganache so frosting never melts.',
    visualCue: 'Firm straight edges, flat cool base, and tender crumb ready to frost.',
    image: EGGLESS_CAKE_IMAGES.unmould,
    imageAlt: 'Completely cooled unfrosted round dark chocolate sponge cake resting on a white ceramic cake stand',
  },
];

export const EGGLESS_CAKE_TIPS: string[] = [
  'Measure flour and cocoa accurately—use a digital scale or spoon-and-level instead of scooping straight from the bag.',
  'Avoid overmixing once wet and dry meet; fold just until smooth so the sponge stays light instead of dense.',
  'Preheat the oven fully to 180°C (350°F) before mixing the final warm-water batter so baking soda activates in the oven.',
  'Do not open the oven door during the first 28 minutes, or trapped steam can escape and sink the centre.',
  'Check doneness with a toothpick—clean wood or two tiny moist crumbs beats waiting until the sponge dries out.',
  'Cool the cake completely to room temperature before slicing or applying any frosting or ganache.',
];

export interface StoragePoint {
  label: string;
  timing: string;
  detail: string;
}

export const EGGLESS_CAKE_STORAGE: StoragePoint[] = [
  {
    label: 'Room Temperature',
    timing: 'Plain: up to 3 days · Perishable frosting: max 2 hrs',
    detail: 'Keep unfrosted cake tightly wrapped or inside an airtight cake dome away from heat and sunlight.',
  },
  {
    label: 'Refrigerator (4°C / 40°F or below)',
    timing: 'Plain: 5–6 days · Perishable frosting: 3–4 days',
    detail: 'Store whipped cream, fruit, or dairy-ganache frosted cakes covered in the fridge; bring slices out 15–20 min before serving.',
  },
  {
    label: 'Freezer (-18°C / 0°F)',
    timing: 'Plain: 2–3 months · Frosted: up to 1 month',
    detail: 'Best frozen unfrosted as whole layers or individual slices.',
  },
  {
    label: 'Proper Wrapping',
    timing: 'Double-layer seal for freezing',
    detail: 'Wrap cooled cake snugly in cling film, then add a layer of foil or place inside a labelled airtight freezer bag.',
  },
  {
    label: 'Safe Thawing',
    timing: 'Overnight in fridge',
    detail: 'Thaw wrapped cake overnight in the refrigerator so condensation stays outside the wrap, then rest 20 min at room temperature.',
  },
];

export const EGGLESS_CAKE_STORAGE_NOTE =
  'Plain baked cake stays stable longer at cool room temperature, whereas cakes topped with fresh cream, dairy ganache, cream cheese, or fresh fruit are perishable and must be refrigerated promptly. Discard if you notice mould, sour odour, or slimy texture.';

export interface FrostingOption {
  id: string;
  name: string;
  prepTime: string;
  image: string;
  imageAlt: string;
  ingredients: {qty: string; item: string}[];
  steps: string[];
  decorateTip: string;
}

export const EGGLESS_CAKE_FROSTINGS: FrostingOption[] = [
  {
    id: 'buttercream',
    name: 'Chocolate Buttercream Frosting',
    prepTime: '10 min',
    image: EGGLESS_CAKE_IMAGES.frostingButtercream,
    imageAlt: 'Smooth chocolate buttercream frosting being spread cleanly onto a homemade chocolate cake',
    ingredients: [
      {qty: '150 g (⅔ cup)', item: 'unsalted butter, softened'},
      {qty: '240 g (2 cups)', item: 'powdered / icing sugar, sifted'},
      {qty: '45 g (½ cup)', item: 'unsweetened cocoa powder, sifted'},
      {qty: '30–45 ml (2–3 tbsp)', item: 'whole milk or heavy cream'},
      {qty: '1 tsp', item: 'pure vanilla extract'},
      {qty: '⅛ tsp', item: 'fine salt'},
    ],
    steps: [
      'Beat softened butter for 2 minutes until pale and creamy.',
      'Mix in sifted cocoa powder and half the icing sugar on low speed.',
      'Add remaining sugar, vanilla, salt, and 2 tbsp milk; beat 2–3 minutes until fluffy.',
      'Add the third tablespoon of milk if needed for smoother spreading.',
    ],
    decorateTip:
      'Spread a thin crumb coat first, chill 15 minutes, then swirl on the final coat with an offset spatula.',
  },
  {
    id: 'ganache',
    name: 'Chocolate Ganache',
    prepTime: '12 min (+ resting)',
    image: EGGLESS_CAKE_IMAGES.frostingGanache,
    imageAlt: 'Silky mirror-glossy dark chocolate ganache pouring over a round chocolate cake on a wire rack',
    ingredients: [
      {qty: '200 g (1¼ cups)', item: 'dark chocolate (55–70%), finely chopped'},
      {qty: '200 ml (¾ cup + 1 tbsp)', item: 'heavy whipping cream (35% fat)'},
      {qty: '15 g (1 tbsp)', item: 'unsalted butter (optional, for shine)'},
      {qty: '½ tsp', item: 'pure vanilla extract (optional)'},
    ],
    steps: [
      'Place finely chopped dark chocolate inside a heat-safe bowl.',
      'Heat heavy cream just until tiny bubbles form around the rim (do not boil).',
      'Pour hot cream over the chocolate and wait 3 minutes untouched.',
      'Stir slowly from the centre outward until glossy and smooth; mix in butter and vanilla if using.',
      'Cool 10–15 minutes to pourable glaze, or chill 45 minutes and whisk lightly to spread thick.',
    ],
    decorateTip:
      'Place the cooled cake on a wire rack over parchment and pour slowly into the centre so glossy drips run evenly down the sides.',
  },
];

export interface RecipeFaqEntry {
  question: string;
  answer: string;
}

/**
 * Exactly 5 concise, practical FAQs for homemade eggless chocolate cake.
 */
export const EGGLESS_CAKE_FAQS: RecipeFaqEntry[] = [
  {
    question: 'Why did my chocolate cake become dry?',
    answer:
      'Over-measuring flour, overbaking past the moist-crumb toothpick stage, or swapping the oil for butter usually causes dryness. Weigh ingredients when possible and remove the cake when a toothpick comes out with one or two tiny moist crumbs.',
  },
  {
    question: 'Can I make this cake without an oven?',
    answer:
      'Yes. Preheat a heavy-bottomed covered kadai or Dutch oven with a metal trivet inside on low-medium heat for 10 minutes. Place the lined cake pan on the trivet, cover tightly, and bake on low flame for about 38–45 minutes until a toothpick emerges clean.',
  },
  {
    question: 'How do I know when the cake is fully baked?',
    answer:
      'Insert a clean wooden toothpick into the very centre around 32 minutes. It is ready when the skewer shows clean wood or a couple of soft moist crumbs—never wet batter—and the top springs back lightly when gently pressed.',
  },
  {
    question: 'Can I replace an ingredient if I run out?',
    answer:
      'Yes. Swap whole milk 1:1 with unsweetened oat or soy milk, replace plain yogurt with sour cream or vegan yogurt, or use natural unsweetened cocoa powder instead of Dutch-process cocoa. Keep the oil, leaveners, and warm water ratio the same for reliable rise.',
  },
  {
    question: 'How should I store the finished cake?',
    answer:
      'Keep an unfrosted cake airtight at cool room temperature for up to 3 days. Once frosted with buttercream, dairy ganache, or whipped cream, refrigerate it covered for 3–4 days and bring slices to room temperature for 15–20 minutes before serving.',
  },
];

/**
 * Valid existing CRAVE & COOK recipe slugs for the Related Recipes section.
 */
export const RELATED_RECIPE_SLUGS: string[] = [
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
  'no-bake-chocolate-biscuit-cake',
  'velvety-red-velvet-cake',
  'classic-vanilla-celebration-cake',
  'chewy-walnut-chocolate-brownies',
];

export interface NutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

/**
 * Calculates ingredient-derived nutrition estimates for both a single serving
 * and the total scaled batch (1–20 servings). Base ingredients represent 8 servings.
 */
export function calculateEgglessCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_CAKE_META.minServings,
    Math.min(
      EGGLESS_CAKE_META.maxServings,
      Math.round(servings) || EGGLESS_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_CAKE_META.baseServings;

  const baseTotals = EGGLESS_CAKE_INGREDIENTS.reduce<NutritionMetrics>(
    (acc, ing) => {
      const factor = ing.metricGrams / 100;
      acc.calories += ing.nutritionPer100g.calories * factor;
      acc.proteinG += ing.nutritionPer100g.proteinG * factor;
      acc.carbsG += ing.nutritionPer100g.carbsG * factor;
      acc.fatG += ing.nutritionPer100g.fatG * factor;
      acc.saturatedFatG += ing.nutritionPer100g.saturatedFatG * factor;
      acc.sugarG += ing.nutritionPer100g.sugarG * factor;
      acc.fibreG += ing.nutritionPer100g.fibreG * factor;
      acc.sodiumMg += ing.nutritionPer100g.sodiumMg * factor;
      return acc;
    },
    {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  );

  const perServing: NutritionMetrics = {
    calories: Math.round(baseTotals.calories / EGGLESS_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / EGGLESS_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / EGGLESS_CAKE_META.baseServings),
  };

  const batchTotal: NutritionMetrics = {
    calories: Math.round(baseTotals.calories * scale),
    proteinG: Number((baseTotals.proteinG * scale).toFixed(1)),
    carbsG: Number((baseTotals.carbsG * scale).toFixed(1)),
    fatG: Number((baseTotals.fatG * scale).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG * scale).toFixed(1)),
    sugarG: Number((baseTotals.sugarG * scale).toFixed(1)),
    fibreG: Number((baseTotals.fibreG * scale).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg * scale),
  };

  return {
    servings: safeServings,
    perServing,
    batchTotal,
  };
}

/**
 * Accurate proportional scaling display avoiding aggressive rounding on small
 * baking quantities (e.g. baking soda, salt, espresso powder).
 */
export function formatScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const remainder = cups - whole;
  const fractions: {val: number; label: string}[] = [
    {val: 0, label: ''},
    {val: 0.125, label: '⅛'},
    {val: 0.25, label: '¼'},
    {val: 0.333, label: '⅓'},
    {val: 0.5, label: '½'},
    {val: 0.667, label: '⅔'},
    {val: 0.75, label: '¾'},
    {val: 1, label: ''},
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const f of fractions) {
    const diff = Math.abs(remainder - f.val);
    if (diff < minDiff) {
      minDiff = diff;
      best = f;
    }
  }
  const adjWhole = best.val === 1 ? whole + 1 : whole;
  if (adjWhole === 0 && !best.label) {
    return `${(cups * 16).toFixed(1).replace(/\.0$/, '')} tbsp`;
  }
  const parts = [adjWhole > 0 ? String(adjWhole) : '', best.label].filter(Boolean).join(' ');
  const isSingular = adjWhole === 1 && !best.label;
  return `${parts} ${isSingular ? 'cup' : 'cups'}`;
}
