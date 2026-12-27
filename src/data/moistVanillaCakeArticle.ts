export const MOIST_VANILLA_SLUG = 'moist-vanilla-cake-recipe';
export const MOIST_VANILLA_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe';

export const MOIST_VANILLA_IMAGES = {
  hero: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
  ingredients: '/src/assets/images/moist-vanilla-cake-step-01-ingredients.jpg',
  preparePans: '/src/assets/images/moist-vanilla-cake-step-02-prepare-pans.jpg',
  creamingButter: '/src/assets/images/moist-vanilla-cake-step-03-creaming-butter.jpg',
  eggsVanilla: '/src/assets/images/moist-vanilla-cake-step-04-eggs-vanilla.jpg',
  alternatingBatter: '/src/assets/images/moist-vanilla-cake-step-05-alternating-batter.jpg',
  fillPans: '/src/assets/images/moist-vanilla-cake-step-06-fill-pans.jpg',
  bakingOven: '/src/assets/images/moist-vanilla-cake-step-07-baking-oven.jpg',
  testAndCool: '/src/assets/images/moist-vanilla-cake-step-08-test-and-cool.jpg',
  whipButtercream: '/src/assets/images/moist-vanilla-cake-step-09-whip-buttercream.jpg',
  frostingCake: '/src/assets/images/moist-vanilla-cake-step-10-frosting-cake.jpg',
} as const;

export const MOIST_VANILLA_META = {
  title: 'Moist Vanilla Cake Recipe (Soft, Rich & Buttery)',
  seoTitle: 'Moist Vanilla Cake Recipe (Soft, Rich & Buttery)',
  metaDescription:
    'Bake a soft, rich, and buttery homemade Moist Vanilla Cake with two tender golden layers, full-fat sour cream, pure vanilla, and silky whipped vanilla bean buttercream. Includes exact grams and cups, 1–20 serving and nutrition calculators, frosting guide, storage tips, and 5 complete FAQs.',
  shortSummary:
    'A classic two-layer homemade vanilla cake crafted with real creamed butter, full-fat sour cream, whole milk, an extra egg yolk, and silky whipped vanilla bean buttercream for a soft, moist, rich, and buttery bakery-style crumb.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Vanilla and Sponge Cakes',
  subcategorySlug: 'vanilla-and-sponge-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 25,
  cookMinutes: 28,
  coolMinutes: 60,
  frostMinutes: 20,
  totalActiveMinutes: 45,
  totalMinutes: 133,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans (2 inches deep)',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'American & International Classic Baking',
  dietaryLabel: 'Vegetarian · Contains Dairy, Eggs & Wheat',
  tags: [
    'Moist Vanilla Cake',
    'Rich & Buttery',
    'Sour Cream Crumb',
    'Vanilla Bean Buttercream',
    'Two-Layer Classic',
  ],
  keywords: [
    'moist vanilla cake recipe',
    'soft vanilla cake recipe',
    'rich and buttery vanilla cake',
    'easy vanilla cake recipe',
    'homemade vanilla cake',
    'best moist vanilla cake recipe',
    'vanilla cake recipe with butter',
    'moist vanilla cake recipe with sour cream',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const MOIST_VANILLA_QUICK_JUMP: QuickJumpItem[] = [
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

export type MoistVanillaIngredientGroup =
  | 'Moist Buttery Vanilla Cake Layers'
  | 'Whipped Vanilla Bean Buttercream'
  | 'Optional Bakery Garnishes';

export interface MoistVanillaIngredient {
  id: string;
  group: MoistVanillaIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const MOIST_VANILLA_INGREDIENTS: MoistVanillaIngredient[] = [
  {
    id: 'mv-flour',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'All-purpose flour / plain flour (spooned and levelled)',
    amount: 260,
    unit: 'g',
    altMeasure: '2 cups + 1 tbsp',
    metricGrams: 260,
    notes: 'Provides an even, supportive crumb without turning heavy when measured accurately.',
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
    id: 'mv-cornstarch',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Cornstarch / cornflour',
    amount: 25,
    unit: 'g',
    altMeasure: '3 tbsp',
    metricGrams: 25,
    notes: 'Softens gluten strands for a tender, cake-flour-like bakery texture.',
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
    id: 'mv-baking-powder',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Baking powder (fresh, double-acting)',
    amount: 2,
    unit: 'tsp',
    altMeasure: '8 g',
    metricGrams: 8,
    notes: 'Creates steady, even lift across both 8-inch layers.',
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
    id: 'mv-baking-soda',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Baking soda / bicarbonate of soda',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.2 g',
    metricGrams: 1.2,
    notes: 'Reacts gently with the sour cream for extra tenderness and golden edges.',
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
    id: 'mv-salt',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Fine sea salt',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '3 g',
    notes: 'Enhances buttery richness and rounds out sweetness.',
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
    id: 'mv-butter',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Unsalted butter (softened to cool room temp, ~19°C / 66°F)',
    amount: 170,
    unit: 'g',
    altMeasure: '¾ cup (1½ sticks)',
    metricGrams: 170,
    notes: 'Creams into airy pockets while delivering rich, unmistakable butter flavour.',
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
    id: 'mv-sugar',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Granulated white sugar (or caster sugar)',
    amount: 240,
    unit: 'g',
    altMeasure: '1 cup + 3 tbsp',
    metricGrams: 240,
    notes: 'Aerates butter during creaming and binds moisture so slices stay soft.',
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
    id: 'mv-eggs',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Large whole eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    altMeasure: '150 g shelled',
    metricGrams: 150,
    notes: 'Emulsify cleanly into creamed butter without curdling when at room temperature.',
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
    id: 'mv-egg-yolk',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Extra large egg yolk (room temperature)',
    amount: 1,
    unit: 'yolk',
    altMeasure: '~18 g',
    metricGrams: 18,
    notes: 'Adds silky golden richness and extra tenderness without heaviness.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 322,
      proteinG: 15.9,
      carbsG: 3.6,
      fatG: 26.5,
      saturatedFatG: 9.6,
      sugarG: 0.6,
      fibreG: 0,
      sodiumMg: 48,
    },
  },
  {
    id: 'mv-vanilla',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Pure vanilla extract (or vanilla bean paste)',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '15 ml',
    metricGrams: 15,
    notes: 'Delivers clear, aromatic vanilla warmth throughout the buttery crumb.',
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
    id: 'mv-sour-cream',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Full-fat sour cream (room temperature)',
    amount: 120,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 120,
    notes: 'Thick dairy fat and gentle acidity lock in plush moisture without thinning the batter.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 198,
      proteinG: 2.4,
      carbsG: 4.6,
      fatG: 19.4,
      saturatedFatG: 11.9,
      sugarG: 3.4,
      fibreG: 0,
      sodiumMg: 46,
    },
  },
  {
    id: 'mv-milk',
    group: 'Moist Buttery Vanilla Cake Layers',
    name: 'Whole milk (room temperature)',
    amount: 120,
    unit: 'ml',
    altMeasure: '½ cup (124 g)',
    metricGrams: 124,
    notes: 'Hydrates flour evenly so the cake bakes into a soft, level, velvety crumb.',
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
    id: 'mv-frost-butter',
    group: 'Whipped Vanilla Bean Buttercream',
    name: 'Unsalted butter (softened)',
    amount: 225,
    unit: 'g',
    altMeasure: '1 cup (2 sticks)',
    metricGrams: 225,
    notes: 'Whipping butter first for 3 minutes creates a light, creamy bakery finish.',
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
    id: 'mv-powdered-sugar',
    group: 'Whipped Vanilla Bean Buttercream',
    name: 'Powdered / icing sugar (sifted)',
    amount: 360,
    unit: 'g',
    altMeasure: '3 cups',
    metricGrams: 360,
    notes: 'Sift before adding so the buttercream whips completely smooth without grit.',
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
    id: 'mv-heavy-cream',
    group: 'Whipped Vanilla Bean Buttercream',
    name: 'Heavy cream / whipping cream (or whole milk)',
    amount: 45,
    unit: 'ml',
    altMeasure: '3 tbsp',
    metricGrams: 45,
    notes: 'Add 1 tablespoon at a time until frosting turns cloud-soft and easily spreadable.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 340,
      proteinG: 2.8,
      carbsG: 2.7,
      fatG: 36.1,
      saturatedFatG: 23.0,
      sugarG: 2.9,
      fibreG: 0,
      sodiumMg: 27,
    },
  },
  {
    id: 'mv-frost-vanilla',
    group: 'Whipped Vanilla Bean Buttercream',
    name: 'Pure vanilla bean paste (or pure vanilla extract)',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Vanilla bean paste adds pretty natural dark specks to pale ivory buttercream.',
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
    id: 'mv-frost-salt',
    group: 'Whipped Vanilla Bean Buttercream',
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
    id: 'mv-opt-garnish',
    group: 'Optional Bakery Garnishes',
    name: 'Optional: Fresh berries, white chocolate curls, or piped buttercream border',
    amount: 15,
    unit: 'g',
    altMeasure: 'To decorate',
    metricGrams: 15,
    notes: 'Simple bakery finishes keep focus on the rich vanilla crumb and velvety buttercream.',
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

export const MOIST_VANILLA_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose / Plain Flour',
    gramsPerCup: 125,
    defaultGrams: 260,
    note: 'Spooned lightly and levelled—packing directly from the bag makes butter cake dry.',
  },
  {
    id: 'cornstarch',
    label: 'Cornstarch / Cornflour',
    gramsPerCup: 128,
    defaultGrams: 25,
    note: '3 level US tablespoons of cornstarch weigh approximately 24–25 g.',
  },
  {
    id: 'sugar',
    label: 'Granulated / Caster Sugar',
    gramsPerCup: 200,
    defaultGrams: 240,
    note: 'Levelled across a standard 240 ml US cup.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 170,
    note: '170 g equals ¾ cup (1½ standard US sticks) for the cake; 225 g equals 1 cup for frosting.',
  },
  {
    id: 'sour-cream',
    label: 'Full-Fat Sour Cream',
    gramsPerCup: 240,
    defaultGrams: 120,
    note: '½ standard cup of thick full-fat sour cream weighs about 120 g.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 124,
    note: '120 ml whole milk equals ½ US cup and weighs roughly 124 g.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (sifted)',
    gramsPerCup: 120,
    defaultGrams: 360,
    note: '3 cups of sifted powdered sugar weigh approximately 360 g.',
  },
  {
    id: 'heavy-cream',
    label: 'Heavy / Whipping Cream',
    gramsPerCup: 238,
    defaultGrams: 45,
    note: '3 US tablespoons (45 ml) of heavy cream weigh roughly 45 g.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const MOIST_VANILLA_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Preheated Oven',
    detail: '175°C (350°F), centre rack with steady conventional heat.',
    iconKey: 'flame',
  },
  {
    name: 'Two 8-Inch Round Cake Pans',
    detail: '20 cm pans greased and lined on the base with parchment rounds.',
    iconKey: 'circle',
  },
  {
    name: 'Electric Hand or Stand Mixer',
    detail: 'Creams butter pale and fluffy and whips smooth vanilla buttercream.',
    iconKey: 'sparkles',
  },
  {
    name: 'Two Mixing Bowls & Whisk',
    detail: 'One large bowl for creamed batter, one medium bowl for dry ingredients.',
    iconKey: 'bowl',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Keeps flour, butter, and sour cream ratios balanced for a soft crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Silicone Spatula',
    detail: 'Scrapes the bowl walls thoroughly and folds batter gently without overmixing.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Racks',
    detail: 'Cools both golden layers evenly so steam never softens the undersides.',
    iconKey: 'circle',
  },
  {
    name: 'Offset Spatula & Piping Bag',
    detail: 'Applies an effortless crumb coat, smooth sides, and soft top swirls.',
    iconKey: 'utensils',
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

export const MOIST_VANILLA_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Temperature',
    title: 'Preheat Oven and Bring Dairy & Eggs to Room Temperature',
    instruction:
      'Position an oven rack in the centre and preheat to 175°C (350°F; 160°C fan-forced). Bring cake butter (170 g), frosting butter (225 g), 3 whole eggs, 1 extra egg yolk, full-fat sour cream (120 g), and whole milk (120 ml) to cool room temperature (about 19–20°C / 66–68°F). Measure all-purpose flour (260 g), cornstarch (25 g), baking powder (2 tsp), baking soda (¼ tsp), fine sea salt (½ tsp), granulated sugar (240 g), pure vanilla extract (1 tbsp), and buttercream ingredients.',
    durationHint: '8 min',
    tip: 'Softened butter should indent slightly when pressed with a fingertip without looking shiny, greasy, or melted.',
    image: MOIST_VANILLA_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Moist Vanilla Cake ingredients arranged on honeyed oak around two parchment-lined 8-inch silver cake pans including unsalted butter cubes, sugar, eggs and extra yolk, sour cream, whole milk, heavy cream, vanilla pod and extract, flour, cornstarch, leaveners, and powdered sugar',
    imageCaption: 'Cool room-temperature butter, sour cream, milk, and eggs emulsify into a satin-smooth batter.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Pans',
    title: 'Grease and Line Both 8-Inch Round Cake Pans',
    instruction:
      'Lightly grease the bottoms and inner sides of two 8-inch (20 cm) round cake pans with softened butter or neutral oil. Press a neatly trimmed round sheet of baking parchment flat onto the bottom of each pan, then lightly brush the top of the parchment too so the tender buttery layers release effortlessly.',
    durationHint: '3 min',
    image: MOIST_VANILLA_IMAGES.preparePans,
    imageAlt:
      'Home baker brushing softened butter lightly over a neatly trimmed white parchment paper circle pressed into a greased 8-inch silver round cake pan beside the matching second prepared pan, butter ramekin, and kitchen scissors on honeyed oak',
    imageCaption: 'Greasing both the pans and the parchment circles ensures clean, intact cake layers.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Cream Butter & Sugar',
    title: 'Cream Softened Butter and Granulated Sugar Until Pale and Fluffy',
    instruction:
      'Place softened unsalted butter (170 g) and granulated white sugar (240 g) into a large mixing bowl. Beat with an electric hand mixer (or stand mixer with paddle attachment) on medium-high speed for 3 full minutes, stopping halfway to scrape down the sides and bottom, until the mixture looks noticeably paler, creamy, and light and airy.',
    durationHint: '3 min',
    tip: 'Proper creaming drives microscopic air pockets into the butter—this is what keeps a rich butter cake soft and tender instead of heavy.',
    image: MOIST_VANILLA_IMAGES.creamingButter,
    imageAlt:
      'Home baker beating softened unsalted butter and granulated white sugar inside a glossy cream ceramic bowl with a cream electric hand mixer until pale ivory, airy, and velvety-fluffy on honeyed oak',
    imageCaption: 'Beat a full 3 minutes until the butter and sugar turn pale ivory and visibly fluffy.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Eggs & Vanilla',
    title: 'Beat in the Eggs, Extra Yolk, and Pure Vanilla Extract',
    instruction:
      'Reduce the mixer to medium speed and add the 3 room-temperature whole eggs and 1 extra egg yolk one at a time, mixing about 25–30 seconds after each addition until fully incorporated before adding the next. Beat in 1 tablespoon (15 ml) of pure vanilla extract (or vanilla bean paste) and scrape the bowl thoroughly so no unmixed butter remains at the bottom.',
    durationHint: '3 min',
    tip: 'Adding eggs gradually lets the butter hold all the liquid cleanly without separating.',
    image: MOIST_VANILLA_IMAGES.eggsVanilla,
    imageAlt:
      'Home baker pouring a golden room-temperature egg yolk into pale fluffy creamed butter and sugar inside a glossy cream ceramic bowl beside a bottle of pure vanilla extract and stainless tablespoon measure on honeyed oak',
    imageCaption: 'Adding room-temperature eggs and the extra yolk gradually builds a rich, silky emulsion.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Alternate Dry & Dairy',
    title: 'Whisk Dry Ingredients and Alternate with Sour Cream & Whole Milk',
    instruction:
      'In a medium bowl, whisk together spooned-and-levelled all-purpose flour (260 g), cornstarch (25 g), baking powder (2 tsp), baking soda (¼ tsp), and fine sea salt (½ tsp). Stir full-fat sour cream (120 g) and whole milk (120 ml) together briefly in a measuring jug so they pour smoothly. On low speed (or using a wide silicone spatula), add the dry ingredients in three additions alternating with the sour cream–milk blend in two additions—starting and ending with dry ingredients (Dry → Dairy → Dry → Dairy → Dry). Finish with a few gentle spatula folds just until no flour streaks remain.',
    durationHint: '4 min',
    tip: 'Stop mixing the moment the last flour streak disappears; overmixing develops tough gluten and makes butter cake chewy instead of tender.',
    image: MOIST_VANILLA_IMAGES.alternatingBatter,
    imageAlt:
      'Home baker gently folding rich velvety satin-smooth pale-golden vanilla cake batter inside a cream ceramic bowl with a silicone spatula beside small bowls of sour cream and whole milk on honeyed oak',
    imageCaption: 'Alternating dry ingredients with sour cream and whole milk yields a lush, lump-free batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Fill Pans',
    title: 'Divide Batter Evenly Between Both Pans and Smooth',
    instruction:
      'Divide the velvety vanilla batter equally between your two prepared 8-inch pans (for precision, weigh about 550–560 g of batter into each pan). Gently smooth the tops flat with an offset spatula or back of a spoon and tap each pan once lightly on the counter to settle any large air gaps.',
    durationHint: '2 min',
    image: MOIST_VANILLA_IMAGES.fillPans,
    imageAlt:
      'Home baker smoothing velvety vanilla-speckled cake batter evenly flat inside two parchment-lined 8-inch round brushed-silver cake pans with a stainless steel offset spatula beside the emptied cream ceramic bowl on honeyed oak',
    imageCaption: 'Dividing and levelling the batter evenly helps both golden layers bake at the exact same pace.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Bake Evenly',
    title: 'Bake at 175°C (350°F) Until Lightly Golden and Set',
    instruction:
      'Place both pans on the centre oven rack with at least 2 inches (5 cm) of space between them so warm air circulates evenly. Bake for 26–30 minutes without opening the oven door during the first 22 minutes, until the tops turn a soft, warm golden colour and the edges barely begin to pull away from the pan walls.',
    durationHint: '26–30 min',
    image: MOIST_VANILLA_IMAGES.bakingOven,
    imageAlt:
      'Two matching 8-inch round brushed-silver cake pans spaced evenly on the centre wire oven rack holding Moist Vanilla Cake layers baking and rising into warm golden-amber level tops',
    imageCaption: 'Leaving space between pans on the centre rack lets steady oven heat circulate evenly.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Test & Cool Completely',
    title: 'Check Doneness and Cool Both Layers Fully on Wire Racks',
    instruction:
      'Begin checking at minute 26: lightly touch the centre of each cake (it should spring back softly) and insert a clean wooden toothpick—it should come out clean or with one or two moist golden crumbs (never wet batter). Rest both pans on wire racks for 12 minutes, run a thin knife around the edges, invert gently onto the wire racks, peel off the parchment circles, turn right-side up, and cool completely to room temperature (about 60 minutes) before frosting.',
    durationHint: '60 min cool',
    tip: 'Pulling the cake right on time—when 1–2 moist crumbs cling to the tester—is the easiest way to guarantee a moist crumb rather than a dry exterior.',
    image: MOIST_VANILLA_IMAGES.testAndCool,
    imageAlt:
      'Two freshly baked warm golden 8-inch Moist Vanilla Cake layers resting upright on a stainless wire cooling rack while the baker holds a tested wooden toothpick showing a couple of moist golden crumbs beside peeled parchment circles and empty pans',
    imageCaption: 'Cool both golden layers completely upright on wire racks so frosting glides on cleanly.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Whip Buttercream',
    title: 'Whip Silky Vanilla Bean Buttercream Frosting',
    instruction:
      'Beat softened unsalted butter (225 g) in a clean bowl on medium-high speed for 3 minutes until very pale, smooth, and whipped. Turn mixer speed to low and add sifted powdered sugar (360 g) one cup at a time, alternating with 2–3 tablespoons of heavy cream (up to 45 ml), 2 teaspoons of pure vanilla bean paste (or pure vanilla extract), and a tiny pinch of fine sea salt (⅛ tsp). Once blended, whip on medium speed for 2 minutes until cloud-soft, glossy, and easily spreadable, then beat 30 seconds on lowest speed to knock out tiny air bubbles.',
    durationHint: '7 min',
    tip: 'If the buttercream feels slightly firm, add ½ tablespoon more cream; if your kitchen is warm, chill the bowl for 10 minutes before frosting.',
    image: MOIST_VANILLA_IMAGES.whipButtercream,
    imageAlt:
      'Home baker whipping softened unsalted butter, sifted powdered sugar, heavy cream, and vanilla bean paste into glossy pale ivory vanilla buttercream flecked with dark vanilla specks inside a cream ceramic bowl with an electric hand mixer',
    imageCaption: 'Whipping butter first and finishing slowly on low speed creates velvety, bubble-free buttercream.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Crumb Coat, Frost & Serve',
    title: 'Fill, Crumb Coat, Apply Final Frosting, Decorate, and Slice',
    instruction:
      'If either cooled cake layer has a slight dome, trim it gently level with a serrated knife. Place one layer on a serving cake stand with a dab of buttercream underneath to anchor it, spread an even ¾-cup layer of vanilla buttercream across the top, and set the second layer gently on top (flat baked underside facing up for crisp bakery corners). Spread a very thin crumb coat all around the sides and top to seal stray crumbs, chill 15–20 minutes until firm to the touch, then smooth on the remaining buttercream with an offset spatula. Pipe simple soft swirls along the top border if desired, chill briefly if the kitchen is warm, and slice into 12 tender wedges with a clean sharp knife.',
    durationHint: '15–20 min',
    image: MOIST_VANILLA_IMAGES.frostingCake,
    imageAlt:
      'Home baker gliding an angled stainless offset spatula smoothly across an assembled two-layer 8-inch golden Moist Vanilla Cake on a footed white milk-glass cake stand to apply a clean velvety final coat of vanilla bean buttercream',
    imageCaption: 'A thin chilled crumb coat keeps the final velvety buttercream finish spotless and bakery-smooth.',
  },
];

export const MOIST_VANILLA_FROSTING_GUIDE = {
  title: 'Vanilla Cake Frosting, Crumb Coat & Simple Bakery Decoration',
  summary:
    'A classic, balanced whipped vanilla bean buttercream scaled specifically to fill, crumb coat, smoothly frost, and pipe a modest border on this two-layer 8-inch cake—plus lighter alternatives if you prefer less sweetness.',
  columns: [
    {
      heading: 'Silky Vanilla Buttercream & Alternative Options',
      points: [
        'Exact Vanilla Bean Buttercream: 225 g softened unsalted butter + 360 g sifted powdered sugar + 45 ml heavy cream + 2 tsp pure vanilla bean paste or extract + ⅛ tsp fine sea salt.',
        'Prefer a lighter topping? Substitute 300 ml cold heavy whipping cream whipped with 35 g powdered sugar and 1½ tsp vanilla extract (Chantilly cream) for a lightly sweet, cloud-soft finish—just keep the cake refrigerated.',
        'Always cool both golden cake layers completely (60 minutes on wire racks) before frosting; even slight residual warmth melts buttercream instantly.',
      ],
    },
    {
      heading: 'Crumb Coat, Final Smooth Coat & Decoration Ideas',
      points: [
        'Crumb Coat First: Apply a whisper-thin layer of buttercream over the stacked cake and chill 15–20 minutes so stray golden crumbs stay locked underneath.',
        'Clean Bakery Finish: Glide a slightly warmed offset spatula around the final coat for sleek sides, or swoop rustic horizontal ribbons with the back of a spoon.',
        'Simple Decorations: Pipe a classic shell or rosette ring around the upper edge with a star tip (1M or 4B), scatter white chocolate curls, or arrange fresh seasonal berries just before serving.',
      ],
    },
  ],
} as const;

export const MOIST_VANILLA_TIPS = [
  {
    title: 'Use Cool Room-Temperature Butter (~19°C / 66°F)',
    detail:
      'Butter that is too cold will not aerate with sugar; butter that is overly warm or glossy melts early and leaves a greasy, flat crumb. Aim for pliable, cool-to-the-touch butter.',
  },
  {
    title: 'Weigh Flour or Spoon-and-Level Carefully',
    detail:
      'Dipping a measuring cup directly into the flour bag packs extra flour into the batter, which is the fastest way to turn a soft vanilla cake dry and dense.',
  },
  {
    title: 'Cream Butter and Sugar a Full 3 Minutes',
    detail:
      'Give the mixer time to whip fine air cells into the butter and dissolve sugar crystals partially—this creates an even, plush rise without oversized holes.',
  },
  {
    title: 'Alternate Dry Ingredients with Sour Cream & Milk',
    detail:
      'Adding dry ingredients in three batches and dairy in two prevents the batter from curdling and keeps gluten development minimal for a melt-in-the-mouth crumb.',
  },
  {
    title: 'Do Not Overbake—Check Early at Minute 26',
    detail:
      'Even 4–5 extra minutes in the oven pulls moisture right out of a golden butter cake. Pull the pans as soon as the centres spring back gently and a toothpick shows 1–2 moist crumbs.',
  },
  {
    title: 'Never Skip Cooling Before Frosting',
    detail:
      'Rest 12 minutes in the pans, then cool fully upright on wire racks (about 60 minutes) so steam escapes cleanly and your whipped buttercream holds crisp edges.',
  },
  {
    title: 'Serve Butter Cakes Near Room Temperature',
    detail:
      'Because real butter firms up when cold, let refrigerated slices rest 20–30 minutes before eating so both the tender crumb and buttercream return to peak softness.',
  },
  {
    title: 'Scale Pan Sizes Wisely for Half or Double Batches',
    detail:
      'For half batches (6 slices), bake in two 6-inch round pans or one deep 8-inch pan; for larger batches (16–20 slices), divide batter across three 8-inch pans or two 9-inch pans.',
  },
];

export const MOIST_VANILLA_STORAGE_NOTE =
  'Storage & Food Safety Note: Unfrosted vanilla cake layers wrap tightly and keep well at cool room temperature. Once frosted with dairy-based buttercream (made with butter and heavy cream), store covered in a cool place for short same-day serving or refrigerate promptly—and always keep whipped-cream or cream-cheese variations refrigerated with less than 2 hours unrefrigerated serving time.';

export const MOIST_VANILLA_STORAGE = [
  {
    method: 'Cool Room Temp (Covered)',
    duration: '1–2 days (cool kitchen)',
    detail:
      'Keep the buttercream-frosted cake sealed under an airtight cake dome away from heat or direct sunlight in kitchens under 21°C (70°F) for maximum buttery softness.',
  },
  {
    method: 'Refrigerator (Airtight)',
    duration: 'Up to 4–5 days',
    detail:
      'Best for warm kitchens or multi-day storage. Cover cut edges with parchment or an airtight container, then let slices rest 20–30 minutes at room temperature before enjoying.',
  },
  {
    method: 'Freezer (Unfrosted Layers)',
    duration: 'Up to 3 months',
    detail:
      'Wrap completely cooled cake layers tightly in plastic wrap plus a layer of aluminium foil, freeze flat, and thaw overnight in the refrigerator before filling and frosting.',
  },
  {
    method: 'Freezer (Frosted Slices)',
    duration: 'Up to 2 months',
    detail:
      'Chill cut slices on a tray until buttercream firms up, wrap each slice neatly, store inside an airtight freezer box, and thaw overnight in the fridge.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const MOIST_VANILLA_FAQS: FaqItem[] = [
  {
    question: 'How do you make a moist vanilla cake with sour cream?',
    answer:
      'Full-fat sour cream brings thick dairy fat and gentle acidity that tenderise gluten strands and hold moisture inside the baked crumb without watering down the batter. In this recipe, 120 g (½ cup) of room-temperature sour cream is stirred with 120 ml (½ cup) of whole milk and folded into the creamed butter-and-egg base alternately with the dry ingredients (Dry → Dairy → Dry → Dairy → Dry), paired with ¼ teaspoon of baking soda to balance the acidity. Because the milk and sour cream are already balanced together here, no extra liquid adjustment is needed. If sour cream is unavailable, full-fat plain Greek yogurt (120 g) works cleanly as a 1:1 substitute with very similar richness and tenderness.',
  },
  {
    question: 'Can you make a moist vanilla cake with oil instead of butter?',
    answer:
      'Butter and neutral oil behave differently in vanilla cake: butter is solid when cool and delivers unmistakable rich, creamy flavour plus airy lift when creamed with sugar, whereas liquid vegetable or sunflower oil stays fluid even straight from the refrigerator, producing a very moist but lighter-tasting crumb. Because this particular recipe relies on creaming 170 g (¾ cup) of softened butter with granulated sugar for both structure and its signature rich, buttery flavour, replacing all of the butter directly with oil is not recommended—it would change the mixing method, reduce buttery taste, and alter crumb structure. If you prefer a slightly softer chilled texture while keeping buttery flavour, a partial swap of up to 45 ml (3 tablespoons) of neutral oil in place of 45 g of butter can soften the crumb, though it will modestly mellow the pure butter flavour.',
  },
  {
    question: 'What is the easiest way to make a simple, moist vanilla cake at home?',
    answer:
      'The simplest way to get a reliably moist homemade vanilla cake is to focus on five straightforward habits: weigh your flour (260 g) or spoon and level it lightly so you never pack extra dryness into the bowl; bring butter, eggs, sour cream, and milk to cool room temperature so they blend into a smooth emulsion; cream butter and sugar a full 3 minutes for gentle aeration; fold in dry ingredients and dairy alternately on low speed only until flour streaks disappear so you avoid overmixing; and start checking doneness at minute 26 so you pull the pans the moment a centre toothpick shows 1–2 moist crumbs.',
  },
  {
    question: 'Can I make this moist vanilla cake recipe without eggs?',
    answer:
      'As written, this recipe contains 3 large whole eggs plus 1 extra egg yolk, so it is not an eggless vanilla cake recipe. Those eggs provide essential binding, emulsification with the 170 g of butter, golden colour, and tender lift. Simply swapping four egg equivalents with flax eggs or applesauce in a high-butter creamed layer cake typically results in a denser, heavier, or more fragile crumb and changes the flavour. If you need an egg-free cake, it is far more reliable to use a dedicated eggless cake formula engineered around plain yogurt, milk, vinegar, and leavening rather than adapting this egg-rich butter cake without adjustments.',
  },
  {
    question: 'What makes the best moist vanilla cake recipe soft, rich and buttery?',
    answer:
      'A genuinely soft, rich, and buttery vanilla cake comes from balancing fat, dairy, starch, and gentle baking rather than relying on one trick alone. Here, real unsalted butter (170 g) creamed properly with sugar builds classic butter flavour and fine aeration; an extra egg yolk and full-fat sour cream (120 g) enrich and soften the crumb; a small portion of cornstarch (25 g) tempers all-purpose flour for a plush bakery-tender bite; pure vanilla extract (1 tbsp) balances the dairy warmth; and baking evenly at 175°C (350°F) only until the centre springs back prevents overbaking from drying out the golden exterior.',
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

export const MOIST_VANILLA_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe',
    title: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
    summary:
      'Classic whipped whole-egg ribbon sponge cake with warm milk and melted butter for a feather-light golden crumb.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/vanilla-sponge-cake-hero.jpg',
    imageAlt: 'Best Vanilla Sponge Cake slice showcasing light airy golden crumb dusted with powdered sugar',
    prepMinutes: 20,
    cookMinutes: 32,
  },
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake',
    title: 'Easy Eggless Carrot Cake Recipe (Moist, Soft & Homemade)',
    summary:
      'Tender egg-free spiced carrot cake made with thick plain yogurt, fresh carrots, and swirled cream cheese frosting.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
    imageAlt: 'Easy Eggless Carrot Cake slice with cream cheese frosting on speckled stoneware plate',
    prepMinutes: 20,
    cookMinutes: 38,
  },
  {
    to: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    title: 'Homemade Red Velvet Cake Recipe – Soft, Moist & Classic',
    summary:
      'Classic crimson cocoa cake layers paired with silky, tangy whipped cream cheese frosting.',
    badge: 'Red Velvet Cakes',
    image: '/src/assets/images/red_velvet_hero_1798076113989.jpg',
    imageAlt: 'Homemade Red Velvet Cake layered with smooth cream cheese frosting',
    prepMinutes: 25,
    cookMinutes: 30,
  },
];

export const MOIST_VANILLA_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateMoistVanillaNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    MOIST_VANILLA_META.minServings,
    Math.min(
      MOIST_VANILLA_META.maxServings,
      Math.round(servings) || MOIST_VANILLA_META.baseServings,
    ),
  );
  const scale = safeServings / MOIST_VANILLA_META.baseServings;

  const baseTotals = MOIST_VANILLA_INGREDIENTS.filter(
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

  const base = MOIST_VANILLA_META.baseServings;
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

export function formatMoistVanillaScaledQuantity(value: number): string {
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

export function formatMoistVanillaCupFraction(cups: number): string {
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
