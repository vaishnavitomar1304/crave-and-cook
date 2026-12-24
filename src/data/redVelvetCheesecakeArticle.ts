export const RV_CHEESECAKE_SLUG = 'easy-red-velvet-cheesecake';
export const RV_CHEESECAKE_PATH =
  '/recipes/category/cakes-baking/red-velvet-cakes/easy-red-velvet-cheesecake';

export const RV_CHEESECAKE_IMAGES = {
  hero: '/src/assets/images/rv_cheesecake_hero_1798128719096.jpg',
  ingredients: '/src/assets/images/rv_cheesecake_step_ingredients_1798128718829.jpg',
  foilPan: '/src/assets/images/rv_cc_step02_foil_pan_1798130194550.jpg',
  crushOreos: '/src/assets/images/rv_cc_step03_crush_oreos_1798130195973.jpg',
  pressCrust: '/src/assets/images/rv_cheesecake_step_crust_1798128720512.jpg',
  prebakeCrust: '/src/assets/images/rv_cc_step05_prebake_crust_1798130194946.jpg',
  beatCreamCheese: '/src/assets/images/rv_cc_step06_beat_cream_cheese_1798130198039.jpg',
  cocoaSourCream: '/src/assets/images/rv_cc_step07_cocoa_sour_cream_1798130197111.jpg',
  velvetBatter: '/src/assets/images/rv_cheesecake_step_filling_1798128721067.jpg',
  panInRoaster: '/src/assets/images/rv_cc_step09_pan_in_roaster_1798130602467.jpg',
  pourWaterBath: '/src/assets/images/rv_cheesecake_step_pour_pan_1798128721864.jpg',
  bakedCooling: '/src/assets/images/rv_cc_step11_baked_cooling_1798130201552.jpg',
  sliceServe: '/src/assets/images/rv_cheesecake_step_slice_serve_1798128723227.jpg',
} as const;

export const RV_CHEESECAKE_META = {
  title: 'Easy Red Velvet Cheesecake – Rich, Creamy & Velvety',
  seoTitle: 'Easy Red Velvet Cheesecake – Rich, Creamy & Velvety',
  metaDescription:
    'Bake an Easy Red Velvet Cheesecake from scratch with a firm chocolate Oreo crust, velvety deep-red cream cheese filling, tangy white cream cheese topping, and red velvet crumbs. Includes 1–20 serving calculator, density-based converter, USDA-derived nutrition calculator, water-bath tips, storage guide, and FAQs.',
  shortSummary:
    'A rich, dense yet silky baked deep-red velvet cheesecake with subtle cocoa and vanilla notes set over a crisp dark Oreo biscuit crust, finished with smooth white cream cheese topping, delicate edge swirls, and fine red velvet cake crumbs.',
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
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 30,
  cookMinutes: 65,
  chillMinutes: 360,
  totalMinutes: 455,
  ovenTempCrustCelsius: 175,
  ovenTempCrustFahrenheit: 350,
  ovenTempCelsius: 160,
  ovenTempFahrenheit: 325,
  panSize: 'One 9-inch (23 cm) springform cheesecake pan',
  difficulty: 'Medium',
  cuisine: 'American',
  diet: 'Vegetarian (contains dairy & eggs)',
  keywords:
    'Easy Red Velvet Cheesecake, Homemade Red Velvet Cheesecake, Creamy Red Velvet Cheesecake Recipe, Red Velvet Cheesecake from Scratch, Easy Homemade Red Velvet Cheesecake, Red Velvet Cheesecake with Cream Cheese Topping, Rich and Creamy Red Velvet Cheesecake, Baked Red Velvet Cheesecake',
  tags: ['Cheesecake', 'Red Velvet', 'Oreo Crust', 'Vegetarian'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const RV_CHEESECAKE_QUICK_JUMP: QuickJumpItem[] = [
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

export type RvCheesecakeIngredientGroup =
  | 'Oreo Crust'
  | 'Red Velvet Cheesecake Filling'
  | 'Cream Cheese Topping'
  | 'Decoration';

export interface RvCheesecakeIngredient {
  id: string;
  group: RvCheesecakeIngredientGroup;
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
 * Reliable 9-inch (23 cm) baked red velvet cheesecake formula:
 * crisp Oreo crust, stabilized cocoa-vanilla cream cheese filling baked in a gentle
 * water bath, silky cream cheese topping, and optional fine red velvet crumbs.
 */
export const RV_CHEESECAKE_INGREDIENTS: RvCheesecakeIngredient[] = [
  // Oreo Crust
  {
    id: 'rvc-oreos',
    group: 'Oreo Crust',
    name: 'Oreo sandwich biscuits (whole, cream filling included)',
    amount: 270,
    unit: 'g',
    metricGrams: 270,
    altMeasure: 'about 24 cookies',
    notes: 'Crush finely into sand-like crumbs for a firm slicing base',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 472,
      proteinG: 4.5,
      carbsG: 71.0,
      fatG: 19.6,
      saturatedFatG: 5.5,
      sugarG: 41.0,
      fibreG: 2.9,
      sodiumMg: 396,
    },
  },
  {
    id: 'rvc-crust-butter',
    group: 'Oreo Crust',
    name: 'Unsalted butter (melted)',
    amount: 70,
    unit: 'g',
    metricGrams: 70,
    altMeasure: '5 tbsp',
    notes: 'Let cool slightly before mixing with cookie crumbs',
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

  // Red Velvet Cheesecake Filling
  {
    id: 'rvc-cream-cheese',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Full-fat brick cream cheese (softened to room temperature)',
    amount: 680,
    unit: 'g',
    metricGrams: 680,
    altMeasure: '24 oz (3 × 8 oz bricks)',
    notes: 'Use block-style cream cheese only—never tub/spreadable cheese',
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
    id: 'rvc-sugar',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Granulated white sugar',
    amount: 200,
    unit: 'g',
    metricGrams: 200,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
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
    id: 'rvc-cocoa',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Unsweetened natural cocoa powder (sifted)',
    amount: 20,
    unit: 'g',
    metricGrams: 20,
    altMeasure: '3 tbsp',
    notes: 'Light natural cocoa creates classic red velvet warmth without turning brown',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 228,
      proteinG: 19.6,
      carbsG: 57.9,
      fatG: 13.7,
      saturatedFatG: 8.1,
      sugarG: 1.8,
      fibreG: 37.0,
      sodiumMg: 21,
    },
  },
  {
    id: 'rvc-flour',
    group: 'Red Velvet Cheesecake Filling',
    name: 'All-purpose flour (stabiliser)',
    amount: 16,
    unit: 'g',
    metricGrams: 16,
    altMeasure: '2 tbsp',
    notes: 'Reduces cracking and helps hold clean bakery slices',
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
    id: 'rvc-salt',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1.5,
    altMeasure: 'pinch',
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
    id: 'rvc-sour-cream',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Full-fat sour cream (room temperature)',
    amount: 180,
    unit: 'g',
    metricGrams: 180,
    altMeasure: '¾ cup',
    notes: 'Adds signature creamy tang and velvety tenderness',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 198,
      proteinG: 2.4,
      carbsG: 4.6,
      fatG: 19.4,
      saturatedFatG: 10.1,
      sugarG: 3.4,
      fibreG: 0,
      sodiumMg: 80,
    },
  },
  {
    id: 'rvc-vanilla',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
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
    id: 'rvc-eggs',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Large eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    metricGrams: 150,
    altMeasure: '150 g edible weight',
    notes: 'Add one at a time on low speed to prevent trapped air bubbles',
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
    id: 'rvc-red-colour',
    group: 'Red Velvet Cheesecake Filling',
    name: 'Deep-red gel food colouring',
    amount: 1.5,
    unit: 'tsp',
    metricGrams: 7.5,
    altMeasure: '1½–2 tsp gel',
    notes: 'Start with 1½ tsp gel for a rich natural cocoa-crimson colour',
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

  // Cream Cheese Topping
  {
    id: 'rvc-top-cc',
    group: 'Cream Cheese Topping',
    name: 'Full-fat brick cream cheese (softened)',
    amount: 225,
    unit: 'g',
    metricGrams: 225,
    altMeasure: '8 oz (1 brick)',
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
    id: 'rvc-top-sugar',
    group: 'Cream Cheese Topping',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 120,
    unit: 'g',
    metricGrams: 120,
    altMeasure: '1 cup',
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
    id: 'rvc-top-cream',
    group: 'Cream Cheese Topping',
    name: 'Cold heavy whipping cream',
    amount: 120,
    unit: 'ml',
    metricGrams: 120,
    altMeasure: '½ cup',
    notes: 'Whips the topping airy, pipeable, and silky smooth',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 340,
      proteinG: 2.8,
      carbsG: 2.8,
      fatG: 36.1,
      saturatedFatG: 23.0,
      sugarG: 2.9,
      fibreG: 0,
      sodiumMg: 27,
    },
  },
  {
    id: 'rvc-top-vanilla',
    group: 'Cream Cheese Topping',
    name: 'Pure vanilla extract',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 ml',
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

  // Decoration
  {
    id: 'rvc-crumbs',
    group: 'Decoration',
    name: 'Fine red velvet cake crumbs',
    amount: 30,
    unit: 'g',
    metricGrams: 30,
    altMeasure: 'about ⅓ cup',
    notes: 'Lightly sprinkle over center & rim; optional extra for serving plate',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 356,
      proteinG: 4.5,
      carbsG: 50.0,
      fatG: 15.2,
      saturatedFatG: 5.5,
      sugarG: 32.0,
      fibreG: 1.5,
      sodiumMg: 260,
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

export const RV_CHEESECAKE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'cream-cheese', label: 'Brick cream cheese', gramsPerCup: 232, defaultGrams: 680, note: '1 standard block = 226 g / 8 oz'},
  {id: 'oreo-crumbs', label: 'Crushed Oreo biscuit crumbs', gramsPerCup: 120, defaultGrams: 270, note: 'Finely ground whole cookies'},
  {id: 'sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 200, note: 'Standard granulated/caster'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 120, note: 'Sift before measuring'},
  {id: 'sour-cream', label: 'Full-fat sour cream', gramsPerCup: 240, defaultGrams: 180, note: 'Room temperature'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 70, note: '1 tbsp = 14.2 g'},
  {id: 'cocoa', label: 'Unsweetened natural cocoa', gramsPerCup: 85, defaultGrams: 20, note: 'Sifted before weighing'},
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 16, note: 'Spooned lightly and levelled'},
  {id: 'heavy-cream', label: 'Heavy whipping cream', gramsPerCup: 238, defaultGrams: 120, note: 'Measured chilled'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'circle' | 'flame' | 'scale' | 'bowl' | 'utensils' | 'sparkles' | 'tray' | 'rack';
}

export const RV_CHEESECAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: '9-Inch Springform Pan',
    detail: 'Removable rim lets you release the tall chilled cheesecake cleanly without crumbling the Oreo base.',
    iconKey: 'circle',
  },
  {
    name: 'Food Processor or Rolling Pin',
    detail: 'Crushes whole Oreo sandwich biscuits into uniform sand-like crumbs inside seconds or a sealed bag.',
    iconKey: 'sparkles',
  },
  {
    name: 'Digital Kitchen Scale',
    detail: 'Weighing cream cheese, Oreo crumbs, and sugar guarantees smooth texture and consistent setting.',
    iconKey: 'scale',
  },
  {
    name: 'Large Mixing Bowls & Spatula',
    detail: 'Separates Oreo crust mixing, silky red velvet batter folding, and whipped cream cheese topping.',
    iconKey: 'bowl',
  },
  {
    name: 'Hand or Stand Mixer',
    detail: 'Beats softened cream cheese completely lump-free on low-to-medium speed without whipping excess air.',
    iconKey: 'utensils',
  },
  {
    name: 'Large Roasting Pan (Water Bath)',
    detail: 'Holds the foil-wrapped springform pan surrounded by warm water for gentle, crack-free baking.',
    iconKey: 'tray',
  },
  {
    name: 'Wire Cooling Rack',
    detail: 'Supports even airflow once the baked cheesecake leaves the water bath so condensation stays minimal.',
    iconKey: 'rack',
  },
  {
    name: 'Heavy-Duty Aluminium Foil',
    detail: 'Double-wrap the bottom and sides of the springform tin snugly to keep water-bath moisture out.',
    iconKey: 'flame',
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

export const RV_CHEESECAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Measure',
    title: 'Prepare & Measure All Cheesecake Ingredients',
    instruction:
      'Bring the filling cream cheese (680 g), sour cream (180 g), and large eggs (3) to cool room temperature (about 45–60 minutes on the counter) while keeping heavy whipping cream (120 ml) chilled for the topping. Measure Oreo biscuits (270 g), melted butter (70 g), granulated sugar (200 g), sifted natural cocoa powder (20 g), flour (16 g), vanilla extracts, salt, red gel food colouring, powdered sugar (120 g), and red velvet crumbs.',
    durationHint: '10 min',
    image: RV_CHEESECAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Easy Red Velvet Cheesecake ingredients arranged around a parchment-lined 9-inch silver springform pan including Oreo cookies, melted butter, plain cream cheese blocks, eggs, sour cream, sugar, cocoa powder, heavy cream, powdered sugar, vanilla dropper, red gel dropper, and red velvet crumbs',
    imageCaption: 'All Oreo crust, red velvet filling, cream cheese topping, and garnish ingredients prepped before mixing.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Setup',
    title: 'Line & Foil-Wrap the 9-Inch Springform Pan',
    instruction:
      'Preheat your oven to 175°C (350°F) for baking the crust. Line the base of a 9-inch (23 cm) springform pan with a parchment paper circle and lightly grease the inner rim (or wrap the inside edge with a parchment collar). Wrap the exterior bottom and sides tightly in two overlapping layers of heavy-duty aluminium foil to seal out water during the later water bath.',
    durationHint: '4 min',
    tip: 'Avoid seams directly under the base—two wide criss-crossed foil sheets prevent leaks far better than small strips.',
    image: RV_CHEESECAKE_IMAGES.foilPan,
    imageAlt:
      'Baker hands wrapping the exterior bottom and sides of a parchment-lined 9-inch silver springform cheesecake pan snugly in heavy-duty aluminium foil on a light honed quartz countertop',
    imageCaption: 'Line the springform base with parchment and wrap the exterior snugly in heavy-duty foil for the water bath.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Crush & Mix Crust',
    title: 'Crush Oreo Biscuits & Stir in Melted Butter',
    instruction:
      'Pulse the whole Oreo sandwich biscuits (270 g, cream filling included) in a food processor—or place inside a sturdy zip-top bag and crush with a rolling pin—until finely ground into sand-like crumbs. Transfer to a bowl, pour in slightly cooled melted unsalted butter (70 g), and toss thoroughly until every crumb feels evenly moistened like damp beach sand.',
    durationHint: '4 min',
    image: RV_CHEESECAKE_IMAGES.crushOreos,
    imageAlt:
      'Baker crushing dark chocolate Oreo sandwich cookies inside a clear zip-top bag with a wooden rolling pin beside a glass bowl of finely crushed buttered Oreo crumbs and silicone spatula',
    imageCaption: 'Crush whole Oreo biscuits finely and toss with melted butter until evenly damp like beach sand.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Press Crust',
    title: 'Press the Oreo Crust Firmly Into the Pan',
    instruction:
      'Tip the buttered Oreo crumbs into the prepared 9-inch springform pan. Using the flat bottom of a sturdy drinking glass or dry measuring cup, press firmly and evenly across the bottom and about 2.5 cm (1 inch) up the lower sides so the crust compacts tightly without crumbling when sliced.',
    durationHint: '3 min',
    image: RV_CHEESECAKE_IMAGES.pressCrust,
    imageAlt:
      'Baker pressing dark moist Oreo biscuit crumb crust firmly into a parchment-lined 9-inch silver springform cheesecake pan using the flat bottom of a clear drinking glass',
    imageCaption: 'Compact the buttered Oreo crumbs firmly across the base and slightly up the sides for neat slices.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Pre-Bake Crust',
    title: 'Pre-Bake the Oreo Crust & Reduce Oven Temperature',
    instruction:
      'Bake the pressed Oreo crust at 175°C (350°F) for 8–10 minutes until lightly crisp and aromatic, then set on a wire rack to cool completely while you make the filling. Immediately lower the oven temperature to 160°C (325°F) and bring a kettle of water to a gentle boil for the water bath.',
    durationHint: '10 min',
    image: RV_CHEESECAKE_IMAGES.prebakeCrust,
    imageAlt:
      'Pre-baked dark chocolate Oreo biscuit crust inside a foil-wrapped 9-inch silver springform pan cooling on a silver wire rack beside a linen oven mitt on a bright quartz counter',
    imageCaption: 'Pre-bake the compacted Oreo crust until lightly crisp, then cool on a wire rack.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Filling Base',
    title: 'Beat Softened Cream Cheese Until Completely Smooth',
    instruction:
      'In a large mixing bowl, beat the softened full-fat brick cream cheese (680 g) with an electric hand or stand mixer on low-medium speed for 2 minutes until completely lump-free, velvety, and glossy. Scrape down the sides and bottom of the bowl thoroughly with a silicone spatula.',
    durationHint: '3 min',
    tip: 'Room-temperature brick cream cheese blends smoothly without requiring high speed, keeping air bubbles out of the batter.',
    image: RV_CHEESECAKE_IMAGES.beatCreamCheese,
    imageAlt:
      'Electric hand mixer beating softened full-fat brick cream cheese inside a clear glass bowl until velvety, pale ivory, and completely lump-free beside a folded silver foil wrapper',
    imageCaption: 'Beat softened brick cream cheese alone on low-medium speed until glossy and lump-free.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Cocoa & Tang',
    title: 'Incorporate Sugar, Cocoa, Flour, Salt, Sour Cream & Vanilla',
    instruction:
      'Add granulated white sugar (200 g), sifted natural cocoa powder (20 g), all-purpose flour (16 g), and fine sea salt (¼ tsp). Mix on low speed just until smooth. Blend in room-temperature sour cream (180 g) and pure vanilla extract (2 tsp), scraping the bowl again so no white cream cheese pockets remain.',
    durationHint: '3 min',
    image: RV_CHEESECAKE_IMAGES.cocoaSourCream,
    imageAlt:
      'Baker using a white-and-wood silicone spatula to gently incorporate sifted natural cocoa powder, granulated sugar, and thick sour cream into smooth cream cheese in a clear glass bowl beside vanilla extract',
    imageCaption: 'Blend in sugar, sifted cocoa, flour, salt, sour cream, and vanilla before adding the eggs.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Red Velvet Batter',
    title: 'Add Eggs One by One, Tint Deep Red & Check Consistency',
    instruction:
      'Add the room-temperature eggs (3) one at a time, mixing on the lowest speed only until each yolk disappears before adding the next—do not overmix. Stir in deep-red gel food colouring (1½–2 tsp) until evenly deep cocoa-crimson. Lift a wide ribbon with your spatula: the batter should look satin-smooth, dense, lump-free, and richly red.',
    durationHint: '4 min',
    tip: 'Once eggs enter the bowl, switch to gentle low-speed mixing or spatula folding to minimise cracking during baking.',
    image: RV_CHEESECAKE_IMAGES.velvetBatter,
    imageAlt:
      'Baker in natural flax linen apron lifting a white-and-wood silicone spatula coated in smooth, thick, glossy deep cocoa-crimson red velvet cheesecake batter falling in a ribbon over a clear glass bowl',
    imageCaption: 'Glossy, lump-free deep-red velvet cheesecake batter falling thickly from the spatula.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Set Up Pan',
    title: 'Place Foil-Wrapped Springform Pan Inside Roasting Pan',
    instruction:
      'Ensure the outer foil seal around your cooled Oreo-crusted springform pan is intact with zero tears. Place the springform pan squarely in the centre of a large deep roasting pan so hot water can later surround it evenly without touching the top rim.',
    durationHint: '2 min',
    image: RV_CHEESECAKE_IMAGES.panInRoaster,
    imageAlt:
      'Baker hands carefully placing a foil-wrapped 9-inch silver springform pan holding a cooled empty dark Oreo biscuit crust squarely in the centre of a deep stainless-steel roasting pan prepared for a water bath',
    imageCaption: 'Set the intact foil-wrapped springform pan in the centre of a deep roasting pan before filling.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Fill & Water Bath',
    title: 'Pour Red Velvet Filling Over Crust, Smooth & Add Hot Water',
    instruction:
      'Pour the silky deep-red cheesecake filling slowly over the cooled Oreo crust and smooth the top gently with an offset spatula. Tap the pan gently twice on the counter to pop any stray surface bubbles. Carefully set the roasting pan on the middle oven rack, then pour hot boiled water into the roasting pan (avoiding the cheesecake!) until it comes roughly halfway up the outside of the foil-wrapped springform pan.',
    durationHint: '5 min',
    image: RV_CHEESECAKE_IMAGES.pourWaterBath,
    imageAlt:
      'Baker pouring glossy deep-red velvet cheesecake filling from a clear glass bowl over a chilled dark Oreo biscuit crust inside a foil-wrapped 9-inch silver springform pan sitting in a stainless-steel roasting pan for a water bath',
    imageCaption: 'Pour the smooth red velvet filling into the foil-wrapped springform pan inside a roasting pan ready for the water bath.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Bake, Cool & Chill',
    title: 'Bake Gently, Cool Gradually & Chill Overnight',
    instruction:
      'Bake at 160°C (325°F) for 55–65 minutes until the outer 5 cm (2 inches) looks set and slightly puffed while the very centre still holds a gentle gelatin-like wobble when nudged. Turn off the oven, crack the door open 5 cm, and let the cheesecake cool inside for 45–60 minutes. Lift carefully out of the water bath, remove foil, cool completely on a rack, cover loosely, and chill in the refrigerator at least 6 hours (ideally overnight).',
    durationHint: '6+ hrs chill',
    tip: 'Gradual cooling in the turned-off oven plus overnight chilling prevents temperature-shock cracks and locks in dense velvety slices.',
    image: RV_CHEESECAKE_IMAGES.bakedCooling,
    imageAlt:
      'Freshly baked crack-free deep cocoa-crimson red velvet cheesecake inside a foil-wrapped 9-inch silver springform pan resting on a wire cooling rack beside a natural linen kitchen towel',
    imageCaption: 'Cool the freshly baked, crack-free red velvet cheesecake gradually before chilling overnight.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Top, Decorate & Serve',
    title: 'Whip Cream Cheese Topping, Unmould, Garnish, Slice & Serve',
    instruction:
      'Beat softened brick cream cheese (225 g), sifted powdered sugar (120 g), and vanilla (1 tsp) until silky smooth. Stream in cold heavy whipping cream (120 ml) and whip 1–2 minutes until fluffy and spreadable. Release the chilled springform ring gently, spread the ivory topping smoothly over the cheesecake (reserving a little to pipe optional rim swirls), scatter fine deep-red velvet crumbs across the top, chill 20 minutes, then cut clean slices with a warm wiped chef knife and serve.',
    durationHint: '15 min',
    image: RV_CHEESECAKE_IMAGES.sliceServe,
    imageAlt:
      'Antique silver pastry server lifting a crisp freshly cut slice of baked Easy Red Velvet Cheesecake showing the dark Oreo cookie base, dense deep-red velvet filling, smooth ivory-white cream cheese topping, delicate edge swirls, and red velvet crumb garnish',
    imageCaption: 'Clean tall slices reveal the firm Oreo base, rich deep-red filling, and creamy white topping.',
  },
];

export const RV_CHEESECAKE_TOPPING_GUIDE = {
  title: 'Cream Cheese Topping & Decoration Guide',
  summary:
    'A classic red velvet cheesecake finishes with a light, tangy whipped cream cheese topping—never heavy chocolate ganache—framing fine crimson cake crumbs for unmistakable red velvet style.',
  prepTime: '8 minutes',
  storageNote:
    'Keep extra whipped cream cheese topping tightly covered in the refrigerator for up to 3 days. Give it a quick whisk before spreading or piping.',
  columns: [
    {
      heading: 'Topping Formula & Whipping Method',
      points: [
        '225 g (8 oz) softened full-fat brick cream cheese + 120 g (1 cup) sifted powdered sugar + 1 tsp vanilla extract.',
        'Beat cream cheese, powdered sugar, and vanilla together first until zero lumps remain.',
        'Slowly pour in 120 ml (½ cup) cold heavy whipping cream and whip on medium speed 1–2 minutes until soft, glossy, and pipeable.',
        'Spread evenly across the fully chilled cheesecake with an offset spatula before adding optional star-tip edge swirls.',
      ],
    },
    {
      heading: 'Red Velvet Crumb Finishing',
      points: [
        'Scatter about 30 g (⅓ cup) fine red velvet cake crumbs gracefully across the center top and inner edge.',
        'Leave plenty of clean ivory cream cheese topping visible so the white-and-crimson contrast pops.',
        'Optional: reserve 2 tbsp Oreo crumbs to dust delicately near the lower edge if you love extra crunch.',
        'Chill the decorated cheesecake 20–30 minutes before slicing so swirls stay crisp under the knife.',
      ],
    },
  ],
};

export const RV_CHEESECAKE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Use Softened Full-Fat Brick Cream Cheese',
    detail:
      'Block-style full-fat cream cheese creates silky dense texture; spreadable tub varieties add extra water and turn fillings soft.',
  },
  {
    title: 'Avoid Overmixing After Adding Eggs',
    detail:
      'Whipping air into egg-rich cheesecake batter causes puffing in the oven followed by cracking as it cools.',
  },
  {
    title: 'Stick to a 9-Inch Springform Pan',
    detail:
      'Smaller pans hold taller filling and require longer bake times; larger pans thin out the layer and bake faster.',
  },
  {
    title: 'Prevent Sudden Temperature Shocks',
    detail:
      'Always cool gently in the switched-off oven with the door slightly ajar before transferring to the counter and fridge.',
  },
  {
    title: 'Chill Fully Before Slicing',
    detail:
      'Give the cheesecake at least 6 hours—preferably overnight—so the centre firms into lush, clean-cutting silk.',
  },
  {
    title: 'Use a Warm, Wiped Knife for Neat Slices',
    detail:
      'Dip a long sharp blade in hot water and wipe completely dry before every single cut to keep the white topping spotless.',
  },
];

export const RV_CHEESECAKE_STORAGE_NOTE =
  'Refrigerate Dairy & Egg Cheesecake: Because this cheesecake contains cream cheese, sour cream, cream, and eggs, never leave it at room temperature longer than 2 hours. Keep covered and chilled between servings.';

export const RV_CHEESECAKE_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Refrigerator',
    duration: 'Up to 4–5 days',
    detail:
      'Store inside an airtight cake carrier or wrapped lightly with parchment and foil away from strong-smelling foods.',
  },
  {
    method: 'Freezer',
    duration: 'Up to 2 months',
    detail:
      'Freeze whole or individual slices on a parchment tray until firm, then double-wrap tightly in plastic wrap plus foil.',
  },
  {
    method: 'Safe Thawing',
    duration: 'Overnight in fridge',
    detail:
      'Thaw frozen cheesecake slowly in the refrigerator for 8–12 hours—never at room temperature or in the microwave.',
  },
  {
    method: 'Signs of Spoilage',
    duration: 'Discard if seen',
    detail:
      'Discard immediately if you notice sour/off odour, slimy film, watery separation turning acidic, or any visible mould.',
  },
];

export const RV_CHEESECAKE_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'Why did my red velvet cheesecake crack?',
    answer:
      'Most cheesecake cracks come from overmixing after adding eggs, baking at too high a heat without a water bath, or sudden cooling drafts. Mix eggs slowly, bake in a gentle water bath at 160°C (325°F), and cool slowly inside the turned-off oven.',
  },
  {
    question: 'How do I know when red velvet cheesecake is fully baked?',
    answer:
      'When you gently shake the pan around 55–65 minutes, the outer 5 cm (2 inches) should look set and matte while the inner centre still wobbles slightly like soft set jelly. Residual heat finishes setting it during gradual cooling.',
  },
  {
    question: 'Can I make red velvet cheesecake ahead of time?',
    answer:
      'Yes—it tastes even better made a day ahead! Bake, cool, and chill overnight in the springform pan. Add the freshly whipped cream cheese topping and red velvet crumbs the morning you plan to serve.',
  },
  {
    question: 'Can I use a different biscuit base instead of Oreo?',
    answer:
      'Absolutely. Replace the Oreo crumbs with an equal weight (270 g) of plain chocolate digestive biscuits, chocolate graham crackers, or classic butter digestives, adjusting melted butter slightly if plain biscuits feel drier.',
  },
  {
    question: 'How should I store leftover red velvet cheesecake?',
    answer:
      'Cover leftover slices snugly in an airtight container and refrigerate immediately (never leave out past 2 hours). They stay fresh and velvety for up to 4–5 days, or freeze individually wrapped for up to 2 months.',
  },
];

export const RV_CHEESECAKE_RELATED_FEATURED: Array<{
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
    imageAlt:
      'Three-layer Homemade Red Velvet Cake frosted in smooth white cream cheese frosting with red velvet crumbs',
    summary:
      'Classic three-layer red velvet sponge cake coated in tangy cream cheese frosting and crimson crumbs.',
    prepMinutes: 35,
    cookMinutes: 26,
    badge: 'Red Velvet Cakes',
  },
  {
    title: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake',
    image: '/src/assets/images/ganache_cake_hero_1798048921953.jpg',
    imageAlt: 'Square two-layer Easy Chocolate Ganache Cake coated in smooth dark bittersweet ganache',
    summary:
      'Two-layer 8-inch square chocolate cake finished in glossy dark ganache swirls and chocolate fans.',
    prepMinutes: 30,
    cookMinutes: 34,
    badge: 'Chocolate Cakes',
  },
];

export const RV_CHEESECAKE_RELATED_SLUGS: string[] = [
  'classic-baked-vanilla-cheesecake',
  'strawberry-swirl-cheesecake',
  'blueberry-compote-cheesecake',
  'easy-no-bake-berry-cheesecake',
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

export function calculateRvCheesecakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    RV_CHEESECAKE_META.minServings,
    Math.min(
      RV_CHEESECAKE_META.maxServings,
      Math.round(servings) || RV_CHEESECAKE_META.baseServings,
    ),
  );
  const scale = safeServings / RV_CHEESECAKE_META.baseServings;

  const baseTotals = RV_CHEESECAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / RV_CHEESECAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / RV_CHEESECAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / RV_CHEESECAKE_META.baseServings),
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

export function formatRvCheesecakeScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatRvCheesecakeCupFraction(cups: number): string {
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
