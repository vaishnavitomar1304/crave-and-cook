export const MOIST_CARROT_CAKE_SLUG = 'best-moist-carrot-cake';
export const MOIST_CARROT_CAKE_PATH =
  '/recipes/category/cakes-baking/carrot-cakes/best-moist-carrot-cake';

export const MOIST_CARROT_CAKE_IMAGES = {
  hero: '/src/assets/images/moist-carrot-cake-hero.jpg',
  ingredients: '/src/assets/images/moist-carrot-cake-step-01-ingredients.jpg',
  grateCarrots: '/src/assets/images/moist-carrot-cake-step-03-grating-carrots.jpg',
  batterCheck: '/src/assets/images/moist-carrot-cake-step-12-batter-consistency.jpg',
  frostingPrep: '/src/assets/images/moist-carrot-cake-step-19-frosting-ingredients.jpg',
  sliceServe: '/src/assets/images/moist-carrot-cake-step-29-cut-slice-serve.jpg',
} as const;

export const MOIST_CARROT_CAKE_META = {
  title: 'The Best Moist Carrot Cake Recipe – Easy Homemade Cake with Cream Cheese Frosting',
  seoTitle: 'The Best Moist Carrot Cake Recipe – Easy Homemade Cake with Cream Cheese Frosting',
  metaDescription:
    'Bake the best moist buttermilk carrot cake from scratch with freshly grated carrots, dark brown sugar, cinnamon, ginger, nutmeg, optional toasted pecans, and tangy cream cheese frosting. Includes 1–20 serving & nutrition calculators, density-based grams-to-cups converter, 29-step guide, storage safety tips, and 5 FAQs.',
  shortSummary:
    'Two ultra-moist, tender buttermilk carrot cake layers warmed with cinnamon, ginger, nutmeg, and dark brown sugar—finished with toasted pecans and silky tangy cream cheese frosting.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Carrot Cakes',
  subcategorySlug: 'carrot-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'craveandcook01@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 25,
  cookMinutes: 32,
  coolMinutes: 60,
  frostMinutes: 15,
  totalActiveMinutes: 40,
  totalMinutes: 132,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'American & International',
  tags: ['Carrot Cake', 'Buttermilk Cake', 'Cream Cheese Frosting', 'Easy Homemade', 'Two-Layer'],
  keywords: [
    'best moist carrot cake recipe',
    'easy homemade carrot cake',
    'moist carrot cake with cream cheese frosting',
    'buttermilk carrot cake from scratch',
    'spiced carrot cake with pecans',
    'two layer carrot cake recipe',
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
    id: 'mcc-flour',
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
    id: 'mcc-baking-powder',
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
    id: 'mcc-baking-soda',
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
    id: 'mcc-cinnamon',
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
    id: 'mcc-ginger',
    group: 'Carrot Cake Ingredients',
    name: 'Ground ginger',
    amount: 0.75,
    unit: 'tsp',
    altMeasure: '2 g',
    metricGrams: 2,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 335,
      proteinG: 9.0,
      carbsG: 71.6,
      fatG: 4.2,
      saturatedFatG: 2.6,
      sugarG: 3.4,
      fibreG: 14.1,
      sodiumMg: 27,
    },
  },
  {
    id: 'mcc-nutmeg',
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
    id: 'mcc-allspice',
    group: 'Carrot Cake Ingredients',
    name: 'Ground allspice',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '0.6 g',
    metricGrams: 0.6,
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 263,
      proteinG: 6.1,
      carbsG: 72.1,
      fatG: 8.7,
      saturatedFatG: 2.6,
      sugarG: 0,
      fibreG: 21.6,
      sodiumMg: 77,
    },
  },
  {
    id: 'mcc-salt',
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
    id: 'mcc-brown-sugar',
    group: 'Carrot Cake Ingredients',
    name: 'Dark brown sugar (packed)',
    amount: 180,
    unit: 'g',
    altMeasure: '¾ cup + 2 tbsp',
    metricGrams: 180,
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
    id: 'mcc-white-sugar',
    group: 'Carrot Cake Ingredients',
    name: 'Granulated white sugar',
    amount: 100,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 100,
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
    id: 'mcc-oil',
    group: 'Carrot Cake Ingredients',
    name: 'Neutral vegetable or sunflower oil',
    amount: 160,
    unit: 'ml',
    altMeasure: '⅔ cup (147 g)',
    metricGrams: 147,
    notes: 'Locks in a tender, plush crumb even after chilling.',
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
    id: 'mcc-buttermilk',
    group: 'Carrot Cake Ingredients',
    name: 'Buttermilk (room temperature)',
    amount: 120,
    unit: 'ml',
    altMeasure: '½ cup (122 g)',
    metricGrams: 122,
    notes: 'No buttermilk? Stir 1½ tsp lemon juice into 120 ml milk and rest 5 minutes.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 40,
      proteinG: 3.3,
      carbsG: 4.8,
      fatG: 0.9,
      saturatedFatG: 0.5,
      sugarG: 4.8,
      fibreG: 0,
      sodiumMg: 105,
    },
  },
  {
    id: 'mcc-eggs',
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
    id: 'mcc-vanilla',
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
    id: 'mcc-carrots',
    group: 'Carrot Cake Ingredients',
    name: 'Freshly grated carrots (finely shredded)',
    amount: 300,
    unit: 'g',
    altMeasure: '2½ cups lightly packed',
    metricGrams: 300,
    notes: 'Peel and grate fresh at home—avoid dry bagged pre-shredded carrots.',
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
    id: 'mcc-pecans',
    group: 'Carrot Cake Ingredients',
    name: 'Toasted chopped pecans (optional)',
    amount: 80,
    unit: 'g',
    altMeasure: '⅔ cup',
    metricGrams: 80,
    notes: 'Swap with walnuts or omit completely for a nut-free cake.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 691,
      proteinG: 9.2,
      carbsG: 13.9,
      fatG: 72.0,
      saturatedFatG: 6.2,
      sugarG: 4.0,
      fibreG: 9.6,
      sodiumMg: 0,
    },
  },
  {
    id: 'mcc-cream-cheese',
    group: 'Cream Cheese Frosting Ingredients',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 300,
    unit: 'g',
    altMeasure: '10.6 oz',
    metricGrams: 300,
    notes: 'Use block-style cream cheese rather than spreadable tub varieties.',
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
    id: 'mcc-butter',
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
    id: 'mcc-powdered-sugar',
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
    id: 'mcc-frosting-vanilla',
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
    id: 'mcc-frosting-salt',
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
    id: 'mcc-garnish-pecans',
    group: 'Optional Decoration Ingredients',
    name: 'Finely chopped toasted pecans (border garnish)',
    amount: 40,
    unit: 'g',
    altMeasure: '⅓ cup',
    metricGrams: 40,
    notes: 'Press lightly around the top rim or leave whole pecan halves.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 691,
      proteinG: 9.2,
      carbsG: 13.9,
      fatG: 72.0,
      saturatedFatG: 6.2,
      sugarG: 4.0,
      fibreG: 9.6,
      sodiumMg: 0,
    },
  },
  {
    id: 'mcc-garnish-crumbs',
    group: 'Optional Decoration Ingredients',
    name: 'Golden carrot cake crumbs (from trimmed domes)',
    amount: 2,
    unit: 'tbsp',
    altMeasure: '~15 g',
    metricGrams: 15,
    notes: 'Already included in cake layer nutrition total.',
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
    note: 'Spooned and levelled gently—never packed straight from the bag.',
  },
  {
    id: 'dark-brown-sugar',
    label: 'Dark Brown Sugar (packed)',
    gramsPerCup: 213,
    defaultGrams: 180,
    note: 'Firmly packed into a standard 240 ml US measuring cup.',
  },
  {
    id: 'white-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 100,
    note: 'Levelled evenly across the cup rim.',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 147,
    note: '240 ml oil weighs approximately 220 g.',
  },
  {
    id: 'buttermilk',
    label: 'Buttermilk',
    gramsPerCup: 245,
    defaultGrams: 122,
    note: 'Slightly denser than water because of milk proteins.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 100,
    note: '1 US stick equals 113 g (½ cup / 8 tbsp).',
  },
  {
    id: 'carrots',
    label: 'Freshly Grated Carrots',
    gramsPerCup: 120,
    defaultGrams: 300,
    note: 'Lightly packed fine carrot shreds—moisture varies by variety.',
  },
  {
    id: 'pecans',
    label: 'Chopped Pecans / Walnuts',
    gramsPerCup: 120,
    defaultGrams: 80,
    note: 'Loosely spooned medium-chopped toasted nuts.',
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
  {name: 'Preheated Oven', detail: '175°C (350°F), rack positioned in the centre.', iconKey: 'flame'},
  {
    name: 'Two 8-Inch Round Cake Pans',
    detail: '20 cm pans lined with trimmed parchment circles for clean release.',
    iconKey: 'circle',
  },
  {
    name: 'Two Large Mixing Bowls',
    detail: 'Separate glass or metal bowls for dry and wet batter bases.',
    iconKey: 'bowl',
  },
  {name: 'Balloon Whisk', detail: 'Aerates flour with spices and emulsifies sugars with oil.', iconKey: 'utensils'},
  {
    name: 'Electric Hand Mixer',
    detail: 'Whips cream cheese and butter smooth and fluffy in minutes.',
    iconKey: 'sparkles',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Gram readings prevent over-packed flour and dry cake crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Fine Box Grater',
    detail: 'Creates soft fine carrot shreds that melt directly into the batter.',
    iconKey: 'utensils',
  },
  {
    name: 'Silicone Spatula',
    detail: 'Folds carrots and toasted pecans gently without overworking gluten.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack',
    detail: 'Lets steam escape evenly underneath both freshly baked sponges.',
    iconKey: 'circle',
  },
  {
    name: 'Offset Frosting Spatula',
    detail: 'Spreads velvety cream cheese frosting smoothly between and around layers.',
    iconKey: 'sparkles',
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
    title: 'Prepare and Arrange All Carrot Cake Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Measure and arrange every ingredient neatly on the counter: all-purpose flour (260 g), baking powder (2 tsp), baking soda (1 tsp), cinnamon (2 tsp), ginger (¾ tsp), nutmeg (½ tsp), allspice (¼ tsp), salt (½ tsp), dark brown sugar (180 g), granulated sugar (100 g), neutral oil (160 ml), room-temperature buttermilk (120 ml), 3 large eggs, vanilla extract, freshly grated carrots (300 g), toasted pecans (80 g), plus cream cheese (300 g), butter (100 g), powdered sugar (280 g), and garnish pecans (40 g).',
    durationHint: '7 min',
    image: MOIST_CARROT_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of moist buttermilk carrot cake ingredients arranged in ivory ceramic and glass bowls around two empty parchment-lined 8-inch round cake pans on a cream limestone counter',
    imageCaption: 'Having every warm spice, buttermilk, carrot, and frosting ingredient ready makes mixing calm and accurate.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pans',
    title: 'Prepare and Line the Cake Pans',
    instruction:
      'Lightly grease two 8-inch (20 cm) round cake pans with neutral oil or softened butter. Press a trimmed circle of parchment paper neatly across the bottom of each pan so both moist layers lift out cleanly after baking.',
    durationHint: '2 min',
  },
  {
    stepNumber: 3,
    stageLabel: 'Grate Carrots',
    title: 'Wash, Peel, and Finely Grate Fresh Carrots',
    instruction:
      'Wash and peel 4 medium fresh carrots, trim both ends, and grate them downward over the fine holes of a stainless box grater until you gather 300 g (2½ cups lightly packed) of soft, bright-orange shreds.',
    durationHint: '5 min',
    tip: 'Fine hand-grated shreds release sweet juice during baking and never feel chewy.',
    image: MOIST_CARROT_CAKE_IMAGES.grateCarrots,
    imageAlt:
      'Baker hands finely grating a peeled fresh orange carrot across a stainless steel box grater on a pale oak cutting board gathering moist bright-orange carrot shreds',
    imageCaption: 'Freshly hand-grated fine carrots keep this buttermilk cake remarkably soft for days.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Dry Ingredients',
    title: 'Measure the Flour, Leaveners, Salt, and Spices',
    instruction:
      'Set a fine-mesh sieve over a large mixing bowl. Add spooned-and-levelled all-purpose flour (260 g), baking powder (2 tsp), baking soda (1 tsp), ground cinnamon (2 tsp), ground ginger (¾ tsp), ground nutmeg (½ tsp), ground allspice (¼ tsp), and fine sea salt (½ tsp). Sift to aerate and clear spice clumps.',
    durationHint: '2 min',
  },
  {
    stepNumber: 5,
    stageLabel: 'Whisk Dry',
    title: 'Whisk the Dry Ingredients Together',
    instruction:
      'Whisk the sifted flour, leaveners, salt, and warm spices gently for 15–20 seconds so every aromatic fleck of cinnamon, ginger, nutmeg, and allspice disperses evenly.',
    durationHint: '1 min',
  },
  {
    stepNumber: 6,
    stageLabel: 'Wet Ingredients',
    title: 'Prepare the Oil, Sugars, Buttermilk, Eggs, and Vanilla',
    instruction:
      'In a second large mixing bowl, combine packed dark brown sugar (180 g), granulated white sugar (100 g), neutral vegetable oil (160 ml), room-temperature buttermilk (120 ml), 3 room-temperature large eggs, and pure vanilla extract (2 tsp).',
    durationHint: '2 min',
  },
  {
    stepNumber: 7,
    stageLabel: 'Whisk Wet',
    title: 'Whisk the Wet Ingredients Until Combined',
    instruction:
      'Whisk vigorously by hand for about 60 seconds until the oil, buttermilk, dark brown sugar, eggs, and vanilla turn silky, glossy, pale caramel-amber, and completely free of brown sugar lumps.',
    durationHint: '1 min',
  },
  {
    stepNumber: 8,
    stageLabel: 'Combine',
    title: 'Combine the Wet and Dry Mixtures',
    instruction:
      'Make a wide shallow well in the centre of your spiced dry ingredient bowl and pour the emulsified buttermilk-oil-sugar mixture steadily into the centre.',
    durationHint: '1 min',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mix Batter',
    title: 'Mix the Batter Until Just Combined',
    instruction:
      'Switch to a silicone spatula and fold in calm curving sweeps around the bottom of the bowl until almost all dry flour streaks disappear. Avoid vigorous stirring so the crumb stays tender and delicate.',
    durationHint: '1 min',
  },
  {
    stepNumber: 10,
    stageLabel: 'Fold Carrots',
    title: 'Fold the Freshly Grated Carrots into the Batter',
    instruction:
      'Scatter all 300 g of finely grated fresh carrots across the batter and gently fold until every bright-orange shred weaves evenly throughout the warm amber-spiced mixture.',
    durationHint: '1 min',
  },
  {
    stepNumber: 11,
    stageLabel: 'Add Pecans',
    title: 'Add Chopped Toasted Pecans (Optional)',
    instruction:
      'Fold in 80 g (⅔ cup) cooled toasted chopped pecans (or walnuts) until evenly distributed. Omit completely if baking a nut-free homemade carrot cake—no other adjustment is needed.',
    durationHint: '1 min',
  },
  {
    stepNumber: 12,
    stageLabel: 'Batter Check',
    title: 'Check the Final Batter Consistency',
    instruction:
      'Lift your spatula above the glass mixing bowl. Proper buttermilk carrot cake batter looks glossy, thick, fragrant with warm spices, and loaded with fine orange carrot shreds—slipping smoothly from the spatula in a lush, heavy ribbon.',
    durationHint: '1 min',
    image: MOIST_CARROT_CAKE_IMAGES.batterCheck,
    imageAlt:
      'Baker lifting a sage-wood and white silicone spatula over a clear glass mixing bowl showing thick, glossy warm amber buttermilk carrot cake batter flecked with orange carrot shreds and chopped pecans',
    imageCaption: 'Glossy, spice-fragrant batter falling in a thick ribbon guarantees a moist, tender bake.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Divide Batter',
    title: 'Divide the Batter Evenly Between the Prepared Pans',
    instruction:
      'Pour the finished batter evenly into both parchment-lined 8-inch round cake pans (about 615–630 g per pan with pecans, or ~575 g without) so both sponges bake identically.',
    durationHint: '2 min',
  },
  {
    stepNumber: 14,
    stageLabel: 'Smooth Batter',
    title: 'Smooth the Batter Inside the Pans',
    instruction:
      'Nudge the batter gently toward the pan edges using an offset spatula or spoon, then tap each pan twice lightly on the counter to pop large trapped air pockets.',
    durationHint: '1 min',
  },
  {
    stepNumber: 15,
    stageLabel: 'Into Oven',
    title: 'Place the Cake Pans into the Preheated Oven',
    instruction:
      'Set both round cake pans side by side on the centre rack of your preheated 175°C (350°F) oven with a couple of centimetres between them so warm air circulates evenly.',
    durationHint: '1 min',
  },
  {
    stepNumber: 16,
    stageLabel: 'Bake',
    title: 'Bake the Carrot Cake Layers',
    instruction:
      'Bake for 30–35 minutes without opening the oven door during the first 25 minutes. As the edges pull lightly inward and turn golden-amber, your kitchen will smell warmly of toasted cinnamon and ginger.',
    durationHint: '30–35 min',
  },
  {
    stepNumber: 17,
    stageLabel: 'Doneness Check',
    title: 'Check the Cake for Doneness',
    instruction:
      'At minute 30, insert a clean wooden toothpick straight into the centre of each cake layer. It is ready when the toothpick pulls out clean or with just a couple of soft golden crumbs clinging—never wet batter.',
    durationHint: '1 min',
  },
  {
    stepNumber: 18,
    stageLabel: 'Cool',
    title: 'Remove the Baked Cakes and Allow Them to Cool',
    instruction:
      'Lift both cake pans onto a wire rack using oven mitts and let rest 10–12 minutes until settled. Loosen rims with a thin palette knife, invert onto the wire rack, peel off parchment circles, and cool completely to room temperature (about 50–60 minutes) before frosting.',
    durationHint: '1 hr cool',
    tip: 'Never frost even slightly warm layers—cream cheese frosting will soften and slip right off.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Frosting Prep',
    title: 'Prepare the Cream Cheese Frosting Ingredients',
    instruction:
      'Set out softened full-fat brick cream cheese (300 g), cubed softened unsalted butter (100 g), sifted powdered sugar (280 g), pure vanilla extract (1½ tsp), and fine sea salt (⅛ tsp) in separate dishes.',
    durationHint: '3 min',
    image: MOIST_CARROT_CAKE_IMAGES.frostingPrep,
    imageAlt:
      'Cream cheese frosting ingredients neatly arranged on a cream limestone counter in ceramic bowls including softened brick cream cheese, cubed butter, sifted powdered sugar, pure vanilla extract, and fine sea salt',
    imageCaption: 'Cool-softened brick cream cheese and butter whip smoothly without graininess or lumps.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Beat Base',
    title: 'Beat the Cream Cheese and Butter Until Smooth',
    instruction:
      'Using an electric hand mixer on medium speed, beat the softened cream cheese and butter together in a clean bowl for 2 full minutes until silky, pale ivory, glossy, and completely free of tiny lumps.',
    durationHint: '2 min',
  },
  {
    stepNumber: 21,
    stageLabel: 'Add Sugar',
    title: 'Add Powdered Sugar Gradually',
    instruction:
      'Turn the mixer down to low speed and add the sifted powdered sugar half a cup at a time, scraping down the bowl sides between additions so everything incorporates neatly.',
    durationHint: '2 min',
  },
  {
    stepNumber: 22,
    stageLabel: 'Finish Frosting',
    title: 'Finish Mixing the Frosting and Check Consistency',
    instruction:
      'Mix in pure vanilla extract (1½ tsp) and the pinch of salt (⅛ tsp), then beat on medium speed for 60–90 seconds until plush, fluffy, spreadable, and holding soft peaks. Chill 15 minutes if your kitchen is warm.',
    durationHint: '2 min',
  },
  {
    stepNumber: 23,
    stageLabel: 'Level Layers',
    title: 'Level the Completely Cooled Cake Layers',
    instruction:
      'If either fully cooled carrot sponge has a gentle dome, hold a long serrated knife horizontally and shave off just the very top curve so both layers sit crisp and flat. Crumble the saved trimmings softly for garnish.',
    durationHint: '2 min',
  },
  {
    stepNumber: 24,
    stageLabel: 'First Layer',
    title: 'Spread Frosting Over the First Cake Layer',
    instruction:
      'Smear a dab of frosting on an ivory ceramic pedestal cake stand so the cake grips cleanly. Centre the first levelled carrot cake layer and sweep a thick, even layer of cream cheese frosting across the top with an offset spatula.',
    durationHint: '2 min',
  },
  {
    stepNumber: 25,
    stageLabel: 'Stack',
    title: 'Carefully Position the Second Cake Layer',
    instruction:
      'Invert and place the second levelled cake layer upside-down (flat baked base facing up) onto the frosted first layer. Press down softly with flat palms so both layers line up straight.',
    durationHint: '1 min',
  },
  {
    stepNumber: 26,
    stageLabel: 'Final Frosting',
    title: 'Apply the Final Frosting Over the Top and Sides',
    instruction:
      'Apply a thin crumb coat over the sides and top, then chill 15–20 minutes to seal any spice crumbs. Smooth the remaining tangy cream cheese frosting evenly around the cake using calm horizontal spatula sweeps and gentle top swirls.',
    durationHint: '5 min',
  },
  {
    stepNumber: 27,
    stageLabel: 'Decorate',
    title: 'Decorate with Toasted Pecans and Carrot Cake Crumbs',
    instruction:
      'Border the top rim with finely chopped toasted pecans (40 g) and light golden carrot cake crumbs while leaving plenty of plush ivory swirl marks visible across the centre.',
    durationHint: '2 min',
  },
  {
    stepNumber: 28,
    stageLabel: 'Chill & Set',
    title: 'Present the Completed Carrot Cake',
    instruction:
      'Refrigerate the finished two-layer cake 20–30 minutes so the tangy cream cheese frosting sets into crisp bakery lines on your pedestal stand before slicing.',
    durationHint: '25 min chill',
  },
  {
    stepNumber: 29,
    stageLabel: 'Slice & Serve',
    title: 'Cut a Slice and Serve',
    instruction:
      'Let cut wedges sit 10 minutes at cool room temperature for the softest velvety bite. Slice using a warm sharp knife wiped clean between cuts, lift onto a dessert plate, and enjoy the moist spiced crumb and tangy frosting.',
    durationHint: 'Serve ready',
    image: MOIST_CARROT_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Vintage matte-silver cake server placing a clean slice of two-layer moist buttermilk carrot cake onto an ivory ceramic plate revealing spiced golden-orange layers, toasted pecans, and thick tangy cream cheese frosting',
    imageCaption: 'Tender buttermilk-spiced layers stay remarkably plush even straight from the fridge.',
  },
];

export const MOIST_CARROT_CAKE_FROSTING_GUIDE = {
  title: 'Cream Cheese Frosting & Decoration Guide',
  summary:
    'A balanced, lightly tangy cream cheese frosting elevates warm ginger, cinnamon, and dark brown sugar without drowning the carrot cake in excess sweetness. Always use full-fat block cream cheese rather than tub spreads.',
  columns: [
    {
      heading: 'Preparation & Mixing Stages',
      points: [
        '300 g softened full-fat brick cream cheese + 100 g softened unsalted butter + 280 g sifted powdered sugar + 1½ tsp vanilla + ⅛ tsp salt.',
        'Beat cream cheese and butter together on medium speed for 2 full minutes before adding any sugar so the base stays silky and lump-free.',
        'Add sifted powdered sugar half a cup at a time on low speed, then finish briefly on medium until soft, fluffy peaks hold.',
        'Avoid overbeating once soft peaks appear—extra whipping breaks the emulsion and makes cream cheese frosting runny.',
      ],
    },
    {
      heading: 'Crumb Coat, Stacking & Pecan Finish',
      points: [
        'Wait until both 8-inch layers are completely cool to the touch before trimming slight domes or spreading frosting.',
        'Stack the second layer upside-down so its flat baked base gives crisp bakery edges on top.',
        'Lock loose spice crumbs underneath a thin chilled crumb coat (15–20 minutes) before finishing with thick ivory swirl strokes.',
        'Garnish neatly along the top border with chopped toasted pecans, whole pecan halves, or subtle golden carrot cake crumbs.',
      ],
    },
  ],
} as const;

export const MOIST_CARROT_CAKE_TIPS = [
  {
    title: 'Always Grate Fresh Carrots Finely',
    detail:
      'Bagged pre-shredded carrots are dry and coated—fresh hand-grated fine shreds release sweet juice straight into the crumb.',
  },
  {
    title: 'Weigh Flour or Spoon & Level',
    detail:
      'Scooping straight from the bag adds extra dense flour. Use 260 g on a digital scale or fluff, spoon, and level gently.',
  },
  {
    title: 'Fold Gently to Avoid Overmixing',
    detail:
      'Once flour touches the wet buttermilk base, switch to a spatula and fold only until streaks vanish so gluten stays relaxed.',
  },
  {
    title: 'Use Room-Temperature Eggs & Buttermilk',
    detail:
      'Room-temp wet ingredients blend seamlessly with oil and brown sugar, giving finer crumb and more even oven rise.',
  },
  {
    title: 'Check Doneness at Minute 30',
    detail:
      'Pull as soon as a clean toothpick carries just a few soft moist crumbs; overbaking steals away the signature velvety texture.',
  },
  {
    title: 'Cool Layers Fully Before Frosting',
    detail:
      'Wait a full 50–60 minutes on a wire rack. Even gentle warmth turns cream cheese frosting slippery and soft.',
  },
  {
    title: 'Choose Brick Cream Cheese Only',
    detail:
      'Full-fat block cream cheese holds crisp swirls; whipped or spreadable tub versions contain extra water that thins frosting.',
  },
];

export const MOIST_CARROT_CAKE_STORAGE_NOTE =
  'Food Safety Note: Cream cheese frosting contains dairy and must be refrigerated. Do not leave this frosted carrot cake unrefrigerated at room temperature for more than 2 hours (or 1 hour in warm weather above 32°C / 90°F).';

export const MOIST_CARROT_CAKE_STORAGE = [
  {
    method: 'Refrigerator (Covered)',
    duration: 'Up to 4–5 days',
    detail:
      'Store inside an airtight cake dome or lightly covered container. Press wax paper against exposed cut edges to prevent drying.',
  },
  {
    method: 'Serving from Cold',
    duration: '10–15 min rest',
    detail:
      'Bring individual slices out 10–15 minutes before enjoying so the crumb softens and warm spices bloom.',
  },
  {
    method: 'Freezer (Unfrosted Layers)',
    duration: 'Up to 3 months',
    detail:
      'Wrap cooled bare layers tightly in plastic wrap and foil, freeze flat, and thaw overnight in the fridge before frosting.',
  },
  {
    method: 'Freezer (Frosted Slices)',
    duration: 'Up to 2 months',
    detail:
      'Chill cut wedges until firm, wrap individually, freeze in a sealed container, and thaw gently overnight in the refrigerator.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const MOIST_CARROT_CAKE_FAQS: FaqItem[] = [
  {
    question: 'Why does this homemade carrot cake stay so moist?',
    answer:
      'Three details work together: 300 g of finely grated fresh carrots release natural moisture during baking, neutral vegetable oil stays liquid and tender even when refrigerated, and dark brown sugar plus buttermilk gently tenderise the crumb.',
  },
  {
    question: 'Can I make this carrot cake without buttermilk or nuts?',
    answer:
      'Yes. For easy homemade buttermilk, stir 1½ teaspoons of lemon juice or white vinegar into 120 ml room-temperature milk and rest 5 minutes. Pecans are completely optional—omit them for a nut-free cake without changing any other measurement.',
  },
  {
    question: 'Why did my cream cheese frosting turn runny?',
    answer:
      'Runny frosting usually comes from warm butter or cream cheese, spreadable tub-style cream cheese instead of brick-style, or overbeating after adding powdered sugar. Chill the bowl 15–20 minutes and whip very briefly just to restore spreadable body.',
  },
  {
    question: 'How do I know when the carrot cake layers are done baking?',
    answer:
      'Start testing at minute 30 at 175°C (350°F). Press a clean wooden toothpick into the centre of each pan—it should emerge clean or carrying a couple of moist golden crumbs, never wet batter. Overbaking dries out the edges.',
  },
  {
    question: 'How should I safely store carrot cake with cream cheese frosting?',
    answer:
      'Keep frosted carrot cake covered inside the refrigerator for up to 4–5 days and never leave it at room temperature longer than 2 hours. Unfrosted cooled layers freeze well wrapped tightly for up to 3 months.',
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
      'Our classic walnut-studded two-layer carrot cake with light brown sugar, warm cinnamon, nutmeg, and cream cheese frosting.',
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
