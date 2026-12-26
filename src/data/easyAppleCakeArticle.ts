export const EASY_APPLE_SLUG = 'easy-apple-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const EASY_APPLE_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/easy-apple-cake';

export const EASY_APPLE_IMAGES = {
  // Dedicated separate single-round hero photograph — NEVER reused in ingredients or any step
  hero: '/src/assets/images/easy_apple_cake_hero_1798299811282.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 2)
  ingredients: '/src/assets/images/easy-apple-cake-ingredients.webp',
  // Complete 29 unique chronological step photographs (Steps 1–29)
  step01: '/src/assets/images/easy-apple-cake-step-01.webp',
  step02: '/src/assets/images/easy-apple-cake-step-02.webp',
  step03: '/src/assets/images/easy-apple-cake-step-03.webp',
  step04: '/src/assets/images/easy-apple-cake-step-04.webp',
  step05: '/src/assets/images/easy-apple-cake-step-05.webp',
  step06: '/src/assets/images/easy-apple-cake-step-06.webp',
  step07: '/src/assets/images/easy-apple-cake-step-07.webp',
  step08: '/src/assets/images/easy-apple-cake-step-08.webp',
  step09: '/src/assets/images/easy-apple-cake-step-09.webp',
  step10: '/src/assets/images/easy-apple-cake-step-10.webp',
  step11: '/src/assets/images/easy-apple-cake-step-11.webp',
  step12: '/src/assets/images/easy-apple-cake-step-12.webp',
  step13: '/src/assets/images/easy-apple-cake-step-13.webp',
  step14: '/src/assets/images/easy-apple-cake-step-14.webp',
  step15: '/src/assets/images/easy-apple-cake-step-15.webp',
  step16: '/src/assets/images/easy-apple-cake-step-16.webp',
  step17: '/src/assets/images/easy-apple-cake-step-17.webp',
  step18: '/src/assets/images/easy-apple-cake-step-18.webp',
  step19: '/src/assets/images/easy-apple-cake-step-19.webp',
  step20: '/src/assets/images/easy-apple-cake-step-20.webp',
  step21: '/src/assets/images/easy-apple-cake-step-21.webp',
  step22: '/src/assets/images/easy-apple-cake-step-22.webp',
  step23: '/src/assets/images/easy-apple-cake-step-23.webp',
  step24: '/src/assets/images/easy-apple-cake-step-24.webp',
  step25: '/src/assets/images/easy-apple-cake-step-25.webp',
  step26: '/src/assets/images/easy-apple-cake-step-26.webp',
  step27: '/src/assets/images/easy-apple-cake-step-27.webp',
  step28: '/src/assets/images/easy-apple-cake-step-28.webp',
  step29: '/src/assets/images/easy-apple-cake-step-29.webp',
} as const;

export const EASY_APPLE_META = {
  title: 'Easy Apple Cake Recipe – Moist, Soft and Made with Fresh Apples',
  seoTitle:
    'Easy Apple Cake Recipe – Moist, Soft and Made with Fresh Apples | CRAVE & COOK',
  metaDescription:
    'Bake an easy homemade apple cake from scratch with fresh baking apples, warm cinnamon, softened butter, vanilla, and milk in one 8-inch round pan. Includes 29 step photos, serving & nutrition calculators, converter, and 10 FAQs.',
  shortSummary:
    'A moist, soft single-round homemade apple cake packed with evenly diced cinnamon-kissed fresh apples, crowned with a neat ring of thin baked apple slices and a gentle veil of powdered sugar.',
  primaryKeyword: 'Easy Apple Cake Recipe',
  secondaryKeywords: [
    'Apple Cake Recipe',
    'Easy Homemade Apple Cake',
    'Fresh Apple Cake',
    'Moist Apple Cake',
    'Soft Apple Cake',
    'Apple Cake from Scratch',
    'Homemade Apple Cake',
    'Simple Apple Cake Recipe',
    'Apple Cake with Fresh Apples',
    'Easy Fresh Apple Cake Recipe',
    'Moist and Soft Apple Cake',
    'Fresh Apple Dessert Recipe',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 25,
  cookMinutes: 48,
  coolMinutes: 40,
  totalMinutes: 73,
  totalWithCoolingLabel: '1 hr 13 mins active + bake (approx. 1 hr 53 mins with cooling)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  panSize: 'One 8-inch (20 cm) round cake pan (single layer, greased and parchment-lined)',
  layersLabel: '1 single round layer',
  ovenTempCelsius: 180,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  difficulty: 'Easy · Beginner-Friendly',
  cuisine: 'International Home Baking',
  diet: 'Vegetarian (Contains Eggs & Dairy)',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  heroAlt:
    'Single round homemade Easy Apple Cake topped with concentric overlapping golden baked apple slices and a light dusting of powdered sugar on a white cake stand beside a plated slice showing a moist apple-studded crumb and fresh red-gold apples',
  ingredientsAlt:
    'Overhead arrangement of measured Easy Apple Cake ingredients in clear glass bowls on marble including fresh baking apples, all-purpose flour, granulated sugar, butter, eggs, milk pitcher, ground cinnamon, baking powder, salt, vanilla extract, lemon, and powdered sugar',
  tags: ['Fresh Apples', 'Fruit Cakes', 'Single Round Cake', 'Cinnamon Spiced', 'Scratch Baking'],
} as const;

export interface EasyAppleQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump options (Part 5)
export const EASY_APPLE_QUICK_JUMP: EasyAppleQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type EasyAppleIngredientGroup =
  | 'Apple Cake Ingredients'
  | 'Apple Preparation'
  | 'Optional Decoration';

export interface EasyAppleIngredient {
  id: string;
  group: EasyAppleIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const EASY_APPLE_INGREDIENTS: EasyAppleIngredient[] = [
  // Group 1 — Apple Cake Ingredients
  {
    id: 'all-purpose-flour',
    group: 'Apple Cake Ingredients',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 220,
    metricUnit: 'g',
    cupAmount: 1.75,
    cupUnit: 'cups',
    note: 'Spooned and leveled or weighed accurately to keep the crumb light, tender, and never dry',
    schemaLine: '220 g (1 3/4 cups) all-purpose flour',
  },
  {
    id: 'baking-powder',
    group: 'Apple Cake Ingredients',
    name: 'Baking powder',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Fresh double-acting baking powder gives the apple-packed single layer a clean, even rise',
    schemaLine: '8 g (2 teaspoons) baking powder',
  },
  {
    id: 'salt',
    group: 'Apple Cake Ingredients',
    name: 'Fine sea salt',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Sharpens natural fresh apple sweetness and balances the warm cinnamon spice',
    schemaLine: '2.5 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'batter-cinnamon',
    group: 'Apple Cake Ingredients',
    name: 'Ground cinnamon (for cake batter)',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Sifted directly with the flour for warm fragrance throughout the entire golden crumb',
    schemaLine: '2.5 g (1 teaspoon) ground cinnamon for the cake batter',
  },
  {
    id: 'unsalted-butter',
    group: 'Apple Cake Ingredients',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 115,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: '1 standard stick; soft enough to press gently with a finger (18–20°C), never melted',
    schemaLine: '115 g (1/2 cup) unsalted butter, softened to room temperature',
  },
  {
    id: 'granulated-sugar',
    group: 'Apple Cake Ingredients',
    name: 'Granulated white sugar',
    metricAmount: 170,
    metricUnit: 'g',
    cupAmount: 0.875,
    cupUnit: 'cup',
    note: 'About ¾ cup + 2 tbsp; creams with butter for a fine, fluffy crumb with balanced sweetness',
    schemaLine: '170 g (3/4 cup plus 2 tablespoons) granulated white sugar',
  },
  {
    id: 'large-eggs',
    group: 'Apple Cake Ingredients',
    name: 'Large eggs, room temperature',
    metricAmount: 2,
    metricUnit: 'large',
    note: 'Approximately 100 g total; beaten in one at a time for smooth emulsion and lift',
    schemaLine: '2 large eggs, room temperature',
  },
  {
    id: 'vanilla-extract',
    group: 'Apple Cake Ingredients',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Rounds out the sweet-tart apple aroma with bakery-style warmth',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract',
  },
  {
    id: 'whole-milk',
    group: 'Apple Cake Ingredients',
    name: 'Whole milk or buttermilk, room temperature',
    metricAmount: 100,
    metricUnit: 'ml',
    cupAmount: 0.417,
    cupUnit: 'cup',
    note: 'Scant ½ cup (about 6½ tbsp); deliberately measured so the apples keep the crumb moist without sogginess',
    schemaLine: '100 ml (scant 1/2 cup) whole milk or buttermilk, room temperature',
  },

  // Group 2 — Apple Preparation
  {
    id: 'fresh-apples',
    group: 'Apple Preparation',
    name: 'Fresh firm baking apples (peeled & cored weight)',
    metricAmount: 280,
    metricUnit: 'g',
    cupAmount: 2.25,
    cupUnit: 'cups',
    note: 'About 2 medium Honeycrisp, Granny Smith, Braeburn, or Pink Lady apples: cut 220 g into uniform 1 cm cubes for the batter and slice 60 g thinly (2–3 mm) for the optional concentric top ring',
    schemaLine:
      '280 g (about 2 medium) fresh firm baking apples, peeled and cored (220 g diced into 1 cm cubes + 60 g thinly sliced)',
  },
  {
    id: 'lemon-juice',
    group: 'Apple Preparation',
    name: 'Fresh lemon juice',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Brightens fresh apple flavour and prevents cut apple pieces from browning while you mix',
    schemaLine: '5 ml (1 teaspoon) fresh lemon juice',
  },
  {
    id: 'apple-cinnamon',
    group: 'Apple Preparation',
    name: 'Ground cinnamon (for tossing apples)',
    metricAmount: 1.3,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Coats the diced apple cubes so every fruit pocket tastes warmly spiced',
    schemaLine: '1.3 g (1/2 teaspoon) ground cinnamon for tossing diced apples',
  },

  // Group 3 — Optional Decoration
  {
    id: 'powdered-sugar',
    group: 'Optional Decoration',
    name: 'Powdered sugar (icing / confectioners’ sugar)',
    metricAmount: 15,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Optional—sifted lightly over the completely cooled cake to highlight the concentric baked apple slices',
    schemaLine: '15 g (2 tablespoons) powdered sugar for light dusting after cooling (optional)',
  },
];

// Concise Essential Kitchen Equipment list (exact 12 tools required by Part 10)
export interface EasyAppleEquipmentItem {
  name: string;
  purpose: string;
  iconKey:
    | 'pan'
    | 'bowls'
    | 'scale'
    | 'spoons'
    | 'mixer'
    | 'sieve'
    | 'spatula'
    | 'peeler'
    | 'knife'
    | 'rack'
    | 'oven'
    | 'tester';
}

export const EASY_APPLE_EQUIPMENT: EasyAppleEquipmentItem[] = [
  {
    name: 'Round Cake Pan (8-inch / 20 cm)',
    purpose: 'Bakes one tall, even single-layer homemade round apple cake.',
    iconKey: 'pan',
  },
  {
    name: 'Mixing Bowls',
    purpose: 'Keeps sifted dry ingredients, diced apples, and creamed batter neatly separated.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Weighs flour, sugar, butter, and prepared apples accurately to prevent soggy crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Measures baking powder, cinnamon, salt, lemon juice, and pure vanilla accurately.',
    iconKey: 'spoons',
  },
  {
    name: 'Whisk or Electric Mixer',
    purpose: 'Creams softened butter and sugar light and emulsifies the eggs smoothly.',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Sifts dry ingredients cleanly and dusts optional powdered sugar over the cooled cake.',
    iconKey: 'sieve',
  },
  {
    name: 'Rubber / Silicone Spatula',
    purpose: 'Folds apple cubes gently without crushing and spreads batter flat in the pan.',
    iconKey: 'spatula',
  },
  {
    name: 'Apple Peeler',
    purpose: 'Removes apple skins cleanly and evenly so the finished cake crumb stays velvety soft.',
    iconKey: 'peeler',
  },
  {
    name: 'Sharp Knife & Cutting Board',
    purpose: 'Safely cores apples and cuts uniform 1 cm cubes plus neat 2–3 mm top slices.',
    iconKey: 'knife',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Allows airflow underneath so the baked apple cake cools without trapping steam.',
    iconKey: 'rack',
  },
  {
    name: 'Preheated Oven (180°C / 350°F)',
    purpose: 'Delivers steady heat so the apple-rich centre bakes thoroughly without drying out.',
    iconKey: 'oven',
  },
  {
    name: 'Toothpick or Cake Tester',
    purpose: 'Checks the cake crumb cleanly to confirm zero wet batter remains in the centre.',
    iconKey: 'tester',
  },
];

export interface EasyAppleStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  isOptional?: boolean;
  isPreview?: boolean;
  image: string;
  imageAlt: string;
}

// Complete 29-step chronological sequence mapped 1:1 to 29 unique text-free photographs (Part 11)
export const EASY_APPLE_STEPS: EasyAppleStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Finished Cake Preview',
    title: 'Easy Apple Cake: Finished Cake Preview',
    instruction:
      'Take a quick visual look at the cake you are about to bake: one single 8-inch round golden homemade apple cake crowned with overlapping baked apple slices and a gentle dusting of powdered sugar, slicing cleanly to show a soft, moist cinnamon-speckled crumb filled with tender fresh apple pieces.',
    isPreview: true,
    image: EASY_APPLE_IMAGES.step01,
    imageAlt:
      'Finished single round homemade Easy Apple Cake with concentric baked apple slices and light powdered sugar dusting on a white plate with one cut slice showing moist apple crumb',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Gather and Measure All Ingredients',
    instruction:
      'Measure and arrange every ingredient before starting: 220 g all-purpose flour, 8 g baking powder, 2.5 g fine sea salt, 3.8 g total ground cinnamon (2.5 g for the batter + 1.3 g for the apples), 115 g softened unsalted butter, 170 g granulated white sugar, 2 room-temperature large eggs, 10 ml pure vanilla extract, 100 ml room-temperature whole milk or buttermilk, 2 medium firm fresh apples (280 g peeled & cored), 5 ml fresh lemon juice, and optional 15 g powdered sugar for finishing.',
    tip: 'Allow butter, eggs, and milk to sit at room temperature for about 30 minutes before mixing so the batter stays silky and emulsified.',
    durationHint: '5 mins',
    image: EASY_APPLE_IMAGES.step02,
    imageAlt:
      'All measured Easy Apple Cake ingredients neatly arranged in clear glass bowls on a marble countertop including fresh apples, flour, sugar, butter, eggs, milk, cinnamon, baking powder, salt, vanilla, and lemon',
  },
  {
    stepNumber: 3,
    stageLabel: 'Pan Prep',
    title: 'Prepare the Round Cake Pan',
    instruction:
      'Brush the base and inner sides of ONE 8-inch (20 cm) round cake pan evenly with a thin film of butter, then press a fitted circle of baking parchment flat against the bottom so the apple cake releases effortlessly after baking.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step03,
    imageAlt:
      'One 8-inch round metal cake pan greased lightly with butter and lined on the base with a fitted round parchment paper circle',
  },
  {
    stepNumber: 4,
    stageLabel: 'Apple Prep',
    title: 'Wash the Fresh Apples',
    instruction:
      'Rinse 2 medium firm, unbruised fresh baking apples—such as Honeycrisp, Granny Smith, Braeburn, or Pink Lady—thoroughly under clean cool running water, rubbing the skins gently to remove any surface residue, then pat dry with a clean towel.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step04,
    imageAlt:
      'Hands washing whole fresh red-gold baking apples under clean running water in a kitchen sink',
  },
  {
    stepNumber: 5,
    stageLabel: 'Apple Prep',
    title: 'Peel the Apples',
    instruction:
      'Use an apple peeler to remove the skins cleanly from the washed apples. Peeling is recommended for this formula so the baked fruit softens seamlessly into the delicate, tender crumb without chewy skin strips.',
    tip: 'If you prefer rustic texture and extra fibre with a very thin-skinned variety, you may leave the skin on—just cut the cubes slightly smaller.',
    durationHint: '3 mins',
    image: EASY_APPLE_IMAGES.step05,
    imageAlt:
      'Hands using a metal Y-peeler to peel a fresh baking apple cleanly on a wooden cutting board',
  },
  {
    stepNumber: 6,
    stageLabel: 'Apple Prep',
    title: 'Remove the Cores and Seeds',
    instruction:
      'Place each peeled apple upright on your cutting board, slice down into quarters around the core with a sharp chef’s knife, and trim away the tough central core, stem end, and every seed cleanly.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step06,
    imageAlt:
      'Hands quartering a peeled fresh apple with a sharp kitchen knife on a wooden board and trimming out the core and seeds',
  },
  {
    stepNumber: 7,
    stageLabel: 'Apple Prep',
    title: 'Chop and Slice the Apples',
    instruction:
      'Cut 220 g of the peeled, cored apples into uniform 1 cm (approx. ⅜-inch) small cubes so they distribute evenly through the batter and bake soft without leaving wet pockets. Slice the remaining 60 g (roughly half an apple) into thin, even 2–3 mm crescents if adding the optional concentric apple ring on top.',
    tip: 'Consistent small cube sizing is key: oversized chunks release concentrated juice and can create damp spots inside the crumb.',
    durationHint: '4 mins',
    image: EASY_APPLE_IMAGES.step07,
    imageAlt:
      'Fresh peeled apples cut into uniform small 1 cm cubes alongside neat thin crescent apple slices on a wooden cutting board',
  },
  {
    stepNumber: 8,
    stageLabel: 'Apple Prep',
    title: 'Prepare the Apples for the Batter',
    instruction:
      'Weigh the 220 g diced apple cubes into a clean mixing bowl, drizzle with 5 ml (1 teaspoon) fresh lemon juice, and sprinkle with 1.3 g (½ teaspoon) ground cinnamon. Toss gently to coat evenly, keeping any extra pooled juice out of the batter—do not add sugar here, as sugar draws out excess apple liquid before baking.',
    tip: 'Holding off on sugar when tossing fresh apples controls moisture release and prevents a soggy cake.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step08,
    imageAlt:
      'Measured uniform diced apple cubes in a clear glass bowl being tossed with ground cinnamon and fresh lemon juice from a spoon',
  },
  {
    stepNumber: 9,
    stageLabel: 'Dry Mixture',
    title: 'Measure the Dry Ingredients',
    instruction:
      'Weigh 220 g (1¾ cups) all-purpose flour in a bowl on a digital kitchen scale, then measure 8 g (2 teaspoons) baking powder, 2.5 g (½ teaspoon) fine sea salt, and 2.5 g (1 teaspoon) ground cinnamon with accurate measuring spoons.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step09,
    imageAlt:
      'Weighing all-purpose flour in a glass bowl on a digital kitchen scale surrounded by measuring spoons of baking powder, fine salt, and ground cinnamon',
  },
  {
    stepNumber: 10,
    stageLabel: 'Dry Mixture',
    title: 'Sift the Dry Ingredients',
    instruction:
      'Set a fine-mesh sieve over a medium bowl and sift the flour, baking powder, salt, and ground cinnamon together. Sifting removes lumps and distributes the leavening and cinnamon uniformly so the cake rises softly and evenly.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step10,
    imageAlt:
      'Sifting all-purpose flour, baking powder, salt, and ground cinnamon through a stainless fine-mesh sieve into a clear glass bowl',
  },
  {
    stepNumber: 11,
    stageLabel: 'Wet Ingredients',
    title: 'Prepare the Wet Ingredients',
    instruction:
      'Set out the 2 room-temperature large eggs, measure 100 ml (scant ½ cup) room-temperature whole milk or buttermilk in a clear measuring jug, and measure 10 ml (2 teaspoons) pure vanilla extract so every wet ingredient is ready before creaming.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step11,
    imageAlt:
      'Prepared wet ingredients arranged neatly on marble: room-temperature eggs in a bowl, milk in a clear measuring pitcher, lemon juice, and pure vanilla extract in a measuring spoon',
  },
  {
    stepNumber: 12,
    stageLabel: 'Creaming Base',
    title: 'Cream Butter and Sugar',
    instruction:
      'Add 115 g softened unsalted butter and 170 g granulated white sugar to a large mixing bowl. Beat on medium speed with an electric hand mixer (or vigorously with a wooden spoon or whisk) for 2–3 minutes until noticeably pale, creamy, and aerated, scraping the bowl sides halfway.',
    durationHint: '3 mins',
    image: EASY_APPLE_IMAGES.step12,
    imageAlt:
      'Electric hand mixer beaters creaming softened unsalted butter and granulated white sugar in a clear glass bowl until light and fluffy',
  },
  {
    stepNumber: 13,
    stageLabel: 'Adding Eggs',
    title: 'Add the Eggs',
    instruction:
      'Add the 2 room-temperature large eggs one at a time into the creamed butter and sugar, beating for 20–30 seconds after each addition until smooth and well emulsified.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step13,
    imageAlt:
      'Incorporating room-temperature eggs into the creamed butter and sugar mixture in a clear glass mixing bowl with electric mixer beaters',
  },
  {
    stepNumber: 14,
    stageLabel: 'Aromatics',
    title: 'Add Vanilla Extract',
    instruction:
      'Pour 10 ml (2 teaspoons) pure vanilla extract into the fluffy egg-and-butter mixture and mix briefly until evenly blended.',
    durationHint: '30 secs',
    image: EASY_APPLE_IMAGES.step14,
    imageAlt:
      'Pouring pure vanilla extract from a dark measuring spoon into the smooth pale butter-sugar-egg batter in a glass bowl',
  },
  {
    stepNumber: 15,
    stageLabel: 'Combining Batter',
    title: 'Combine the Dry and Wet Ingredients',
    instruction:
      'Add roughly half of the sifted cinnamon-flour mixture to the wet bowl, fold gently a few strokes with a rubber spatula, pour in half of the 100 ml milk, then add the remaining dry ingredients followed by the remaining milk.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step15,
    imageAlt:
      'Gradually adding sifted dry cinnamon-flour ingredients and room-temperature milk into the creamed wet batter using a pink silicone spatula',
  },
  {
    stepNumber: 16,
    stageLabel: 'Batter Check',
    title: 'Mix Until the Batter Reaches the Correct Consistency',
    instruction:
      'Fold gently just until no dry flour pockets remain. The cake batter should be smooth, velvety, warmly speckled with cinnamon, and fairly thick—thick enough to hold the apple cubes suspended rather than pouring runny. Stop immediately once combined to avoid overmixing.',
    tip: 'Overmixing develops excess gluten and turns a soft homemade apple cake heavy or tough.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step16,
    imageAlt:
      'Smooth, thick, velvety cinnamon-speckled apple cake batter in a clear glass mixing bowl with a pink silicone spatula',
  },
  {
    stepNumber: 17,
    stageLabel: 'Adding Fruit',
    title: 'Add the Prepared Apples',
    instruction:
      'Tip the 220 g cinnamon-and-lemon-tossed diced apple cubes into the smooth cake batter (leaving behind any stray drops of juice at the bottom of the apple bowl).',
    durationHint: '30 secs',
    image: EASY_APPLE_IMAGES.step17,
    imageAlt:
      'Tipping a clear glass bowl of measured cinnamon-coated diced apple cubes into the smooth cake batter',
  },
  {
    stepNumber: 18,
    stageLabel: 'Folding Apples',
    title: 'Fold the Apples into the Batter',
    instruction:
      'Using your silicone spatula, sweep cleanly underneath the batter and fold over gently in 6–8 slow turns so the diced apples are coated and suspended evenly throughout without deflating the batter.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step18,
    imageAlt:
      'Hand gently folding cinnamon-coated diced apple cubes into the cake batter with a pink silicone spatula',
  },
  {
    stepNumber: 19,
    stageLabel: 'Final Batter',
    title: 'Check the Final Apple Cake Batter',
    instruction:
      'Inspect your finished apple cake batter before panning: every scoop should look thick, creamy, and evenly studded with small apple cubes rather than watery or clumped in one corner.',
    durationHint: '30 secs',
    image: EASY_APPLE_IMAGES.step19,
    imageAlt:
      'Completed thick homemade apple cake batter in a clear glass bowl showing evenly distributed diced apple pieces',
  },
  {
    stepNumber: 20,
    stageLabel: 'Panning',
    title: 'Transfer the Batter into the Prepared Pan',
    instruction:
      'Scrape all of the apple-studded cake batter cleanly out of the mixing bowl into your single greased and parchment-lined 8-inch (20 cm) round cake pan.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step20,
    imageAlt:
      'Scraping thick apple-studded cake batter from a glass bowl into the parchment-lined 8-inch round cake pan using a pink silicone spatula',
  },
  {
    stepNumber: 21,
    stageLabel: 'Panning',
    title: 'Level the Batter',
    instruction:
      'Use the back of your spatula to spread the batter evenly all the way to the rim of the pan so the surface sits level, then tap the pan gently once on the counter to release any trapped air pockets.',
    durationHint: '30 secs',
    image: EASY_APPLE_IMAGES.step21,
    imageAlt:
      'Spreading and leveling the apple cake batter evenly inside the 8-inch round metal pan with a pink silicone spatula',
  },
  {
    stepNumber: 22,
    stageLabel: 'Optional Topping',
    title: 'Add Optional Apple Topping',
    instruction:
      'Arrange the reserved 60 g thin fresh apple slices (2–3 mm thick) gently in a neat overlapping concentric ring on top of the leveled batter, pressing them only lightly so they sit cleanly on the surface. (Optional—skip if you prefer a plain rustic top.)',
    durationHint: '2 mins',
    isOptional: true,
    image: EASY_APPLE_IMAGES.step22,
    imageAlt:
      'Hand arranging thin fresh peeled apple slices neatly in an overlapping concentric ring across the top of the leveled batter in the 8-inch round cake pan',
  },
  {
    stepNumber: 23,
    stageLabel: 'Oven Prep',
    title: 'Preheat and Prepare the Oven',
    instruction:
      'Confirm your oven is fully preheated to 180°C (160°C fan / 350°F) with a sturdy wire rack placed squarely on the middle shelf for balanced top-and-bottom heat.',
    durationHint: 'Preheat 15 mins',
    image: EASY_APPLE_IMAGES.step23,
    imageAlt:
      'Clean home kitchen oven fully preheated with the wire rack positioned in the centre of the warm glowing interior',
  },
  {
    stepNumber: 24,
    stageLabel: 'Loading Oven',
    title: 'Place the Cake Pan in the Oven',
    instruction:
      'Wearing quilted oven mitts, position the filled 8-inch round apple cake pan straight onto the centre of the preheated middle oven rack and close the door gently.',
    durationHint: '30 secs',
    image: EASY_APPLE_IMAGES.step24,
    imageAlt:
      'Hands wearing quilted oven mitts placing the filled 8-inch round apple cake pan with concentric apple slices onto the centre rack of the preheated oven',
  },
  {
    stepNumber: 25,
    stageLabel: 'Baking',
    title: 'Bake the Apple Cake',
    instruction:
      'Bake at 180°C (160°C fan / 350°F) for 45–52 minutes until the cake rises tall and golden-brown, the edges pull gently away from the pan sides, and the top apple slices look tender and lightly caramelised. Avoid opening the oven door during the first 35 minutes so the centre does not sink.',
    tip: 'If the top browns quickly after 38 minutes while the centre still needs a few extra minutes, tent loosely with aluminium foil.',
    durationHint: '45–52 mins',
    image: EASY_APPLE_IMAGES.step25,
    imageAlt:
      'Single 8-inch round apple cake rising golden-brown with baked concentric apple slices inside the warm oven',
  },
  {
    stepNumber: 26,
    stageLabel: 'Doneness Check',
    title: 'Check Whether the Cake Is Fully Baked',
    instruction:
      'Insert a clean wooden toothpick or thin cake tester straight into the centre of the cake—aiming into the cake crumb between apple pieces rather than straight through a moist apple slice. The cake is fully baked when the tester comes out clean or with a few moist crumbs and zero wet raw batter.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step26,
    imageAlt:
      'Hand inserting a clean wooden toothpick into the centre of the freshly baked golden single round apple cake in its pan to verify doneness',
  },
  {
    stepNumber: 27,
    stageLabel: 'Oven Removal',
    title: 'Remove the Baked Cake from the Oven',
    instruction:
      'Using dry oven mitts, carefully lift the hot baked round apple cake pan out of the oven and set it onto a wire rack or heatproof surface.',
    durationHint: '1 min',
    image: EASY_APPLE_IMAGES.step27,
    imageAlt:
      'Hands wearing quilted oven mitts carefully removing the freshly baked golden-brown 8-inch round apple cake pan from the oven',
  },
  {
    stepNumber: 28,
    stageLabel: 'Cooling & Decoration',
    title: 'Cool and Decorate the Apple Cake',
    instruction:
      'Let the cake rest undisturbed in its pan on a wire rack for 12–15 minutes so the warm fruit-filled crumb sets, then run a thin knife gently around the rim, release onto the wire rack, peel off the parchment circle, and cool completely to room temperature (about 30 minutes). Once completely cool, dust lightly with optional 15 g (2 tablespoons) powdered sugar through a fine-mesh sieve.',
    tip: 'Never dust powdered sugar onto a hot or warm apple cake—the steam melts the sugar immediately into damp sticky patches.',
    durationHint: '40 mins cool',
    image: EASY_APPLE_IMAGES.step28,
    imageAlt:
      'Hand tapping a small fine-mesh sieve to dust powdered sugar lightly over the completely cooled golden round apple cake on a white plate',
  },
  {
    stepNumber: 29,
    stageLabel: 'Slice & Serve',
    title: 'Slice and Serve the Apple Cake',
    instruction:
      'Using a sharp serrated or chef’s knife, slice the cooled round apple cake cleanly into 10 generous wedges. Serve plain at room temperature with hot tea or coffee, or alongside lightly sweetened whipped cream, plain yogurt, or warm custard.',
    durationHint: '2 mins',
    image: EASY_APPLE_IMAGES.step29,
    imageAlt:
      'Finished single round golden homemade Easy Apple Cake lightly dusted with powdered sugar on a white plate with one slice cut out revealing a soft moist crumb filled with apple pieces',
  },
];

// Concise, practical tips covering every Part 12 item
export const EASY_APPLE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Choose firm, flavourful baking apples',
    detail:
      'Granny Smith, Honeycrisp, Braeburn, and Pink Lady hold their shape in the oven and deliver crisp sweet-tart flavour without turning mushy.',
  },
  {
    title: 'Select fresh, unbruised fruit & peel for a soft crumb',
    detail:
      'Avoid soft or bruised apples. Peeling gives a smooth, tender bite, though thin skins can be left on if washed well and diced small.',
  },
  {
    title: 'Cut uniform 1 cm cubes & control moisture',
    detail:
      'Even 1 cm pieces bake consistently; tossing with lemon juice and cinnamon—never extra sugar—prevents excess watery juice from making the crumb soggy.',
  },
  {
    title: 'Weigh flour accurately & match ingredient temperatures',
    detail:
      'Weighing 220 g flour on a scale prevents dry cake, while room-temperature butter, eggs, and milk blend into a smooth, airy emulsion.',
  },
  {
    title: 'Avoid overmixing & fold apples gently',
    detail:
      'Stop mixing as soon as dry flour streaks disappear, then fold diced apples in 6–8 slow spatula turns so fruit stays evenly distributed.',
  },
  {
    title: 'Preheat thoroughly & skip early oven peeking',
    detail:
      'A fully preheated 180°C (350°F) oven and keeping the door closed for the first 35 minutes help the single round layer rise evenly without dipping.',
  },
  {
    title: 'Test the cake crumb cleanly & cool before dusting',
    detail:
      'Insert a toothpick into the centre crumb (avoiding a moist apple chunk) to verify zero raw batter, and cool fully before slicing or dusting powdered sugar.',
  },
];

export const EASY_APPLE_STORAGE = {
  plainRoomTemp:
    'Because this homemade apple cake is finished simply with baked fruit and optional powdered sugar (no perishable cream or dairy frosting), the completely cooled cake may be kept in a clean airtight container at cool room temperature (18–22°C / 65–72°F) for 1–2 days for best soft texture. If your kitchen is warm or humid, refrigerate promptly.',
  creamOrFrostingRule:
    'If you top or serve this apple cake with perishable dairy ingredients—such as whipped cream, custard, or cream cheese frosting—refrigerate it promptly in a covered container within 2 hours and never leave frosted cake out overnight.',
  refrigerator:
    'For warm kitchens or longer holding, store the completely cooled cake tightly covered in an airtight container in the refrigerator for up to 4–5 days (best eating quality is within the first 3–4 days). Let chilled slices sit at room temperature for 15–20 minutes before serving so the butter crumb softens.',
  freezer:
    'To freeze for later, cool the unfrosted cake completely (skip powdered sugar before freezing), wrap individual slices or the whole cake tightly in food-safe wrap followed by foil or a freezer-safe airtight bag, label with the date, and freeze for up to 2–3 months.',
  safeThawing:
    'Thaw wrapped portions safely overnight in the refrigerator, then bring gently to room temperature on the counter for 20–30 minutes before dusting fresh powdered sugar if desired.',
  spoilageSigns:
    'Always separate best eating quality from food safety: discard apple cake immediately if you spot visible mould, wet or slimy fruit patches, sour or fermented odours, or any off flavour.',
};

export interface EasyAppleFaq {
  id: string;
  question: string;
  answer: string;
}

// EXACTLY 10 owner-specified Apple Cake FAQs (Part 15) — exact questions, exact order, editable
export const EASY_APPLE_FAQS: EasyAppleFaq[] = [
  {
    id: 'faq-1',
    question: 'What are the best apples to use for apple cake?',
    answer:
      'The best apples for apple cake are firm varieties that hold their shape during baking and provide a pleasant balance of sweetness and tartness. Granny Smith apples are a good choice because their tart flavour balances the sweetness of the cake. Honeycrisp, Braeburn and Pink Lady apples can also work well because they offer natural sweetness and a firm texture. Choose fresh apples without bruises or soft spots. For this recipe, use the apple variety recommended in the ingredient instructions, and cut the apples into evenly sized pieces so they bake consistently.',
  },
  {
    id: 'faq-2',
    question: 'How do you make an easy apple cake from scratch?',
    answer:
      'To make an easy apple cake from scratch, first wash, peel if required, core and chop the fresh apples. Prepare a round cake pan and preheat the oven to the specified temperature. Measure the flour, baking powder and other dry ingredients. Prepare the wet mixture by creaming butter and sugar if the formula uses butter, then add the eggs and vanilla. Combine the wet and dry ingredients in the correct stages, adding milk or buttermilk as specified. Gently fold in the prepared apples, transfer the batter to the pan and level the surface. Bake until the centre is fully set and a toothpick comes out without wet batter. Cool the cake before slicing or decorating. Follow the exact quantities and instructions in the main recipe for the best result.',
  },
  {
    id: 'faq-3',
    question: 'Can you use fresh apples in apple cake?',
    answer:
      'Yes, fresh apples are ideal for homemade apple cake. They add natural fruity flavour, moisture and soft pieces of fruit throughout the cake. Choose firm, fresh apples and wash them thoroughly before preparation. Peel them if the recipe calls for peeled apples; otherwise, the skin may be left on when suitable for the desired texture. Remove the core and seeds, then cut the apples into evenly sized pieces. Avoid using bruised, spoiled or excessively soft apples. Measure the prepared apples accurately because adding too much fruit can make the cake dense or soggy.',
  },
  {
    id: 'faq-4',
    question: 'Should you peel apples before adding them to cake?',
    answer:
      'Peeling apples before adding them to cake is optional and depends on the recipe and your preferred texture. Peeled apples give the cake a softer, more uniform texture because the skin does not remain noticeable after baking. Leaving the skin on can add colour, texture and some extra fibre, especially when the skin is thin and tender. For a smooth, soft apple cake, peeling is usually a good choice. If you keep the skin on, wash and dry the apples thoroughly and cut them into small, even pieces.',
  },
  {
    id: 'faq-5',
    question: 'How do you keep apple cake moist and soft?',
    answer:
      'To keep apple cake moist and soft, use the correct balance of flour, fat, sugar, liquid and fresh apples. Measure flour accurately instead of adding too much, and avoid overmixing after the flour is incorporated. Use fresh apples that are firm and flavourful, but do not add more fruit or liquid than the recipe requires. Bake at the recommended temperature and begin checking doneness within the suggested baking-time range. Overbaking can dry out the crumb. Allow the cake to cool properly and store it in an airtight container. If it contains perishable frosting or filling, refrigerate it according to safe food-storage guidance.',
  },
  {
    id: 'faq-6',
    question: 'Why did my apple cake turn out soggy?',
    answer:
      'Apple cake can turn soggy when too much moisture enters the batter or when the centre is not fully baked. Common causes include adding too many apples, using very juicy or overripe fruit, cutting large pieces, adding extra liquid, measuring flour inaccurately or removing the cake from the oven too early. To prevent this, use the quantity of apples specified in the recipe, prepare them as instructed and avoid adding unmeasured juice. Make sure the oven is properly preheated and test the centre of the cake with a toothpick or cake tester. If wet batter is still attached, continue baking and check again after a short interval.',
  },
  {
    id: 'faq-7',
    question: 'Can you make apple cake without a mixer?',
    answer:
      'Yes, you can make apple cake without an electric mixer. A sturdy whisk, wooden spoon or silicone spatula can work for many homemade apple cake formulas. If the recipe uses softened butter and sugar, beat them together by hand until the mixture looks lighter and creamy; this may take more effort than using an electric mixer. Add the eggs gradually and mix until incorporated. When adding the flour, use a spatula or spoon and mix gently just until combined. Avoid overmixing, because excessive mixing can make the cake dense or tough.',
  },
  {
    id: 'faq-8',
    question: 'How do you know when apple cake is fully baked?',
    answer:
      'Apple cake is generally fully baked when the centre is set, the top looks baked and a toothpick inserted into a cake section without a large apple piece comes out clean or with a few moist crumbs. It should not have wet raw batter attached. The edges may begin to pull slightly away from the pan. Since apple pieces naturally contain moisture, avoid testing directly through a large piece of fruit. Use the recommended baking-time range as a guide, but rely on the centre’s doneness rather than the timer alone. If the centre is still wet, continue baking and check again.',
  },
  {
    id: 'faq-9',
    question: 'How should you store homemade apple cake?',
    answer:
      'Allow homemade apple cake to cool completely before storing it. A plain cake without perishable frosting can be kept in an airtight container for a short period at room temperature when the environment and food-safety conditions are suitable. Refrigerate it when the recipe contains cream, custard, cream cheese frosting or other perishable ingredients. Keep the cake covered to prevent it from drying out or absorbing refrigerator odours. For longer storage, wrap individual slices or the whole cake securely and freeze in a suitable airtight container. Always check for mould, unusual odours or other signs of spoilage and discard cake that appears unsafe to eat.',
  },
  {
    id: 'faq-10',
    question: 'Can you freeze apple cake for later?',
    answer:
      'Yes, homemade apple cake can generally be frozen for later. First allow the cake to cool completely. You can freeze the whole unfrosted cake or cut it into individual portions. Wrap each portion securely in food-safe wrapping, then place it in a freezer-safe airtight container or bag. Label the package with the date. When ready to serve, thaw the cake safely in the refrigerator or according to the needs of the recipe. If the cake has cream-based frosting, custard or delicate decoration, check whether those ingredients are suitable for freezing because their texture may change.',
  },
];

export interface EasyAppleRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
}

// Verified real published CRAVE & COOK recipes prioritized by Fruit Cakes, spiced cake, Vanilla & Citrus
export const EASY_APPLE_RELATED: EasyAppleRelatedRecipe[] = [
  {
    title: 'Easy Blueberry Cake Recipe – Moist, Homemade Cake with Fresh Blueberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake',
    image: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Soft single-round homemade blueberry cake studded with evenly suspended fresh blueberries and light powdered sugar.',
    timeLabel: '1 hr 4 mins',
  },
  {
    title: 'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Moist single-round homemade orange fruit cake scented with fresh orange zest, juice, and glossy orange glaze.',
    timeLabel: '1 hr 7 mins',
  },
  {
    title: 'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Two soft round strawberry layers made with real reduced strawberry puree and silky homemade strawberry buttercream.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Best Homemade Carrot Cake Recipe – Super Moist, Soft & Delicious',
    path: '/recipes/category/cakes-baking/carrot-cakes/best-homemade-carrot-cake',
    image: '/src/assets/images/carrot_cake_hero_1798135098672.jpg',
    categoryLabel: 'Carrot Cakes',
    summary:
      'Plush cinnamon-spiced homemade carrot cake layers with freshly grated carrots and smooth cream cheese frosting.',
    timeLabel: '57 mins active + bake',
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy & Homemade Classic',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary:
      'Everyday soft homemade vanilla cake with a tender golden crumb and warm pure vanilla flavour.',
    timeLabel: '50 mins',
  },
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary:
      'Tender homemade citrus loaf cake scented with fresh lemon zest and finished with crisp-sweet lemon drizzle.',
    timeLabel: '1 hr 5 mins',
  },
];

// Ingredient-specific baking density values (grams per US cup of 240 ml) — Part 8
export interface EasyAppleConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const EASY_APPLE_CONVERTER_INGREDIENTS: EasyAppleConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-Purpose Flour (spooned & leveled)',
    gramsPerCup: 128,
    note: '220 g ≈ 1¾ cups',
  },
  {
    id: 'cake-flour',
    label: 'Cake Flour (sifted)',
    gramsPerCup: 114,
    note: 'Lighter density than all-purpose flour',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    note: '170 g ≈ ¾ cup + 2 tbsp',
  },
  {
    id: 'brown-sugar',
    label: 'Packed Light / Dark Brown Sugar',
    gramsPerCup: 213,
    note: 'Firmly packed US cup',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (sifted)',
    gramsPerCup: 120,
    note: '15 g ≈ 2 tbsp',
  },
  {
    id: 'unsalted-butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    note: '115 g = ½ cup (1 standard stick)',
  },
  {
    id: 'whole-milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    note: '100 ml ≈ scant ½ cup',
  },
  {
    id: 'buttermilk',
    label: 'Buttermilk',
    gramsPerCup: 245,
    note: '100 ml ≈ scant ½ cup',
  },
  {
    id: 'vegetable-oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 218,
    note: 'Lighter density than milk or water',
  },
  {
    id: 'chopped-apples',
    label: 'Chopped Fresh Apples (1 cm cubes)',
    gramsPerCup: 125,
    note: '220 g ≈ 1¾ cups diced cubes',
  },
  {
    id: 'grated-apples',
    label: 'Grated Fresh Apples (lightly packed)',
    gramsPerCup: 140,
    note: 'Heavier per cup than chopped cubes',
  },
  {
    id: 'ground-cinnamon',
    label: 'Ground Cinnamon',
    gramsPerCup: 125,
    note: '2.5 g ≈ 1 tsp (1.3 g ≈ ½ tsp)',
  },
];

export interface EasyAppleNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// Estimated totals calculated from actual recipe ingredients (10 slices incl. optional 15 g powdered sugar dusting)
export const EASY_APPLE_BASE_NUTRITION_10_SLICES: EasyAppleNutritionTotals = {
  calories: 2720,
  proteinG: 40.5,
  carbsG: 401.0,
  fatG: 108.7,
  saturatedFatG: 64.5,
  fibreG: 11.5,
  sugarG: 220.6,
  sodiumMg: 2023,
};

export function calculateEasyAppleNutrition(servings: number): {
  perServing: EasyAppleNutritionTotals;
  selectedTotal: EasyAppleNutritionTotals;
} {
  const safeServings = Math.max(1, Math.min(20, Math.round(servings)));
  const base = EASY_APPLE_META.baseServings;
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const perServing: EasyAppleNutritionTotals = {
    calories: Math.round(EASY_APPLE_BASE_NUTRITION_10_SLICES.calories / base),
    proteinG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.proteinG / base),
    carbsG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.carbsG / base),
    fatG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.fatG / base),
    saturatedFatG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.saturatedFatG / base),
    fibreG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.fibreG / base),
    sugarG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.sugarG / base),
    sodiumMg: Math.round(EASY_APPLE_BASE_NUTRITION_10_SLICES.sodiumMg / base),
  };

  const scale = safeServings / base;
  const selectedTotal: EasyAppleNutritionTotals = {
    calories: Math.round(EASY_APPLE_BASE_NUTRITION_10_SLICES.calories * scale),
    proteinG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.proteinG * scale),
    carbsG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.carbsG * scale),
    fatG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.fatG * scale),
    saturatedFatG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.saturatedFatG * scale),
    fibreG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.fibreG * scale),
    sugarG: round1(EASY_APPLE_BASE_NUTRITION_10_SLICES.sugarG * scale),
    sodiumMg: Math.round(EASY_APPLE_BASE_NUTRITION_10_SLICES.sodiumMg * scale),
  };

  return {perServing, selectedTotal};
}

export function formatAppleFraction(value: number): string {
  if (value <= 0) return '0';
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
    [1, '1'],
  ];

  let bestLabel = '';
  let minDiff = Infinity;
  for (const [dec, label] of fractions) {
    const diff = Math.abs(rem - dec);
    if (diff < minDiff) {
      minDiff = diff;
      bestLabel = label;
    }
  }

  if (bestLabel === '1') return String(whole + 1);
  if (!bestLabel) return whole > 0 ? String(whole) : value.toFixed(2).replace(/\.?0+$/, '');
  return whole > 0 ? `${whole} ${bestLabel}` : bestLabel;
}

export function formatScaledAppleQuantity(
  ing: EasyAppleIngredient,
  servings: number,
): string {
  const scale = servings / EASY_APPLE_META.baseServings;

  if (ing.metricUnit === 'large') {
    const scaledEggs = ing.metricAmount * scale;
    const roundedEggs = Math.max(0.5, Math.round(scaledEggs * 2) / 2);
    return `${formatAppleFraction(roundedEggs)} large`;
  }

  const scaledMetric = ing.metricAmount * scale;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : (Math.round(scaledMetric * 10) / 10).toString();

  if (ing.cupAmount && ing.cupUnit) {
    const scaledCup = ing.cupAmount * scale;
    const cupText = formatAppleFraction(scaledCup);
    let unitLabel: string = ing.cupUnit;
    if (ing.cupUnit === 'cups' || ing.cupUnit === 'cup') {
      unitLabel = scaledCup > 1.05 ? 'cups' : 'cup';
    }
    return `${formattedMetric} ${ing.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ing.metricUnit}`;
}
