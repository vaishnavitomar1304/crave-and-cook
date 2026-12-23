export const FUDGE_CAKE_SLUG = 'best-chocolate-fudge-cake';
export const FUDGE_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake';

export const FUDGE_CAKE_IMAGES = {
  hero: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
  ingredients: '/src/assets/images/fudge_cake_ingredients_1798044409104.jpg',
  dryMix: '/src/assets/images/fudge_step_dry_mix_1798045236511.jpg',
  wetBatter: '/src/assets/images/fudge_step_wet_batter_1798045238070.jpg',
  batterPans: '/src/assets/images/fudge_cake_batter_pans_1798044411010.jpg',
  bakeCheck: '/src/assets/images/fudge_step_bake_check_1798045237918.jpg',
  coolingRack: '/src/assets/images/fudge_step_cooling_rack_1798045237904.jpg',
  fudgeFilling: '/src/assets/images/fudge_cake_fudge_filling_1798044411260.jpg',
  ganacheStir: '/src/assets/images/fudge_step_ganache_stir_1798045238983.jpg',
  stackFrost: '/src/assets/images/fudge_step_stack_frost_1798045239826.jpg',
  ganachePour: '/src/assets/images/fudge_cake_ganache_pour_1798044410461.jpg',
  sliceServe: '/src/assets/images/fudge_cake_slice_serve_1798044409616.jpg',
} as const;

export const FUDGE_CAKE_META = {
  title: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
  seoTitle: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
  metaDescription:
    'Bake the Best Chocolate Fudge Cake from scratch with deep cocoa flavour, three soft moist layers, velvety chocolate fudge filling, and glossy dark chocolate ganache. Includes 1–20 serving calculator, grams-to-cups converter, USDA-derived nutrition estimates, storage safety guide, and FAQs.',
  shortSummary:
    'Three deeply moist, tender dark chocolate cake layers stacked with velvety homemade fudge frosting and crowned with a mirror-glossy 1:1 dark chocolate ganache—balanced, rich, and never dry or overly sweet.',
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
  prepMinutes: 30,
  cookMinutes: 28,
  totalMinutes: 58,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Three 8-inch (20 cm) round cake pans',
  difficulty: 'Medium',
  keywords:
    'Best Chocolate Fudge Cake, Chocolate Fudge Cake Recipe, Moist Chocolate Fudge Cake, Homemade Chocolate Fudge Cake, Rich Chocolate Cake, Soft Chocolate Cake, Chocolate Fudge Cake from Scratch, Easy Chocolate Fudge Cake Recipe, Chocolate Fudge Cake with Chocolate Ganache, Best Homemade Chocolate Cake',
  tags: ['Layer Cake', 'Fudge', 'Vegetarian', 'Dessert'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const FUDGE_CAKE_QUICK_JUMP: QuickJumpItem[] = [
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

export interface FudgeCakeIngredient {
  id: string;
  group: 'Chocolate Cake Layers' | 'Chocolate Fudge Filling & Frosting' | 'Glossy Chocolate Ganache' | 'Optional Decoration';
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
 * Balanced 3-layer bakery-style Best Chocolate Fudge Cake (12 generous slices).
 * Combines oil (for lasting soft fridge moisture) and melted butter (for depth of flavour),
 * plus hot brewed coffee (or hot water) to bloom cocoa powder thoroughly.
 */
export const FUDGE_CAKE_INGREDIENTS: FudgeCakeIngredient[] = [
  // A. Chocolate Cake Layers
  {
    id: 'cake-flour',
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
    name: 'Unsweetened cocoa powder (sifted)',
    amount: 85,
    unit: 'g',
    metricGrams: 85,
    altMeasure: '1 cup',
    notes: 'Dutch-process gives the deepest dark fudge colour and smooth cocoa depth',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'cake-sugar',
    group: 'Chocolate Cake Layers',
    name: 'Granulated white sugar',
    amount: 350,
    unit: 'g',
    metricGrams: 350,
    altMeasure: '1¾ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 387, proteinG: 0, carbsG: 100, fatG: 0, saturatedFatG: 0, sugarG: 99.8, fibreG: 0, sodiumMg: 1},
  },
  {
    id: 'cake-baking-powder',
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
    name: 'Neutral vegetable oil',
    amount: 120,
    unit: 'ml',
    metricGrams: 110,
    altMeasure: '½ cup',
    notes: 'Sunflower, canola, or light avocado oil keeps layers tender even chilled',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 884, proteinG: 0, carbsG: 0, fatG: 100, saturatedFatG: 13.0, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
  {
    id: 'cake-butter',
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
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
    group: 'Chocolate Cake Layers',
    name: 'Hot freshly brewed coffee (or hot water)',
    amount: 240,
    unit: 'ml',
    metricGrams: 240,
    altMeasure: '1 cup',
    notes: 'Amplifies cocoa depth without making the cake taste like coffee',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 1, proteinG: 0.1, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 2},
  },

  // B. Chocolate Fudge Filling & Frosting
  {
    id: 'frosting-chocolate',
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Dark bittersweet chocolate (60–70% cacao, chopped)',
    amount: 225,
    unit: 'g',
    metricGrams: 225,
    altMeasure: '1⅓ cups chopped',
    notes: 'Melted gently and cooled to lukewarm before beating',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'frosting-butter',
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Unsalted butter (softened)',
    amount: 170,
    unit: 'g',
    metricGrams: 170,
    altMeasure: '¾ cup (1½ sticks)',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'frosting-cocoa',
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Unsweetened cocoa powder (sifted)',
    amount: 45,
    unit: 'g',
    metricGrams: 45,
    altMeasure: '½ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'frosting-powdered-sugar',
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 260,
    unit: 'g',
    metricGrams: 260,
    altMeasure: '2 cups + 2 tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'frosting-cream',
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Heavy whipping cream (room temperature)',
    amount: 90,
    unit: 'ml',
    metricGrams: 90,
    altMeasure: '6 tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.8, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },
  {
    id: 'frosting-vanilla',
    group: 'Chocolate Fudge Filling & Frosting',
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
    group: 'Chocolate Fudge Filling & Frosting',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1,
    altMeasure: '1 g pinch',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },

  // C. Glossy Chocolate Ganache (1:1 ratio)
  {
    id: 'ganache-chocolate',
    group: 'Glossy Chocolate Ganache',
    name: 'Dark bittersweet chocolate (60–70% cacao, finely chopped)',
    amount: 150,
    unit: 'g',
    metricGrams: 150,
    altMeasure: 'scant 1 cup finely chopped',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'ganache-cream',
    group: 'Glossy Chocolate Ganache',
    name: 'Heavy whipping cream (35–36% fat)',
    amount: 150,
    unit: 'ml',
    metricGrams: 150,
    altMeasure: '⅔ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.8, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },

  // D. Optional Decoration
  {
    id: 'garnish-curls',
    group: 'Optional Decoration',
    name: 'Dark chocolate curls or shavings',
    amount: 30,
    unit: 'g',
    metricGrams: 30,
    altMeasure: '¼ cup (optional)',
    notes: 'Excluded from base nutrition calculation below',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

/**
 * Ingredient-specific standard US cup (240 ml) baking density reference values.
 */
export const FUDGE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 280, note: 'Spooned lightly and levelled'},
  {id: 'granulated-sugar', label: 'Granulated sugar', gramsPerCup: 200, defaultGrams: 350, note: 'Standard white caster/granulated'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 260, note: 'Unsifted; fluff before measuring'},
  {id: 'brown-sugar', label: 'Brown sugar (packed)', gramsPerCup: 213, defaultGrams: 100, note: 'Firmly packed into cup'},
  {id: 'cocoa', label: 'Unsweetened cocoa powder', gramsPerCup: 85, defaultGrams: 85, note: 'Spooned and levelled gently'},
  {id: 'butter', label: 'Butter', gramsPerCup: 227, defaultGrams: 170, note: '1 stick = 113.5 g = ½ cup'},
  {id: 'milk', label: 'Whole milk', gramsPerCup: 245, defaultGrams: 245, note: 'Liquid density ~1.02 g/ml'},
  {id: 'heavy-cream', label: 'Heavy whipping cream', gramsPerCup: 238, defaultGrams: 150, note: '35–36% milkfat cream'},
  {id: 'oil', label: 'Vegetable oil', gramsPerCup: 218, defaultGrams: 110, note: 'Neutral liquid oil ~0.91 g/ml'},
  {id: 'chocolate', label: 'Chocolate chips / chopped chocolate', gramsPerCup: 170, defaultGrams: 225, note: 'Varies slightly by chip/chop size'},
  {id: 'water', label: 'Water (or brewed coffee)', gramsPerCup: 240, defaultGrams: 240, note: 'Exact 1 ml = 1 g baseline'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'bowl' | 'scale' | 'utensils' | 'circle' | 'sparkles';
}

export const FUDGE_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Oven (175°C / 350°F)',
    detail: 'Preheat fully with the rack placed in the middle for even rising across all three pans.',
    iconKey: 'flame',
  },
  {
    name: 'Three 8-inch (20 cm) Round Cake Pans',
    detail: 'Light-coloured or non-stick straight-sided pans lined with parchment circles for clean release.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    detail: 'Weighing flour, cocoa, and chocolate guarantees soft, consistent layers every bake.',
    iconKey: 'scale',
  },
  {
    name: 'Mixing Bowls & Whisk / Hand Mixer',
    detail: 'One large bowl for the cake batter and a medium stainless bowl for whipping silky fudge frosting.',
    iconKey: 'bowl',
  },
  {
    name: 'Small Saucepan & Heatproof Jug',
    detail: 'For gently heating heavy cream and pouring mirror-glossy dark chocolate ganache cleanly.',
    iconKey: 'utensils',
  },
  {
    name: 'Cooling Rack, Offset Spatula & Cake Knife',
    detail: 'Supports airflow while cooling layers and gives clean frosting sides and neat slices.',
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

export const FUDGE_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Prep Oven, Pans & Room-Temperature Ingredients',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack positioned in the centre. Grease three 8-inch (20 cm) round cake pans lightly with butter or oil, line the bottoms with fitted parchment circles, and dust lightly with cocoa powder so the dark edges release cleanly without white flour residue. Measure out all ingredients and ensure eggs, whole milk, softened butter, and frosting cream are at room temperature.',
    durationHint: '8 min',
    image: FUDGE_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of all measured Best Chocolate Fudge Cake ingredients arranged neatly on white Carrara marble before mixing',
    imageCaption: 'All measured cake, fudge frosting, and ganache ingredients prepped at room temperature.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Dry Mix',
    title: 'Sift & Whisk the Dry Ingredients',
    instruction:
      'In a large mixing bowl, sift together the all-purpose flour (280 g), unsweetened cocoa powder (85 g), baking powder (2 tsp), and baking soda (1½ tsp) to eliminate every cocoa lump. Add the granulated sugar (350 g) and fine sea salt (1 tsp), then whisk thoroughly for 30 seconds until evenly blended.',
    durationHint: '3 min',
    image: FUDGE_CAKE_IMAGES.dryMix,
    imageAlt:
      'Whisking sifted all-purpose flour, unsweetened cocoa powder, sugar, and leaveners together in a clear glass bowl beside a fine-mesh sieve on white marble',
    imageCaption: 'Sifting and whisking flour, cocoa powder, sugar, and leaveners until uniform.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Batter',
    title: 'Combine Wet Ingredients & Bloom with Hot Coffee',
    instruction:
      'In a medium bowl or jug, whisk together the room-temperature eggs, whole milk, neutral vegetable oil, melted slightly cooled butter, and vanilla extract until glossy and smooth. Pour the wet mixture into the dry ingredients and whisk gently until just combined. Slowly stream in the hot freshly brewed coffee (or hot water) and whisk smoothly until you have a uniform, silky, pourable chocolate batter—do not overmix.',
    durationHint: '4 min',
    tip: 'The batter will look noticeably thinner than vanilla sponge batter. That fluidity is the secret to ultra-soft, velvety fudge layers.',
    image: FUDGE_CAKE_IMAGES.wetBatter,
    imageAlt:
      'Pouring steaming hot brewed coffee from a ceramic cup into glossy dark chocolate cake batter while whisking in a clear glass bowl',
    imageCaption: 'Streaming hot brewed coffee into the chocolate batter to bloom the cocoa for deep richness.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Pan Fill',
    title: 'Divide Batter Evenly & Tap Out Air Bubbles',
    instruction:
      'Divide the glossy chocolate batter evenly between the three prepared 8-inch round cake pans (about 480–490 g per pan if using a kitchen scale). Lightly tap each pan twice on the countertop to release trapped large air bubbles so the layers bake flat and fine-crumbed.',
    durationHint: '3 min',
    image: FUDGE_CAKE_IMAGES.batterPans,
    imageAlt:
      'Smooth glossy dark chocolate cake batter poured from a clear glass mixing bowl evenly into three 8-inch dark grey round cake pans lined with parchment paper',
    imageCaption: 'Evenly dividing the thin, glossy chocolate batter between three parchment-lined 8-inch pans.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Bake',
    title: 'Bake Until Springy & Check Doneness',
    instruction:
      'Bake all three pans on the centre rack at 175°C (350°F) for 26–30 minutes (rotate pans halfway if your oven heats unevenly). Check doneness by inserting a wooden skewer into the centre of each cake: it should come out clean or with a few moist fudgy crumbs—never wet batter—and the top should spring back gently when pressed.',
    durationHint: '26–30 min',
    tip: 'Start checking at 25 minutes. Even 3 extra minutes of overbaking can turn a fudgy chocolate sponge noticeably dry.',
    image: FUDGE_CAKE_IMAGES.bakeCheck,
    imageAlt:
      'Testing a freshly baked dark chocolate cake layer in an 8-inch round dark grey pan with a wooden toothpick showing tiny moist chocolate crumbs',
    imageCaption: 'Pull the pans as soon as a skewer returns with a few moist crumbs and no wet batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Cool',
    title: 'Cool Cake Layers Completely Before Frosting',
    instruction:
      'Set the baked pans on a wire cooling rack for 12–15 minutes until comfortable to handle. Run a thin butter knife around each edge, invert gently onto the cooling rack, peel away the parchment circles, and allow the layers to cool completely to room temperature (about 45–60 minutes) before filling or frosting so the butter-rich fudge never melts.',
    durationHint: '60 min cool',
    image: FUDGE_CAKE_IMAGES.coolingRack,
    imageAlt:
      'Three freshly baked dark chocolate 8-inch round cake layers cooling side by side on a black wire rack with parchment circles peeled off nearby',
    imageCaption: 'Cooling all three dark chocolate sponge layers completely on a wire rack before assembly.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Fudge Frosting',
    title: 'Prepare & Whip the Chocolate Fudge Filling',
    instruction:
      'Melt the chopped dark chocolate (225 g) gently in a heatproof bowl over barely simmering water (or in 20-second microwave bursts, stirring each time), then cool until lukewarm. Beat the softened unsalted butter (170 g) in a stainless bowl for 2 minutes until creamy. Sift in cocoa powder (45 g) and powdered sugar (260 g), alternating with heavy cream (90 ml), vanilla extract (1 tsp), and a pinch of salt. Fold in the cooled melted chocolate and whip for 1–2 minutes until thick, satin-glossy, and luxuriously spreadable.',
    durationHint: '10 min',
    image: FUDGE_CAKE_IMAGES.fudgeFilling,
    imageAlt:
      'Close-up of thick velvety dark chocolate fudge frosting lifted on a silicone spatula inside a stainless steel mixing bowl showing smooth satin ribbons',
    imageCaption: 'Rich dark chocolate fudge frosting whipped to a silky, spreadable satin-gloss consistency.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Ganache',
    title: 'Make & Cool the 1:1 Glossy Chocolate Ganache',
    instruction:
      'Place the finely chopped dark chocolate (150 g) into a clean heatproof jug or bowl. Warm the heavy cream (150 ml) in a small saucepan over medium-low heat until tiny bubbles just form around the edges—do not boil. Pour the hot cream directly over the chocolate, let it sit undisturbed for 2 minutes, then stir slowly from the centre outward until completely smooth and mirror-glossy. Cool at room temperature for 15–20 minutes until thickened enough to coat a spoon and drip gently down chilled sides.',
    durationHint: '20 min rest',
    tip: 'Stir gently with a spatula rather than whisking vigorously to avoid trapping tiny air bubbles in your glossy ganache.',
    image: FUDGE_CAKE_IMAGES.ganacheStir,
    imageAlt:
      'Steaming hot heavy cream poured from a brushed stainless saucepan over finely chopped dark chocolate in a clear heatproof glass jug',
    imageCaption: 'Pouring steaming heavy cream over finely chopped dark chocolate to form silky 1:1 ganache.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Assemble',
    title: 'Stack, Fill & Crumb-Coat the Layers',
    instruction:
      'Place the first completely cooled chocolate layer on a white ceramic pedestal stand or cake board. Spread a generous even layer of chocolate fudge frosting (about ¾ cup) across the top using an offset spatula. Place the second layer upside-down for a level finish, add another generous layer of fudge filling, and top with the final layer. Apply a smooth coat of the remaining fudge frosting over the top and sides, then chill the assembled cake in the refrigerator for 25–30 minutes so the coating firms cleanly before pouring ganache.',
    durationHint: '35 min (incl. chill)',
    image: FUDGE_CAKE_IMAGES.stackFrost,
    imageAlt:
      'Spreading rich dark chocolate fudge frosting evenly across the first cooled dark chocolate cake layer on a white ceramic pedestal stand using an offset spatula',
    imageCaption: 'Spreading thick velvety fudge frosting between cooled layers before chilling and glazing.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Ganache Pour',
    title: 'Pour the Glossy Chocolate Ganache',
    instruction:
      'Remove the chilled, fudge-coated cake from the refrigerator. Slowly pour the cooled, fluid-thick ganache from a spouted jug over the top centre of the cake. Use a clean offset spatula to nudge it lightly toward the rim so glossy drips cascade gracefully down the cold dark sides without running all the way onto the pedestal.',
    durationHint: '5 min',
    image: FUDGE_CAKE_IMAGES.ganachePour,
    imageAlt:
      'Mirror-glossy melted dark chocolate ganache being slowly poured from a spouted glass jug onto a chilled three-layer chocolate fudge cake on a white ceramic pedestal stand',
    imageCaption: 'Pouring cooled 1:1 dark chocolate ganache over the chilled fudge-coated cake for natural glossy drips.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Decorate',
    title: 'Finish with Dark Chocolate Curls & Rest',
    instruction:
      'While the top ganache is still slightly tacky, arrange optional dark chocolate curls or crisp shavings neatly across the crown (using a vegetable peeler along a slightly warmed dark chocolate bar makes effortless curls). Allow the ganache to set at cool room temperature or chilled for 20 minutes before slicing.',
    durationHint: '20 min set',
  },
  {
    stepNumber: 12,
    stageLabel: 'Serve',
    title: 'Slice Cleanly & Serve at Its Best',
    instruction:
      'For bakery-clean slices showing every moist sponge and fudge ribbon, dip a long thin knife into hot water and wipe it completely dry between every single cut. Serve slightly cool or softened for 15–20 minutes at room temperature so the fudge filling turns silky on the fork.',
    durationHint: 'Serve',
    image: FUDGE_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Freshly cut slice of three-layer dark chocolate fudge cake on a white ceramic plate beside a silver fork revealing soft moist crumb, velvety fudge layers, glossy ganache, and chocolate curls',
    imageCaption: 'Soft, moist dark chocolate crumb layered with velvety fudge filling and glossy ganache.',
  },
];

export const FUDGE_CAKE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Use Both Oil and Melted Butter',
    detail:
      'All-butter chocolate cakes firm up significantly when refrigerated; combining oil with melted butter delivers classic buttery cocoa flavour while staying tender and soft straight from cool storage.',
  },
  {
    title: 'Hot Coffee Blooms Cocoa Powder',
    detail:
      'Adding freshly brewed hot coffee releases fat-soluble cocoa compounds for deeper fudge richness without leaving a coffee flavour. Swap equal hot water if you prefer zero caffeine.',
  },
  {
    title: 'Never Rush Cooling Before Assembly',
    detail:
      'Even faintly warm cake layers soften butter-based fudge frosting and cause layers to slip. Chill the frosted cake 25–30 minutes before pouring ganache for crisp, picture-perfect drips.',
  },
  {
    title: 'Do Not Boil Ganache Cream',
    detail:
      'Overheated cream splits cocoa butter and creates a greasy, grainy ganache. Stop heating the moment tiny simmer bubbles ring the saucepan edge.',
  },
];

export const FUDGE_CAKE_STORAGE_NOTE =
  'Food Safety vs. Best Quality: Because both the chocolate fudge frosting and ganache contain fresh dairy (heavy cream and butter), this frosted cake must NOT sit out at room temperature longer than 2 hours. Keep it refrigerated for food safety; for peak silky texture, bring individual slices to cool room temperature 15–20 minutes before serving.';

export const FUDGE_CAKE_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Room Temperature',
    duration: 'Up to 2 hours (serving)',
    detail:
      'Only for short serving windows. Unfrosted cooled cake layers wrapped tightly in plastic wrap keep safely at cool room temperature up to 2 days before assembly.',
  },
  {
    method: 'Refrigerator (Frosted)',
    duration: '4–5 days',
    detail:
      'Store inside a covered airtight cake dome (or press plastic wrap gently onto cut interior faces) to prevent the sponge from drying out or absorbing fridge odours.',
  },
  {
    method: 'Freezer',
    duration: 'Up to 2 months',
    detail:
      'Wrap cooled unfrosted layers individually (or chill-set cut slices until firm), wrap tightly in plastic wrap plus foil, and seal in a freezer bag.',
  },
  {
    method: 'Thawing & Serving',
    duration: 'Overnight in fridge',
    detail:
      'Move frozen layers or slices into the refrigerator overnight to thaw gently without condensation, then rest at cool room temperature 15–20 minutes before serving.',
  },
];

export const FUDGE_CAKE_FROSTING_GUIDE = {
  mainTitle: 'Frosting, Ganache & Final Decoration',
  summary:
    'The signature luxury of Best Chocolate Fudge Cake comes from pairing two complementary chocolate finishes: a thick, satin-smooth fudge frosting between every layer and around the sides, topped by a mirror-glossy 1:1 dark chocolate ganache drip.',
  fudgeFilling: {
    title: 'Chocolate Fudge Filling & Outer Coat',
    points: [
      'Use 60–70% dark bittersweet chocolate melted gently and cooled to lukewarm so it blends smoothly without melting the butter.',
      'Sift both cocoa powder (45 g) and powdered sugar (260 g) before mixing to guarantee a silky, lump-free finish.',
      'Target consistency: holds soft ribbons and peaks on a spatula and spreads cleanly without tearing tender chocolate crumbs.',
      'If frosting feels too soft in a warm kitchen, chill 10 minutes and re-whip gently; if too firm, beat in 1 tsp warm cream at a time.',
    ],
  },
  ganache: {
    title: 'Mirror-Glossy 1:1 Chocolate Ganache',
    points: [
      'Exact ratio: 150 g finely chopped 60–70% dark chocolate to 150 ml heavy whipping cream (35–36% fat).',
      'Heat cream only until barely steaming with fine edge bubbles, pour over chocolate, wait 2 minutes undisturbed, then stir gently from the centre outward.',
      'Cool 15–20 minutes to roughly lukewarm body temperature so it flows smoothly without melting the chilled fudge coat underneath.',
      'Pour slowly onto a chilled frosted cake for clean, rounded drips—and wipe off any stray air bubbles gently with the flat of a spatula.',
    ],
  },
  decorationIdeas: [
    'Delicate dark chocolate curls shaved with a vegetable peeler from a slightly warmed chocolate bar.',
    'Fine dust of unsweetened Dutch-process cocoa powder across the set crown.',
    'Minimalist mirror-smooth ganache swirl with tiny dark chocolate shards along the rim.',
    'Leave a refined, uncluttered top so the glossy drip and moist cut layers remain the star.',
  ],
};

export const FUDGE_CAKE_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'What makes chocolate fudge cake different from regular chocolate cake?',
    answer:
      'Chocolate fudge cake uses a richer proportion of cocoa powder, melted chocolate (in the frosting and ganache), and both oil and butter plus hot liquid to bloom the cocoa. The result is a deeper, darker chocolate flavour and a softer, denser, melt-in-the-mouth crumb than a lighter fluffy sponge.',
  },
  {
    question: 'How do you keep chocolate fudge cake soft and moist?',
    answer:
      'Combine neutral oil with melted butter, avoid overmixing the batter, remove the layers from the oven the moment a skewer shows a few moist crumbs (never overbake), and wrap cooled layers tightly if making ahead. Letting slices rest 15–20 minutes before eating keeps the texture velvety.',
  },
  {
    question: 'Can chocolate fudge cake be made ahead of time?',
    answer:
      'Yes—in fact, the flavour deepens overnight. You can bake the cake layers 1–2 days ahead, wrap tightly once cooled, and refrigerate (or freeze up to 2 months). You can also fully assemble, frost, and ganache the cake 24 hours before serving; store covered in the refrigerator.',
  },
  {
    question: 'How do you get a smooth and glossy chocolate ganache?',
    answer:
      'Finely chop good-quality 60–70% dark chocolate, pour steaming (never boiling) 35–36% heavy cream over it, wait 2 full minutes untouched, and stir slowly from the centre outward with a spatula rather than a whisk to prevent air bubbles and cocoa-butter separation.',
  },
  {
    question: 'How should chocolate fudge cake be stored?',
    answer:
      'Because both the chocolate fudge frosting and ganache contain fresh heavy cream and butter, keep the frosted cake covered in the refrigerator for 4–5 days (do not leave out longer than 2 hours). Cover exposed cut faces gently to lock in moisture, and soften slices 15–20 minutes before serving.',
  },
];

/**
 * Valid existing CRAVE & COOK articles + catalog recipes.
 */
export const FUDGE_RELATED_RECIPES: Array<{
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
    title: 'German Chocolate Cake Recipe – Moist Chocolate Cake with Coconut Pecan Frosting',
    to: '/recipes/category/cakes-baking/chocolate-cakes/german-chocolate-cake',
    image: '/src/assets/images/german_choc_cake_hero_1798030087033.jpg',
    imageAlt: 'Three-layer homemade German Chocolate Cake topped with golden coconut-pecan frosting',
    summary:
      'Soft American chocolate layers stacked with cooked golden coconut-pecan frosting, 1–20 scaling, and full prep photos.',
    prepMinutes: 30,
    cookMinutes: 32,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    imageAlt: 'Easy Homemade Eggless Chocolate Cake richly frosted and sliced on a pedestal stand',
    summary:
      'Ultra-soft two-bowl eggless chocolate sponge with step-by-step photos, serving scaler, and buttercream/ganache guides.',
    prepMinutes: 15,
    cookMinutes: 35,
    badge: 'Chocolate Cakes',
  },
];

export const FUDGE_RELATED_RECIPE_SLUGS: string[] = [
  'classic-black-forest-cake',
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
 * Calculates USDA-baseline ingredient-derived nutrition estimates for the base
 * 3-layer Best Chocolate Fudge Cake WITH chocolate fudge frosting AND 1:1 ganache.
 * Scalable across 1–20 servings (default 12).
 */
export function calculateFudgeCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    FUDGE_CAKE_META.minServings,
    Math.min(
      FUDGE_CAKE_META.maxServings,
      Math.round(servings) || FUDGE_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / FUDGE_CAKE_META.baseServings;

  const baseTotals = FUDGE_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / FUDGE_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / FUDGE_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / FUDGE_CAKE_META.baseServings),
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

export function formatFudgeScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatFudgeCupFraction(cups: number): string {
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
