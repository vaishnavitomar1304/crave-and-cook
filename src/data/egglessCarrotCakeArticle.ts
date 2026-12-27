export const EGGLESS_CARROT_SLUG = 'easy-eggless-carrot-cake';
export const EGGLESS_CARROT_PATH =
  '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake';

export const EGGLESS_CARROT_IMAGES = {
  hero: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
  ingredients: '/src/assets/images/eggless-carrot-cake-step-01-ingredients.jpg',
  preparePan: '/src/assets/images/eggless-carrot-cake-step-02-preparing-pan.jpg',
  grateCarrots: '/src/assets/images/eggless-carrot-cake-step-03-grating-carrots.jpg',
  dryIngredients: '/src/assets/images/eggless-carrot-cake-step-04-mixing-dry-ingredients.jpg',
  wetYogurt: '/src/assets/images/eggless-carrot-cake-step-05-whisking-wet-yogurt.jpg',
  foldCarrots: '/src/assets/images/eggless-carrot-cake-step-06-folding-carrots.jpg',
  pourBatter: '/src/assets/images/eggless-carrot-cake-step-07-pouring-batter-pan.jpg',
  bakingCake: '/src/assets/images/eggless-carrot-cake-step-08-baking-cake.jpg',
  coolingCake: '/src/assets/images/eggless-carrot-cake-step-09-cooling-cake.jpg',
  whipFrosting: '/src/assets/images/eggless-carrot-cake-step-10-whipping-frosting.jpg',
  applyFrosting: '/src/assets/images/eggless-carrot-cake-step-11-applying-frosting.jpg',
  garnishSlice: '/src/assets/images/eggless-carrot-cake-step-12-garnish-and-slice.jpg',
} as const;

export const EGGLESS_CARROT_META = {
  title: 'Easy Eggless Carrot Cake Recipe (Moist, Soft & Homemade)',
  seoTitle: 'Easy Eggless Carrot Cake Recipe (Moist, Soft & Homemade)',
  metaDescription:
    'Bake an irresistibly soft, moist homemade Eggless Carrot Cake without eggs using thick plain yogurt, neutral oil, warm cinnamon and nutmeg, freshly grated carrots, and silky cream cheese frosting. Includes 1–20 serving and nutrition calculators, density-based grams-to-cups converter, chronological steps, safe storage guidance, and 5 FAQs.',
  shortSummary:
    'A soft, moist, beginner-friendly homemade carrot cake made completely without eggs—combining thick plain yogurt, freshly grated carrots, warm cinnamon, and silky cream cheese frosting in one simple 8-inch pan.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Carrot Cakes',
  subcategorySlug: 'carrot-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 20,
  cookMinutes: 38,
  coolMinutes: 55,
  frostMinutes: 12,
  totalActiveMinutes: 32,
  totalMinutes: 125,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan (2.5–3 inches deep)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'American & International',
  dietaryLabel: 'Egg-Free · Vegetarian',
  tags: ['Eggless Carrot Cake', 'Egg-Free', 'Moist & Soft', 'Cream Cheese Frosting', 'Beginner-Friendly'],
  keywords: [
    'eggless carrot cake',
    'easy eggless carrot cake recipe',
    'moist eggless carrot cake',
    'soft carrot cake without eggs',
    'homemade eggless carrot cake',
    'carrot cake without eggs yogurt',
    'easy egg-free carrot cake with cream cheese frosting',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_CARROT_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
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

export type EgglessCarrotIngredientGroup =
  | 'Eggless Carrot Cake Ingredients'
  | 'Cream Cheese Frosting Ingredients'
  | 'Optional Additions & Simple Garnish';

export interface EgglessCarrotIngredient {
  id: string;
  group: EgglessCarrotIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const EGGLESS_CARROT_INGREDIENTS: EgglessCarrotIngredient[] = [
  {
    id: 'ecc-flour',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'All-purpose flour (spooned and levelled)',
    amount: 200,
    unit: 'g',
    altMeasure: '1½ cups + 1 tbsp',
    metricGrams: 200,
    notes: 'Provides gentle structure so the egg-free crumb rises tall without feeling heavy.',
    includeInBaseNutrition: true,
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
    id: 'ecc-baking-powder',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Baking powder',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '6 g',
    metricGrams: 6,
    notes: 'Primary leavening lift in an eggless batter.',
    includeInBaseNutrition: true,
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
    id: 'ecc-baking-soda',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Baking soda',
    amount: 0.75,
    unit: 'tsp',
    altMeasure: '3.5 g',
    metricGrams: 3.5,
    notes: 'Reacts with plain yogurt and vinegar for a light, springy crumb.',
    includeInBaseNutrition: true,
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
    id: 'ecc-cinnamon',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Ground cinnamon',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '4 g',
    metricGrams: 4,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 247,
      proteinG: 4.0,
      carbsG: 80.6,
      fatG: 1.2,
      saturatedFatG: 0.3,
      sugarG: 2.2,
      fibreG: 53.1,
      sodiumMg: 10,
    },
  },
  {
    id: 'ecc-nutmeg',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Ground nutmeg',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '0.6 g',
    metricGrams: 0.6,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 525,
      proteinG: 5.8,
      carbsG: 49.3,
      fatG: 36.3,
      saturatedFatG: 25.9,
      sugarG: 2.9,
      fibreG: 20.8,
      sodiumMg: 16,
    },
  },
  {
    id: 'ecc-salt',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Fine sea salt',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '3 g',
    metricGrams: 3,
    includeInBaseNutrition: true,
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
    id: 'ecc-yogurt',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Full-fat plain yogurt or thick curd (room temperature)',
    amount: 180,
    unit: 'g',
    altMeasure: '¾ cup',
    metricGrams: 180,
    notes: 'Replaces eggs by adding dairy protein, gentle tang, and plush moisture.',
    includeInBaseNutrition: true,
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
    id: 'ecc-milk',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Whole milk (room temperature)',
    amount: 90,
    unit: 'ml',
    altMeasure: '⅜ cup (6 tbsp)',
    metricGrams: 93,
    notes: 'Loosens the batter to an even, pourable consistency.',
    includeInBaseNutrition: true,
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
    id: 'ecc-vinegar',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Apple cider vinegar (or fresh lemon juice)',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 ml',
    metricGrams: 5,
    notes: 'Boosts baking soda activation for a soft, airy egg-free rise without sour taste.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 21,
      proteinG: 0,
      carbsG: 0.9,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0.4,
      fibreG: 0,
      sodiumMg: 5,
    },
  },
  {
    id: 'ecc-oil',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Neutral vegetable or sunflower oil',
    amount: 100,
    unit: 'ml',
    altMeasure: '⅓ cup + 4 tsp (92 g)',
    metricGrams: 92,
    notes: 'Liquid oil keeps eggless carrot cake tender straight from the refrigerator.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 7.4,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'ecc-brown-sugar',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Light brown sugar (packed)',
    amount: 100,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 100,
    notes: 'Adds gentle molasses warmth and locks moisture into the crumb.',
    includeInBaseNutrition: true,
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
    id: 'ecc-white-sugar',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Granulated white sugar',
    amount: 65,
    unit: 'g',
    altMeasure: '⅓ cup',
    metricGrams: 65,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 100,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'ecc-vanilla',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Pure vanilla extract',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '7.5 ml',
    metricGrams: 7.5,
    includeInBaseNutrition: true,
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
    id: 'ecc-carrots',
    group: 'Eggless Carrot Cake Ingredients',
    name: 'Freshly grated carrots (finely shredded)',
    amount: 180,
    unit: 'g',
    altMeasure: '1½ cups lightly packed',
    metricGrams: 180,
    notes: 'Hand-grate fresh carrots finely; skip dry bagged pre-shredded carrots.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 41,
      proteinG: 0.9,
      carbsG: 9.6,
      fatG: 0.2,
      saturatedFatG: 0,
      sugarG: 4.7,
      fibreG: 2.8,
      sodiumMg: 69,
    },
  },
  {
    id: 'ecc-cream-cheese',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 200,
    unit: 'g',
    altMeasure: '7 oz',
    metricGrams: 200,
    notes: 'Use block-style cream cheese rather than spreadable tub cream cheese.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 342,
      proteinG: 5.9,
      carbsG: 4.1,
      fatG: 34.2,
      saturatedFatG: 19.3,
      sugarG: 3.2,
      fibreG: 0,
      sodiumMg: 321,
    },
  },
  {
    id: 'ecc-butter',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Unsalted butter (softened)',
    amount: 60,
    unit: 'g',
    altMeasure: '¼ cup (4 tbsp)',
    metricGrams: 60,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 717,
      proteinG: 0.9,
      carbsG: 0.1,
      fatG: 81.1,
      saturatedFatG: 51.4,
      sugarG: 0.1,
      fibreG: 0,
      sodiumMg: 11,
    },
  },
  {
    id: 'ecc-powdered-sugar',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Powdered sugar (sifted)',
    amount: 180,
    unit: 'g',
    altMeasure: '1½ cups',
    metricGrams: 180,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 389,
      proteinG: 0,
      carbsG: 99.8,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 97.8,
      fibreG: 0,
      sodiumMg: 2,
    },
  },
  {
    id: 'ecc-frosting-vanilla',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Pure vanilla extract (for frosting)',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 ml',
    metricGrams: 5,
    includeInBaseNutrition: true,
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
    id: 'ecc-frosting-salt',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Fine sea salt (tiny pinch for balance)',
    amount: 0.125,
    unit: 'tsp',
    altMeasure: '0.7 g',
    metricGrams: 0.7,
    includeInBaseNutrition: true,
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
    id: 'ecc-opt-nuts',
    group: 'Optional Additions & Simple Garnish',
    name: 'Optional: Chopped walnuts, pecans, or golden raisins (fold-in)',
    amount: 45,
    unit: 'g',
    altMeasure: '⅓ cup',
    metricGrams: 45,
    notes: 'Completely optional—omit for a pure, nut-free eggless carrot cake.',
    includeInBaseNutrition: false,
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
  {
    id: 'ecc-opt-garnish',
    group: 'Optional Additions & Simple Garnish',
    name: 'Optional: Fresh carrot ribbon curl & light dust of cinnamon',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '~8 g',
    metricGrams: 8,
    notes: 'Simple artisan bakery finish on top of swirled frosting.',
    includeInBaseNutrition: false,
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

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const EGGLESS_CARROT_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose Flour',
    gramsPerCup: 125,
    defaultGrams: 200,
    note: 'Spooned lightly and levelled—packing directly from the bag makes eggless cake dense.',
  },
  {
    id: 'carrots',
    label: 'Freshly Grated Carrots',
    gramsPerCup: 115,
    defaultGrams: 180,
    note: 'Lightly packed fine fresh carrot shreds; seasonal moisture varies slightly.',
  },
  {
    id: 'yogurt',
    label: 'Thick Plain Yogurt / Curd',
    gramsPerCup: 245,
    defaultGrams: 180,
    note: 'Full-fat plain yogurt weighs roughly 245 g per standard 240 ml US cup.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 93,
    note: '90 ml whole milk equals ⅜ cup (6 tbsp) and weighs approximately 93 g.',
  },
  {
    id: 'brown-sugar',
    label: 'Light Brown Sugar (packed)',
    gramsPerCup: 213,
    defaultGrams: 100,
    note: 'Measured firmly packed into the measuring cup.',
  },
  {
    id: 'white-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 65,
    note: 'Levelled evenly across a standard 240 ml US cup.',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 92,
    note: '100 ml neutral oil weighs approximately 92 g.',
  },
  {
    id: 'cream-cheese',
    label: 'Brick Cream Cheese',
    gramsPerCup: 232,
    defaultGrams: 200,
    note: 'Standard 8 oz US block equals about 227 g.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 60,
    note: '¼ cup (4 US tbsp) equals roughly 57–60 g.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (sifted)',
    gramsPerCup: 120,
    defaultGrams: 180,
    note: 'Sift before measuring so frosting whips smooth without grit.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const EGGLESS_CARROT_EQUIPMENT: EquipmentItem[] = [
  {name: 'Preheated Oven', detail: '175°C (350°F), centre rack for steady baking.', iconKey: 'flame'},
  {
    name: '8-Inch Round Cake Pan',
    detail: 'Deep 20 cm pan greased and lined with a parchment circle.',
    iconKey: 'circle',
  },
  {
    name: 'Two Mixing Bowls',
    detail: 'One for sifted spiced flour and one for yogurt-oil wet base.',
    iconKey: 'bowl',
  },
  {name: 'Fine Box Grater', detail: 'Shreds fresh peeled carrots finely so they melt into the crumb.', iconKey: 'utensils'},
  {
    name: 'Balloon Whisk & Silicone Spatula',
    detail: 'Whisks yogurt smooth and gently folds carrots without overmixing.',
    iconKey: 'utensils',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Keeps flour-to-yogurt moisture balanced in eggless baking.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Hand Mixer',
    detail: 'Whips cream cheese frosting light, glossy, and lump-free.',
    iconKey: 'sparkles',
  },
  {
    name: 'Wire Cooling Rack & Offset Spatula',
    detail: 'Cools cake cleanly and creates effortless frosting swirls.',
    iconKey: 'circle',
  },
];

export interface RecipeStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  durationHint?: string;
  tip?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export const EGGLESS_CARROT_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Measure and Arrange All Egg-Free Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Bring plain yogurt (180 g), whole milk (90 ml), cream cheese (200 g), and unsalted butter (60 g) to cool room temperature, and measure flour (200 g), baking powder (1½ tsp), baking soda (¾ tsp), cinnamon (1½ tsp), nutmeg (¼ tsp), salt (½ tsp), light brown sugar (100 g), white sugar (65 g), oil (100 ml), apple cider vinegar (1 tsp), vanilla extract, and fresh carrots (180 g).',
    durationHint: '6 min',
    image: EGGLESS_CARROT_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of egg-free carrot cake ingredients arranged on cream travertine around one parchment-lined 8-inch silver cake pan including thick plain yogurt, milk pitcher, apple cider vinegar, vegetable oil, grated carrots, flour, sugars, spices, cream cheese, butter, and powdered sugar with zero eggs',
    imageCaption: 'Room-temperature yogurt and milk emulsify smoothly with oil for a plush eggless crumb.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pan',
    title: 'Grease and Line the 8-Inch Cake Pan',
    instruction:
      'Brush the bottom and sides of one deep 8-inch (20 cm) round cake pan lightly with neutral oil or softened butter. Press a neatly trimmed round sheet of parchment paper across the bottom so the tender eggless sponge releases cleanly.',
    durationHint: '2 min',
    image: EGGLESS_CARROT_IMAGES.preparePan,
    imageAlt:
      'Baker pressing a neatly trimmed parchment paper circle into one greased deep brushed-silver 8-inch round cake pan beside softened butter, pastry brush, and scissors on cream travertine',
    imageCaption: 'Lining the bottom with parchment ensures the tender eggless cake lifts out smoothly.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Grate Carrots',
    title: 'Wash, Peel, and Finely Grate Fresh Carrots',
    instruction:
      'Wash and peel 2–3 medium fresh carrots, trim both ends, and grate them finely on a stainless steel box grater until you have 180 g (1½ cups lightly packed) of soft, bright-orange shreds.',
    durationHint: '4 min',
    tip: 'Fine hand-grated shreds soften completely during baking and release natural sweetness—avoid coarse pre-shredded bagged carrots.',
    image: EGGLESS_CARROT_IMAGES.grateCarrots,
    imageAlt:
      'Baker freshly grating a peeled bright orange carrot on the fine side of a stainless steel box grater over a walnut cutting board on sunlit travertine',
    imageCaption: 'Finely shredded fresh carrots soften into the crumb for tender texture in every bite.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Dry Mixture',
    title: 'Sift and Whisk the Dry Ingredients and Spices',
    instruction:
      'Sift spooned-and-levelled all-purpose flour (200 g), baking powder (1½ tsp), baking soda (¾ tsp), ground cinnamon (1½ tsp), ground nutmeg (¼ tsp), and fine sea salt (½ tsp) into a medium bowl, then whisk gently for 15 seconds so leaveners and spices distribute evenly.',
    durationHint: '2 min',
    image: EGGLESS_CARROT_IMAGES.dryIngredients,
    imageAlt:
      'Baker whisking sifted all-purpose flour, cinnamon, nutmeg, baking powder, baking soda, and fine sea salt inside a speckled stoneware bowl beside a fine-mesh sieve on cream travertine',
    imageCaption: 'Sifting and whisking together distributes leaveners and warm spices evenly through the flour.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Wet Mixture',
    title: 'Whisk Yogurt, Sugars, Oil, Milk, Vinegar, and Vanilla',
    instruction:
      'In a large mixing bowl, whisk thick plain yogurt (180 g), packed light brown sugar (100 g), and granulated white sugar (65 g) until smooth and glossy. Whisk in neutral vegetable oil (100 ml), room-temperature whole milk (90 ml), apple cider vinegar (1 tsp), and pure vanilla extract (1½ tsp) until completely blended and lump-free.',
    durationHint: '2 min',
    tip: 'Whisking sugar into yogurt and oil thoroughly dissolves brown sugar crystals before flour goes in.',
    image: EGGLESS_CARROT_IMAGES.wetYogurt,
    imageAlt:
      'Baker whisking egg-free thick plain yogurt, brown and white sugars, vegetable oil, whole milk, apple cider vinegar, and vanilla inside a speckled stoneware bowl until smooth, glossy, and pale golden-caramel',
    imageCaption: 'Whisking the yogurt, sugars, oil, and milk into a glossy emulsion creates a velvety egg-free base.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Combine & Fold',
    title: 'Combine Wet and Dry Mixtures and Fold in Grated Carrots',
    instruction:
      'Add the sifted dry spiced flour mixture to the wet yogurt bowl in two calm additions, folding gently with a silicone spatula just until almost no flour streaks remain. Scatter all 180 g of freshly grated carrots over the glossy golden batter (plus optional 45 g chopped walnuts or raisins only if desired) and fold gently until evenly distributed without overmixing.',
    durationHint: '2 min',
    image: EGGLESS_CARROT_IMAGES.foldCarrots,
    imageAlt:
      'Baker folding bright freshly grated orange carrots into smooth golden-amber eggless yogurt-spiced cake batter inside a speckled stoneware bowl with a cream-and-wood silicone spatula',
    imageCaption: 'Gentle folding preserves the airy reaction between yogurt, vinegar, and baking soda.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Fill Pan',
    title: 'Pour the Batter into the Prepared Pan and Level',
    instruction:
      'Scrape the finished glossy eggless carrot cake batter right into your parchment-lined 8-inch round pan. Smooth the top gently with your spatula and tap the pan twice softly on the counter to release trapped air bubbles.',
    durationHint: '1 min',
    image: EGGLESS_CARROT_IMAGES.pourBatter,
    imageAlt:
      'Baker scraping glossy golden-amber eggless carrot cake batter flecked with orange grated carrots from a speckled stoneware bowl into one parchment-lined brushed-silver 8-inch round cake pan using a silicone spatula',
    imageCaption: 'Pouring the smooth carrot batter into one deep 8-inch pan creates a plush tall sponge.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Bake',
    title: 'Bake at 175°C (350°F) Until Golden and Set',
    instruction:
      'Slide the filled pan onto the centre rack of your preheated 175°C (350°F) oven and bake for 36–42 minutes without opening the door during the first 30 minutes. Egg-free yogurt cakes need steady, undisturbed heat so the moist centre rises cleanly and does not dip.',
    durationHint: '36–42 min',
    image: EGGLESS_CARROT_IMAGES.bakingCake,
    imageAlt:
      'One deep brushed-silver 8-inch round pan of homemade Eggless Carrot Cake baking and rising into a tall golden-amber dome flecked with carrot shreds on the centre oven rack',
    imageCaption: 'Undisturbed steady oven heat helps the egg-free yogurt crumb rise tall and evenly.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Check & Cool',
    title: 'Test for Doneness and Cool Completely on a Wire Rack',
    instruction:
      'Begin testing at minute 36 by inserting a clean wooden toothpick into the centre—it should come out clean or with one or two moist golden crumbs (never wet batter). Rest the baked cake 12 minutes in the pan on a cooling rack, run a thin knife around the rim, invert onto the wire rack, peel off the parchment circle, and cool completely to room temperature (about 50–55 minutes).',
    durationHint: '55 min cool',
    tip: 'Never frost an eggless carrot cake while even slightly warm—cream cheese frosting will melt and slide immediately.',
    image: EGGLESS_CARROT_IMAGES.coolingCake,
    imageAlt:
      'Tall freshly baked golden-amber single-layer 8-inch Eggless Carrot Cake resting on a stainless wire cooling rack beside a tested toothpick, peeled parchment circle, and empty cake pan on sunlit travertine',
    imageCaption: 'Cooling completely locks in moisture and gives the cream cheese frosting a firm surface.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Make Frosting',
    title: 'Whip Smooth Cream Cheese Frosting',
    instruction:
      'Beat softened full-fat brick cream cheese (200 g) and softened unsalted butter (60 g) in a clean bowl with an electric hand mixer on medium speed for 2 minutes until pale ivory and silky. Lower the speed, gradually blend in sifted powdered sugar (180 g), pure vanilla extract (1 tsp), and a tiny pinch of fine sea salt (⅛ tsp), then whip briefly on medium until smooth and spreadable—stop promptly so it stays thick.',
    durationHint: '4 min',
    tip: 'If your kitchen feels warm, chill the whipped frosting 15 minutes before spreading.',
    image: EGGLESS_CARROT_IMAGES.whipFrosting,
    imageAlt:
      'Baker whipping softened cream cheese, unsalted butter, sifted powdered sugar, vanilla, and fine salt into silky pale ivory cream cheese frosting inside a speckled stoneware bowl with a matte-white electric hand mixer',
    imageCaption: 'Stop whipping as soon as silky soft swirls form so the cream cheese frosting stays thick.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Frost Cake',
    title: 'Spread and Swirl the Cream Cheese Frosting',
    instruction:
      'Place the completely cooled Eggless Carrot Cake onto a flat serving plate or platter. For an effortless single-layer finish, pile the velvety cream cheese frosting on top and swoop gentle swirls outward with an offset spatula (or optionally slice the tall cooled cake horizontally in half first to spread a thin ribbon of frosting inside before finishing the top and soft semi-frosted edges).',
    durationHint: '5 min',
    image: EGGLESS_CARROT_IMAGES.applyFrosting,
    imageAlt:
      'Baker swirling velvety pale ivory cream cheese frosting across the top of the cooled tall 8-inch Eggless Carrot Cake on a speckled stoneware platter using a stainless offset spatula',
    imageCaption: 'Soft offset-spatula swoops give a homemade cake an effortless artisan finish.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Decorate & Serve',
    title: 'Garnish Simply, Chill Briefly, and Slice',
    instruction:
      'Top with a light dust of warm ground cinnamon and an optional curl of finely shaved fresh carrot (or chopped toasted nuts if you prefer). Refrigerate 20 minutes so the frosting sets cleanly, then slice into 10 generous wedges with a sharp knife wiped clean between cuts.',
    durationHint: 'Serve ready',
    image: EGGLESS_CARROT_IMAGES.garnishSlice,
    imageAlt:
      'Baker slicing a chilled homemade Eggless Carrot Cake topped with swirled cream cheese frosting, a light dusting of ground cinnamon, and a fresh shaved orange carrot curl into neat wedges using a sharp chef knife beside a folded terracotta cloth and small cinnamon bowl on sunlit travertine',
    imageCaption: 'Chilling 20 minutes and wiping the blade between cuts gives crisp, clean slices.',
  },
];

export const EGGLESS_CARROT_FROSTING_GUIDE = {
  title: 'Carrot Cake Frosting & Decoration',
  summary:
    'A practical, tangy-sweet cream cheese frosting tailored specifically for one tall 8-inch eggless carrot cake—easy for beginners and balanced so cinnamon and fresh carrots still shine.',
  columns: [
    {
      heading: 'Frosting Proportions & Silky Texture',
      points: [
        'Exact quantities: 200 g softened full-fat brick cream cheese + 60 g softened unsalted butter + 180 g sifted powdered sugar + 1 tsp pure vanilla extract + ⅛ tsp fine sea salt.',
        'Beat block cream cheese and butter together first for 2 minutes before adding powdered sugar so zero lumps remain.',
        'Always sift powdered sugar and stop whipping as soon as frosting turns smooth and fluffy—overbeating cream cheese makes it loose and runny.',
        'Keep the cake completely cool (50–55 minutes on a wire rack) before frosting touches the crumb.',
      ],
    },
    {
      heading: 'Spreading, Crumb Coat & Simple Decoration',
      points: [
        'For a relaxed single-layer top swirl, no crumb coat is needed—simply spoon frosting onto the centre and sweep outward with an offset spatula.',
        'If slicing the tall cake horizontally for a two-layer centre ribbon and frosted sides, apply a thin chilled 15-minute crumb coat first to seal stray carrot crumbs.',
        'Finish cleanly with a delicate fresh carrot curl and whisper of ground cinnamon, or sprinkle optional toasted walnuts or pecans along the outer rim.',
        'Because cream cheese frosting contains fresh dairy, refrigerate the frosted cake promptly and keep unrefrigerated serving time under 2 hours.',
      ],
    },
  ],
} as const;

export const EGGLESS_CARROT_TIPS = [
  {
    title: 'Use Full-Fat Plain Yogurt at Room Temperature',
    detail:
      'Thick full-fat plain yogurt (or homemade curd) provides the protein and tender acidity that replace eggs cleanly. Cold yogurt straight from the fridge can cause oil to separate slightly.',
  },
  {
    title: 'Measure Flour Lightly by Weight or Spoon-and-Level',
    detail:
      'Scooping flour straight from the bag packs extra weight into the cup, which is the #1 reason egg-free cakes turn dense instead of light and plush.',
  },
  {
    title: 'Grate Fresh Carrots on Fine Holes',
    detail:
      'Fine hand-grated carrots soften right into the tender crumb without sinking or leaving crunchy raw strands. Pre-shredded bagged carrots are too dry and thick.',
  },
  {
    title: 'Do Not Overmix After Adding Flour',
    detail:
      'Once flour meets wet yogurt and vinegar, fold gently with a silicone spatula just until streaks vanish so the egg-free rise stays airy.',
  },
  {
    title: 'Keep the Oven Door Closed Early On',
    detail:
      'Avoid opening the oven during the first 30 minutes of baking. A sudden rush of cool air can collapse the centre of an eggless batter before its structure sets.',
  },
  {
    title: 'Always Choose Brick Cream Cheese',
    detail:
      'Full-fat block cream cheese whips into crisp, spreadable swirls; whipped or spreadable tub cream cheese holds extra water and turns thin quickly.',
  },
  {
    title: 'Keep Add-Ins Optional & Balanced',
    detail:
      'This eggless base shines completely nut-free and fruit-free. If adding chopped walnuts, pecans, or golden raisins, keep additions around 45 g (⅓ cup) so the crumb stays tall.',
  },
  {
    title: 'Check Pan Size When Scaling Up',
    detail:
      'Never overfill a single 8-inch pan beyond two-thirds full. When scaling toward 16–20 servings, split the batter across two 8-inch pans or a 9×13-inch rectangular pan.',
  },
];

export const EGGLESS_CARROT_STORAGE_NOTE =
  'Food Safety Note: Cream cheese frosting contains perishable dairy, so refrigerate this frosted Eggless Carrot Cake promptly. Do not leave it at room temperature for more than 2 hours (or 1 hour in warm kitchens above 32°C / 90°F).';

export const EGGLESS_CARROT_STORAGE = [
  {
    method: 'Refrigerator (Covered)',
    duration: 'Up to 4–5 days',
    detail:
      'Store inside an airtight cake dome or sealed container. Because the cake uses liquid oil and yogurt, the crumb stays remarkably soft even chilled.',
  },
  {
    method: 'Before Serving',
    duration: '10–15 min rest',
    detail:
      'Let cut chilled slices sit 10–15 minutes on dessert plates so the cream cheese frosting softens slightly and cinnamon aroma blooms.',
  },
  {
    method: 'Freezer (Unfrosted Sponge)',
    duration: 'Up to 3 months',
    detail:
      'Wrap the cooled bare cake tightly in plastic wrap plus foil, freeze flat, and thaw overnight in the fridge before frosting.',
  },
  {
    method: 'Freezer (Frosted Slices)',
    duration: 'Up to 2 months',
    detail:
      'Chill cut slices until frosting firms, wrap individually, freeze in a sealed box, and thaw overnight in the refrigerator.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const EGGLESS_CARROT_FAQS: FaqItem[] = [
  {
    question: 'How do you make carrot cake soft and tall without eggs?',
    answer:
      'Combining thick plain yogurt (curd), baking soda, baking powder, and 1 teaspoon of apple cider vinegar replaces both the lift and binding structure of eggs. Gentle folding and immediate baking at 175°C (350°F) trap fine bubbles for a plush, tender crumb.',
  },
  {
    question: 'How do you keep eggless carrot cake moist instead of dry?',
    answer:
      'Neutral vegetable oil stays liquid at refrigerator temperature, packed brown sugar retains moisture, and finely hand-grated fresh carrots release natural juice as the cake bakes. Weighing flour accurately (200 g) and pulling the cake out as soon as a centre toothpick shows one or two moist crumbs prevents dryness.',
  },
  {
    question: 'Can I use whole wheat flour instead of all-purpose flour?',
    answer:
      'You can replace up to half of the all-purpose flour (100 g) with fine whole wheat or pastry whole wheat flour for a slightly nuttier crumb. For 100% whole wheat flour, add 2–3 extra tablespoons of milk since whole grain absorbs more moisture and produces a heartier texture.',
  },
  {
    question: 'Do I need to peel carrots before grating them for carrot cake?',
    answer:
      'Yes, peeling fresh carrots removes earthy skin bitterness and surface grit, giving your finished eggless cake a bright sweet carrot flavour and clean golden-orange colour.',
  },
  {
    question: 'How should I store eggless carrot cake with cream cheese frosting?',
    answer:
      'Refrigerate the frosted cake in an airtight cake dome or covered container for up to 4–5 days, and keep total unrefrigerated time under 2 hours for dairy safety. If you leave the cake unfrosted, it keeps well wrapped at cool room temperature for up to 2 days or frozen up to 3 months.',
  },
];

export interface RelatedFeaturedCard {
  to: string;
  title: string;
  summary: string;
  badge: string;
  image: string;
  imageAlt: string;
  prepMinutes: number;
  cookMinutes: number;
}

export const EGGLESS_CARROT_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/best-homemade-carrot-cake',
    title: 'Best Homemade Carrot Cake Recipe – Super Moist, Soft & Delicious',
    summary:
      'Classic two-layer walnut carrot cake finished with tangy cream cheese frosting for celebrations.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/carrot_cake_hero_1798135098672.jpg',
    imageAlt: 'Best Homemade Carrot Cake two-layer walnut carrot cake with cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 32,
  },
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/best-moist-carrot-cake',
    title: 'Pineapple Carrot Cake Recipe – Moist Homemade Cake with Coconut & Walnuts',
    summary:
      'Two plush layers packed with grated carrots, drained crushed pineapple, shredded coconut, and toasted walnuts.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/pineapple-carrot-cake-hero-v2.jpg',
    imageAlt: 'Pineapple Carrot Cake with shredded coconut, walnuts, and cream cheese frosting',
    prepMinutes: 28,
    cookMinutes: 36,
  },
  {
    to: '/recipes/category/cakes-baking/red-velvet-cakes/eggless-red-velvet-cake',
    title: 'Eggless Red Velvet Cake Recipe – Soft, Moist & Easy Homemade Cake',
    summary:
      'Soft egg-free crimson cocoa layers paired with silky whipped cream cheese frosting.',
    badge: 'Red Velvet Cakes',
    image: '/src/assets/images/eggless_rv_hero_1798114021240.jpg',
    imageAlt: 'Eggless Red Velvet Cake layered with smooth cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 30,
  },
];

export const EGGLESS_CARROT_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateEgglessCarrotNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_CARROT_META.minServings,
    Math.min(
      EGGLESS_CARROT_META.maxServings,
      Math.round(servings) || EGGLESS_CARROT_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_CARROT_META.baseServings;

  const baseTotals = EGGLESS_CARROT_INGREDIENTS.filter(
    (i) => i.includeInBaseNutrition,
  ).reduce<NutritionMetrics>(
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

  const base = EGGLESS_CARROT_META.baseServings;
  const perServing: NutritionMetrics = {
    calories: Math.round(baseTotals.calories / base),
    proteinG: Number((baseTotals.proteinG / base).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / base).toFixed(1)),
    fatG: Number((baseTotals.fatG / base).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / base).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / base).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / base).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / base),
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

  return {servings: safeServings, perServing, batchTotal};
}

export function formatEgglessCarrotScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (Math.abs(value - Math.round(value)) < 0.03) return String(Math.round(value));
  if (value >= 25) return String(Math.round(value));
  if (value >= 10) return value.toFixed(1).replace(/\.0$/, '');

  const whole = Math.floor(value);
  const frac = value - whole;
  const fractions: Array<[number, string]> = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  for (const [target, glyph] of fractions) {
    if (Math.abs(frac - target) < 0.05) {
      return whole > 0 ? `${whole}${glyph}` : glyph;
    }
  }
  return value.toFixed(2).replace(/\.?0+$/, '');
}

export function formatEgglessCarrotCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const frac = cups - whole;
  const glyphs: Array<[number, string]> = [
    [0, ''],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];
  let best = glyphs[0];
  let bestDiff = Math.abs(frac - best[0]);
  for (const g of glyphs) {
    const diff = Math.abs(frac - g[0]);
    if (diff < bestDiff) {
      best = g;
      bestDiff = diff;
    }
  }
  if (best[0] === 1) {
    const total = whole + 1;
    return `${total} ${total === 1 ? 'cup' : 'cups'}`;
  }
  if (best[0] === 0) {
    if (whole === 0) return `${cups.toFixed(2)} cup`;
    return `${whole} ${whole === 1 ? 'cup' : 'cups'}`;
  }
  const label = whole > 0 ? `${whole} ${best[1]}` : best[1];
  return `${label} ${whole > 0 ? 'cups' : 'cup'}`;
}
