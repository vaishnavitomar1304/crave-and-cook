export const EGGLESS_SPONGE_SLUG = 'eggless-sponge-cake-recipe';
export const EGGLESS_SPONGE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-sponge-cake-recipe';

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
  authorEmail: 'craveandcook01@gmail.com',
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
    stageLabel: 'Prepare the Cake Pan',
    title: 'Preheat the Oven and Grease & Parchment-Line an 8-Inch Round Cake Pan',
    instruction:
      'Set your oven rack in the centre position and preheat to 175°C conventional (160°C fan / 350°F) for at least 12–15 minutes. Lightly brush an 8-inch (20 cm) round metal cake pan with neutral vegetable oil, press a fitted circle of baking parchment onto the bottom, and lightly dust the sides with flour, tapping out any excess.',
    durationHint: '3 min',
    tip: 'Proper preheating is essential for eggless sponge cakes—steady heat triggers instant lift from baking powder and baking soda the moment the pan enters the oven.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Sift the Dry Ingredients',
    title: 'Measure All Ingredients and Sift Flour, Baking Powder, Baking Soda & Salt',
    instruction:
      'Bring plain unsweetened yogurt (120 g) and whole milk (120 ml) to room temperature, and measure granulated sugar (150 g), neutral vegetable oil (80 ml), pure vanilla extract (2 tsp), and white vinegar (1 tbsp). Place a fine-mesh sieve over a medium mixing bowl and sift together all-purpose flour (190 g), baking powder (1 tsp), baking soda (½ tsp), and fine sea salt (¼ tsp), then whisk briefly to aerate evenly.',
    durationHint: '4 min',
    tip: 'Always sift flour together with both raising agents so tiny clumps of baking soda break up completely and lift the entire sponge evenly.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Mix Yogurt and Sugar',
    title: 'Whisk Plain Yogurt and Granulated Sugar Until Smooth',
    instruction:
      'Add room-temperature plain unsweetened yogurt (120 g) and granulated sugar (150 g) to a large mixing bowl. Whisk briskly by hand for about 60 seconds until the sugar starts dissolving and the mixture looks smooth, creamy, and glossy.',
    durationHint: '2 min',
    tip: 'Plain unsweetened yogurt supplies moisture, mild acidity, and gentle protein structure that stand in for eggs without weighing down the sponge.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Oil, Vanilla & Vinegar',
    title: 'Pour in Neutral Vegetable Oil, Pure Vanilla Extract and White Vinegar',
    instruction:
      'Measure and pour neutral vegetable oil (80 ml), pure vanilla extract (2 tsp), and white vinegar (1 tbsp) directly into the smooth yogurt-sugar mixture.',
    durationHint: '1 min',
    tip: 'White vinegar paired with plain yogurt gives the ½ teaspoon of baking soda balanced acidity for an airy sponge rise with zero vinegar flavour after baking.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Combine the Wet Ingredients',
    title: 'Whisk the Wet Ingredients Together Until Smooth and Emulsified',
    instruction:
      'Whisk the yogurt, sugar, vegetable oil, vanilla extract, and white vinegar together thoroughly for 30–45 seconds until no floating oil streaks remain and the wet base is completely smooth, pale, and evenly combined.',
    durationHint: '1 min',
    tip: 'Fully emulsifying the oil before adding flour keeps the crumb fine and uniform rather than oily at the base.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Add the Dry Ingredients',
    title: 'Fold in the Sifted Dry Ingredients Gradually',
    instruction:
      'Add the sifted flour, baking powder, baking soda, and salt to the wet mixture in two gradual additions, folding gently with a silicone spatula in light cut-and-fold motions so the dry mix begins hydrating cleanly without overworking.',
    durationHint: '2 min',
    tip: 'Adding dry ingredients gradually prevents flour lumps and lets you fold with far fewer strokes.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Add Milk & Mix the Batter',
    title: 'Pour in Room-Temperature Milk and Gently Mix Until Smooth',
    instruction:
      'Pour in the room-temperature whole milk (120 ml) gradually while folding gently with your spatula or a light whisk just until the last streak of dry flour disappears and the batter looks silky and lump-free.',
    durationHint: '2 min',
    tip: 'Stop mixing the moment no dry streaks remain—overmixing develops gluten and makes an eggless sponge dense or gummy.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Check Batter Consistency',
    title: 'Verify a Smooth, Pourable Ribbon Batter Consistency',
    instruction:
      'Lift the spatula above the bowl to check the batter texture: it should look lightly aerated with tiny micro-bubbles and fall back into the bowl in a smooth, steady ribbon that melts into the surface within 2–3 seconds. Add 1 tablespoon extra room-temperature milk only if your flour brand absorbs extra liquid and the batter seems overly thick.',
    durationHint: '1 min',
    tip: 'Do not keep stirring once smooth—the baking soda and vinegar are already building the fine lift your sponge needs.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Pour Batter into Pan',
    title: 'Pour the Smooth Batter into the Prepared 8-Inch Cake Pan',
    instruction:
      'Immediately pour the freshly combined eggless sponge batter into your greased and parchment-lined 8-inch round cake pan, using the silicone spatula to scrape every last bit cleanly from the bowl.',
    durationHint: '1 min',
    tip: 'Transfer batter into the pan and oven promptly so you capture maximum oven spring from the active raising agents.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Level the Batter',
    title: 'Gently Level the Surface with a Spatula and Tap Once',
    instruction:
      'Glide your spatula lightly across the top of the batter to level it evenly from centre to rim, then tap the pan gently once or twice against the countertop to release large trapped air pockets without deflating the delicate aeration.',
    durationHint: '1 min',
    tip: 'Levelling the batter slightly thinner in the centre helps the sponge bake with a gentle, even top instead of a sharp peak.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Bake Evenly',
    title: 'Bake at 175°C (350°F) for 28–32 Minutes Until Lightly Golden and Springy',
    instruction:
      'Place the pan on the centre oven rack and bake for 28–32 minutes without opening the oven door during the first 24 minutes. A properly baked eggless sponge rises evenly, turns a soft light-golden colour across the top, pulls ever so slightly from the pan edges, and springs back gently when touched lightly in the centre.',
    durationHint: '28–32 min',
    tip: 'Dark nonstick pans or fan ovens may bake 2–3 minutes faster—begin checking doneness at minute 28.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Check Doneness',
    title: 'Test the Centre with a Clean Wooden Toothpick or Cake Tester',
    instruction:
      'At minute 28–30, insert a clean wooden toothpick or cake tester straight into the thickest centre of the sponge. It should emerge completely clean or with just one or two tiny moist crumbs—never wet batter. If wet batter clings to it, bake 2–3 minutes longer and retest.',
    durationHint: '1 min',
    tip: 'Pull the cake promptly on a clean toothpick test—extra oven minutes quickly dry out a light 190 g sponge.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Cool & Release from Pan',
    title: 'Rest 10 Minutes in Pan, Then Release Upright onto a Wire Rack to Cool',
    instruction:
      'Set the pan on a wire cooling rack for 10 minutes so the tender eggless sponge firms up. Run a thin knife gently around the rim, invert onto the wire rack, peel off the bottom parchment circle, flip right-side up, and cool completely to room temperature (about 35 minutes).',
    durationHint: '45 min cool',
    tip: 'Cooling completely upright on a wire rack prevents trapped steam from making the bottom soggy and keeps slices neat.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Slice & Serve',
    title: 'Slice Gently to Reveal the Fluffy Vanilla Crumb and Serve Plain or Frosted',
    instruction:
      'Transfer the completely cooled eggless vanilla sponge cake to a serving plate or wooden board. Using a serrated bread knife with light sawing strokes, slice into 8 tender wedges showcasing the pale, airy, evenly baked sponge crumb. Serve plain alongside tea or coffee, or finish with any of the three optional egg-free frostings below.',
    durationHint: '3 min',
    tip: 'Wait until the cake is 100% cool before slicing or adding whipped cream, buttercream, or glaze.',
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
