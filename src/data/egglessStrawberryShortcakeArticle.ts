export const EGGLESS_STRAWBERRY_SHORTCAKE_SLUG = 'easy-eggless-strawberry-shortcake';
export const EGGLESS_STRAWBERRY_SHORTCAKE_PATH = `/recipes/category/cakes-baking/fruit-cakes/${EGGLESS_STRAWBERRY_SHORTCAKE_SLUG}`;

export interface EgglessShortcakeQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export type EgglessShortcakeIngredientGroup =
  | 'Eggless Shortcake Biscuits'
  | 'Fresh Strawberry Filling'
  | 'Homemade Whipped Cream';

export interface EgglessShortcakeIngredient {
  id: string;
  group: EgglessShortcakeIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp';
  cupEquivalent?: number;
  cupUnitLabel?: string;
  note: string;
  optional?: boolean;
  schemaLine: string;
}

export interface EgglessShortcakeConverterDensity {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export interface EgglessShortcakeEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
  iconKey:
    | 'bowls'
    | 'scale'
    | 'spoons'
    | 'sieve'
    | 'pastry'
    | 'whisk'
    | 'spatula'
    | 'tray'
    | 'paper'
    | 'cutter'
    | 'rack'
    | 'mixer'
    | 'knife';
}

export interface EgglessShortcakeStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  image: string;
  imageAlt: string;
  isOptional?: boolean;
}

export interface EgglessShortcakeGuidePhoto {
  id: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
}

export interface EgglessShortcakeFaq {
  id: string;
  question: string;
  answer: string;
}

export interface EgglessShortcakeRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

export interface EgglessShortcakeNutritionValues {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export const EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES = {
  hero: '/src/assets/images/eggless_strawberry_shortcake_hero_1798319748229.jpg',
  ingredients: '/src/assets/images/eggless-strawberry-shortcake-ingredients.webp',
  steps: [
    '/src/assets/images/eggless-strawberry-shortcake-step-01.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-02.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-03.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-04.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-05.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-06.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-07.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-08.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-09.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-10.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-11.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-12.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-13.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-14.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-15.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-16.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-17.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-18.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-19.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-20.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-21.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-22.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-23.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-24.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-25.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-26.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-27.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-28.webp',
    '/src/assets/images/eggless-strawberry-shortcake-step-29.webp',
  ],
  guideStrawberry: '/src/assets/images/eggless-strawberry-shortcake-guide-strawberry.webp',
  guideCreamIngredients:
    '/src/assets/images/eggless-strawberry-shortcake-guide-cream-ingredients.webp',
  guideCreamWhipping: '/src/assets/images/eggless-strawberry-shortcake-guide-cream-whipping.webp',
  guideCreamPeaks: '/src/assets/images/eggless-strawberry-shortcake-guide-cream-peaks.webp',
} as const;

export const EGGLESS_STRAWBERRY_SHORTCAKE_META = {
  title:
    'Easy Eggless Strawberry Shortcake Recipe – Fluffy Biscuits, Fresh Strawberries & Whipped Cream',
  seoTitle:
    'Easy Eggless Strawberry Shortcake Recipe – Fluffy Biscuits, Fresh Strawberries & Whipped Cream | CRAVE & COOK',
  metaDescription:
    'Make classic Easy Eggless Strawberry Shortcake from scratch with tender, flaky golden biscuits, juicy sugared fresh strawberries, and airy homemade whipped cream. Includes 29 step photos, calculators, and FAQs.',
  shortSummary:
    'Classic biscuit-style Easy Eggless Strawberry Shortcake made from scratch with tender, flaky golden buttermilk biscuits, sweet juicy macerated fresh strawberries, and clouds of homemade vanilla whipped cream—100% egg-free.',
  primaryKeyword: 'Eggless Strawberry Shortcake',
  secondaryKeywords: [
    'Eggless Strawberry Shortcake Recipe',
    'Strawberry Shortcake Without Eggs',
    'Easy Strawberry Shortcake Recipe',
    'Homemade Strawberry Shortcake',
    'Eggless Strawberry Shortcake Biscuits',
    'Fresh Strawberry Filling',
    'Homemade Whipped Cream for Strawberry Shortcake',
    'Strawberry Shortcake from Scratch',
    'Eggless Shortcake Biscuits',
    'Strawberry Shortcake with Fresh Strawberries',
    'Strawberry Dessert Without Eggs',
    'Fluffy Eggless Biscuits',
  ],
  parentCategorySlug: 'cakes-baking',
  parentCategoryName: 'Cake Recipes',
  subcategorySlug: 'fruit-cakes',
  subcategoryName: 'Fruit Cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  prepMinutes: 25,
  macerateMinutes: 25,
  cookMinutes: 16,
  coolingMinutes: 20,
  totalMinutes: 45,
  baseServings: 8,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy' as const,
  cuisine: 'American & International Baking',
  dietLabel: 'Vegetarian · 100% Eggless',
  ovenTempCelsius: 200,
  ovenTempFanCelsius: 180,
  ovenTempFahrenheit: 400,
  panSize: 'Large rimmed baking tray lined with baking paper + 7 cm (2.75-inch) round biscuit cutter',
  tags: [
    'Eggless Strawberry Shortcake',
    'Biscuit-Style Shortcake',
    'Fresh Strawberries',
    'Whipped Cream',
    'Fruit Cakes',
    'Eggless Dessert',
  ],
  heroAlt:
    'Plated classic biscuit-style Easy Eggless Strawberry Shortcake featuring a tall flaky golden eggless biscuit split and layered with soft homemade whipped cream and glossy sliced fresh strawberries alongside fresh strawberry halves',
  ingredientsAlt:
    'Overhead flat-lay of measured Easy Eggless Strawberry Shortcake ingredients on white marble: all-purpose flour, cold cubed butter, cold buttermilk, granulated sugar, sifted powdered sugar, baking powder, salt, heavy whipping cream, vanilla extract, and fresh ripe strawberries with zero eggs',
};

// EXACTLY FIVE QUICK JUMP PILLS
export const EGGLESS_STRAWBERRY_SHORTCAKE_QUICK_JUMP: EgglessShortcakeQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {
    label: 'Nutrition & Calorie Calculator',
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

// BALANCED 8-SHORTCAKE FORMULA IN EXACTLY 3 GROUPS (ZERO EGGS)
export const EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS: EgglessShortcakeIngredient[] = [
  // Group 1: Eggless Shortcake Biscuits
  {
    id: 'all-purpose-flour',
    group: 'Eggless Shortcake Biscuits',
    name: 'All-purpose flour (plain flour)',
    baseAmount: 250,
    unit: 'g',
    cupEquivalent: 2,
    cupUnitLabel: 'cups',
    note: 'Spoon and level if using cups, or weigh on a digital scale (125 g per cup) for light, fluffy biscuits.',
    schemaLine: '250 g (2 cups) all-purpose flour',
  },
  {
    id: 'biscuit-granulated-sugar',
    group: 'Eggless Shortcake Biscuits',
    name: 'Granulated white sugar',
    baseAmount: 50,
    unit: 'g',
    cupEquivalent: 0.25,
    cupUnitLabel: 'cup',
    note: 'Sweetens the biscuits lightly and promotes golden browning without making them heavy.',
    schemaLine: '50 g (1/4 cup) granulated white sugar',
  },
  {
    id: 'baking-powder',
    group: 'Eggless Shortcake Biscuits',
    name: 'Fresh double-acting baking powder',
    baseAmount: 12,
    unit: 'g',
    cupEquivalent: 3,
    cupUnitLabel: 'tsp',
    note: '1 tbsp (3 tsp). Check the expiry date—fresh baking powder delivers tall, airy egg-free rise.',
    schemaLine: '12 g (1 tbsp / 3 tsp) fresh baking powder',
  },
  {
    id: 'fine-salt',
    group: 'Eggless Shortcake Biscuits',
    name: 'Fine sea salt',
    baseAmount: 2.5,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'tsp',
    note: 'Balances sweetness and sharpens the buttery flavor of the shortcake biscuits.',
    schemaLine: '2.5 g (1/2 tsp) fine sea salt',
  },
  {
    id: 'cold-unsalted-butter',
    group: 'Eggless Shortcake Biscuits',
    name: 'Very cold unsalted butter, cut into small cubes',
    baseAmount: 115,
    unit: 'g',
    cupEquivalent: 0.5,
    cupUnitLabel: 'cup',
    note: '1 US stick, straight from the refrigerator (or chilled 10 minutes in the freezer after cubing). Cold butter creates steam pockets and tender, flaky layers.',
    schemaLine: '115 g (1/2 cup / 1 stick) very cold unsalted butter, cubed',
  },
  {
    id: 'cold-buttermilk',
    group: 'Eggless Shortcake Biscuits',
    name: 'Cold buttermilk (or cold whole milk + 1½ tsp lemon juice)',
    baseAmount: 180,
    unit: 'ml',
    cupEquivalent: 0.75,
    cupUnitLabel: 'cup',
    note: 'Keep chilled until mixing. Buttermilk adds subtle tang and keeps eggless shortcake biscuits remarkably tender.',
    schemaLine: '180 ml (3/4 cup) cold buttermilk',
  },
  {
    id: 'biscuit-vanilla',
    group: 'Eggless Shortcake Biscuits',
    name: 'Pure vanilla extract',
    baseAmount: 5,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tsp',
    note: 'Stirred into the cold buttermilk for a gentle bakery aroma.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract',
  },
  {
    id: 'milk-brush-tops',
    group: 'Eggless Shortcake Biscuits',
    name: 'Cold milk or cream for brushing biscuit tops',
    baseAmount: 15,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tbsp',
    note: 'Brushed lightly over the top surfaces only (not the cut edges) for a rich golden finish.',
    optional: true,
    schemaLine: '15 ml (1 tbsp) cold milk for brushing tops (optional)',
  },
  {
    id: 'coarse-sugar-topping',
    group: 'Eggless Shortcake Biscuits',
    name: 'Coarse / sparkling sugar for sprinkling tops',
    baseAmount: 12,
    unit: 'g',
    cupEquivalent: 1,
    cupUnitLabel: 'tbsp',
    note: 'Adds a light, crisp bakery sparkle across the tops of the baked biscuits.',
    optional: true,
    schemaLine: '12 g (1 tbsp) coarse sugar for sprinkling tops (optional)',
  },

  // Group 2: Fresh Strawberry Filling
  {
    id: 'fresh-strawberries',
    group: 'Fresh Strawberry Filling',
    name: 'Fresh ripe strawberries, washed, dried, hulled & sliced',
    baseAmount: 450,
    unit: 'g',
    cupEquivalent: 3,
    cupUnitLabel: 'cups',
    note: 'About 1 lb (450 g) sweet, fragrant red berries. Reserve 4–6 pretty halved berries for topping each finished shortcake.',
    schemaLine: '450 g (3 cups sliced / 1 lb) fresh ripe strawberries, hulled and sliced',
  },
  {
    id: 'strawberry-sugar',
    group: 'Fresh Strawberry Filling',
    name: 'Granulated white sugar (for macerating berries)',
    baseAmount: 45,
    unit: 'g',
    cupEquivalent: 3,
    cupUnitLabel: 'tbsp',
    note: 'Draws out bright natural ruby strawberry syrup in 20–30 minutes without turning the berries mushy.',
    schemaLine: '45 g (3 tbsp) granulated sugar for strawberries',
  },
  {
    id: 'fresh-lemon-juice',
    group: 'Fresh Strawberry Filling',
    name: 'Fresh lemon juice',
    baseAmount: 5,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tsp',
    note: 'Brightens fresh strawberry flavor and balances sweetness; omit if your berries are naturally tart.',
    optional: true,
    schemaLine: '5 ml (1 tsp) fresh lemon juice (optional)',
  },

  // Group 3: Homemade Whipped Cream
  {
    id: 'heavy-whipping-cream',
    group: 'Homemade Whipped Cream',
    name: 'Cold heavy whipping cream (35%–38% milkfat)',
    baseAmount: 360,
    unit: 'ml',
    cupEquivalent: 1.5,
    cupUnitLabel: 'cups',
    note: 'Keep refrigerator-cold until the moment you whip. Lower-fat single cream will not whip into stable peaks.',
    schemaLine: '360 ml (1 1/2 cups) cold heavy whipping cream (35%-38% fat)',
  },
  {
    id: 'powdered-sugar-cream',
    group: 'Homemade Whipped Cream',
    name: 'Sifted powdered sugar (icing / confectioners’ sugar)',
    baseAmount: 35,
    unit: 'g',
    cupEquivalent: 4.5,
    cupUnitLabel: 'tbsp',
    note: 'About ¼ cup + 1 tbsp. Dissolves smoothly in cold cream and helps stabilize soft-to-medium peaks.',
    schemaLine: '35 g (4 1/2 tbsp) sifted powdered sugar',
  },
  {
    id: 'cream-vanilla',
    group: 'Homemade Whipped Cream',
    name: 'Pure vanilla extract (for whipped cream)',
    baseAmount: 5,
    unit: 'ml',
    cupEquivalent: 1,
    cupUnitLabel: 'tsp',
    note: 'Gives the freshly whipped cream a classic sweet cream finish that pairs with ripe berries.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract for whipped cream',
  },
];

// INGREDIENT-SPECIFIC BAKING DENSITIES (PART 5)
export const EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS: EgglessShortcakeConverterDensity[] =
  [
    {
      id: 'all-purpose-flour',
      label: 'All-purpose flour',
      gramsPerCup: 125,
      note: 'Spoon-and-level density (125 g per US cup). Scooping directly can pack up to 150 g.',
    },
    {
      id: 'granulated-sugar',
      label: 'Granulated sugar',
      gramsPerCup: 200,
      note: 'Standard fine white granulated sugar (200 g per US cup).',
    },
    {
      id: 'powdered-sugar',
      label: 'Powdered sugar (icing sugar)',
      gramsPerCup: 120,
      note: 'Sifted confectioners’ / icing sugar (120 g per US cup).',
    },
    {
      id: 'unsalted-butter',
      label: 'Butter (unsalted)',
      gramsPerCup: 227,
      note: '1 US cup = 2 sticks = 227 g (1 stick = ½ cup = 113.5–115 g).',
    },
    {
      id: 'milk',
      label: 'Milk (whole)',
      gramsPerCup: 240,
      note: 'Liquid milk measured in a standard 240 ml US cup (≈ 240–244 g).',
    },
    {
      id: 'buttermilk',
      label: 'Buttermilk',
      gramsPerCup: 242,
      note: 'Cultured cold buttermilk is slightly thicker than milk (≈ 242 g per US cup).',
    },
    {
      id: 'fresh-sliced-strawberries',
      label: 'Fresh sliced strawberries',
      gramsPerCup: 150,
      note: 'Hulled and evenly sliced fresh strawberries (≈ 150 g per US cup).',
    },
    {
      id: 'whipping-cream',
      label: 'Whipping cream (35–38% fat)',
      gramsPerCup: 238,
      note: 'Cold heavy whipping cream (≈ 238 g / 240 ml per US cup).',
    },
    {
      id: 'baking-powder',
      label: 'Baking powder',
      gramsPerCup: 192,
      note: '1 tsp ≈ 4 g · 1 tbsp ≈ 12 g (192 g per US cup equivalent).',
    },
    {
      id: 'coarse-sugar',
      label: 'Coarse / sparkling sugar',
      gramsPerCup: 215,
      note: 'Larger baking crystals for topping biscuits (≈ 215 g per US cup).',
    },
  ];

// ESSENTIAL KITCHEN EQUIPMENT (PART 6 — ONLY GENUINELY NEEDED ITEMS)
export const EGGLESS_STRAWBERRY_SHORTCAKE_EQUIPMENT: EgglessShortcakeEquipmentItem[] = [
  {
    name: 'Mixing Bowls (3 sizes)',
    purpose: 'One large bowl for biscuit dough, one medium bowl for macerating strawberries, and one chilled metal or glass bowl for whipping cream.',
    alternative: 'Chill any stainless steel bowl for 15 minutes before whipping cream.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale & Measuring Cups',
    purpose: 'Ensures accurate flour, cold butter, sugar, strawberry, and cream measurements so biscuits stay light and flaky.',
    alternative: 'Use the spoon-and-level method with standard US measuring cups plus our Grams to Cups Converter.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Accurately measures baking powder, salt, vanilla extract, and optional lemon juice.',
    alternative: 'Weigh baking powder (12 g) and salt (2.5 g) on a 0.1 g precision scale.',
    iconKey: 'spoons',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Aerates flour with baking powder and removes lumps from powdered sugar before whipping the cream.',
    alternative: 'Whisk dry ingredients briskly for 30 seconds in a wide bowl.',
    iconKey: 'sieve',
  },
  {
    name: 'Pastry Cutter (or Cold Fingertips)',
    purpose: 'Cuts cold cubed butter into the flour into pea-sized crumbs quickly without melting the fat.',
    alternative: 'Use two table knives or work quickly with chilled fingertips.',
    iconKey: 'pastry',
  },
  {
    name: 'Balloon Whisk',
    purpose: 'Blends dry ingredients evenly and whips cream manually if preferred.',
    alternative: 'A clean fork works for dry mixing; an electric mixer saves time for whipped cream.',
    iconKey: 'whisk',
  },
  {
    name: 'Silicone Spatula',
    purpose: 'Gently folds cold buttermilk into the butter-flour mixture without overworking gluten.',
    alternative: 'Use a sturdy wooden spoon.',
    iconKey: 'spatula',
  },
  {
    name: 'Large Rimmed Baking Tray',
    purpose: 'Holds all 8 biscuits with clean airflow around each round for even golden baking.',
    alternative: 'Use a heavy-gauge light-colored cookie sheet.',
    iconKey: 'tray',
  },
  {
    name: 'Baking Paper (Parchment Paper)',
    purpose: 'Prevents the biscuit bottoms from sticking or over-browning and makes cleanup effortless.',
    alternative: 'Use a clean silicone baking mat.',
    iconKey: 'paper',
  },
  {
    name: '7 cm (2.75-inch) Round Biscuit Cutter',
    purpose: 'Presses straight down cleanly without sealing the dough edges so the biscuits rise tall and flaky.',
    alternative: 'Use a thin-rimmed floured drinking glass (press straight down, never twist).',
    iconKey: 'cutter',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Allows steam to escape underneath hot biscuits so the bottoms stay crisp instead of steaming soggy.',
    alternative: 'Cool briefly on a clean slotted rack or oven grate propped on trivets.',
    iconKey: 'rack',
  },
  {
    name: 'Electric Hand Mixer (or Stand Mixer)',
    purpose: 'Whips cold heavy cream with powdered sugar and vanilla into smooth soft-to-medium peaks in 2–4 minutes.',
    alternative: 'A large chilled metal bowl and balloon whisk work well by hand.',
    iconKey: 'mixer',
  },
  {
    name: 'Sharp Knife, Serrated Knife & Chopping Board',
    purpose: 'Paring knife hulls and slices strawberries neatly; a serrated bread knife splits cooled biscuits horizontally without crushing.',
    alternative: 'Gently fork-split tender warm-cooled biscuits around the seam.',
    iconKey: 'knife',
  },
];

// COMPLETE 29-STEP CHRONOLOGICAL VISUAL GUIDE (PART 7 — 29 UNIQUE PHOTOGRAPHS)
export const EGGLESS_STRAWBERRY_SHORTCAKE_STEPS: EgglessShortcakeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Gather & Measure All Ingredients',
    instruction:
      'Set out and weigh all ingredients for the eggless shortcake biscuits, fresh strawberry filling, and homemade whipped cream. Keep the unsalted butter, buttermilk, and heavy whipping cream cold in the refrigerator until the exact moment you need each one, and place a clean metal bowl and mixer beaters in the fridge to chill for whipping cream later.',
    tip: 'Cold butter and cold buttermilk are the two biggest secrets to tall, flaky egg-free shortcake biscuits.',
    durationHint: '5 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[0],
    imageAlt:
      'Step 1: Weighing all-purpose flour on a digital kitchen scale beside measured cold butter, buttermilk, fresh strawberries, sugar, and whipping cream',
  },
  {
    stepNumber: 2,
    stageLabel: 'Fresh Strawberry Filling',
    title: 'Wash Fresh Strawberries',
    instruction:
      'Place 450 g (1 lb) of fresh, ripe strawberries into a colander and rinse them gently under cool running water with their green leafy caps still attached. Washing before hulling stops the berries from absorbing excess water inside.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[1],
    imageAlt:
      'Step 2: Fresh ripe red strawberries being rinsed gently in a metal colander under cool running water',
  },
  {
    stepNumber: 3,
    stageLabel: 'Fresh Strawberry Filling',
    title: 'Pat Dry & Hull Strawberries',
    instruction:
      'Transfer the rinsed strawberries onto a clean kitchen towel or paper towels and pat them completely dry. Using a small paring knife, trim away the green leafy caps and pale cores cleanly without wasting the sweet red flesh.',
    tip: 'Drying the berries thoroughly prevents watered-down filling that would make the shortcake biscuits soggy.',
    durationHint: '3 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[2],
    imageAlt:
      'Step 3: Freshly washed strawberries patted dry on a clean linen kitchen towel and hulled with a paring knife on a wooden board',
  },
  {
    stepNumber: 4,
    stageLabel: 'Fresh Strawberry Filling',
    title: 'Slice Strawberries Evenly',
    instruction:
      'Set aside 4 to 6 attractive berries halved lengthwise for garnishing the tops of the finished shortcakes. Slice the remaining strawberries into even 4–5 mm (¼-inch) slices so they macerate uniformly and stack comfortably between the biscuit halves.',
    durationHint: '3 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[3],
    imageAlt:
      'Step 4: Hands using a sharp knife on a wooden chopping board to cut fresh hulled strawberries into neat even slices',
  },
  {
    stepNumber: 5,
    stageLabel: 'Fresh Strawberry Filling',
    title: 'Combine Strawberries with Sugar',
    instruction:
      'Place the sliced strawberries into a clean medium glass or ceramic bowl. Sprinkle 45 g (3 tbsp) granulated sugar over the berries and add 5 ml (1 tsp) fresh lemon juice if desired, then fold gently with a spoon so the slices stay intact.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[4],
    imageAlt:
      'Step 5: Sprinkling white granulated sugar from a spoon over freshly sliced strawberries in a clear glass bowl',
  },
  {
    stepNumber: 6,
    stageLabel: 'Fresh Strawberry Filling',
    title: 'Rest & Macerate Strawberries',
    instruction:
      'Let the sugared strawberries rest for 20 to 30 minutes while you prepare and bake the biscuits, stirring gently once halfway through. The sugar dissolves into the natural berry moisture, creating a glossy ruby-red syrup while keeping the slices bright and juicy. Refrigerate if making further ahead.',
    durationHint: '20–30 mins (hands-off)',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[5],
    imageAlt:
      'Step 6: Macerated sliced strawberries glistening in bright natural ruby-red juice inside a clear glass bowl',
  },
  {
    stepNumber: 7,
    stageLabel: 'Eggless Biscuit Setup',
    title: 'Preheat Oven & Line Baking Tray',
    instruction:
      'Preheat your oven to 200°C (180°C fan / 400°F) with a rack positioned in the center. Line a large rimmed baking tray flat with a sheet of baking paper (parchment paper) so the biscuits bake evenly without sticking.',
    tip: 'Make sure the oven reaches full 200°C (400°F) before baking—high initial heat triggers rapid baking-powder lift and steam from the cold butter.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[6],
    imageAlt:
      'Step 7: Large rimmed metal baking tray neatly lined with parchment paper on a counter in front of a preheating oven',
  },
  {
    stepNumber: 8,
    stageLabel: 'Eggless Biscuit Dough',
    title: 'Sift & Combine Dry Ingredients',
    instruction:
      'Sift 250 g (2 cups) all-purpose flour and 12 g (1 tbsp / 3 tsp) fresh baking powder into a large mixing bowl. Add 50 g (¼ cup) granulated sugar and 2.5 g (½ tsp) fine sea salt, then whisk briefly for 15 seconds so the baking powder is distributed evenly throughout the flour.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[7],
    imageAlt:
      'Step 8: Sifting all-purpose flour and baking powder through a stainless steel fine-mesh sieve into a large mixing bowl',
  },
  {
    stepNumber: 9,
    stageLabel: 'Eggless Biscuit Dough',
    title: 'Add Cold Cubed Butter',
    instruction:
      'Take 115 g (½ cup / 1 stick) very cold unsalted butter straight from the refrigerator, cut into small 1 cm (½-inch) cubes, and scatter them over the dry flour mixture. Toss the cubes lightly in the flour so every piece is coated before cutting in.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[8],
    imageAlt:
      'Step 9: Dropping small cubes of cold pale yellow unsalted butter into the sifted flour mixture in a mixing bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'Eggless Biscuit Dough',
    title: 'Cut Cold Butter into Flour',
    instruction:
      'Using a pastry cutter (or working swiftly with chilled fingertips), cut and press the cold butter into the flour until the mixture resembles coarse crumbs with distinct pea-sized flakes of butter remaining. Stop before it turns into a uniform paste—those visible butter pieces create flaky biscuit layers.',
    tip: 'If your kitchen is warm and the butter begins to feel soft, chill the bowl in the fridge for 5–8 minutes before adding liquid.',
    durationHint: '2–3 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[9],
    imageAlt:
      'Step 10: Using a metal pastry blender to cut cold butter into flour until coarse crumbs with pea-sized butter pieces form',
  },
  {
    stepNumber: 11,
    stageLabel: 'Eggless Biscuit Dough',
    title: 'Pour in Cold Buttermilk & Vanilla',
    instruction:
      'Stir 5 ml (1 tsp) pure vanilla extract into 180 ml (¾ cup) cold buttermilk. Make a shallow well in the center of the butter-flour crumbs and pour in the cold buttermilk mixture gradually.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[10],
    imageAlt:
      'Step 11: Pouring cold buttermilk from a glass measuring jug into the coarse butter and flour crumb mixture',
  },
  {
    stepNumber: 12,
    stageLabel: 'Eggless Biscuit Dough',
    title: 'Bring Dough Together Gently',
    instruction:
      'Use a silicone spatula to fold the mixture gently just until a soft, shaggy dough forms and no large dry flour pockets remain at the bottom of the bowl. Do not beat, whip, or knead vigorously—overmixing develops gluten and makes eggless biscuits dense.',
    tip: 'If the dough still looks dry and powdery at the bottom, add 1 tbsp extra cold buttermilk; it should feel soft and slightly tacky, not wet like cake batter.',
    durationHint: '1–2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[11],
    imageAlt:
      'Step 12: Silicone spatula gently folding shaggy, hydrated eggless biscuit dough together inside a ceramic bowl',
  },
  {
    stepNumber: 13,
    stageLabel: 'Shaping Biscuits',
    title: 'Turn Dough onto Lightly Floured Surface',
    instruction:
      'Dust a clean work surface very lightly with flour and turn out the shaggy dough along with any stray buttery crumbs. Keep extra bench flour minimal so you do not dry out the dough.',
    durationHint: '30 secs',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[12],
    imageAlt:
      'Step 13: Shaggy eggless shortcake biscuit dough turned out onto a lightly floured marble countertop',
  },
  {
    stepNumber: 14,
    stageLabel: 'Shaping Biscuits',
    title: 'Fold Gently for Flaky Layers',
    instruction:
      'With lightly floured hands, pat the dough into a rough rectangle, fold it in half over itself, turn it 90 degrees, and fold once or twice more (2–3 gentle folds total). This quick lamination builds tender, bakery-style layers that split effortlessly after baking.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[13],
    imageAlt:
      'Step 14: Baker hands gently folding biscuit dough in half on a lightly floured surface to build flaky layers',
  },
  {
    stepNumber: 15,
    stageLabel: 'Shaping Biscuits',
    title: 'Pat Dough to 2.5 cm (1-Inch) Thickness',
    instruction:
      'Gently pat (or lightly roll) the folded dough into an even round disc about 2.5 cm (1 inch) thick. Keeping the dough generous and even in height ensures every biscuit rises tall enough to split cleanly into top and bottom halves.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[14],
    imageAlt:
      'Step 15: Hands patting smooth eggless shortcake dough into an even 1-inch thick round disc on marble',
  },
  {
    stepNumber: 16,
    stageLabel: 'Shaping Biscuits',
    title: 'Cut Round Biscuits Straight Down',
    instruction:
      'Dip a 7 cm (2.75-inch) round biscuit cutter lightly in flour. Press straight down firmly through the dough and lift straight up—never twist the cutter, as twisting seals the layered edges and stops the biscuits from rising tall. Gather scraps gently once without kneading, pat again to 2.5 cm, and cut the remaining biscuits (8 total).',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[15],
    imageAlt:
      'Step 16: Pressing a round stainless steel biscuit cutter straight down into thick eggless shortcake dough',
  },
  {
    stepNumber: 17,
    stageLabel: 'Baking Biscuits',
    title: 'Arrange on Tray & Brush Tops',
    instruction:
      'Transfer all 8 cut biscuits onto the parchment-lined baking tray, spacing them about 4 cm (1.5 inches) apart for crisp golden edges (or slightly closer for softer sides). Lightly brush just the flat tops with 1 tbsp cold milk and sprinkle with optional coarse sugar for bakery sparkle.',
    tip: 'Avoid dripping milk down the cut sides, which can glue the flaky layers together during baking.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[16],
    imageAlt:
      'Step 17: Eight neatly cut round eggless shortcake biscuits spaced evenly on a parchment-lined baking tray ready for the oven',
  },
  {
    stepNumber: 18,
    stageLabel: 'Baking Biscuits',
    title: 'Bake at 200°C (400°F) Until Tall & Golden',
    instruction:
      'Slide the tray onto the center rack of the preheated 200°C (180°C fan / 400°F) oven and bake for 14 to 17 minutes. Keep the oven door closed for the first 12 minutes so the hot air and steam lift the egg-free dough into tall, puffy layers.',
    durationHint: '14–17 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[17],
    imageAlt:
      'Step 18: Tall golden-topped eggless shortcake biscuits rising inside a preheated oven on a center rack',
  },
  {
    stepNumber: 19,
    stageLabel: 'Baking Biscuits',
    title: 'Check Doneness & Golden Color',
    instruction:
      'Remove the tray when the biscuit tops are warmly golden brown, the sides look dry and set with visible flaky seams, and the bottoms sound lightly hollow when tapped. Do not overbake or the biscuits will turn dry.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[18],
    imageAlt:
      'Step 19: Freshly baked tall golden-brown eggless shortcake biscuits on a parchment-lined baking tray',
  },
  {
    stepNumber: 20,
    stageLabel: 'Cooling Biscuits',
    title: 'Cool Biscuits Completely on a Wire Rack',
    instruction:
      'Let the biscuits sit on the tray for 3 minutes to firm up, then transfer them with a spatula onto a wire cooling rack. Allow them to cool completely (about 15–20 minutes) before adding whipped cream, because warm biscuits will melt fresh cream on contact.',
    durationHint: '15–20 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[19],
    imageAlt:
      'Step 20: Golden baked eggless shortcake biscuits cooling evenly on a black wire cooling rack',
  },
  {
    stepNumber: 21,
    stageLabel: 'Homemade Whipped Cream',
    title: 'Prepare Chilled Whipped Cream Ingredients',
    instruction:
      'Take your chilled metal mixing bowl and mixer beaters from the refrigerator. Measure 360 ml (1½ cups) cold heavy whipping cream (35%–38% fat), 35 g (4½ tbsp) sifted powdered sugar, and 5 ml (1 tsp) pure vanilla extract.',
    tip: 'Cold cream + chilled bowl whip faster and hold soft-to-medium peaks far longer without weeping.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[20],
    imageAlt:
      'Step 21: Chilled stainless steel bowl beside cold heavy whipping cream in a jug, sifted powdered sugar, and vanilla extract',
  },
  {
    stepNumber: 22,
    stageLabel: 'Homemade Whipped Cream',
    title: 'Whip Cold Cream with Powdered Sugar & Vanilla',
    instruction:
      'Pour the cold heavy whipping cream into the chilled bowl, add the sifted powdered sugar and vanilla extract, and start beating on low speed for 30 seconds to prevent splashes. Increase to medium-high speed and whip for 2 to 3½ minutes until thick trails form across the surface.',
    durationHint: '2–4 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[21],
    imageAlt:
      'Step 22: Electric hand mixer whipping cold heavy cream with powdered sugar and vanilla inside a chilled metal bowl',
  },
  {
    stepNumber: 23,
    stageLabel: 'Homemade Whipped Cream',
    title: 'Check Soft-to-Medium Peaks & Stop in Time',
    instruction:
      'Lift the beaters to check the cream: you want smooth, glossy soft-to-medium peaks that hold a pillowy curl with the very tip gently drooping. Stop immediately once you see this stage—continuing to beat makes the cream grainy and eventually separates it into butter.',
    durationHint: '30 secs',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[22],
    imageAlt:
      'Step 23: Close-up of smooth, airy homemade whipped cream forming soft-to-medium peaks on lifted mixer beaters',
  },
  {
    stepNumber: 24,
    stageLabel: 'Assembly Preparation',
    title: 'Give Macerated Strawberries a Gentle Stir',
    instruction:
      'Bring out the bowl of macerated fresh strawberries and stir gently once. The berries should now sit in a vibrant ruby syrup—use a slotted spoon or control the liquid amount as you assemble so each shortcake tastes juicy without saturating the biscuit.',
    durationHint: '30 secs',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[23],
    imageAlt:
      'Step 24: Bowl of glossy macerated sliced strawberries in bright red syrup with a serving spoon',
  },
  {
    stepNumber: 25,
    stageLabel: 'Assembly',
    title: 'Split Cooled Biscuits Horizontally',
    instruction:
      'Place each completely cooled biscuit on a board and slice it cleanly in half horizontally using a serrated bread knife (or split gently along its flaky natural center seam). Set the bottom halves onto individual serving plates.',
    durationHint: '2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[24],
    imageAlt:
      'Step 25: Splitting a cooled golden eggless shortcake biscuit cleanly in half horizontally with a serrated knife',
  },
  {
    stepNumber: 26,
    stageLabel: 'Assembly',
    title: 'Spoon Whipped Cream onto Biscuit Bottoms',
    instruction:
      'Add a generous dollop (about 2–3 tablespoons) of freshly whipped cream onto the cut center of each biscuit bottom. Spreading whipped cream first creates a light protective cushion that slows strawberry juice from soaking directly into the crumb.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[25],
    imageAlt:
      'Step 26: Spooning pillowy homemade whipped cream onto the split bottom half of an eggless shortcake biscuit',
  },
  {
    stepNumber: 27,
    stageLabel: 'Assembly',
    title: 'Layer Fresh Strawberries & Controlled Syrup',
    instruction:
      'Spoon a generous mound of macerated strawberry slices directly over the whipped cream, then drizzle just 1–2 teaspoons of the ruby strawberry syrup over the berries. Keeping the syrup controlled delivers intense fresh berry flavor while preserving the biscuit’s tender-crisp edges.',
    durationHint: '1–2 mins',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[26],
    imageAlt:
      'Step 27: Spooning juicy sliced macerated strawberries and a small drizzle of ruby syrup over the whipped cream layer',
  },
  {
    stepNumber: 28,
    stageLabel: 'Assembly',
    title: 'Place Biscuit Top & Finish with Cream & Berries',
    instruction:
      'Set the golden biscuit top gently over the strawberry layer at a slight casual angle (or flat for a neat stack). Crown each top with an extra swirl of homemade whipped cream and two reserved fresh strawberry halves.',
    durationHint: '1 min',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[27],
    imageAlt:
      'Step 28: Placing the golden biscuit top over the layered cream and strawberries and finishing with whipped cream and fresh strawberry halves',
  },
  {
    stepNumber: 29,
    stageLabel: 'Serving',
    title: 'Serve Immediately for Peak Flaky-Creamy Contrast',
    instruction:
      'Serve your Easy Eggless Strawberry Shortcakes right away while the flaky golden biscuits still contrast beautifully with the cool homemade whipped cream and bright, juicy fresh strawberries. Offer any leftover ruby berry syrup in a small pitcher at the table.',
    durationHint: 'Ready to enjoy',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.steps[28],
    imageAlt:
      'Step 29: Finished plated Easy Eggless Strawberry Shortcakes served whole and sliced in half showing fluffy golden biscuit, whipped cream, and fresh strawberries',
  },
];

// PART 9 — FRESH STRAWBERRY FILLING GUIDE (WITH DEDICATED SEPARATE PHOTO)
export const EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE = {
  photo: {
    id: 'guide-strawberry',
    title: 'Glossy Macerated Fresh Strawberry Filling',
    image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.guideStrawberry,
    alt: 'Dedicated photo of freshly sliced ripe strawberries macerated with sugar in a glass bowl showing bright ruby natural juice',
    caption:
      'Fresh ripe strawberries sliced evenly and rested 20–30 minutes with sugar release vibrant ruby juice while keeping clean, juicy bite.',
  },
  sections: [
    {
      title: '1. Selecting Ripe, Sweet Strawberries',
      body: 'Choose fragrant, bright-red strawberries that are red all the way up to the green calyx with no bruised or watery soft spots. Smaller to medium in-season berries are typically sweeter and more aromatic than oversized pale-centered berries.',
    },
    {
      title: '2. Washing & Drying Thoroughly',
      body: 'Rinse berries gently in cool water with their green tops intact, then pat completely dry on a clean kitchen towel before hulling. Surface water dilutes the natural syrup and increases the risk of soggy shortcake bottoms.',
    },
    {
      title: '3. Hulling & Uniform Slicing',
      body: 'Remove the green caps and slice berries evenly to about 4–5 mm (¼ inch) thick. Even slices macerate at the same pace and sit smoothly between the biscuit halves without slipping out when cut with a fork.',
    },
    {
      title: '4. Sugar Ratio & Optional Lemon Juice',
      body: 'Use 45 g (3 tbsp) granulated sugar per 450 g (1 lb) fresh strawberries. This ratio draws out glossy syrup without drowning the natural berry flavor. Add 1 tsp fresh lemon juice only if your berries taste flat or very sweet.',
    },
    {
      title: '5. Maceration Time & Avoiding Soggy Biscuits',
      body: 'Let the sugared berries sit 20–30 minutes (or chill covered up to 4 hours). When assembling, lift berries with a slotted spoon and drizzle only 1–2 teaspoons of syrup per shortcake over the whipped cream—never pour all the bowl juice onto bare biscuit crumb.',
    },
    {
      title: '6. Fresh vs. Frozen Strawberries',
      body: 'Fresh strawberries give the cleanest shape and bright snap for classic shortcake. If using frozen sliced strawberries out of season, thaw them safely in the refrigerator, drain excess watery thaw liquid, then toss with sugar for a softer spoonable berry topping.',
    },
  ],
};

// PART 10 — HOMEMADE WHIPPED CREAM GUIDE (WITH 3 DEDICATED SEPARATE PHOTOS)
export const EGGLESS_STRAWBERRY_SHORTCAKE_WHIPPED_CREAM_GUIDE = {
  photos: [
    {
      id: 'guide-cream-ingredients',
      title: '1. Whipped Cream Ingredients',
      image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.guideCreamIngredients,
      alt: 'Dedicated photo of homemade whipped cream ingredients: cold heavy whipping cream pouring beside a chilled metal bowl, sifted powdered sugar, and pure vanilla extract',
      caption:
        'Start with refrigerator-cold heavy whipping cream (35%–38% milkfat), sifted powdered sugar, pure vanilla extract, and a chilled stainless steel bowl.',
    },
    {
      id: 'guide-cream-whipping',
      title: '2. Whipping Cold Cream to Volume',
      image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.guideCreamWhipping,
      alt: 'Dedicated photo of electric mixer beaters whipping cold heavy cream in a chilled stainless steel bowl into thick ribboning swirls',
      caption:
        'Beat on low for 30 seconds to dissolve powdered sugar cleanly, then increase to medium-high until thick ribbons hold across the surface.',
    },
    {
      id: 'guide-cream-peaks',
      title: '3. Finished Soft-to-Medium Peaks',
      image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.guideCreamPeaks,
      alt: 'Dedicated photo of finished homemade whipped cream holding smooth, glossy soft-to-medium peaks on a whisk and spatula',
      caption:
        'Stop at smooth, glossy soft-to-medium peaks that curl gently at the tips—airy enough to spoon lushly, sturdy enough to support strawberries.',
    },
  ] as EgglessShortcakeGuidePhoto[],
  points: [
    {
      title: 'Use True Heavy Whipping Cream (35%–38% Fat)',
      body: 'Milkfat traps air bubbles during whipping. Standard heavy cream, whipping cream, or UK double cream whips reliably into thick peaks; light cream or half-and-half will stay runny.',
    },
    {
      title: 'Chill Bowl, Beaters & Cream First',
      body: 'Place your metal bowl and beaters in the refrigerator for 15 minutes before whipping. Cold fat whips faster and produces a smoother, more stable emulsion.',
    },
    {
      title: 'Sweeten with Sifted Powdered Sugar + Vanilla',
      body: 'Powdered sugar (35 g / 4½ tbsp per 360 ml cream) dissolves instantly in cold cream without grittiness, and its tiny trace of cornstarch gently steadies the whipped peaks.',
    },
    {
      title: 'Recognize Soft-to-Medium Peaks & Avoid Overwhipping',
      body: 'Watch closely after the 2-minute mark. As soon as the cream looks silky, holds clear beater tracks, and curls softly when lifted, turn off the mixer. If pushed too far, the cream looks curdled and grainy; gently fold in 1–2 tablespoons of cold liquid cream by hand to rescue mildly overwhipped cream.',
    },
  ],
};

// PART 11 — ASSEMBLY & SERVING GUIDE
export const EGGLESS_STRAWBERRY_SHORTCAKE_ASSEMBLY_GUIDE = {
  orderedSteps: [
    'Confirm baked biscuits are completely cool so fresh whipped cream does not melt.',
    'Split each biscuit horizontally through the middle using a serrated bread knife.',
    'Set the biscuit bottom halves cut-side up on individual dessert plates.',
    'Spoon 2–3 tablespoons of homemade whipped cream onto each biscuit base as a light barrier.',
    'Heap macerated fresh strawberry slices generously over the whipped cream.',
    'Spoon 1–2 teaspoons of glossy strawberry syrup over the berries (keep syrup controlled).',
    'Set the flaky golden biscuit top over the strawberries.',
    'Finish the crown with an extra dollop of whipped cream and fresh strawberry halves, then serve immediately.',
  ],
  timingNote:
    'Why you should never assemble far in advance: flaky shortcake biscuits naturally begin absorbing moisture the moment strawberry juice and dairy whipped cream touch the cut crumb. Preparing all three components ahead and assembling right at the table keeps every bite tender-crisp outside, fluffy inside, and refreshingly cool.',
};

// PART 12 — IMPORTANT TIPS
export const EGGLESS_STRAWBERRY_SHORTCAKE_TIPS = [
  {
    title: 'Keep Butter & Buttermilk Properly Cold',
    detail:
      'Cold butter cubes melt inside the hot 200°C (400°F) oven and release tiny bursts of steam that create light, flaky layers in eggless biscuits.',
  },
  {
    title: 'Weigh Flour or Spoon-and-Level Accurately',
    detail:
      'Scooping flour straight from the bag packs up to 25% extra flour into the cup, turning delicate shortcakes dry and heavy.',
  },
  {
    title: 'Check Your Baking Powder Freshness',
    detail:
      'Because this shortcake is 100% egg-free, fresh double-acting baking powder provides the primary lift. Test older tins in warm water—if it does not fizz vigorously, replace it.',
  },
  {
    title: 'Leave Visible Pea-Sized Butter Flakes',
    detail:
      'Stop cutting the butter once the mixture looks like coarse crumbs with scattered pea-sized pieces. Over-blending into sand removes flakiness.',
  },
  {
    title: 'Never Overmix the Biscuit Dough',
    detail:
      'Fold cold buttermilk in just until a shaggy dough comes together, then perform only 2–3 gentle folds on the counter to keep gluten tender.',
  },
  {
    title: 'Pat Thick to 2.5 cm (1 Inch)',
    detail:
      'Thin dough bakes into flat cookie-like rounds that cannot be split cleanly. Patting to a full 1 inch delivers tall biscuits that slice easily.',
  },
  {
    title: 'Press Straight Down — Never Twist the Cutter',
    detail:
      'Twisting a round cutter pinches and seals the outer dough layers shut, preventing the biscuits from rising straight and tall in the oven.',
  },
  {
    title: 'Bake in a Fully Preheated 200°C (400°F) Oven',
    detail:
      'An underheated oven melts butter out onto the tray before the baking powder lifts the dough. Always allow a full 12–15 minutes of preheating.',
  },
  {
    title: 'Cool Biscuits Completely Before Layering',
    detail:
      'Even slightly warm biscuits turn homemade whipped cream into a puddle within seconds. Cool completely on a wire rack first.',
  },
  {
    title: 'Control the Strawberry Syrup',
    detail:
      'Use a slotted spoon for the sliced berries and add just 1–2 teaspoons of syrup per shortcake; serve extra syrup in a small pitcher alongside.',
  },
  {
    title: 'Assemble Right Before Serving',
    detail:
      'Keep baked biscuits, macerated berries, and whipped cream separate until serving time so guests enjoy peak contrast between flaky biscuit and cool cream.',
  },
];

// PART 13 — STORAGE & FOOD SAFETY (ALL 5 COMPONENTS SEPARATELY)
export const EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE = {
  unbakedDough:
    'Wrap shaped dough or cut unbaked biscuits tightly and refrigerate for up to 12 hours, or freeze cut unbaked biscuits solid on a lined tray and store in a freezer-safe bag for up to 1 month. Bake frozen cut biscuits straight from the freezer at 200°C (400°F), adding 2–4 extra minutes.',
  bakedBiscuits:
    'Store completely cooled plain baked biscuits in an airtight container at cool room temperature for up to 2 days, or freeze tightly wrapped for up to 2 months. Rewarm briefly in a 160°C (325°F) oven for 4–5 minutes and cool again before adding whipped cream.',
  strawberryFilling:
    'Store macerated fresh strawberries in a covered glass container in the refrigerator for up to 2 days. They remain food-safe for 48 hours refrigerated, though their texture softens progressively after the first 6–8 hours.',
  whippedCream:
    'Keep freshly whipped cream covered tightly in the refrigerator for up to 24 hours. Give it 10–15 seconds of gentle hand-whisking right before assembling if slight liquid settles at the bottom.',
  assembledShortcake:
    'Because assembled shortcakes contain perishable dairy whipped cream and fresh cut fruit, never leave them sitting at room temperature for extended periods (no more than 2 hours, or 1 hour in warm weather). Cover and refrigerate leftovers promptly and consume within 24 hours—note that while food-safe chilled for a day, the biscuit absorbs juice and softens considerably compared to freshly assembled shortcakes.',
  spoilageCheck:
    'Always discard leftover whipped cream or assembled shortcakes if the cream smells sour, separates watery and curdled, or has sat warm for over 2 hours, or if strawberries show fermentation fizz, sliminess, or dull off-odors.',
};

// HONEST USDA NUTRITION TOTALS FOR COMPLETE 8-SHORTCAKE BATCH
// Biscuits (250g AP flour + 62g sugar + 12g baking powder + 2.5g salt + 115g unsalted butter + 195ml buttermilk/milk + 5ml vanilla)
// + Strawberry Filling (450g fresh strawberries + 45g sugar + 5ml lemon juice)
// + Whipped Cream (360ml / 357g heavy whipping cream + 35g powdered sugar + 5ml vanilla)
const WHOLE_BATCH_NUTRITION: EgglessShortcakeNutritionValues = {
  calories: 3758,
  proteinG: 43.8,
  carbsG: 391.5,
  fatG: 228.2,
  saturatedFatG: 143.0,
  fibreG: 15.8,
  sugarG: 184.3,
  sodiumMg: 2592,
};

export function calculateEgglessStrawberryShortcakeNutrition(servings: number): {
  perServing: EgglessShortcakeNutritionValues;
  selectedTotal: EgglessShortcakeNutritionValues;
} {
  const safeServings = Math.max(
    EGGLESS_STRAWBERRY_SHORTCAKE_META.minServings,
    Math.min(EGGLESS_STRAWBERRY_SHORTCAKE_META.maxServings, Math.round(servings)),
  );

  const perServing: EgglessShortcakeNutritionValues = {
    calories: Math.round(
      WHOLE_BATCH_NUTRITION.calories / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings,
    ),
    proteinG: Number(
      (WHOLE_BATCH_NUTRITION.proteinG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings).toFixed(1),
    ),
    carbsG: Number(
      (WHOLE_BATCH_NUTRITION.carbsG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings).toFixed(1),
    ),
    fatG: Number(
      (WHOLE_BATCH_NUTRITION.fatG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings).toFixed(1),
    ),
    saturatedFatG: Number(
      (
        WHOLE_BATCH_NUTRITION.saturatedFatG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings
      ).toFixed(1),
    ),
    fibreG: Number(
      (WHOLE_BATCH_NUTRITION.fibreG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings).toFixed(1),
    ),
    sugarG: Number(
      (WHOLE_BATCH_NUTRITION.sugarG / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings).toFixed(1),
    ),
    sodiumMg: Math.round(
      WHOLE_BATCH_NUTRITION.sodiumMg / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings,
    ),
  };

  const selectedTotal: EgglessShortcakeNutritionValues = {
    calories: Math.round(perServing.calories * safeServings),
    proteinG: Number((perServing.proteinG * safeServings).toFixed(1)),
    carbsG: Number((perServing.carbsG * safeServings).toFixed(1)),
    fatG: Number((perServing.fatG * safeServings).toFixed(1)),
    saturatedFatG: Number((perServing.saturatedFatG * safeServings).toFixed(1)),
    fibreG: Number((perServing.fibreG * safeServings).toFixed(1)),
    sugarG: Number((perServing.sugarG * safeServings).toFixed(1)),
    sodiumMg: Math.round(perServing.sodiumMg * safeServings),
  };

  return {perServing, selectedTotal};
}

function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [0.875, '⅞'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (best[0] === 1) return `${whole + 1}`;
  if (whole === 0) return best[1] || value.toFixed(2).replace(/\.?0+$/, '');
  return best[1] ? `${whole} ${best[1]}` : `${whole}`;
}

export function formatScaledEgglessShortcakeQuantity(
  ing: EgglessShortcakeIngredient,
  servings: number,
): string {
  const factor = servings / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings;
  const scaled = ing.baseAmount * factor;

  const metricStr =
    scaled >= 10
      ? `${Math.round(scaled)} ${ing.unit}`
      : `${Number(scaled.toFixed(1))} ${ing.unit}`;

  if (ing.cupEquivalent && ing.cupUnitLabel) {
    const scaledCup = ing.cupEquivalent * factor;
    const cupStr = formatFraction(scaledCup);
    let unitWord = ing.cupUnitLabel;
    if (unitWord === 'cups' && scaledCup <= 1) unitWord = 'cup';
    else if (unitWord === 'cup' && scaledCup > 1.05) unitWord = 'cups';
    return `${metricStr} (${cupStr} ${unitWord})`;
  }
  return metricStr;
}

// PART 15 — EXACTLY 10 VERBATIM FAQs WITH COMPLETE ANSWERS
export const EGGLESS_STRAWBERRY_SHORTCAKE_FAQS: EgglessShortcakeFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make eggless strawberry shortcake from scratch?',
    answer:
      'To make eggless strawberry shortcake from scratch, prepare a tender biscuit dough using flour, baking powder, sugar, salt, cold butter and a suitable cold liquid such as milk or buttermilk. Cut the dough into round biscuits and bake until golden. Meanwhile, slice fresh strawberries, combine them with sugar and let them release their natural juices. Whip cold cream with powdered sugar and vanilla until it reaches the desired peaks. Once the biscuits have cooled, split them and layer with whipped cream and strawberries.',
  },
  {
    id: 'faq-2',
    question: 'How do you make strawberry shortcake biscuits without eggs?',
    answer:
      'Eggless strawberry shortcake biscuits can be made with flour, baking powder, sugar, salt, cold butter and cold milk or buttermilk. The butter creates tenderness, while the baking powder helps the biscuits rise. Combine the ingredients gently and avoid overworking the dough. Pat or roll it to the correct thickness, cut round biscuits and bake in a preheated oven until golden. Use a formula specifically balanced for egg-free biscuits rather than simply removing eggs from a recipe that depends on them.',
  },
  {
    id: 'faq-3',
    question: 'What is the best egg substitute for strawberry shortcake biscuits?',
    answer:
      "Many biscuit-style shortcake recipes do not require eggs at all. A suitable combination of cold milk or buttermilk, butter and baking powder can provide the moisture, tenderness and rise needed for an eggless biscuit. Yogurt may work in some specially developed formulas, but it changes the dough's moisture and texture. For a fluffy shortcake, use a biscuit recipe designed to be egg-free rather than adding an arbitrary egg substitute.",
  },
  {
    id: 'faq-4',
    question: 'How long should strawberries sit with sugar for strawberry shortcake?',
    answer:
      'Sliced strawberries generally need about 20–30 minutes with sugar to begin releasing their natural juices and develop a lightly syrupy filling. The exact time depends on their ripeness, size and the amount of sugar used. Stir gently and refrigerate if preparing ahead. Avoid leaving the fruit for too long if you want it to retain some shape and texture for layering.',
  },
  {
    id: 'faq-5',
    question: 'How do you make fresh strawberry filling for eggless shortcake?',
    answer:
      'Wash, dry and remove the tops from fresh ripe strawberries. Slice them and place them in a bowl with the measured sugar. Add a little lemon juice only if the recipe requires it. Let the fruit rest until it releases natural juice and becomes slightly syrupy. Use a controlled amount of the filling between the biscuits so that the shortcake remains moist without becoming soggy.',
  },
  {
    id: 'faq-6',
    question: 'Can you use frozen strawberries for strawberry shortcake?',
    answer:
      'Yes, frozen strawberries can be used, although their texture is usually softer after thawing. Thaw them safely in the refrigerator, drain excess liquid if needed and combine them with sugar according to the recipe. They work well for a softer, spoonable filling, but fresh strawberries usually provide better shape and texture for a traditional-looking shortcake. Do not use excessive thawing liquid between the biscuits.',
  },
  {
    id: 'faq-7',
    question: 'How do you make homemade whipped cream for strawberry shortcake?',
    answer:
      'Start with cold heavy whipping cream in a chilled mixing bowl. Add powdered sugar and vanilla extract, then beat with an electric mixer until the cream forms soft or medium peaks suitable for layering. Stop when the cream is smooth, airy and holds its shape. Avoid overwhipping because the cream can become grainy and eventually separate. Keep the whipped cream refrigerated until assembly.',
  },
  {
    id: 'faq-8',
    question: 'Why are my eggless shortcake biscuits dense instead of fluffy?',
    answer:
      'Eggless shortcake biscuits can become dense when the dough is overmixed, too much flour is added, the butter becomes warm or the baking powder is no longer effective. Too much liquid or incorrect dough handling can also affect the texture. Measure flour accurately, use cold butter and cold liquid, mix only until the dough comes together and cut the biscuits without compressing their edges. Bake in a properly preheated oven.',
  },
  {
    id: 'faq-9',
    question: 'Can you prepare strawberry shortcake biscuits ahead of time?',
    answer:
      'Yes. You can prepare the biscuit dough or bake the biscuits ahead of time, depending on the recipe and storage method. Keep unbaked dough refrigerated for the recommended short period or freeze cut biscuits in a suitable freezer-safe container. Baked biscuits can be stored separately in an airtight container. Prepare the strawberries and whipped cream separately, and assemble shortly before serving for the best texture.',
  },
  {
    id: 'faq-10',
    question: 'How do you assemble and store strawberry shortcake?',
    answer:
      'To assemble strawberry shortcake, split completely cooled biscuits horizontally. Add whipped cream to the bottom half, spoon over the sugared strawberries and a little of their juice, then place the biscuit top over the filling. Finish with another small portion of whipped cream and fresh strawberries. Store leftover assembled shortcakes covered in the refrigerator because they contain fresh fruit and dairy cream. They are best enjoyed soon after assembly because the biscuits gradually absorb moisture and soften. Keep unassembled biscuits, strawberry filling and whipped cream in separate covered containers for better texture when preparing ahead.',
  },
];

// PART 16 — 6 VERIFIED EXISTING CRAVE & COOK RELATED RECIPES
export const EGGLESS_STRAWBERRY_SHORTCAKE_RELATED: EgglessShortcakeRelatedRecipe[] = [
  {
    title: 'Fresh Strawberry Cake Recipe – Soft, Moist & Bursting with Real Berries',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 10 mins',
    difficultyLabel: 'Medium',
    summary:
      'Tender real-strawberry layer cake made with concentrated fresh strawberry reduction and naturally pink berry frosting.',
  },
  {
    title: 'Homemade Egg-Free Raspberry Cake – Light, Tender & Bursting with Berry Flavor',
    path: '/recipes/category/cakes-baking/fruit-cakes/egg-free-raspberry-cake',
    image: '/src/assets/images/egg_free_raspberry_hero_1798316331313.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Medium',
    summary:
      'Soft, completely eggless vanilla berry cake layered with tangy homemade raspberry compote and silky frosting.',
  },
  {
    title: 'Eggless Pineapple Cream Cake Recipe – Tropical Fruit Filling & Whipped Cream Layers',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake',
    image: '/src/assets/images/eggless_pineapple_cream_hero_1798317327517.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 15 mins',
    difficultyLabel: 'Medium',
    summary:
      'Fluffy bakery-style eggless vanilla sponge layered with caramelized pineapple filling and clouds of whipped cream.',
  },
  {
    title: 'Homemade Eggless Fruit Cake Recipe – Rich, Soft & Loaded with Dry Fruits',
    path: '/recipes/category/cakes-baking/fruit-cakes/homemade-eggless-fruit-cake',
    image: '/src/assets/images/homemade_eggless_fruit_cake_hero_1798318617459.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 20 mins',
    difficultyLabel: 'Easy',
    summary:
      'Cozy, alcohol-free eggless dry fruit cake plumped in fresh orange juice with mixed dried fruits, toasted nuts, and warm spices.',
  },
  {
    title: 'Easy Eggless Apple Cake Recipe – Soft, Moist & Fluffy Homemade Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake',
    image: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Cinnamon-kissed eggless homemade apple cake packed with juicy fresh apple chunks and a tender yogurt-oil crumb.',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Soft, Zesty & Moist Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, fragrant egg-free lemon cake glazed with fresh lemon icing for effortless afternoon baking.',
  },
];
