export const EGGLESS_SPONGE_SLUG = 'eggless-sponge-cake-recipe';
export const EGGLESS_SPONGE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-sponge-cake-recipe';

export const EGGLESS_SPONGE_IMAGES = {
  hero: '/src/assets/images/eggless-sponge-cake-hero.webp',
  heroAlt:
    'Homemade eggless vanilla sponge cake with a soft fluffy crumb and freshly cut slices.',
  ingredients: '/src/assets/images/eggless-sponge-cake-ingredients.webp',
  ingredientsAlt:
    'Measured eggless sponge cake ingredients in glass bowls and a milk pitcher: all-purpose flour, granulated sugar, plain yogurt, whole milk, neutral vegetable oil, baking powder, baking soda, fine salt, pure vanilla extract and white vinegar.',
  step01: '/src/assets/images/eggless-sponge-cake-step-01.webp',
  step02: '/src/assets/images/eggless-sponge-cake-step-02.webp',
  step03: '/src/assets/images/eggless-sponge-cake-step-03.webp',
  step04: '/src/assets/images/eggless-sponge-cake-step-04.webp',
  step05: '/src/assets/images/eggless-sponge-cake-step-05.webp',
  step06: '/src/assets/images/eggless-sponge-cake-step-06.webp',
  step07: '/src/assets/images/eggless-sponge-cake-step-07.webp',
  step08: '/src/assets/images/eggless-sponge-cake-step-08.webp',
  step09: '/src/assets/images/eggless-sponge-cake-step-09.webp',
  step10: '/src/assets/images/eggless-sponge-cake-step-10.webp',
  step11: '/src/assets/images/eggless-sponge-cake-step-11.webp',
  step12: '/src/assets/images/eggless-sponge-cake-step-12.webp',
  step13: '/src/assets/images/eggless-sponge-cake-step-13.webp',
  step14: '/src/assets/images/eggless-sponge-cake-step-14.webp',
  step15: '/src/assets/images/eggless-sponge-cake-step-15.webp',
  step16: '/src/assets/images/eggless-sponge-cake-step-16.webp',
} as const;

export const EGGLESS_SPONGE_META = {
  title: 'Eggless Sponge Cake Recipe – Soft, Fluffy & Light Homemade Cake',
  seoTitle: 'Eggless Sponge Cake Recipe – Soft, Fluffy & Light Homemade Cake',
  metaDescription:
    'Bake a soft, fluffy and light homemade eggless vanilla sponge cake with yogurt, milk, oil, and gentle leavening. Includes 1–20 serving and calorie calculators, ingredient-specific grams-to-cups converter, storage tips, and 10 FAQs.',
  shortSummary:
    'A delicate, airy, and evenly baked homemade eggless vanilla sponge cake crafted with balanced plain yogurt, milk, light neutral oil, vinegar, and dual leavening for a tender, feather-light crumb—100% egg-free and beginner-friendly.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Vanilla and Sponge Cakes',
  subcategorySlug: 'vanilla-and-sponge-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 15,
  cookMinutes: 30,
  coolMinutes: 45,
  totalActiveMinutes: 15,
  totalMinutes: 90,
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan (2 inches / 5 cm deep)',
  baseServings: 8,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'International Home Baking',
  dietaryLabel: 'Egg-Free · Vegetarian (Contains Dairy & Wheat — Not Vegan)',
  tags: [
    'Eggless Sponge Cake',
    'Soft & Airy Crumb',
    'No Eggs',
    'Beginner Friendly',
    'Plain or Frosted',
  ],
  keywords: [
    'eggless sponge cake recipe',
    'soft eggless sponge cake',
    'fluffy eggless vanilla cake',
    'light eggless sponge cake',
    'homemade eggless sponge cake',
    'vanilla sponge cake without eggs',
    'easy eggless vanilla cake recipe',
    'moist eggless sponge cake',
    'eggless vanilla sponge cake recipe',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_SPONGE_QUICK_JUMP: QuickJumpItem[] = [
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

export type EgglessSpongeIngredientGroup = 'Dry Ingredients' | 'Wet Ingredients';

export interface EgglessSpongeIngredient {
  id: string;
  group: EgglessSpongeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const EGGLESS_SPONGE_INGREDIENTS: EgglessSpongeIngredient[] = [
  {
    id: 'esc-flour',
    group: 'Dry Ingredients',
    name: 'All-purpose flour / plain flour (spooned and levelled)',
    amount: 190,
    unit: 'g',
    altMeasure: '1½ cups',
    metricGrams: 190,
    notes: 'Weighing 190 g (or spooning lightly and levelling) keeps the sponge feather-light rather than dense.',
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
    id: 'esc-sugar',
    group: 'Dry Ingredients',
    name: 'Granulated white sugar (or caster sugar)',
    amount: 150,
    unit: 'g',
    altMeasure: '¾ cup',
    metricGrams: 150,
    notes: 'Whisks smoothly into plain yogurt to tenderise the crumb and help create a delicate golden top.',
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
    id: 'esc-baking-powder',
    group: 'Dry Ingredients',
    name: 'Baking powder (fresh, double-acting)',
    amount: 1,
    unit: 'tsp',
    altMeasure: '4 g',
    metricGrams: 4,
    notes: 'Delivers steady oven lift throughout the 30-minute bake.',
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
    id: 'esc-baking-soda',
    group: 'Dry Ingredients',
    name: 'Baking soda (bicarbonate of soda, fresh)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2.5 g',
    metricGrams: 2.5,
    notes: 'Reacts with plain yogurt and white vinegar to generate fine, airy micro-bubbles.',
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
    id: 'esc-salt',
    group: 'Dry Ingredients',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.5 g',
    metricGrams: 1.5,
    notes: 'Balances sweetness and highlights gentle vanilla notes.',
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
    id: 'esc-yogurt',
    group: 'Wet Ingredients',
    name: 'Plain unsweetened yogurt (room temperature)',
    amount: 120,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 120,
    notes: 'Supplies gentle lactic acidity, tender protein structure, and soft moisture without eggs.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.5,
      carbsG: 4.7,
      fatG: 3.3,
      saturatedFatG: 2.1,
      sugarG: 4.7,
      fibreG: 0,
      sodiumMg: 46,
    },
  },
  {
    id: 'esc-milk',
    group: 'Wet Ingredients',
    name: 'Whole milk (room temperature)',
    amount: 120,
    unit: 'ml',
    altMeasure: '½ cup (124 g)',
    metricGrams: 124,
    notes: 'Hydrates the sifted flour cleanly into a light, pourable ribbon sponge batter.',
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
    id: 'esc-oil',
    group: 'Wet Ingredients',
    name: 'Neutral vegetable oil (sunflower, canola, or light vegetable)',
    amount: 80,
    unit: 'ml',
    altMeasure: '⅓ cup (73 g)',
    metricGrams: 73,
    notes: 'Keeps the sponge soft and springy without the heaviness of a dense butter or pound cake.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 11.5,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'esc-vanilla',
    group: 'Wet Ingredients',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Infuses a clean, classic bakery vanilla aroma throughout the light crumb.',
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
    id: 'esc-vinegar',
    group: 'Wet Ingredients',
    name: 'White vinegar',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '15 ml',
    metricGrams: 15,
    notes: 'Boosts the baking-soda reaction for an airy, open sponge structure; completely undetectable in flavour once baked.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 18,
      proteinG: 0,
      carbsG: 0.04,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0.04,
      fibreG: 0,
      sodiumMg: 2,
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

export const EGGLESS_SPONGE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose Flour',
    gramsPerCup: 125,
    defaultGrams: 190,
    note: '190 g spooned-and-levelled all-purpose flour equals roughly 1½ standard 240 ml US cups.',
  },
  {
    id: 'sugar',
    label: 'Granulated Sugar',
    gramsPerCup: 200,
    defaultGrams: 150,
    note: '150 g granulated sugar measures ¾ level US cup.',
  },
  {
    id: 'yogurt',
    label: 'Plain Yogurt',
    gramsPerCup: 240,
    defaultGrams: 120,
    note: '120 g plain unsweetened yogurt equals ½ standard US cup.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 124,
    note: '120 ml whole milk equals ½ US cup (~124 g).',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 73,
    note: 'Oil is lighter than water: 80 ml (⅓ US cup) weighs approximately 73 g.',
  },
  {
    id: 'baking-powder',
    label: 'Baking Powder',
    gramsPerCup: 192,
    defaultGrams: 4,
    note: '1 level teaspoon of baking powder weighs ~4 g (1 tablespoon ≈ 12 g).',
  },
  {
    id: 'baking-soda',
    label: 'Baking Soda',
    gramsPerCup: 240,
    defaultGrams: 2.5,
    note: '½ level teaspoon of baking soda weighs ~2.5 g (1 teaspoon ≈ 5 g).',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (for optional buttercream)',
    gramsPerCup: 227,
    defaultGrams: 115,
    note: '115 g unsalted butter equals ½ US cup (1 standard stick).',
  },
  {
    id: 'cocoa',
    label: 'Unsweetened Cocoa Powder',
    gramsPerCup: 100,
    defaultGrams: 25,
    note: 'Sifted cocoa powder is light: 25 g measures ¼ US cup (4 tbsp).',
  },
  {
    id: 'vanilla',
    label: 'Pure Vanilla Extract',
    gramsPerCup: 208,
    defaultGrams: 10,
    note: '2 teaspoons of pure vanilla extract equal ~10 ml (~8.7–10 g).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (for optional glaze/frosting)',
    gramsPerCup: 120,
    defaultGrams: 200,
    note: '200 g sifted icing sugar equals approx. 1⅔ US cups.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const EGGLESS_SPONGE_EQUIPMENT: EquipmentItem[] = [
  {
    name: '8-Inch (20 cm) Round Cake Pan',
    detail: 'Light-coloured metal pan greased lightly and lined on the base with baking parchment.',
    iconKey: 'circle',
  },
  {
    name: 'Oven',
    detail: 'Preheated to 175°C conventional / 160°C fan / 350°F with the rack centred.',
    iconKey: 'flame',
  },
  {
    name: 'Mixing Bowls',
    detail: 'One large bowl for the wet base and final batter, plus one medium bowl for sifted dry ingredients.',
    iconKey: 'bowl',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    detail: 'Weighing flour, sugar, and yogurt in grams gives the most reliable light sponge texture.',
    iconKey: 'scale',
  },
  {
    name: 'Whisk',
    detail: 'Emulsifies yogurt, sugar, oil, and vinegar smoothly—no electric mixer required.',
    iconKey: 'sparkles',
  },
  {
    name: 'Sieve',
    detail: 'Aerates flour, baking powder, baking soda, and salt for a lump-free, evenly lifted crumb.',
    iconKey: 'bowl',
  },
  {
    name: 'Spatula',
    detail: 'Folds dry ingredients and milk gently without overworking gluten or deflating bubbles.',
    iconKey: 'utensils',
  },
  {
    name: 'Toothpick or Cake Tester',
    detail: 'Confirms a cleanly baked centre without overbaking the tender eggless sponge.',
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

export const EGGLESS_SPONGE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prepare the Oven and Cake Pan',
    title: 'Step 1 — Prepare the Oven and Cake Pan',
    instruction:
      'Set your oven rack in the centre position and preheat to 175°C conventional (160°C fan / 350°F; up to 180°C if your oven runs cool) for at least 12–15 minutes. Lightly brush an 8-inch (20 cm) round metal cake pan with neutral vegetable oil, press a fitted circle of baking parchment onto the bottom, and lightly dust the sides with flour, tapping out any excess.',
    durationHint: '3 min',
    tip: 'Proper preheating is essential for eggless sponge cakes—steady heat triggers instant lift from baking powder and baking soda the moment the pan enters the oven.',
    image: EGGLESS_SPONGE_IMAGES.step01,
    imageAlt:
      'Preheated oven next to a greased and parchment-lined 8-inch round metal cake pan ready for eggless sponge cake batter.',
    imageCaption: 'Preheat the oven fully and grease and parchment-line an 8-inch round cake pan.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Sift the Dry Ingredients',
    title: 'Step 2 — Sift the Dry Ingredients',
    instruction:
      'Bring plain unsweetened yogurt (120 g) and whole milk (120 ml) to room temperature, and measure granulated sugar (150 g), neutral vegetable oil (80 ml), pure vanilla extract (2 tsp), and white vinegar (1 tbsp). Place a fine-mesh sieve over a medium mixing bowl and sift together all-purpose flour (190 g), baking powder (1 tsp), baking soda (½ tsp), and fine sea salt (¼ tsp), then whisk briefly to aerate evenly.',
    durationHint: '4 min',
    tip: 'Always sift flour together with both raising agents so tiny clumps of baking soda break up completely and lift the entire sponge evenly.',
    image: EGGLESS_SPONGE_IMAGES.step02,
    imageAlt:
      'All-purpose flour, baking powder, baking soda and salt being sifted through a fine-mesh sieve into a clear glass mixing bowl.',
    imageCaption: 'Sift flour, baking powder, baking soda and fine salt into a clean bowl for an airy crumb.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Combine Yogurt and Sugar',
    title: 'Step 3 — Combine Yogurt and Sugar',
    instruction:
      'Add room-temperature plain unsweetened yogurt (120 g) and granulated sugar (150 g) to a large mixing bowl. Whisk briskly by hand for about 60 seconds until the sugar starts dissolving and the mixture looks smooth, creamy, and glossy.',
    durationHint: '2 min',
    tip: 'Plain unsweetened yogurt supplies moisture, mild acidity, and gentle protein structure that stand in for eggs without weighing down the sponge.',
    image: EGGLESS_SPONGE_IMAGES.step03,
    imageAlt:
      'Plain yogurt and granulated sugar being whisked together in a glass mixing bowl until smooth and creamy.',
    imageCaption: 'Whisk room-temperature plain yogurt and sugar together until smooth and glossy.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Oil, Vanilla and Vinegar',
    title: 'Step 4 — Add Oil, Vanilla and Vinegar',
    instruction:
      'Measure and pour neutral vegetable oil (80 ml), pure vanilla extract (2 tsp), and white vinegar (1 tbsp) directly into the smooth yogurt-sugar mixture.',
    durationHint: '1 min',
    tip: 'White vinegar paired with plain yogurt gives the ½ teaspoon of baking soda balanced acidity for an airy sponge rise with zero vinegar flavour after baking.',
    image: EGGLESS_SPONGE_IMAGES.step04,
    imageAlt:
      'Neutral vegetable oil being poured into the yogurt-sugar mixture alongside pure vanilla extract and white vinegar in a glass bowl.',
    imageCaption: 'Pour neutral vegetable oil, pure vanilla extract and white vinegar into the yogurt-sugar base.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Whisk the Wet Ingredients',
    title: 'Step 5 — Whisk the Wet Ingredients',
    instruction:
      'Whisk the yogurt, sugar, vegetable oil, vanilla extract, and white vinegar together thoroughly for 30–45 seconds until no floating oil streaks remain and the wet base is completely smooth, pale, and evenly emulsified.',
    durationHint: '1 min',
    tip: 'Fully emulsifying the oil before adding flour keeps the crumb fine and uniform rather than oily at the base.',
    image: EGGLESS_SPONGE_IMAGES.step05,
    imageAlt:
      'Wire whisk combining yogurt, sugar, vegetable oil, vanilla extract and vinegar into a smooth pale-cream wet mixture in a glass bowl.',
    imageCaption: 'Whisk until completely emulsified with zero oil streaks remaining.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Add the Dry Ingredients',
    title: 'Step 6 — Add the Dry Ingredients',
    instruction:
      'Add the sifted flour, baking powder, baking soda, and salt gradually into the emulsified wet mixture in two additions, gently beginning to fold with light strokes so the dry ingredients hydrate evenly without clumping.',
    durationHint: '2 min',
    tip: 'Adding dry ingredients gradually prevents flour lumps and lets you mix the batter with far fewer strokes.',
    image: EGGLESS_SPONGE_IMAGES.step06,
    imageAlt:
      'Sifted dry flour mixture being poured gradually into the smooth wet cake base in a clear glass bowl.',
    imageCaption: 'Add the sifted dry ingredients gradually over the emulsified wet mixture.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Add Milk and Mix the Batter',
    title: 'Step 7 — Add Milk and Mix the Batter',
    instruction:
      'Pour in the room-temperature whole milk (120 ml) gradually while whisking or folding gently just until the last streak of dry flour disappears and the batter looks silky and lump-free.',
    durationHint: '2 min',
    tip: 'Stop mixing the moment no dry streaks remain—overmixing develops gluten and makes an eggless sponge dense or gummy.',
    image: EGGLESS_SPONGE_IMAGES.step07,
    imageAlt:
      'Whole milk being poured from a glass pitcher into the cake batter while gently whisking until smooth.',
    imageCaption: 'Stream in room-temperature milk and mix gently just until no dry flour streaks remain.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Check the Batter Consistency',
    title: 'Step 8 — Check the Batter Consistency',
    instruction:
      'Lift your silicone spatula above the bowl to check the batter texture: it should look lightly aerated and fall back into the bowl in a smooth, steady ribbon that melts into the surface within 2–3 seconds. Add 1 tablespoon extra room-temperature milk only if your flour brand absorbs extra liquid and the batter seems overly thick.',
    durationHint: '1 min',
    tip: 'Do not keep stirring once smooth—the baking soda and vinegar are already building the fine lift your sponge needs.',
    image: EGGLESS_SPONGE_IMAGES.step08,
    imageAlt:
      'Silicone spatula lifted above a glass bowl showing smooth, pourable vanilla sponge cake batter falling in a steady ribbon.',
    imageCaption: 'Verify a smooth, silky, pourable ribbon consistency off the spatula.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Pour Batter into the Cake Pan',
    title: 'Step 9 — Pour Batter into the Cake Pan',
    instruction:
      'Immediately pour the freshly combined eggless sponge batter into your greased and parchment-lined 8-inch round cake pan, scraping every last bit cleanly from the bowl with a spatula.',
    durationHint: '1 min',
    tip: 'Transfer batter into the pan and oven promptly so you capture maximum oven spring from the active raising agents.',
    image: EGGLESS_SPONGE_IMAGES.step09,
    imageAlt:
      'Smooth pale-vanilla eggless sponge cake batter being poured steadily into a lined 8-inch round metal cake pan.',
    imageCaption: 'Pour the freshly mixed batter immediately into the prepared 8-inch round cake pan.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Level the Batter',
    title: 'Step 10 — Level the Batter',
    instruction:
      'Glide your spatula lightly across the surface of the batter to level it evenly from centre to rim, then tap the pan gently once or twice against the countertop to release large trapped air pockets without deflating the delicate aeration.',
    durationHint: '1 min',
    tip: 'Levelling the batter smoothly across the pan helps the sponge bake with an even, gently domed top instead of a sharp peak.',
    image: EGGLESS_SPONGE_IMAGES.step10,
    imageAlt:
      'Silicone spatula gently smoothing and levelling the surface of eggless vanilla cake batter inside an 8-inch round cake pan.',
    imageCaption: 'Smooth the top evenly with a spatula and tap the pan gently once to release large air bubbles.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Bake the Cake',
    title: 'Step 11 — Bake the Cake',
    instruction:
      'Place the pan on the centre oven rack and bake at 175°C (160°C fan / 350°F) for 28–32 minutes without opening the oven door during the first 24 minutes. A properly baked eggless sponge rises evenly, turns a soft light-golden colour across the top, pulls ever so slightly from the pan edges, and springs back gently when touched lightly in the centre.',
    durationHint: '28–32 min',
    tip: 'Dark nonstick pans or fan ovens may bake 2–3 minutes faster—begin checking doneness at minute 28.',
    image: EGGLESS_SPONGE_IMAGES.step11,
    imageAlt:
      'Round cake pan containing rising golden eggless sponge cake baking on the centre wire rack inside a lit preheated oven.',
    imageCaption: 'Bake on the centre rack for 28–32 minutes until evenly risen and softly golden.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Check the Doneness',
    title: 'Step 12 — Check the Doneness',
    instruction:
      'At minute 28–30, insert a clean wooden toothpick or cake tester straight into the thickest centre of the sponge. It should emerge completely clean or with just one or two tiny moist crumbs—never wet batter. If wet batter clings to it, bake 2–3 minutes longer and retest.',
    durationHint: '1 min',
    tip: 'Pull the cake promptly on a clean toothpick test—extra oven minutes quickly dry out a light 190 g sponge.',
    image: EGGLESS_SPONGE_IMAGES.step12,
    imageAlt:
      'Wooden toothpick being inserted into the centre of a freshly baked golden eggless sponge cake inside its round pan to test doneness.',
    imageCaption: 'Test the centre with a clean wooden toothpick—it should come out clean or with 1–2 moist crumbs.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Cool the Cake',
    title: 'Step 13 — Cool the Cake',
    instruction:
      'Remove the baked sponge cake from the oven and set the pan directly onto a wire cooling rack for 10 minutes. This brief rest in the pan lets the delicate eggless crumb set cleanly so it will not tear or crack during release.',
    durationHint: '10 min',
    tip: 'Always rest an eggless sponge in its pan for 10 minutes before turning out—unmoulding piping hot makes a tender crumb fragile.',
    image: EGGLESS_SPONGE_IMAGES.step13,
    imageAlt:
      'Freshly baked golden round eggless sponge cake cooling inside its 8-inch cake pan on a black wire cooling rack.',
    imageCaption: 'Rest the baked sponge in its pan on a wire rack for 10 minutes so the crumb firms up cleanly.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Release from the Pan',
    title: 'Step 14 — Release from the Pan',
    instruction:
      'Run a thin butter knife or offset spatula gently around the inner rim of the pan, invert the sponge onto the wire rack, peel off the bottom parchment paper circle, flip the cake right-side up, and let it cool completely to room temperature (about 35 minutes).',
    durationHint: '35 min cool',
    tip: 'Cooling completely upright on a wire rack allows steam to escape from the base so the crust stays light and never turns soggy.',
    image: EGGLESS_SPONGE_IMAGES.step14,
    imageAlt:
      'Whole golden round eggless vanilla sponge cake cleanly released from its pan and cooling upright on a wire rack.',
    imageCaption: 'Release cleanly onto a wire rack, peel off the parchment, and cool completely upright.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Slice the Cake',
    title: 'Step 15 — Slice the Cake',
    instruction:
      'Once completely cool, transfer the eggless sponge cake to a board or keep steady on a serving surface and use a sharp serrated knife with gentle sawing strokes to cut clean wedges—revealing the pale, feathery, evenly aerated interior crumb.',
    durationHint: '2 min',
    tip: 'Waiting until the cake is 100% cool prevents the knife from compressing the airy eggless sponge crumb.',
    image: EGGLESS_SPONGE_IMAGES.step15,
    imageAlt:
      'Cooled homemade round eggless sponge cake with one neat wedge freshly sliced out on a wire rack, revealing its soft fluffy vanilla crumb.',
    imageCaption: 'Slice gently with a serrated knife once completely cool to reveal the airy, tender crumb.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Final Serving',
    title: 'Step 16 — Final Serving',
    instruction:
      'Plate each fluffy slice of homemade eggless vanilla sponge cake and serve plain alongside hot tea, coffee, or chilled milk—or dress the completely cooled cake with your choice of optional egg-free whipped cream, classic vanilla buttercream, or light vanilla glaze below.',
    durationHint: '1 min',
    tip: 'Serve plain for classic bakery lightness, or add optional frosting only after the sponge reaches full room temperature.',
    image: EGGLESS_SPONGE_IMAGES.step16,
    imageAlt:
      'Thick freshly cut slice of soft, fluffy homemade eggless vanilla sponge cake plated on a white dessert plate with the whole cake softly visible behind.',
    imageCaption: 'Serve your light, fluffy homemade eggless sponge cake plain or finish with an optional frosting below.',
  },
];

export interface OptionalFinishOption {
  name: string;
  prepTime: string;
  ingredients: string[];
  method: string;
  applicationAndDecor: string;
  storageNote: string;
}

export const EGGLESS_SPONGE_OPTIONAL_FINISHES = {
  title: 'Optional Frosting & Glaze Finishes (All Egg-Free)',
  summary:
    'A classic eggless vanilla sponge cake is light, aromatic, and genuinely delicious served completely plain without any frosting. If you are dressing it up for tea time or a celebration, wait until the sponge cools completely and choose one of these three easy egg-free options.',
  options: [
    {
      name: '1. Vanilla Whipped Cream',
      prepTime: '5 min',
      ingredients: [
        '240 ml (1 cup) cold heavy whipping cream / double cream (35%+ fat)',
        '25 g (3 tbsp) sifted powdered / icing sugar',
        '1 tsp pure vanilla extract',
      ],
      method:
        'Chill the mixing bowl and whisk/beaters 10 minutes first. Whip cold heavy cream, sifted icing sugar, and pure vanilla extract on medium-high speed just until soft-to-medium peaks hold cleanly—stop before it turns grainy.',
      applicationAndDecor:
        'Swoop lightly over the top of the completely cooled sponge with the back of a spoon, or split the cooled sponge horizontally into two thin layers with fresh sliced strawberries and whipped cream in the middle.',
      storageNote:
        'Perishable dairy cream—refrigerate promptly in an airtight container, keep out under 2 hours while serving, and enjoy within 2 days.',
    },
    {
      name: '2. Classic Vanilla Buttercream',
      prepTime: '6 min',
      ingredients: [
        '115 g (½ cup / 1 stick) unsalted butter, softened',
        '200 g (1⅔ cups) sifted powdered / icing sugar',
        '1½–2 tbsp (22–30 ml) whole milk',
        '1 tsp pure vanilla extract + tiny pinch of fine salt',
      ],
      method:
        'Beat softened butter on medium-high speed 2 minutes until pale and creamy. Mix in sifted icing sugar gradually on low speed, then beat in vanilla extract, salt, and milk until light and smoothly spreadable.',
      applicationAndDecor:
        'Spread a delicate rustic swirl across the cooled top with a spatula or pipe simple border rosettes; garnish lightly with white chocolate shavings or toasted almond flakes.',
      storageNote:
        'Keep covered in a cool room briefly for same-day serving, or refrigerate airtight up to 4 days (let chilled slices sit 15 minutes before serving).',
    },
    {
      name: '3. Light Vanilla Glaze',
      prepTime: '4 min',
      ingredients: [
        '100 g (¾ cup + 1 tbsp) sifted powdered / icing sugar',
        '1½–2 tbsp (22–30 ml) whole milk',
        '1 tsp pure vanilla extract + tiny pinch of salt',
      ],
      method:
        'Whisk sifted icing sugar, pure vanilla extract, salt, and 1½ tablespoons milk in a small bowl until glossy and pourable, adding up to ½ tablespoon more milk only if needed.',
      applicationAndDecor:
        'Drizzle neatly across the top of the cooled sponge with a spoon so thin translucent ribbons decorate the light golden crust without weighing down the airy sponge. Sets gently in 15 minutes.',
      storageNote:
        'Store airtight in a cool, dry kitchen for 1–2 days or refrigerate in warm, humid weather.',
    },
  ] as OptionalFinishOption[],
} as const;

export const EGGLESS_SPONGE_TIPS = [
  {
    title: 'Measure Flour Accurately by Weight',
    detail:
      'Using a digital scale for 190 g flour prevents accidentally packing 20–30 g extra into a measuring cup—the fastest way to turn a light sponge dense.',
  },
  {
    title: 'Use Room-Temperature Yogurt & Milk',
    detail:
      'Setting plain yogurt and milk out 20–30 minutes ahead helps the oil emulsify seamlessly and ensures an even, high oven rise.',
  },
  {
    title: 'Verify Baking Powder & Baking Soda Are Fresh',
    detail:
      'Without eggs, fresh raising agents supply the entire lifting power. Replace tins older than 6 months so your sponge never bakes flat.',
  },
  {
    title: 'Fold Gently—Never Overmix the Batter',
    detail:
      'Stop folding the second no dry flour streaks remain. Vigorous whisking after adding flour builds tough gluten and eliminates airy sponge texture.',
  },
  {
    title: 'Check for Smooth Ribbon Batter Consistency',
    detail:
      'The batter should fall from a spatula in a light, continuous ribbon. Adjust with 1 tbsp milk only if your flour brand runs unusually absorbent.',
  },
  {
    title: 'Preheat Fully Before Mixing Wet & Dry',
    detail:
      'Because vinegar activates baking soda immediately, your 175°C (350°F) oven should be completely hot so the filled pan goes straight onto the centre rack.',
  },
  {
    title: 'Avoid Overbaking the Delicate Sponge',
    detail:
      'Check at minute 28 with a clean toothpick and pull the cake as soon as it emerges clean or with 1–2 moist crumbs so the crumb stays pillowy.',
  },
  {
    title: 'Cool Completely on a Wire Rack Before Slicing',
    detail:
      'Resting 10 minutes in the pan and 35 minutes upright on a rack lets internal steam settle cleanly so every wedge slices without crumbling.',
  },
];

export const EGGLESS_SPONGE_STORAGE_NOTE =
  'Food Safety vs. Best Quality: Store a cooled, plain unfrosted eggless sponge cake in an airtight container in a cool, dry room (under 21°C / 70°F) for short-term storage (best quality within 2–3 days). In warm or humid kitchens, or whenever finished with whipped cream or perishable dairy frosting, refrigerate promptly and limit unrefrigerated serving time to under 2 hours.';

export const EGGLESS_SPONGE_STORAGE = [
  {
    method: 'Room Temp (Plain Unfrosted)',
    duration: 'Best within 2–3 days',
    detail:
      'Once 100% cool, keep plain sponge sealed in an airtight cake tin in a cool, shaded spot. Press a piece of parchment gently against cut edges to keep the crumb soft.',
  },
  {
    method: 'Refrigerator (Hot Rooms / Frosted)',
    duration: 'Up to 3–4 days (2 days cream)',
    detail:
      'Refrigerate airtight in warm climates or whenever topped with dairy cream or buttercream. Oil keeps chilled sponge tender; rest slices 10–15 minutes before serving.',
  },
  {
    method: 'Freezer (Whole or Slices)',
    duration: 'Up to 3 months',
    detail:
      'Wrap the completely cooled unfrosted sponge (or individual slices separated with parchment) tightly in plastic wrap plus a layer of foil or freezer bag.',
  },
  {
    method: 'Safe Thawing',
    duration: 'Overnight fridge / 1 hr slice',
    detail:
      'Thaw wrapped whole cakes overnight in the refrigerator (or single wrapped slices ~1 hour at cool room temperature), keeping wrapped until thawed to avoid surface moisture.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const EGGLESS_SPONGE_FAQS: FaqItem[] = [
  {
    question: 'How do you make an eggless sponge cake soft, fluffy and light?',
    answer:
      'To make a soft and fluffy eggless sponge cake, use the correct balance of all-purpose flour, yogurt, milk and raising agents. Yogurt helps provide moisture and structure, while baking powder and baking soda help the cake rise. Sift the dry ingredients, use room-temperature ingredients where appropriate and gently fold the batter until just combined. Avoid overmixing, as this can make the sponge dense. Also, bake at the correct temperature and avoid overbaking.',
  },
  {
    question: 'Why did my eggless sponge cake turn out dense or hard?',
    answer:
      'An eggless sponge cake can become dense if the batter is overmixed, the flour is measured incorrectly, the raising agents are expired or the ingredients are not properly combined. Too much flour can make the cake heavy, while overbaking can dry it out. Measure the ingredients accurately, check that your baking powder and baking soda are fresh, and mix the batter gently. Bake until a toothpick inserted into the centre comes out clean or with a few moist crumbs.',
  },
  {
    question: 'Can I make an eggless vanilla sponge cake without yogurt?',
    answer:
      'Yes, yogurt can be replaced with a suitable alternative, but the texture may change slightly. A suitable unsweetened dairy-free yogurt can work as a direct alternative. Depending on the recipe, a carefully adjusted combination of milk and an acidic ingredient may also work. However, do not simply remove the yogurt without adjusting the liquid and acidity. For the most reliable soft and fluffy result, follow the original recipe measurements.',
  },
  {
    question: 'How do I know when an eggless sponge cake is fully baked?',
    answer:
      "Check the centre of the cake with a clean toothpick or cake tester. If it comes out clean or with a few moist crumbs, the cake is generally ready. The top should look set and lightly golden, and the centre should spring back gently when touched. If wet batter sticks to the toothpick, continue baking and check again after a few minutes. Avoid opening the oven too early, as this may affect the cake's rise.",
  },
  {
    question: 'How should I store homemade eggless vanilla sponge cake?',
    answer:
      'Allow the cake to cool completely before storing it. Keep a plain sponge cake in an airtight container in a cool, suitable place for short-term storage, provided the room conditions are safe. Refrigerate it when the environment is hot or when the cake contains perishable fillings or frosting. For longer storage, wrap individual slices or the whole cooled cake securely and freeze it. Thaw it safely before serving. Storage duration depends on the room temperature, ingredients and whether the cake is frosted.',
  },
  {
    question:
      'Should I use oil or butter in an eggless sponge cake, and how does each affect moisture and softness?',
    answer:
      'Oil generally helps an eggless sponge cake stay moist and soft because it remains liquid at room temperature. It can also produce a tender crumb. Butter provides a richer flavour and a more buttery taste, but cakes made with butter may feel firmer when cool. For a light, soft and moist eggless vanilla sponge, neutral vegetable oil is a suitable choice. If you replace oil with butter, the texture and moisture may change, so use a properly adjusted recipe rather than assuming a direct equal-volume substitution will give identical results.',
  },
  {
    question:
      'How can I bake an eggless sponge cake without an oven, such as in a pressure cooker or heavy-bottomed kadhai?',
    answer:
      "You can bake an eggless sponge cake in a suitable heavy-bottomed kadhai or pressure cooker using indirect heat. Place a heat-safe stand inside the cookware and preheat it according to the cookware manufacturer's safety instructions. Put the filled cake pan on the stand, cover with a suitable lid and cook over low heat until the centre is set. Never use the pressure cooker's pressure function, gasket or weight for cake baking unless the appliance manufacturer specifically permits that use. Avoid water contact with the cake pan, use suitable heat-safe equipment and follow the manufacturer's instructions. Cooking time can vary, so check doneness with a toothpick rather than relying only on a fixed time.",
  },
  {
    question: 'Why does my eggless sponge cake sometimes have a soapy or bitter aftertaste?',
    answer:
      'A soapy or bitter aftertaste can occur when too much baking soda is used or when it is not properly balanced with acidic ingredients in the recipe. Expired or incorrectly measured raising agents may also affect the flavour. Measure baking soda carefully, use the specified amount of yogurt and vinegar, and mix the batter evenly. Do not add extra baking soda just to make the cake rise more. Follow the finalized recipe quantities for the best flavour and texture.',
  },
  {
    question:
      'How can I tell when an eggless sponge cake is completely baked without over-drying it?',
    answer:
      'Check the cake near the end of its expected baking time. The top should look set and lightly golden, and the centre should spring back gently when touched. Insert a clean toothpick into the centre; it should come out clean or with a few moist crumbs, not wet batter. Avoid waiting until the cake becomes very dark or dry. Remove it once it is properly baked, then allow it to rest briefly before transferring it to a cooling rack.',
  },
  {
    question:
      'How long can I store an eggless sponge cake, and what is the best way to keep it moist?',
    answer:
      'Allow the sponge cake to cool completely before storing it. Wrap the whole cake or individual slices tightly, or place them in an airtight container to reduce moisture loss. A plain cake can be kept at a suitable cool room temperature for short-term storage when conditions are safe. Refrigerate it in hot or humid conditions when necessary, or whenever it contains perishable frosting or filling. For longer storage, wrap it securely and freeze it. Thaw it safely while still wrapped to help retain moisture. Actual storage time depends on temperature, humidity, ingredients and any added frosting or filling.',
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

export const EGGLESS_SPONGE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe',
    title: 'Easy Eggless Vanilla Cake Recipe (Soft, Moist & Fluffy)',
    summary:
      'Rich, moist homemade egg-free vanilla cake made with neutral oil, plain yogurt, and acidified milk.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/eggless-vanilla-cake-hero.jpg',
    imageAlt: 'Easy Eggless Vanilla Cake sliced on an ivory cake plate showing soft moist crumb',
    prepMinutes: 15,
    cookMinutes: 36,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe',
    title: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
    summary:
      'Classic light and airy homemade vanilla sponge cake with a fine golden crumb and pure vanilla aroma.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/vanilla-sponge-cake-hero.jpg',
    imageAlt: 'Best Vanilla Sponge Cake dusted lightly on a cake stand revealing airy crumb',
    prepMinutes: 20,
    cookMinutes: 28,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe',
    title: 'Victoria Sponge Cake Recipe (Classic British Cake with Jam & Cream)',
    summary:
      'Traditional British two-layer vanilla sponge filled with ruby berry jam and softly whipped cream.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/victoria-sponge-cake-hero.jpg',
    imageAlt: 'Classic British Victoria Sponge Cake layered with berry jam and whipped cream',
    prepMinutes: 20,
    cookMinutes: 24,
  },
];

export const EGGLESS_SPONGE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateEgglessSpongeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_SPONGE_META.minServings,
    Math.min(
      EGGLESS_SPONGE_META.maxServings,
      Math.round(servings) || EGGLESS_SPONGE_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_SPONGE_META.baseServings;

  const baseTotals = EGGLESS_SPONGE_INGREDIENTS.filter(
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

  const base = EGGLESS_SPONGE_META.baseServings;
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

export function formatEgglessSpongeScaledQuantity(value: number): string {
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

export function formatEgglessSpongeCupFraction(cups: number): string {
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
