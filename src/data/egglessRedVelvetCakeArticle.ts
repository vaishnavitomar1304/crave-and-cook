export const EGGLESS_RV_SLUG = 'eggless-red-velvet-cake';
export const EGGLESS_RV_PATH =
  '/recipes/category/cakes-baking/red-velvet-cakes/eggless-red-velvet-cake';

export const EGGLESS_RV_IMAGES = {
  hero: '/src/assets/images/eggless_rv_hero_1798131367142.jpg',
  ingredients: '/src/assets/images/eggless_rv_step01_ingredients_1798131367896.jpg',
  buttermilk: '/src/assets/images/eggless_rv_step02_buttermilk_1798131369909.jpg',
  siftDry: '/src/assets/images/eggless_rv_step03_sift_dry_1798132186428.jpg',
  mixDry: '/src/assets/images/eggless_rv_step04_mix_dry_1798132187371.jpg',
  wetMix: '/src/assets/images/eggless_rv_step05_wet_mix_1798132187667.jpg',
  redColour: '/src/assets/images/eggless_rv_step06_red_colour_1798132188245.jpg',
  combine: '/src/assets/images/eggless_rv_step07_combine_1798132188909.jpg',
  mixBatter: '/src/assets/images/eggless_rv_step08_mix_batter_1798132185778.jpg',
  batterCheck: '/src/assets/images/eggless_rv_step09_batter_1798131369773.jpg',
  prepPans: '/src/assets/images/eggless_rv_step10_prep_pans_1798132694621.jpg',
  divideBatter: '/src/assets/images/eggless_rv_step11_divide_batter_1798132695708.jpg',
  smoothBatter: '/src/assets/images/eggless_rv_step12_smooth_batter_1798132696413.jpg',
  bakeOven: '/src/assets/images/eggless_rv_step13_bake_oven_1798132697173.jpg',
  toothpickTest: '/src/assets/images/eggless_rv_step14_toothpick_test_1798132697854.jpg',
  removeOven: '/src/assets/images/eggless_rv_step15_remove_oven_1798132698404.jpg',
  coolingLayers: '/src/assets/images/eggless_rv_step16_cooling_layers_1798131370977.jpg',
  frostingPrep: '/src/assets/images/eggless_red_velvet_step_17_1798133058454.jpg',
  beatBase: '/src/assets/images/eggless_red_velvet_step_18_1798133060040.jpg',
  addSugar: '/src/assets/images/eggless_red_velvet_step_19_1798133060325.jpg',
  finishFrosting: '/src/assets/images/eggless_red_velvet_step_20_1798133061505.jpg',
  levelLayers: '/src/assets/images/eggless_red_velvet_step_21_1798133062258.jpg',
  firstFrosting: '/src/assets/images/eggless_red_velvet_step_22_1798133062602.jpg',
  assembleSecond: '/src/assets/images/eggless_red_velvet_step_23_1798134009070.jpg',
  finalFrosting: '/src/assets/images/eggless_red_velvet_step_24_1798134008895.jpg',
  decorateCrumbs: '/src/assets/images/eggless_red_velvet_step_25_1798134010025.jpg',
  sliceServe: '/src/assets/images/eggless_rv_step26_slice_serve_1798131371454.jpg',
} as const;

export const EGGLESS_RV_META = {
  title: 'Eggless Red Velvet Cake Recipe – Soft, Moist & Easy Homemade Cake',
  seoTitle: 'Eggless Red Velvet Cake Recipe – Soft, Moist & Easy Homemade Cake',
  metaDescription:
    'Bake an Eggless Red Velvet Cake from scratch with two soft, fluffy deep-red cocoa-vanilla layers, homemade buttermilk, silky cream cheese frosting, and red velvet crumbs. Includes 1–20 serving calculator, density-based converter, USDA-derived nutrition calculator, 26-step guide, storage tips, and FAQs.',
  shortSummary:
    'Two light, tender, genuinely eggless deep-red velvet cake layers made with homemade buttermilk, gentle cocoa warmth, and pure vanilla—frosted in smooth ivory cream cheese frosting and finished with fine red velvet crumbs.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Red Velvet Cakes',
  subcategorySlug: 'red-velvet-cakes',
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
  cookMinutes: 28,
  coolMinutes: 60,
  frostMinutes: 20,
  totalActiveMinutes: 73,
  totalMinutes: 133,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans',
  difficulty: 'Easy–Medium',
  cuisine: 'American',
  diet: 'Eggless, Vegetarian',
  keywords:
    'Eggless Red Velvet Cake Recipe, Easy Eggless Red Velvet Cake, Homemade Eggless Red Velvet Cake, Soft and Moist Red Velvet Cake, Eggless Red Velvet Cake from Scratch, Red Velvet Cake Without Eggs, Homemade Red Velvet Cake Recipe, Eggless Red Velvet Cake with Cream Cheese Frosting, Easy Homemade Red Velvet Cake',
  tags: ['Eggless', 'Red Velvet', 'Vegetarian', 'Two-Layer Cake'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_RV_QUICK_JUMP: QuickJumpItem[] = [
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

export type EgglessRvIngredientGroup =
  | 'Dry Ingredients'
  | 'Wet Ingredients'
  | 'Cream Cheese Frosting'
  | 'Decoration';

export interface EgglessRvIngredient {
  id: string;
  group: EgglessRvIngredientGroup;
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
 * Balanced, 100% eggless two-layer 8-inch round red velvet cake.
 * Homemade buttermilk (240 ml whole milk + 1 tbsp white vinegar) reacts with
 * baking soda for an ultra-tender, light, velvety red crumb without any eggs.
 */
export const EGGLESS_RV_INGREDIENTS: EgglessRvIngredient[] = [
  // Dry Ingredients
  {
    id: 'erv-flour',
    group: 'Dry Ingredients',
    name: 'All-purpose flour (maida, sifted)',
    amount: 250,
    unit: 'g',
    metricGrams: 250,
    altMeasure: '2 cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 364, proteinG: 10.3, carbsG: 76.3, fatG: 1.0, saturatedFatG: 0.2, sugarG: 0.3, fibreG: 2.7, sodiumMg: 2},
  },
  {
    id: 'erv-sugar',
    group: 'Dry Ingredients',
    name: 'Granulated white sugar (fine caster)',
    amount: 200,
    unit: 'g',
    metricGrams: 200,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 387, proteinG: 0, carbsG: 100, fatG: 0, saturatedFatG: 0, sugarG: 99.8, fibreG: 0, sodiumMg: 1},
  },
  {
    id: 'erv-cocoa',
    group: 'Dry Ingredients',
    name: 'Unsweetened natural cocoa powder',
    amount: 10,
    unit: 'g',
    metricGrams: 10,
    altMeasure: '1½ tbsp',
    notes: 'Use light natural cocoa so the velvet crumb stays vibrant crimson—not brown',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'erv-baking-powder',
    group: 'Dry Ingredients',
    name: 'Baking powder',
    amount: 1,
    unit: 'tsp',
    metricGrams: 4,
    altMeasure: '4 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 53, proteinG: 0, carbsG: 27.7, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0.2, sodiumMg: 10600},
  },
  {
    id: 'erv-baking-soda',
    group: 'Dry Ingredients',
    name: 'Baking soda (bicarbonate of soda)',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 g',
    notes: 'Reacts with acidic buttermilk & vinegar to lift the eggless cake gently',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 27360},
  },
  {
    id: 'erv-salt',
    group: 'Dry Ingredients',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1.5,
    altMeasure: '1.5 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },

  // Wet Ingredients
  {
    id: 'erv-milk',
    group: 'Wet Ingredients',
    name: 'Whole milk (room temperature, for homemade buttermilk)',
    amount: 240,
    unit: 'ml',
    metricGrams: 245,
    altMeasure: '1 cup',
    notes: 'Whisk with the white vinegar below & rest 8–10 minutes until lightly curdled',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 61, proteinG: 3.2, carbsG: 4.8, fatG: 3.3, saturatedFatG: 1.9, sugarG: 5.1, fibreG: 0, sodiumMg: 43},
  },
  {
    id: 'erv-vinegar',
    group: 'Wet Ingredients',
    name: 'White distilled vinegar (or fresh lemon juice)',
    amount: 1,
    unit: 'tbsp',
    metricGrams: 15,
    altMeasure: '15 ml',
    notes: 'Activates homemade buttermilk and boosts eggless lift & velvet tenderness',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 18, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'erv-oil',
    group: 'Wet Ingredients',
    name: 'Neutral vegetable or sunflower oil',
    amount: 120,
    unit: 'ml',
    metricGrams: 110,
    altMeasure: '½ cup',
    notes: 'Keeps eggless red velvet soft and springy even after chilling',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 884, proteinG: 0, carbsG: 0, fatG: 100, saturatedFatG: 10.3, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
  {
    id: 'erv-vanilla',
    group: 'Wet Ingredients',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'erv-red-colour',
    group: 'Wet Ingredients',
    name: 'Deep-red gel food colouring',
    amount: 1.5,
    unit: 'tsp',
    metricGrams: 7.5,
    altMeasure: '1–1½ tsp gel (or 1 tbsp liquid)',
    notes: 'Start gently and build to a warm natural cocoa-crimson colour',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },

  // Cream Cheese Frosting
  {
    id: 'erv-cc',
    group: 'Cream Cheese Frosting',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 340,
    unit: 'g',
    metricGrams: 340,
    altMeasure: '12 oz (1½ × 8 oz bricks)',
    notes: 'Block-style cream cheese keeps frosting thick and stable',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 342, proteinG: 5.9, carbsG: 4.1, fatG: 34.2, saturatedFatG: 19.3, sugarG: 3.2, fibreG: 0, sodiumMg: 321},
  },
  {
    id: 'erv-butter',
    group: 'Cream Cheese Frosting',
    name: 'Unsalted butter (softened)',
    amount: 115,
    unit: 'g',
    metricGrams: 115,
    altMeasure: '½ cup (1 stick)',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'erv-powdered-sugar',
    group: 'Cream Cheese Frosting',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 320,
    unit: 'g',
    metricGrams: 320,
    altMeasure: '2⅔ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'erv-frosting-vanilla',
    group: 'Cream Cheese Frosting',
    name: 'Pure vanilla extract',
    amount: 1.5,
    unit: 'tsp',
    metricGrams: 7.5,
    altMeasure: '7.5 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'erv-cream',
    group: 'Cream Cheese Frosting',
    name: 'Cold heavy whipping cream (optional to loosen)',
    amount: 30,
    unit: 'ml',
    metricGrams: 30,
    altMeasure: '2 tbsp',
    notes: 'Add 1 tbsp at a time only if frosting feels too firm for smooth spreading',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.8, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },
  {
    id: 'erv-frosting-salt',
    group: 'Cream Cheese Frosting',
    name: 'Fine sea salt',
    amount: 0.125,
    unit: 'tsp',
    metricGrams: 0.75,
    altMeasure: 'tiny pinch',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },

  // Decoration
  {
    id: 'erv-crumbs',
    group: 'Decoration',
    name: 'Fine red velvet cake crumbs (reserved from levelled tops)',
    amount: 20,
    unit: 'g',
    metricGrams: 20,
    altMeasure: 'about ¼ cup',
    notes: 'Already included in baked cake weight—not double-counted in nutrition',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const EGGLESS_RV_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'flour', label: 'All-purpose flour (maida)', gramsPerCup: 125, defaultGrams: 250, note: 'Sifted & spooned lightly'},
  {id: 'sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 200, note: 'Standard caster/granulated'},
  {id: 'cocoa', label: 'Unsweetened natural cocoa', gramsPerCup: 85, defaultGrams: 10, note: 'Sifted before measuring'},
  {id: 'milk', label: 'Whole milk / buttermilk', gramsPerCup: 245, defaultGrams: 245, note: 'Room temperature'},
  {id: 'oil', label: 'Neutral vegetable oil', gramsPerCup: 220, defaultGrams: 110, note: 'Measured in liquid cup'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 320, note: 'Sift before measuring'},
  {id: 'cream-cheese', label: 'Brick cream cheese', gramsPerCup: 232, defaultGrams: 340, note: '1 standard block = 226 g / 8 oz'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 115, note: '1 stick = 113.5 g / ½ cup'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'circle' | 'flame' | 'scale' | 'bowl' | 'utensils' | 'sparkles';
}

export const EGGLESS_RV_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Two 8-Inch Round Cake Pans',
    detail: 'Even flat layers lined with fitted parchment rounds ensure zero sticking for eggless sponges.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Accurately weighing flour (250 g), sugar (200 g), and cocoa (10 g) gives a feather-light crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Large Mixing Bowls, Sifter & Whisk',
    detail: 'Sifts dry ingredients airy and keeps wet buttermilk-oil mixing cleanly separated.',
    iconKey: 'bowl',
  },
  {
    name: 'Hand or Stand Mixer',
    detail: 'Whips softened cream cheese, butter, and sifted powdered sugar silky smooth and lump-free.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack & Toothpicks',
    detail: 'Cools both eggless layers completely flat while checking doneness accurately.',
    iconKey: 'flame',
  },
  {
    name: 'Serrated Knife, Offset Spatula & Piping Bag',
    detail: 'Levels cake domes cleanly (saving crumbs), smooths frosting, and pipes border swirls.',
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

export const EGGLESS_RV_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Measure',
    title: 'Prepare and Measure All Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the centre. Arrange all eggless cake and cream cheese frosting ingredients neatly on the counter: all-purpose flour (250 g), sugar (200 g), natural cocoa powder (10 g), baking powder (1 tsp), baking soda (1 tsp), salt (¼ tsp), whole milk (240 ml), white vinegar (1 tbsp), neutral oil (120 ml), vanilla extract, red gel food colouring, brick cream cheese (340 g), butter (115 g), powdered sugar (320 g), and heavy cream (30 ml).',
    durationHint: '6 min',
    image: EGGLESS_RV_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Eggless Red Velvet Cake ingredients arranged around two parchment-lined 8-inch silver cake pans with zero eggs, including flour, sugar, cocoa powder, milk, vinegar, oil, vanilla, red gel colouring, cream cheese, butter, powdered sugar, and cream',
    imageCaption: 'Every dry, wet, and frosting ingredient measured ahead—100% eggless and ready to bake.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Homemade Buttermilk',
    title: 'Prepare the Homemade Buttermilk',
    instruction:
      'Pour room-temperature whole milk (240 ml) into a clear measuring jug and stir in white distilled vinegar (1 tbsp / 15 ml; or fresh lemon juice). Let the mixture rest undisturbed for 8–10 minutes until softly thickened and lightly curdled—this acidity reacts with baking soda to replace eggs with fluffy lift.',
    durationHint: '10 min rest',
    image: EGGLESS_RV_IMAGES.buttermilk,
    imageAlt:
      'Baker pouring clear white vinegar from a metal tablespoon into fresh whole milk inside a glass measuring jug on a bright quartz counter to activate homemade buttermilk for eggless red velvet cake',
    imageCaption: 'Stir white vinegar into whole milk and rest 8–10 minutes to create light tangy buttermilk.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Sift Dry',
    title: 'Sift the Dry Ingredients',
    instruction:
      'Set a fine-mesh sieve over a large mixing bowl. Sift together all-purpose flour (250 g), unsweetened natural cocoa powder (10 g), baking powder (1 tsp), baking soda (1 tsp), and fine sea salt (¼ tsp) to remove every cocoa lump and aerate the flour for a tender eggless crumb.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.siftDry,
    imageAlt:
      'Baker in a flax-grey linen apron sifting all-purpose flour, natural cocoa powder, baking powder, baking soda, and salt through a fine-mesh stainless steel sieve into a clear glass mixing bowl',
    imageCaption: 'Sifting aerates the flour and clears out cocoa lumps before mixing.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Mix Dry',
    title: 'Mix the Dry Ingredients',
    instruction:
      'Add the granulated white sugar (200 g) into the sifted dry bowl and whisk gently for 20 seconds so the sugar, mild cocoa, baking powder, baking soda, and salt are evenly distributed throughout the flour.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.mixDry,
    imageAlt:
      'Baker in a flax-grey linen apron gently whisking together sifted flour, granulated sugar, mild natural cocoa, baking powder, baking soda, and salt in a clear glass bowl with a stainless balloon whisk',
    imageCaption: 'Whisk gently so sugar, mild cocoa, and leaveners distribute evenly.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Wet Mix',
    title: 'Prepare the Wet Ingredients',
    instruction:
      'In a separate medium bowl or large jug, pour in the rested homemade buttermilk, neutral vegetable oil (120 ml), and pure vanilla extract (2 tsp). Whisk smoothly until combined with no heavy oil streaks sitting on top.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.wetMix,
    imageAlt:
      'Baker pouring pure vanilla extract from a stainless teaspoon into lightly curdled homemade buttermilk and neutral oil inside a clear glass bowl with a whisk and measuring jug beside it',
    imageCaption: 'Combine rested homemade buttermilk, neutral oil, and vanilla extract smoothly.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Colouring',
    title: 'Add the Red Food Colouring',
    instruction:
      'Add deep-red gel food colouring (1–1½ tsp; start with 1 tsp and adjust gently) into the wet buttermilk mixture. Whisk thoroughly until the liquid develops an even, rich deep cocoa-crimson colour with zero unmixed pigment dots.',
    durationHint: '1 min',
    tip: 'Gel food colouring achieves rich red velvet colour without watering down your eggless batter.',
    image: EGGLESS_RV_IMAGES.redColour,
    imageAlt:
      'Baker whisking concentrated deep-red gel food colouring into creamy buttermilk, oil, and vanilla inside a clear glass bowl showing vivid crimson swirls blending evenly',
    imageCaption: 'Whisk deep-red gel colouring evenly into the wet buttermilk mixture.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Combine',
    title: 'Combine Wet and Dry Ingredients',
    instruction:
      'Create a shallow well in the centre of the dry ingredient bowl and pour the deep-red wet buttermilk mixture in slowly while holding the bowl steady.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.combine,
    imageAlt:
      'Baker pouring vivid deep cocoa-crimson red velvet wet buttermilk mixture from a clear glass jug into the center well of sifted dry ingredients in a large glass bowl',
    imageCaption: 'Pour the deep-red wet mixture steadily into the well of the dry bowl.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Mix Batter',
    title: 'Mix the Red Velvet Batter',
    instruction:
      'Using a hand whisk or silicone spatula, gently fold and mix the batter in calm circular motions just until all white flour streaks disappear and no dry lumps remain at the bottom. Stop mixing immediately once smooth—overmixing eggless batter makes the cake dense instead of pillowy.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.mixBatter,
    imageAlt:
      'Baker gently folding velvety deep-red eggless red velvet cake batter with a white-and-wood silicone spatula in a large clear glass mixing bowl until smooth with faint flour streaks fading',
    imageCaption: 'Fold gently just until flour streaks disappear—avoid overmixing.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Consistency Check',
    title: 'Check the Batter Consistency',
    instruction:
      'Lift your silicone spatula above the mixing bowl: the finished eggless red velvet batter should look silky, lump-free, lightly aerated, and pourable—falling smoothly back into the bowl in a soft glossy crimson ribbon. If it feels too thick due to drier flour, fold in 1 tablespoon of milk.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.batterCheck,
    imageAlt:
      'Baker in natural flax-grey linen apron lifting a white-and-wood silicone spatula showing smooth, pourable deep crimson eggless red velvet cake batter falling in a glossy ribbon over a clear glass bowl',
    imageCaption: 'Silky, lump-free, pourable deep-red velvet batter confirms balanced eggless hydration.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Prepare Pans',
    title: 'Prepare the Cake Pans',
    instruction:
      'Lightly grease two 8-inch (20 cm) round cake pans with neutral oil or softened butter and fit a trimmed parchment paper circle neatly onto the bottom of each pan. Dust sides very lightly with flour or cocoa if desired for effortless release.',
    durationHint: '3 min',
    image: EGGLESS_RV_IMAGES.prepPans,
    imageAlt:
      'Baker in a flax-grey linen apron fitting a trimmed parchment paper circle into a greased 8-inch silver round cake pan beside a second prepared round pan, softened butter dish, pastry brush, and scissors',
    imageCaption: 'Grease both 8-inch pans and line bases neatly with parchment paper circles.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Divide Batter',
    title: 'Divide the Batter Between the Pans',
    instruction:
      'Divide the finished eggless red velvet batter evenly between both parchment-lined 8-inch round pans (about 415–425 g per pan if weighing on a kitchen scale) so both layers bake at the exact same rate and height.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.divideBatter,
    imageAlt:
      'Baker in a flax-grey linen apron pouring silky deep-red eggless red velvet cake batter from a large glass bowl evenly into two side-by-side parchment-lined 8-inch silver round cake pans',
    imageCaption: 'Split the batter evenly between both pans so the layers bake level and tall.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Smooth Batter',
    title: 'Smooth the Batter',
    instruction:
      'Gently tilt and level the surface of both pans with an offset spatula or the back of a spoon, then tap each filled pan twice firmly against the countertop to release large trapped air pockets.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.smoothBatter,
    imageAlt:
      'Baker levelling velvety deep-red eggless red velvet cake batter evenly inside two side-by-side 8-inch brushed silver round cake pans using a slim stainless offset spatula',
    imageCaption: 'Smooth both pans flat and tap gently twice to release large air bubbles.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Bake Layers',
    title: 'Bake the Cake Layers',
    instruction:
      'Place both pans side by side on the middle rack of the preheated 175°C (350°F) oven with a small gap between them for even heat circulation. Bake for 25–30 minutes without opening the oven door during the first 20 minutes so the eggless sponges rise steadily and stay fluffy.',
    durationHint: '25–30 min',
    image: EGGLESS_RV_IMAGES.bakeOven,
    imageAlt:
      'Baker wearing oatmeal-grey oven mitts sliding two parchment-lined 8-inch round cake pans filled with deep-red eggless red velvet batter side by side onto the middle rack of a preheated oven',
    imageCaption: 'Bake both layers together on the middle rack at 175°C (350°F) for even rise.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Doneness Test',
    title: 'Check Cake Doneness',
    instruction:
      'Around minute 25, insert a clean wooden toothpick into the centre of each red velvet cake layer. It should emerge clean or carrying just a few soft moist red crumbs—never wet raw batter. If needed, bake 2–4 minutes more.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.toothpickTest,
    imageAlt:
      'Baker inserting a clean wooden toothpick straight into the plush deep-red center of a freshly baked 8-inch eggless red velvet cake layer resting on a silver cooling rack',
    imageCaption: 'A toothpick inserted in the center should emerge clean or with a few moist crumbs.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Out of Oven',
    title: 'Remove the Cake from the Oven',
    instruction:
      'Put on oven mitts and lift both freshly baked red velvet cake layers carefully from the oven onto a heatproof wire rack. The edges should feel springy and just begin pulling slightly away from the pan rims.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.removeOven,
    imageAlt:
      'Baker wearing quilted oatmeal-grey oven mitts carefully lifting freshly baked deep-red eggless red velvet cake layers in 8-inch silver pans from the oven toward a heatproof wire cooling rack',
    imageCaption: 'Lift both baked layers onto a wire rack immediately with oven mitts.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Cool Layers',
    title: 'Cool the Cake Layers',
    instruction:
      'Let both eggless sponges rest inside their pans for 10 minutes until sturdy enough to handle. Run a thin palette knife gently around the edges, invert onto the wire rack, peel off the parchment circles, and cool completely to room temperature (about 50–60 minutes) before frosting.',
    durationHint: '1 hr cool',
    tip: 'Never frost warm cake layers—cream cheese frosting melts instantly on even slightly warm sponge.',
    image: EGGLESS_RV_IMAGES.coolingLayers,
    imageAlt:
      'Two freshly baked plush 8-inch round deep-red eggless red velvet cake layers cooling side by side on a silver wire rack with peeled parchment circles beside two empty round pans and a toothpick',
    imageCaption: 'Cool both eggless deep-red layers completely flat before trimming or frosting.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Frosting Prep',
    title: 'Prepare the Cream Cheese Frosting Ingredients',
    instruction:
      'Measure softened full-fat brick cream cheese (340 g), softened unsalted butter (115 g), sifted powdered sugar (320 g), pure vanilla extract (1½ tsp), a tiny pinch of fine sea salt (⅛ tsp), and cold heavy whipping cream (30 ml, optional for silkier spreading).',
    durationHint: '4 min',
    image: EGGLESS_RV_IMAGES.frostingPrep,
    imageAlt:
      'Separate bowls of softened cubed cream cheese, sliced unsalted butter, sifted powdered sugar, pure vanilla extract, fine sea salt, and a small pitcher of cold heavy cream arranged beside a hand mixer on a light quartz counter',
    imageCaption: 'Bring cream cheese and butter to soft room temperature before mixing for a lump-free frosting.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Beat Base',
    title: 'Beat the Cream Cheese and Butter',
    instruction:
      'In a clean large bowl, beat the softened brick cream cheese (340 g) and unsalted butter (115 g) together on medium speed for 2 minutes until completely lump-free, pale ivory, and satiny smooth.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.beatBase,
    imageAlt:
      'Baker in a flax-grey linen apron beating softened cream cheese and unsalted butter together in a clear glass bowl using an electric hand mixer until creamy and smooth',
    imageCaption: 'Beat softened cream cheese and butter first until satiny and completely lump-free.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Add Sugar',
    title: 'Add the Powdered Sugar',
    instruction:
      'Turn mixer speed to low and gradually add the sifted powdered sugar (320 g) half a cup at a time, scraping down the bowl between additions so sugar incorporates smoothly without clouding the kitchen.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.addSugar,
    imageAlt:
      'Baker pouring sifted white powdered sugar from a brushed stainless half-cup measure into a clear glass bowl of creamy beaten cream cheese and butter beside an electric hand mixer',
    imageCaption: 'Add sifted powdered sugar half a cup at a time on low speed for smooth incorporation.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Finish Frosting',
    title: 'Finish the Frosting',
    instruction:
      'Mix in pure vanilla extract (1½ tsp) and the pinch of salt (⅛ tsp), then whip on medium speed for 1–2 minutes until fluffy, creamy, tangy, and spreadable. Add 1–2 tablespoons of cold heavy cream only if the frosting feels overly stiff.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.finishFrosting,
    imageAlt:
      'Close-up of thick, silky-smooth, fluffy ivory cream cheese frosting holding soft peaks on a stainless electric mixer beater and silicone spatula above a clear glass bowl',
    imageCaption: 'Whip just until fluffy and spreadable with soft velvety peaks.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Level Layers',
    title: 'Level the Cake Layers',
    instruction:
      'Using a long serrated bread knife held horizontally, gently trim any slight domed crown off both completely cooled 8-inch cake layers so they stack cleanly and flat. Finely crumble the saved crimson trimmings into a small bowl to decorate the cake.',
    durationHint: '3 min',
    image: EGGLESS_RV_IMAGES.levelLayers,
    imageAlt:
      'Baker carefully using a long serrated bread knife horizontally to level one of two cooled 8-inch deep-red eggless red velvet cake layers on a wooden board while fine red cake crumbs sit reserved in a small white bowl',
    imageCaption: 'Trim slight domes flat and crumble the saved trimmings for decoration.',
  },
  {
    stepNumber: 22,
    stageLabel: 'First Frosting',
    title: 'Apply the First Frosting Layer',
    instruction:
      'Set a dab of frosting on a white pedestal cake stand so the cake stays steady. Place the first levelled eggless red velvet layer on top and spread an even, generous layer of ivory cream cheese frosting across the surface with an offset spatula.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.firstFrosting,
    imageAlt:
      'Baker spreading an even generous layer of smooth ivory cream cheese frosting over the first levelled 8-inch deep-red eggless red velvet cake layer on a white ceramic pedestal stand using a stainless offset spatula',
    imageCaption: 'Spread an even, generous layer of ivory cream cheese frosting over the first sponge.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Assemble',
    title: 'Assemble the Second Cake Layer',
    instruction:
      'Carefully centre the second levelled red velvet cake layer upside-down on top of the frosted first layer (so its flat baked bottom creates a crisp upper edge). Press gently with flat palms to settle evenly.',
    durationHint: '1 min',
    image: EGGLESS_RV_IMAGES.assembleSecond,
    imageAlt:
      'Baker using both hands to carefully align and place the second cooled 8-inch deep-red eggless red velvet cake layer directly onto the first frosted layer on a matte-white ceramic pedestal stand with smooth white cream cheese filling clearly visible between them',
    imageCaption: 'Centre the second levelled sponge upside-down for a crisp, flat upper cake edge.',
  },
  {
    stepNumber: 24,
    stageLabel: 'Final Frosting',
    title: 'Apply the Final Frosting',
    instruction:
      'Spread a thin crumb coat over the top and sides of the two-layer cake and chill 15–20 minutes. Finish with the remaining smooth cream cheese frosting using soft horizontal spatula sweeps, reserving a spoonful to pipe optional delicate border swirls.',
    durationHint: '5 min',
    image: EGGLESS_RV_IMAGES.finalFrosting,
    imageAlt:
      'Baker actively spreading smooth ivory cream cheese frosting over the sides and top of the assembled two-layer eggless red velvet cake on a white ceramic pedestal stand using a stainless offset spatula',
    imageCaption: 'Apply a smooth final coat of cream cheese frosting over the top and sides with gentle spatula sweeps.',
  },
  {
    stepNumber: 25,
    stageLabel: 'Decorate',
    title: 'Decorate with Red Velvet Crumbs',
    instruction:
      'Sprinkle the reserved fine deep-red velvet cake crumbs gracefully across the top rim and center while keeping smooth white cream cheese frosting clearly visible so the classic white-and-crimson contrast stands out cleanly.',
    durationHint: '2 min',
    image: EGGLESS_RV_IMAGES.decorateCrumbs,
    imageAlt:
      'Baker gently sprinkling fine deep-red velvet cake crumbs from fingertips onto the top rim and lower sides of a fully cream-cheese-frosted two-layer eggless red velvet cake with delicate piped border swirls on a white pedestal stand',
    imageCaption: 'Scatter fine deep-red crumbs lightly so the smooth ivory frosting contrast shines.',
  },
  {
    stepNumber: 26,
    stageLabel: 'Slice & Serve',
    title: 'Final Cake Presentation and Slicing',
    instruction:
      'Chill the decorated cake 20–30 minutes so the swirls and sides set neatly, then let slices rest 10–15 minutes at cool room temperature for the softest velvet crumb. Slice cleanly with a sharp warm chef knife wiped dry between every cut and serve both plush red sponge layers gleaming with creamy frosting.',
    durationHint: 'Serve ready',
    image: EGGLESS_RV_IMAGES.sliceServe,
    imageAlt:
      'Antique silver pastry server lifting a fresh wedge slice from a finished two-layer Eggless Red Velvet Cake on a white ceramic pedestal stand showing two soft deep-red sponge layers, smooth white cream cheese frosting, border swirls, and fine red velvet crumbs',
    imageCaption: 'Two airy, moist eggless deep-red layers separated and frosted in silky cream cheese frosting.',
  },
];

export const EGGLESS_RV_FROSTING_GUIDE = {
  title: 'Cream Cheese Frosting & Decoration Guide',
  summary:
    'Complete frosting ratios, cooling checklist, layering steps, and finishing ideas tailored specifically for this two-layer 8-inch Eggless Red Velvet Cake.',
  columns: [
    {
      heading: 'Frosting Prep & Consistency Benchmarks',
      points: [
        'Ingredients: 340 g softened brick cream cheese, 115 g softened unsalted butter, 320 g sifted powdered sugar, 1½ tsp vanilla, pinch salt, plus up to 30 ml cold heavy cream.',
        'Beat cream cheese and butter 2 min until satin-smooth before adding sifted powdered sugar slowly on low speed.',
        'Goal consistency: holds soft pipeable swirls without drooping or feeling gritty. Chill 15 min if kitchen is warm.',
        'Cool both eggless cake layers completely (50–60 min) so the frosting never slips or melts on contact.',
      ],
    },
    {
      heading: 'Layering, Frosting & Crumb Decoration',
      points: [
        'Spread an even ~1 cm filling layer between the two levelled 8-inch sponges and stack the top layer bottom-side up.',
        'Apply a thin crumb coat over top and sides, chill 15–20 min, then finish smoothly with an offset spatula.',
        'Scatter reserved fine red velvet crumbs delicately around the top ring so smooth white frosting stays prominent.',
        'Optional: pipe neat small shell or open-star cream cheese swirls along the base or upper rim with a piping bag.',
      ],
    },
  ],
};

export const EGGLESS_RV_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Rest Homemade Buttermilk Fully',
    detail:
      'Giving milk + vinegar 8–10 minutes builds gentle acidity that wakes up baking soda for light, fluffy eggless lift.',
  },
  {
    title: 'Stop Mixing Once Smooth',
    detail:
      'Without eggs to cushion gluten, overmixing turns crumb gummy—fold gently just until flour streaks disappear.',
  },
  {
    title: 'Bake Right Away',
    detail:
      'Because baking soda starts reacting with buttermilk immediately, transfer filled pans straight into the preheated 175°C oven.',
  },
  {
    title: 'Use Light Natural Cocoa Only',
    detail:
      'Just 10 g natural cocoa creates classic red velvet depth while allowing the gel colouring to glow natural crimson.',
  },
];

export const EGGLESS_RV_STORAGE_NOTE =
  'Refrigerate Cream Cheese Frosting: Never leave frosted red velvet cake at room temperature longer than 2 hours. Keep covered and chilled, letting slices warm slightly 10–15 minutes before serving for maximum softness.';

export const EGGLESS_RV_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Refrigerator',
    duration: 'Up to 4 days',
    detail:
      'Store inside an airtight cake dome or lightly press parchment onto cut sides so the eggless crumb stays plush.',
  },
  {
    method: 'Before Serving',
    duration: '10–15 min rest',
    detail:
      'Let chilled slices rest briefly on plates so the cream cheese frosting turns silky and the sponge feels airy.',
  },
  {
    method: 'Unfrosted Layers',
    duration: 'Freeze up to 2 months',
    detail:
      'Double-wrap completely cooled cake layers in plastic wrap plus foil; thaw overnight in the fridge before frosting.',
  },
  {
    method: 'Frosted Slices',
    duration: 'Freeze up to 1 month',
    detail:
      'Chill cut slices firm on a tray, wrap snugly in airtight boxes, and thaw gently inside the refrigerator.',
  },
];

export const EGGLESS_RV_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'Why does eggless red velvet cake use vinegar and baking soda?',
    answer:
      'Without eggs to provide structure and lift, the gentle acid-base reaction between white vinegar, acidic buttermilk, and baking soda creates tiny carbon dioxide bubbles that bake into a light, soft, tender velvet crumb.',
  },
  {
    question: 'Can I make this eggless red velvet cake dairy-free or vegan?',
    answer:
      'Yes—swap whole milk for unsweetened soy or almond milk (it still curdles with vinegar into buttermilk), and replace the frosting with vegan brick cream cheese and plant-based butter.',
  },
  {
    question: 'Why did my eggless cake sink in the middle?',
    answer:
      'Most often from opening the oven door too early, underbaking the centre, overmixing the batter, or letting the filled pans sit too long on the counter before entering the oven.',
  },
  {
    question: 'Can I bake this batter in one 8-inch pan instead of two?',
    answer:
      'Yes, use a deep 8-inch (or 9-inch) round pan and bake longer—around 38–44 minutes—checking the centre with a wooden toothpick until it comes out clean with a few moist crumbs.',
  },
  {
    question: 'How long does Eggless Red Velvet Cake stay soft in the fridge?',
    answer:
      'Thanks to neutral vegetable oil and homemade buttermilk, it remains plush and moist for up to 4 days when covered airtight in the refrigerator. Always let chilled slices rest 10–15 minutes before eating.',
  },
];

export const EGGLESS_RV_RELATED_FEATURED: Array<{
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
    title: 'Homemade Red Velvet Cake – Soft, Moist & Creamy',
    to: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    image: '/src/assets/images/red_velvet_hero_v3_1798088644644.jpg',
    imageAlt: 'Classic three-layer Homemade Red Velvet Cake with white cream cheese frosting and red crumbs',
    summary:
      'Classic three-layer red velvet sponge cake finished in tangy cream cheese frosting and crimson crumbs.',
    prepMinutes: 35,
    cookMinutes: 26,
    badge: 'Red Velvet Cakes',
  },
  {
    title: 'Easy Red Velvet Cheesecake – Rich, Creamy & Velvety',
    to: '/recipes/category/cakes-baking/red-velvet-cakes/easy-red-velvet-cheesecake',
    image: '/src/assets/images/rv_cheesecake_hero_1798128719096.jpg',
    imageAlt: 'Baked Easy Red Velvet Cheesecake with Oreo crust and white cream cheese topping',
    summary:
      'Baked deep-red velvet cheesecake over a crisp dark Oreo biscuit crust with silky cream cheese topping.',
    prepMinutes: 30,
    cookMinutes: 65,
    badge: 'Red Velvet Cakes',
  },
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    imageAlt: 'Rich moist Easy Homemade Eggless Chocolate Cake topped with silky chocolate frosting',
    summary:
      'Beginner-friendly eggless chocolate sponge baked with pantry staples and glossy chocolate frosting.',
    prepMinutes: 15,
    cookMinutes: 35,
    badge: 'Chocolate Cakes',
  },
];

export const EGGLESS_RV_RELATED_SLUGS: string[] = [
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

export function calculateEgglessRvNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_RV_META.minServings,
    Math.min(
      EGGLESS_RV_META.maxServings,
      Math.round(servings) || EGGLESS_RV_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_RV_META.baseServings;

  const baseTotals = EGGLESS_RV_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / EGGLESS_RV_META.baseServings),
    proteinG: Number((baseTotals.proteinG / EGGLESS_RV_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / EGGLESS_RV_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / EGGLESS_RV_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / EGGLESS_RV_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / EGGLESS_RV_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / EGGLESS_RV_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / EGGLESS_RV_META.baseServings),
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

export function formatEgglessRvScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatEgglessRvCupFraction(cups: number): string {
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
