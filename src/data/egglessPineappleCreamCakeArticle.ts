export const EGGLESS_PINEAPPLE_CREAM_SLUG = 'eggless-pineapple-cream-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const EGGLESS_PINEAPPLE_CREAM_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake';

export const EGGLESS_PINEAPPLE_CREAM_IMAGES = {
  // Dedicated separate hero photograph — NEVER reused in ingredients, steps, or Section 12
  hero: '/src/assets/images/eggless_pineapple_cream_hero_1798317327517.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/eggless-pineapple-cream-ingredients.webp',
  // Complete 25 unique chronological step photographs (Steps 1–25)
  step01: '/src/assets/images/eggless-pineapple-cream-step-01.webp',
  step02: '/src/assets/images/eggless-pineapple-cream-step-02.webp',
  step03: '/src/assets/images/eggless-pineapple-cream-step-03.webp',
  step04: '/src/assets/images/eggless-pineapple-cream-step-04.webp',
  step05: '/src/assets/images/eggless-pineapple-cream-step-05.webp',
  step06: '/src/assets/images/eggless-pineapple-cream-step-06.webp',
  step07: '/src/assets/images/eggless-pineapple-cream-step-07.webp',
  step08: '/src/assets/images/eggless-pineapple-cream-step-08.webp',
  step09: '/src/assets/images/eggless-pineapple-cream-step-09.webp',
  step10: '/src/assets/images/eggless-pineapple-cream-step-10.webp',
  step11: '/src/assets/images/eggless-pineapple-cream-step-11.webp',
  step12: '/src/assets/images/eggless-pineapple-cream-step-12.webp',
  step13: '/src/assets/images/eggless-pineapple-cream-step-13.webp',
  step14: '/src/assets/images/eggless-pineapple-cream-step-14.webp',
  step15: '/src/assets/images/eggless-pineapple-cream-step-15.webp',
  step16: '/src/assets/images/eggless-pineapple-cream-step-16.webp',
  step17: '/src/assets/images/eggless-pineapple-cream-step-17.webp',
  step18: '/src/assets/images/eggless-pineapple-cream-step-18.webp',
  step19: '/src/assets/images/eggless-pineapple-cream-step-19.webp',
  step20: '/src/assets/images/eggless-pineapple-cream-step-20.webp',
  step21: '/src/assets/images/eggless-pineapple-cream-step-21.webp',
  step22: '/src/assets/images/eggless-pineapple-cream-step-22.webp',
  step23: '/src/assets/images/eggless-pineapple-cream-step-23.webp',
  step24: '/src/assets/images/eggless-pineapple-cream-step-24.webp',
  step25: '/src/assets/images/eggless-pineapple-cream-step-25.webp',
  // 4 Dedicated Section 12 Pineapple Filling & Whipped Cream Decoration photographs (100% separate)
  finishingFilling: '/src/assets/images/eggless-pineapple-cream-finishing-filling.webp',
  finishingWhippedCream: '/src/assets/images/eggless-pineapple-cream-finishing-whipped-cream.webp',
  finishingPiping: '/src/assets/images/eggless-pineapple-cream-finishing-piping.webp',
  finishingSlice: '/src/assets/images/eggless-pineapple-cream-finishing-slice.webp',
} as const;

export const EGGLESS_PINEAPPLE_CREAM_META = {
  title:
    'Eggless Pineapple Cream Cake Recipe – Tropical Fruit Filling & Whipped Cream Layers',
  seoTitle:
    'Eggless Pineapple Cream Cake Recipe – Tropical Fruit Filling & Whipped Cream Layers | CRAVE & COOK',
  metaDescription:
    'Bake an airy, bakery-style Eggless Pineapple Cream Cake from scratch without eggs or condensed milk. Layered with soft vanilla yogurt sponge, well-drained golden pineapple filling, controlled pineapple syrup, and chilled snowy whipped cream frosting.',
  shortSummary:
    'A light, bakery-style homemade eggless pineapple cream cake combining two tender egg-free vanilla yogurt sponge layers, lightly syrup-brushed crumb, juicy well-drained golden pineapple filling, and cloud-soft chilled whipped cream frosting.',
  primaryKeyword: 'Eggless Pineapple Cake',
  secondaryKeywords: [
    'Eggless Pineapple Cream Cake',
    'Pineapple Cake Recipe Without Eggs',
    'Eggless Pineapple Cake Recipe',
    'Pineapple Cream Cake',
    'Homemade Pineapple Cake',
    'Eggless Pineapple Cake with Whipped Cream',
    'Pineapple Cake with Fresh Cream',
    'Eggless Pineapple Cake from Scratch',
    'Pineapple Cake Filling',
    'Eggless Fruit Cake Recipe',
    'Homemade Pineapple Whipped Cream Frosting',
    'Easy Eggless Pineapple Cake',
  ],
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  prepMinutes: 35,
  cookMinutes: 28,
  totalMinutes: 63, // Active prep + baking time; chilling/cooling noted transparently in steps
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Medium' as const,
  cuisine: 'International Bakery',
  dietLabel: 'Vegetarian · 100% Eggless',
  parentCategoryName: 'Cake Recipes',
  parentCategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans lined with parchment circles',
  tags: [
    'eggless',
    'pineapple',
    'whipped cream',
    'fruit cake',
    'bakery style',
    'layer cake',
    'vegetarian',
    'no condensed milk',
  ],
  heroAlt:
    'Frosted multi-layer round Eggless Pineapple Cream Cake covered in smooth snowy-white whipped cream with piped rosettes, fresh golden pineapple wedges, maraschino cherries, and mint leaves beside a plated slice showing soft pale-golden eggless sponge, white whipped cream, and diced golden pineapple filling',
  ingredientsAlt:
    'Overhead flat-lay of measured eggless pineapple cream cake ingredients on bright white marble: flour, granulated sugar, icing sugar, plain yogurt, vegetable oil, milk, heavy whipping cream, golden pineapple rings and tidbits, pineapple syrup, baking powder, baking soda, vanilla extract, and fresh mint with zero eggs',
} as const;

export interface EgglessPineappleQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 compact Quick Jump options
export const EGGLESS_PINEAPPLE_CREAM_QUICK_JUMP: EgglessPineappleQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {label: 'Nutrition & Calorie Calculator', href: '#nutrition-calculator', iconKey: 'nutrition'},
];

export type EgglessPineappleIngredientGroup =
  | 'Eggless Pineapple Sponge'
  | 'Pineapple Filling'
  | 'Whipped Cream Frosting'
  | 'Decoration';

export interface EgglessPineappleIngredient {
  id: string;
  group: EgglessPineappleIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml';
  cupAmount?: number;
  cupUnit?: 'cups' | 'tbsp' | 'tsp';
  countAmount?: number;
  countLabel?: string;
  note: string;
  optional?: boolean;
  schemaLine: string;
}

// 100% Egg-Free formula (zero eggs, no condensed milk required) for two 8-inch round cake pans (12 slices)
export const EGGLESS_PINEAPPLE_CREAM_INGREDIENTS: EgglessPineappleIngredient[] = [
  // Group 1: Eggless Pineapple Sponge
  {
    id: 'all-purpose-flour',
    group: 'Eggless Pineapple Sponge',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 250,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Spooned and leveled, then sifted with the leaveners for a light, bakery-soft eggless crumb.',
    schemaLine: '250 g (2 cups) all-purpose flour, sifted',
  },
  {
    id: 'granulated-sugar',
    group: 'Eggless Pineapple Sponge',
    name: 'Granulated white sugar (or caster sugar)',
    metricAmount: 200,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cups',
    note: 'Fine granulated or caster sugar dissolves quickly into yogurt and milk without needing an electric mixer.',
    schemaLine: '200 g (1 cup) granulated white sugar',
  },
  {
    id: 'plain-yogurt',
    group: 'Eggless Pineapple Sponge',
    name: 'Thick plain full-fat yogurt (room temperature)',
    metricAmount: 180,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cups',
    note: 'Primary eggless tenderizer and moisture binder; activates baking soda for an airy, pillowy rise.',
    schemaLine: '180 g (3/4 cup) thick plain full-fat yogurt, room temperature',
  },
  {
    id: 'whole-milk',
    group: 'Eggless Pineapple Sponge',
    name: 'Whole milk (room temperature)',
    metricAmount: 160,
    metricUnit: 'ml',
    cupAmount: 0.67,
    cupUnit: 'cups',
    note: 'Hydrates the flour evenly so the egg-free batter pours smoothly and stays plush even when chilled.',
    schemaLine: '160 ml (2/3 cup) whole milk, room temperature',
  },
  {
    id: 'vegetable-oil',
    group: 'Eggless Pineapple Sponge',
    name: 'Neutral vegetable or sunflower oil',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Keeps the eggless pineapple sponge remarkably soft straight from the refrigerator, unlike all-butter sponges that firm up cold.',
    schemaLine: '120 ml (1/2 cup) neutral vegetable or sunflower oil',
  },
  {
    id: 'batter-pineapple-syrup',
    group: 'Eggless Pineapple Sponge',
    name: 'Reserved canned pineapple syrup (strained)',
    metricAmount: 30,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Infuses subtle tropical pineapple fragrance directly inside the sponge without adding raw bromelain enzyme.',
    schemaLine: '30 ml (2 tbsp) reserved canned pineapple syrup, strained',
  },
  {
    id: 'baking-powder',
    group: 'Eggless Pineapple Sponge',
    name: 'Baking powder (fresh, double-acting)',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Provides steady oven spring across both 8-inch round cake pans.',
    schemaLine: '8 g (2 tsp) fresh double-acting baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Eggless Pineapple Sponge',
    name: 'Baking soda (bicarbonate of soda)',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Reacts with acidic yogurt and pineapple syrup to lift the egg-free crumb cleanly.',
    schemaLine: '2.5 g (1/2 tsp) baking soda',
  },
  {
    id: 'fine-salt',
    group: 'Eggless Pineapple Sponge',
    name: 'Fine sea salt',
    metricAmount: 1.5,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'tsp',
    note: 'Balances the sweetness of the fruit syrup and whipped cream.',
    schemaLine: '1.5 g (1/4 tsp) fine sea salt',
  },
  {
    id: 'sponge-vanilla',
    group: 'Eggless Pineapple Sponge',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Rounds out the bright tropical pineapple aroma with warm bakery vanilla.',
    schemaLine: '10 ml (2 tsp) pure vanilla extract',
  },

  // Group 2: Pineapple Filling
  {
    id: 'drained-pineapple-pieces',
    group: 'Pineapple Filling',
    name: 'Canned pineapple rings or tidbits (well drained & finely chopped)',
    metricAmount: 280,
    metricUnit: 'g',
    cupAmount: 1.75,
    cupUnit: 'cups',
    note: 'Drain thoroughly in a fine-mesh strainer and pat dry with paper towel so zero excess juice thins the whipped cream. (If using fresh pineapple, simmer 8–10 mins with 2 tbsp sugar and cool completely first.)',
    schemaLine: '280 g (1 3/4 cups) well-drained, finely chopped canned pineapple pieces',
  },
  {
    id: 'soaking-pineapple-syrup',
    group: 'Pineapple Filling',
    name: 'Reserved canned pineapple syrup (for brushing sponge layers)',
    metricAmount: 90,
    metricUnit: 'ml',
    cupAmount: 6,
    cupUnit: 'tbsp',
    note: 'Use in a controlled light brush (about 3 tbsp per layer) to keep layers juicy and tropical without making the base soggy.',
    schemaLine: '90 ml (6 tbsp) reserved canned pineapple syrup, for brushing sponge layers',
  },

  // Group 3: Whipped Cream Frosting
  {
    id: 'heavy-whipping-cream',
    group: 'Whipped Cream Frosting',
    name: 'Cold heavy whipping cream (35%–38% milkfat, thoroughly chilled)',
    metricAmount: 480,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Chill the unopened carton, mixing bowl, and beaters for at least 20 minutes before whipping for stable, crisp peaks.',
    schemaLine: '480 ml (2 cups) cold heavy whipping cream (35–38% milkfat)',
  },
  {
    id: 'icing-sugar',
    group: 'Whipped Cream Frosting',
    name: 'Icing sugar (powdered / confectioners’ sugar), sifted',
    metricAmount: 65,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Dissolves instantly into cold cream and its trace cornstarch helps stabilize piped whipped cream peaks cleanly.',
    schemaLine: '65 g (1/2 cup) sifted icing sugar',
  },
  {
    id: 'cream-vanilla',
    group: 'Whipped Cream Frosting',
    name: 'Pure vanilla extract (or clear vanilla)',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Gives the snowy whipped cream classic pastry-shop fragrance.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract for whipped cream',
  },
  {
    id: 'optional-pineapple-extract',
    group: 'Whipped Cream Frosting',
    name: 'Natural pineapple extract (optional subtle aroma)',
    metricAmount: 2.5,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    optional: true,
    note: 'Optional: adds a delicate pineapple note to the cream without adding thin watery juice that could weaken stability.',
    schemaLine: '2.5 ml (1/2 tsp) natural pineapple extract (optional)',
  },

  // Group 4: Decoration
  {
    id: 'decor-pineapple-wedges',
    group: 'Decoration',
    name: 'Fresh or well-drained canned pineapple wedges & tidbits (patted dry)',
    metricAmount: 90,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Blot dry on paper towel immediately before placing on top of piped whipped cream so the garnish stays crisp and neat.',
    schemaLine: '90 g (1/2 cup) dry pineapple wedges and tidbits for decoration',
  },
  {
    id: 'decor-cherries',
    group: 'Decoration',
    name: 'Maraschino or glacé cherries (drained & patted dry)',
    metricAmount: 30,
    metricUnit: 'g',
    countAmount: 6,
    countLabel: 'cherries',
    optional: true,
    note: 'Classic bakery-style tropical pop of crimson colour atop the white whipped cream rosettes.',
    schemaLine: '30 g (6) maraschino or glace cherries, drained and dried (optional)',
  },
  {
    id: 'decor-mint',
    group: 'Decoration',
    name: 'Fresh mint sprigs',
    metricAmount: 2,
    metricUnit: 'g',
    countAmount: 6,
    countLabel: 'small sprigs',
    optional: true,
    note: 'Add right before serving for bright green contrast and fresh aroma.',
    schemaLine: '6 small fresh mint sprigs (optional)',
  },
];

export interface EgglessPineappleConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

// Exactly 11 required ingredient-specific baking densities
export const EGGLESS_PINEAPPLE_CONVERTER_INGREDIENTS: EgglessPineappleConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-purpose flour',
    gramsPerCup: 125,
    note: 'Spooned lightly into the cup and leveled flat (1 cup = 125 g).',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated sugar',
    gramsPerCup: 200,
    note: 'Standard fine white granulated sugar (1 cup = 200 g).',
  },
  {
    id: 'icing-sugar',
    label: 'Icing sugar',
    gramsPerCup: 120,
    note: 'Unsifted spooned powdered / confectioners’ sugar (1 cup = 120 g).',
  },
  {
    id: 'butter',
    label: 'Butter',
    gramsPerCup: 227,
    note: 'Standard unsalted baking butter (1 cup = 2 sticks = 227 g).',
  },
  {
    id: 'milk',
    label: 'Milk',
    gramsPerCup: 245,
    note: 'Whole or 2% dairy milk at room temperature (1 US cup = 240 ml ≈ 245 g).',
  },
  {
    id: 'yogurt',
    label: 'Yogurt',
    gramsPerCup: 245,
    note: 'Thick plain full-fat yogurt or curd (1 cup = 245 g).',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable oil',
    gramsPerCup: 218,
    note: 'Neutral sunflower, canola, or vegetable oil (1 cup = 240 ml ≈ 218 g).',
  },
  {
    id: 'whipping-cream',
    label: 'Whipping cream',
    gramsPerCup: 238,
    note: 'Cold unwhipped heavy whipping cream, 35–38% fat (1 cup = 240 ml ≈ 238 g).',
  },
  {
    id: 'pineapple-pieces',
    label: 'Pineapple pieces',
    gramsPerCup: 165,
    note: 'Well-drained, finely diced pineapple tidbits lightly packed (1 cup = 165 g).',
  },
  {
    id: 'pineapple-puree',
    label: 'Pineapple puree',
    gramsPerCup: 245,
    note: 'Smooth blended pineapple puree before reduction (1 cup = 245 g).',
  },
  {
    id: 'pineapple-juice-syrup',
    label: 'Pineapple juice or syrup',
    gramsPerCup: 250,
    note: 'Canned pineapple syrup or unsweetened pineapple juice (1 cup = 240 ml ≈ 250 g).',
  },
];

export interface EgglessPineappleEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
  iconKey:
    | 'pans'
    | 'bowls'
    | 'scale'
    | 'spoons'
    | 'mixer'
    | 'sieve'
    | 'spatula'
    | 'rack'
    | 'knife'
    | 'fridge'
    | 'saucepan';
}

export const EGGLESS_PINEAPPLE_CREAM_EQUIPMENT: EgglessPineappleEquipmentItem[] = [
  {
    name: 'Two 8-inch (20 cm) Round Cake Pans + Parchment Paper',
    purpose: 'Bakes two even, flat-bottomed eggless sponge layers that release cleanly.',
    alternative: 'One 8-inch pan baked in two sequential halves (cover and chill second half briefly while first bakes).',
    iconKey: 'pans',
  },
  {
    name: 'Mixing Bowls (1 Large Glass + 1 Chillable Metal Bowl)',
    purpose: 'Glass bowl for whisking the eggless batter; chilled stainless steel bowl keeps heavy cream icy cold while whipping.',
    alternative: 'Two medium-large ceramic or glass bowls (chill the frosting bowl for 20 minutes before whipping cream).',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale & Measuring Cups',
    purpose: 'Guarantees exact flour, yogurt, and icing sugar ratios so the eggless sponge rises light rather than dense.',
    alternative: 'Standard US dry measuring cups (spoon and level flour) plus liquid measuring jug.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Accurately measures baking powder, baking soda, salt, and vanilla.',
    alternative: 'Standard metric baking spoons (5 ml tsp / 15 ml tbsp).',
    iconKey: 'spoons',
  },
  {
    name: 'Electric Hand Mixer (or Stand Mixer) + Balloon Whisk',
    purpose: 'Balloon whisk emulsifies the eggless batter gently by hand; electric mixer whips cold heavy cream to stable peaks fast.',
    alternative: 'Large chilled balloon whisk for cream (takes 6–8 minutes of brisk whisking over an ice bath).',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve / Strainer',
    purpose: 'Drains canned pineapple thoroughly over a measuring jug and sifts flour plus icing sugar lump-free.',
    alternative: 'Colander lined with clean cheesecloth or paper towel for pineapple; whisk dry ingredients thoroughly.',
    iconKey: 'sieve',
  },
  {
    name: 'Silicone Spatula, Offset Spatula & Silicone Pastry Brush',
    purpose: 'Gently folds eggless batter, brushes controlled pineapple syrup, and spreads smooth whipped cream layers.',
    alternative: 'Long flat butter knife or clean bench scraper for frosting; spoon for drizzling syrup evenly.',
    iconKey: 'spatula',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Allows air to circulate underneath freshly baked sponge layers so bottoms never steam or turn soggy.',
    alternative: 'Clean oven rack propped slightly above the countertop on two heatproof mugs.',
    iconKey: 'rack',
  },
  {
    name: 'Long Serrated Cake Knife & Piping Bag with 1M Star Tip',
    purpose: 'Levels any domed cake tops cleanly and pipes bakery-style whipped cream rosettes around the crown.',
    alternative: 'Long sharp carving knife for leveling; zip-top freezer bag with corner snipped for simple cream swirls.',
    iconKey: 'knife',
  },
  {
    name: 'Refrigerator (≤ 4°C / 40°F)',
    purpose: 'Chills the mixing bowl, heavy whipping cream, crumb-coated cake, and finished perishable pineapple cream cake safely.',
    alternative: 'Required for safe whipped-cream cake assembly and storage.',
    iconKey: 'fridge',
  },
  {
    name: 'Small Saucepan (Only If Using Fresh Pineapple)',
    purpose: 'Briefly simmers fresh chopped pineapple with 2 tbsp sugar for 8–10 minutes to deactivate bromelain before cooling.',
    alternative: 'Not required at all when using canned pineapple rings or tidbits (already heat-treated).',
    iconKey: 'saucepan',
  },
];

export interface EgglessPineappleStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  durationHint?: string;
  isOptional?: boolean;
  instruction: string;
  tip?: string;
  image: string;
  imageAlt: string;
}

export const EGGLESS_PINEAPPLE_CREAM_STEPS: EgglessPineappleStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Preheat Oven & Measure Every Ingredient Accurately',
    durationHint: '5 mins',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) and position a rack in the exact center. Bring the plain yogurt and whole milk to room temperature while keeping your heavy whipping cream, metal frosting bowl, and mixer beaters chilling in the refrigerator. Weigh all sponge ingredients accurately on a digital kitchen scale so the eggless flour-to-moisture balance is spot-on.',
    tip: 'Room-temperature yogurt and milk blend smoothly into oil without clumping, whereas heavy whipping cream must stay icy cold until Step 17.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step01,
    imageAlt:
      'Weighing white all-purpose flour on a digital kitchen scale beside golden pineapple rings and baking bowls on marble',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Grease & Line Two 8-Inch Round Cake Pans',
    durationHint: '3 mins',
    instruction:
      'Lightly brush the bottoms and inner sides of two 8-inch (20 cm) round metal cake pans with neutral vegetable oil. Press a cut round of baking parchment flat onto the bottom of each pan and brush the top of the parchment lightly with oil. Proper lining guarantees your tender egg-free sponge releases in one clean piece.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step02,
    imageAlt:
      'Two 8-inch round metal cake pans brushed lightly with oil and lined with neat round parchment paper circles',
  },
  {
    stepNumber: 3,
    stageLabel: 'Pineapple Prep',
    title: 'Drain Pineapple Thoroughly & Reserve Golden Syrup',
    durationHint: '5 mins',
    instruction:
      'Empty the can of pineapple rings or tidbits into a fine-mesh strainer set over a clean glass measuring jug. Let the fruit drain undisturbed for 5 full minutes, gently pressing the pieces with the back of a spoon to release trapped syrup into the jug below. Keep every drop of the golden syrup—you will use 2 tbsp in the batter and 6 tbsp for brushing the cooled sponge layers.',
    tip: 'Using fresh pineapple instead of canned? Simmer 320 g finely chopped fresh pineapple with 2 tbsp sugar and 3 tbsp water for 8–10 minutes until tender, then cool completely and drain. Heat deactivates fresh pineapple’s bromelain enzyme so it will never turn whipped cream watery or bitter.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step03,
    imageAlt:
      'Golden pineapple rings and chunks resting inside a stainless steel fine-mesh strainer over a glass measuring jug draining clear golden syrup',
  },
  {
    stepNumber: 4,
    stageLabel: 'Pineapple Prep',
    title: 'Finely Chop & Blot Pineapple Filling Dry',
    durationHint: '4 mins',
    instruction:
      'Set aside a few neat pineapple wedges or rings for final top decoration. On a clean cutting board, finely chop the remaining 280 g of well-drained pineapple into even, bite-sized 6–8 mm tidbits so every forkful cuts smoothly without sliding the cake layers apart. Spread the chopped fruit across clean paper towels and gently blot away surface moisture.',
    tip: 'Skipping the paper-towel blot leaves wet pockets inside the whipped cream layer, which causes sliding layers and soggy sponge.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step04,
    imageAlt:
      'Chef knife finely dicing well-drained golden pineapple rings into uniform small tidbits on a wooden cutting board beside paper towel',
  },
  {
    stepNumber: 5,
    stageLabel: 'Pineapple Prep',
    title: 'Measure Controlled Pineapple Soaking Syrup',
    durationHint: '1 min',
    instruction:
      'Measure out 90 ml (6 tbsp) of the reserved clear golden pineapple syrup into a small bowl and set a clean silicone pastry brush beside it for assembly later. Measure a separate 30 ml (2 tbsp) of strained syrup to flavour the cake batter. Measuring the syrup ahead prevents accidentally over-soaking the layers.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step05,
    imageAlt:
      'Small clear glass bowl filled with golden reserved pineapple soaking syrup beside a clean silicone pastry brush on marble',
  },
  {
    stepNumber: 6,
    stageLabel: 'Eggless Batter',
    title: 'Sift All Dry Ingredients Together',
    durationHint: '2 mins',
    instruction:
      'Place a fine-mesh sieve over a medium mixing bowl and sift together 250 g (2 cups) all-purpose flour, 8 g (2 tsp) fresh baking powder, 2.5 g (½ tsp) baking soda, and 1.5 g (¼ tsp) fine sea salt. Give the sifted dry blend a quick stir with a whisk so the leaveners distribute evenly throughout the flour.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step06,
    imageAlt:
      'Fine-mesh stainless steel sieve sifting white all-purpose flour, baking powder, baking soda, and salt into a ceramic mixing bowl',
  },
  {
    stepNumber: 7,
    stageLabel: 'Eggless Batter',
    title: 'Combine the Eggless Wet Ingredients',
    durationHint: '2 mins',
    instruction:
      'In a large glass mixing bowl, combine 180 g (¾ cup) room-temperature thick plain yogurt, 200 g (1 cup) granulated sugar, 120 ml (½ cup) neutral vegetable oil, 160 ml (⅔ cup) room-temperature whole milk, 30 ml (2 tbsp) strained pineapple syrup, and 10 ml (2 tsp) pure vanilla extract. Notice there are zero eggs and zero condensed milk needed.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step07,
    imageAlt:
      'Clear glass mixing bowl holding thick plain white yogurt, granulated sugar, pale vegetable oil, milk, and vanilla extract ready to whisk with zero eggs',
  },
  {
    stepNumber: 8,
    stageLabel: 'Eggless Batter',
    title: 'Whisk Wet Mixture Until Glossy & Smooth',
    durationHint: '2 mins',
    instruction:
      'Whisk the yogurt, sugar, oil, milk, pineapple syrup, and vanilla briskly by hand with a balloon whisk for 60–90 seconds until the sugar is mostly dissolved and the emulsion looks completely unified, glossy, and creamy pale ivory with no streaks of separated oil.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step08,
    imageAlt:
      'Hand whisking the eggless yogurt, oil, milk, and sugar mixture with a stainless balloon whisk until creamy, smooth, and glossy pale ivory',
  },
  {
    stepNumber: 9,
    stageLabel: 'Eggless Batter',
    title: 'Fold Sifted Dry Ingredients into the Wet Mixture',
    durationHint: '2 mins',
    instruction:
      'Add the sifted flour mixture to the creamy wet base in two additions. Using a wide silicone spatula, fold gently from the bottom up and around the rim of the bowl (the cut-and-fold motion). Stop as soon as the final streaks of dry white flour disappear—overmixing develops tough gluten and makes eggless sponge dense or chewy.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step09,
    imageAlt:
      'Silicone spatula gently folding sifted white flour mixture into the creamy eggless wet batter inside a large glass bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'Eggless Batter',
    title: 'Verify Smooth Ribbon Batter Consistency',
    durationHint: '1 min',
    instruction:
      'Lift the spatula above the bowl to check the batter flow: it should look velvety, lump-free, and pale cream, falling back into the bowl in a soft slow ribbon that settles smoothly within 2–3 seconds. If a stubborn tiny flour pocket remains, give two gentle folds and stop immediately so the baking soda bubbles stay trapped inside.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step10,
    imageAlt:
      'Silicone spatula lifted above the glass bowl showing smooth, velvety, lump-free pale-cream eggless sponge batter flowing in a soft ribbon',
  },
  {
    stepNumber: 11,
    stageLabel: 'Baking',
    title: 'Divide Batter Equally & Level Both Cake Pans',
    durationHint: '2 mins',
    instruction:
      'Divide the eggless batter evenly between the two parchment-lined 8-inch round cake pans (about 475–485 g per pan on a kitchen scale). Smooth the surfaces flat with a small offset spatula and tap each pan gently twice against the countertop to release any large trapped air pockets.',
    tip: 'Weighing both filled pans ensures identical thickness and prevents one layer from overbaking while the other finishes.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step11,
    imageAlt:
      'Two parchment-lined 8-inch round cake pans evenly filled halfway with pale-cream eggless sponge batter and leveled smoothly with an offset spatula',
  },
  {
    stepNumber: 12,
    stageLabel: 'Baking',
    title: 'Bake Both Eggless Sponge Layers at 175°C (350°F)',
    durationHint: '25–30 mins',
    instruction:
      'Place both pans side-by-side on the center rack of the preheated 175°C (155°C fan / 350°F) oven with at least 2 inches of airflow space between them. Bake for 25–30 minutes without opening the oven door during the first 22 minutes so the egg-free rise sets firmly without sinking in the middle.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step12,
    imageAlt:
      'Two 8-inch round cake pans baking side-by-side on the middle wire rack inside a warmly lit oven, risen lightly golden',
  },
  {
    stepNumber: 13,
    stageLabel: 'Baking',
    title: 'Check Doneness with a Clean Toothpick Test',
    durationHint: '1 min',
    instruction:
      'When the sponge tops turn lightly golden, spring back softly to a gentle fingertip press, and barely pull away from the pan rims, remove the pans and insert a clean wooden toothpick into the exact center of each cake. It should emerge clean or with one or two dry crumbs—never wet batter. If needed, return for 2–3 additional minutes.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step13,
    imageAlt:
      'Two freshly baked pale-golden 8-inch round eggless sponge cakes out of the oven with a hand inserting a clean wooden toothpick into the center',
  },
  {
    stepNumber: 14,
    stageLabel: 'Cooling',
    title: 'Rest 10 Minutes in Pans & Loosen Edges Gently',
    durationHint: '10 mins',
    instruction:
      'Set both pans onto a wire cooling rack for exactly 10 minutes so the delicate warm eggless crumb firms up enough to handle cleanly. After 10 minutes, glide a thin metal offset spatula gently around the inner perimeter of each pan to release any light caramelised rim.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step14,
    imageAlt:
      'Two golden sponge cakes resting in their 8-inch pans on a wire rack as a thin offset spatula gently loosens the cake perimeter',
  },
  {
    stepNumber: 15,
    stageLabel: 'Cooling',
    title: 'Turn Out, Peel Parchment & Cool Completely',
    durationHint: '45–60 mins',
    instruction:
      'Invert each sponge layer carefully onto the wire rack, lift off the pan, and peel the round parchment paper cleanly off the warm underside. Flip the layers right-side-up and cool completely to room temperature (45–60 minutes; never rush this step!). Even faint warmth inside the sponge will instantly melt freshly whipped cream.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step15,
    imageAlt:
      'Two golden baked 8-inch round eggless sponge layers turned out on a black wire cooling rack while hands peel round parchment paper cleanly off the base',
  },
  {
    stepNumber: 16,
    stageLabel: 'Leveling',
    title: 'Level Cooled Cake Layers for Flat, Stable Stacking',
    durationHint: '3 mins',
    isOptional: true,
    instruction:
      'If either completely cooled layer baked with a slight central dome, steady it on a board and use a long serrated bread knife held parallel to the counter to trim away just the thin raised crown. Flat layers lock in the whipped cream and diced pineapple evenly so the cake stands tall and straight.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step16,
    imageAlt:
      'Long serrated bread knife slicing a thin golden dome cleanly off a completely cooled 8-inch round eggless sponge layer on a white board',
  },
  {
    stepNumber: 17,
    stageLabel: 'Whipped Cream',
    title: 'Pour Cold Heavy Cream into Your Chilled Bowl',
    durationHint: '2 mins',
    instruction:
      'Retrieve your icy-cold stainless steel mixing bowl and mixer beaters from the refrigerator. Pour in 480 ml (2 cups) cold heavy whipping cream (35%–38% milkfat), add 65 g (½ cup) sifted icing sugar, 5 ml (1 tsp) pure vanilla extract, and optional ½ tsp natural pineapple extract. Keep everything cold so the dairy fat traps fine, stable air bubbles.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step17,
    imageAlt:
      'Cold heavy whipping cream being poured from a pitcher into a chilled stainless steel mixing bowl alongside sifted icing sugar and vanilla extract',
  },
  {
    stepNumber: 18,
    stageLabel: 'Whipped Cream',
    title: 'Whip Cream to Smooth, Stable Medium-Stiff Peaks',
    durationHint: '3–4 mins',
    instruction:
      'Start the electric mixer on medium-low for 30 seconds to dissolve the icing sugar without splattering, then increase to medium-high speed and whip for 2–3 minutes until the beaters leave crisp trails and lifting them reveals smooth, glossy, upright medium-stiff peaks. Stop immediately as soon as stiff peaks form—overwhipping turns cream grainy and separates it into butter.',
    tip: 'If your kitchen is warm, pop the whipped cream bowl into the fridge for 5 minutes while setting up your cake board.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step18,
    imageAlt:
      'Electric hand mixer beaters whipping cold heavy cream and icing sugar inside a chilled metal bowl into fluffy, glossy snowy-white medium-stiff peaks',
  },
  {
    stepNumber: 19,
    stageLabel: 'Assembly',
    title: 'Anchor First Layer & Brush Lightly with Pineapple Syrup',
    durationHint: '2 mins',
    instruction:
      'Smear a teaspoon of whipped cream onto the center of your cake board or turntable to keep the cake anchored, then center the first completely cooled, leveled sponge layer on top. Using your silicone pastry brush, lightly brush about 3 tbsp (45 ml) of the reserved golden pineapple syrup evenly across the exposed crumb—especially around the slightly drier outer rim.',
    tip: 'Use a gentle dabbing brush stroke rather than pouring from a cup; controlled moisture keeps the crumb cloud-soft without weeping at the base.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step19,
    imageAlt:
      'First leveled 8-inch eggless sponge layer on a white cake turntable being lightly brushed with golden pineapple syrup using a silicone pastry brush',
  },
  {
    stepNumber: 20,
    stageLabel: 'Assembly',
    title: 'Spread an Even Cushion of Whipped Cream',
    durationHint: '2 mins',
    instruction:
      'Spoon about 1¼ cups of chilled whipped cream onto the center of the syrup-brushed sponge layer. Use an offset metal spatula to sweep it smoothly across the top in an even 1.5 cm (½-inch) cushion all the way to the rim, slightly raising a tiny border wall around the outer edge to cradle the pineapple filling neatly.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step20,
    imageAlt:
      'Offset metal spatula spreading an even thick cushion of snowy-white whipped cream over the bottom eggless sponge layer on a turntable',
  },
  {
    stepNumber: 21,
    stageLabel: 'Assembly',
    title: 'Scatter Well-Drained Diced Pineapple Filling Evenly',
    durationHint: '2 mins',
    instruction:
      'Scatter the finely chopped, blotted-dry golden pineapple pieces evenly over the whipped cream layer, leaving a clean 1.5 cm (½-inch) white cream border around the outer perimeter so no fruit pokes through the side frosting. Spread a very thin veil (2–3 tbsp) of whipped cream gently over the pineapple bits so the top sponge bonds securely without slipping.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step21,
    imageAlt:
      'Finely diced, thoroughly drained golden pineapple tidbits scattered evenly across the snowy-white whipped cream layer with a clean outer cream border',
  },
  {
    stepNumber: 22,
    stageLabel: 'Crumb Coat',
    title: 'Stack Second Layer, Brush Syrup & Apply Thin Crumb Coat',
    durationHint: '4 mins + 15 min chill',
    instruction:
      'Place the second completely cooled sponge layer cut-side-down squarely on top of the filling and press very gently with flat palms to level it. Brush the top lightly with the remaining 3 tbsp (45 ml) golden pineapple syrup. Spread a thin, translucent crumb coat of whipped cream all over the top and sides to trap loose crumbs, then chill the cake in the refrigerator for 15–20 minutes so the structure sets firmly.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step22,
    imageAlt:
      'Second leveled 8-inch sponge layer stacked cleanly over the pineapple filling and coated in a thin translucent white whipped cream crumb coat on a turntable',
  },
  {
    stepNumber: 23,
    stageLabel: 'Frosting',
    title: 'Smooth Final Snowy Whipped Cream Coat',
    durationHint: '5 mins',
    instruction:
      'Remove the chilled crumb-coated cake from the refrigerator (reserve about ¾ cup whipped cream in a piping bag for border rosettes). Apply a generous final coat of whipped cream over the top and sides using an offset spatula, then hold a clean stainless bench scraper upright at a slight angle against the side while rotating the turntable smoothly until the sides are crisp, snowy, and even.',
    tip: 'Wipe the bench scraper clean with a damp warm cloth between final passes for a sleek bakery-smooth finish.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step23,
    imageAlt:
      'Final generous coat of pure white whipped cream being smoothed neatly around the sides and top of the two-layer cake using a stainless steel bench scraper',
  },
  {
    stepNumber: 24,
    stageLabel: 'Decoration',
    title: 'Pipe Whipped Cream Rosettes & Add Tropical Garnish',
    durationHint: '4 mins',
    instruction:
      'Fit a piping bag with a 1M open-star tip filled with the reserved chilled whipped cream. Pipe neat, evenly spaced rosettes all around the upper edge of the cake. Arrange blotted-dry golden pineapple wedges, tidbits, optional maraschino cherries, and fresh mint leaves artfully across the center crown, then refrigerate at least 1 hour before slicing so the layers marry and slice cleanly.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step24,
    imageAlt:
      'Piping bag with an open star metal tip piping neat snowy-white whipped cream rosettes around the top border of the smoothly frosted cake accented with pineapple wedges and red cherries',
  },
  {
    stepNumber: 25,
    stageLabel: 'Serving',
    title: 'Slice Cleanly with a Warm Dry Knife & Serve Chilled',
    durationHint: '2 mins',
    instruction:
      'Dip a long sharp chef’s knife briefly into hot water, wipe the blade completely dry with a clean towel, and slice straight down through the chilled Eggless Pineapple Cream Cake. Wipe the blade clean between cuts for razor-sharp slices showing the tender golden eggless sponge, snowy whipped cream layers, and juicy golden pineapple filling. Serve chilled and return leftovers to the refrigerator promptly.',
    image: EGGLESS_PINEAPPLE_CREAM_IMAGES.step25,
    imageAlt:
      'Sharp chef knife slicing cleanly downward into the decorated round white Eggless Pineapple Cream Cake on a white porcelain pedestal stand',
  },
];

// Dedicated Section 12 — Pineapple Filling & Whipped Cream Decoration
export interface EgglessPineappleSection12Stage {
  stage: number;
  title: string;
  image: string;
  alt: string;
  caption: string;
}

export const EGGLESS_PINEAPPLE_SECTION12 = {
  headingTitle: 'Pineapple Filling & Whipped Cream Decoration',
  frostingName: 'Chilled Vanilla Whipped Cream Frosting + Drained Golden Pineapple Filling',
  fillingSummary:
    '280 g (1¾ cups) thoroughly drained, finely chopped canned pineapple rings or tidbits (blotted dry) + 90 ml (6 tbsp) reserved pineapple syrup for controlled sponge brushing.',
  whippedCreamSummary:
    '480 ml (2 cups) icy-cold heavy whipping cream (35%–38% milkfat), 65 g (½ cup) sifted icing sugar, 5 ml (1 tsp) pure vanilla extract, and optional 2.5 ml (½ tsp) natural pineapple extract.',
  prepTime: '12–15 minutes active (plus 20 minutes chilling the bowl/beaters and 15–20 minutes chilling the crumb coat).',
  whyDrainMatters:
    'Excess pineapple juice is the #1 culprit behind weeping whipped cream and sliding cake layers. Watery fruit juice dilutes the delicate milkfat emulsion inside whipped cream—causing it to deflate, turn runny, and pool at the base of the cake—while raw fresh pineapple also contains bromelain, an enzyme that breaks down dairy proteins and turns cream bitter unless briefly simmered and cooled first.',
  whippingTechnique:
    'Chill a metal bowl and beaters for at least 20 minutes, use heavy whipping cream with at least 35% milkfat straight from the coldest shelf of the fridge, dissolve sifted icing sugar at medium-low speed first, and whip on medium-high only until smooth, glossy medium-stiff peaks hold upright. Stop the second peaks stand tall—overwhipping turns cream curdled and butter-like.',
  crumbCoatAndDecor:
    'Keep a clean 1.5 cm cream border around the chopped pineapple filling, chill the thin crumb coat for 15–20 minutes to lock crumbs in place, smooth the final coat with a clean bench scraper, pipe 1M open-star rosettes around the top crown, and garnish with blotted-dry golden pineapple wedges, optional cherries, and fresh mint right before chilling or serving.',
  veganAdaptationNote:
    'Because this main recipe uses dairy plain yogurt, whole milk, and heavy whipping cream, it is Vegetarian & 100% Egg-Free (not vegan). To adapt into a 100% plant-based Vegan Pineapple Cream Cake, swap the plain yogurt for thick unsweetened soy or coconut yogurt, replace whole milk with unsweetened soy or oat milk plus 1 tsp apple cider vinegar, and frost with thoroughly chilled dairy-free whipping cream (such as high-fat oat/soy culinary whipping cream or whipped chilled full-fat coconut cream).',
  visualStages: [
    {
      stage: 1,
      title: '1. Thoroughly Drained Pineapple & Measured Syrup',
      image: EGGLESS_PINEAPPLE_CREAM_IMAGES.finishingFilling,
      alt: 'Macro close-up of finely chopped, thoroughly drained golden pineapple tidbits in a clear glass bowl beside a small glass of clear golden pineapple syrup',
      caption:
        'Blot finely diced pineapple completely dry so zero watery pooling liquid weakens the whipped cream; measure reserved syrup separately for controlled brushing.',
    },
    {
      stage: 2,
      title: '2. Glossy Medium-Stiff Whipped Cream Peaks',
      image: EGGLESS_PINEAPPLE_CREAM_IMAGES.finishingWhippedCream,
      alt: 'Macro close-up of freshly whipped glossy snowy-white heavy cream holding firm smooth upright peaks on stainless mixer beaters',
      caption:
        'Whipped cold cream should look satin-smooth, bright white, and hold upright peaks on the beaters—stop immediately before any grainy overwhipped texture appears.',
    },
    {
      stage: 3,
      title: '3. Star-Tip Rosette Piping & Dry Fruit Garnish',
      image: EGGLESS_PINEAPPLE_CREAM_IMAGES.finishingPiping,
      alt: 'Close-up of star-tip piping snowy-white whipped cream rosettes around the top border beside bright golden pineapple wedges and fresh green mint leaves',
      caption:
        'Pipe chilled whipped cream through a 1M open-star tip around the rim, then tuck blotted-dry pineapple wedges and mint leaves neatly onto the crown.',
    },
    {
      stage: 4,
      title: '4. Clean Layered Bakery Slice Reveal',
      image: EGGLESS_PINEAPPLE_CREAM_IMAGES.finishingSlice,
      alt: 'Editorial close-up of a neatly plated triangular slice of Eggless Pineapple Cream Cake showing airy pale-golden eggless sponge, thick snowy whipped cream, and diced golden pineapple filling',
      caption:
        'Chilling the assembled cake for at least 1 hour lets the syrup, fluffy eggless sponge, and crisp whipped cream slice cleanly with bakery-sharp layers.',
    },
  ] as EgglessPineappleSection12Stage[],
};

export interface EgglessPineappleTip {
  title: string;
  detail: string;
}

export const EGGLESS_PINEAPPLE_CREAM_TIPS: EgglessPineappleTip[] = [
  {
    title: 'Never Mix Fresh Raw Pineapple Directly Into Whipped Cream',
    detail:
      'Raw fresh pineapple contains bromelain, an active protease enzyme that digests dairy proteins, turning whipped cream watery and bitter within hours. Always use canned pineapple (already heat-treated) or simmer fresh diced pineapple with 2 tbsp sugar for 8–10 minutes and cool completely first.',
  },
  {
    title: 'Drain and Blot the Pineapple Filling Thoroughly',
    detail:
      'Let drained pineapple rest in a fine-mesh strainer for 5 minutes and pat the chopped pieces dry on paper towels. Excess trapped syrup thins the whipped cream cushion and makes layers slide when sliced.',
  },
  {
    title: 'Control the Soaking Syrup with a Pastry Brush',
    detail:
      'Use about 3 tbsp (45 ml) reserved pineapple syrup per 8-inch layer brushed lightly across the crumb. Pouring directly from a mug over-saturates the sponge and causes a wet, mushy bottom slice.',
  },
  {
    title: 'Keep Sponge Ingredients Room Temp, Cream Icy Cold',
    detail:
      'Room-temperature yogurt and milk emulsify effortlessly into oil for an even eggless crumb, while heavy whipping cream (35%–38% milkfat), the metal bowl, and beaters must stay thoroughly chilled to whip high and hold sharp piping lines.',
  },
  {
    title: 'Do Not Overmix the Eggless Batter',
    detail:
      'Once the sifted dry ingredients meet the wet yogurt-oil emulsion, fold gently with a silicone spatula only until dry streaks vanish. Heavy beating develops tough gluten and deflates the yogurt-baking-soda aeration.',
  },
  {
    title: 'Check Baking Powder & Baking Soda Freshness',
    detail:
      'Without eggs, your cake relies squarely on fresh chemical leaveners for height and bounce. Test old baking powder in a splash of warm water (it should fizz vigorously) and replace tins open longer than 6 months.',
  },
  {
    title: 'Cool Sponge Layers Completely Before Frosting',
    detail:
      'Wait the full 45–60 minutes until both layers feel completely cool at the very center. Even slight residual warmth melts whipped cream on contact and ruins your crumb coat.',
  },
  {
    title: 'Watch Closely to Avoid Overwhipping Cream',
    detail:
      'Cold cream transforms from soft peaks to stiff peaks—and then to grainy butter—in under 30 seconds on high speed. Switch to medium speed as soon as trails hold, and stop at glossy medium-stiff peaks.',
  },
  {
    title: 'Chill Before the Final Coat and Before Slicing',
    detail:
      'A 15–20 minute chill after the crumb coat locks crumbs cleanly underneath, and chilling the finished cake for 1–2 hours lets the whipped cream firm up so every slice cuts with sharp bakery edges.',
  },
  {
    title: 'Want a Taller 3-Layer Bakery Presentation?',
    detail:
      'This balanced batch bakes cleanly in two 8-inch pans for classic generous layers, or divide the exact same batter across three 6-inch (15 cm) or 7-inch (18 cm) lined round pans and begin toothpick checks around 22–26 minutes.',
  },
];

export const EGGLESS_PINEAPPLE_CREAM_STORAGE = {
  refrigerationRequired:
    'Because this Eggless Pineapple Cream Cake is filled with juicy pineapple and frosted in perishable dairy heavy whipping cream, it MUST be stored refrigerated at or below 4°C (40°F) inside an airtight cake dome or covered cake carrier. Never leave a whipped-cream cake sitting out at warm room temperature for more than 2 hours (or 1 hour in warm climates above 28°C / 82°F).',
  bestQualityVsSafety:
    'Best texture & flavour: enjoy within 2 to 3 days of assembly, while the whipped cream stays lofty and the syrup-brushed eggless sponge remains cloud-soft without weeping. Safe refrigerated window: properly covered at ≤ 4°C (40°F), leftovers remain safe for up to 3–4 days, though fruit moisture gradually softens the cream border after day 3.',
  plainUnfrostedLayers:
    'Unfrosted, completely cooled eggless sponge layers can be wrapped tightly in cling film and stored at cool room temperature for up to 24 hours, refrigerated for up to 3 days, or frozen tightly double-wrapped for up to 2 months before thawing and assembling fresh with whipped cream.',
  freezingAssembledCake:
    'Freshly whipped cream and juicy diced pineapple are best enjoyed chilled rather than frozen, because thawing releases ice crystals from the fruit and can make unstabilized whipped cream slightly weep. If you must freeze leftover slices, chill uncovered 45 minutes until firm, wrap each slice tightly in plastic wrap plus foil, and freeze up to 1 month.',
  safeThawing:
    'Thaw frozen plain sponge layers wrapped overnight in the refrigerator or 1–2 hours at cool room temperature before frosting. Thaw any frozen frosted slices slowly overnight in the refrigerator—never thaw a whipped-cream cake on a warm countertop.',
  spoilageSigns:
    'Discard the cake immediately if you notice any sour, fermented, or tangy-spoiled odour from the whipped cream, visible mould spots, slimy or heavily separated watery curdling, discoloured fruit, or if the frosted cake was left unrefrigerated for more than 2 hours.',
};

export interface EgglessPineappleNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// Honest whole-cake totals for 12 slices computed from the exact eggless sponge + drained pineapple filling + chilled whipped cream frosting + garnish ingredients
const WHOLE_CAKE_NUTRITION_12_SLICES: EgglessPineappleNutrition = {
  calories: 5104,
  proteinG: 48.8,
  carbsG: 575.0,
  fatG: 294.9,
  saturatedFatG: 130.9,
  fibreG: 12.7,
  sugarG: 371.6,
  sodiumMg: 2459,
};

export function calculateEgglessPineappleNutrition(servings: number): {
  perServing: EgglessPineappleNutrition;
  selectedTotal: EgglessPineappleNutrition;
} {
  const clamped = Math.max(1, Math.min(20, Math.round(servings)));
  const base = EGGLESS_PINEAPPLE_CREAM_META.baseServings; // 12
  const round1 = (val: number) => Math.round(val * 10) / 10;

  const perServing: EgglessPineappleNutrition = {
    calories: Math.round(WHOLE_CAKE_NUTRITION_12_SLICES.calories / base),
    proteinG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.proteinG / base),
    carbsG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.carbsG / base),
    fatG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.fatG / base),
    saturatedFatG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.saturatedFatG / base),
    fibreG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.fibreG / base),
    sugarG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.sugarG / base),
    sodiumMg: Math.round(WHOLE_CAKE_NUTRITION_12_SLICES.sodiumMg / base),
  };

  const ratio = clamped / base;
  const selectedTotal: EgglessPineappleNutrition = {
    calories: Math.round(WHOLE_CAKE_NUTRITION_12_SLICES.calories * ratio),
    proteinG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.proteinG * ratio),
    carbsG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.carbsG * ratio),
    fatG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.fatG * ratio),
    saturatedFatG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.saturatedFatG * ratio),
    fibreG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.fibreG * ratio),
    sugarG: round1(WHOLE_CAKE_NUTRITION_12_SLICES.sugarG * ratio),
    sodiumMg: Math.round(WHOLE_CAKE_NUTRITION_12_SLICES.sodiumMg * ratio),
  };

  return {perServing, selectedTotal};
}

export function formatScaledEgglessPineappleQuantity(
  ingredient: EgglessPineappleIngredient,
  servings: number,
): string {
  const clamped = Math.max(
    EGGLESS_PINEAPPLE_CREAM_META.minServings,
    Math.min(EGGLESS_PINEAPPLE_CREAM_META.maxServings, servings),
  );
  const scale = clamped / EGGLESS_PINEAPPLE_CREAM_META.baseServings;

  const scaledMetric = ingredient.metricAmount * scale;
  const metricFormatted =
    scaledMetric >= 10
      ? `${Math.round(scaledMetric)} ${ingredient.metricUnit}`
      : `${Number(scaledMetric.toFixed(1))} ${ingredient.metricUnit}`;

  if (ingredient.countAmount && ingredient.countLabel) {
    const scaledCount = Math.max(1, Math.round(ingredient.countAmount * scale));
    return `${metricFormatted} (~${scaledCount} ${ingredient.countLabel})`;
  }

  if (ingredient.cupAmount && ingredient.cupUnit) {
    const scaledCup = ingredient.cupAmount * scale;
    const cupDisplay = formatFriendlyFraction(scaledCup);
    const unitLabel =
      ingredient.cupUnit === 'cups' && scaledCup <= 1 ? 'cup' : ingredient.cupUnit;
    return `${metricFormatted} (${cupDisplay} ${unitLabel})`;
  }

  return metricFormatted;
}

function formatFriendlyFraction(value: number): string {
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
    [1, ''],
  ];

  let nearest = fractions[0];
  let minDiff = Infinity;
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = frac;
    }
  }

  if (nearest[0] === 1) {
    return String(whole + 1);
  }
  if (whole === 0 && nearest[1]) {
    return nearest[1];
  }
  if (whole > 0 && nearest[1]) {
    return `${whole} ${nearest[1]}`;
  }
  return whole > 0 ? String(whole) : value.toFixed(2).replace(/\.?0+$/, '');
}

export interface EgglessPineappleFaqItem {
  id: string;
  question: string;
  answer: string;
}

// Editable SEO-friendly 10 FAQs for Eggless Pineapple Cream Cake
export const EGGLESS_PINEAPPLE_CREAM_FAQS: EgglessPineappleFaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do you make an eggless pineapple cake soft and fluffy without eggs?',
    answer:
      'The secret to a light, bakery-soft eggless pineapple sponge is pairing thick room-temperature plain yogurt and whole milk with neutral vegetable oil, double-acting baking powder, and baking soda. The natural acidity in yogurt reacts with baking soda to trap fine carbon-dioxide bubbles inside the batter while oil keeps the crumb remarkably tender and moist even after hours in the refrigerator. Sifting the flour and folding gently—never overmixing—prevents gluten toughness so both 8-inch layers bake up airy and springy.',
  },
  {
    id: 'faq-2',
    question: 'Should I use canned pineapple or fresh pineapple for an eggless pineapple cream cake?',
    answer:
      'Canned pineapple rings or tidbits in light syrup or juice are the easiest and most reliable choice because canning heat-treats the fruit, softening its fibers and deactivating bromelain—the natural enzyme in raw pineapple that breaks down dairy whipped cream and turns it watery or bitter. You also get clean golden syrup ready for brushing the cake layers. If you prefer fresh ripe pineapple, simply simmer 320 g finely chopped fresh pineapple with 2 tbsp sugar and 3 tbsp water for 8–10 minutes until tender, then cool completely and drain thoroughly before assembling.',
  },
  {
    id: 'faq-3',
    question: 'Can I make this eggless pineapple cream cake without condensed milk?',
    answer:
      'Yes! This entire recipe is intentionally formulated without sweetened condensed milk. Instead of relying on dense condensed milk (which can sometimes make eggless sponges gummy or overly sweet), this sponge uses everyday pantry staples—plain full-fat yogurt, whole milk, granulated sugar, neutral oil, and balanced baking powder plus baking soda—producing a lighter, cleaner-tasting vanilla sponge that lets the tropical pineapple filling and snowy whipped cream shine.',
  },
  {
    id: 'faq-4',
    question: 'Why did my whipped cream frosting turn runny or slide off the pineapple cake?',
    answer:
      'Runny or sliding whipped cream on a pineapple cake almost always comes down to one of four causes: excess juice left on the chopped pineapple pieces, using cream with less than 35% milkfat, frosting sponge layers that were still slightly warm, or whipping cream in a warm bowl. Always drain canned pineapple in a fine-mesh sieve for 5 minutes and blot the chopped bits dry on paper towel, chill your metal bowl and beaters for 20 minutes, wait until both sponge layers are completely cool, and chill the crumb-coated cake for 15–20 minutes before finishing.',
  },
  {
    id: 'faq-5',
    question: 'How do I keep my eggless pineapple cream cake moist without making it soggy?',
    answer:
      'Moisture control comes from applying a measured amount of reserved pineapple syrup with a silicone pastry brush rather than pouring liquid straight onto the cake. Brushing about 3 tbsp (45 ml) of syrup evenly across each 8-inch layer—focusing gently around the outer rim—delivers fresh tropical juiciness while keeping the sponge structure strong enough to support the whipped cream and diced pineapple cleanly.',
  },
  {
    id: 'faq-6',
    question: 'Can I make this eggless pineapple cream cake vegan or dairy-free?',
    answer:
      'While the main recipe is Vegetarian and 100% Egg-Free (containing dairy yogurt, whole milk, and heavy whipping cream), you can easily adapt it into a 100% plant-based vegan cake. Swap plain yogurt for thick unsweetened soy or coconut yogurt, replace whole milk with unsweetened soy or oat milk stirred with 1 tsp apple cider vinegar, and frost with thoroughly chilled plant-based culinary whipping cream (or whipped chilled full-fat coconut cream stabilized with icing sugar).',
  },
  {
    id: 'faq-7',
    question: 'How do I prevent whipped cream from overwhipping and turning grainy?',
    answer:
      'Start mixing cold heavy cream and sifted icing sugar on medium-low for 30 seconds, then beat on medium-high only until the whisk leaves clear trails and glossy medium-stiff peaks stand upright when lifted. Switch down to medium speed near the end and check every 10 seconds—overwhipping pushes cream past stiff peaks into curdled, buttery lumps in moments. If it ever just barely starts looking slightly grainy, gently fold in 1–2 tablespoons of cold liquid heavy cream by hand with a spatula to smooth it back out.',
  },
  {
    id: 'faq-8',
    question: 'Can I make this eggless pineapple cream cake ahead of time for a birthday or party?',
    answer:
      'Yes! In fact, assembling this cake 4 to 12 hours ahead and chilling it covered in the refrigerator actually improves the flavour and slicing neatness, because the pineapple syrup, tender eggless crumb, and chilled whipped cream meld into classic pastry-shop harmony. You can also bake the plain sponge layers 1–2 days early, wrap them tightly once cool, and assemble with freshly whipped cream and drained pineapple the evening before serving. Add fresh mint leaves right before bringing the cake to the table.',
  },
  {
    id: 'faq-9',
    question: 'How should I store leftover eggless pineapple cream cake and how long does it last?',
    answer:
      'Because the cake contains perishable heavy whipping cream and juicy fruit filling, always store it refrigerated at or below 4°C (40°F) inside an airtight cake dome or covered container—never leave it at room temperature for longer than 2 hours. For best bakery-fresh fluffiness and clean flavor, enjoy within 2 to 3 days. Properly covered in the fridge, leftovers remain food-safe up to 3–4 days, though natural pineapple moisture gradually softens the cream edges after day 3.',
  },
  {
    id: 'faq-10',
    question: 'Can I bake this eggless pineapple cake in different pan sizes or as a 3-layer cake?',
    answer:
      'Absolutely. This 12-slice batch fits two 8-inch (20 cm) round cake pans cleanly (25–30 minutes at 175°C / 350°F). For a taller 3-layer presentation like a celebration centerpiece, divide the exact same batter evenly into three lined 6-inch (15 cm) or 7-inch (18 cm) round pans and start testing with a toothpick at 22–26 minutes. You can also scale the batter using our Serving Calculator above—just never fill any cake pan more than two-thirds full, and always rely on a clean toothpick check rather than scaling oven temperature or baking time linearly.',
  },
];

export interface EgglessPineappleRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

// 6 Verified Existing CRAVE & COOK Related Recipes (real routes + real hero images)
export const EGGLESS_PINEAPPLE_CREAM_RELATED: EgglessPineappleRelatedRecipe[] = [
  {
    title: 'Easy Pineapple Upside-Down Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-pineapple-upside-down-cake',
    image: '/src/assets/images/easy_pineapple_upside_down_hero_1798312068252.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '62 mins',
    difficultyLabel: 'Easy',
    summary:
      'Classic single-round buttery pineapple upside-down cake with glossy caramelized brown sugar rings and cherries.',
  },
  {
    title: 'Homemade Egg-Free Raspberry Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/egg-free-raspberry-cake',
    image: '/src/assets/images/egg_free_raspberry_hero_1798316331313.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '59 mins',
    difficultyLabel: 'Medium',
    summary:
      'Two-layer 100% egg-free raspberry cake infused with real reduced berry puree and natural blush-pink buttercream.',
  },
  {
    title: 'Easy Eggless Apple Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake',
    image: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '58 mins',
    difficultyLabel: 'Easy',
    summary:
      'Soft, fluffy homemade eggless apple cake packed with cinnamon-tossed apple chunks and a crisp sugar-dusted top.',
  },
  {
    title: 'Easy Eggless Lemon Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, zesty egg-free lemon sponge glazed with tangy citrus icing for effortless afternoon baking.',
  },
  {
    title: 'Eggless Vanilla Cake Recipe',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe',
    image: '/src/assets/images/eggless-vanilla-cake-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    timeLabel: '45 mins',
    difficultyLabel: 'Easy',
    summary:
      'Tender, crowd-pleasing everyday eggless vanilla cake with soft bakery crumb and silky vanilla frosting.',
  },
  {
    title: 'Fresh Strawberry Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '65 mins',
    difficultyLabel: 'Medium',
    summary:
      'Fragrant two-layer fresh strawberry cake packed with reduced berry puree and naturally tinted strawberry frosting.',
  },
];
