export const TRIPLE_CAKE_SLUG = 'triple-chocolate-cake-recipe';
export const TRIPLE_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe';

export const TRIPLE_CAKE_IMAGES = {
  hero: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
  ingredients: '/src/assets/images/triple_choc_ingredients_1798046269837.jpg',
  dryMix: '/src/assets/images/triple_step_dry_mix_1798046929213.jpg',
  darkCoffee: '/src/assets/images/triple_step_dark_coffee_1798046929822.jpg',
  batterPans: '/src/assets/images/triple_choc_batter_pans_1798046275710.jpg',
  bakeCheck: '/src/assets/images/triple_step_bake_check_1798046928496.jpg',
  coolingRack: '/src/assets/images/triple_step_cooling_rack_1798046925833.jpg',
  milkFrosting: '/src/assets/images/triple_choc_milk_frosting_1798046270860.jpg',
  whiteGanachePrep: '/src/assets/images/triple_step_white_ganache_prep_1798046930965.jpg',
  stackMilkFrost: '/src/assets/images/triple_step_stack_milk_frost_1798046930071.jpg',
  whiteGanachePour: '/src/assets/images/triple_choc_white_ganache_pour_1798046275178.jpg',
  sliceServe: '/src/assets/images/triple_choc_slice_serve_1798046270512.jpg',
} as const;

export const TRIPLE_CAKE_META = {
  title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
  seoTitle: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
  metaDescription:
    'Bake an indulgent Triple Chocolate Cake Recipe featuring three real chocolate elements: moist dark chocolate cake layers, creamy milk chocolate frosting, and glossy white chocolate ganache drip. Includes 1–20 serving calculator, grams-to-cups converter, USDA-derived nutrition estimates, storage safety guide, and FAQs.',
  shortSummary:
    'Three genuinely distinct chocolate elements in every slice—deep dark chocolate cake layers, silky whipped milk chocolate frosting, and a glossy ivory white chocolate ganache drip topped with triple chocolate curls.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategorySlug: 'chocolate-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Creator, CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-23',
  lastUpdated: '2026-12-23',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 35,
  cookMinutes: 28,
  totalMinutes: 63,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Three 8-inch (20 cm) round cake pans',
  difficulty: 'Medium',
  keywords:
    'Triple Chocolate Cake Recipe, Triple Chocolate Cake, Easy Triple Chocolate Cake, Homemade Triple Chocolate Cake, Moist Triple Chocolate Cake, Rich Chocolate Cake, Chocolate Cake with Three Chocolates, Triple Chocolate Layer Cake, Chocolate Ganache Cake, Decadent Chocolate Cake Recipe, Best Triple Chocolate Cake',
  tags: ['Layer Cake', 'Three Chocolates', 'Vegetarian', 'Dessert'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const TRIPLE_CAKE_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface NutritionPer100g {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export type TripleIngredientGroup =
  | 'Dark Chocolate Cake Layers'
  | 'Creamy Milk Chocolate Frosting'
  | 'Glossy White Chocolate Ganache'
  | 'Optional Triple Chocolate Garnish';

export interface TripleCakeIngredient {
  id: string;
  group: TripleIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  metricGrams: number;
  altMeasure: string;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionPer100g;
}

/**
 * Balanced 3-layer Triple Chocolate Cake (12 generous slices).
 * Every layer contributes real chocolate:
 *   1. Dark Chocolate Cake Layers (cocoa + melted 60–70% dark chocolate)
 *   2. Creamy Milk Chocolate Filling & Frosting (real melted milk chocolate)
 *   3. Glossy White Chocolate Ganache Drip (real cocoa-butter white chocolate)
 */
export const TRIPLE_CAKE_INGREDIENTS: TripleCakeIngredient[] = [
  // 1. Dark Chocolate Cake Layers
  {
    id: 'cake-flour',
    group: 'Dark Chocolate Cake Layers',
    name: 'All-purpose flour (spooned & levelled)',
    amount: 280,
    unit: 'g',
    metricGrams: 280,
    altMeasure: '2¼ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 364, proteinG: 10.3, carbsG: 76.3, fatG: 1.0, saturatedFatG: 0.2, sugarG: 0.3, fibreG: 2.7, sodiumMg: 2},
  },
  {
    id: 'cake-cocoa',
    group: 'Dark Chocolate Cake Layers',
    name: 'Unsweetened Dutch-process cocoa powder (sifted)',
    amount: 80,
    unit: 'g',
    metricGrams: 80,
    altMeasure: 'scant 1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'cake-dark-chocolate',
    group: 'Dark Chocolate Cake Layers',
    name: 'Dark bittersweet chocolate (60–70%, finely chopped)',
    amount: 60,
    unit: 'g',
    metricGrams: 60,
    altMeasure: '⅓ cup chopped',
    notes: 'Melted directly in the hot brewed coffee for true dark chocolate depth',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'cake-white-sugar',
    group: 'Dark Chocolate Cake Layers',
    name: 'Granulated white sugar',
    amount: 250,
    unit: 'g',
    metricGrams: 250,
    altMeasure: '1¼ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 387, proteinG: 0, carbsG: 100, fatG: 0, saturatedFatG: 0, sugarG: 99.8, fibreG: 0, sodiumMg: 1},
  },
  {
    id: 'cake-brown-sugar',
    group: 'Dark Chocolate Cake Layers',
    name: 'Light brown sugar (packed)',
    amount: 100,
    unit: 'g',
    metricGrams: 100,
    altMeasure: 'scant ½ cup',
    notes: 'Adds subtle caramel depth and extra crumb tenderness',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 380, proteinG: 0.1, carbsG: 98.1, fatG: 0, saturatedFatG: 0, sugarG: 97.0, fibreG: 0, sodiumMg: 28},
  },
  {
    id: 'cake-baking-powder',
    group: 'Dark Chocolate Cake Layers',
    name: 'Baking powder',
    amount: 2,
    unit: 'tsp',
    metricGrams: 8,
    altMeasure: '8 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 53, proteinG: 0, carbsG: 27.7, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0.2, sodiumMg: 10600},
  },
  {
    id: 'cake-baking-soda',
    group: 'Dark Chocolate Cake Layers',
    name: 'Baking soda',
    amount: 1.5,
    unit: 'tsp',
    metricGrams: 8,
    altMeasure: '8 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 27360},
  },
  {
    id: 'cake-salt',
    group: 'Dark Chocolate Cake Layers',
    name: 'Fine sea salt',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },
  {
    id: 'cake-eggs',
    group: 'Dark Chocolate Cake Layers',
    name: 'Large eggs (room temperature)',
    amount: 2,
    unit: 'eggs',
    metricGrams: 100,
    altMeasure: '100 g edible weight',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5, saturatedFatG: 3.1, sugarG: 0.4, fibreG: 0, sodiumMg: 142},
  },
  {
    id: 'cake-milk',
    group: 'Dark Chocolate Cake Layers',
    name: 'Whole milk (room temperature)',
    amount: 240,
    unit: 'ml',
    metricGrams: 245,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 61, proteinG: 3.2, carbsG: 4.8, fatG: 3.3, saturatedFatG: 1.9, sugarG: 5.1, fibreG: 0, sodiumMg: 43},
  },
  {
    id: 'cake-oil',
    group: 'Dark Chocolate Cake Layers',
    name: 'Neutral vegetable oil',
    amount: 100,
    unit: 'ml',
    metricGrams: 91,
    altMeasure: 'scant ½ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 884, proteinG: 0, carbsG: 0, fatG: 100, saturatedFatG: 13.0, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
  {
    id: 'cake-butter',
    group: 'Dark Chocolate Cake Layers',
    name: 'Unsalted butter (melted & cooled slightly)',
    amount: 57,
    unit: 'g',
    metricGrams: 57,
    altMeasure: '¼ cup (4 tbsp)',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'cake-vanilla',
    group: 'Dark Chocolate Cake Layers',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'cake-coffee',
    group: 'Dark Chocolate Cake Layers',
    name: 'Hot freshly brewed coffee (or hot water)',
    amount: 240,
    unit: 'ml',
    metricGrams: 240,
    altMeasure: '1 cup',
    notes: 'Melts the dark chocolate and blooms the cocoa without tasting like coffee',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 1, proteinG: 0.1, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 2},
  },

  // 2. Creamy Milk Chocolate Frosting & Filling
  {
    id: 'frosting-milk-choc',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Milk chocolate (35–40% cacao, chopped)',
    amount: 225,
    unit: 'g',
    metricGrams: 225,
    altMeasure: '1⅓ cups chopped',
    notes: 'Melted gently and cooled to lukewarm before folding into butter',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 535, proteinG: 7.7, carbsG: 59.4, fatG: 29.7, saturatedFatG: 18.5, sugarG: 51.5, fibreG: 3.4, sodiumMg: 79},
  },
  {
    id: 'frosting-butter',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Unsalted butter (softened)',
    amount: 190,
    unit: 'g',
    metricGrams: 190,
    altMeasure: '¾ cup + 1 tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'frosting-cocoa',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Unsweetened cocoa powder (sifted)',
    amount: 25,
    unit: 'g',
    metricGrams: 25,
    altMeasure: '¼ cup + 1 tbsp',
    notes: 'Balances milk chocolate sweetness for a smooth bakery finish',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'frosting-powdered-sugar',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 250,
    unit: 'g',
    metricGrams: 250,
    altMeasure: '2 cups + 1 tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'frosting-cream',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Heavy whipping cream (room temperature)',
    amount: 60,
    unit: 'ml',
    metricGrams: 60,
    altMeasure: '¼ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.8, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },
  {
    id: 'frosting-vanilla',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Pure vanilla extract',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'frosting-salt',
    group: 'Creamy Milk Chocolate Frosting',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1,
    altMeasure: '1 g pinch',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },

  // 3. Glossy White Chocolate Ganache Drip (2.5:1 ratio)
  {
    id: 'ganache-white-choc',
    group: 'Glossy White Chocolate Ganache',
    name: 'Real white chocolate (30%+ cocoa butter, finely chopped)',
    amount: 200,
    unit: 'g',
    metricGrams: 200,
    altMeasure: '1¼ cups chopped',
    notes: 'Use baking bars rather than chips for smooth glossy melting',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 539, proteinG: 5.9, carbsG: 59.2, fatG: 32.1, saturatedFatG: 19.4, sugarG: 59.0, fibreG: 0.2, sodiumMg: 90},
  },
  {
    id: 'ganache-cream',
    group: 'Glossy White Chocolate Ganache',
    name: 'Heavy whipping cream (35–36% fat)',
    amount: 80,
    unit: 'ml',
    metricGrams: 80,
    altMeasure: '⅓ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.8, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },

  // 4. Optional Triple Chocolate Garnish
  {
    id: 'garnish-trio-curls',
    group: 'Optional Triple Chocolate Garnish',
    name: 'Dark, milk & white chocolate curls (15 g each)',
    amount: 45,
    unit: 'g',
    metricGrams: 45,
    altMeasure: '⅓ cup mixed (optional)',
    notes: 'Excluded from base nutrition calculation below',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 557, proteinG: 7.1, carbsG: 54.8, fatG: 34.8, saturatedFatG: 20.8, sugarG: 44.8, fibreG: 4.8, sodiumMg: 63},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const TRIPLE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 280, note: 'Spooned lightly and levelled'},
  {id: 'cocoa', label: 'Unsweetened cocoa powder', gramsPerCup: 85, defaultGrams: 80, note: 'Sifted gently before measuring'},
  {id: 'granulated-sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 250, note: 'Standard white baking sugar'},
  {id: 'brown-sugar', label: 'Light brown sugar (packed)', gramsPerCup: 213, defaultGrams: 100, note: 'Firmly packed into cup'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 250, note: 'Fluffed before scooping'},
  {id: 'dark-choc', label: 'Chopped dark chocolate', gramsPerCup: 170, defaultGrams: 60, note: 'Finely chopped 60–70% bar'},
  {id: 'milk-choc', label: 'Chopped milk chocolate', gramsPerCup: 170, defaultGrams: 225, note: '35–40% cacao bar chunks'},
  {id: 'white-choc', label: 'Chopped white chocolate', gramsPerCup: 165, defaultGrams: 200, note: 'Real cocoa-butter white bar'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 190, note: '1 stick = 113.5 g = ½ cup'},
  {id: 'milk', label: 'Whole milk', gramsPerCup: 245, defaultGrams: 245, note: 'Liquid density ~1.02 g/ml'},
  {id: 'heavy-cream', label: 'Heavy whipping cream', gramsPerCup: 238, defaultGrams: 80, note: '35–36% milkfat cream'},
  {id: 'oil', label: 'Vegetable oil', gramsPerCup: 218, defaultGrams: 91, note: 'Neutral oil ~0.91 g/ml'},
  {id: 'water', label: 'Water / brewed coffee', gramsPerCup: 240, defaultGrams: 240, note: 'Exact 1 ml = 1 g baseline'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'bowl' | 'scale' | 'utensils' | 'circle' | 'sparkles';
}

export const TRIPLE_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Oven (175°C / 350°F)',
    detail: 'Preheat fully with the rack placed in the middle for flat, even cake layers.',
    iconKey: 'flame',
  },
  {
    name: 'Three 8-inch (20 cm) Round Cake Pans',
    detail: 'Straight-sided metal pans lined with parchment circles and dusted lightly with cocoa.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Accurate weighing ensures balanced dark, milk, and white chocolate ratios.',
    iconKey: 'scale',
  },
  {
    name: 'Mixing Bowls, Whisk & Hand Mixer',
    detail: 'Glass bowls for melting/batter; stainless bowl for whipping milk chocolate frosting.',
    iconKey: 'bowl',
  },
  {
    name: 'Small Saucepan & Heatproof Jug',
    detail: 'For gently heating heavy cream and pouring smooth ivory white chocolate ganache.',
    iconKey: 'utensils',
  },
  {
    name: 'Cooling Rack, Offset Spatula & Knife',
    detail: 'Cools sponges cleanly and delivers crisp milk-chocolate sides and tidy slices.',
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

export const TRIPLE_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Arrange All Three Chocolates, Ingredients & Pans',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Grease three 8-inch (20 cm) round cake pans lightly, line the bottoms with fitted parchment circles, and dust lightly with cocoa powder. Measure out all ingredients and keep the finely chopped dark chocolate (60 g), milk chocolate (225 g), and real white chocolate (200 g) in three separate bowls at room temperature.',
    durationHint: '10 min',
    image: TRIPLE_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Triple Chocolate Cake ingredients featuring three separate ceramic bowls of chopped dark, milk, and white chocolate beside flour, cocoa, sugars, eggs, milk, cream, butter, and coffee on white marble',
    imageCaption: 'All three chocolate components prepped separately alongside room-temperature baking ingredients.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Dry Mix',
    title: 'Sift & Whisk Flour, Cocoa, Sugars & Leaveners',
    instruction:
      'In a large mixing bowl, sift together the all-purpose flour (280 g), Dutch-process cocoa powder (80 g), baking powder (2 tsp), and baking soda (1½ tsp). Whisk in granulated white sugar (250 g), packed light brown sugar (100 g), and fine sea salt (1 tsp) until uniform and lump-free.',
    durationHint: '3 min',
    image: TRIPLE_CAKE_IMAGES.dryMix,
    imageAlt:
      'Whisking sifted all-purpose flour, Dutch-process cocoa powder, white sugar, and light brown sugar in a large clear glass bowl beside a cocoa-dusted fine-mesh sieve on white marble',
    imageCaption: 'Sifting and whisking flour, cocoa powder, sugars, and leaveners until uniform.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Dark Chocolate Base',
    title: 'Melt Dark Chocolate into Coffee & Mix Batter',
    instruction:
      'Pour the hot freshly brewed coffee (240 ml) over the finely chopped dark bittersweet chocolate (60 g), wait 1 minute, and stir until melted and glossy. In a separate jug, whisk room-temperature eggs, whole milk, vegetable oil, slightly cooled melted butter, and vanilla. Pour wet ingredients into dry, mix just until combined, then stream in the warm dark chocolate coffee mixture until you have a thin, silky dark batter.',
    durationHint: '5 min',
    tip: 'Using real melted dark chocolate in the coffee creates unmistakably rich bittersweet cake layers rather than simple cocoa sponge.',
    image: TRIPLE_CAKE_IMAGES.darkCoffee,
    imageAlt:
      'Steaming hot brewed dark coffee poured from a dark ceramic mug over finely chopped bittersweet dark chocolate chunks inside a clear glass bowl',
    imageCaption: 'Melting real dark chocolate directly into hot brewed coffee for deep bittersweet sponge richness.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Pan Fill',
    title: 'Divide Batter Evenly Into Three Prepared Pans',
    instruction:
      'Pour the glossy dark chocolate batter evenly between the three parchment-lined 8-inch round cake pans (about 500 g each if weighing). Tap each pan twice gently on the counter to release trapped large air bubbles.',
    durationHint: '3 min',
    image: TRIPLE_CAKE_IMAGES.batterPans,
    imageAlt:
      'Pouring glossy dark chocolate cake batter from a clear glass mixing bowl evenly into three 8-inch dark grey round cake pans lined with parchment paper',
    imageCaption: 'Dividing the silky dark chocolate batter evenly across three parchment-lined 8-inch pans.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Bake',
    title: 'Bake Until Springy & Check with a Toothpick',
    instruction:
      'Bake on the centre rack at 175°C (350°F) for 26–30 minutes, rotating pans halfway if your oven has hot spots. Insert a wooden toothpick into the centre of each cake: it should come out clean or with a few moist crumbs, never wet batter.',
    durationHint: '26–30 min',
    image: TRIPLE_CAKE_IMAGES.bakeCheck,
    imageAlt:
      'Testing a freshly baked dark chocolate cake layer inside a parchment-lined 8-inch round dark grey pan with a wooden toothpick showing tiny moist crumbs',
    imageCaption: 'Remove the pans as soon as a wooden toothpick comes out with a few moist crumbs and no wet batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Cool',
    title: 'Cool All Three Layers Completely on a Wire Rack',
    instruction:
      'Rest the pans on a cooling rack for 12–15 minutes, then run a thin knife around each edge, invert onto the wire rack, peel away the parchment circles, and cool completely (45–60 minutes) before applying milk chocolate frosting.',
    durationHint: '60 min cool',
    image: TRIPLE_CAKE_IMAGES.coolingRack,
    imageAlt:
      'Three freshly baked dark chocolate 8-inch round cake layers cooling on a black wire rack with peeled parchment circles beside them on white marble',
    imageCaption: 'Cooling all three dark chocolate cake layers completely before stacking with milk chocolate frosting.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Milk Chocolate',
    title: 'Whip the Creamy Milk Chocolate Filling & Frosting',
    instruction:
      'Gently melt the chopped milk chocolate (225 g) over barely simmering water (or in 20-second microwave bursts) and let it cool to lukewarm. Beat softened butter (190 g) for 2 minutes until pale and fluffy. Sift in cocoa powder (25 g) and powdered sugar (250 g), alternating with room-temperature cream (60 ml), vanilla (1 tsp), and a pinch of salt. Fold in the cooled melted milk chocolate and whip 1–2 minutes until silky, warm caramel-brown, and spreadable.',
    durationHint: '10 min',
    image: TRIPLE_CAKE_IMAGES.milkFrosting,
    imageAlt:
      'Close-up of whipped creamy warm-brown milk chocolate frosting lifted on a grey silicone spatula in a stainless steel bowl beside chopped milk chocolate chunks',
    imageCaption: 'Creamy whipped milk chocolate frosting showing soft, satin-smooth spreadable ribbons.',
  },
  {
    stepNumber: 8,
    stageLabel: 'White Chocolate',
    title: 'Prepare & Cool Glossy White Chocolate Ganache',
    instruction:
      'Place finely chopped real white chocolate (200 g) into a clean unbranded heatproof glass jug. Warm the heavy cream (80 ml) in a small saucepan until tiny simmer bubbles ring the edges—do not boil. Pour hot cream over the white chocolate, wait 2 full minutes undisturbed, then stir slowly from the centre outward until ivory-glossy and lump-free. Cool 12–18 minutes until pourable and slightly thickened.',
    durationHint: '18 min rest',
    tip: 'White chocolate scorches easily. Always rely on warm cream (never boiling) and gentle spatula stirring to prevent grainy oiliness.',
    image: TRIPLE_CAKE_IMAGES.whiteGanachePrep,
    imageAlt:
      'Warm steaming heavy cream poured from a brushed stainless saucepan over finely chopped real ivory white chocolate chunks inside a clear glass jug',
    imageCaption: 'Steeping real cocoa-butter white chocolate in warm cream for smooth ivory drip ganache.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Stack & Coat',
    title: 'Fill, Stack & Smoothly Coat with Milk Chocolate',
    instruction:
      'Place the first cooled dark chocolate layer on a white ceramic pedestal cake stand. Spread a generous even layer of creamy milk chocolate frosting across it. Stack the second dark layer, spread another generous layer, top with the third layer upside-down for a crisp flat edge, and smoothly coat the top and sides with remaining milk chocolate frosting. Chill the assembled cake 25–30 minutes so the coating firms cleanly.',
    durationHint: '35 min (incl. chill)',
    image: TRIPLE_CAKE_IMAGES.stackMilkFrost,
    imageAlt:
      'Spreading thick creamy warm milk-chocolate frosting across the first cooled dark chocolate cake layer on a white ceramic pedestal stand using an offset spatula',
    imageCaption: 'Layering creamy milk chocolate frosting onto the cooled dark chocolate sponge before chilling.',
  },
  {
    stepNumber: 10,
    stageLabel: 'White Ganache Drip',
    title: 'Pour the Glossy Ivory White Chocolate Ganache',
    instruction:
      'Take the chilled milk-chocolate-frosted cake from the fridge. Slowly pour the cooled, fluid ivory white chocolate ganache from the spouted jug over the top centre, guiding it gently toward the rim with an offset spatula so smooth, rounded ivory drips cascade elegantly down the warm brown sides.',
    durationHint: '5 min',
    image: TRIPLE_CAKE_IMAGES.whiteGanachePour,
    imageAlt:
      'Glossy ivory white chocolate ganache slowly poured from a clear glass jug over a chilled three-layer cake smoothly coated in warm milk chocolate frosting on a white ceramic pedestal stand',
    imageCaption: 'Pouring cooled glossy white chocolate ganache over chilled milk-chocolate sides for crisp contrast.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Triple Garnish',
    title: 'Decorate with Dark, Milk & White Chocolate Curls',
    instruction:
      'While the top white ganache is still lightly tacky, scatter delicate curls or shavings of dark, milk, and white chocolate across the crown (using a vegetable peeler on slightly warmed chocolate bars). Chill 15–20 minutes to let the ganache set gently before slicing.',
    durationHint: '20 min set',
  },
  {
    stepNumber: 12,
    stageLabel: 'Slice & Serve',
    title: 'Slice Cleanly & Serve All Three Chocolate Layers',
    instruction:
      'Dip a long thin knife into hot water and wipe it completely dry before every cut for sharp, bakery-clean slices showcasing dark sponge, creamy milk chocolate filling, and glossy white chocolate ganache. Let slices sit 15 minutes at cool room temperature before eating for the silkiest texture.',
    durationHint: 'Serve',
    image: TRIPLE_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Close-up slice of Triple Chocolate Cake on a white ceramic plate beside a silver fork displaying deep dark chocolate sponge, creamy milk chocolate layers, ivory white chocolate ganache, and triple chocolate curls',
    imageCaption: 'Every slice showcases distinct dark, milk, and white chocolate layers in harmonious balance.',
  },
];

export const TRIPLE_CAKE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Use Real White Chocolate Bars (30%+ Cocoa Butter)',
    detail:
      'Standard white baking chips contain stabilizers and palm oil that resist melting smoothly. Real white chocolate bars guarantee a glossy, velvety ivory drip ganache.',
  },
  {
    title: 'Keep Milk Chocolate Frosting Balanced',
    detail:
      'Adding 25 g of unsweetened cocoa powder and a pinch of fine sea salt tames milk chocolate sweetness so all three layers taste decadent rather than cloying.',
  },
  {
    title: 'Chill Before Pouring White Ganache',
    detail:
      'Cold milk-chocolate frosting sets warm ivory ganache on contact, keeping drips crisp, rounded, and halfway down the cake rather than pooling on the pedestal.',
  },
  {
    title: 'Hot Dry Knife for Showstopper Slices',
    detail:
      'Wiping a hot damp blade dry between every cut glides effortlessly through white chocolate ganache and thick milk chocolate filling without dragging dark crumbs.',
  },
];

export const TRIPLE_CAKE_STORAGE_NOTE =
  'Food Safety vs. Best Quality: Because both the milk chocolate frosting and white chocolate ganache contain fresh butter and heavy cream, do NOT leave this frosted cake at room temperature longer than 2 hours. Keep refrigerated for safety, and bring slices to cool room temperature 15–20 minutes before serving for peak creaminess.';

export const TRIPLE_CAKE_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Room Temperature',
    duration: 'Up to 2 hours (serving)',
    detail:
      'Only for serving windows. Unfrosted cooled dark chocolate layers wrapped tightly keep up to 2 days at cool room temperature.',
  },
  {
    method: 'Refrigerator (Frosted)',
    duration: '4–5 days',
    detail:
      'Store inside a covered airtight cake dome; press plastic wrap gently onto cut interior faces to lock in moisture and prevent fridge odours.',
  },
  {
    method: 'Freezer',
    duration: 'Up to 2 months',
    detail:
      'Wrap cooled unfrosted layers or chill-set slices tightly in plastic wrap plus foil, then seal inside a freezer-safe bag.',
  },
  {
    method: 'Thawing & Serving',
    duration: 'Overnight in fridge',
    detail:
      'Thaw slowly overnight inside the refrigerator to avoid condensation on the white ganache, then rest 15–20 minutes before serving.',
  },
];

export const TRIPLE_CAKE_FROSTING_GUIDE = {
  mainTitle: 'Frosting & Decoration for Triple Chocolate Cake',
  summary:
    'True triple chocolate flavour comes from distinct roles: real dark chocolate baked inside the cake sponge, silky whipped milk chocolate frosting filling and coating the layers, and a glossy ivory white chocolate ganache drip draped cleanly over top.',
  elements: [
    {
      title: '1. Creamy Milk Chocolate Frosting',
      points: [
        'Melt 225 g chopped 35–40% milk chocolate gently and cool until lukewarm so it blends into softened butter without melting.',
        'Whip 190 g softened butter with sifted cocoa (25 g), powdered sugar (250 g), cream (60 ml), vanilla, and salt for 1–2 minutes until silky and satin-smooth.',
        'Chill the frosted cake 25–30 minutes before glazing so the sides stay crisp and firm.',
      ],
    },
    {
      title: '2. Glossy White Chocolate Ganache Drip',
      points: [
        '2.5:1 ratio: 200 g finely chopped real cocoa-butter white chocolate + 80 ml heavy whipping cream (35–36% fat).',
        'Steep steaming cream over chopped chocolate 2 full minutes before stirring gently outward from the centre.',
        'Cool 12–18 minutes until thickened to a slow, ribbon-like drip consistency before pouring over the chilled cake.',
      ],
    },
  ],
  decorationIdeas: [
    'Trio of dark, milk, and white chocolate curls shaved effortlessly using a vegetable peeler.',
    'Crisp diagonal dark & white chocolate shards pressed gently around the top rim.',
    'Fine ring of tiny milk chocolate micro-curls keeping the white ganache crown visible.',
    'Clean minimal finish emphasizing the natural high-contrast ivory drip over warm milk chocolate.',
  ],
};

export const TRIPLE_CAKE_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'What are the three chocolates used in this Triple Chocolate Cake?',
    answer:
      'Every component uses a real chocolate variety: dark bittersweet chocolate (60–70%) melted into the coffee-bloomed cake layers, creamy milk chocolate (35–40%) whipped into the filling and outer frosting, and real cocoa-butter white chocolate (30%+) in the glossy poured ganache drip.',
  },
  {
    question: 'Why did my white chocolate ganache turn grainy or oily?',
    answer:
      'White chocolate has less cocoa solids and overheats quickly. Always use finely chopped real white chocolate bars (not chips), pour steaming rather than boiling heavy cream over it, wait 2 minutes undisturbed, and stir gently with a spatula rather than whisking vigorously.',
  },
  {
    question: 'Does this Triple Chocolate Cake taste too sweet?',
    answer:
      'No—the bittersweet dark cocoa sponge with hot brewed coffee, a touch of unsweetened cocoa inside the milk chocolate frosting, and sea salt balance the sweetness of the milk chocolate and white chocolate ganache beautifully.',
  },
  {
    question: 'Can I make Triple Chocolate Cake ahead of time?',
    answer:
      'Yes. Bake the dark chocolate cake layers up to 2 days ahead (wrapped tightly at cool room temperature or refrigerated), or freeze up to 2 months. You can also fully assemble, frost, and glaze the cake 24 hours ahead and refrigerate covered.',
  },
  {
    question: 'How should Triple Chocolate Cake be stored and served?',
    answer:
      'Store covered in the refrigerator for 4–5 days because the butter-based milk chocolate frosting and cream-based white ganache are perishable (do not leave out over 2 hours). Soften individual slices at cool room temperature for 15–20 minutes before eating.',
  },
];

export const TRIPLE_RELATED_RECIPES: Array<{
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
  badge: string;
}> = [
  {
    title: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
    to: '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake',
    image: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
    imageAlt: 'Three-layer Best Chocolate Fudge Cake topped with glossy dark ganache and chocolate curls',
    summary:
      'Ultra-moist dark chocolate fudge layers coated in velvety fudge frosting and glossy 1:1 dark chocolate ganache.',
    prepMinutes: 30,
    cookMinutes: 28,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'German Chocolate Cake Recipe – Moist Chocolate Cake with Coconut Pecan Frosting',
    to: '/recipes/category/cakes-baking/chocolate-cakes/german-chocolate-cake',
    image: '/src/assets/images/german_choc_cake_hero_1798030087033.jpg',
    imageAlt: 'Three-layer homemade German Chocolate Cake topped with golden coconut-pecan frosting',
    summary:
      'American classic chocolate layers stacked with cooked golden coconut-pecan frosting and 12 chronological photos.',
    prepMinutes: 30,
    cookMinutes: 32,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    imageAlt: 'Easy Homemade Eggless Chocolate Cake frosted richly and sliced on a pedestal stand',
    summary:
      'Soft, moist two-bowl eggless chocolate sponge with step-by-step photos, serving scaler, and frosting guides.',
    prepMinutes: 15,
    cookMinutes: 35,
    badge: 'Chocolate Cakes',
  },
];

export const TRIPLE_RELATED_RECIPE_SLUGS: string[] = [
  'classic-black-forest-cake',
  'velvety-red-velvet-cake',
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

export function calculateTripleCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    TRIPLE_CAKE_META.minServings,
    Math.min(
      TRIPLE_CAKE_META.maxServings,
      Math.round(servings) || TRIPLE_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / TRIPLE_CAKE_META.baseServings;

  const baseTotals = TRIPLE_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / TRIPLE_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / TRIPLE_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / TRIPLE_CAKE_META.baseServings),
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

export function formatTripleScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatTripleCupFraction(cups: number): string {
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
