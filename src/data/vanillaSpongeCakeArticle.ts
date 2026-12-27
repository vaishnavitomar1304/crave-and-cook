export const VANILLA_SPONGE_SLUG = 'best-vanilla-sponge-cake-recipe';
export const VANILLA_SPONGE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe';

export const VANILLA_SPONGE_IMAGES = {
  hero: '/src/assets/images/vanilla-sponge-cake-hero.jpg',
  ingredients: '/src/assets/images/vanilla-sponge-cake-step-01-ingredients.jpg',
  preparePan: '/src/assets/images/vanilla-sponge-cake-step-02-prepare-pan.jpg',
  ribbonEggs: '/src/assets/images/vanilla-sponge-cake-step-03-ribbon-eggs.jpg',
  foldFlour: '/src/assets/images/vanilla-sponge-cake-step-04-fold-flour.jpg',
  temperMilk: '/src/assets/images/vanilla-sponge-cake-step-05-temper-milk.jpg',
  fillPan: '/src/assets/images/vanilla-sponge-cake-step-06-fill-pan.jpg',
  bakingOven: '/src/assets/images/vanilla-sponge-cake-step-07-baking-oven.jpg',
  coolingSponge: '/src/assets/images/vanilla-sponge-cake-step-08-cooling-sponge.jpg',
} as const;

export const VANILLA_SPONGE_META = {
  title: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
  seoTitle: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
  metaDescription:
    'Make a classic homemade Vanilla Sponge Cake that bakes up light, airy, soft, and fluffy using the whipped whole-egg ribbon method with warm milk, melted butter, and pure vanilla. Includes exact grams and cups, 1–20 serving and nutrition calculators, step-by-step folding guidance, cooling tips, storage advice, and 5 FAQs.',
  shortSummary:
    'A classic homemade vanilla sponge cake built on whipped whole eggs at ribbon stage, cake-soft flour and cornstarch, and gently tempered warm milk and butter for a feather-light, airy, fluffy golden crumb.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Vanilla and Sponge Cakes',
  subcategorySlug: 'vanilla-and-sponge-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 20,
  cookMinutes: 32,
  coolMinutes: 45,
  totalActiveMinutes: 20,
  totalMinutes: 97,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'One deep 8-inch (20 cm) round cake pan (3 inches / 7.5 cm deep)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'International Classic Baking',
  dietaryLabel: 'Vegetarian · Classic Whipped Sponge',
  tags: [
    'Vanilla Sponge Cake',
    'Light & Airy',
    'Fluffy Crumb',
    'Whipped Egg Method',
    'Classic Homemade',
  ],
  keywords: [
    'vanilla sponge cake recipe',
    'best vanilla sponge cake recipe',
    'light and fluffy vanilla sponge cake',
    'easy vanilla sponge cake',
    'classic vanilla sponge cake',
    'homemade vanilla sponge cake',
    'soft and airy vanilla cake',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const VANILLA_SPONGE_QUICK_JUMP: QuickJumpItem[] = [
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

export type VanillaSpongeIngredientGroup =
  | 'Whipped Egg Base'
  | 'Sifted Dry Ingredients'
  | 'Warm Milk, Butter & Vanilla'
  | 'Optional Simple Finishes';

export interface VanillaSpongeIngredient {
  id: string;
  group: VanillaSpongeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const VANILLA_SPONGE_INGREDIENTS: VanillaSpongeIngredient[] = [
  {
    id: 'vs-eggs',
    group: 'Whipped Egg Base',
    name: 'Large eggs (room temperature, ~50 g each shelled)',
    amount: 4,
    unit: 'eggs',
    altMeasure: '200 g shelled weight',
    metricGrams: 200,
    notes: 'Warm eggs whip faster and trap significantly more stable air than cold eggs.',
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
    id: 'vs-sugar',
    group: 'Whipped Egg Base',
    name: 'Granulated white sugar (or caster / superfine sugar)',
    amount: 165,
    unit: 'g',
    altMeasure: '¾ cup + 1 tbsp',
    metricGrams: 165,
    notes: 'Stabilises the whipped egg foam and keeps the sponge crumb moist and tender.',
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
    id: 'vs-flour',
    group: 'Sifted Dry Ingredients',
    name: 'All-purpose flour / plain flour (spooned and levelled)',
    amount: 160,
    unit: 'g',
    altMeasure: '1¼ cups + 1 tbsp',
    metricGrams: 160,
    notes: 'Weighing flour prevents a heavy, dry sponge caused by packed measuring cups.',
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
    id: 'vs-cornstarch',
    group: 'Sifted Dry Ingredients',
    name: 'Cornstarch / cornflour',
    amount: 20,
    unit: 'g',
    altMeasure: '2 tbsp + 1 tsp',
    metricGrams: 20,
    notes: 'Softens gluten formation to create a delicate, cake-flour-like fluffy crumb.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 381,
      proteinG: 0.3,
      carbsG: 91.3,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0.9,
      sodiumMg: 9,
    },
  },
  {
    id: 'vs-baking-powder',
    group: 'Sifted Dry Ingredients',
    name: 'Baking powder (fresh, double-acting)',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '6 g',
    metricGrams: 6,
    notes: 'Supports the whipped egg foam for a reliable, even rise in home ovens.',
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
    id: 'vs-salt',
    group: 'Sifted Dry Ingredients',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.5 g',
    metricGrams: 1.5,
    notes: 'Sharpens pure vanilla aroma and balances sweetness cleanly.',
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
    id: 'vs-milk',
    group: 'Warm Milk, Butter & Vanilla',
    name: 'Whole milk (warmed with the butter)',
    amount: 90,
    unit: 'ml',
    altMeasure: '⅜ cup (6 tbsp)',
    metricGrams: 93,
    notes: 'Warm milk blends effortlessly into aerated batter without making the sponge dense.',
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
    id: 'vs-butter',
    group: 'Warm Milk, Butter & Vanilla',
    name: 'Unsalted butter (melted into the warm milk)',
    amount: 45,
    unit: 'g',
    altMeasure: '3 tbsp (1½ oz)',
    metricGrams: 45,
    notes: 'Adds gentle dairy richness and softness without weighing down the airy foam.',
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
    id: 'vs-vanilla',
    group: 'Warm Milk, Butter & Vanilla',
    name: 'Pure vanilla extract (or vanilla bean paste)',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Use pure vanilla extract or bean paste so clean vanilla aroma defines the sponge.',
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
    id: 'vs-opt-powdered-sugar',
    group: 'Optional Simple Finishes',
    name: 'Optional: Powdered / icing sugar for light dusting',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '~8 g',
    metricGrams: 8,
    notes: 'A feather-light dusting lets the pure golden vanilla sponge stay centre stage.',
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
    id: 'vs-opt-cream-berries',
    group: 'Optional Simple Finishes',
    name: 'Optional: Lightly whipped vanilla cream & fresh berries on the side',
    amount: 120,
    unit: 'g',
    altMeasure: '½ cup whipped cream + berries',
    metricGrams: 120,
    notes: 'Serve alongside slices or sandwich between split halves for an afternoon tea cake.',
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

export const VANILLA_SPONGE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose / Plain Flour',
    gramsPerCup: 125,
    defaultGrams: 160,
    note: 'Spooned lightly and levelled—packing flour directly from the bag makes sponge cake dense.',
  },
  {
    id: 'cornstarch',
    label: 'Cornstarch / Cornflour',
    gramsPerCup: 128,
    defaultGrams: 20,
    note: '1 level US tablespoon of cornstarch weighs approximately 8 g.',
  },
  {
    id: 'sugar',
    label: 'Granulated / Caster Sugar',
    gramsPerCup: 200,
    defaultGrams: 165,
    note: 'Caster or superfine sugar dissolves slightly faster when whipping whole eggs.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 93,
    note: '90 ml whole milk equals ⅜ cup (6 US tbsp) and weighs roughly 93 g.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    defaultGrams: 45,
    note: '3 US tablespoons of unsalted butter weigh approximately 43–45 g.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (optional)',
    gramsPerCup: 120,
    defaultGrams: 15,
    note: 'Sift lightly over the completely cooled sponge just before serving.',
  },
  {
    id: 'heavy-cream',
    label: 'Heavy / Whipping Cream (optional)',
    gramsPerCup: 238,
    defaultGrams: 120,
    note: 'Optional lightly sweetened whipped cream for serving or sandwiching split layers.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const VANILLA_SPONGE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Preheated Oven',
    detail: '175°C (350°F), centre rack with steady conventional heat.',
    iconKey: 'flame',
  },
  {
    name: 'Deep 8-Inch Round Cake Pan',
    detail: '20 cm pan (3 in / 7.5 cm deep) lined on the bottom with parchment.',
    iconKey: 'circle',
  },
  {
    name: 'Electric Hand or Stand Mixer',
    detail: 'Whips whole eggs and sugar to a tripled, glossy ribbon stage.',
    iconKey: 'sparkles',
  },
  {
    name: 'Large & Small Mixing Bowls',
    detail: 'One large bowl for egg foam, one small heatproof bowl for warm milk and butter.',
    iconKey: 'bowl',
  },
  {
    name: 'Fine-Mesh Sieve',
    detail: 'Aerates flour, cornstarch, and baking powder so they fold in without lumps.',
    iconKey: 'utensils',
  },
  {
    name: 'Wide Flexible Silicone Spatula',
    detail: 'Cuts cleanly down the centre and sweeps around the bowl without deflating air.',
    iconKey: 'utensils',
  },
  {
    name: 'Digital Kitchen Scale',
    detail: 'Ensures accurate flour-to-egg balance for a consistently airy sponge.',
    iconKey: 'scale',
  },
  {
    name: 'Wire Cooling Rack & Wooden Skewer',
    detail: 'Checks doneness cleanly and circulates air under the sponge as it cools.',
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

export const VANILLA_SPONGE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Temperature',
    title: 'Preheat the Oven and Bring Ingredients to Room Temperature',
    instruction:
      'Position an oven rack in the centre and preheat your oven to 175°C (350°F; 160°C fan-forced). Bring 4 large eggs to warm room temperature (if straight from the refrigerator, rest the whole eggs in a bowl of warm—not hot—tap water for 8 minutes). Measure granulated sugar (165 g), all-purpose flour (160 g), cornstarch (20 g), baking powder (1½ tsp), fine sea salt (¼ tsp), whole milk (90 ml), unsalted butter (45 g), and pure vanilla extract (2 tsp).',
    durationHint: '6 min',
    tip: 'Room-temperature eggs whip to nearly double the foam volume of cold eggs, which is the foundation of an airy vanilla sponge.',
    image: VANILLA_SPONGE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of classic Vanilla Sponge Cake ingredients arranged around one parchment-lined deep 8-inch silver cake pan including four brown eggs, sugar, flour, cornstarch, baking powder, salt, whole milk, butter cubes, pure vanilla extract, vanilla bean pod, whisk, and sieve on sunlit limestone',
    imageCaption: 'Having every ingredient measured before whipping lets the aerated batter reach the oven immediately.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pan',
    title: 'Line the Bottom of the 8-Inch Pan (Leave Sides Clean)',
    instruction:
      'Cut a neat circle of baking parchment to fit the base of one deep 8-inch (20 cm) round cake pan (3 inches deep) and press it flat onto the bottom. Leave the vertical inner walls ungreased—or line them with a tall parchment strip—so the airy sponge batter can cling lightly to the sides as it climbs rather than slipping downward.',
    durationHint: '2 min',
    tip: 'Prefer a two-layer sandwich sponge? Divide the finished batter evenly between two bottom-lined 8-inch pans and shorten the bake time to 18–22 minutes.',
    image: VANILLA_SPONGE_IMAGES.preparePan,
    imageAlt:
      'Home baker pressing a neatly cut white circle of baking parchment flat onto the bottom of one deep brushed-silver 8-inch round cake pan while leaving the smooth inner sides clean and ungreased beside scissors, parchment roll, and oat-stripe towel on sunlit limestone',
    imageCaption: 'Lining only the base lets the whipped sponge grip the clean pan sides as it rises tall.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Incorporate Air',
    title: 'Whip Eggs and Sugar to the Glossy Ribbon Stage',
    instruction:
      'Crack the 4 room-temperature eggs into a clean, completely grease-free large mixing bowl and add all 165 g of granulated sugar. Beat with an electric hand mixer (or stand mixer with whisk attachment) on medium-high speed for 5–6 minutes until the mixture triples in volume, turns pale ivory-cream, and holds a thick trail on the surface for 3–4 seconds when you lift the beaters (the ribbon stage). Drop the mixer to its lowest speed and beat for 45–60 seconds to refine large uneven bubbles into a fine, silky micro-foam.',
    durationHint: '6 min',
    tip: 'That final 1 minute on low speed is a classic bakery technique that removes giant air tunnels while keeping the sponge tall and velvety.',
    image: VANILLA_SPONGE_IMAGES.ribbonEggs,
    imageAlt:
      'Home baker lifting electric mixer beaters over a clear glass mixing bowl of pale ivory whipped whole eggs and sugar falling in a thick slow-dissolving ribbon trail on sunlit limestone',
    imageCaption: 'Look for a thick, glossy ribbon that rests clearly on top of the pale foam for 3–4 seconds.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Gentle Folding',
    title: 'Sift and Gently Fold in the Dry Ingredients',
    instruction:
      'Whisk all-purpose flour (160 g), cornstarch (20 g), baking powder (1½ tsp), and fine sea salt (¼ tsp) together in a separate bowl. Sift half of this dry mixture directly over the whipped egg foam. Using a wide flexible silicone spatula, cut straight down through the centre, sweep along the bottom and up the side, and turn the bowl a quarter turn (the J-fold). Repeat calmly until almost blended, then sift and fold in the second half just until no dry flour pockets remain.',
    durationHint: '2 min',
    tip: 'Never stir vigorously in tight circles or beat with the electric mixer after adding flour—calm, wide folding preserves trapped air and prevents tough gluten.',
    image: VANILLA_SPONGE_IMAGES.foldFlour,
    imageAlt:
      'Home baker gently folding sifted flour and cornstarch into pale voluminous whipped egg foam inside a clear glass bowl using a wide silicone spatula beside a fine-mesh sieve on sunlit limestone',
    imageCaption: 'Sifting directly over the foam in two calm additions prevents flour clumps from sinking.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Temper & Emulsify',
    title: 'Warm the Milk and Butter, Temper, and Fold Smoothly',
    instruction:
      'Heat whole milk (90 ml) and unsalted butter (45 g) gently in a small saucepan or microwave-safe bowl just until the butter melts and the mixture feels pleasantly warm (~50°C / 120°F, never boiling), then stir in pure vanilla extract (2 tsp). Scoop roughly ¾ cup (about 2 generous spatula-fuls) of your airy batter into the warm milk-butter bowl and whisk gently until smooth and lightened. Pour this tempered mixture slowly down the inner wall of the main bowl and make 8–10 gentle sweeping folds until the batter looks completely uniform and glossy.',
    durationHint: '3 min',
    tip: 'Tempering a scoop of batter into the warm milk and butter matches their densities so the melted butter blends evenly without sinking to the bottom and deflating your sponge.',
    image: VANILLA_SPONGE_IMAGES.temperMilk,
    imageAlt:
      'Home baker pouring tempered warm milk, melted butter, and vanilla batter smoothly down the inside wall of a large clear glass bowl of fluffy pale yellow vanilla sponge batter while holding a silicone spatula',
    imageCaption: 'Pouring the lightened milk-butter blend down the bowl wall keeps the airy sponge foam lifted.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Fill Pan',
    title: 'Transfer Batter Immediately and Release Oversized Pockets',
    instruction:
      'Pour the finished airy batter steadily into your prepared 8-inch pan from a low height so it folds neatly into ribbons without knocking out foam. Smooth the surface very gently with a spatula, draw a wooden skewer in one calm spiral through the batter to burst oversized air bubbles, and tap the pan twice lightly against the countertop.',
    durationHint: '1 min',
    image: VANILLA_SPONGE_IMAGES.fillPan,
    imageAlt:
      'Home baker pouring silky pale ivory-yellow airy vanilla sponge batter in smooth ribbons from a clear glass bowl into a parchment-lined deep brushed-silver 8-inch round cake pan using a silicone spatula beside a wooden bamboo skewer on sunlit limestone',
    imageCaption: 'Pouring in smooth ribbons from a low height keeps the airy whipped foam intact.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Bake Evenly',
    title: 'Bake at 175°C (350°F) Until Golden and Springy',
    instruction:
      'Place the pan immediately onto the centre rack of your preheated 175°C (350°F) oven and bake for 28–34 minutes. Keep the oven door completely closed for at least the first 25 minutes so steady heat sets the delicate whipped egg structure without a sudden rush of cool air causing the centre to dip.',
    durationHint: '28–34 min',
    tip: 'Every oven runs slightly differently; if the top browns deeply before minute 26, drape a loose tent of foil gently over the pan for the final minutes.',
    image: VANILLA_SPONGE_IMAGES.bakingOven,
    imageAlt:
      'One deep brushed-silver 8-inch round cake pan holding a Classic Vanilla Sponge Cake baking and rising evenly into a tall lightly golden puffed dome on the centre wire rack inside a warmly lit oven',
    imageCaption: 'Undisturbed steady oven heat helps the delicate whipped sponge rise tall and even.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Test & Cool Carefully',
    title: 'Check Doneness, Cool Gently on a Wire Rack, and Slice',
    instruction:
      'Check doneness at minute 28: the sponge should be evenly risen, lightly golden, pulling barely a hair from the rim, spring back gently when tapped lightly in the centre, and a clean wooden skewer inserted into the middle should come out dry or with 1–2 fine crumbs. Rest the pan on a wire cooling rack for 10 minutes so the delicate structure firms up, slide a thin knife smoothly around the inner edge, invert gently onto the rack, peel away the parchment circle, turn right-side up, and cool completely (about 45 minutes) before slicing into 10 fluffy wedges with a serrated bread knife.',
    durationHint: '45 min cool',
    tip: 'Always let a sponge cool upright on a wire rack—never trap it under a lid while warm, as trapped steam softens the crust and makes the crumb gummy. Use a gentle sawing motion with a serrated knife so you do not squash the airy height.',
    image: VANILLA_SPONGE_IMAGES.coolingSponge,
    imageAlt:
      'Tall evenly risen golden-domed 8-inch Classic Vanilla Sponge Cake resting upright on a stainless wire cooling rack beside the peeled parchment paper circle, tested wooden skewer, and empty silver pan on sunlit limestone',
    imageCaption: 'Cooling upright on a wire rack allows steam to escape cleanly so the sponge stays light and springy.',
  },
];

export const VANILLA_SPONGE_SERVING_GUIDE = {
  title: 'Simple Serving & Optional Frosting Ideas (Keeping the Sponge Centre Stage)',
  summary:
    'Because a properly whipped vanilla sponge cake already has a fragrant, feathery-soft crumb, it shines plain with tea or coffee—and also adapts effortlessly into layered celebrations whenever you want extra trimmings.',
  columns: [
    {
      heading: 'Minimal Everyday Finishes',
      points: [
        'Classic Dusting: Sift 1 tablespoon of powdered (icing) sugar gently across the cooled golden top right before slicing so the airy sponge crumb remains the main star.',
        'Afternoon Tea Side: Pair warm-room-temperature slices with a light spoonful of softly whipped vanilla cream and fresh strawberries, raspberries, or sliced peaches.',
        'Vanilla Bean Upgrade: Swap 1 teaspoon of vanilla extract for pure vanilla bean paste (or scrape half a split vanilla pod into the warm milk) for delicate natural flecks.',
      ],
    },
    {
      heading: 'Optional Layering & Frosting Pairings',
      points: [
        'Classic Sandwich Cake: Slice the completely cooled tall sponge horizontally with a serrated knife (or bake in two 8-inch pans for 18–22 min) and layer with raspberry or strawberry jam plus lightly sweetened whipped cream.',
        'Light Frosting Match: Because sponge cake is tender and airy, pair it with light coverings such as Swiss meringue buttercream, stabilised Chantilly cream, or softly whipped mascarpone rather than heavy thick icings.',
        'Keep Dairy Chilled: Plain unfrosted sponge keeps nicely at cool room temperature, whereas any sponge filled or topped with whipped cream or cream cheese must be refrigerated promptly.',
      ],
    },
  ],
} as const;

export const VANILLA_SPONGE_TIPS = [
  {
    title: 'Start with Warm Room-Temperature Eggs',
    detail:
      'Cold eggs straight from the fridge resist aeration. Placing whole eggs in warm tap water for 8 minutes before cracking lets the whites and yolks trap far more fine air bubbles.',
  },
  {
    title: 'Whip Until True Ribbon Stage, Then Refine on Low',
    detail:
      'Stop whipping too early and the cake will turn short and compact. Beat until tripled and pale ivory with a 3–4 second ribbon trail, then finish 1 minute on low speed for an even, velvety crumb.',
  },
  {
    title: 'Keep Your Mixing Bowl Completely Grease-Free',
    detail:
      'Even a thin film of butter or oil on the bowl or beaters inhibits egg foam volume. Wipe glass or metal bowls clean and dry before cracking in the eggs.',
  },
  {
    title: 'Weigh Flour & Use Cornstarch for Cake-Flour Softness',
    detail:
      'Scooping flour straight from the bag can add 25–30 g of extra flour, turning an airy sponge dry. Combining 160 g weighed all-purpose flour with 20 g cornstarch creates a reliably soft, delicate crumb everywhere.',
  },
  {
    title: 'Sift and J-Fold Calmly—Never Stir Vigorously',
    detail:
      'Sifting dry ingredients in two light passes removes lumps and breaks up heavy pockets. Cut down the centre and sweep under the batter gently just until flour streaks disappear.',
  },
  {
    title: 'Temper the Warm Milk and Melted Butter First',
    detail:
      'Warm milk (~50°C / 120°F) melts butter smoothly, and whisking a scoop of batter into it first bridges the density gap so liquid fat never sinks to the bottom as a gummy layer.',
  },
  {
    title: 'Do Not Open the Oven Door Early',
    detail:
      'During the first 25 minutes, delicate air bubbles are still expanding and proteins have not set. Checking too early drops oven temperature and can collapse the centre.',
  },
  {
    title: 'Cool Gently & Slice with a Serrated Knife',
    detail:
      'Rest 10 minutes in the pan before turning out onto a wire rack so edges stay crisp and clean. Once fully cool, use a light sawing motion with a serrated knife so you preserve every millimetre of fluffy height.',
  },
];

export const VANILLA_SPONGE_STORAGE_NOTE =
  'Storage & Food Safety Note: An unfrosted classic vanilla sponge cake stores cleanly at cool room temperature when wrapped airtight. If you add whipped cream, mascarpone, custard, or cream cheese frosting, refrigerate the cake promptly and keep unrefrigerated serving time under 2 hours (or 1 hour above 32°C / 90°F).';

export const VANILLA_SPONGE_STORAGE = [
  {
    method: 'Room Temperature (Unfrosted)',
    duration: 'Up to 2–3 days',
    detail:
      'Wrap the completely cooled bare sponge tightly in plastic wrap or keep inside a sealed cake dome away from heat and direct sunlight to preserve softness.',
  },
  {
    method: 'Refrigerator (Covered)',
    duration: 'Up to 4–5 days',
    detail:
      'Store airtight—especially required if filled with whipped cream or fresh berries. Let chilled slices sit 15 minutes at room temperature before serving so butter softens.',
  },
  {
    method: 'Freezer (Whole or Slices)',
    duration: 'Up to 3 months',
    detail:
      'Wrap cooled unfrosted sponge tightly in plastic wrap plus a layer of foil, label with the date, and thaw overnight in the refrigerator or 2 hours wrapped on the counter.',
  },
  {
    method: 'Best Slicing & Serving',
    duration: 'Room temperature',
    detail:
      'Dust optional powdered sugar just before serving so moisture does not dissolve it, and slice with a clean serrated knife using gentle strokes.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const VANILLA_SPONGE_FAQS: FaqItem[] = [
  {
    question: 'What is the difference between vanilla cake and vanilla sponge cake?',
    answer:
      'Vanilla cake is a broad category of cakes flavoured with vanilla. It can have a rich, buttery and moist texture, depending on the ingredients and preparation method. Vanilla sponge cake is generally designed to have a lighter, airier texture, with its structure and volume depending on the method used to incorporate air into the batter. Some sponge recipes rely heavily on whipped eggs, while other vanilla sponge-style cakes use a creaming method. The main difference is the texture and recipe technique rather than the vanilla flavour itself.',
  },
  {
    question: 'What is a traditional vanilla sponge cake recipe?',
    answer:
      "A traditional vanilla sponge cake is made using basic baking ingredients such as flour, sugar, eggs, vanilla and a suitable fat or liquid, depending on the style of sponge. In an egg-based sponge, eggs and sugar are whipped to incorporate air before the dry ingredients are gently folded in. The batter is then baked in a prepared cake pan until risen and cooked through. Exact ingredients and quantities vary between sponge cake methods, so follow the recipe's specified measurements and mixing technique for the best result.",
  },
  {
    question: 'What is the secret to a good sponge cake?',
    answer:
      "The secret to a good sponge cake is incorporating and retaining enough air in the batter while keeping the ingredient proportions accurate. Use room-temperature ingredients when the recipe calls for them, measure accurately, and follow the recommended mixing method. Avoid overmixing after adding the flour, as this can reduce the cake's light texture. Also, preheat the oven properly and avoid opening the oven door too early during baking. These steps help create a soft, evenly risen sponge.",
  },
  {
    question: 'How do you make a classic vanilla cake?',
    answer:
      "To make a classic vanilla cake, first prepare the cake pan and preheat the oven to the temperature specified in the recipe. Measure the ingredients accurately, then prepare the batter using the recipe's mixing method. Add the flour carefully and mix only until combined. Transfer the batter to the prepared pan and bake until the cake is risen and a skewer inserted into the centre comes out clean or with a few moist crumbs, as appropriate. Allow the cake to cool before removing it from the pan and serving or decorating it.",
  },
  {
    question: 'Why is my vanilla sponge cake not light and fluffy?',
    answer:
      "A vanilla sponge cake can become dense if the ingredients are measured incorrectly, the batter is overmixed, or insufficient air is incorporated during preparation. In egg-based sponge recipes, under-whipping the eggs or folding the flour too vigorously can reduce the cake's volume. In creaming-method recipes, insufficient creaming or incorrectly prepared ingredients can affect the texture. An incorrect oven temperature or opening the oven door too early may also affect the rise. Follow the exact mixing instructions, measure carefully and bake in a properly preheated oven.",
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

export const VANILLA_SPONGE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake',
    title: 'Easy Eggless Carrot Cake Recipe (Moist, Soft & Homemade)',
    summary:
      'Soft egg-free spiced carrot sponge crafted with thick plain yogurt, fresh grated carrots, and silky cream cheese frosting.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
    imageAlt: 'Easy Eggless Carrot Cake slice revealing soft carrot-flecked crumb and cream cheese frosting',
    prepMinutes: 20,
    cookMinutes: 38,
  },
  {
    to: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    title: 'Homemade Red Velvet Cake Recipe – Soft, Moist & Classic',
    summary:
      'Velvety crimson cocoa cake layers finished with smooth, tangy cream cheese frosting for celebrations.',
    badge: 'Red Velvet Cakes',
    image: '/src/assets/images/red_velvet_hero_1798076113989.jpg',
    imageAlt: 'Homemade Red Velvet Cake layered with smooth cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 30,
  },
  {
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    title: 'Easy Homemade Eggless Chocolate Cake Recipe – Moist & Fudgy',
    summary:
      'Simple pantry-friendly egg-free chocolate cake with tender cocoa crumb and silky chocolate glaze.',
    badge: 'Chocolate Cakes',
    image: '/src/assets/images/eggless_choc_hero_1797998902939.jpg',
    imageAlt: 'Easy Homemade Eggless Chocolate Cake finished with glossy chocolate frosting',
    prepMinutes: 15,
    cookMinutes: 32,
  },
];

export const VANILLA_SPONGE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateVanillaSpongeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    VANILLA_SPONGE_META.minServings,
    Math.min(
      VANILLA_SPONGE_META.maxServings,
      Math.round(servings) || VANILLA_SPONGE_META.baseServings,
    ),
  );
  const scale = safeServings / VANILLA_SPONGE_META.baseServings;

  const baseTotals = VANILLA_SPONGE_INGREDIENTS.filter(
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

  const base = VANILLA_SPONGE_META.baseServings;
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

export function formatVanillaSpongeScaledQuantity(value: number): string {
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

export function formatVanillaSpongeCupFraction(cups: number): string {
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
