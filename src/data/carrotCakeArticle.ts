export const CARROT_CAKE_SLUG = 'best-homemade-carrot-cake';
export const CARROT_CAKE_PATH =
  '/recipes/category/cakes-baking/carrot-cakes/best-homemade-carrot-cake';

export const CARROT_CAKE_IMAGES = {
  hero: '/src/assets/images/carrot_cake_hero_1798135098672.jpg',
  ingredients: '/src/assets/images/carrot_cake_step_01_ingredients_1798135099062.jpg',
  panPrep: '/src/assets/images/carrot_cake_step_02_pan_preparation_1798136081699.jpg',
  grateCarrots: '/src/assets/images/carrot_cake_step_03_grate_carrots_1798135098772.jpg',
  dryIngredients: '/src/assets/images/carrot_cake_step_04_dry_ingredients_1798136084238.jpg',
  mixDry: '/src/assets/images/carrot_cake_step_05_mixing_dry_ingredients_1798136081945.jpg',
  combineWet: '/src/assets/images/carrot_cake_step_06_combining_wet_ingredients_1798136086572.jpg',
  mixWet: '/src/assets/images/carrot_cake_step_07_mixing_wet_ingredients_1798136084387.jpg',
  combineWetDry: '/src/assets/images/carrot_cake_step_08_combining_wet_and_dry_1798136084870.jpg',
  mixBatter: '/src/assets/images/carrot-cake-step-09-mixing-carrot-cake-batter.jpg',
  foldingCarrots: '/src/assets/images/carrot-cake-step-10-folding-grated-carrots.jpg',
  addingNuts: '/src/assets/images/carrot-cake-step-11-adding-chopped-nuts.jpg',
  batterCheck: '/src/assets/images/carrot_cake_step_12_batter_check_1798135099351.jpg',
  dividingBatter: '/src/assets/images/carrot-cake-step-13-dividing-batter.jpg',
  smoothingBatter: '/src/assets/images/carrot-cake-step-14-smoothing-batter.jpg',
  bakingLayers: '/src/assets/images/carrot-cake-step-15-baking-cake-layers.jpg',
  testingDoneness: '/src/assets/images/carrot-cake-step-16-testing-cake-doneness.jpg',
  removingCakes: '/src/assets/images/carrot-cake-step-17-removing-cakes-from-oven.jpg',
  coolingLayers: '/src/assets/images/carrot_cake_step_18_cooling_layers_1798135101131.jpg',
  frostingPrep: '/src/assets/images/carrot-cake-step-19-frosting-ingredients.jpg',
  beatingBase: '/src/assets/images/carrot-cake-step-20-beating-cream-cheese.jpg',
  addingSugar: '/src/assets/images/carrot-cake-step-21-adding-powdered-sugar.jpg',
  finishFrosting: '/src/assets/images/carrot-cake-step-22-finishing-frosting.jpg',
  levelLayers: '/src/assets/images/carrot-cake-step-23-leveling-cake-layers.jpg',
  firstFrosting: '/src/assets/images/carrot-cake-step-24-first-frosting-layer.jpg',
  stackSecond: '/src/assets/images/carrot-cake-step-25-stacking-second-layer.jpg',
  finalFrosting: '/src/assets/images/carrot-cake-step-26-final-cake-frosting.jpg',
  decorateCake: '/src/assets/images/carrot-cake-step-27-decorating-carrot-cake.jpg',
  finalPresentation: '/src/assets/images/carrot-cake-step-28-final-carrot-cake-presentation.jpg',
  sliceServe: '/src/assets/images/carrot_cake_step_29_slice_serve_1798135100396.jpg',
} as const;

export const CARROT_CAKE_META = {
  title: 'Best Homemade Carrot Cake Recipe – Super Moist, Soft & Delicious',
  seoTitle: 'Best Homemade Carrot Cake Recipe – Super Moist, Soft & Delicious',
  metaDescription:
    'Bake the Best Homemade Carrot Cake from scratch with freshly grated carrots, warm cinnamon and nutmeg, optional toasted walnuts, and smooth cream cheese frosting. Includes 1–20 serving calculator, full density & temperature converter, USDA-derived nutrition calculator, 29-step guide, storage safety tips, and FAQs.',
  shortSummary:
    'Two plush, super moist, golden-spiced carrot cake layers made with freshly grated carrots, warm cinnamon and nutmeg, brown sugar warmth, optional toasted walnuts, and silky cream cheese frosting.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Carrot Cakes',
  subcategorySlug: 'carrot-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-24',
  lastUpdated: '2026-12-24',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 25,
  cookMinutes: 32,
  coolMinutes: 60,
  frostMinutes: 20,
  totalActiveMinutes: 77,
  totalMinutes: 137,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans',
  difficulty: 'Easy',
  cuisine: 'American',
  diet: 'Vegetarian (contains eggs, dairy, wheat; nuts optional)',
  keywords:
    'Best Homemade Carrot Cake, Homemade Carrot Cake Recipe, Super Moist Carrot Cake, Soft and Moist Carrot Cake, Easy Carrot Cake Recipe, Classic Carrot Cake from Scratch, Moist Homemade Carrot Cake, Carrot Cake with Cream Cheese Frosting, Easy Homemade Carrot Cake Recipe, Old Fashioned Carrot Cake',
  tags: ['Super Moist', 'Spiced Cake', 'Vegetarian', 'Two-Layer Cake'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const CARROT_CAKE_QUICK_JUMP: QuickJumpItem[] = [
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

export type CarrotCakeIngredientGroup =
  | 'Dry Ingredients'
  | 'Wet Ingredients'
  | 'Carrot and Nut Additions'
  | 'Cream Cheese Frosting'
  | 'Decoration';

export interface CarrotCakeIngredient {
  id: string;
  group: CarrotCakeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionPer100g;
}

export const CARROT_CAKE_INGREDIENTS: CarrotCakeIngredient[] = [
  // DRY INGREDIENTS
  {
    id: 'cc-flour',
    group: 'Dry Ingredients',
    name: 'All-purpose flour (spooned & levelled)',
    amount: 250,
    unit: 'g',
    altMeasure: '2 cups',
    metricGrams: 250,
    notes: 'Fluff flour with a spoon, spoon into measuring cup, and level flat with a knife—never scoop straight from the bag.',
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
    id: 'cc-baking-powder',
    group: 'Dry Ingredients',
    name: 'Baking powder',
    amount: 2,
    unit: 'tsp',
    altMeasure: '8 g',
    metricGrams: 8,
    notes: 'Check freshness so both carrot cake layers lift evenly.',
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
    id: 'cc-baking-soda',
    group: 'Dry Ingredients',
    name: 'Baking soda',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 g',
    metricGrams: 5,
    notes: 'Reacts with brown sugar for a soft, tender, golden crumb.',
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
    id: 'cc-cinnamon',
    group: 'Dry Ingredients',
    name: 'Ground cinnamon',
    amount: 2,
    unit: 'tsp',
    altMeasure: '5 g',
    metricGrams: 5,
    notes: 'Freshly opened cinnamon delivers classic warm carrot cake aroma.',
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
    id: 'cc-nutmeg',
    group: 'Dry Ingredients',
    name: 'Ground nutmeg',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '1 g',
    metricGrams: 1,
    notes: 'Adds gentle bakery warmth without overpowering the cinnamon.',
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
    id: 'cc-salt',
    group: 'Dry Ingredients',
    name: 'Fine sea salt',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '3 g',
    metricGrams: 3,
    notes: 'Balances brown sugar sweetness and brightens the warm spices.',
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

  // WET INGREDIENTS
  {
    id: 'cc-gran-sugar',
    group: 'Wet Ingredients',
    name: 'Granulated white sugar',
    amount: 150,
    unit: 'g',
    altMeasure: '¾ cup',
    metricGrams: 150,
    notes: 'Creates light sweetness and fine even crumb structure.',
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
    id: 'cc-brown-sugar',
    group: 'Wet Ingredients',
    name: 'Light brown sugar (packed)',
    amount: 150,
    unit: 'g',
    altMeasure: '¾ cup packed',
    metricGrams: 150,
    notes: 'Molasses adds delicate caramel depth and locks in moisture.',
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
    id: 'cc-oil',
    group: 'Wet Ingredients',
    name: 'Neutral vegetable oil (sunflower or canola)',
    amount: 180,
    unit: 'ml',
    altMeasure: '¾ cup (166 g)',
    metricGrams: 166,
    notes: 'Keeps carrot cake super moist even straight from the refrigerator.',
    includeInBaseNutrition: true,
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
    id: 'cc-eggs',
    group: 'Wet Ingredients',
    name: 'Large eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    altMeasure: 'approx. 150 g',
    metricGrams: 150,
    notes: 'Let sit out 30 minutes so they emulsify cleanly with oil and sugars.',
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
    id: 'cc-vanilla',
    group: 'Wet Ingredients',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 8.4,
    notes: 'Rounds out the cinnamon, nutmeg, and sweet roasted carrot notes.',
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

  // CARROT AND NUT ADDITIONS
  {
    id: 'cc-carrots',
    group: 'Carrot and Nut Additions',
    name: 'Freshly grated carrots (finely shredded)',
    amount: 260,
    unit: 'g',
    altMeasure: '2 cups lightly packed (3–4 medium carrots)',
    metricGrams: 260,
    notes: 'Always grate fresh carrots by hand—pre-shredded bagged carrots are too dry.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 41,
      proteinG: 0.9,
      carbsG: 9.6,
      fatG: 0.2,
      saturatedFatG: 0.0,
      sugarG: 4.7,
      fibreG: 2.8,
      sodiumMg: 69,
    },
  },
  {
    id: 'cc-walnuts',
    group: 'Carrot and Nut Additions',
    name: 'Chopped walnuts or pecans (optional)',
    amount: 90,
    unit: 'g',
    altMeasure: '¾ cup',
    metricGrams: 90,
    notes: 'Lightly toast for 6 min and cool before folding in; omit easily for nut-free cake.',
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

  // CREAM CHEESE FROSTING
  {
    id: 'cc-cream-cheese',
    group: 'Cream Cheese Frosting',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 340,
    unit: 'g',
    altMeasure: '12 oz (1½ standard bricks)',
    metricGrams: 340,
    notes: 'Use block-style cream cheese (not whipped tub spread) for stable piping & slicing.',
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
    id: 'cc-butter',
    group: 'Cream Cheese Frosting',
    name: 'Unsalted butter (softened)',
    amount: 115,
    unit: 'g',
    altMeasure: '½ cup / 1 stick',
    metricGrams: 115,
    notes: 'Soft but still slightly cool—never melted or greasy.',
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
    id: 'cc-powdered-sugar',
    group: 'Cream Cheese Frosting',
    name: 'Powdered sugar (sifted)',
    amount: 320,
    unit: 'g',
    altMeasure: '2⅔ cups',
    metricGrams: 320,
    notes: 'Sifting prevents tiny sugar lumps and keeps frosting silky and spreadable.',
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
    id: 'cc-frost-vanilla',
    group: 'Cream Cheese Frosting',
    name: 'Pure vanilla extract (frosting)',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '7.5 ml',
    metricGrams: 6.3,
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
    id: 'cc-frost-salt',
    group: 'Cream Cheese Frosting',
    name: 'Fine sea salt (frosting pinch)',
    amount: 0.125,
    unit: 'tsp',
    altMeasure: 'pinch (0.8 g)',
    metricGrams: 0.8,
    notes: 'Cuts excess sweetness so cream cheese tang shines through.',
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

  // DECORATION
  {
    id: 'cc-deco-walnuts',
    group: 'Decoration',
    name: 'Finely chopped toasted walnuts or pecans',
    amount: 40,
    unit: 'g',
    altMeasure: '⅓ cup',
    metricGrams: 40,
    notes: 'Scatter along the top border or lightly press around the bottom edge.',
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
    id: 'cc-deco-crumbs',
    group: 'Decoration',
    name: 'Reserved carrot cake crumbs (optional)',
    amount: 20,
    unit: 'g',
    altMeasure: '2–3 tbsp',
    metricGrams: 20,
    notes: 'Taken from trimming the cake domes, so excluded from base nutrition to avoid double-counting.',
    includeInBaseNutrition: false,
    nutritionPer100g: {
      calories: 360,
      proteinG: 5,
      carbsG: 48,
      fatG: 17,
      saturatedFatG: 2,
      sugarG: 26,
      fibreG: 2,
      sodiumMg: 220,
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

export const CARROT_CAKE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose Flour (spooned & levelled)',
    gramsPerCup: 125,
    defaultGrams: 250,
    note: 'Fluff and spoon lightly before levelling for tender sponge texture.',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 150,
    note: 'Standard fine white baking sugar.',
  },
  {
    id: 'brown-sugar',
    label: 'Light Brown Sugar (packed)',
    gramsPerCup: 200,
    defaultGrams: 150,
    note: 'Press gently into the measuring cup to hold its shape.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (sifted)',
    gramsPerCup: 120,
    defaultGrams: 320,
    note: 'Sifted icing sugar packs much lighter than granulated sugar.',
  },
  {
    id: 'grated-carrots',
    label: 'Freshly Grated Carrots (lightly packed)',
    gramsPerCup: 130,
    defaultGrams: 260,
    note: 'Hand-grated fine shreds pack more densely than coarse strips.',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 221,
    defaultGrams: 166,
    note: '180 ml (¾ cup) oil weighs about 166 g due to lower density than water.',
  },
  {
    id: 'walnuts',
    label: 'Chopped Walnuts / Pecans',
    gramsPerCup: 120,
    defaultGrams: 90,
    note: 'Chopped nuts vary slightly in density based on piece size.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    defaultGrams: 115,
    note: '1 standard US stick equals 113–115 g (½ cup).',
  },
  {
    id: 'cream-cheese',
    label: 'Full-Fat Brick Cream Cheese',
    gramsPerCup: 227,
    defaultGrams: 340,
    note: '1½ standard 8 oz bricks equals 340 g (12 oz).',
  },
  {
    id: 'cinnamon',
    label: 'Ground Cinnamon',
    gramsPerCup: 125,
    defaultGrams: 5,
    note: 'About 2 tsp equals 5 g of fresh ground cinnamon.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'circle' | 'flame' | 'bowl' | 'scale' | 'utensils' | 'sparkles';
}

export const CARROT_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Two 8-Inch Round Cake Pans',
    detail: 'Evenly bakes two tall, plush layers at the same time on the middle rack.',
    iconKey: 'circle',
  },
  {
    name: 'Mixing Bowls',
    detail: 'Keeps dry spiced flour separate from wet oil-sugar-egg mixing cleanly.',
    iconKey: 'bowl',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Guarantees exact flour, sugar, oil, and grated carrot ratios every bake.',
    iconKey: 'scale',
  },
  {
    name: 'Whisk & Rubber Spatula',
    detail: 'Whisks wet ingredients smoothly and folds carrots gently without overmixing.',
    iconKey: 'utensils',
  },
  {
    name: 'Electric Hand Mixer',
    detail: 'Whips softened cream cheese, butter, and powdered sugar satiny smooth.',
    iconKey: 'sparkles',
  },
  {
    name: 'Fine Box Grater',
    detail: 'Shreds fresh carrots finely so they melt right into a super moist crumb.',
    iconKey: 'utensils',
  },
  {
    name: 'Parchment Paper & Cooling Rack',
    detail: 'Prevents sticking and cools both golden layers flat before frosting.',
    iconKey: 'flame',
  },
  {
    name: 'Offset Spatula & Serrated Knife',
    detail: 'Levels domes cleanly (saving crumbs) and spreads smooth frosting sweeps.',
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

export const CARROT_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Measure',
    title: 'Prepare and Measure All Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Arrange every measured ingredient neatly on your counter: all-purpose flour (250 g), baking powder (2 tsp), baking soda (1 tsp), ground cinnamon (2 tsp), ground nutmeg (½ tsp), salt (½ tsp), granulated sugar (150 g), light brown sugar (150 g), neutral oil (180 ml), 3 room-temperature large eggs, pure vanilla extract, fresh peeled carrots (260 g grated), chopped walnuts (90 g, optional), plus cream cheese (340 g), unsalted butter (115 g), powdered sugar (320 g), and garnish walnuts (40 g).',
    durationHint: '6 min',
    image: CARROT_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of homemade carrot cake and cream cheese frosting ingredients arranged neatly around two empty parchment-lined 8-inch silver cake pans including flour, both sugars, three brown eggs, oil, freshly grated carrots, walnuts, cinnamon, nutmeg, cream cheese, butter, and powdered sugar',
    imageCaption: 'Having every spiced cake and frosting ingredient measured keeps mixing calm and accurate.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pans',
    title: 'Prepare the Cake Pans',
    instruction:
      'Lightly grease two 8-inch (20 cm) round cake pans with neutral oil or softened butter. Fit a trimmed circle of parchment paper neatly across the bottom of each pan so both moist carrot sponges lift out cleanly.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.panPrep,
    imageAlt:
      'Baker hands fitting a trimmed round circle of parchment paper into the bottom of a greased 8-inch silver cake pan beside a second prepared round pan, butter dish, pastry brush, and scissors',
    imageCaption: 'Greased pans lined with parchment circles guarantee clean, intact carrot cake layers.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Grate Carrots',
    title: 'Grate the Fresh Carrots',
    instruction:
      'Peel 3–4 medium fresh carrots, trim both ends, and grate them finely using the fine holes of a box grater until you have 260 g (2 cups lightly packed) of soft, moist bright-orange shreds. Avoid pre-shredded bagged carrots, which lack natural moisture.',
    durationHint: '5 min',
    tip: 'Fine shreds melt right into the batter and deliver natural sweetness plus unmatched softness.',
    image: CARROT_CAKE_IMAGES.grateCarrots,
    imageAlt:
      'Baker in a natural flax-grey linen apron finely grating a peeled fresh orange carrot down a stainless box grater over a white wooden cutting board, gathering a mound of moist bright-orange carrot shreds',
    imageCaption: 'Freshly grated fine carrot shreds release sweet moisture directly into the cake crumb.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Sift Dry',
    title: 'Prepare the Dry Ingredients',
    instruction:
      'Place a fine-mesh sieve over a large mixing bowl. Measure 250 g (2 cups, spooned and levelled) all-purpose flour, baking powder (2 tsp), baking soda (1 tsp), ground cinnamon (2 tsp), ground nutmeg (½ tsp), and fine sea salt (½ tsp), then sift them cleanly into the bowl to aerate and clear any spice clumps.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.dryIngredients,
    imageAlt:
      'All-purpose flour, warm ground cinnamon, nutmeg, baking powder, baking soda, and fine sea salt being sifted through a fine-mesh stainless sieve into a clear glass mixing bowl',
    imageCaption: 'Sifting aerates the flour and clears tiny spice lumps before mixing.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Mix Dry',
    title: 'Mix the Dry Ingredients',
    instruction:
      'Use a balloon whisk to gently stir the sifted flour, leaveners, warm cinnamon, nutmeg, and salt together for 15–20 seconds so every spice fleck is distributed evenly.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.mixDry,
    imageAlt:
      'Baker gently whisking sifted cinnamon-speckled flour, nutmeg, leaveners, and salt together in a clear glass bowl using a stainless steel balloon whisk',
    imageCaption: 'Whisking distributes the warm spices and leaveners evenly through the flour.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Wet Mix',
    title: 'Combine the Wet Ingredients',
    instruction:
      'In a separate large bowl, add granulated white sugar (150 g), packed light brown sugar (150 g), neutral vegetable oil (180 ml / 166 g), 3 room-temperature large eggs, and pure vanilla extract (2 tsp).',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.combineWet,
    imageAlt:
      'Golden neutral vegetable oil being poured into a clear glass mixing bowl containing granulated sugar, packed light brown sugar, three cracked eggs, and vanilla extract',
    imageCaption: 'Oil keeps homemade carrot cake noticeably softer and moister than butter alone.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Whisk Wet',
    title: 'Mix the Wet Ingredients',
    instruction:
      'Whisk the oil, both sugars, eggs, and vanilla vigorously by hand for about 60 seconds until glossy, emulsified, pale golden-caramel, and completely free of brown sugar lumps.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.mixWet,
    imageAlt:
      'Whisking oil, granulated sugar, brown sugar, eggs, and vanilla together in a clear glass bowl until glossy, smooth, and pale golden-caramel',
    imageCaption: 'Whisk until glossy and smooth so no brown sugar lumps remain.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Combine',
    title: 'Combine Wet and Dry Ingredients',
    instruction:
      'Create a shallow well in the centre of your spiced dry ingredient bowl and pour the glossy wet sugar-oil-egg mixture steadily right into the bowl.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.combineWetDry,
    imageAlt:
      'Glossy pale golden-caramel wet egg, sugar, and oil mixture being poured steadily from a glass pouring jug into a center well of cinnamon-speckled dry ingredients',
    imageCaption: 'Pouring into a shallow well helps the dry and wet mixtures blend smoothly without overmixing.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mix Batter',
    title: 'Mix the Carrot Cake Batter',
    instruction:
      'Using a silicone or rubber spatula, gently fold the wet and dry ingredients together in slow curving strokes just until almost all flour streaks disappear. Avoid vigorous beating so the crumb stays plush and tender.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.mixBatter,
    imageAlt:
      'Baker in a natural flax-grey linen apron gently folding thick, glossy golden-spiced carrot cake batter together inside a clear glass mixing bowl using a white-and-wood silicone spatula',
    imageCaption: 'Fold gently just until flour streaks disappear so the finished crumb stays plush and tender.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Add Carrots',
    title: 'Add the Grated Carrots',
    instruction:
      'Add all 260 g of freshly grated carrots over the batter and fold gently with your spatula until bright orange shreds weave evenly throughout every scoop.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.foldingCarrots,
    imageAlt:
      'Hands wearing a natural flax-grey linen apron using a white-and-wood silicone spatula to gently fold freshly finely grated bright-orange carrot shreds into golden-spiced carrot cake batter inside a clear glass bowl',
    imageCaption: 'Fold freshly grated carrots gently so bright orange shreds weave evenly through the spiced batter.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Add Nuts',
    title: 'Add the Optional Nuts',
    instruction:
      'Fold in 90 g (¾ cup) lightly toasted, cooled chopped walnuts or pecans until evenly distributed. For a nut-free homemade carrot cake, simply skip this step without changing any other measurement.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.addingNuts,
    imageAlt:
      'Baker pouring lightly toasted chopped walnuts from a small speckled ceramic bowl into carrot-flecked spiced cake batter inside a clear glass mixing bowl while holding a silicone spatula',
    imageCaption: 'Lightly toasted chopped walnuts add gentle crunch—skip easily for a nut-free carrot cake.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Consistency Check',
    title: 'Check the Batter Consistency',
    instruction:
      'Lift your silicone spatula above the glass bowl: finished carrot cake batter should look thick, glistening, moist, warm golden-amber, and richly speckled with fine orange carrot shreds and small walnut pieces—falling smoothly in soft heavy folds.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.batterCheck,
    imageAlt:
      'Baker in a flax-grey linen apron lifting a white-and-wood silicone spatula above a clear glass bowl displaying thick, glossy golden-spiced carrot cake batter richly speckled with fine orange carrot shreds and chopped walnuts',
    imageCaption: 'Thick, glossy, spice-warm batter packed with fine carrots guarantees a super moist bake.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Divide Batter',
    title: 'Divide the Batter Between Cake Pans',
    instruction:
      'Pour and divide the carrot cake batter evenly between both parchment-lined 8-inch round cake pans (about 560–575 g per pan with nuts, or ~520 g without) so both layers bake at the same speed and height.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.dividingBatter,
    imageAlt:
      'Baker pouring thick golden-spiced carrot cake batter studded with orange carrot shreds and walnuts from a clear glass bowl into the second of two parchment-lined 8-inch brushed silver round cake pans beside the first filled pan',
    imageCaption: 'Divide the batter evenly between both parchment-lined pans so the two layers rise uniformly.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Smooth Batter',
    title: 'Smooth the Batter',
    instruction:
      'Spread the batter gently outward toward the pan edges with an offset spatula or spoon, then tap each pan twice softly on the counter to settle large air bubbles without losing loft.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.smoothingBatter,
    imageAlt:
      'Baker hands using a stainless steel offset spatula to smooth and level carrot cake batter inside one of two parchment-lined 8-inch brushed silver round cake pans beside the levelled second pan',
    imageCaption: 'Smoothing toward the edges helps both carrot cake layers bake evenly with minimal doming.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Bake Layers',
    title: 'Bake the Carrot Cake Layers',
    instruction:
      'Place both pans side by side on the centre rack of your preheated 175°C (350°F) oven leaving a slight gap between them for even heat flow. Bake for 30–34 minutes, keeping the oven door closed during the first 25 minutes.',
    durationHint: '30–34 min',
    image: CARROT_CAKE_IMAGES.bakingLayers,
    imageAlt:
      'Baker wearing quilted oatmeal-grey oven mitts placing the second filled 8-inch round carrot cake pan onto the centre wire rack of a preheated stainless steel oven beside the first filled pan',
    imageCaption: 'Space both round pans slightly apart on the centre rack for even golden baking.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Doneness Test',
    title: 'Check Cake Doneness',
    instruction:
      'Start checking at minute 30 by inserting a clean wooden toothpick into the centre of each carrot cake layer. It should come out clean or carrying just a few moist golden crumbs—never wet batter. Bake 2–4 minutes more if needed.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.testingDoneness,
    imageAlt:
      'Close-up of a baker inserting a clean wooden toothpick straight into the centre of a freshly baked golden-spiced carrot cake layer inside its 8-inch silver cake pan resting on a wire rack',
    imageCaption: 'A clean toothpick with a few moist crumbs confirms tender, fully baked layers.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Out of Oven',
    title: 'Remove the Cakes from the Oven',
    instruction:
      'Slip on oven mitts and carefully lift both golden-spiced carrot cake pans from the oven onto a heatproof wire cooling rack. The tops should feel springy when touched lightly.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.removingCakes,
    imageAlt:
      'Baker wearing quilted oatmeal-grey cotton oven mitts and a flax-grey linen apron carefully removing freshly baked golden-spiced carrot cake layers in brushed silver pans from the preheated oven',
    imageCaption: 'Lift freshly baked golden carrot layers carefully from the oven while the tops feel lightly springy.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Cool Layers',
    title: 'Cool the Cake Layers',
    instruction:
      'Let both carrot cake layers rest inside their pans for 10–12 minutes until firm enough to handle. Run a thin palette knife gently around the rims, invert onto the wire cooling rack, peel away the parchment circles, and cool completely to room temperature (about 50–60 minutes) before frosting.',
    durationHint: '1 hr cool',
    tip: 'Frosting even slightly warm layers causes cream cheese frosting to melt and slide.',
    image: CARROT_CAKE_IMAGES.coolingLayers,
    imageAlt:
      'Two freshly baked plush golden-spiced 8-inch round carrot cake layers speckled with tender orange carrot flecks cooling side by side flat on a silver wire rack beside empty round pans, rolled parchment, and quilted oatmeal-grey oven mitts',
    imageCaption: 'Cool both golden carrot layers completely to room temperature before levelling or frosting.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Frosting Prep',
    title: 'Prepare the Frosting Ingredients',
    instruction:
      'Arrange softened full-fat brick cream cheese (340 g), softened unsalted butter (115 g), sifted powdered sugar (320 g), pure vanilla extract (1½ tsp), and a fine pinch of salt (⅛ tsp) in separate bowls.',
    durationHint: '3 min',
    image: CARROT_CAKE_IMAGES.frostingPrep,
    imageAlt:
      'Cream cheese frosting ingredients arranged neatly in separate ceramic and glass dishes on a honed quartz counter including softened brick cream cheese, cubed unsalted butter, sifted powdered sugar, pure vanilla extract, and fine sea salt',
    imageCaption: 'Room-soft cream cheese and butter whip into a smooth, lump-free frosting.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Beat Base',
    title: 'Beat Cream Cheese and Butter',
    instruction:
      'In a large clean mixing bowl, beat the softened cream cheese and unsalted butter together with an electric hand mixer on medium speed for 2 minutes until completely lump-free, pale ivory, and glossy.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.beatingBase,
    imageAlt:
      'Baker beating softened cream cheese and unsalted butter together in a clear glass bowl using a matte-white and brushed-steel electric hand mixer until pale ivory and silky smooth',
    imageCaption: 'Beat cream cheese and butter first until glossy and completely free of lumps.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Add Sugar',
    title: 'Add Powdered Sugar',
    instruction:
      'Switch the mixer to low speed and gradually add the sifted powdered sugar half a cup at a time, scraping the bowl sides between additions so the sugar blends seamlessly without dusting the kitchen.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.addingSugar,
    imageAlt:
      'Baker using a stainless half-cup measuring scoop to gradually pour fine sifted powdered sugar into a clear glass bowl of smoothly beaten cream cheese and butter mixture beside the electric hand mixer',
    imageCaption: 'Add sifted powdered sugar gradually on low speed for a neat, velvety blend.',
  },
  {
    stepNumber: 22,
    stageLabel: 'Finish Frosting',
    title: 'Finish the Cream Cheese Frosting',
    instruction:
      'Blend in pure vanilla extract (1½ tsp) and the pinch of salt (⅛ tsp), then whip on medium speed for 1–2 minutes until silky, thick, fluffy, and spreadable. Stop as soon as soft peaks hold—overbeating thins cream cheese frosting.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.finishFrosting,
    imageAlt:
      'Baker lifting stainless steel electric hand mixer beaters above a clear glass bowl filled with finished smooth, thick, fluffy ivory cream cheese frosting holding plush soft peaks',
    imageCaption: 'Stop whipping as soon as thick, glossy soft peaks hold on the beaters.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Level Layers',
    title: 'Level the Cake Layers',
    instruction:
      'Once completely cooled, use a long serrated cake knife held level to gently trim any subtle dome off the tops of both 8-inch layers so they stack cleanly. Finely crumble the saved golden trimmings into a small bowl if desired for garnish.',
    durationHint: '3 min',
    image: CARROT_CAKE_IMAGES.levelLayers,
    imageAlt:
      'Baker in a flax-grey linen apron using a long serrated stainless cake knife to trim the uneven dome off a completely cooled 8-inch golden-spiced carrot cake layer on a wooden board beside the second layer and trimmed dome',
    imageCaption: 'Trimming both cooled layers flat gives your stacked carrot cake crisp, even proportions.',
  },
  {
    stepNumber: 24,
    stageLabel: 'First Frosting',
    title: 'Apply the First Frosting Layer',
    instruction:
      'Dab a teaspoon of frosting onto a matte-white pedestal cake stand so the cake stays anchored. Centre the first levelled carrot cake layer on top and spread an even, generous blanket of cream cheese frosting across the surface with an offset spatula.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.firstFrosting,
    imageAlt:
      'Baker using a stainless steel offset spatula to spread an even blanket of velvety ivory cream cheese frosting across the top of the first levelled carrot cake layer resting on a matte-white ceramic pedestal stand',
    imageCaption: 'Spread a generous, even layer of cream cheese frosting over the first cooled carrot sponge.',
  },
  {
    stepNumber: 25,
    stageLabel: 'Assemble',
    title: 'Assemble the Second Cake Layer',
    instruction:
      'Carefully align and place the second levelled carrot cake layer upside-down (flat baked bottom facing up) right on top of the frosted first layer. Press softly with flat palms so both layers sit straight and snug.',
    durationHint: '1 min',
    image: CARROT_CAKE_IMAGES.stackSecond,
    imageAlt:
      'Baker hands carefully lifting and lowering the second levelled 8-inch golden-spiced carrot cake layer directly onto the frosted first layer resting on a matte-white ceramic pedestal cake stand',
    imageCaption: 'Place the second layer gently on top so the thick frosting filling stays even and aligned.',
  },
  {
    stepNumber: 26,
    stageLabel: 'Final Frosting',
    title: 'Apply the Final Frosting',
    instruction:
      'Smooth a thin crumb coat over the top and sides of the assembled cake and chill 15–20 minutes to lock in crumbs. Coat evenly with the remaining velvety cream cheese frosting using calm horizontal spatula sweeps, saving a spoonful to pipe optional top-rim swirls.',
    durationHint: '5 min',
    image: CARROT_CAKE_IMAGES.finalFrosting,
    imageAlt:
      'Baker using a stainless steel offset spatula to spread velvety ivory cream cheese frosting smoothly over the sides and top edge of the assembled two-layer carrot cake on a matte-white ceramic pedestal stand',
    imageCaption: 'Use calm horizontal spatula sweeps for smooth, bakery-clean cream cheese sides.',
  },
  {
    stepNumber: 27,
    stageLabel: 'Decorate',
    title: 'Decorate the Carrot Cake',
    instruction:
      'Sprinkle finely chopped toasted walnuts or pecans (40 g) gracefully around the top border along with optional delicate golden carrot cake crumbs while leaving plenty of smooth white cream cheese frosting clearly visible.',
    durationHint: '2 min',
    image: CARROT_CAKE_IMAGES.decorateCake,
    imageAlt:
      'Baker hand delicately sprinkling finely chopped toasted walnuts and golden carrot cake crumbs around the top border rim of the smoothly frosted two-layer carrot cake on a matte-white pedestal stand',
    imageCaption: 'Border with toasted walnuts and light golden crumbs while letting the smooth frosting shine.',
  },
  {
    stepNumber: 28,
    stageLabel: 'Presentation',
    title: 'Final Carrot Cake Presentation',
    instruction:
      'Chill the decorated cake 20–30 minutes so the cream cheese swirls and sides set neatly into crisp bakery edges on the pedestal cake stand.',
    durationHint: '25 min chill',
    image: CARROT_CAKE_IMAGES.finalPresentation,
    imageAlt:
      'Finished decorated two-layer homemade carrot cake on a matte-white ceramic pedestal cake stand with smooth ivory cream cheese frosting, delicate piped swirls, toasted walnuts, and a neatly cut slice revealing the moist golden-orange interior',
    imageCaption: 'Chilling sets the cream cheese swirls cleanly for crisp, bakery-neat slices.',
  },
  {
    stepNumber: 29,
    stageLabel: 'Slice & Serve',
    title: 'Slice and Serve',
    instruction:
      'Let cut slices soften 10 minutes at cool room temperature for the tenderest spiced crumb. Slice with a warm sharp chef knife wiped clean between every cut, lift cleanly with a pastry server, and serve both moist orange-golden carrot cake layers glistening with creamy frosting.',
    durationHint: 'Serve ready',
    image: CARROT_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Antique silver pastry server lifting a clean wedge slice from the finished two-layer Best Homemade Carrot Cake on a matte-white ceramic pedestal stand onto a minimalist white dessert plate, showing super moist golden carrot layers, toasted walnuts, and smooth cream cheese frosting',
    imageCaption: 'Super moist orange-golden carrot layers balanced with tangy, velvety cream cheese frosting.',
  },
];

export const CARROT_CAKE_FROSTING_GUIDE = {
  title: 'Cream Cheese Frosting & Carrot Cake Decoration',
  summary:
    'A thick, tangy, reliably spreadable cream cheese frosting anchors every slice of classic carrot cake. Keep full-fat block cream cheese and butter softly cool—never warm or runny.',
  columns: [
    {
      heading: 'Frosting Formula & Mixing',
      points: [
        '340 g full-fat brick cream cheese (softened) + 115 g unsalted butter (softened) + 320 g sifted powdered sugar + 1½ tsp vanilla + ⅛ tsp fine salt.',
        'Always beat cream cheese and butter together first for 2 minutes until satiny and completely lump-free.',
        'Add sifted powdered sugar half a cup at a time on low speed, then whip briefly on medium until smooth soft peaks form.',
        'If frosting feels too soft in a warm kitchen, chill 15 minutes before spreading or piping.',
      ],
    },
    {
      heading: 'Assembly, Crumb Coat & Garnish',
      points: [
        'Ensure both golden-spiced carrot cake layers are fully cooled to room temperature before trimming domes or frosting.',
        'Place the second layer upside-down so its flat baked base forms a crisp, bakery-straight upper edge.',
        'Apply a thin crumb coat and chill 15–20 minutes so stray walnut bits and spice crumbs stay sealed underneath.',
        'Finish with smooth ivory frosting sweeps, delicate top swirls, finely chopped toasted walnuts or pecans, and subtle golden cake crumbs.',
      ],
    },
  ],
} as const;

export const CARROT_CAKE_TIPS = [
  {
    title: 'Always Grate Fresh Carrots',
    detail:
      'Pre-shredded bagged carrots are coated and dried out; freshly hand-grating carrots on fine holes delivers real moisture and natural sweetness.',
  },
  {
    title: 'Measure Flour Accurately',
    detail:
      'Fluff all-purpose flour, spoon gently into measuring cups, and level flat—or use a 250 g digital scale reading so the cake never turns dense.',
  },
  {
    title: 'Do Not Overmix the Batter',
    detail:
      'Fold dry and wet mixtures gently just until flour streaks disappear. Extra stirring develops gluten and creates a tougher crumb.',
  },
  {
    title: 'Use Room-Temperature Eggs & Soft Dairy',
    detail:
      'Room-temperature eggs emulsify evenly with oil and sugars, while cool-soft cream cheese and butter prevent lumpy frosting.',
  },
  {
    title: 'Oil Guarantees Lasting Moisture',
    detail:
      'Unlike butter-only sponges that firm up when refrigerated, neutral vegetable oil keeps homemade carrot cake plush straight from the fridge.',
  },
  {
    title: 'Check Doneness Early',
    detail:
      'Start testing at 30 minutes with a toothpick at 175°C (350°F); pull as soon as a few moist crumbs cling so the centre never dries out.',
  },
  {
    title: 'Cool Fully Before Frosting',
    detail:
      'Wait a full 50–60 minutes on a wire rack—even gently warm carrot layers will melt cream cheese frosting off the sides.',
  },
  {
    title: 'Keep Frosting Thick & Tangy',
    detail:
      'Use full-fat block cream cheese (never whipped tub spread) and stop whipping once fluffy; chill 15 minutes if your kitchen runs warm.',
  },
] as const;

export const CARROT_CAKE_STORAGE_NOTE =
  'Food safety note: Because cream cheese frosting is dairy-based, never leave frosted carrot cake out at room temperature longer than 2 hours. Keep covered in the refrigerator and let individual slices rest 10–15 minutes before enjoying.';

export const CARROT_CAKE_STORAGE = [
  {
    method: 'Room Temp (Safety Limit)',
    duration: 'Max 2 hours',
    detail: 'Serving window only for frosted carrot cake; return leftovers promptly to the refrigerator.',
  },
  {
    method: 'Refrigerator (Best Quality)',
    duration: 'Up to 5 days',
    detail: 'Store covered inside an airtight cake carrier or wrapped lightly so frosting never dries.',
  },
  {
    method: 'Freeze Unfrosted Layers',
    duration: 'Up to 3 months',
    detail: 'Wrap cooled sponge layers tightly in plastic wrap plus foil; thaw overnight in the fridge.',
  },
  {
    method: 'Freeze Frosted Cake / Slices',
    duration: 'Up to 2 months',
    detail: 'Chill uncovered 30 min to firm frosting, wrap airtight, and thaw slowly in the refrigerator.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const CARROT_CAKE_FAQS: FaqItem[] = [
  {
    question: 'How do I keep homemade carrot cake super moist?',
    answer:
      'Use neutral vegetable oil rather than butter in the sponge, pack in light brown sugar, finely grate fresh whole carrots right before mixing, measure flour carefully (250 g spooned and levelled), and remove the pans as soon as a toothpick emerges with a few moist crumbs.',
  },
  {
    question: 'Should I peel carrots before grating them?',
    answer:
      'Yes, peeling fresh carrots removes earthy skin bitterness and gives the cake a cleaner, brighter orange-golden crumb with softer shreds that blend seamlessly into the batter.',
  },
  {
    question: 'Can I make carrot cake without walnuts?',
    answer:
      'Yes! Leave out both the 90 g batter walnuts and the 40 g garnish walnuts without adjusting any other cake or frosting measurement. You can finish the frosted top with reserved golden carrot cake crumbs instead.',
  },
  {
    question: 'How do I stop cream cheese frosting from becoming runny?',
    answer:
      'Always use full-fat brick (block) cream cheese instead of spreadable tub cream cheese, make sure butter is soft but not oily or melted, sift your powdered sugar, avoid overbeating, and chill the bowl for 15–20 minutes if your kitchen is warm.',
  },
  {
    question: 'How should I store carrot cake with cream cheese frosting?',
    answer:
      'Because cream cheese frosting is perishable, keep frosted carrot cake covered and refrigerated for up to 5 days—never leave it at room temperature longer than 2 hours. Unfrosted layers freeze wonderfully up to 3 months wrapped tightly.',
  },
];

export interface RelatedFeaturedCard {
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
  badge: string;
}

export const CARROT_CAKE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    title: 'Homemade Red Velvet Cake – Soft, Moist & Creamy',
    to: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    image: '/src/assets/images/red_velvet_hero_v3_1798088644644.jpg',
    imageAlt: 'Classic three-layer Homemade Red Velvet Cake with smooth white cream cheese frosting',
    summary:
      'Classic deep-red velvet sponge layers paired with thick tangy cream cheese frosting and fine crimson crumbs.',
    prepMinutes: 25,
    cookMinutes: 30,
    badge: 'Red Velvet Cakes',
  },
  {
    title: 'Eggless Red Velvet Cake Recipe – Soft, Moist & Easy Homemade Cake',
    to: '/recipes/category/cakes-baking/red-velvet-cakes/eggless-red-velvet-cake',
    image: '/src/assets/images/eggless_rv_hero_1798131367142.jpg',
    imageAlt: 'Two-layer Eggless Red Velvet Cake with ivory cream cheese frosting and red crumbs',
    summary:
      'Completely eggless two-layer red velvet cake lifted with homemade buttermilk and finished in cream cheese frosting.',
    prepMinutes: 25,
    cookMinutes: 28,
    badge: 'Red Velvet Cakes',
  },
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    imageAlt: 'Rich moist Easy Homemade Eggless Chocolate Cake topped with silky chocolate frosting',
    summary:
      'Beginner-friendly moist eggless chocolate sponge baked with pantry staples and glossy chocolate frosting.',
    prepMinutes: 15,
    cookMinutes: 35,
    badge: 'Chocolate Cakes',
  },
];

export const CARROT_CAKE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'classic-baked-vanilla-cheesecake',
  'classic-black-forest-cake',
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

export function calculateCarrotCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    CARROT_CAKE_META.minServings,
    Math.min(
      CARROT_CAKE_META.maxServings,
      Math.round(servings) || CARROT_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / CARROT_CAKE_META.baseServings;

  const baseTotals = CARROT_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / CARROT_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / CARROT_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / CARROT_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / CARROT_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / CARROT_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / CARROT_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / CARROT_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / CARROT_CAKE_META.baseServings),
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

export function formatCarrotCakeScaledQuantity(value: number): string {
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

export function formatCarrotCakeCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const frac = cups - whole;
  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const entry of fractions) {
    const diff = Math.abs(frac - entry[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = entry;
    }
  }
  const adjustedWhole = best[0] === 1 ? whole + 1 : whole;
  const label =
    best[1] === ''
      ? String(adjustedWhole)
      : adjustedWhole > 0
        ? `${adjustedWhole} ${best[1]}`
        : best[1];
  return `${label} ${adjustedWhole === 1 && !best[1] ? 'cup' : 'cups'}`;
}
