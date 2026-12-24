export const RED_VELVET_SLUG = 'homemade-red-velvet-cake';
export const RED_VELVET_PATH =
  '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake';

export const RED_VELVET_IMAGES = {
  hero: '/src/assets/images/red_velvet_hero_v3_1798088644644.jpg',
  ingredients: '/src/assets/images/red_velvet_step_ingredients_1798087585215.jpg',
  dryMix: '/src/assets/images/red_velvet_step02_dry_mix_1798088229971.jpg',
  wetBase: '/src/assets/images/red_velvet_step03_wet_base_1798088228699.jpg',
  redButtermilk: '/src/assets/images/red_velvet_step04_red_buttermilk_1798088231121.jpg',
  batter: '/src/assets/images/red_velvet_step_batter_1798087585524.jpg',
  fillPans: '/src/assets/images/red_velvet_step06_fill_pans_1798088232018.jpg',
  toothpickTest: '/src/assets/images/red_velvet_step07_toothpick_1798088644116.jpg',
  bakedLayers: '/src/assets/images/red_velvet_step_baked_layers_1798087588597.jpg',
  frostingBase: '/src/assets/images/red_velvet_step09_frosting_base_1798088645278.jpg',
  frosting: '/src/assets/images/red_velvet_step_frosting_1798087588284.jpg',
  decorateCrumbs: '/src/assets/images/red_velvet_step11_decorate_crumbs_1798088231440.jpg',
  sliceServe: '/src/assets/images/red_velvet_step_slice_serve_1798087586480.jpg',
} as const;

export const RED_VELVET_META = {
  title: 'Homemade Red Velvet Cake – Soft, Moist & Creamy',
  seoTitle: 'Homemade Red Velvet Cake – Soft, Moist & Creamy',
  metaDescription:
    'Bake a classic three-layer Homemade Red Velvet Cake from scratch with tender deep-red cocoa crumb and silky cream cheese frosting. Includes 1–20 serving calculator, grams-to-cups converter, USDA-derived nutrition calculator, frosting guide, storage tips, and FAQs.',
  shortSummary:
    'Three plush, tender deep-red velvet cake layers with mild cocoa warmth and subtle vanilla, frosted in smooth ivory-white tangy cream cheese frosting and crowned with delicate piped rosettes and soft crimson cake crumbs.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Red Velvet Cakes',
  subcategorySlug: 'red-velvet-cakes',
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
  cookMinutes: 26,
  totalMinutes: 61,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Three 8-inch (20 cm) round cake pans',
  difficulty: 'Medium',
  keywords:
    'Homemade Red Velvet Cake, Easy Homemade Red Velvet Cake, Moist Red Velvet Cake Recipe, Soft Red Velvet Cake, Red Velvet Cake with Cream Cheese Frosting, Homemade Red Velvet Cake from Scratch, Classic Red Velvet Cake Recipe, Red Velvet Cake with Creamy Frosting',
  tags: ['Red Velvet', 'Cream Cheese Frosting', 'Vegetarian', 'Three-Layer Cake'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const RED_VELVET_QUICK_JUMP: QuickJumpItem[] = [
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

export type RedVelvetIngredientGroup = 'Red Velvet Cake Layers' | 'Cream Cheese Frosting';

export interface RedVelvetIngredient {
  id: string;
  group: RedVelvetIngredientGroup;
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
 * Classic three-layer 8-inch round Homemade Red Velvet Cake with butter + oil balance,
 * natural cocoa, buttermilk, vinegar + baking soda lift, and brick cream cheese frosting.
 */
export const RED_VELVET_INGREDIENTS: RedVelvetIngredient[] = [
  // Cake Layers
  {
    id: 'rv-flour',
    group: 'Red Velvet Cake Layers',
    name: 'All-purpose flour (spooned & levelled)',
    amount: 360,
    unit: 'g',
    metricGrams: 360,
    altMeasure: '3 cups',
    notes: 'For extra softness, swap 30 g flour with 30 g cornstarch',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 364, proteinG: 10.3, carbsG: 76.3, fatG: 1.0, saturatedFatG: 0.2, sugarG: 0.3, fibreG: 2.7, sodiumMg: 2},
  },
  {
    id: 'rv-cocoa',
    group: 'Red Velvet Cake Layers',
    name: 'Unsweetened natural cocoa powder',
    amount: 20,
    unit: 'g',
    metricGrams: 20,
    altMeasure: '3 tbsp',
    notes: 'Classic red velvet uses light natural cocoa—not heavy Dutch dark',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'rv-baking-soda',
    group: 'Red Velvet Cake Layers',
    name: 'Baking soda (bicarbonate of soda)',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 27360},
  },
  {
    id: 'rv-salt',
    group: 'Red Velvet Cake Layers',
    name: 'Fine sea salt',
    amount: 1,
    unit: 'tsp',
    metricGrams: 6,
    altMeasure: '6 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },
  {
    id: 'rv-butter',
    group: 'Red Velvet Cake Layers',
    name: 'Unsalted butter (softened)',
    amount: 113,
    unit: 'g',
    metricGrams: 113,
    altMeasure: '½ cup (1 stick)',
    notes: 'Brings delicate classic bakery aroma',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'rv-oil',
    group: 'Red Velvet Cake Layers',
    name: 'Neutral vegetable or canola oil',
    amount: 180,
    unit: 'ml',
    metricGrams: 165,
    altMeasure: '¾ cup',
    notes: 'Locks in velvety softness even straight from the fridge',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 884, proteinG: 0, carbsG: 0, fatG: 100, saturatedFatG: 10.3, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
  {
    id: 'rv-sugar',
    group: 'Red Velvet Cake Layers',
    name: 'Granulated white sugar',
    amount: 350,
    unit: 'g',
    metricGrams: 350,
    altMeasure: '1¾ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 387, proteinG: 0, carbsG: 100, fatG: 0, saturatedFatG: 0, sugarG: 99.8, fibreG: 0, sodiumMg: 1},
  },
  {
    id: 'rv-eggs',
    group: 'Red Velvet Cake Layers',
    name: 'Large eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    metricGrams: 150,
    altMeasure: '150 g edible weight',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5, saturatedFatG: 3.1, sugarG: 0.4, fibreG: 0, sodiumMg: 142},
  },
  {
    id: 'rv-buttermilk',
    group: 'Red Velvet Cake Layers',
    name: 'Buttermilk (room temperature)',
    amount: 240,
    unit: 'ml',
    metricGrams: 245,
    altMeasure: '1 cup',
    notes: 'Sub: 1 cup whole milk + 1 tbsp lemon juice or vinegar, rested 5 min',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 40, proteinG: 3.3, carbsG: 4.8, fatG: 0.9, saturatedFatG: 0.5, sugarG: 4.8, fibreG: 0, sodiumMg: 105},
  },
  {
    id: 'rv-vinegar',
    group: 'Red Velvet Cake Layers',
    name: 'White distilled vinegar',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 ml',
    notes: 'Reacts with baking soda for a fine, springy velvet crumb',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 18, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'rv-vanilla',
    group: 'Red Velvet Cake Layers',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'rv-red-colour',
    group: 'Red Velvet Cake Layers',
    name: 'Deep-red gel food colouring',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '1½–2 tsp gel (or 1½ tbsp liquid)',
    notes: 'Start with 1½ tsp; gel gives rich cocoa-crimson hue without watering batter',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },

  // Cream Cheese Frosting
  {
    id: 'cc-cream-cheese',
    group: 'Cream Cheese Frosting',
    name: 'Full-fat brick cream cheese (cool, slightly softened)',
    amount: 450,
    unit: 'g',
    metricGrams: 450,
    altMeasure: '16 oz (2 × 8 oz bricks)',
    notes: 'Use block-style cream cheese—spreadable tub versions turn runny',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 342, proteinG: 5.9, carbsG: 4.1, fatG: 34.2, saturatedFatG: 19.3, sugarG: 3.2, fibreG: 0, sodiumMg: 321},
  },
  {
    id: 'cc-butter',
    group: 'Cream Cheese Frosting',
    name: 'Unsalted butter (softened)',
    amount: 170,
    unit: 'g',
    metricGrams: 170,
    altMeasure: '¾ cup (1½ sticks)',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'cc-powdered-sugar',
    group: 'Cream Cheese Frosting',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 480,
    unit: 'g',
    metricGrams: 480,
    altMeasure: '4 cups',
    notes: 'Sift to guarantee silky lump-free tangy frosting',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'cc-vanilla',
    group: 'Cream Cheese Frosting',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'cc-salt',
    group: 'Cream Cheese Frosting',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1.5,
    altMeasure: 'pinch',
    notes: 'Cuts sweetness and accentuates the tangy cream cheese finish',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const RED_VELVET_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 360, note: 'Spooned lightly and levelled'},
  {id: 'cocoa', label: 'Unsweetened natural cocoa', gramsPerCup: 85, defaultGrams: 20, note: 'Sifted before measuring'},
  {id: 'sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 350, note: 'Standard granulated/caster'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 480, note: 'Fluff and sift before scooping'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 113, note: '1 stick = 113.5 g = ½ cup'},
  {id: 'oil', label: 'Neutral vegetable oil', gramsPerCup: 220, defaultGrams: 165, note: 'Measured in liquid cup'},
  {id: 'buttermilk', label: 'Buttermilk', gramsPerCup: 245, defaultGrams: 245, note: 'Room temperature'},
  {id: 'cream-cheese', label: 'Brick cream cheese', gramsPerCup: 232, defaultGrams: 450, note: '1 standard block = 226 g / 8 oz'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'circle' | 'flame' | 'scale' | 'bowl' | 'utensils' | 'sparkles';
}

export const RED_VELVET_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Three 8-Inch Round Cake Pans',
    detail: 'Creates tall, even crimson layers with parchment circles on the bottom for zero sticking.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Weighing flour (360 g) and cream cheese (450 g) delivers velvety crumb and stable frosting.',
    iconKey: 'scale',
  },
  {
    name: 'Large Mixing Bowls & Whisk',
    detail: 'One bowl for whisking dry ingredients, one for wet/batter, plus one clean bowl for frosting.',
    iconKey: 'bowl',
  },
  {
    name: 'Hand or Stand Mixer',
    detail: 'Creams butter with sugar smoothly and whips tangy cream cheese frosting cloud-fluffy.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack & Toothpicks',
    detail: 'Cools all three deep-red layers flat while verifying the centre bakes clean with moist crumbs.',
    iconKey: 'flame',
  },
  {
    name: 'Offset Spatula & Piping Bag',
    detail: 'Spreads soft horizontal pleats along the sides and pipes neat rosettes framing crimson crumbs.',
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

export const RED_VELVET_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Measure',
    title: 'Measure Ingredients & Line Three 8-Inch Round Cake Pans',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack positioned in the centre. Bring eggs, butter, and buttermilk to room temperature while keeping brick cream cheese slightly cool. Lightly grease three 8-inch (20 cm) round cake pans and line every bottom with a fitted parchment paper circle. Arrange all red velvet sponge and frosting ingredients neatly before mixing.',
    durationHint: '8 min',
    image: RED_VELVET_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Homemade Red Velvet Cake ingredients on bright honed quartz counter including flour, light cocoa powder, sugar, eggs, butter, oil, buttermilk, white vinegar, vanilla, red food colouring dropper, brick cream cheese, powdered sugar, and three parchment-lined 8-inch round cake pans',
    imageCaption: 'All red velvet layer and cream cheese frosting ingredients measured beside three lined 8-inch round pans.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Dry Mix',
    title: 'Whisk Flour, Natural Cocoa, Baking Soda & Salt',
    instruction:
      'In a large mixing bowl, sift together the all-purpose flour (360 g) and unsweetened natural cocoa powder (20 g). Add baking soda (1 tsp) and fine sea salt (1 tsp), then whisk for 20 seconds so the mild cocoa and leavener distribute evenly without any dry pockets.',
    durationHint: '3 min',
    image: RED_VELVET_IMAGES.dryMix,
    imageAlt:
      'Whisking all-purpose flour, light natural cocoa powder, baking soda, and fine sea salt together in a clear glass mixing bowl beside brass measuring spoons on a light honed quartz countertop',
    imageCaption: 'Whisk flour, natural cocoa, baking soda, and salt until evenly blended with no dry pockets.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Cream Wet Base',
    title: 'Cream Butter, Oil & Sugar; Beat in Eggs & Vanilla',
    instruction:
      'In a separate large bowl, beat softened butter (113 g), neutral oil (180 ml), and granulated white sugar (350 g) for 2 minutes until pale, smooth, and glossy. Add room-temperature large eggs (3) one at a time, mixing well after each addition, then beat in pure vanilla extract (2 tsp) and scrape down the bowl sides.',
    durationHint: '4 min',
    image: RED_VELVET_IMAGES.wetBase,
    imageAlt:
      'White electric hand mixer creaming softened butter, neutral oil, granulated sugar, and eggs in a clear glass bowl beside cracked eggshells and an amber vanilla extract bottle on a bright quartz counter',
    imageCaption: 'Cream butter, oil, and sugar until glossy, then beat in room-temperature eggs and vanilla.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Red Buttermilk',
    title: 'Stir Buttermilk, Vinegar & Deep-Red Gel Colouring',
    instruction:
      'In a small jug, whisk together room-temperature buttermilk (240 ml), white distilled vinegar (1 tsp), and deep-red gel food colouring (1½–2 tsp, starting gently and adding slightly more until you achieve a rich cocoa-crimson hue rather than neon bright red).',
    durationHint: '2 min',
    tip: 'Deep-red gel colouring adds rich velvety colour with far less liquid than standard watery bottles.',
    image: RED_VELVET_IMAGES.redButtermilk,
    imageAlt:
      'Glass dropper releasing deep crimson-red gel food colouring into creamy buttermilk and white vinegar inside a clear measuring jug on a bright quartz kitchen counter',
    imageCaption: 'Stir deep-red gel colouring and vinegar into room-temperature buttermilk for a rich crimson base.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Mix Batter',
    title: 'Alternate Dry & Red Buttermilk Into Smooth Velvety Batter',
    instruction:
      'Add the dry flour-cocoa mixture in three additions alternating with the red buttermilk in two additions, beginning and ending with dry ingredients. Fold gently with a silicone spatula or mix on low speed just until silky, lump-free, and satin-smooth—lift a ribbon with your spatula to verify rich deep-red velvety consistency.',
    durationHint: '4 min',
    tip: 'Stop mixing the moment no white flour streaks remain; overmixing develops gluten and turns the crumb dense instead of tender.',
    image: RED_VELVET_IMAGES.batter,
    imageAlt:
      'Baker in natural flax-grey linen apron lifting a white-and-wood silicone spatula with a smooth ribbon of deep crimson-red velvet cake batter over a clear glass bowl on bright honed quartz counter',
    imageCaption: 'Silky, lump-free deep crimson red velvet batter falling smoothly off the spatula in a velvet ribbon.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Bake',
    title: 'Divide Evenly Into Three Pans & Bake Until Springy',
    instruction:
      'Divide the finished red velvet batter evenly among the three parchment-lined 8-inch round pans (about 470 g per pan for even layers). Smooth the tops gently and tap each pan once firmly on the counter. Slide onto the centre rack of the preheated 175°C (350°F) oven and bake for 24–28 minutes.',
    durationHint: '24–28 min',
    image: RED_VELVET_IMAGES.fillPans,
    imageAlt:
      'Baker pouring silky unbaked deep-red velvet cake batter into the third of three parchment-lined 8-inch round aluminium cake pans on a bright honed quartz countertop',
    imageCaption: 'Divide the velvety batter evenly across three parchment-lined 8-inch round cake pans.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Doneness Test',
    title: 'Check With a Toothpick & Rest Briefly in Pans',
    instruction:
      'Test the centre of each cake with a wooden toothpick—it should emerge clean or carrying a few soft moist red crumbs (never wet raw batter). Transfer pans to a cooling rack and let rest 10–12 minutes until safe to handle.',
    durationHint: '12 min',
    image: RED_VELVET_IMAGES.toothpickTest,
    imageAlt:
      'Baker testing the centre of a freshly baked 8-inch deep-red velvet cake inside an aluminium pan on a wire cooling rack with a wooden toothpick carrying moist red crumbs',
    imageCaption: 'Insert a wooden toothpick into the centre—it should come out with a few soft moist red crumbs and no wet batter.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Cool Layers',
    title: 'Unmould & Cool All Three Red Velvet Layers Completely',
    instruction:
      'Run a thin palette knife gently around each pan edge, invert the warm cakes carefully onto a clean wire cooling rack, peel away the parchment circles, and cool completely to room temperature (about 45–60 minutes) before trimming or frosting.',
    durationHint: '1 hr cool',
    image: RED_VELVET_IMAGES.bakedLayers,
    imageAlt:
      'Three freshly baked flat-topped 8-inch round deep crimson-red velvet cake layers cooling side by side on a silver wire rack beside a wooden toothpick and empty round cake pans',
    imageCaption: 'Three soft, evenly baked deep-red velvet layers cooling completely flat before frosting.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Frosting Base',
    title: 'Beat Cream Cheese & Softened Butter Until Silky Smooth',
    instruction:
      'In a clean large bowl, beat the cool full-fat brick cream cheese (450 g) and softened unsalted butter (170 g) on medium speed for 2 minutes until completely lump-free, pale ivory, and creamy.',
    durationHint: '2 min',
    image: RED_VELVET_IMAGES.frostingBase,
    imageAlt:
      'Electric hand mixer beating brick cream cheese and softened unsalted butter in a clear glass bowl until pale ivory, lump-free, and silky smooth beside a folded silver foil wrapper',
    imageCaption: 'Beat cool brick cream cheese and softened butter until pale, silky, and completely lump-free.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Whip Frosting',
    title: 'Add Powdered Sugar & Vanilla; Whip Smooth & Fluffy',
    instruction:
      'Reduce mixer speed to low and gradually add sifted powdered sugar (480 g) one cup at a time, followed by pure vanilla extract (2 tsp) and fine sea salt (¼ tsp). Increase speed to medium and whip 2 minutes just until light, glossy, tangy, and thick enough to hold soft curl peaks off a spatula.',
    durationHint: '4 min',
    tip: 'If the frosting ever feels soft in a warm kitchen, chill it 15–20 minutes before piping rosettes.',
    image: RED_VELVET_IMAGES.frosting,
    imageAlt:
      'Baker in natural flax-grey linen apron lifting a white-and-wood silicone spatula covered in thick, fluffy, silky smooth ivory-white cream cheese frosting above a clear glass bowl',
    imageCaption: 'Smooth, fluffy, tangy ivory-white cream cheese frosting holding clean soft peaks.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Assemble & Decorate',
    title: 'Level, Fill, Crumb Coat, Final Coat & Add Red Velvet Crumbs',
    instruction:
      'Trim any slight domes flat with a serrated knife and finely crumble the saved trimmings into a small bowl for garnish. Place layer 1 on a pedestal cake stand, spread a generous even layer of cream cheese frosting, add layer 2, frost again, and top with layer 3. Apply a thin crumb coat around the sides and top and chill 20 minutes. Coat with the remaining smooth ivory frosting, draw soft horizontal spatula lines around the sides, pipe neat rosettes around the top rim, and scatter soft deep-red velvet crumbs cleanly beside the rosettes.',
    durationHint: '20 min',
    image: RED_VELVET_IMAGES.decorateCrumbs,
    imageAlt:
      'Baker sprinkling soft deep-crimson red velvet cake crumbs around piped ivory cream cheese rosettes atop a tall frosted three-layer cake on a scalloped cream porcelain pedestal stand',
    imageCaption: 'Finish the frosted three-layer cake with piped cream cheese rosettes and soft crimson cake crumbs.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Slice & Serve',
    title: 'Chill Briefly, Cut Tall Clean Slices & Serve',
    instruction:
      'Chill the decorated red velvet cake 20–30 minutes so the frosting sets firmly for clean slices, then let plated slices sit 15 minutes at cool room temperature so the sponge feels pillowy and the frosting turns creamy. Dip a sharp chef knife in warm water, wipe dry between every cut, and serve tall plush slices showing all three deep-red layers.',
    durationHint: 'Serve ready',
    image: RED_VELVET_IMAGES.sliceServe,
    imageAlt:
      'Tall freshly cut wedge slice of three-layer Homemade Red Velvet Cake lifted on an antique silver pastry server over a cream porcelain plate showing moist deep-red sponge, ivory cream cheese frosting layers, piped rosette, and red velvet crumb garnish',
    imageCaption: 'Three plush deep-red sponge layers alternating with creamy white cream cheese frosting.',
  },
];

export const RED_VELVET_FROSTING_GUIDE = {
  title: 'Cream Cheese Frosting & Crumb Decoration Guide',
  summary:
    'Traditional red velvet belongs with tangy, silky cream cheese frosting—never heavy chocolate ganache. Follow these quick benchmarks for stable layer filling, crisp crumb coating, and airy top rosettes.',
  columns: [
    {
      heading: 'How to Nail Creamy, Non-Runny Frosting',
      points: [
        'Use full-fat brick-style cream cheese (450 g)—tub/whipped spreads add extra moisture and collapse.',
        'Start with cool-soft cream cheese and softened butter so the emulsion stays lush and pipeable.',
        'Sift all 480 g powdered sugar first; skip overbeating once smooth so the frosting never turns soupy.',
        'Chill the frosted crumb coat 20 minutes before applying the final smooth coat and horizontal spatula pleats.',
      ],
    },
    {
      heading: 'Elegant Red Velvet Finishing Ideas',
      points: [
        'Crumble thin levelled cake tops finely with your fingers to frame the top rim cleanly in rich crimson.',
        'Pipe 12 gentle open-star cream cheese rosettes around the perimeter so each slice gets its own swirl.',
        'For a minimalist naked finish, leave tiny hints of deep-red crumb peeking through soft spatula ridges.',
        'Store extra frosted swirls or leftover frosting airtight in the refrigerator up to 5 days; re-whip briefly to soften.',
      ],
    },
  ],
};

export const RED_VELVET_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Balance Butter & Oil Together',
    detail:
      'Half butter brings classic bakery flavour while neutral oil locks in pillowy velvet tenderness even after chilling overnight.',
  },
  {
    title: 'Use Light Natural Cocoa Only',
    detail:
      'A modest 20 g of natural cocoa powder gives authentic subtle velvet depth without turning the red crumb muddy chocolate brown.',
  },
  {
    title: 'Start Gentle With Deep-Red Gel',
    detail:
      'Gel food colouring builds rich cocoa-crimson hue cleanly without diluting batter structure the way runny grocery-store dye can.',
  },
  {
    title: 'Save Cake Trimmings for Crumb Garnish',
    detail:
      'Rubbing cooled cake dome trimmings gently between clean palms gives uniform, velvety red crumbs with zero waste.',
  },
];

export const RED_VELVET_STORAGE_NOTE =
  'Refrigerate Cream Cheese Frosting: Because this cake is frosted with fresh dairy cream cheese frosting, never leave it at room temperature longer than 2 hours. Keep chilled and let individual slices rest 15–20 minutes before eating for the softest velvet texture.';

export const RED_VELVET_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Refrigerator',
    duration: 'Up to 4–5 days',
    detail:
      'Cover under an airtight cake dome or press parchment lightly onto exposed cut faces so the crimson crumb never dries out.',
  },
  {
    method: 'Before Serving',
    duration: '15–20 min rest',
    detail:
      'Allow chilled slices to warm slightly on dessert plates so butter and cream cheese relax into silky velvety softness.',
  },
  {
    method: 'Unfrosted Layers',
    duration: 'Freeze up to 2 months',
    detail:
      'Wrap cooled red velvet sponge layers snugly in double plastic wrap plus foil; thaw overnight in the fridge before frosting.',
  },
  {
    method: 'Frosting Only',
    duration: 'Fridge up to 5 days',
    detail:
      'Keep leftover cream cheese frosting in an airtight container; bring slightly closer to cool room temperature and whisk smoothly before piping.',
  },
];

export const RED_VELVET_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'What does Homemade Red Velvet Cake actually taste like?',
    answer:
      'Classic red velvet sits delicately between vanilla cake and mild cocoa cake—enriched by tangy buttermilk, a subtle hint of vanilla and white vinegar, and paired with creamy tangy cream cheese frosting.',
  },
  {
    question: 'Why did my cream cheese frosting turn runny?',
    answer:
      'Most commonly from using tub/spreadable cream cheese, warm melted butter, or over-whipping. Always use full-fat brick cream cheese (450 g), beat briefly until smooth, and chill 15–20 minutes if your kitchen is warm.',
  },
  {
    question: 'Can I make this recipe without buttermilk?',
    answer:
      'Yes! Whisk 1 tablespoon (15 ml) of fresh lemon juice or white distilled vinegar into 1 cup (240 ml) of whole milk and let it rest 5 minutes until gently thickened before measuring into the recipe.',
  },
  {
    question: 'Can I bake this Red Velvet Cake in two 9-inch pans instead of three 8-inch pans?',
    answer:
      'Yes—divide the batter evenly between two greased, parchment-lined 9-inch (23 cm) round pans and bake slightly longer (around 28–33 minutes), checking the centre with a wooden toothpick.',
  },
  {
    question: 'How much red food colouring should I use for natural deep crimson colour?',
    answer:
      'Start with 1½ teaspoons of deep-red gel food colouring stirred into the buttermilk mixture, adding up to 2 teaspoons if desired. Because natural cocoa tints the batter slightly brownish, gel pigment yields a warm, rich crimson rather than neon red.',
  },
];

export const RED_VELVET_RELATED_RECIPES: Array<{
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
    title: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake',
    image: '/src/assets/images/ganache_cake_hero_1798048921953.jpg',
    imageAlt: 'Square two-layer Easy Chocolate Ganache Cake with wave-ribbon swirls and feathered chocolate fans',
    summary:
      'Original 8-inch square two-layer chocolate cake coated in glossy satin-dark bittersweet ganache.',
    prepMinutes: 30,
    cookMinutes: 34,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Easy Homemade Chocolate Lava Cake – Gooey, Rich & Delicious',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-chocolate-lava-cake',
    image: '/src/assets/images/lava_cake_hero_1798047698042.jpg',
    imageAlt: 'Individual warm Chocolate Lava Cake dusted with sugar and raspberries revealing molten centre',
    summary:
      'Warm 6 oz ramekin molten chocolate cakes baked in 12 minutes with flowing dark chocolate centres.',
    prepMinutes: 12,
    cookMinutes: 12,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
    to: '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe',
    image: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
    imageAlt: 'Three-layer Triple Chocolate Cake showing dark sponge, milk chocolate frosting, and white chocolate ganache drip',
    summary:
      'Three celebratory layers uniting dark sponge, milk chocolate frosting, and white chocolate ganache.',
    prepMinutes: 35,
    cookMinutes: 28,
    badge: 'Chocolate Cakes',
  },
];

export const RED_VELVET_RELATED_RECIPE_SLUGS: string[] = [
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

export function calculateRedVelvetNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    RED_VELVET_META.minServings,
    Math.min(
      RED_VELVET_META.maxServings,
      Math.round(servings) || RED_VELVET_META.baseServings,
    ),
  );
  const scale = safeServings / RED_VELVET_META.baseServings;

  const baseTotals = RED_VELVET_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / RED_VELVET_META.baseServings),
    proteinG: Number((baseTotals.proteinG / RED_VELVET_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / RED_VELVET_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / RED_VELVET_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / RED_VELVET_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / RED_VELVET_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / RED_VELVET_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / RED_VELVET_META.baseServings),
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

export function formatRedVelvetScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatRedVelvetCupFraction(cups: number): string {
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
