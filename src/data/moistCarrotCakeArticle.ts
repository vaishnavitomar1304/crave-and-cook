export const MOIST_CARROT_CAKE_SLUG = 'best-moist-carrot-cake';
export const MOIST_CARROT_CAKE_PATH =
  '/recipes/category/cakes-baking/carrot-cakes/best-moist-carrot-cake';

export const MOIST_CARROT_CAKE_IMAGES = {
  hero: '/src/assets/images/pineapple-carrot-cake-hero-v2.jpg',
  ingredients: '/src/assets/images/pineapple-carrot-cake-step-01-ingredients.jpg',
  prepPans: '/src/assets/images/pineapple-carrot-cake-step-02-preparing-pans.jpg',
  grateCarrots: '/src/assets/images/pineapple-carrot-cake-step-03-grating-carrots.jpg',
  prepPineapple: '/src/assets/images/pineapple-carrot-cake-step-04-preparing-pineapple.jpg',
  dryIngredients: '/src/assets/images/pineapple-carrot-cake-step-05-mixing-dry-ingredients.jpg',
  whiskDry: '/src/assets/images/pineapple-carrot-cake-step-06-whisking-dry-ingredients.jpg',
  wetIngredients: '/src/assets/images/pineapple-carrot-cake-step-07-preparing-wet-ingredients.jpg',
  whiskWet: '/src/assets/images/pineapple-carrot-cake-step-08-whisking-wet-ingredients.jpg',
  combineMixtures: '/src/assets/images/pineapple-carrot-cake-step-09-combining-mixtures.jpg',
  mixBatter: '/src/assets/images/pineapple-carrot-cake-step-10-mixing-batter.jpg',
  foldCarrots: '/src/assets/images/pineapple-carrot-cake-step-11-folding-carrots.jpg',
  addPineapple: '/src/assets/images/pineapple-carrot-cake-step-12-adding-pineapple.jpg',
  foldCoconut: '/src/assets/images/pineapple-carrot-cake-step-13-folding-coconut.jpg',
  addWalnuts: '/src/assets/images/pineapple-carrot-cake-step-14-adding-walnuts.jpg',
  finalBatter: '/src/assets/images/pineapple-carrot-cake-step-15-final-batter.jpg',
  divideBatter: '/src/assets/images/pineapple-carrot-cake-step-16-dividing-batter.jpg',
  smoothBatter: '/src/assets/images/pineapple-carrot-cake-step-17-smoothing-batter.jpg',
  pansInOven: '/src/assets/images/pineapple-carrot-cake-step-18-placing-pans-in-oven.jpg',
  bakingCake: '/src/assets/images/pineapple-carrot-cake-step-19-baking-cake.jpg',
  checkDoneness: '/src/assets/images/pineapple-carrot-cake-step-20-checking-doneness.jpg',
  coolLayers: '/src/assets/images/pineapple-carrot-cake-step-21-cooling-cake-layers.jpg',
  frostingPrep: '/src/assets/images/pineapple-carrot-cake-step-22-frosting-ingredients.jpg',
  beatCreamCheese: '/src/assets/images/pineapple-carrot-cake-step-23-beating-cream-cheese.jpg',
  addPowderedSugar: '/src/assets/images/pineapple-carrot-cake-step-24-adding-powdered-sugar.jpg',
  levelLayers: '/src/assets/images/pineapple-carrot-cake-step-25-level-cooled-cake-layers.jpg',
  firstFrosting: '/src/assets/images/pineapple-carrot-cake-step-26-first-frosting-layer.jpg',
  stackSecondLayer: '/src/assets/images/pineapple-carrot-cake-step-27-positioning-second-layer.jpg',
  finalFrosting: '/src/assets/images/pineapple-carrot-cake-step-28-frosting-assembled-cake.jpg',
  decorateCake: '/src/assets/images/pineapple-carrot-cake-step-29-coconut-walnut-decoration.jpg',
  chillPresent: '/src/assets/images/pineapple-carrot-cake-step-30-chill-and-present-finished-cake.jpg',
  sliceServe: '/src/assets/images/pineapple-carrot-cake-step-31-cut-slice-serve.jpg',
} as const;

export const MOIST_CARROT_CAKE_META = {
  title: 'Pineapple Carrot Cake Recipe – Moist Homemade Cake with Coconut & Walnuts',
  seoTitle: 'Pineapple Carrot Cake Recipe – Moist Homemade Cake with Coconut & Walnuts',
  metaDescription:
    'Bake an irresistibly moist homemade Pineapple Carrot Cake with freshly grated carrots, well-drained crushed pineapple, unsweetened shredded coconut, toasted walnuts, warm cinnamon and nutmeg, and smooth cream cheese frosting. Includes 1–20 serving & nutrition calculators, density-based grams-to-cups converter, 31-step guide, safe storage tips, and 5 FAQs.',
  shortSummary:
    'Two plush, super moist homemade Pineapple Carrot Cake layers packed with freshly grated carrots, drained crushed pineapple, shredded coconut, and toasted walnuts—finished with tangy cream cheese frosting.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Carrot Cakes',
  subcategorySlug: 'carrot-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 28,
  cookMinutes: 36,
  coolMinutes: 60,
  frostMinutes: 15,
  totalActiveMinutes: 43,
  totalMinutes: 139,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'American & International',
  tags: ['Pineapple Carrot Cake', 'Coconut & Walnuts', 'Cream Cheese Frosting', 'Homemade', 'Two-Layer'],
  keywords: [
    'pineapple carrot cake recipe',
    'moist pineapple carrot cake with coconut and walnuts',
    'homemade carrot pineapple cake',
    'carrot cake with crushed pineapple and cream cheese frosting',
    'coconut walnut carrot cake from scratch',
    'two layer pineapple carrot cake',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const MOIST_CARROT_CAKE_QUICK_JUMP: QuickJumpItem[] = [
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

export type MoistCarrotCakeIngredientGroup =
  | 'Carrot Cake Ingredients'
  | 'Cream Cheese Frosting Ingredients'
  | 'Optional Decoration Ingredients';

export interface MoistCarrotCakeIngredient {
  id: string;
  group: MoistCarrotCakeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const MOIST_CARROT_CAKE_INGREDIENTS: MoistCarrotCakeIngredient[] = [
  {
    id: 'pcc-flour',
    group: 'Carrot Cake Ingredients',
    name: 'All-purpose flour (spooned and levelled)',
    amount: 260,
    unit: 'g',
    altMeasure: '2 cups + 1 tbsp',
    metricGrams: 260,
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
    id: 'pcc-baking-powder',
    group: 'Carrot Cake Ingredients',
    name: 'Baking powder',
    amount: 2,
    unit: 'tsp',
    altMeasure: '8 g',
    metricGrams: 8,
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
    id: 'pcc-baking-soda',
    group: 'Carrot Cake Ingredients',
    name: 'Baking soda',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 g',
    metricGrams: 5,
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
    id: 'pcc-cinnamon',
    group: 'Carrot Cake Ingredients',
    name: 'Ground cinnamon',
    amount: 2,
    unit: 'tsp',
    altMeasure: '5 g',
    metricGrams: 5,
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
    id: 'pcc-nutmeg',
    group: 'Carrot Cake Ingredients',
    name: 'Ground nutmeg',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '1 g',
    metricGrams: 1,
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
    id: 'pcc-salt',
    group: 'Carrot Cake Ingredients',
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
    id: 'pcc-oil',
    group: 'Carrot Cake Ingredients',
    name: 'Neutral vegetable or sunflower oil',
    amount: 160,
    unit: 'ml',
    altMeasure: '⅔ cup (147 g)',
    metricGrams: 147,
    notes: 'Balances the moisture of crushed pineapple while keeping layers tender.',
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
    id: 'pcc-white-sugar',
    group: 'Carrot Cake Ingredients',
    name: 'Granulated white sugar',
    amount: 150,
    unit: 'g',
    altMeasure: '¾ cup',
    metricGrams: 150,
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
    id: 'pcc-brown-sugar',
    group: 'Carrot Cake Ingredients',
    name: 'Light brown sugar (packed)',
    amount: 140,
    unit: 'g',
    altMeasure: '⅔ cup',
    metricGrams: 140,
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
    id: 'pcc-eggs',
    group: 'Carrot Cake Ingredients',
    name: 'Large eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    altMeasure: '~150 g',
    metricGrams: 150,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 143,
      proteinG: 12.6,
      carbsG: 0.7,
      fatG: 9.5,
      saturatedFatG: 3.1,
      sugarG: 0.4,
      fibreG: 0,
      sodiumMg: 142,
    },
  },
  {
    id: 'pcc-vanilla',
    group: 'Carrot Cake Ingredients',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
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
    id: 'pcc-carrots',
    group: 'Carrot Cake Ingredients',
    name: 'Freshly grated carrots (finely shredded)',
    amount: 230,
    unit: 'g',
    altMeasure: '2 cups lightly packed',
    metricGrams: 230,
    notes: 'Use fresh hand-grated carrots rather than bagged pre-shredded.',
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
    id: 'pcc-pineapple',
    group: 'Carrot Cake Ingredients',
    name: 'Crushed pineapple (in juice, thoroughly drained)',
    amount: 180,
    unit: 'g',
    altMeasure: '¾ cup drained',
    metricGrams: 180,
    notes: 'Press gently through a fine-mesh strainer so the batter never turns soggy.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 60,
      proteinG: 0.4,
      carbsG: 15.7,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 14.3,
      fibreG: 0.8,
      sodiumMg: 1,
    },
  },
  {
    id: 'pcc-coconut',
    group: 'Carrot Cake Ingredients',
    name: 'Unsweetened shredded coconut',
    amount: 60,
    unit: 'g',
    altMeasure: '⅔ cup',
    metricGrams: 60,
    notes: 'Absorbs extra pineapple moisture and adds delicate tropical texture.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 660,
      proteinG: 6.9,
      carbsG: 23.7,
      fatG: 64.5,
      saturatedFatG: 57.2,
      sugarG: 7.4,
      fibreG: 16.3,
      sodiumMg: 37,
    },
  },
  {
    id: 'pcc-walnuts',
    group: 'Carrot Cake Ingredients',
    name: 'Chopped walnuts (lightly toasted)',
    amount: 80,
    unit: 'g',
    altMeasure: '⅔ cup',
    metricGrams: 80,
    notes: 'Swap with pecans or omit for a nut-free pineapple carrot cake.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 654,
      proteinG: 15.2,
      carbsG: 13.7,
      fatG: 65.2,
      saturatedFatG: 6.1,
      sugarG: 2.6,
      fibreG: 6.7,
      sodiumMg: 2,
    },
  },
  {
    id: 'pcc-cream-cheese',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 300,
    unit: 'g',
    altMeasure: '10.6 oz',
    metricGrams: 300,
    notes: 'Choose block cream cheese instead of spreadable tub varieties.',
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
    id: 'pcc-butter',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Unsalted butter (softened)',
    amount: 100,
    unit: 'g',
    altMeasure: '7 tbsp',
    metricGrams: 100,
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
    id: 'pcc-powdered-sugar',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Powdered sugar (sifted)',
    amount: 280,
    unit: 'g',
    altMeasure: '2¼ cups',
    metricGrams: 280,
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
    id: 'pcc-frosting-vanilla',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Pure vanilla extract (for frosting)',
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
    id: 'pcc-frosting-salt',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Fine sea salt (pinch for balance)',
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
    id: 'pcc-garnish-walnuts',
    group: 'Optional Decoration Ingredients',
    name: 'Chopped toasted walnuts (top border)',
    amount: 40,
    unit: 'g',
    altMeasure: '⅓ cup',
    metricGrams: 40,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 654,
      proteinG: 15.2,
      carbsG: 13.7,
      fatG: 65.2,
      saturatedFatG: 6.1,
      sugarG: 2.6,
      fibreG: 6.7,
      sodiumMg: 2,
    },
  },
  {
    id: 'pcc-garnish-coconut',
    group: 'Optional Decoration Ingredients',
    name: 'Lightly toasted shredded coconut (top border)',
    amount: 25,
    unit: 'g',
    altMeasure: '¼ cup',
    metricGrams: 25,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 660,
      proteinG: 6.9,
      carbsG: 23.7,
      fatG: 64.5,
      saturatedFatG: 57.2,
      sugarG: 7.4,
      fibreG: 16.3,
      sodiumMg: 37,
    },
  },
  {
    id: 'pcc-garnish-pineapple',
    group: 'Optional Decoration Ingredients',
    name: 'Small dried pineapple pieces or natural cake crumbs',
    amount: 2,
    unit: 'tbsp',
    altMeasure: '~15 g',
    metricGrams: 15,
    notes: 'Optional visual accent around the rim.',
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

export const MOIST_CARROT_CAKE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose Flour',
    gramsPerCup: 125,
    defaultGrams: 260,
    note: 'Spooned and levelled gently—never packed directly from the bag.',
  },
  {
    id: 'pineapple',
    label: 'Crushed Pineapple (drained)',
    gramsPerCup: 240,
    defaultGrams: 180,
    note: 'Thoroughly drained and lightly pressed through a fine-mesh strainer.',
  },
  {
    id: 'carrots',
    label: 'Freshly Grated Carrots',
    gramsPerCup: 115,
    defaultGrams: 230,
    note: 'Lightly packed fine carrot shreds; natural moisture varies by season.',
  },
  {
    id: 'coconut',
    label: 'Unsweetened Shredded Coconut',
    gramsPerCup: 90,
    defaultGrams: 60,
    note: 'Loosely measured dry shredded coconut flakes.',
  },
  {
    id: 'walnuts',
    label: 'Chopped Walnuts',
    gramsPerCup: 120,
    defaultGrams: 80,
    note: 'Loosely spooned medium-chopped toasted walnuts.',
  },
  {
    id: 'white-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 150,
    note: 'Levelled evenly across a standard 240 ml US cup.',
  },
  {
    id: 'brown-sugar',
    label: 'Light Brown Sugar (packed)',
    gramsPerCup: 213,
    defaultGrams: 140,
    note: 'Firmly packed into the measuring cup.',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 147,
    note: '240 ml neutral oil weighs approximately 220 g.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 100,
    note: '1 US stick equals 113 g (½ cup / 8 tbsp).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (sifted)',
    gramsPerCup: 120,
    defaultGrams: 280,
    note: 'Sifting before measuring removes compact lumps.',
  },
  {
    id: 'cream-cheese',
    label: 'Brick Cream Cheese',
    gramsPerCup: 232,
    defaultGrams: 300,
    note: 'Standard 8 oz US block equals about 227 g.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const MOIST_CARROT_CAKE_EQUIPMENT: EquipmentItem[] = [
  {name: 'Preheated Oven', detail: '175°C (350°F), rack centred for even baking.', iconKey: 'flame'},
  {
    name: 'Two 8-Inch Round Cake Pans',
    detail: '20 cm pans greased and lined with parchment circles.',
    iconKey: 'circle',
  },
  {
    name: 'Fine-Mesh Strainer',
    detail: 'Essential for draining crushed pineapple juice cleanly.',
    iconKey: 'sparkles',
  },
  {
    name: 'Two Large Mixing Bowls',
    detail: 'Separate bowls for dry spiced flour and wet oil-sugar base.',
    iconKey: 'bowl',
  },
  {name: 'Balloon Whisk', detail: 'Distributes cinnamon, nutmeg, and leaveners evenly.', iconKey: 'utensils'},
  {
    name: 'Electric Hand Mixer',
    detail: 'Whips cream cheese and butter smooth and glossy.',
    iconKey: 'sparkles',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Ensures accurate flour, pineapple, and coconut balance.',
    iconKey: 'scale',
  },
  {
    name: 'Fine Box Grater',
    detail: 'Turns fresh peeled carrots into tender fine shreds.',
    iconKey: 'utensils',
  },
  {
    name: 'Silicone Spatula',
    detail: 'Gently folds pineapple, carrots, coconut, and walnuts.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack & Offset Spatula',
    detail: 'Cools sponges flat and spreads frosting evenly.',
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

export const MOIST_CARROT_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Arrange All Pineapple Carrot Cake Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Measure and arrange every ingredient: flour (260 g), baking powder (2 tsp), baking soda (1 tsp), cinnamon (2 tsp), nutmeg (½ tsp), salt (½ tsp), granulated sugar (150 g), light brown sugar (140 g), oil (160 ml), 3 room-temperature large eggs, vanilla extract, freshly grated carrots (230 g), crushed pineapple (180 g drained), unsweetened shredded coconut (60 g), toasted walnuts (80 g), plus frosting cream cheese (300 g), butter (100 g), powdered sugar (280 g), and garnish walnuts and coconut.',
    durationHint: '7 min',
    image: MOIST_CARROT_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of homemade Pineapple Carrot Cake ingredients on white marble around two parchment-lined 8-inch silver cake pans including grated carrots, crushed pineapple, shredded coconut, chopped walnuts, sugars, oil, eggs, spices, cream cheese, butter, and powdered sugar',
    imageCaption: 'Organizing carrots, crushed pineapple, coconut, and walnuts before mixing keeps every stage effortless.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pans',
    title: 'Prepare and Line the Cake Pans',
    instruction:
      'Lightly grease two 8-inch (20 cm) round cake pans with neutral oil or softened butter. Press a trimmed circle of parchment paper neatly across the bottom of each pan so both moist pineapple-carrot sponges lift cleanly.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.prepPans,
    imageAlt:
      'Baker hands gently pressing a round sheet of parchment paper into a greased brushed-silver 8-inch cake pan beside a second lined pan, softened butter dish, pastry brush, and scissors on white marble',
    imageCaption: 'Lining the bottoms with parchment circles ensures both moist sponges release cleanly.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Grate Carrots',
    title: 'Wash, Peel, and Finely Grate the Carrots',
    instruction:
      'Wash and peel 3 medium fresh carrots, trim both ends, and grate finely on a stainless box grater until you have 230 g (2 cups lightly packed) of soft, bright-orange shreds.',
    durationHint: '5 min',
    tip: 'Freshly grated carrots blend invisibly into the crumb—avoid bagged pre-shredded carrots.',
    image: MOIST_CARROT_CAKE_IMAGES.grateCarrots,
    imageAlt:
      'Baker freshly grating a peeled bright orange carrot on the fine side of a stainless steel box grater over a warm honey-oak cutting board with soft carrot shreds gathering beneath',
    imageCaption: 'Finely grated fresh carrots release natural sweetness and tender moisture into every layer.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Pineapple Prep',
    title: 'Drain and Prepare the Crushed Pineapple',
    instruction:
      'Spoon canned crushed pineapple (in juice, not heavy syrup) into a fine-mesh stainless strainer set over a glass bowl. Press gently with the back of a spoon until excess translucent juice stops dripping and you have 180 g (¾ cup) moist, well-drained pineapple pulp.',
    durationHint: '3 min',
    tip: 'Save the drained golden pineapple juice for sipping or a light drizzle—pressing prevents a dense, wet cake centre.',
    image: MOIST_CARROT_CAKE_IMAGES.prepPineapple,
    imageAlt:
      'Baker pressing golden crushed pineapple through a fine-mesh stainless strainer with the back of a spoon over a clear glass bowl to squeeze out excess juice on a white marble counter',
    imageCaption: 'Thoroughly draining crushed pineapple keeps the crumb plush and airy instead of soggy.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Dry Ingredients',
    title: 'Measure the Dry Ingredients and Spices',
    instruction:
      'Place a fine-mesh sieve over a large mixing bowl. Add spooned-and-levelled all-purpose flour (260 g), baking powder (2 tsp), baking soda (1 tsp), ground cinnamon (2 tsp), ground nutmeg (½ tsp), and fine sea salt (½ tsp), then sift cleanly into the bowl.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.dryIngredients,
    imageAlt:
      'Sifting measured all-purpose flour, baking powder, baking soda, cinnamon, nutmeg, and sea salt through a stainless fine-mesh sieve into a clear glass bowl on white marble',
    imageCaption: 'Sifting dry ingredients and warm spices prevents clumps and aerates the flour.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Whisk Dry',
    title: 'Whisk the Dry Ingredients',
    instruction:
      'Whisk the sifted flour, leaveners, salt, cinnamon, and nutmeg gently for 15–20 seconds so warm spices distribute evenly.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.whiskDry,
    imageAlt:
      'Baker whisking sifted all-purpose flour, cinnamon, nutmeg, leaveners, and sea salt inside a large clear glass mixing bowl using a stainless steel balloon whisk',
    imageCaption: 'Gentle whisking distributes cinnamon, nutmeg, and leaveners evenly before adding wet ingredients.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Wet Ingredients',
    title: 'Prepare the Eggs, Sugars, Oil, and Vanilla',
    instruction:
      'In a second large mixing bowl, combine granulated white sugar (150 g), packed light brown sugar (140 g), neutral vegetable oil (160 ml), 3 room-temperature large eggs, and pure vanilla extract (2 tsp).',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.wetIngredients,
    imageAlt:
      'Three cracked room-temperature eggs with bright golden yolks alongside granulated white sugar, packed light brown sugar, pale vegetable oil, and pure vanilla extract inside a clear glass bowl',
    imageCaption: 'Combining sugars, oil, eggs, and vanilla before whisking ensures a smooth, glossy base.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Mix Wet',
    title: 'Mix the Wet Ingredients',
    instruction:
      'Whisk vigorously by hand for about 60 seconds until the sugars, oil, eggs, and vanilla turn glossy, emulsified, pale golden-amber, and completely free of brown sugar lumps.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.whiskWet,
    imageAlt:
      'Baker whisking eggs, white and brown sugars, oil, and vanilla inside a clear glass bowl with a wooden-handled stainless balloon whisk until glossy and pale golden-amber',
    imageCaption: 'Whisking vigorously emulsifies the oil, sugars, and eggs into a smooth golden-amber mixture.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Combine',
    title: 'Combine the Wet and Dry Mixtures',
    instruction:
      'Create a shallow well in the centre of your spiced dry ingredient bowl and pour the glossy oil-sugar-egg mixture steadily right into the bowl.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.combineMixtures,
    imageAlt:
      'Baker pouring glossy golden whisked wet oil, sugar, and egg mixture from a clear glass bowl into the centre well of cinnamon-and-nutmeg-spiced flour inside a larger glass bowl on white marble',
    imageCaption: 'Pouring the emulsified wet mixture into a centre well helps the flour hydrate smoothly.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Mix Batter',
    title: 'Mix the Batter Until Just Combined',
    instruction:
      'Using a silicone spatula, gently fold the wet and dry ingredients together in slow curving strokes until almost all flour streaks disappear. Avoid overmixing.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.mixBatter,
    imageAlt:
      'Baker gently folding wet and spiced dry cake mixtures together inside a clear glass bowl with a white-and-wood silicone spatula leaving light flour streaks around the rim',
    imageCaption: 'Gentle folding prevents tough gluten strands so the finished cake crumb stays plush and tender.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Add Carrots',
    title: 'Fold in the Grated Carrots',
    instruction:
      'Scatter all 230 g of finely grated fresh carrots across the spiced batter and fold gently until bright orange shreds weave evenly throughout.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.foldCarrots,
    imageAlt:
      'Baker folding a generous mound of freshly grated bright orange carrots into glossy warm cinnamon-spiced cake batter inside a clear glass bowl using a white-and-wood silicone spatula',
    imageCaption: 'Freshly grated carrots distribute vibrant colour and natural tender moisture through the batter.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Add Pineapple',
    title: 'Add the Properly Drained Crushed Pineapple',
    instruction:
      'Spoon all 180 g of well-drained crushed pineapple over the batter and fold calmly with your spatula so tender golden pineapple bits disperse evenly without breaking the structure.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.addPineapple,
    imageAlt:
      'Baker spooning thoroughly drained golden crushed pineapple bits into spiced carrot cake batter inside a clear glass bowl with a fine-mesh strainer resting beside it on white marble',
    imageCaption: 'Well-drained crushed pineapple infuses bright sweetness without thinning out the batter.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Add Coconut',
    title: 'Fold in Unsweetened Shredded Coconut',
    instruction:
      'Pour 60 g (⅔ cup) unsweetened shredded coconut over the carrot-pineapple batter and fold gently with a silicone spatula until snowy shreds disappear evenly into the warm spiced mixture.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.foldCoconut,
    imageAlt:
      'Baker folding snowy unsweetened shredded coconut from a white ceramic bowl into thick golden-spiced carrot and crushed pineapple cake batter inside a clear glass bowl using a silicone spatula',
    imageCaption: 'Unsweetened coconut absorbs subtle pineapple juice and creates delicate, tender texture.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Add Walnuts',
    title: 'Add Chopped Toasted Walnuts',
    instruction:
      'Fold in 80 g (⅔ cup) cooled toasted chopped walnuts until evenly distributed. Omit completely if baking a nut-free cake without changing any other measurement.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.addWalnuts,
    imageAlt:
      'Baker pouring chopped lightly toasted walnuts from a small white ceramic bowl onto thick golden Pineapple Carrot Cake batter filled with grated carrots, crushed pineapple, and shredded coconut',
    imageCaption: 'Toasted walnuts bring warm crunch and nutty aroma to every moist spiced bite.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Batter Check',
    title: 'Check the Final Batter Consistency',
    instruction:
      'Lift your spatula: finished Pineapple Carrot Cake batter looks thick, rich, glossy golden-amber, and generously textured with orange carrot shreds, tiny golden pineapple flecks, coconut, and chopped walnuts—falling in soft, heavy ribbons rather than runny liquid.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.finalBatter,
    imageAlt:
      'Baker lifting a white-and-wood silicone spatula over a clear glass bowl showing thick glossy finished Pineapple Carrot Cake batter packed with orange carrots, pineapple, coconut, and walnuts falling in a soft heavy ribbon',
    imageCaption: 'Finished batter falls in thick, glossy ribbons rich with carrots, pineapple, coconut, and walnuts.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Divide Batter',
    title: 'Divide the Batter Between the Prepared Pans',
    instruction:
      'Divide the batter evenly between both parchment-lined 8-inch round cake pans (roughly 650–675 g per pan) so both layers rise evenly and finish baking at the same time.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.divideBatter,
    imageAlt:
      'Baker evenly dividing thick Pineapple Carrot Cake batter from a tilted glass mixing bowl with a silicone spatula into two parchment-lined brushed-silver 8-inch round cake pans on white marble',
    imageCaption: 'Dividing the batter equally between both 8-inch pans ensures matching layer height and even baking.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Smooth Batter',
    title: 'Smooth the Batter',
    instruction:
      'Spread the batter smoothly toward the pan edges with an offset spatula and tap each pan twice softly on the counter to settle large air bubbles.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.smoothBatter,
    imageAlt:
      'Baker smoothing thick golden Pineapple Carrot Cake batter evenly toward the edges of a brushed-silver 8-inch round pan with a stainless offset spatula beside the second filled pan',
    imageCaption: 'Smoothing the surface evenly helps both layers bake level with minimal doming.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Into Oven',
    title: 'Place the Pans in the Preheated Oven',
    instruction:
      'Place both pans side by side on the centre rack of your preheated 175°C (350°F) oven leaving a slight gap between them for even heat flow.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.pansInOven,
    imageAlt:
      'Baker wearing warm ivory quilted oven mitt placing the second of two brushed-silver 8-inch round cake pans filled with Pineapple Carrot Cake batter side by side on the centre oven rack',
    imageCaption: 'Leaving a small space between both pans allows warm oven air to circulate evenly.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Bake',
    title: 'Bake the Cake Layers',
    instruction:
      'Bake for 34–38 minutes without opening the oven door during the first 28 minutes. Pineapple-enriched batters bake a few minutes longer than plain carrot cake so the moist centre sets properly.',
    durationHint: '34–38 min',
    image: MOIST_CARROT_CAKE_IMAGES.bakingCake,
    imageAlt:
      'Two 8-inch round Pineapple Carrot Cake layers baking and rising golden-brown side by side on the centre wire rack inside a warmly lit oven',
    imageCaption: 'Both layers rise evenly and turn warm golden-amber as the pineapple-carrot crumb sets.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Doneness Test',
    title: 'Check the Cake for Doneness',
    instruction:
      'Begin checking at minute 34 by inserting a clean wooden toothpick straight into the centre of each layer. It should pull out clean or with just a couple of moist golden crumbs—never wet batter.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.checkDoneness,
    imageAlt:
      'Baker lifting a wooden toothpick out of the centre of a freshly baked golden-brown Pineapple Carrot Cake layer in its 8-inch pan with only a couple of moist crumbs clinging',
    imageCaption: 'One or two moist golden crumbs on the toothpick signal a perfectly baked tender centre.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Cool Layers',
    title: 'Remove the Cakes and Cool Them Completely',
    instruction:
      'Lift both cake pans onto a wire rack using oven mitts and cool 12 minutes in the pans. Loosen edges with a thin palette knife, invert onto the wire rack, peel away the parchment circles, and cool completely to room temperature (about 50–60 minutes).',
    durationHint: '1 hr cool',
    tip: 'Frosting even gently warm layers melts cream cheese frosting immediately.',
    image: MOIST_CARROT_CAKE_IMAGES.coolLayers,
    imageAlt:
      'Two freshly baked golden-brown 8-inch Pineapple Carrot Cake layers inverted onto a stainless steel wire cooling rack with peeled parchment paper and empty cake pans beside them on white marble',
    imageCaption: 'Peeling off the parchment and cooling both layers completely keeps your frosting crisp and firm.',
  },
  {
    stepNumber: 22,
    stageLabel: 'Frosting Prep',
    title: 'Prepare the Cream Cheese Frosting Ingredients',
    instruction:
      'Arrange softened full-fat brick cream cheese (300 g), cubed softened unsalted butter (100 g), sifted powdered sugar (280 g), pure vanilla extract (1½ tsp), and fine sea salt (⅛ tsp) in separate minimalist dishes.',
    durationHint: '3 min',
    image: MOIST_CARROT_CAKE_IMAGES.frostingPrep,
    imageAlt:
      'Cream cheese frosting ingredients neatly arranged on white marble in ivory dishes including softened brick cream cheese, cubed butter, sifted powdered sugar with wooden scoop, pure vanilla extract, and fine sea salt',
    imageCaption: 'Cool-softened block cream cheese and butter guarantee silky, lump-free frosting.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Beat Base',
    title: 'Beat the Cream Cheese and Butter',
    instruction:
      'Using an electric hand mixer on medium speed, beat softened cream cheese and unsalted butter together in a large clean bowl for 2 full minutes until pale ivory, silky, glossy, and completely lump-free.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.beatCreamCheese,
    imageAlt:
      'Baker whipping softened cream cheese and unsalted butter inside a large clear glass mixing bowl using a matte-white electric hand mixer until pale ivory, glossy, and lump-free',
    imageCaption: 'Beating cream cheese and butter together first creates a silky, lump-free frosting base.',
  },
  {
    stepNumber: 24,
    stageLabel: 'Finish Frosting',
    title: 'Gradually Add Powdered Sugar and Finish the Frosting',
    instruction:
      'Switch to low speed and add sifted powdered sugar half a cup at a time, scraping the bowl sides between additions. Blend in pure vanilla (1½ tsp) and fine salt (⅛ tsp), then whip briefly on medium until smooth, thick, fluffy soft peaks hold. Stop right away to prevent thinning.',
    durationHint: '3 min',
    image: MOIST_CARROT_CAKE_IMAGES.addPowderedSugar,
    imageAlt:
      'Baker gradually sprinkling sifted powdered sugar from a stainless half-cup measuring scoop into whipped cream cheese and butter inside a clear glass bowl beside a matte-white hand mixer and vanilla',
    imageCaption: 'Adding sifted powdered sugar gradually on low speed builds fluffy, stable cream cheese frosting.',
  },
  {
    stepNumber: 25,
    stageLabel: 'Level Layers',
    title: 'Level the Cooled Cake Layers',
    instruction:
      'Hold a long serrated cake knife horizontally to trim any slight dome off the tops of both completely cooled 8-inch layers so they stack cleanly. Crumble any saved golden trimmings softly for optional garnish.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.levelLayers,
    imageAlt:
      'Baker holding a long serrated cake knife horizontally to level a completely cooled 8-inch Pineapple Carrot Cake layer on a wooden board with moist golden crumbs, orange carrot shreds, pineapple, and walnuts visible',
    imageCaption: 'Trimming any slight dome ensures both cooled layers stack straight and even.',
  },
  {
    stepNumber: 26,
    stageLabel: 'First Layer',
    title: 'Apply Frosting to the First Layer',
    instruction:
      'Dab a teaspoon of frosting onto an ivory ceramic pedestal cake stand so the cake grips securely. Centre the first levelled Pineapple Carrot Cake layer and spread a thick, even blanket of cream cheese frosting with an offset spatula.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.firstFrosting,
    imageAlt:
      'Baker spreading a thick, even layer of smooth ivory cream cheese frosting across the first levelled Pineapple Carrot Cake layer on an ivory ceramic pedestal stand with an offset spatula',
    imageCaption: 'A generous, even centre layer of cream cheese frosting anchors the second sponge.',
  },
  {
    stepNumber: 27,
    stageLabel: 'Stack',
    title: 'Position the Second Cake Layer',
    instruction:
      'Carefully invert and lower the second levelled layer upside-down (flat baked bottom facing up) right on top of the frosted first layer. Press lightly with flat palms so both layers sit straight.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.stackSecondLayer,
    imageAlt:
      'Baker carefully lowering the second cooled, levelled 8-inch Pineapple Carrot Cake layer directly onto the frosted first layer on an ivory ceramic pedestal cake stand',
    imageCaption: 'Stacking the second layer flat-side-up creates a crisp, bakery-flat top edge.',
  },
  {
    stepNumber: 28,
    stageLabel: 'Final Frosting',
    title: 'Apply the Final Frosting',
    instruction:
      'Smooth a thin crumb coat around the sides and top, then chill 15–20 minutes to lock in pineapple-coconut crumbs. Finish coating the entire cake with the remaining smooth cream cheese frosting using calm horizontal spatula sweeps and delicate top swirls.',
    durationHint: '5 min',
    image: MOIST_CARROT_CAKE_IMAGES.finalFrosting,
    imageAlt:
      'Baker sweeping smooth pale ivory cream cheese frosting around the side of the assembled two-layer Pineapple Carrot Cake on an ivory ceramic pedestal stand using a stainless offset spatula',
    imageCaption: 'Calm horizontal spatula sweeps build a smooth, plush finish over the chilled crumb coat.',
  },
  {
    stepNumber: 29,
    stageLabel: 'Decorate',
    title: 'Decorate with Coconut, Walnuts, and Pineapple Accents',
    instruction:
      'Sprinkle lightly toasted unsweetened shredded coconut (25 g) and chopped toasted walnuts (40 g) gracefully around the top border, optionally adding tiny dried pineapple accents or golden cake crumbs while keeping plenty of smooth ivory frosting visible.',
    durationHint: '2 min',
    image: MOIST_CARROT_CAKE_IMAGES.decorateCake,
    imageAlt:
      'Baker sprinkling toasted shredded coconut flakes and chopped toasted walnuts gracefully around the top border of the freshly frosted Pineapple Carrot Cake beside bowls of walnuts, coconut, and dried pineapple',
    imageCaption: 'A delicate ring of toasted coconut and walnuts frames the smooth cream cheese frosting.',
  },
  {
    stepNumber: 30,
    stageLabel: 'Present',
    title: 'Chill and Present the Finished Cake',
    instruction:
      'Refrigerate the decorated Pineapple Carrot Cake 20–30 minutes on its pedestal stand so the tangy cream cheese frosting sets into crisp bakery lines before slicing.',
    durationHint: '25 min chill',
    image: MOIST_CARROT_CAKE_IMAGES.chillPresent,
    imageAlt:
      'Chilled, completed two-layer Pineapple Carrot Cake presented on an ivory ceramic pedestal stand with smooth cream cheese frosting, toasted coconut, walnuts, and pineapple accents beside a neatly plated cut slice',
    imageCaption: 'A short chill sets the tangy cream cheese frosting into crisp, bakery-neat slices ready to serve.',
  },
  {
    stepNumber: 31,
    stageLabel: 'Slice & Serve',
    title: 'Cut and Serve a Slice',
    instruction:
      'Allow cut wedges to soften 10 minutes at cool room temperature for the plushiest aromatic crumb. Slice with a warm sharp knife wiped clean between every cut, lift cleanly onto an ivory plate, and enjoy the moist golden carrot, pineapple, coconut, and walnut interior.',
    durationHint: 'Serve ready',
    image: MOIST_CARROT_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Matte-silver pastry server placing a clean slice of homemade two-layer Pineapple Carrot Cake onto an ivory ceramic plate revealing moist golden carrot, crushed pineapple, shredded coconut, walnut pieces, and tangy cream cheese frosting',
    imageCaption: 'Naturally sweet crushed pineapple, coconut, and walnuts shine inside every tender spiced slice.',
  },
];

export const MOIST_CARROT_CAKE_FROSTING_GUIDE = {
  title: 'Cream Cheese Frosting & Coconut-Walnut Decoration',
  summary:
    'Tangy, velvety cream cheese frosting balances the natural sweetness of crushed pineapple and toasted coconut while keeping warm cinnamon and nutmeg front and centre.',
  columns: [
    {
      heading: 'Frosting Prep & Mixing',
      points: [
        '300 g softened full-fat block cream cheese + 100 g softened unsalted butter + 280 g sifted powdered sugar + 1½ tsp pure vanilla + ⅛ tsp fine salt.',
        'Always beat cream cheese and butter together first for 2 minutes until completely lump-free and satiny.',
        'Add sifted powdered sugar slowly on low speed, then whip briefly on medium until fluffy soft peaks hold—never overbeat.',
        'If your kitchen is warm, chill the finished frosting 15 minutes before spreading or swirling.',
      ],
    },
    {
      heading: 'Layer Assembly & Tropical Finish',
      points: [
        'Make sure both pineapple-carrot layers are fully cooled to room temperature before trimming or frosting.',
        'Seal coconut and walnut crumbs inside a thin chilled crumb coat (15–20 minutes) prior to final ivory swirls.',
        'Stack the second layer upside-down so the flat baked bottom forms a crisp bakery-flat top edge.',
        'Border the rim with lightly toasted shredded coconut, chopped toasted walnuts, and delicate dried pineapple accents.',
      ],
    },
  ],
} as const;

export const MOIST_CARROT_CAKE_TIPS = [
  {
    title: 'Drain Crushed Pineapple Thoroughly',
    detail:
      'Press canned crushed pineapple firmly inside a fine-mesh strainer until excess juice stops dripping so your layers never turn heavy or gummy.',
  },
  {
    title: 'Use Unsweetened Shredded Coconut',
    detail:
      'Unsweetened coconut balances the natural sweetness of pineapple and carrots while soaking up stray fruit moisture evenly.',
  },
  {
    title: 'Grate Fresh Carrots Finely',
    detail:
      'Skip bagged pre-shredded carrots—hand-grating fresh carrots on fine holes releases real aroma and soft moisture into the crumb.',
  },
  {
    title: 'Weigh Flour Accurately',
    detail:
      'Measuring 260 g on a kitchen scale (or spooning and levelling) prevents dense layers when combining moist pineapple and carrots.',
  },
  {
    title: 'Avoid Overmixing the Batter',
    detail:
      'Fold flour, carrots, drained pineapple, coconut, and walnuts gently with a spatula so gluten stays relaxed and tender.',
  },
  {
    title: 'Allow Extra Bake Time & Test Centre',
    detail:
      'Pineapple-carrot cakes take 34–38 minutes at 175°C (350°F); always test the centre with a toothpick until only moist crumbs cling.',
  },
  {
    title: 'Cool Fully Before Frosting',
    detail:
      'Rest bare layers on a wire rack 50–60 minutes—even gentle warmth melts cream cheese frosting off the sides.',
  },
  {
    title: 'Choose Block Cream Cheese Only',
    detail:
      'Full-fat brick cream cheese delivers crisp, stable swirls; spreadable tub versions contain extra moisture that turns runny.',
  },
];

export const MOIST_CARROT_CAKE_STORAGE_NOTE =
  'Food Safety Note: Because cream cheese frosting contains dairy, this Pineapple Carrot Cake must be refrigerated. Never leave the frosted cake at room temperature longer than 2 hours (or 1 hour in warm weather above 32°C / 90°F).';

export const MOIST_CARROT_CAKE_STORAGE = [
  {
    method: 'Refrigerator (Airtight)',
    duration: 'Up to 4–5 days',
    detail:
      'Keep covered inside a cake dome or sealed container. Press wax paper gently against cut sides so the crumb stays lush.',
  },
  {
    method: 'Serving from Cold',
    duration: '10–15 min rest',
    detail:
      'Let sliced wedges warm gently on dessert plates for 10–15 minutes so the coconut, pineapple, and cinnamon flavours open up.',
  },
  {
    method: 'Freezer (Unfrosted Layers)',
    duration: 'Up to 3 months',
    detail:
      'Wrap cooled bare layers tightly in plastic wrap plus foil, freeze flat, and thaw overnight in the refrigerator before frosting.',
  },
  {
    method: 'Freezer (Frosted Slices)',
    duration: 'Up to 2 months',
    detail:
      'Chill cut wedges until firm, wrap individually, freeze in a sealed container, and thaw gently overnight in the fridge.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const MOIST_CARROT_CAKE_FAQS: FaqItem[] = [
  {
    question: 'Why must I drain the crushed pineapple before adding it?',
    answer:
      'Undrained pineapple adds too much free liquid, which weighs down the crumb and causes the centre of the cake to sink or stay gummy. Pressing it gently in a fine-mesh strainer keeps juicy pineapple bits without sacrificing airy structure.',
  },
  {
    question: 'Can I use sweetened coconut instead of unsweetened shredded coconut?',
    answer:
      'Yes, though the cake will taste noticeably sweeter because pineapple and both sugars already add sweetness. If substituting sweetened coconut, trim granulated white sugar slightly by 1–2 tablespoons.',
  },
  {
    question: 'Can I replace walnuts with pecans or leave out the nuts?',
    answer:
      'Absolutely. Chopped toasted pecans work identically to walnuts. For a nut-free Pineapple Carrot Cake, simply omit both batter and garnish walnuts without changing any other measurement.',
  },
  {
    question: 'Why does Pineapple Carrot Cake bake slightly longer than classic carrot cake?',
    answer:
      'Crushed pineapple adds extra fruit moisture and density to the batter, so two 8-inch layers typically need 34–38 minutes at 175°C (350°F). Always confirm doneness with a toothpick inserted straight into the centre.',
  },
  {
    question: 'How do I safely store leftover Pineapple Carrot Cake?',
    answer:
      'Because cream cheese frosting contains dairy, refrigerate the covered cake promptly for up to 4–5 days and avoid leaving it unrefrigerated for more than 2 hours. Unfrosted cooled layers freeze well up to 3 months.',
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

export const MOIST_CARROT_CAKE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/best-homemade-carrot-cake',
    title: 'Best Homemade Carrot Cake Recipe – Super Moist, Soft & Delicious',
    summary:
      'Classic two-layer walnut carrot cake without pineapple or coconut, finished with tangy cream cheese frosting.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/carrot_cake_hero_1798135098672.jpg',
    imageAlt: 'Best Homemade Carrot Cake two-layer walnut carrot cake with cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 32,
  },
  {
    to: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    title: 'Homemade Red Velvet Cake – Soft, Moist & Creamy',
    summary:
      'Velvety crimson cocoa cake layers paired with smooth tangy whipped cream cheese frosting.',
    badge: 'Red Velvet Cakes',
    image: '/src/assets/images/red_velvet_hero_v3_1798088644644.jpg',
    imageAlt: 'Homemade Red Velvet Cake layered with cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 30,
  },
  {
    to: '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake',
    title: 'Best Chocolate Fudge Cake – Ultra Moist & Decadent',
    summary:
      'Rich cocoa layer cake finished with smooth dark chocolate fudge frosting for effortless celebrations.',
    badge: 'Chocolate Cakes',
    image: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
    imageAlt: 'Best Chocolate Fudge Cake with glossy chocolate frosting',
    prepMinutes: 25,
    cookMinutes: 32,
  },
];

export const MOIST_CARROT_CAKE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateMoistCarrotCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    MOIST_CARROT_CAKE_META.minServings,
    Math.min(
      MOIST_CARROT_CAKE_META.maxServings,
      Math.round(servings) || MOIST_CARROT_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / MOIST_CARROT_CAKE_META.baseServings;

  const baseTotals = MOIST_CARROT_CAKE_INGREDIENTS.filter(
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

  const base = MOIST_CARROT_CAKE_META.baseServings;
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

export function formatMoistCarrotCakeScaledQuantity(value: number): string {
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

export function formatMoistCarrotCakeCupFraction(cups: number): string {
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
