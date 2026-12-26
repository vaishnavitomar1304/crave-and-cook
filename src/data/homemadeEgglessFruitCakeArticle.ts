export const HOMEMADE_EGGLESS_FRUIT_SLUG = 'homemade-eggless-fruit-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const HOMEMADE_EGGLESS_FRUIT_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/homemade-eggless-fruit-cake';

export const HOMEMADE_EGGLESS_FRUIT_IMAGES = {
  // Dedicated separate hero photograph — NEVER reused in ingredients, steps, or finishing
  hero: '/src/assets/images/homemade_eggless_fruit_cake_hero_1798318617459.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/homemade-eggless-fruit-cake-ingredients.webp',
  // Complete 25 unique chronological step photographs (Steps 1–25)
  step01: '/src/assets/images/homemade-eggless-fruit-cake-step-01.webp',
  step02: '/src/assets/images/homemade-eggless-fruit-cake-step-02.webp',
  step03: '/src/assets/images/homemade-eggless-fruit-cake-step-03.webp',
  step04: '/src/assets/images/homemade-eggless-fruit-cake-step-04.webp',
  step05: '/src/assets/images/homemade-eggless-fruit-cake-step-05.webp',
  step06: '/src/assets/images/homemade-eggless-fruit-cake-step-06.webp',
  step07: '/src/assets/images/homemade-eggless-fruit-cake-step-07.webp',
  step08: '/src/assets/images/homemade-eggless-fruit-cake-step-08.webp',
  step09: '/src/assets/images/homemade-eggless-fruit-cake-step-09.webp',
  step10: '/src/assets/images/homemade-eggless-fruit-cake-step-10.webp',
  step11: '/src/assets/images/homemade-eggless-fruit-cake-step-11.webp',
  step12: '/src/assets/images/homemade-eggless-fruit-cake-step-12.webp',
  step13: '/src/assets/images/homemade-eggless-fruit-cake-step-13.webp',
  step14: '/src/assets/images/homemade-eggless-fruit-cake-step-14.webp',
  step15: '/src/assets/images/homemade-eggless-fruit-cake-step-15.webp',
  step16: '/src/assets/images/homemade-eggless-fruit-cake-step-16.webp',
  step17: '/src/assets/images/homemade-eggless-fruit-cake-step-17.webp',
  step18: '/src/assets/images/homemade-eggless-fruit-cake-step-18.webp',
  step19: '/src/assets/images/homemade-eggless-fruit-cake-step-19.webp',
  step20: '/src/assets/images/homemade-eggless-fruit-cake-step-20.webp',
  step21: '/src/assets/images/homemade-eggless-fruit-cake-step-21.webp',
  step22: '/src/assets/images/homemade-eggless-fruit-cake-step-22.webp',
  step23: '/src/assets/images/homemade-eggless-fruit-cake-step-23.webp',
  step24: '/src/assets/images/homemade-eggless-fruit-cake-step-24.webp',
  step25: '/src/assets/images/homemade-eggless-fruit-cake-step-25.webp',
  // 4 Dedicated Part 11 Finishing & Serving Idea photographs (100% separate)
  finishingTea: '/src/assets/images/homemade-eggless-fruit-cake-finishing-tea.webp',
  finishingSugar: '/src/assets/images/homemade-eggless-fruit-cake-finishing-sugar.webp',
  finishingNuts: '/src/assets/images/homemade-eggless-fruit-cake-finishing-nuts.webp',
  finishingCrumb: '/src/assets/images/homemade-eggless-fruit-cake-finishing-crumb.webp',
} as const;

export const HOMEMADE_EGGLESS_FRUIT_META = {
  title: 'Homemade Eggless Fruit Cake Recipe – Rich, Soft & Loaded with Dry Fruits',
  seoTitle:
    'Homemade Eggless Fruit Cake Recipe – Rich, Soft & Loaded with Dry Fruits | CRAVE & COOK',
  metaDescription:
    'Bake a rich, soft Homemade Eggless Fruit Cake from scratch without eggs, rum, or condensed milk. Loaded with orange-juice-soaked raisins, dates, apricots, cranberries, warm spices, and toasted nuts. Includes 25 step photos, soaking guide, calculators, and 15 FAQs.',
  shortSummary:
    'A deeply fragrant, non-alcoholic homemade eggless fruit cake packed evenly from top to bottom with orange-juice-plumped raisins, chopped dates, dried apricots, cranberries, warm cinnamon-nutmeg spice, and crunchy almonds, walnuts, and cashews.',
  primaryKeyword: 'Eggless Fruit Cake',
  secondaryKeywords: [
    'Eggless Fruit Cake Recipe',
    'Homemade Eggless Fruit Cake',
    'Eggless Dry Fruit Cake',
    'Eggless Fruit Cake Without Alcohol',
    'Eggless Fruit Cake Without Eggs',
    'Moist Eggless Fruit Cake',
    'Eggless Christmas Fruit Cake',
    'Dry Fruit Cake Recipe',
    'Fruit Cake Without Rum',
    'Fruit Cake Without Alcohol',
    'Eggless Fruit Cake from Scratch',
    'Eggless Fruit Cake with Whole Wheat Flour',
    'Homemade Dry Fruit Cake',
    'Soft and Moist Fruit Cake',
  ],
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  prepMinutes: 25,
  soakMinutes: 35, // Quick warm orange-juice soak; optional 8–12 hr refrigerated soak noted clearly
  cookMinutes: 55, // 50–58 minutes at 165°C / 325°F
  totalMinutes: 80, // Active prep (25m) + baking (55m); optional soaking (35m quick or 8–12h chilled) & cooling noted transparently
  coolingMinutes: 75, // 15 mins in pan + 60 mins on wire rack
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy' as const,
  cuisine: 'International Bakery',
  dietLabel: 'Vegetarian · 100% Eggless · Alcohol-Free',
  parentCategoryName: 'Cake Recipes',
  parentCategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  ovenTempCelsius: 165,
  ovenTempFanCelsius: 145,
  ovenTempFahrenheit: 325,
  panSize: 'One 8-inch (20 cm) deep round cake pan lined on bottom and sides with baking paper',
  tags: [
    'eggless',
    'fruit cake',
    'dry fruit cake',
    'alcohol-free',
    'christmas cake',
    'vegetarian',
    'no condensed milk',
    'tea time',
  ],
  heroAlt:
    'Freshly baked 8-inch round golden-brown Homemade Eggless Fruit Cake topped with toasted almonds, walnuts, cranberries, and raisins beside a thick cut slice showing moist warm-spiced crumb evenly packed with dried fruits and crunchy nuts',
  ingredientsAlt:
    'Overhead flat-lay of measured eggless fruit cake ingredients on marble: flour, brown sugar, plain yogurt, vegetable oil, milk, orange juice, raisins, dates, dried apricots, cranberries, almonds, walnuts, cashews, cinnamon, nutmeg, baking powder, baking soda, vanilla, and fresh orange with zero eggs',
} as const;

export interface HomemadeEgglessFruitQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 compact Quick Jump options
export const HOMEMADE_EGGLESS_FRUIT_QUICK_JUMP: HomemadeEgglessFruitQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {label: 'Nutrition & Calorie Calculator', href: '#nutrition-calculator', iconKey: 'nutrition'},
];

export type HomemadeEgglessFruitIngredientGroup =
  | 'Cake Batter'
  | 'Mixed Dry Fruits'
  | 'Nuts'
  | 'Fruit-Soaking Liquid';

export interface HomemadeEgglessFruitIngredient {
  id: string;
  group: HomemadeEgglessFruitIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml';
  cupAmount?: number;
  cupUnit?: 'cups' | 'tbsp' | 'tsp';
  note: string;
  optional?: boolean;
  schemaLine: string;
}

// Balanced 100% Eggless & Alcohol-Free Dry Fruit Cake Formula (one deep 8-inch round pan, 12 slices)
export const HOMEMADE_EGGLESS_FRUIT_INGREDIENTS: HomemadeEgglessFruitIngredient[] = [
  // Group 1: Cake Batter
  {
    id: 'all-purpose-flour',
    group: 'Cake Batter',
    name: 'All-purpose flour (reserve 1 tbsp / 8 g to coat fruit & nuts)',
    metricAmount: 250,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Spooned and leveled; reserve 1 tbsp from this measured total to lightly coat the drained fruits and nuts so they stay evenly suspended. (For a whole wheat variation, use 240 g fine whole wheat flour and increase milk by 2 tbsp.)',
    schemaLine: '250 g (2 cups) all-purpose flour (1 tbsp reserved for coating fruit)',
  },
  {
    id: 'light-brown-sugar',
    group: 'Cake Batter',
    name: 'Light brown sugar (packed)',
    metricAmount: 150,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cups',
    note: 'Brings warm molasses-caramel depth, moist crumb, and rich golden-brown exterior without needing burnt sugar syrup.',
    schemaLine: '150 g (3/4 cup packed) light brown sugar',
  },
  {
    id: 'vegetable-oil',
    group: 'Cake Batter',
    name: 'Neutral vegetable or sunflower oil',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Keeps the eggless dry fruit cake plush and soft for days—even when refrigerated—without feeling heavy.',
    schemaLine: '120 ml (1/2 cup) neutral vegetable or sunflower oil',
  },
  {
    id: 'plain-yogurt',
    group: 'Cake Batter',
    name: 'Thick plain full-fat yogurt (room temperature)',
    metricAmount: 180,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cups',
    note: 'Primary eggless binder and tenderizer; activates baking soda for a buoyant, soft crumb without eggs or condensed milk.',
    schemaLine: '180 g (3/4 cup) thick plain full-fat yogurt, room temperature',
  },
  {
    id: 'whole-milk',
    group: 'Cake Batter',
    name: 'Whole milk (room temperature)',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Balances batter hydration so the spiced batter stays thick enough to hold heavy dried fruits evenly.',
    schemaLine: '120 ml (1/2 cup) whole milk, room temperature',
  },
  {
    id: 'baking-powder',
    group: 'Cake Batter',
    name: 'Baking powder (fresh, double-acting)',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Lifts the generous fruit-and-nut-loaded eggless batter cleanly during its slow 165°C bake.',
    schemaLine: '8 g (2 tsp) fresh double-acting baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Cake Batter',
    name: 'Baking soda (bicarbonate of soda)',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Reacts with acidic yogurt and orange juice traces for a light, non-dense crumb.',
    schemaLine: '2.5 g (1/2 tsp) baking soda',
  },
  {
    id: 'fine-salt',
    group: 'Cake Batter',
    name: 'Fine sea salt',
    metricAmount: 2,
    metricUnit: 'g',
    cupAmount: 0.33,
    cupUnit: 'tsp',
    note: 'Sharpens the sweet dried fruit and warm spice notes.',
    schemaLine: '2 g (1/3 tsp) fine sea salt',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake Batter',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Deepens the cozy bakery aroma alongside cinnamon and fresh orange zest.',
    schemaLine: '10 ml (2 tsp) pure vanilla extract',
  },
  {
    id: 'ground-cinnamon',
    group: 'Cake Batter',
    name: 'Ground cinnamon',
    metricAmount: 4,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'tsp',
    note: 'Classic warm festive fruit-cake spice.',
    schemaLine: '4 g (1 1/2 tsp) ground cinnamon',
  },
  {
    id: 'ground-nutmeg',
    group: 'Cake Batter',
    name: 'Freshly grated nutmeg',
    metricAmount: 1,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Adds subtle sweet-woody fragrance that pairs beautifully with raisins and orange.',
    schemaLine: '1 g (1/2 tsp) freshly grated nutmeg',
  },
  {
    id: 'orange-zest',
    group: 'Cake Batter',
    name: 'Finely grated fresh orange zest',
    metricAmount: 6,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'tbsp',
    note: 'Grate only the bright orange outer peel (avoid bitter white pith) for vibrant citrus perfume.',
    schemaLine: '6 g (1 tbsp) finely grated fresh orange zest',
  },

  // Group 2: Mixed Dry Fruits (260 g total)
  {
    id: 'mixed-raisins',
    group: 'Mixed Dry Fruits',
    name: 'Golden and dark raisins',
    metricAmount: 90,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Plump cleanly in orange juice to deliver classic sweet bursts throughout every slice.',
    schemaLine: '90 g (1/2 cup) golden and dark raisins',
  },
  {
    id: 'chopped-dates',
    group: 'Mixed Dry Fruits',
    name: 'Pitted soft dates, finely chopped',
    metricAmount: 70,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Chop into small raisin-sized pieces so they melt softly into the spiced crumb without clumping.',
    schemaLine: '70 g (1/2 cup) pitted soft dates, finely chopped',
  },
  {
    id: 'dried-apricots',
    group: 'Mixed Dry Fruits',
    name: 'Dried apricots, finely chopped',
    metricAmount: 55,
    metricUnit: 'g',
    cupAmount: 0.33,
    cupUnit: 'cups',
    note: 'Adds bright amber colour and gentle sweet-tart balance.',
    schemaLine: '55 g (1/3 cup) dried apricots, finely chopped',
  },
  {
    id: 'dried-cranberries',
    group: 'Mixed Dry Fruits',
    name: 'Dried cranberries (or chopped candied citrus peel / tutti frutti)',
    metricAmount: 45,
    metricUnit: 'g',
    cupAmount: 0.33,
    cupUnit: 'cups',
    note: 'Provides ruby festive colour and a lively tart counterpoint to sweet dates and raisins.',
    schemaLine: '45 g (1/3 cup) dried cranberries (or candied fruit peel)',
  },

  // Group 3: Nuts (75 g total)
  {
    id: 'almonds',
    group: 'Nuts',
    name: 'Almonds, roughly chopped (reserve 6–8 whole for top garnish)',
    metricAmount: 35,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'cups',
    note: 'Delivers crisp nutty crunch inside the crumb and a classic toasted crown on top.',
    schemaLine: '35 g (1/4 cup) almonds, roughly chopped (plus a few whole for top)',
  },
  {
    id: 'walnuts',
    group: 'Nuts',
    name: 'Walnuts, roughly chopped (reserve 4–6 halves for top garnish)',
    metricAmount: 25,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'cups',
    note: 'Earthy walnut richness balances sweet dried fruit beautifully.',
    schemaLine: '25 g (1/4 cup) walnuts, roughly chopped',
  },
  {
    id: 'cashews',
    group: 'Nuts',
    name: 'Cashews, roughly chopped',
    metricAmount: 15,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Adds buttery sweetness and tender crunch in every slice.',
    schemaLine: '15 g (2 tbsp) cashews, roughly chopped',
  },

  // Group 4: Fruit-Soaking Liquid
  {
    id: 'orange-juice',
    group: 'Fruit-Soaking Liquid',
    name: 'Fresh or 100% pure unsweetened orange juice (non-alcoholic)',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cups',
    note: 'Warm slightly for a quick 30–45 minute soak, or cover and refrigerate 8–12 hours for deeper citrus infusion. Drain any unabsorbed drops before folding.',
    schemaLine: '120 ml (1/2 cup) fresh or 100% pure orange juice for non-alcoholic soaking',
  },
];

export interface HomemadeEgglessFruitConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

// 12 Ingredient-Specific Baking Densities covering flour, whole wheat, sugar, brown sugar, butter, oil, honey, milk, yogurt, orange juice, dried fruit, nuts
export const HOMEMADE_EGGLESS_FRUIT_CONVERTER_INGREDIENTS: HomemadeEgglessFruitConverterIngredient[] =
  [
    {
      id: 'all-purpose-flour',
      label: 'All-purpose flour',
      gramsPerCup: 125,
      note: 'Spooned lightly and leveled flat (1 US cup = 125 g).',
    },
    {
      id: 'whole-wheat-flour',
      label: 'Whole wheat flour',
      gramsPerCup: 120,
      note: 'Fine stone-ground or pastry whole wheat flour, spooned & leveled (1 cup = 120 g).',
    },
    {
      id: 'granulated-sugar',
      label: 'Granulated sugar',
      gramsPerCup: 200,
      note: 'Standard white granulated sugar (1 cup = 200 g).',
    },
    {
      id: 'brown-sugar',
      label: 'Brown sugar (packed)',
      gramsPerCup: 213,
      note: 'Firmly packed light or dark brown sugar (1 cup = 213 g).',
    },
    {
      id: 'butter',
      label: 'Butter',
      gramsPerCup: 227,
      note: 'Unsalted baking butter (1 cup = 2 sticks = 227 g).',
    },
    {
      id: 'vegetable-oil',
      label: 'Vegetable oil',
      gramsPerCup: 218,
      note: 'Neutral sunflower, canola, or vegetable oil (1 cup = 240 ml ≈ 218 g).',
    },
    {
      id: 'honey',
      label: 'Honey',
      gramsPerCup: 340,
      note: 'Liquid honey is much denser than water (1 cup = 340 g; 1 tbsp ≈ 21 g).',
    },
    {
      id: 'milk',
      label: 'Milk',
      gramsPerCup: 245,
      note: 'Whole or 2% dairy milk (1 US cup = 240 ml ≈ 245 g).',
    },
    {
      id: 'yogurt',
      label: 'Yogurt',
      gramsPerCup: 245,
      note: 'Thick plain full-fat yogurt or curd (1 cup = 245 g).',
    },
    {
      id: 'orange-juice',
      label: 'Orange juice',
      gramsPerCup: 248,
      note: 'Freshly squeezed or 100% pure orange juice (1 cup = 240 ml ≈ 248 g).',
    },
    {
      id: 'mixed-dried-fruit',
      label: 'Mixed dried fruits (chopped)',
      gramsPerCup: 155,
      note: 'Raisins, chopped dates, dried apricots, and cranberries loosely packed (1 cup = 155 g).',
    },
    {
      id: 'chopped-nuts',
      label: 'Chopped nuts (almonds / walnuts / cashews)',
      gramsPerCup: 120,
      note: 'Roughly chopped mixed tree nuts (1 cup = 120 g).',
    },
  ];

export interface HomemadeEgglessFruitEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
  iconKey:
    | 'bowls'
    | 'scale'
    | 'spoons'
    | 'sieve'
    | 'whisk'
    | 'spatula'
    | 'pan'
    | 'paper'
    | 'rack'
    | 'knife'
    | 'oven';
}

export const HOMEMADE_EGGLESS_FRUIT_EQUIPMENT: HomemadeEgglessFruitEquipmentItem[] = [
  {
    name: 'Mixing Bowls (1 Large + 2 Medium)',
    purpose: 'One for soaking dried fruits in orange juice, one for sifted spiced flour, and one large bowl for combining the batter.',
    alternative: 'Any heat-safe glass, stainless steel, or ceramic bowls.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Ensures accurate flour, brown sugar, yogurt, and dried-fruit weights so the crumb stays soft rather than dense.',
    alternative: 'Standard US dry measuring cups (spoon and level flour) plus liquid measuring cup.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Measures baking powder, baking soda, salt, cinnamon, nutmeg, and vanilla precisely.',
    alternative: 'Standard metric baking spoons (5 ml tsp / 15 ml tbsp).',
    iconKey: 'spoons',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Drains excess orange juice from soaked dried fruits and sifts flour, leaveners, and warm spices lump-free.',
    alternative: 'Colander for draining fruit; whisk dry ingredients thoroughly in a bowl.',
    iconKey: 'sieve',
  },
  {
    name: 'Balloon Whisk (or Electric Mixer)',
    purpose: 'Emulsifies yogurt, brown sugar, neutral oil, milk, and vanilla quickly into a silky wet base.',
    alternative: 'Hand whisk alone works cleanly for the entire recipe—no electric mixer required.',
    iconKey: 'whisk',
  },
  {
    name: 'Silicone Spatula',
    purpose: 'Gently folds dry flour, plumped fruits, and chopped nuts into the batter without overworking gluten.',
    alternative: 'Sturdy wooden baking spoon.',
    iconKey: 'spatula',
  },
  {
    name: 'One 8-Inch (20 cm) Deep Round Cake Pan',
    purpose: 'Holds the rich fruit-loaded eggless batter cleanly so it rises tall and bakes evenly through the center.',
    alternative: 'One 9×5-inch (23×13 cm) lined loaf pan (start checking with a toothpick around 52–60 minutes).',
    iconKey: 'pan',
  },
  {
    name: 'Baking Paper (Parchment Paper)',
    purpose: 'Lines the base and inner wall of the pan so sugary dried fruits never stick or scorch along the rim.',
    alternative: 'Double-layer greased parchment collar around the sides for extra crust protection.',
    iconKey: 'paper',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Lets air circulate beneath the hot baked cake so the bottom crust stays crisp rather than steaming.',
    alternative: 'Clean oven rack rested slightly above the counter on heatproof trivets.',
    iconKey: 'rack',
  },
  {
    name: 'Sharp Chef’s Knife & Chopping Board',
    purpose: 'Chops dates, dried apricots, and nuts into uniform pieces and slices the fully cooled fruit cake cleanly.',
    alternative: 'Long serrated bread knife is especially clean for slicing the cooled nut-studded cake.',
    iconKey: 'knife',
  },
  {
    name: 'Preheated Oven (165°C / 325°F)',
    purpose: 'Steady moderate heat cooks the deep fruit-studded center completely without darkening the crust prematurely.',
    alternative: 'Covered heavy-bottomed stovetop pot/pressure cooker with wire stand (without whistle—see FAQ 9).',
    iconKey: 'oven',
  },
];

// Dedicated Part 4 — Dry Fruit Soaking Guide Data
export const HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE = {
  bestFruits:
    'Combine sweet and gently tart dried fruits for depth: golden & dark raisins (90 g), pitted soft dates (70 g), dried apricots (55 g), and dried cranberries or candied citrus peel (45 g).',
  choppingRule:
    'Slice larger dates, apricots, and figs down to raisin-sized 6–8 mm pieces. Uniform small pieces distribute evenly throughout the eggless batter instead of clumping or dragging straight to the bottom of the pan.',
  liquidRatio:
    'Use 120 ml (½ cup) of fresh or 100% pure unsweetened orange juice (or 100% apple juice) for 260 g of mixed dried fruits—just enough to bathe and plump the fruit without turning the bowl into soup.',
  quickSoakMethod:
    'Quick Warm Soak (30–45 minutes): Warm the measured 120 ml orange juice slightly until steaming-warm (not boiling), pour it over the chopped mixed fruits in a heat-safe bowl, stir, cover tightly with a plate, and let stand 30–45 minutes until plump and cooled to room temperature.',
  longSoakMethod:
    'Optional Longer Soak (8–12 hours, Refrigerated Only): Stir room-temperature orange juice into the chopped dried fruits, cover tightly in a clean airtight container, and refrigerate at ≤ 4°C (40°F) for 8–12 hours (or up to 24 hours). Never leave non-alcoholic juice-soaked fruit sitting at room temperature for extended periods—unlike rum, fruit juice does not preserve fruit against fermentation or bacterial growth.',
  drainingRule:
    'Before folding into the batter, tip the soaked fruit into a fine-mesh sieve for 2–3 minutes so any unabsorbed excess drops drain away. Plump, glistening fruit is ideal; dripping wet fruit thins the batter and causes sinking or soggy streaks.',
  optionalNote:
    'Note: While soaking makes dry or firm raisins and apricots noticeably juicier and softer inside the finished cake, soaking is helpful rather than strictly compulsory for every formula—soft, fresh-packed dried fruits can be chopped finely and used unsoaked if the batter’s liquid is adjusted accordingly.',
};

export interface HomemadeEgglessFruitStep {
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

// Complete 25-step chronological visual guide matching Part 9
export const HOMEMADE_EGGLESS_FRUIT_STEPS: HomemadeEgglessFruitStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Gather & Measure All Ingredients Accurately',
    durationHint: '5 mins',
    instruction:
      'Set out all cake batter, dried fruit, nut, and soaking ingredients on your work surface and weigh them carefully on a digital kitchen scale. Bring the thick plain yogurt and whole milk to room temperature so they blend smoothly into the oil without curdling. Remember to reserve 1 tbsp (8 g) from your measured 250 g flour for dusting the drained fruits later.',
    tip: 'Weighing flour accurately prevents the #1 cause of dense eggless fruit cakes: accidentally scooping extra packed flour.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step01,
    imageAlt:
      'Weighing all-purpose flour on a digital kitchen scale beside glass bowls of mixed dried fruits, chopped nuts, and orange juice on marble',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Grease & Line the 8-Inch Deep Round Cake Pan',
    durationHint: '3 mins',
    instruction:
      'Preheat your oven to 165°C (145°C fan / 325°F) and place a rack in the lower-middle position. Lightly grease the bottom and inner sides of an 8-inch (20 cm) deep round cake pan with neutral oil, then line both the bottom circle and the inner wall with baking parchment extending slightly above the rim to protect the sugary fruit edges during baking.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step02,
    imageAlt:
      'Deep 8-inch round metal cake pan lightly greased and neatly lined on the bottom and inner sides with baking parchment paper',
  },
  {
    stepNumber: 3,
    stageLabel: 'Dry Fruit Prep',
    title: 'Chop Larger Dried Fruits into Even Raisin-Sized Pieces',
    durationHint: '4 mins',
    instruction:
      'On a clean wooden cutting board, chop the pitted soft dates (70 g) and dried apricots (55 g) into uniform 6–8 mm pieces matching the size of your raisins and dried cranberries. Separate any sticky date pieces with your fingertips so they hydrate and disperse cleanly throughout the batter.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step03,
    imageAlt:
      'Chef knife chopping soft dates and golden dried apricots into small uniform bite-sized pieces on a wooden cutting board next to raisins and cranberries',
  },
  {
    stepNumber: 4,
    stageLabel: 'Dry Fruit Prep',
    title: 'Measure the Non-Alcoholic Orange Juice Soaking Liquid',
    durationHint: '2 mins',
    instruction:
      'Finely grate 1 tbsp (6 g) bright orange zest from a fresh orange first and set it aside for the batter, then measure 120 ml (½ cup) of fresh or 100% pure unsweetened orange juice into a glass measuring cup. For the quick-soak method, warm the orange juice gently for 20–30 seconds until steaming-warm (not boiling).',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step04,
    imageAlt:
      'Fresh golden orange juice measured into a clear glass measuring cup beside a halved fresh orange on white marble',
  },
  {
    stepNumber: 5,
    stageLabel: 'Dry Fruit Soak',
    title: 'Combine the Mixed Dry Fruits with Orange Juice',
    durationHint: '2 mins',
    instruction:
      'Place the golden and dark raisins (90 g), chopped dates (70 g), chopped dried apricots (55 g), and dried cranberries (45 g) into a clean glass bowl. Pour the measured 120 ml (½ cup) orange juice evenly over the fruit and stir well so every single piece is coated and moistened.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step05,
    imageAlt:
      'Pouring golden orange juice over colourful mixed dried fruits (raisins, chopped dates, apricots, and cranberries) inside a clear glass bowl',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Fruit Soak',
    title: 'Rest the Soaked Fruits Until Plump & Tender',
    durationHint: '30–45 mins quick (or 8–12 hrs chilled)',
    instruction:
      'Cover the bowl tightly and let the dried fruits rest for 30–45 minutes using the quick warm-juice method until plump, glossy, and cooled to room temperature. If you prefer a deeper citrus infusion overnight (8–12 hours), always store the covered bowl in the refrigerator at ≤ 4°C (40°F)—never leave juice-soaked fruit unrefrigerated for long periods.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step06,
    imageAlt:
      'Glass bowl of soaked mixed dried fruits resting plump, glossy, and tender after absorbing golden orange juice with cover lifted aside',
  },
  {
    stepNumber: 7,
    stageLabel: 'Nut Prep',
    title: 'Roughly Chop Almonds, Walnuts & Cashews',
    durationHint: '3 mins',
    instruction:
      'Set aside 6–8 whole almonds and 4–6 walnut halves for decorating the top of the cake before baking. Roughly chop the remaining almonds (35 g), walnuts (25 g), and cashews (15 g) into medium crunchy pieces—not fine powder—so each slice delivers lively toasted crunch alongside the soft fruit.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step07,
    imageAlt:
      'Chef knife roughly chopping almonds, walnuts, and cashews into medium crunchy pieces on a wooden cutting board',
  },
  {
    stepNumber: 8,
    stageLabel: 'Dry Fruit Prep',
    title: 'Drain Any Unabsorbed Excess Soaking Liquid',
    durationHint: '2 mins',
    instruction:
      'Tip the rested soaked fruits into a fine-mesh strainer set over a small bowl for 2 minutes so any unabsorbed drops of orange juice drain away cleanly. The dried fruits should feel plump, juicy, and glossy—not dripping wet—so they never dilute the cake batter or cause wet streaks.',
    tip: 'If you have 1–2 teaspoons of fragrant orange juice left in the bowl underneath, enjoy it separately or brush just a whisper over a warm slice—do not dump extra runny liquid into the measured batter.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step08,
    imageAlt:
      'Plump soaked mixed dried fruits draining cleanly inside a fine-mesh stainless steel strainer set over a small glass bowl',
  },
  {
    stepNumber: 9,
    stageLabel: 'Eggless Batter',
    title: 'Sift Flour, Leaveners, Salt & Warm Spices Together',
    durationHint: '2 mins',
    instruction:
      'Set aside 1 tbsp (8 g) of your measured flour for Step 14, then sift the remaining all-purpose flour together with 8 g (2 tsp) fresh baking powder, 2.5 g (½ tsp) baking soda, 2 g (⅓ tsp) fine salt, 4 g (1½ tsp) ground cinnamon, and 1 g (½ tsp) freshly grated nutmeg into a clean mixing bowl. Sifting breaks up spice clumps and aerates the dry base.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step09,
    imageAlt:
      'Fine-mesh stainless steel sieve sifting white all-purpose flour, baking powder, baking soda, salt, cinnamon, and nutmeg into a white ceramic bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'Eggless Batter',
    title: 'Combine the Egg-Free Wet Ingredients & Orange Zest',
    durationHint: '2 mins',
    instruction:
      'In a large glass mixing bowl, add 180 g (¾ cup) room-temperature thick plain yogurt, 120 ml (½ cup) neutral vegetable oil, 120 ml (½ cup) room-temperature whole milk, and 6 g (1 tbsp) finely grated fresh orange zest. Zero eggs, zero alcohol, and zero condensed milk are needed.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step10,
    imageAlt:
      'Large clear glass mixing bowl holding thick plain white yogurt, pale neutral vegetable oil, whole milk, and bright grated orange zest with zero eggs',
  },
  {
    stepNumber: 11,
    stageLabel: 'Eggless Batter',
    title: 'Add Packed Light Brown Sugar & Pure Vanilla Extract',
    durationHint: '1 min',
    instruction:
      'Pour 150 g (¾ cup packed) light brown sugar and 10 ml (2 tsp) pure vanilla extract directly into the yogurt-oil-milk bowl. Light brown sugar melts effortlessly into the creamy egg-free base and gives the baked crumb its signature warm caramel-amber colour.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step11,
    imageAlt:
      'Adding packed light brown sugar and dark pure vanilla extract into the creamy yogurt, oil, and milk wet mixture inside a glass bowl',
  },
  {
    stepNumber: 12,
    stageLabel: 'Eggless Batter',
    title: 'Whisk the Wet Batter Base Until Glossy & Smooth',
    durationHint: '2 mins',
    instruction:
      'Whisk briskly by hand with a stainless balloon whisk for 60–90 seconds until all brown sugar granules dissolve and the emulsion turns completely smooth, velvety, and glossy caramel-beige with zero streaks of unblended oil.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step12,
    imageAlt:
      'Hand whisking the warm caramel-beige eggless wet mixture with a stainless balloon whisk until completely glossy, smooth, and emulsified',
  },
  {
    stepNumber: 13,
    stageLabel: 'Eggless Batter',
    title: 'Fold Sifted Spiced Dry Ingredients into the Wet Base',
    durationHint: '2 mins',
    instruction:
      'Add the sifted spiced flour blend into the creamy wet base in two additions. Using a wide silicone spatula, fold gently from the bottom up and around the bowl only until the dry white streaks almost disappear—stop just before fully smooth since you will give a few gentle folds when adding the fruits and nuts next.',
    tip: 'Never beat the batter vigorously after adding flour; overmixing toughens gluten and makes eggless fruit cake heavy or rubbery.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step13,
    imageAlt:
      'Wide silicone spatula gently folding sifted spiced flour mixture into the glossy brown-sugar wet batter inside a large glass mixing bowl',
  },
  {
    stepNumber: 14,
    stageLabel: 'Fruit Suspension',
    title: 'Lightly Coat Drained Fruits & Nuts with Reserved Flour',
    durationHint: '1 min',
    instruction:
      'Place the well-drained plump dried fruits and chopped nuts in a bowl and toss gently with the reserved 1 tbsp (8 g) of measured all-purpose flour until every piece carries a whisper-thin matte dry coating. This gentle coating absorbs lingering surface moisture and helps grip the thick batter during baking.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step14,
    imageAlt:
      'Bowl of drained plump mixed dried fruits and chopped nuts lightly tossed with a spoonful of white all-purpose flour for even suspension',
  },
  {
    stepNumber: 15,
    stageLabel: 'Folding',
    title: 'Fold in the Prepared Soaked Dry Fruits Evenly',
    durationHint: '1 min',
    instruction:
      'Tip the flour-coated soaked mixed dried fruits into the thick spiced batter and fold slowly with your silicone spatula using wide scooping motions from the bottom of the bowl so juicy raisins, dates, apricots, and cranberries scatter evenly without knocking out the leavening bubbles.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step15,
    imageAlt:
      'Silicone spatula gently folding plump flour-dusted mixed dried fruits into thick warm-spiced amber eggless cake batter',
  },
  {
    stepNumber: 16,
    stageLabel: 'Folding',
    title: 'Fold in the Chopped Almonds, Walnuts & Cashews',
    durationHint: '1 min',
    instruction:
      'Add the chopped almonds, walnuts, and cashews (keeping your reserved whole almonds and walnut halves for the crown) and fold gently 4–6 times until evenly distributed across the bowl.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step16,
    imageAlt:
      'Chopped almonds, walnuts, and cashews being folded gently into the fruit-studded eggless cake batter with a silicone spatula',
  },
  {
    stepNumber: 17,
    stageLabel: 'Batter Check',
    title: 'Check Final Rich, Thick Batter Consistency',
    durationHint: '1 min',
    instruction:
      'Inspect the finished batter before panning: it should look rich, thick, glossy warm amber, and spoonable—holding the dried fruits and nuts cleanly in suspension rather than pouring like thin pancake batter. If the batter ever feels excessively dry and crumbly (for example with whole wheat flour), fold in 1–2 tbsp extra milk.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step17,
    imageAlt:
      'Close-up of completed thick glossy spiced eggless fruit cake batter inside the glass bowl with dried fruits and chopped nuts suspended evenly',
  },
  {
    stepNumber: 18,
    stageLabel: 'Panning',
    title: 'Transfer the Fruit Cake Batter into the Lined Pan',
    durationHint: '2 mins',
    instruction:
      'Scoop and scrape all of the fruit-and-nut-loaded batter cleanly into your prepared parchment-lined 8-inch deep round cake pan using the silicone spatula. Distribute it cleanly into the edges so no air gaps stay trapped along the rim.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step18,
    imageAlt:
      'Silicone spatula transferring thick fruit-and-nut-studded spiced eggless cake batter into a parchment-lined 8-inch deep round cake pan',
  },
  {
    stepNumber: 19,
    stageLabel: 'Panning',
    title: 'Level the Surface & Arrange Decorative Top Nuts',
    durationHint: '2 mins',
    instruction:
      'Smooth the batter surface evenly with an offset spatula and tap the pan gently twice on the countertop to settle the batter. Press your reserved whole almonds, walnut halves, and a few plump cranberries lightly into the surface so the cake bakes up with a classic festive bakery crown.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step19,
    imageAlt:
      'Offset spatula leveling the top of the fruit cake batter inside the lined 8-inch pan neatly decorated with whole almonds and walnut halves',
  },
  {
    stepNumber: 20,
    stageLabel: 'Baking',
    title: 'Bake Slowly at 165°C (325°F) Until Deeply Golden',
    durationHint: '50–58 mins',
    instruction:
      'Place the pan onto the lower-middle rack of the preheated 165°C (145°C fan / 325°F) oven and bake for 50–58 minutes. Keep the oven door shut for the first 35 minutes so the eggless rise never collapses. If the nut-studded top reaches a rich mahogany brown around 38–40 minutes, tent loosely with a sheet of foil for the remaining baking time.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step20,
    imageAlt:
      'Parchment-lined 8-inch round eggless fruit cake pan baking on the center rack inside a warmly lit oven with a risen golden-brown nut-studded crust',
  },
  {
    stepNumber: 21,
    stageLabel: 'Baking',
    title: 'Check Cake Doneness with a Clean Toothpick Test',
    durationHint: '1 min',
    instruction:
      'Test the cake at 50 minutes by inserting a long wooden toothpick or skewer straight into the deepest center (avoiding hitting a soft date if possible—test two spots if unsure). When the toothpick emerges clean or with just one or two dry crumbs and zero wet batter, remove the pan from the oven. Bake 4–6 minutes longer if any wet batter clings.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step21,
    imageAlt:
      'Freshly baked deeply golden-brown 8-inch round fruit cake in its lined pan with a hand inserting a clean wooden toothpick into the center',
  },
  {
    stepNumber: 22,
    stageLabel: 'Cooling',
    title: 'Cool 15 Minutes in the Pan on a Wire Rack',
    durationHint: '15 mins',
    instruction:
      'Set the hot cake pan onto a metal wire cooling rack for 15 full minutes. Because eggless fruit cake is loaded with warm fruit and sugar, resting in the pan allows the tender crumb structure to firm up cleanly so it lifts out intact without cracking.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step22,
    imageAlt:
      'Freshly baked golden-brown 8-inch round Homemade Eggless Fruit Cake resting inside its parchment-lined pan on top of a black wire cooling rack',
  },
  {
    stepNumber: 23,
    stageLabel: 'Cooling',
    title: 'Lift Out, Peel Parchment & Cool Completely on Wire Rack',
    durationHint: '60 mins',
    instruction:
      'Use the overhanging parchment paper edges to lift the warm fruit cake gently out of the pan, peel away the side and bottom parchment strips cleanly, and rest the cake directly on the wire cooling rack for at least 60 minutes until completely cool all the way to the core.',
    tip: 'Slicing a fruit cake while warm compresses the moist eggless crumb and drags dried fruits across the blade—patience gives bakery-clean slices.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step23,
    imageAlt:
      'Unmolded golden-brown 8-inch round Homemade Eggless Fruit Cake cooling completely on a black wire rack with parchment removed cleanly',
  },
  {
    stepNumber: 24,
    stageLabel: 'Slicing',
    title: 'Slice Cleanly with a Serrated Bread Knife',
    durationHint: '2 mins',
    instruction:
      'Transfer the completely cooled cake onto a clean wooden board and use a long sharp serrated bread knife with gentle sawing strokes to slice cleanly through the toasted nuts and plump dried fruits without crushing the tender spiced crumb.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step24,
    imageAlt:
      'Long serrated bread knife slicing cleanly through the completely cooled golden-brown 8-inch round Homemade Eggless Fruit Cake on a wooden board',
  },
  {
    stepNumber: 25,
    stageLabel: 'Serving',
    title: 'Plate & Serve Your Homemade Eggless Fruit Cake',
    durationHint: '2 mins',
    instruction:
      'Arrange thick slices on warm ceramic dessert plates and enjoy plain alongside hot tea, masala chai, or freshly brewed coffee—or finish with a delicate snowfall of sifted icing sugar right before serving. Notice how the spiced aroma deepens even further the next day!',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.step25,
    imageAlt:
      'Thick slice of Homemade Eggless Fruit Cake attractively plated on a cream ceramic plate beside the whole sliced round cake and a silver fork',
  },
];

// Dedicated Part 11 — Fruit Cake Finishing & Serving Ideas (NO frosting or buttercream!)
export interface HomemadeEgglessFruitFinishingIdea {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const HOMEMADE_EGGLESS_FRUIT_FINISHING_IDEAS: HomemadeEgglessFruitFinishingIdea[] = [
  {
    id: 'plain-tea-coffee',
    title: '1. Serve Plain with Hot Tea, Masala Chai or Coffee',
    description:
      'A classic rich fruit cake needs zero heavy frosting—its deeply spiced brown-sugar crust, citrus-plumped dried fruits, and toasted nuts shine brightest served plain in generous slices beside a steaming cup of black tea, spiced chai, or dark-roast coffee.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.finishingTea,
    alt: 'Neat plain slice of golden spiced Homemade Eggless Fruit Cake plated beside a warm steaming ceramic cup of black tea on linen',
  },
  {
    id: 'icing-sugar-dust',
    title: '2. Delicate Snowfall of Sifted Icing Sugar (Optional)',
    description:
      'For winter holidays or festive gift tables, hold a small fine-mesh sieve above the completely cooled cake and tap lightly to dust a whisper-thin veil of snowy icing sugar across the golden top right before serving.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.finishingSugar,
    alt: 'Fine-mesh stainless steel sieve gently dusting a light delicate veil of snowy icing sugar over the cooled golden-brown round fruit cake',
  },
  {
    id: 'toasted-nut-crown',
    title: '3. Toasted Nut & Jewel-Fruit Bakery Crown',
    description:
      'Pressing reserved whole almonds, walnut halves, amber dried apricots, and ruby cranberries onto the surface before baking—or brushing the warm crown lightly with 1 tsp warmed apricot jam—creates a glossy patisserie finish without any buttercream.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.finishingNuts,
    alt: 'Close-up of the baked golden crust finished with toasted almond halves, walnut pieces, dried apricots, and ruby cranberries along the crown',
  },
  {
    id: 'warm-accompaniment',
    title: '4. Slice Close-Up & Warm Dessert Accompaniments',
    description:
      'Each cleanly cut slice reveals a moist, tender crumb suspended evenly from top to bottom with plump fruit and crunchy nuts. For a cozy after-dinner dessert, warm a slice gently for 10 seconds and serve with warm vanilla custard or a spoonful of lightly sweetened Greek yogurt.',
    image: HOMEMADE_EGGLESS_FRUIT_IMAGES.finishingCrumb,
    alt: 'Macro close-up of a thick plated slice of Homemade Eggless Fruit Cake showcasing tender moist spiced crumb packed evenly with raisins, dates, apricots, cranberries, and nuts',
  },
];

export interface HomemadeEgglessFruitTip {
  title: string;
  detail: string;
}

export const HOMEMADE_EGGLESS_FRUIT_TIPS: HomemadeEgglessFruitTip[] = [
  {
    title: 'Chop Dried Fruits into Similar Small Sizes',
    detail:
      'Cut larger dates and dried apricots down to raisin-sized 6–8 mm bits so every slice cuts neatly and heavier pieces do not drag down to the base.',
  },
  {
    title: 'Avoid Excessively Wet Soaked Fruit',
    detail:
      'Always drain the orange-juice-soaked fruit in a fine-mesh strainer for 2 minutes before folding. Excess pooling juice thins the batter and creates soggy streaks.',
  },
  {
    title: 'Weigh Flour Accurately on a Scale',
    detail:
      '250 g (2 cups spooned & leveled) is the sweet spot—packing flour straight from the bag adds 30–50 g extra and makes eggless fruit cake dry and heavy.',
  },
  {
    title: 'Do Not Add Extra Unmeasured Soaking Liquid',
    detail:
      'Stick closely to the measured 120 ml orange juice for soaking and 120 ml milk in the batter so the batter stays thick enough to hold fruit suspended.',
  },
  {
    title: 'Coat Drained Fruit Lightly with Measured Flour',
    detail:
      'Toss the drained fruit and nuts in 1 tbsp flour reserved from your measured 250 g total—never add extra unmeasured flour on top.',
  },
  {
    title: 'Avoid Overmixing After Adding Flour',
    detail:
      'Fold dry ingredients, fruits, and nuts slowly with a silicone spatula only until combined so the yogurt-baking-soda lift stays airy and tender.',
  },
  {
    title: 'Use Fresh Baking Powder & Baking Soda',
    detail:
      'Without eggs, fresh leaveners provide all the lift for a fruit-packed batter. Replace open tins older than 6 months for reliable rise.',
  },
  {
    title: 'Do Not Overbake—Tent with Foil If Needed',
    detail:
      'Start toothpick checks at 50 minutes at 165°C (325°F). Tent loosely with foil after 38–40 minutes if the crust browns early, and pull the cake as soon as the center skewer comes out clean.',
  },
  {
    title: 'Cool Completely Before Slicing',
    detail:
      'Rest 15 minutes in the pan and at least 60 minutes on a wire rack so the warm fruit-and-sugar crumb sets cleanly before slicing with a serrated knife.',
  },
  {
    title: 'Distribute Fruit Evenly Throughout the Batter',
    detail:
      'Separate sticky chopped dates with your fingers and fold slowly from the bottom of the bowl so fruit and nuts suspend evenly from crust to base.',
  },
];

export const HOMEMADE_EGGLESS_FRUIT_STORAGE = {
  plainRoomTemp:
    'Plain Unfrosted Cake (Room Temperature): Once completely cooled, wrap this plain eggless fruit cake cleanly in baking parchment or place inside an airtight container at cool, dry room temperature (18°C–22°C / 64°F–72°F) for best-quality softness for 2 to 3 days. In hot or humid kitchens above 25°C (77°F), move directly to the refrigerator after day 1.',
  refrigeratorStorage:
    'Refrigerator Storage (Best Freshness Up to 5–7 Days): Because this recipe is alcohol-free and made with yogurt, milk, and orange-juice-soaked fruit, storing it tightly wrapped inside an airtight container in the refrigerator (≤ 4°C / 40°F) keeps it fresh and safe for 5 to 7 days. Let chilled slices sit 15–20 minutes at room temperature before serving so the warm spices and oil-softened crumb bloom.',
  perishableToppingDistinction:
    'Plain Fruit Cake vs. Perishable Toppings: While the plain fruit cake itself holds cleanly in a cool airtight container for 2–3 days, if you ever serve or top slices with perishable dairy accompaniments (such as whipped cream, cream cheese glaze, mascarpone, or vanilla custard), refrigerate immediately at ≤ 4°C (40°F) and never leave dairy toppings unrefrigerated for more than 2 hours.',
  freezerAndWrapping:
    'Freezer Storage (Up to 2–3 Months): Cool the cake completely first. Wrap the whole cake—or individual pre-cut slices separated by parchment—tightly in food-safe cling film, then add a second layer of heavy-duty foil or seal inside a dated freezer-safe airtight bag/container.',
  safeThawing:
    'Safe Thawing: Thaw wrapped slices or the whole wrapped cake overnight in the refrigerator (or 1–2 hours at cool room temperature while still wrapped so condensation forms outside the wrap rather than dampening the crust). Texture may soften slightly after freezing due to the high-moisture dried fruit.',
  spoilageSigns:
    'Soaked Fruit & Spoilage Safety: Never leave non-alcoholic juice-soaked dried fruit unrefrigerated for extended periods before baking. Discard any stored fruit cake immediately if you notice visible mould spots, a sharp fermented/sour odour, slimy patches, or off flavour.',
};

export interface HomemadeEgglessFruitNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// Honest whole-cake totals for 12 slices computed from exact batter, soaked dry fruits & nuts quantities
const WHOLE_CAKE_NUTRITION_12_SLICES: HomemadeEgglessFruitNutrition = {
  calories: 3909,
  proteinG: 57.2,
  carbsG: 582.7,
  fatG: 163.6,
  saturatedFatG: 25.1,
  fibreG: 30.9,
  sugarG: 335.8,
  sodiumMg: 2512,
};

export function calculateHomemadeEgglessFruitNutrition(servings: number): {
  perServing: HomemadeEgglessFruitNutrition;
  selectedTotal: HomemadeEgglessFruitNutrition;
} {
  const clamped = Math.max(1, Math.min(20, Math.round(servings)));
  const base = HOMEMADE_EGGLESS_FRUIT_META.baseServings; // 12
  const round1 = (val: number) => Math.round(val * 10) / 10;

  const perServing: HomemadeEgglessFruitNutrition = {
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
  const selectedTotal: HomemadeEgglessFruitNutrition = {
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

export function formatScaledHomemadeEgglessFruitQuantity(
  ingredient: HomemadeEgglessFruitIngredient,
  servings: number,
): string {
  const clamped = Math.max(
    HOMEMADE_EGGLESS_FRUIT_META.minServings,
    Math.min(HOMEMADE_EGGLESS_FRUIT_META.maxServings, servings),
  );
  const scale = clamped / HOMEMADE_EGGLESS_FRUIT_META.baseServings;

  const scaledMetric = ingredient.metricAmount * scale;
  const metricFormatted =
    scaledMetric >= 10
      ? `${Math.round(scaledMetric)} ${ingredient.metricUnit}`
      : `${Number(scaledMetric.toFixed(1))} ${ingredient.metricUnit}`;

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

export interface HomemadeEgglessFruitFaqItem {
  id: string;
  question: string;
  answer: string;
}

// PART 15 — EXACTLY 15 PRACTICAL SEO FAQs WITH COMPLETE SUPPLIED ANSWERS (EXACT ORDER, UNMODIFIED, EDITABLE)
export const HOMEMADE_EGGLESS_FRUIT_FAQS: HomemadeEgglessFruitFaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do you make eggless fruit cake from scratch?',
    answer:
      'To make eggless fruit cake from scratch, first prepare and measure the dried fruits, nuts and other ingredients. Soak the dried fruits in orange juice or another suitable non-alcoholic liquid if the recipe requires it. Prepare a balanced egg-free batter using flour, sugar, yogurt or another suitable egg substitute, oil or butter, milk and leavening agents. Fold in the prepared fruits and nuts, transfer the batter to a lined cake pan and bake until a toothpick inserted into the centre comes out clean. Let the cake cool completely before slicing.',
  },
  {
    id: 'faq-2',
    question: 'How do you make fruit cake without eggs and alcohol?',
    answer:
      'You can make fruit cake without eggs and alcohol by using a suitable eggless cake batter and soaking the dried fruits in orange juice, apple juice or another appropriate non-alcoholic liquid. Yogurt or another suitable egg substitute helps provide moisture and structure, while the correct balance of flour and leavening agents helps the cake rise. Follow a formula specifically developed for an eggless, alcohol-free fruit cake rather than making direct ingredient substitutions without adjustment.',
  },
  {
    id: 'faq-3',
    question: 'What fruits are best for homemade fruit cake?',
    answer:
      'Raisins, dates, dried apricots, dried cranberries, chopped figs, candied citrus peel and other dried fruits can work well in homemade fruit cake. Choose fruits with a pleasant flavour and chop larger pieces into smaller, evenly sized portions. A balanced mixture gives the cake a variety of textures and flavours. Avoid adding too many large or excessively sticky pieces because they can affect how evenly the fruit is distributed.',
  },
  {
    id: 'faq-4',
    question: 'How do you soak dry fruits for eggless fruit cake?',
    answer:
      'Chop large dried fruits and place them in a clean bowl. Add enough orange juice or another suitable non-alcoholic liquid to moisten the fruit mixture. Cover the bowl and allow the fruits to rest for the time specified by the recipe. For longer soaking, refrigerate the mixture. Before adding it to the batter, check for excess liquid and drain if the formula requires it. The fruits should be plump and moist, not swimming in liquid.',
  },
  {
    id: 'faq-5',
    question: 'Can you make eggless fruit cake without soaking the dry fruits?',
    answer:
      'Yes, you can make eggless fruit cake without soaking the dried fruits if the recipe is designed for unsoaked fruit. Chop the fruit into small pieces and make sure the batter has enough moisture to accommodate it. Some dried fruits may absorb moisture from the batter, so the liquid balance matters. If the fruit is particularly dry or hard, soaking can improve its texture, but it is not compulsory for every formula.',
  },
  {
    id: 'faq-6',
    question: 'How do you make a moist eggless dry fruit cake?',
    answer:
      'To make a moist eggless dry fruit cake, use a properly balanced egg-free batter with accurately measured flour, suitable fat and enough liquid. Yogurt or another appropriate egg substitute can contribute moisture and tenderness. Prepare the dried fruits correctly, avoid adding excess soaking liquid and do not overmix the batter. Bake at the recommended temperature and remove the cake when it is properly cooked rather than leaving it in the oven too long.',
  },
  {
    id: 'faq-7',
    question: 'Why do dry fruits sink to the bottom of fruit cake?',
    answer:
      'Dry fruits may sink because they are too large, too wet or too heavy for the batter consistency. A very thin batter can also make it difficult to keep the fruit evenly distributed. Chop the fruit into smaller pieces, remove excess soaking liquid and use a properly balanced batter. Lightly coating the fruit with a small amount of flour measured from the recipe may help in some formulas, but it does not guarantee that all fruit will stay suspended.',
  },
  {
    id: 'faq-8',
    question: 'Can you make eggless fruit cake without condensed milk?',
    answer:
      'Yes, eggless fruit cake can be made without condensed milk. Use a suitable recipe based on regular milk, yogurt or another appropriate combination of wet ingredients and sugar. Condensed milk is not essential to every eggless fruit cake. Do not replace it with an equal quantity of regular milk without adjusting the sugar and liquid balance, because the two ingredients have different consistency and sweetness.',
  },
  {
    id: 'faq-9',
    question: 'How do you make eggless fruit cake without an oven?',
    answer:
      "You can prepare eggless fruit cake in a suitable heavy-bottomed covered pot or pressure cooker using an appropriate stovetop baking method. Preheat the vessel as directed, place a suitable stand inside and position the filled cake pan on the stand. Maintain controlled low heat and avoid placing the cake pan directly on the vessel's base. Cooking time can vary, so check doneness carefully. Never use the pressure regulator or whistle during a dry-baking method unless the appliance manufacturer specifically permits it.",
  },
  {
    id: 'faq-10',
    question: 'Can you use orange juice instead of rum in fruit cake?',
    answer:
      'Yes, orange juice is a suitable non-alcoholic alternative to rum for soaking dried fruits in many fruit cake recipes. It adds moisture and a mild citrus flavour that complements raisins, dates and other dried fruits. Apple juice is another option. Use an appropriate quantity and avoid adding too much liquid to the batter. Orange juice does not preserve fruit in the same way as alcohol, so store soaked fruit safely and refrigerate it when required.',
  },
  {
    id: 'faq-11',
    question: 'What is the difference between fruit cake and plum cake?',
    answer:
      'Fruit cake is a broad term for cakes containing dried, candied or sometimes fresh fruits, often combined with nuts and spices. Plum cake is a name commonly used for a rich festive fruit cake in several regions, particularly in South Asian baking, even when it does not contain fresh plums. The exact ingredients, fruit mixture, spices and preparation methods vary by region and recipe. The names can overlap rather than describe two completely separate cake types.',
  },
  {
    id: 'faq-12',
    question: 'How do you make eggless fruit cake with whole wheat flour?',
    answer:
      'To make eggless fruit cake with whole wheat flour, use a formula designed for whole wheat flour rather than replacing all-purpose flour blindly. Whole wheat flour absorbs more liquid and can produce a denser crumb, so the amount of liquid and mixing method may need adjustment. Use a suitable egg substitute, fold the fruits in gently and avoid overmixing. Allow the batter to rest briefly only if the recipe specifies it, then bake until properly cooked.',
  },
  {
    id: 'faq-13',
    question: 'How long does homemade eggless fruit cake last?',
    answer:
      'A plain, fully cooled homemade eggless fruit cake can generally be stored in an airtight container for a limited period, depending on its ingredients, moisture level and room conditions. Refrigeration can extend its usable storage period, while freezing is suitable for longer storage when the cake is wrapped properly. Cakes containing perishable dairy toppings or fillings need refrigeration. Always follow food-safety guidance, and discard cake showing mould, unusual smell or other spoilage signs.',
  },
  {
    id: 'faq-14',
    question: 'Can you freeze homemade fruit cake?',
    answer:
      'Yes, homemade fruit cake can generally be frozen after it has cooled completely. Wrap the whole cake or individual slices tightly in food-safe cling film, then place them in a freezer-safe airtight container or bag. Label the package with the date. Thaw the cake in the refrigerator or according to a safe thawing method while it remains wrapped to help retain moisture. Texture may change slightly after freezing, especially if the cake contains a high-moisture fruit mixture.',
  },
  {
    id: 'faq-15',
    question: 'Why does my eggless fruit cake become dense or dry?',
    answer:
      'Eggless fruit cake may become dense if the batter is overmixed, the flour is measured incorrectly, the leavening agents are old or the batter contains too much heavy fruit for its structure. It may become dry if too little liquid or fat is used or the cake is overbaked. Measure ingredients accurately, maintain the correct batter consistency, distribute the fruits evenly and check the cake for doneness at the recommended time.',
  },
];

export interface HomemadeEgglessFruitRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

// 6 Verified Existing CRAVE & COOK Related Recipes (real routes + real hero images)
export const HOMEMADE_EGGLESS_FRUIT_RELATED: HomemadeEgglessFruitRelatedRecipe[] = [
  {
    title: 'Easy Eggless Apple Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake',
    image: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '58 mins',
    difficultyLabel: 'Easy',
    summary:
      'Soft, fluffy homemade eggless apple cake packed with warm cinnamon-tossed apple chunks and a tender crumb.',
  },
  {
    title: 'Orange Fruit Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '65 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, fragrant citrus fruit cake infused with fresh orange juice, zest, and golden bakery tenderness.',
  },
  {
    title: 'Eggless Pineapple Cream Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake',
    image: '/src/assets/images/eggless_pineapple_cream_hero_1798317327517.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '63 mins',
    difficultyLabel: 'Medium',
    summary:
      'Bakery-style eggless vanilla yogurt sponge layered with drained golden pineapple filling and chilled whipped cream.',
  },
  {
    title: 'Homemade Egg-Free Raspberry Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/egg-free-raspberry-cake',
    image: '/src/assets/images/egg_free_raspberry_hero_1798316331313.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '59 mins',
    difficultyLabel: 'Medium',
    summary:
      'Light, tender two-layer egg-free berry cake flavoured with real simmered raspberry reduction and fresh raspberries.',
  },
  {
    title: 'Easy Eggless Carrot Cake',
    path: '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake',
    image: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
    categoryLabel: 'Carrot Cakes',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Warm-spiced, irresistibly moist eggless carrot cake made with yogurt, cinnamon, nutmeg, and freshly grated carrots.',
  },
  {
    title: 'Easy Pineapple Upside-Down Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-pineapple-upside-down-cake',
    image: '/src/assets/images/easy_pineapple_upside_down_hero_1798312068252.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '62 mins',
    difficultyLabel: 'Easy',
    summary:
      'Classic golden caramelized pineapple ring upside-down cake baked over a buttery tender single-round sponge.',
  },
];
