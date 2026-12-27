export const VICTORIA_SPONGE_SLUG = 'victoria-sponge-cake-recipe';
export const VICTORIA_SPONGE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe';

export const VICTORIA_SPONGE_IMAGES = {
  hero: '/src/assets/images/victoria-sponge-cake-hero.jpg',
  ingredients: '/src/assets/images/victoria-sponge-cake-step-01-ingredients.jpg',
  prepareTins: '/src/assets/images/victoria-sponge-cake-step-02-prepare-tins.jpg',
  creamingButter: '/src/assets/images/victoria-sponge-cake-step-03-creaming-butter.jpg',
  eggsVanilla: '/src/assets/images/victoria-sponge-cake-step-04-eggs-vanilla.jpg',
  foldingFlour: '/src/assets/images/victoria-sponge-cake-step-05-folding-flour.jpg',
  fillTins: '/src/assets/images/victoria-sponge-cake-step-06-fill-tins.jpg',
  bakingOven: '/src/assets/images/victoria-sponge-cake-step-07-baking-oven.jpg',
  testAndCool: '/src/assets/images/victoria-sponge-cake-step-08-test-and-cool.jpg',
  jamAndCream: '/src/assets/images/victoria-sponge-cake-step-09-jam-and-cream.jpg',
  assembleDustSugar: '/src/assets/images/victoria-sponge-cake-step-10-assemble-dust-sugar.jpg',
} as const;

export const VICTORIA_SPONGE_META = {
  title: 'Victoria Sponge Cake Recipe (Classic British Cake with Jam & Cream)',
  seoTitle: 'Victoria Sponge Cake Recipe (Classic British Cake with Jam & Cream)',
  metaDescription:
    'Bake an authentic British Victoria Sponge Cake with two light, golden equal-weight vanilla sponge layers, glossy strawberry or raspberry jam, freshly whipped cream, and a delicate icing sugar dusting. Includes grams and cups, 1–20 serving and calorie calculators, assembly guide, safe dairy storage, and 5 FAQs.',
  shortSummary:
    'A classic British afternoon-tea Victoria Sponge Cake built on the traditional equal-weight butter, caster sugar, egg, and self-raising flour method—sandwiched generously with ruby berry jam and softly whipped fresh cream, then finished simply with a snowy dusting of icing sugar.',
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
  cookMinutes: 24,
  coolMinutes: 45,
  assembleMinutes: 10,
  totalActiveMinutes: 30,
  totalMinutes: 99,
  ovenTempCelsius: 180,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round sandwich cake tins',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'British',
  dietaryLabel: 'Vegetarian · Contains Dairy, Eggs & Wheat',
  tags: [
    'Victoria Sponge Cake',
    'Classic British',
    'Jam & Fresh Cream',
    'Afternoon Tea',
    'Two-Layer Sandwich',
  ],
  keywords: [
    'victoria sponge cake recipe',
    'classic victoria sponge cake',
    'british victoria sponge cake',
    'victoria sponge cake with jam and cream',
    'easy victoria sponge cake recipe',
    'traditional victoria sponge cake',
    'homemade victoria sponge cake',
    'victoria sponge cake with fresh cream',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const VICTORIA_SPONGE_QUICK_JUMP: QuickJumpItem[] = [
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

export type VictoriaSpongeIngredientGroup =
  | 'Classic Vanilla Sponge Layers'
  | 'Jam & Fresh Whipped Cream Filling'
  | 'Traditional Top Finish';

export interface VictoriaSpongeIngredient {
  id: string;
  group: VictoriaSpongeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const VICTORIA_SPONGE_INGREDIENTS: VictoriaSpongeIngredient[] = [
  {
    id: 'vs-butter',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Unsalted butter (softened to cool room temp, ~19°C / 66°F)',
    amount: 200,
    unit: 'g',
    altMeasure: '¾ cup + 2 tbsp (7 oz)',
    metricGrams: 200,
    notes: 'Equal weight with the sugar, eggs, and flour gives authentic British flavour and tender crumb.',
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
    id: 'vs-sugar',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Caster sugar (superfine white sugar, or fine granulated sugar)',
    amount: 200,
    unit: 'g',
    altMeasure: '1 cup (7 oz)',
    metricGrams: 200,
    notes: 'Fine crystals dissolve quickly into creamed butter for a light, fine-pored sponge.',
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
    id: 'vs-eggs',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Large eggs (room temperature)',
    amount: 4,
    unit: 'eggs',
    altMeasure: '~200 g shelled',
    metricGrams: 200,
    notes: 'Room-temperature eggs blend smoothly into creamed butter without splitting.',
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
    id: 'vs-flour',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Self-raising flour (sifted)',
    amount: 200,
    unit: 'g',
    altMeasure: '1½ cups + 1 tbsp',
    metricGrams: 200,
    notes: 'No self-raising flour? Use 200 g plain/all-purpose flour + 2 tsp baking powder + ¼ tsp fine salt.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 354,
      proteinG: 9.9,
      carbsG: 74.2,
      fatG: 1.0,
      saturatedFatG: 0.2,
      sugarG: 0.4,
      fibreG: 2.7,
      sodiumMg: 1270,
    },
  },
  {
    id: 'vs-baking-powder',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Baking powder (extra boost for light, even lift)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2 g',
    metricGrams: 2,
    notes: 'Omit this extra ½ tsp if mixing plain flour + 2 tsp baking powder above.',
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
    id: 'vs-vanilla',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Pure vanilla extract',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '7.5 ml',
    metricGrams: 7.5,
    notes: 'Adds gentle aromatic warmth that complements sweet berry jam and fresh cream.',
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
    id: 'vs-milk',
    group: 'Classic Vanilla Sponge Layers',
    name: 'Whole milk (room temperature, to loosen to dropping consistency)',
    amount: 2,
    unit: 'tbsp',
    altMeasure: '30 ml (31 g)',
    metricGrams: 31,
    notes: 'Add 1 tablespoon at a time until the batter falls softly off a tilted spoon.',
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
    id: 'vs-jam',
    group: 'Jam & Fresh Whipped Cream Filling',
    name: 'Strawberry or raspberry jam (good-quality conserve)',
    amount: 150,
    unit: 'g',
    altMeasure: '½ cup (~5 generous tbsp)',
    metricGrams: 150,
    notes: 'Stir briefly with a spoon so it glides across the delicate sponge without tearing crumbs.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 278,
      proteinG: 0.4,
      carbsG: 68.9,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 48.5,
      fibreG: 1.1,
      sodiumMg: 32,
    },
  },
  {
    id: 'vs-cream',
    group: 'Jam & Fresh Whipped Cream Filling',
    name: 'Cold double cream or heavy whipping cream (35–48% fat)',
    amount: 250,
    unit: 'ml',
    altMeasure: '1 cup (248 g)',
    metricGrams: 248,
    notes: 'Keep refrigerated until the exact moment of whipping so it holds billowy soft peaks.',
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
    id: 'vs-cream-sugar',
    group: 'Jam & Fresh Whipped Cream Filling',
    name: 'Icing / powdered sugar (sifted, for the whipped cream)',
    amount: 20,
    unit: 'g',
    altMeasure: '2½ tbsp',
    metricGrams: 20,
    notes: 'Lightly sweetens the fresh cream without overpowering the fruity jam.',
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
    id: 'vs-cream-vanilla',
    group: 'Jam & Fresh Whipped Cream Filling',
    name: 'Pure vanilla extract (for the whipped cream)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2.5 ml',
    metricGrams: 2.5,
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
    id: 'vs-dusting-sugar',
    group: 'Traditional Top Finish',
    name: 'Icing / powdered sugar (or fine caster sugar, for dusting the top)',
    amount: 10,
    unit: 'g',
    altMeasure: '1 tbsp',
    metricGrams: 10,
    notes: 'Sift lightly over the bare golden top right before serving—never frost the sides.',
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
    id: 'vs-opt-berries',
    group: 'Traditional Top Finish',
    name: 'Optional: Fresh halved strawberries or raspberries on the side',
    amount: 60,
    unit: 'g',
    altMeasure: '⅓ cup (to serve)',
    metricGrams: 60,
    notes: 'Optional summer afternoon-tea garnish; classic British Victoria sponge stays simple on top.',
    includeInBaseNutrition: false,
    nutritionPer100g: {
      calories: 32,
      proteinG: 0.7,
      carbsG: 7.7,
      fatG: 0.3,
      saturatedFatG: 0,
      sugarG: 4.9,
      fibreG: 2.0,
      sodiumMg: 1,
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

export const VICTORIA_SPONGE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'self-raising-flour',
    label: 'Self-Raising / Plain Flour',
    gramsPerCup: 125,
    defaultGrams: 200,
    note: 'Weighing 200 g gives the most reliable equal-weight British sponge ratio (approx. 1½ cups + 1 tbsp).',
  },
  {
    id: 'caster-sugar',
    label: 'Caster / Superfine Sugar',
    gramsPerCup: 200,
    defaultGrams: 200,
    note: '200 g caster sugar equals 1 standard 240 ml US cup.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 200,
    note: '200 g butter equals roughly ¾ cup + 2 US tablespoons (just under 1¾ US sticks).',
  },
  {
    id: 'strawberry-jam',
    label: 'Strawberry / Raspberry Jam',
    gramsPerCup: 300,
    defaultGrams: 150,
    note: '150 g thick fruit jam measures approximately ½ US cup (~5 generous tablespoons).',
  },
  {
    id: 'double-cream',
    label: 'Double / Heavy Whipping Cream',
    gramsPerCup: 238,
    defaultGrams: 248,
    note: '250 ml cold double or heavy whipping cream equals about 1 US cup + 2 tsp (248 g).',
  },
  {
    id: 'icing-sugar',
    label: 'Icing / Powdered Sugar (sifted)',
    gramsPerCup: 120,
    defaultGrams: 20,
    note: '20 g sifted icing sugar equals ~2½ level tablespoons for lightly sweetened whipped cream.',
  },
  {
    id: 'whole-milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 31,
    note: '2 tablespoons (30 ml) whole milk weigh roughly 31 g.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const VICTORIA_SPONGE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Preheated Oven',
    detail: '180°C conventional / 160°C fan / 350°F, centre shelf.',
    iconKey: 'flame',
  },
  {
    name: 'Two 8-Inch (20 cm) Sandwich Tins',
    detail: 'Matching round tins greased and lined on the base with parchment rounds.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Kitchen Scale',
    detail: 'Guarantees the classic British equal-weight butter, sugar, egg, and flour balance.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Hand or Stand Mixer',
    detail: 'Creams butter and caster sugar pale and fluffy, then whips chilled cream softly.',
    iconKey: 'sparkles',
  },
  {
    name: 'Large Mixing Bowl & Fine Sieve',
    detail: 'Sifting self-raising flour aerates the crumb and finishes the top with fine icing sugar.',
    iconKey: 'bowl',
  },
  {
    name: 'Wide Silicone Spatula',
    detail: 'Folds sifted flour cleanly without knocking out trapped air.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack',
    detail: 'Cools both golden sponges completely so whipped cream stays thick and billowy.',
    iconKey: 'circle',
  },
  {
    name: 'Palette Knife & Cake Stand',
    detail: 'Spreads jam evenly, swirls soft whipped cream, and showcases the iconic bare-sided layers.',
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

export const VICTORIA_SPONGE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Mise en Place',
    title: 'Preheat Oven and Weigh Equal-Weight Sponge Ingredients',
    instruction:
      'Set an oven rack in the centre and preheat to 180°C conventional (160°C fan / 350°F). Bring unsalted butter (200 g), 4 large eggs (~200 g shelled), and whole milk (2 tbsp / 30 ml) to cool room temperature (about 19–20°C / 66–68°F), while keeping double/heavy whipping cream (250 ml) chilled in the fridge until assembly. Weigh caster sugar (200 g), self-raising flour (200 g), extra baking powder (½ tsp), pure vanilla extract (1½ tsp + ½ tsp for cream), strawberry or raspberry jam (150 g), and icing sugar (20 g for cream + 10 g for dusting).',
    durationHint: '6 min',
    tip: 'If using plain/all-purpose flour instead of UK self-raising flour, whisk 200 g plain flour with 2 tsp baking powder and ¼ tsp fine sea salt, and omit the extra ½ tsp baking powder.',
    image: VICTORIA_SPONGE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of classic British Victoria Sponge Cake ingredients arranged around two parchment-lined 8-inch round tins on a weathered cream wooden table including cubed unsalted butter, caster sugar, four brown eggs, self-raising flour with fine-mesh sieve, baking powder, vanilla extract, milk, ruby strawberry jam, chilled double cream, and icing sugar',
    imageCaption: 'The classic British equal-weight ratio (200 g butter, sugar, eggs, and flour) ensures a balanced, tender rise.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Prepare Sandwich Tins',
    title: 'Grease and Base-Line Two 8-Inch (20 cm) Round Cake Tins',
    instruction:
      'Lightly butter the bases and inner rims of two matching 8-inch (20 cm) round sandwich tins. Press a neatly trimmed round of baking parchment flat onto the bottom of each tin so both golden sponge layers turn out cleanly with crisp, intact edges.',
    durationHint: '3 min',
    tip: 'Using two matching tins of the same metal weight and diameter ensures both sponges rise to the exact same height and finish baking together.',
    image: VICTORIA_SPONGE_IMAGES.prepareTins,
    imageAlt:
      'Home baker in a soft chambray-blue linen apron pressing a neatly cut white baking parchment circle flat onto the lightly buttered base of one of two matching 8-inch round silver sandwich tins beside a butter dish, pastry brush, and scissors on a cream cottage table',
    imageCaption: 'Butter and base-line both matching 8-inch sandwich tins so the sponges release cleanly.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Cream Butter & Sugar',
    title: 'Beat Softened Butter and Caster Sugar Until Pale, Light, and Fluffy',
    instruction:
      'Place softened unsalted butter (200 g) and caster sugar (200 g) into a large mixing bowl. Beat with an electric hand mixer (or stand mixer fitted with the paddle attachment) on medium-high speed for 3–4 minutes, scraping down the bowl sides halfway, until the mixture turns very pale cream, airy, and visibly fluffy.',
    durationHint: '4 min',
    tip: 'Thorough creaming traps thousands of fine air bubbles inside the butter—this is the secret to a feather-light Victoria Sponge without beating egg whites separately.',
    image: VICTORIA_SPONGE_IMAGES.creamingButter,
    imageAlt:
      'Home baker wearing a soft chambray-blue linen apron beating softened unsalted butter and caster sugar inside a cream stoneware mixing bowl with an electric hand mixer until pale ivory, airy, and fluffy beside four eggs on a cottage table',
    imageCaption: 'Beat until very pale ivory and light—rushed creaming leads to a heavier, flatter sponge.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Eggs & Vanilla',
    title: 'Beat in the Eggs One at a Time with Pure Vanilla Extract',
    instruction:
      'Crack the 4 room-temperature eggs into a jug and add them one at a time on medium speed, beating about 25 seconds after each egg until fully emulsified before adding the next. If the batter looks slightly loose or close to curdling on the third or fourth egg, add 1 tablespoon of your measured self-raising flour right along with the egg. Beat in 1½ teaspoons of pure vanilla extract and scrape down the sides cleanly.',
    durationHint: '3 min',
    tip: 'Room-temperature eggs prevent cold-shock curdling and keep the emulsion satin-smooth.',
    image: VICTORIA_SPONGE_IMAGES.eggsVanilla,
    imageAlt:
      'Home baker in a chambray-blue linen apron pouring a room-temperature egg from a white porcelain jug into pale fluffy creamed butter and caster sugar inside a cream stoneware bowl beside a bottle of pure vanilla extract and measuring teaspoon on a cottage table',
    imageCaption: 'Add room-temperature eggs gradually from a jug so the creamed butter stays smooth and emulsified.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Sift & Gently Fold',
    title: 'Fold in Sifted Self-Raising Flour and Adjust to Dropping Consistency',
    instruction:
      'Sift the self-raising flour (200 g) and ½ teaspoon baking powder directly over the creamed mixture in two gentle halves. Using a wide silicone spatula or large metal spoon, cut down through the centre and fold up around the bowl edges in a figure-of-eight motion just until no dry flour pockets remain. Add 1–2 tablespoons (15–30 ml) of room-temperature whole milk only if needed so the batter reaches a soft "dropping consistency"—it should fall slowly and smoothly off a tilted spoon with a light tap.',
    durationHint: '3 min',
    tip: 'Never beat the flour on high speed; overworking gluten turns a delicate British sponge chewy and domed.',
    image: VICTORIA_SPONGE_IMAGES.foldingFlour,
    imageAlt:
      'Home baker in a chambray-blue linen apron gently folding freshly sifted self-raising flour into pale-golden creamed butter-and-egg batter inside a stoneware bowl using a pale-grey silicone spatula beside a fine-mesh sieve on a cream wooden table',
    imageCaption: 'Gentle figure-of-eight folds preserve every bit of trapped air for a soft, bouncy crumb.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Divide Batter Evenly',
    title: 'Divide the Batter Equally Between Both Prepared Tins',
    instruction:
      'Spoon the silky sponge batter evenly into the two lined 8-inch tins (weigh about 400–415 g per tin if using a digital scale). Gently level the surface of each tin with the back of a spoon or small offset spatula, making a barely perceptible dip in the very centre so the cakes bake level instead of peaking.',
    durationHint: '2 min',
    image: VICTORIA_SPONGE_IMAGES.fillTins,
    imageAlt:
      'Home baker in a chambray-blue linen apron gently levelling pale-golden Victoria Sponge batter evenly inside two parchment-lined 8-inch round silver sandwich tins with a small offset spatula beside the emptied stoneware bowl and silicone spatula',
    imageCaption: 'Level both tins evenly so both sponge layers bake to the same height at the same pace.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Bake Until Golden',
    title: 'Bake at 180°C (160°C Fan / 350°F) for 22–25 Minutes',
    instruction:
      'Place both tins side-by-side on the centre shelf of the preheated oven with a small gap between them so heat circulates evenly. Bake for 22–25 minutes—resist opening the oven door during the first 18 minutes so cool air cannot collapse the rising sponges—until the tops are evenly warm golden-brown and the edges are just starting to pull away from the tin sides.',
    durationHint: '22–25 min',
    image: VICTORIA_SPONGE_IMAGES.bakingOven,
    imageAlt:
      'Two matching 8-inch round silver sandwich cake tins spaced side-by-side on the centre metal wire oven rack holding classic Victoria Sponge layers baking and rising into even warm golden-brown tops',
    imageCaption: 'Spacing both tins on the centre rack ensures steady heat circulation and an even golden rise.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Test & Cool Completely',
    title: 'Check Springiness and Cool Both Sponge Layers Completely on a Wire Rack',
    instruction:
      'Test at minute 22: lightly press the centre of each sponge with a clean fingertip (it should spring back gently with no dent) and confirm a wooden skewer inserted into the centre comes out completely clean. Cool the sponges in their tins for 5–10 minutes to firm up, run a thin palette knife around the rims, turn out gently onto a wire cooling rack, peel away the parchment circles, turn right-side up, and cool completely to room temperature (about 45 minutes) before adding jam and fresh cream.',
    durationHint: '45 min cool',
    tip: 'Even slight lingering warmth inside the sponge will melt freshly whipped cream on contact—patience here guarantees crisp, clean sandwich layers.',
    image: VICTORIA_SPONGE_IMAGES.testAndCool,
    imageAlt:
      'Two freshly baked warm golden 8-inch Victoria Sponge layers resting upright side-by-side on a stainless wire cooling rack while the baker checks the centre with a clean wooden skewer, with peeled parchment and empty tins behind on a cream cottage table',
    imageCaption: 'Confirm a spotless skewer and cool both golden layers fully on a wire rack before filling.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Whip Cream & Fill',
    title: 'Whip Chilled Cream Softly, Spread Jam, and Layer Fresh Cream on Bottom Sponge',
    instruction:
      'In a chilled bowl, whip cold double cream or heavy whipping cream (250 ml) with 20 g (2½ tbsp) sifted icing sugar and ½ teaspoon pure vanilla extract on medium speed just until thick, billowy soft-to-medium peaks hold their shape cleanly (stop immediately before cream turns grainy). Place the flatter cooled sponge layer flat-side up on your serving cake stand. Stir strawberry or raspberry jam (150 g) gently in its dish so it spreads effortlessly, smooth it evenly to within 1 cm (½ inch) of the outer rim, then spoon or gently swirl the freshly whipped cream evenly on top of the jam.',
    durationHint: '7 min',
    tip: 'Leaving a small 1 cm border around the edge lets the jam and billowy cream press gently out to the rim when you set the top sponge on, without spilling over.',
    image: VICTORIA_SPONGE_IMAGES.jamAndCream,
    imageAlt:
      'Home baker in a chambray-blue linen apron spooning and swirling thick billowy freshly whipped white cream cleanly over glossy ruby strawberry jam spread on a completely cooled bare-sided golden sponge layer resting on a fluted white bone-china cake stand, with the second sponge waiting on a wire rack behind',
    imageCaption: 'Spread glossy berry jam first, then layer softly whipped cream generously over the jam.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Top, Dust & Serve',
    title: 'Set the Second Sponge Layer on Top, Dust with Icing Sugar, and Slice',
    instruction:
      'Lift the second completely cooled golden sponge layer gently and set it right-side up (baked golden top facing up) straight over the whipped cream, pressing only the lightest touch so the filling stays tall and plush. Hold a small fine-mesh sieve over the cake and tap lightly to dust 1 tablespoon (10 g) of white icing sugar across the bare golden top. Leave the sides completely unfrosted in classic British style, slice with a clean serrated knife into 10 neat wedges, and serve chilled or lightly rested alongside a pot of tea.',
    durationHint: '3 min',
    image: VICTORIA_SPONGE_IMAGES.assembleDustSugar,
    imageAlt:
      'Home baker wearing a soft chambray-blue linen apron tapping a small stainless fine-mesh sieve to dust a delicate snowy mist of white icing sugar over the bare golden top of an assembled whole two-layer British Victoria Sponge Cake filled with ruby strawberry jam and thick whipped cream on a fluted bone-china stand',
    imageCaption: 'A light snowy dusting of icing sugar over bare golden layers keeps the presentation authentically British.',
  },
];

export const VICTORIA_SPONGE_ASSEMBLY_GUIDE = {
  title: 'Classic British Jam, Fresh Whipped Cream & Assembly Guide',
  summary:
    'Unlike iced celebration cakes, a traditional Victoria Sponge leaves its golden sides completely bare so the twin sponge layers, vivid ruby jam, and billowy cream remain the centrepiece.',
  columns: [
    {
      heading: 'Getting the Jam & Fresh Cream Balance Right',
      points: [
        'Best Jam Choices: Classic British cooks favour good-quality strawberry conserve or bright, slightly tart raspberry jam (150 g / ½ cup) to cut cleanly through buttery vanilla sponge and rich dairy cream.',
        'Whipped Cream Texture: Whip cold double cream or heavy whipping cream (35–48% fat) with 20 g sifted icing sugar and ½ tsp vanilla only to billowy soft-medium peaks. Overwhipping turns cream stiff and buttery.',
        'Buttercream Option (Make-Ahead): If you need the cake to sit out for a longer afternoon-tea buffet without refrigeration, swap fresh whipped cream for classic vanilla buttercream (115 g softened unsalted butter beaten with 225 g sifted icing sugar, 1 tbsp milk, and ½ tsp vanilla).',
      ],
    },
    {
      heading: 'Clean Layering, Dusting & Slicing Tips',
      points: [
        'Jam Before Cream: Spreading stirred jam directly onto the bottom sponge gives the whipped cream a stable bed and keeps juicy fruit brightness centred in every bite.',
        'Dust Right Before Serving: Fine icing sugar absorbs moisture over time in the refrigerator—dust the top lightly just before bringing the cake to the table, or add a fresh light dusting after chilling.',
        'Neat Tea-Room Slices: Wipe a long serrated bread knife with a damp cloth between cuts and saw gently through the top sponge before pressing straight down so the soft whipped cream does not squeeze out.',
      ],
    },
  ],
} as const;

export const VICTORIA_SPONGE_TIPS = [
  {
    title: 'Weigh Your Ingredients Equally',
    detail:
      'Classic British Victoria Sponge relies on equal weights of butter, caster sugar, shelled eggs, and self-raising flour (200 g each). A digital kitchen scale prevents heavy or dry sponges.',
  },
  {
    title: 'Use Softened—Never Melted—Butter',
    detail:
      'Cool room-temperature butter (~19°C / 66°F) should yield softly to a fingertip without looking oily. Melted butter cannot trap the microscopic air bubbles needed for airy lift.',
  },
  {
    title: 'Prevent Curdling When Adding Eggs',
    detail:
      'Use room-temperature eggs and beat them in one at a time. If the mixture looks slightly separated on the final egg, beat in 1 tablespoon of the measured flour to bring it right back together.',
  },
  {
    title: 'Fold Flour Gently by Hand',
    detail:
      'Once sifted self-raising flour enters the bowl, switch from electric beaters to a wide spatula or metal spoon and fold just until combined so the crumb stays light and fluffy.',
  },
  {
    title: 'Check Dropping Consistency Before Baking',
    detail:
      'The batter should fall smoothly off a tilted spoon with a light flick. If your eggs were slightly smaller, stir in 1–2 tablespoons of room-temperature whole milk to loosen it gently.',
  },
  {
    title: 'Do Not Open the Oven Door Early',
    detail:
      'Keep the oven closed for at least the first 18 minutes of baking—a sudden rush of cool air before the crumb sets causes classic sponge layers to sink in the middle.',
  },
  {
    title: 'Cool Completely Before Filling with Cream',
    detail:
      'Allow at least 45 minutes on a wire rack until both sponges feel completely cool to the touch; even mild warmth turns whipped double cream runny within minutes.',
  },
  {
    title: 'Rest Refrigerated Slices Briefly Before Eating',
    detail:
      'Because this cake is made with real butter and fresh cream, refrigerate the assembled cake safely, then let cut slices sit out 10–15 minutes before enjoying so the sponge softens beautifully.',
  },
];

export const VICTORIA_SPONGE_STORAGE_NOTE =
  'Dairy Food Safety Note: Because this Victoria Sponge Cake is filled with fresh whipped dairy cream, never store the assembled cake at room temperature. Refrigerate promptly in an airtight cake container (best within 2 days) and keep total unrefrigerated serving time under 2 hours. Unfilled bare sponge layers can be wrapped and kept cool at room temperature for up to 2 days or frozen up to 3 months.';

export const VICTORIA_SPONGE_STORAGE = [
  {
    method: 'Refrigerator (Assembled)',
    duration: 'Up to 2 days (best fresh)',
    detail:
      'Store the jam-and-cream-filled cake in a covered airtight container in the refrigerator. Rest individual slices 10–15 minutes before serving so the buttery sponge softens while the cream stays cool.',
  },
  {
    method: 'Make-Ahead (Unfilled Sponges)',
    duration: 'Up to 2 days cool room temp',
    detail:
      'Wrap completely cooled bare sponge layers tightly in cling film and store in an airtight tin at cool room temperature, then fill with jam and freshly whipped cream just before serving.',
  },
  {
    method: 'Freezer (Unfilled Sponges)',
    duration: 'Up to 3 months',
    detail:
      'Double-wrap cooled unfilled sponge layers in cling film and foil, freeze flat, and thaw wrapped overnight in the fridge before filling with jam, cream, and fresh icing sugar.',
  },
  {
    method: 'Freezing Assembled Cake',
    duration: 'Not recommended',
    detail:
      'Fresh whipped dairy cream separates and weeps water upon thawing; always freeze bare sponge layers first and whip fresh cream on the day you serve.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const VICTORIA_SPONGE_FAQS: FaqItem[] = [
  {
    question: 'What is the difference between a sponge cake and a Victoria sponge?',
    answer:
      'Sponge cake is a broad category of light, airy cakes made using several different recipes and methods—including fatless whisked sponges (like Genoese or ribbon-stage whole-egg sponges) that rely mainly on whipped eggs for lift. A traditional Victoria Sponge (also called a Victoria sandwich) is a specific British cake made with two rich yet light vanilla butter-sponge layers baked in shallow 8-inch round tins, sandwiched with strawberry or raspberry jam and commonly freshly whipped cream (or vanilla buttercream). Its hallmark presentation leaves the golden sponge sides completely unfrosted so the jam and cream filling shows cleanly between the layers, finished simply with a light dusting of icing or caster sugar on top.',
  },
  {
    question: 'What is Victoria sponge?',
    answer:
      'Victoria Sponge is a classic traditional British afternoon-tea cake made of two soft, golden vanilla sponge layers sandwiched together with fruity berry jam—most often strawberry or raspberry—and usually a generous layer of freshly whipped cream. Instead of covering the exterior in thick icing, it is presented with bare golden sides and a delicate dusting of icing sugar lightly sifted over the top.',
  },
  {
    question: 'What are the ingredients for Victoria Sponge Cake?',
    answer:
      'This recipe uses traditional equal-weight British sponge ingredients: softened unsalted butter (200 g) for rich flavour and aeration, caster sugar (200 g) to sweeten and lighten the creamed butter, 4 room-temperature large eggs (~200 g) for structure and lift, sifted self-raising flour (200 g) with ½ teaspoon extra baking powder for an even, tender rise, pure vanilla extract (1½ tsp) for warm aroma, and 2 tablespoons of whole milk to bring the batter to a soft dropping consistency. For the classic filling and finish, it uses strawberry or raspberry jam (150 g), cold double or heavy whipping cream (250 ml) whipped lightly with 20 g sifted icing sugar and ½ teaspoon pure vanilla extract, plus 10 g icing sugar for dusting the top (with optional fresh berries on the side).',
  },
  {
    question: 'What is the secret to a good Victoria sponge?',
    answer:
      'Great Victoria Sponge comes down to precision and gentle technique: weigh your butter, sugar, eggs, and flour accurately on a kitchen scale; use cool room-temperature butter and eggs so they emulsify cleanly without curdling; cream the butter and caster sugar thoroughly for 3–4 minutes until very pale and fluffy; beat the eggs in gradually one at a time; sift and gently fold the self-raising flour in by hand without overmixing; and bake at 180°C (160°C fan / 350°F) without opening the oven door early or overbaking past 22–25 minutes. Finally, always cool both golden sponge layers completely on a wire rack (about 45 minutes) before adding jam and whipped cream—even faint residual warmth will melt fresh dairy cream on contact.',
  },
  {
    question: 'How do you make a classic Victoria Sponge Cake with jam and cream?',
    answer:
      'Start by preheating the oven to 180°C (160°C fan / 350°F), buttering and parchment-lining two 8-inch (20 cm) round sandwich tins, and weighing your room-temperature ingredients accurately. Cream the butter and caster sugar until pale and airy, beat in the eggs one at a time with vanilla extract, then gently fold in the sifted self-raising flour and baking powder (adding 1–2 tablespoons of milk if needed for dropping consistency). Divide the batter equally between both tins, bake 22–25 minutes until golden and a centre skewer comes out clean, and cool both sponges completely on a wire rack. Once cold, spread stirred strawberry or raspberry jam over the bottom sponge, top generously with softly whipped sweetened cream, set the second sponge gently on top, and finish with a light dusting of icing sugar—following the exact quantities and timings in the recipe card for reliable results.',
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

export const VICTORIA_SPONGE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe',
    title: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
    summary:
      'Classic whipped whole-egg ribbon sponge cake with warm milk and melted butter for an ultra-light golden crumb.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/vanilla-sponge-cake-hero.jpg',
    imageAlt: 'Best Vanilla Sponge Cake slice showcasing light airy golden crumb dusted with powdered sugar',
    prepMinutes: 20,
    cookMinutes: 32,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    title: 'Moist Vanilla Cake Recipe (Soft, Rich & Buttery)',
    summary:
      'Two-layer creamed butter vanilla cake enriched with full-fat sour cream and finished in silky vanilla bean buttercream.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    imageAlt: 'Moist Vanilla Cake frosted with silky vanilla bean buttercream beside two freshly cut slices',
    prepMinutes: 25,
    cookMinutes: 28,
  },
  {
    to: '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake',
    title: 'Easy Eggless Carrot Cake Recipe (Moist, Soft & Homemade)',
    summary:
      'Tender egg-free spiced carrot cake made with thick plain yogurt, fresh carrots, and swirled cream cheese frosting.',
    badge: 'Carrot Cakes',
    image: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
    imageAlt: 'Easy Eggless Carrot Cake slice with cream cheese frosting on stoneware plate',
    prepMinutes: 20,
    cookMinutes: 38,
  },
];

export const VICTORIA_SPONGE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'classic-black-forest-cake',
  'rich-dark-chocolate-fudge-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateVictoriaSpongeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    VICTORIA_SPONGE_META.minServings,
    Math.min(
      VICTORIA_SPONGE_META.maxServings,
      Math.round(servings) || VICTORIA_SPONGE_META.baseServings,
    ),
  );
  const scale = safeServings / VICTORIA_SPONGE_META.baseServings;

  const baseTotals = VICTORIA_SPONGE_INGREDIENTS.filter(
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

  const base = VICTORIA_SPONGE_META.baseServings;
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

export function formatVictoriaSpongeScaledQuantity(value: number): string {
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

export function formatVictoriaSpongeCupFraction(cups: number): string {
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
