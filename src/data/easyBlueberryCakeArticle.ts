export const EASY_BLUEBERRY_SLUG = 'easy-blueberry-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const EASY_BLUEBERRY_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake';

export const EASY_BLUEBERRY_IMAGES = {
  // Dedicated separate single-round hero photograph — NEVER reused in ingredients or any step
  hero: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 2)
  ingredients: '/src/assets/images/easy-blueberry-cake-ingredients.webp',
  // Complete 29 unique chronological step photographs (Steps 1–29)
  step01: '/src/assets/images/easy-blueberry-cake-step-01.webp',
  step02: '/src/assets/images/easy-blueberry-cake-step-02.webp',
  step03: '/src/assets/images/easy-blueberry-cake-step-03.webp',
  step04: '/src/assets/images/easy-blueberry-cake-step-04.webp',
  step05: '/src/assets/images/easy-blueberry-cake-step-05.webp',
  step06: '/src/assets/images/easy-blueberry-cake-step-06.webp',
  step07: '/src/assets/images/easy-blueberry-cake-step-07.webp',
  step08: '/src/assets/images/easy-blueberry-cake-step-08.webp',
  step09: '/src/assets/images/easy-blueberry-cake-step-09.webp',
  step10: '/src/assets/images/easy-blueberry-cake-step-10.webp',
  step11: '/src/assets/images/easy-blueberry-cake-step-11.webp',
  step12: '/src/assets/images/easy-blueberry-cake-step-12.webp',
  step13: '/src/assets/images/easy-blueberry-cake-step-13.webp',
  step14: '/src/assets/images/easy-blueberry-cake-step-14.webp',
  step15: '/src/assets/images/easy-blueberry-cake-step-15.webp',
  step16: '/src/assets/images/easy-blueberry-cake-step-16.webp',
  step17: '/src/assets/images/easy-blueberry-cake-step-17.webp',
  step18: '/src/assets/images/easy-blueberry-cake-step-18.webp',
  step19: '/src/assets/images/easy-blueberry-cake-step-19.webp',
  step20: '/src/assets/images/easy-blueberry-cake-step-20.webp',
  step21: '/src/assets/images/easy-blueberry-cake-step-21.webp',
  step22: '/src/assets/images/easy-blueberry-cake-step-22.webp',
  step23: '/src/assets/images/easy-blueberry-cake-step-23.webp',
  step24: '/src/assets/images/easy-blueberry-cake-step-24.webp',
  step25: '/src/assets/images/easy-blueberry-cake-step-25.webp',
  step26: '/src/assets/images/easy-blueberry-cake-step-26.webp',
  step27: '/src/assets/images/easy-blueberry-cake-step-27.webp',
  step28: '/src/assets/images/easy-blueberry-cake-step-28.webp',
  step29: '/src/assets/images/easy-blueberry-cake-step-29.webp',
} as const;

export const EASY_BLUEBERRY_META = {
  title: 'Easy Blueberry Cake Recipe – Moist, Homemade Cake with Fresh Blueberries',
  seoTitle:
    'Easy Blueberry Cake Recipe – Moist, Homemade Cake with Fresh Blueberries | CRAVE & COOK',
  metaDescription:
    'Bake an easy homemade blueberry cake from scratch with fresh blueberries, softened butter, vanilla, and milk in one 8-inch round pan. Includes 29 step photos, serving & nutrition calculators, converter, and 10 FAQs.',
  shortSummary:
    'A soft, tender single-round homemade blueberry cake filled with evenly suspended fresh blueberries, gentle pure vanilla sweetness, and a light powdered sugar finish.',
  primaryKeyword: 'Easy Blueberry Cake Recipe',
  secondaryKeywords: [
    'Blueberry Cake Recipe',
    'Homemade Blueberry Cake',
    'Fresh Blueberry Cake',
    'Moist Blueberry Cake',
    'Easy Homemade Cake',
    'Blueberry Cake from Scratch',
    'Blueberry Cake with Fresh Blueberries',
    'Soft and Fluffy Blueberry Cake',
    'Simple Blueberry Cake Recipe',
    'Fresh Fruit Cake Recipe',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 20,
  cookMinutes: 44,
  coolMinutes: 40,
  totalMinutes: 64,
  totalWithCoolingLabel: '1 hr 4 mins active + bake (approx. 1 hr 44 mins with cooling)',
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
    'Single round homemade Easy Blueberry Cake lightly dusted with powdered sugar and topped with fresh blueberries and mint leaves on a white pedestal cake stand beside a plated slice revealing a soft golden crumb packed with juicy blueberries',
  ingredientsAlt:
    'Overhead arrangement of measured Easy Blueberry Cake ingredients in glass bowls on marble including flour, sugar, butter, eggs, milk pitcher, fresh blueberries, baking powder, salt, vanilla extract, and powdered sugar',
  tags: ['Fresh Blueberries', 'Fruit Cakes', 'Single Round Cake', 'Easy Homemade', 'Scratch Baking'],
} as const;

export interface EasyBlueberryQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump options (Part 5)
export const EASY_BLUEBERRY_QUICK_JUMP: EasyBlueberryQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type EasyBlueberryIngredientGroup = 'Blueberry Cake Ingredients' | 'Optional Decoration';

export interface EasyBlueberryIngredient {
  id: string;
  group: EasyBlueberryIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const EASY_BLUEBERRY_INGREDIENTS: EasyBlueberryIngredient[] = [
  // Group 1 — Blueberry Cake Ingredients
  {
    id: 'all-purpose-flour',
    group: 'Blueberry Cake Ingredients',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 225,
    metricUnit: 'g',
    cupAmount: 1.75,
    cupUnit: 'cups',
    note: 'Use 215 g for the dry sift and reserve 10 g (about 1 tbsp) to lightly coat the dry blueberries before folding',
    schemaLine: '225 g (1 3/4 cups) all-purpose flour (reserve 1 tablespoon to lightly dust blueberries)',
  },
  {
    id: 'baking-powder',
    group: 'Blueberry Cake Ingredients',
    name: 'Baking powder',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Use fresh double-acting baking powder so the single round cake rises tall, soft, and evenly domed',
    schemaLine: '8 g (2 teaspoons) baking powder',
  },
  {
    id: 'salt',
    group: 'Blueberry Cake Ingredients',
    name: 'Fine sea salt',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Balances sweetness and highlights the fresh natural blueberry flavour',
    schemaLine: '2.5 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'unsalted-butter',
    group: 'Blueberry Cake Ingredients',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 115,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: '1 standard stick; soft enough to indent gently with a fingertip (18–20°C), never melted',
    schemaLine: '115 g (1/2 cup) unsalted butter, softened to room temperature',
  },
  {
    id: 'granulated-sugar',
    group: 'Blueberry Cake Ingredients',
    name: 'Granulated white sugar',
    metricAmount: 175,
    metricUnit: 'g',
    cupAmount: 0.875,
    cupUnit: 'cup',
    note: 'About ¾ cup + 2 tbsp; creams with butter to trap air for a tender, fluffy crumb',
    schemaLine: '175 g (3/4 cup plus 2 tablespoons) granulated white sugar',
  },
  {
    id: 'large-eggs',
    group: 'Blueberry Cake Ingredients',
    name: 'Large eggs, room temperature',
    metricAmount: 2,
    metricUnit: 'large',
    note: 'Approximately 100 g total; added one at a time for clean structure and smooth emulsion',
    schemaLine: '2 large eggs, room temperature',
  },
  {
    id: 'vanilla-extract',
    group: 'Blueberry Cake Ingredients',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Adds warm bakery aroma that complements sweet-tart fresh blueberries',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract',
  },
  {
    id: 'whole-milk',
    group: 'Blueberry Cake Ingredients',
    name: 'Whole milk or buttermilk, room temperature',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: 'Keeps the crumb moist yet thick enough to help hold the blueberries suspended',
    schemaLine: '120 ml (1/2 cup) whole milk or buttermilk, room temperature',
  },
  {
    id: 'fresh-blueberries',
    group: 'Blueberry Cake Ingredients',
    name: 'Fresh ripe blueberries, washed and thoroughly dried',
    metricAmount: 220,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'cups',
    note: 'Divide into 180 g (1¼ cups) to fold into the batter and 40 g (¼ cup) reserved to dot neatly over the top',
    schemaLine: '220 g (1 1/2 cups) fresh ripe blueberries, washed and patted dry (180 g for batter, 40 g for top)',
  },

  // Group 2 — Optional Decoration
  {
    id: 'powdered-sugar',
    group: 'Optional Decoration',
    name: 'Powdered sugar (icing / confectioners’ sugar)',
    metricAmount: 15,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Optional—lightly dusted through a small fine sieve over the completely cooled cake',
    schemaLine: '15 g (2 tablespoons) powdered sugar for light dusting (optional)',
  },
  {
    id: 'garnish-blueberries',
    group: 'Optional Decoration',
    name: 'Extra fresh blueberries (for serving garnish)',
    metricAmount: 45,
    metricUnit: 'g',
    cupAmount: 0.333,
    cupUnit: 'cup',
    note: 'Optional—arranged in a neat cluster at the centre of the dusted cake just before slicing',
    schemaLine: '45 g (1/3 cup) extra fresh blueberries for garnish (optional)',
  },
];

// Concise Essential Kitchen Equipment list (exact 10 tools requested in Part 10)
export interface EasyBlueberryEquipmentItem {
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
    | 'rack'
    | 'oven'
    | 'tester';
}

export const EASY_BLUEBERRY_EQUIPMENT: EasyBlueberryEquipmentItem[] = [
  {
    name: 'Round Cake Pan (8-inch / 20 cm)',
    purpose: 'Bakes one tall, even single-layer round blueberry cake.',
    iconKey: 'pan',
  },
  {
    name: 'Mixing Bowls',
    purpose: 'Separates sifted dry ingredients, creamed wet batter, and blueberries.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Ensures accurate flour, sugar, butter, and berry weights.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Measures baking powder, fine salt, and pure vanilla accurately.',
    iconKey: 'spoons',
  },
  {
    name: 'Whisk or Electric Mixer',
    purpose: 'Creams butter and sugar light and emulsifies eggs smoothly.',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Sifts dry ingredients cleanly and dusts optional powdered sugar.',
    iconKey: 'sieve',
  },
  {
    name: 'Rubber / Silicone Spatula',
    purpose: 'Folds blueberries gently and levels the batter without overmixing.',
    iconKey: 'spatula',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Circulates air underneath so the baked cake cools without trapping steam.',
    iconKey: 'rack',
  },
  {
    name: 'Preheated Oven (180°C / 350°F)',
    purpose: 'Provides steady, even heat for a soft crumb and golden crust.',
    iconKey: 'oven',
  },
  {
    name: 'Toothpick or Cake Tester',
    purpose: 'Confirms the centre of the blueberry cake is fully baked.',
    iconKey: 'tester',
  },
];

export interface EasyBlueberryStep {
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

// Complete 29-step chronological sequence mapped 1:1 to 29 unique text-free photographs
export const EASY_BLUEBERRY_STEPS: EasyBlueberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Finished Cake Preview',
    title: 'Easy Blueberry Cake: Finished Cake Preview',
    instruction:
      'Take a quick look at what you are making before you start: one gently domed 8-inch round golden homemade blueberry cake lightly dusted with powdered sugar and topped with fresh blueberries, cutting cleanly into soft, tender slices studded evenly with juicy berries.',
    isPreview: true,
    image: EASY_BLUEBERRY_IMAGES.step01,
    imageAlt: 'Finished single round homemade Easy Blueberry Cake lightly dusted with powdered sugar and fresh blueberries on a white plate with one sliced wedge',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Gather and Measure the Ingredients',
    instruction:
      'Set out and weigh every ingredient before mixing: 225 g all-purpose flour (keeping 10 g / 1 tablespoon aside to coat the berries), 8 g baking powder, 2.5 g fine sea salt, 115 g softened unsalted butter, 175 g granulated white sugar, 2 room-temperature large eggs, 10 ml pure vanilla extract, 120 ml room-temperature whole milk or buttermilk, and 220 g fresh ripe blueberries (plus optional powdered sugar and garnish berries for finishing).',
    tip: 'Bring butter, eggs, and milk to room temperature (about 30 minutes on the counter) so the batter emulsifies cleanly without curdling.',
    durationHint: '5 mins',
    image: EASY_BLUEBERRY_IMAGES.step02,
    imageAlt: 'All measured Easy Blueberry Cake ingredients arranged neatly in separate clear glass bowls on a marble countertop',
  },
  {
    stepNumber: 3,
    stageLabel: 'Pan Prep',
    title: 'Prepare the Round Cake Pan',
    instruction:
      'Brush the base and inner sides of ONE 8-inch (20 cm) round cake pan evenly with a thin coat of butter, then press a fitted round circle of parchment (baking) paper flat onto the bottom so the baked cake lifts out cleanly.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step03,
    imageAlt: 'One 8-inch round metal cake pan lightly greased with butter and lined on the base with a fitted parchment paper circle',
  },
  {
    stepNumber: 4,
    stageLabel: 'Berry Prep',
    title: 'Wash and Dry the Fresh Blueberries',
    instruction:
      'Rinse 220 g (1½ cups) fresh blueberries gently under cool running water in a mesh strainer, drain well, and roll them gently across clean white paper towels or a lint-free kitchen towel until completely dry.',
    tip: 'Removing surface water keeps excess moisture out of the crumb and helps prevent blueberries from sliding straight to the bottom.',
    durationHint: '3 mins',
    image: EASY_BLUEBERRY_IMAGES.step04,
    imageAlt: 'Fresh ripe blueberries being rinsed gently in a stainless mesh strainer and blotted dry on clean paper towels',
  },
  {
    stepNumber: 5,
    stageLabel: 'Berry Prep',
    title: 'Prepare the Blueberries',
    instruction:
      'Inspect the dried blueberries, picking out any stems or crushed soft berries. Divide the whole firm berries into two bowls: 180 g (1¼ cups) for folding into the cake batter and 40 g (¼ cup) reserved for dotting neatly across the top of the batter before baking.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step05,
    imageAlt: 'Clean dry fresh blueberries divided into a large glass bowl for the cake batter and a smaller glass bowl reserved for topping',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Mixture',
    title: 'Measure and Prepare the Dry Ingredients',
    instruction:
      'Measure 215 g of the all-purpose flour (leaving 10 g / 1 tablespoon aside for Step 14) on a digital kitchen scale, alongside 8 g (2 teaspoons) fresh baking powder and 2.5 g (½ teaspoon) fine sea salt using accurate measuring spoons.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step06,
    imageAlt: 'Weighing all-purpose flour in a glass bowl on a digital kitchen scale beside measured baking powder and salt in measuring spoons',
  },
  {
    stepNumber: 7,
    stageLabel: 'Dry Mixture',
    title: 'Sift the Dry Ingredients',
    instruction:
      'Position a fine-mesh stainless sieve over a medium mixing bowl and sift the 215 g flour, 8 g baking powder, and 2.5 g salt together. Sifting removes any hidden clumps and distributes the baking powder evenly for a uniform rise.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step07,
    imageAlt: 'Sifting all-purpose flour, baking powder, and salt through a fine-mesh sieve into a clear glass mixing bowl',
  },
  {
    stepNumber: 8,
    stageLabel: 'Creaming Base',
    title: 'Cream Butter and Sugar',
    instruction:
      'Place 115 g softened unsalted butter and 175 g granulated white sugar into a large mixing bowl. Beat on medium speed with an electric hand mixer (or briskly by hand) for 2–3 minutes until noticeably pale, creamy, and fluffy, scraping down the bowl sides once halfway.',
    durationHint: '3 mins',
    image: EASY_BLUEBERRY_IMAGES.step08,
    imageAlt: 'Electric hand mixer beaters creaming softened unsalted butter and granulated white sugar in a clear glass mixing bowl until pale and fluffy',
  },
  {
    stepNumber: 9,
    stageLabel: 'Adding Eggs',
    title: 'Add the Eggs',
    instruction:
      'Crack in the 2 room-temperature large eggs one at a time, beating well for 20–30 seconds after each egg until fully emulsified and smooth before adding the next.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step09,
    imageAlt: 'Adding room-temperature eggs into the creamed butter and sugar mixture in a clear glass bowl with electric beaters',
  },
  {
    stepNumber: 10,
    stageLabel: 'Aromatics',
    title: 'Add Vanilla Extract',
    instruction:
      'Pour 10 ml (2 teaspoons) pure vanilla extract into the fluffy butter-sugar-egg mixture and mix briefly until evenly perfumed.',
    durationHint: '30 secs',
    image: EASY_BLUEBERRY_IMAGES.step10,
    imageAlt: 'Pouring pure vanilla extract from a measuring spoon into the pale creamed egg and butter mixture in a glass bowl',
  },
  {
    stepNumber: 11,
    stageLabel: 'Wet Ingredients',
    title: 'Prepare the Wet Ingredients',
    instruction:
      'Measure 120 ml (½ cup) room-temperature whole milk (or buttermilk for a subtly tangy, extra-tender crumb) into a clear glass measuring jug so it is ready to alternate smoothly with the sifted dry ingredients.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step11,
    imageAlt: 'Measuring room-temperature milk cleanly in a clear glass measuring pitcher beside the mixing bowl',
  },
  {
    stepNumber: 12,
    stageLabel: 'Combining Batter',
    title: 'Combine Wet and Dry Ingredients',
    instruction:
      'Add roughly half of the sifted dry ingredients to the wet creamed bowl, fold gently a few times with a rubber spatula, pour in half the milk, then repeat with the remaining dry mixture and remaining milk.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step12,
    imageAlt: 'Incorporating sifted dry flour mixture and milk gradually into the creamed wet cake mixture with a pink silicone spatula',
  },
  {
    stepNumber: 13,
    stageLabel: 'Batter Check',
    title: 'Mix Until the Batter Is Smooth',
    instruction:
      'Fold gently just until the last streaks of dry flour disappear. The plain cake batter should be velvety, lump-free, and fairly thick—thick enough to hold a soft ribbon on the spatula rather than pouring watery. Stop immediately once smooth so the crumb stays tender.',
    tip: 'Overmixing develops gluten and makes homemade fruit cakes dense or chewy instead of soft and fluffy.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step13,
    imageAlt: 'Smooth, thick, velvety pale vanilla cake batter folded gently in a clear glass bowl with a pink silicone spatula',
  },
  {
    stepNumber: 14,
    stageLabel: 'Berry Coating',
    title: 'Prepare Blueberries for the Batter',
    instruction:
      'Sprinkle the reserved 10 g (1 tablespoon) of all-purpose flour over the 180 g dried batter blueberries in their bowl and toss very lightly so a whisper-thin dusting clings to the dry berry skins. This light coating helps grip the thick batter, though proper thick batter consistency does most of the suspending.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step14,
    imageAlt: 'Dry fresh blueberries lightly tossed with a fine dusting of all-purpose flour in a small clear glass bowl',
  },
  {
    stepNumber: 15,
    stageLabel: 'Folding Berries',
    title: 'Fold Blueberries into the Batter',
    instruction:
      'Add the lightly flour-dusted blueberries into the smooth vanilla batter and fold gently from the bottom up with your silicone spatula in 5–7 slow, sweeping turns so the berries stay whole and do not burst or streak the batter purple.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step15,
    imageAlt: 'Gently folding lightly flour-dusted fresh blueberries into the smooth cake batter using a pink silicone spatula',
  },
  {
    stepNumber: 16,
    stageLabel: 'Final Batter',
    title: 'Check the Final Batter',
    instruction:
      'Inspect the finished blueberry cake batter in the bowl: whole blueberries should be suspended evenly throughout the creamy pale batter without heavy pooling at the bottom or over-stirred purple streaks.',
    durationHint: '30 secs',
    image: EASY_BLUEBERRY_IMAGES.step16,
    imageAlt: 'Completed thick blueberry cake batter in a clear glass bowl showing whole fresh blueberries evenly distributed',
  },
  {
    stepNumber: 17,
    stageLabel: 'Panning',
    title: 'Pour Batter into the Cake Pan',
    instruction:
      'Use your silicone spatula to scrape all of the blueberry cake batter cleanly into your single prepared, parchment-lined 8-inch (20 cm) round cake pan.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step17,
    imageAlt: 'Pouring thick blueberry-studded cake batter from the clear glass bowl into the parchment-lined 8-inch round cake pan',
  },
  {
    stepNumber: 18,
    stageLabel: 'Panning',
    title: 'Level the Batter',
    instruction:
      'Spread the batter smoothly out to the pan edges with the back of your spatula so the top sits flat and even, then tap the pan lightly once on the countertop to settle any large trapped air pockets.',
    durationHint: '30 secs',
    image: EASY_BLUEBERRY_IMAGES.step18,
    imageAlt: 'Spreading and leveling the blueberry cake batter smoothly inside the single 8-inch round metal pan with a pink spatula',
  },
  {
    stepNumber: 19,
    stageLabel: 'Top Berries',
    title: 'Add Reserved Blueberries',
    instruction:
      'Scatter the reserved 40 g (¼ cup) whole fresh blueberries evenly across the surface of the leveled batter, pressing each berry just barely into the top so the finished golden crust bakes up visibly studded with fruit. (Optional—skip if you prefer all berries tucked inside the crumb.)',
    durationHint: '1 min',
    isOptional: true,
    image: EASY_BLUEBERRY_IMAGES.step19,
    imageAlt: 'Hand gently dotting reserved fresh whole blueberries evenly across the top of the leveled batter in the round cake pan',
  },
  {
    stepNumber: 20,
    stageLabel: 'Oven Prep',
    title: 'Prepare the Oven',
    instruction:
      'Confirm your oven is fully preheated to 180°C (160°C fan / 350°F) with a sturdy wire rack positioned in the middle of the oven cavity for balanced top-and-bottom heat.',
    durationHint: 'Preheat 15 mins',
    image: EASY_BLUEBERRY_IMAGES.step20,
    imageAlt: 'Clean modern home kitchen oven fully preheated with the wire rack positioned on the centre level',
  },
  {
    stepNumber: 21,
    stageLabel: 'Loading Oven',
    title: 'Place the Cake Pan in the Oven',
    instruction:
      'Using oven mitts for safety, set the filled single 8-inch round blueberry cake pan squarely in the centre of the preheated middle oven rack and close the door gently.',
    durationHint: '30 secs',
    image: EASY_BLUEBERRY_IMAGES.step21,
    imageAlt: 'Hands wearing quilted oven mitts placing the filled 8-inch round blueberry cake pan onto the centre rack of the warm oven',
  },
  {
    stepNumber: 22,
    stageLabel: 'Baking',
    title: 'Bake the Blueberry Cake',
    instruction:
      'Bake at 180°C (160°C fan / 350°F) for 40–48 minutes until the cake rises into a gentle golden dome, the edges begin to pull slightly from the pan rim, and the kitchen smells sweet and fruity. Keep the oven door closed for at least the first 32 minutes so the centre does not collapse.',
    tip: 'If the top browns quickly after 32 minutes while the centre is still setting, drape a loose tent of aluminium foil over the pan.',
    durationHint: '40–48 mins',
    image: EASY_BLUEBERRY_IMAGES.step22,
    imageAlt: 'Single 8-inch round blueberry cake baking and rising to a golden dome with dark berries visible on the centre oven rack',
  },
  {
    stepNumber: 23,
    stageLabel: 'Doneness Check',
    title: 'Check Cake Doneness',
    instruction:
      'Insert a clean wooden toothpick or thin cake tester straight into the centre of the cake (aiming into the crumb rather than straight into a juicy berry pocket). It is done when the tester emerges clean or with a few moist golden crumbs—never wet raw batter—and the top springs back lightly when tapped.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step23,
    imageAlt: 'Hand testing the centre of the freshly baked golden single round blueberry cake in its pan with a clean wooden toothpick',
  },
  {
    stepNumber: 24,
    stageLabel: 'Oven Removal',
    title: 'Remove the Baked Cake from the Oven',
    instruction:
      'Put on clean quilted oven mitts and carefully lift the hot round cake pan straight out of the oven, setting it onto a heatproof wire rack or trivet.',
    durationHint: '1 min',
    image: EASY_BLUEBERRY_IMAGES.step24,
    imageAlt: 'Hands wearing quilted oven mitts carefully lifting the freshly baked golden round blueberry cake pan from the oven',
  },
  {
    stepNumber: 25,
    stageLabel: 'Cooling',
    title: 'Cool the Cake in the Pan',
    instruction:
      'Let the blueberry cake rest undisturbed inside its 8-inch round pan on a wire rack for 10–12 minutes. This brief rest lets the delicate hot crumb firm up so it releases cleanly without breaking.',
    durationHint: '10–12 mins',
    image: EASY_BLUEBERRY_IMAGES.step25,
    imageAlt: 'Freshly baked golden round blueberry cake cooling undisturbed inside its silver round cake pan on a wire rack',
  },
  {
    stepNumber: 26,
    stageLabel: 'Cooling',
    title: 'Transfer the Cake to a Cooling Rack',
    instruction:
      'Slide a thin butter knife gently around the inside rim if needed, invert briefly onto a plate to peel away the parchment paper circle, and turn the cake right-side up onto a wire cooling rack. Cool completely to room temperature (about 30 minutes) before dusting with powdered sugar.',
    tip: 'Dusting powdered sugar onto a warm cake causes the sugar to melt into sticky damp spots—always cool fully first.',
    durationHint: '30 mins cool',
    image: EASY_BLUEBERRY_IMAGES.step26,
    imageAlt: 'Whole unmoulded golden single round blueberry cake cooling completely right-side up on a black wire cooling rack',
  },
  {
    stepNumber: 27,
    stageLabel: 'Optional Decoration',
    title: 'Prepare the Final Decoration',
    instruction:
      'If decorating, spoon 15 g (2 tablespoons) powdered sugar into a small fine-mesh sieve and rinse and pat dry 45 g (⅓ cup) extra fresh blueberries in a small bowl. (Optional—this cake is also delicious completely plain.)',
    durationHint: '2 mins',
    isOptional: true,
    image: EASY_BLUEBERRY_IMAGES.step27,
    imageAlt: 'Small fine-mesh stainless sieve filled with white powdered sugar next to a small clear glass bowl of fresh ripe blueberries',
  },
  {
    stepNumber: 28,
    stageLabel: 'Optional Decoration',
    title: 'Decorate the Blueberry Cake',
    instruction:
      'Transfer the completely cooled round blueberry cake to a serving plate. Hold the fine sieve several inches above the top and tap lightly to dust an even snowy veil of powdered sugar over the golden crust, then pile the fresh garnish blueberries neatly in the centre if using.',
    durationHint: '2 mins',
    isOptional: true,
    image: EASY_BLUEBERRY_IMAGES.step28,
    imageAlt: 'Hand gently tapping a small fine-mesh sieve to dust powdered sugar over the completely cooled round blueberry cake on a white plate',
  },
  {
    stepNumber: 29,
    stageLabel: 'Slice & Serve',
    title: 'Slice and Serve the Blueberry Cake',
    instruction:
      'Using a sharp serrated or chef’s knife, slice the single round blueberry cake into 10 generous wedges. Serve at room temperature alongside tea, coffee, lightly whipped cream, or plain yogurt to enjoy the soft vanilla crumb and juicy whole blueberries.',
    durationHint: '2 mins',
    image: EASY_BLUEBERRY_IMAGES.step29,
    imageAlt: 'Finished single round powdered-sugar-dusted blueberry cake being sliced neatly with a knife revealing a soft golden crumb packed with blueberries',
  },
];

// Concise, practical tips covering every Part 12 requirement
export const EASY_BLUEBERRY_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Choose firm, ripe fresh blueberries',
    detail: 'Plump, sweet-tart whole berries hold their shape during folding and bake into juicy pockets without turning mushy.',
  },
  {
    title: 'Dry blueberries completely after washing',
    detail: 'Blot rinsed berries thoroughly on clean paper towels—excess surface moisture thins the batter and encourages sinking.',
  },
  {
    title: 'Weigh flour accurately & respect liquid balance',
    detail: 'Use a digital kitchen scale (225 g total flour, 120 ml milk) so the batter stays thick enough to hold blueberries evenly suspended.',
  },
  {
    title: 'Use room-temperature butter, eggs & milk',
    detail: 'Matched temperatures create a smooth, aerated creamed base that bakes into a finer, softer crumb.',
  },
  {
    title: 'Avoid overmixing & fold berries gently',
    detail: 'Stop mixing as soon as dry flour streaks vanish, then fold lightly flour-dusted berries in 5–7 slow spatula turns so they stay whole.',
  },
  {
    title: 'Skip oversized or wet berries',
    detail: 'Very large, crushed, or watery berries sink more easily and bleed excess juice into the surrounding crumb.',
  },
  {
    title: 'Use fresh baking powder & preheat fully',
    detail: 'Fresh leavening plus a fully preheated 180°C (350°F) oven gives the single round cake a tall, tender rise.',
  },
  {
    title: 'Avoid early oven peeking & verify with a toothpick',
    detail: 'Keep the oven door closed for the first 32 minutes, test the centre crumb cleanly with a toothpick, and cool completely before dusting powdered sugar.',
  },
];

export const EASY_BLUEBERRY_STORAGE = {
  plainRoomTemp:
    'Because this cake is finished simply with powdered sugar (no perishable cream or cream cheese frosting), the completely cooled cake can be stored in a clean airtight container or cake dome at cool room temperature (18–22°C / 65–72°F) for 1–2 days for best soft texture. If your kitchen is warm or humid, refrigerate promptly.',
  creamOrFrostingRule:
    'If you top or fill this blueberry cake with perishable dairy ingredients—such as whipped cream, cream cheese frosting, or custard—refrigerate it promptly in a covered container within 2 hours of serving and never leave it out overnight.',
  refrigerator:
    'For longer holding or warm kitchens, store tightly covered in an airtight container in the refrigerator for up to 4–5 days (best eating quality is within the first 3–4 days). Let chilled slices sit at room temperature for 15–20 minutes before serving so the butter crumb softens.',
  freezer:
    'For best freezer quality, freeze the completely cooled cake unfrosted (without powdered sugar or fresh garnish berries). Wrap the whole cake or individual slices tightly in plastic wrap followed by aluminium foil or a freezer-safe airtight container, label with the date, and freeze for up to 2–3 months.',
  safeThawing:
    'Thaw wrapped slices or the whole cake safely overnight in the refrigerator, then bring gently to room temperature on the counter for 20–30 minutes before dusting fresh powdered sugar if desired.',
  spoilageSigns:
    'Always distinguish best eating quality from food safety: discard the cake immediately if you see visible mould, slimy moisture around the berries, sour or fermented smells, or an off flavour.',
};

export interface EasyBlueberryFaq {
  id: string;
  question: string;
  answer: string;
}

// EXACTLY 10 owner-specified Blueberry Cake FAQs (Part 15) — editable
export const EASY_BLUEBERRY_FAQS: EasyBlueberryFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make a blueberry cake from scratch?',
    answer:
      'To make a blueberry cake from scratch, first prepare a balanced cake batter using flour, butter, sugar, eggs, milk, baking powder, salt and vanilla. Wash and thoroughly dry the fresh blueberries. Cream the butter and sugar, add the eggs and vanilla, and incorporate the dry ingredients with the milk according to the recipe. Gently fold in the blueberries, transfer the batter to a prepared round cake pan and bake in a preheated oven until a toothpick inserted into the centre comes out clean or with a few moist crumbs. Allow the cake to cool before decorating and serving.',
  },
  {
    id: 'faq-2',
    question: 'Can you use frozen blueberries instead of fresh blueberries in cake?',
    answer:
      'Yes, frozen blueberries can be used in blueberry cake when fresh berries are unavailable. In many recipes, frozen blueberries can be folded directly into the batter without thawing. Keep them frozen until you are ready to use them, and fold gently to reduce colour streaking. Frozen berries may release more moisture than fresh ones, so avoid adding extra liquid to the batter. Follow the recipe’s specific instructions for the best texture.',
  },
  {
    id: 'faq-3',
    question: 'How do you stop blueberries from sinking in cake?',
    answer:
      'To help prevent blueberries from sinking, use a batter with the correct consistency, dry fresh blueberries thoroughly and avoid adding too many large or wet berries. You can lightly coat the berries with a small amount of flour if suitable for your recipe, although this does not guarantee that they will stay suspended. Fold the blueberries gently into the batter and distribute them evenly before baking.',
  },
  {
    id: 'faq-4',
    question: 'What is the best way to keep blueberry cake moist?',
    answer:
      'The best way to keep blueberry cake moist is to use accurately measured ingredients, maintain the correct balance of fat and liquid, and avoid overbaking. Use room-temperature ingredients when the formula calls for them, mix the batter only until combined and check the cake for doneness at the recommended time. Once cooled, store the cake in an airtight container. Refrigerate cakes containing perishable cream or dairy-based frosting.',
  },
  {
    id: 'faq-5',
    question: 'How long does homemade blueberry cake last?',
    answer:
      'The storage time depends on the ingredients and toppings. A plain blueberry cake may be kept in an airtight container at room temperature for a short period when the environment and food-safety conditions are suitable. A cake with cream, cream cheese frosting or other perishable fillings should be refrigerated promptly. For longer storage, wrap the cooled cake well and freeze it. Always follow safe food-storage guidance and discard cake showing signs of spoilage.',
  },
  {
    id: 'faq-6',
    question: 'Can you make blueberry cake without eggs?',
    answer:
      'Yes, an eggless blueberry cake is possible, but the recipe needs an appropriate egg-free formula. Ingredients such as plain yogurt, buttermilk, applesauce or a commercial egg replacer may be suitable depending on the recipe. These ingredients behave differently, so they cannot always replace eggs in equal quantities. For the best result, use a formula specifically developed for eggless blueberry cake rather than simply removing the eggs from this standard recipe.',
  },
  {
    id: 'faq-7',
    question: 'What frosting goes best with blueberry cake?',
    answer:
      'Blueberry cake pairs well with cream cheese frosting, vanilla buttercream and lightly sweetened whipped cream. Cream cheese frosting adds a pleasant tang that complements the fruity blueberry flavour, while vanilla buttercream gives a smooth, sweet finish. Whipped cream offers a lighter option but requires appropriate refrigeration. Choose a frosting that suits the cake’s sweetness and the way it will be stored.',
  },
  {
    id: 'faq-8',
    question: 'Can you use frozen blueberries without thawing them?',
    answer:
      'Yes, frozen blueberries can often be added directly to cake batter without thawing. Keep them frozen until needed, measure the amount required and fold them into the batter gently. This can help reduce excess juice spreading through the mixture. Avoid overmixing, as the berries may release colour and create purple streaks. Follow the recipe’s instructions because some formulas may require a different preparation method.',
  },
  {
    id: 'faq-9',
    question: 'How do you know when blueberry cake is fully baked?',
    answer:
      'Blueberry cake is generally ready when the centre is set, the top looks lightly golden and a toothpick inserted into the centre comes out clean or with a few moist crumbs. It should not have wet raw batter attached. The cake may also begin to pull slightly away from the pan’s sides. Baking time varies with pan size and oven performance, so use the doneness signs rather than relying only on the timer.',
  },
  {
    id: 'faq-10',
    question: 'Can you freeze homemade blueberry cake?',
    answer:
      'Yes, homemade blueberry cake can be frozen. Allow it to cool completely, then wrap individual slices or the whole unfrosted cake securely in food-safe wrapping and place it in an airtight freezer-safe container. Label it with the date. Thaw it safely in the refrigerator or according to the needs of the recipe. If the cake has a delicate cream-based frosting or fresh fruit decoration, check whether those ingredients are suitable for freezing because their texture may change.',
  },
];

export interface EasyBlueberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
}

// Verified real published CRAVE & COOK recipes prioritized by Fruit Cakes, Blueberry, Strawberry, Lemon, Vanilla
export const EASY_BLUEBERRY_RELATED: EasyBlueberryRelatedRecipe[] = [
  {
    title: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe',
    image: '/src/assets/images/lemon-blueberry-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Fluffy lemon cake layers studded with juicy blueberries and balanced with tangy cream cheese frosting.',
    timeLabel: '55 mins active + bake',
  },
  {
    title: 'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    summary: 'Two soft round strawberry layers made with real reduced puree and silky homemade strawberry buttercream.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    summary: 'Soft single-round homemade orange fruit cake perfumed with fresh orange zest, juice, and glossy orange glaze.',
    timeLabel: '1 hr 7 mins',
  },
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Tender homemade citrus loaf cake scented with fresh lemon zest and finished with sweet-tart lemon drizzle.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Moist & Zesty Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Soft, fragrant egg-free lemon yogurt cake finished with a simple glossy fresh lemon glaze.',
    timeLabel: '50 mins',
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy & Homemade Classic',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary: 'Everyday soft homemade vanilla cake with a delicate crumb and warm pure vanilla aroma.',
    timeLabel: '50 mins',
  },
];

// Ingredient-specific baking density values (grams per US cup of 240 ml) — Part 8
export interface EasyBlueberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const EASY_BLUEBERRY_CONVERTER_INGREDIENTS: EasyBlueberryConverterIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & leveled)', gramsPerCup: 128, note: '225 g ≈ 1¾ cups'},
  {id: 'cake-flour', label: 'Cake Flour (sifted)', gramsPerCup: 114, note: 'Lighter than all-purpose flour'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: '175 g ≈ ¾ cup + 2 tbsp'},
  {id: 'brown-sugar', label: 'Packed Light/Dark Brown Sugar', gramsPerCup: 213, note: 'Firmly packed US cup'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '115 g = ½ cup (1 stick)'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: '120 ml = ½ cup'},
  {id: 'buttermilk', label: 'Buttermilk', gramsPerCup: 245, note: '120 ml = ½ cup'},
  {id: 'vegetable-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: 'Lighter density than milk'},
  {id: 'fresh-blueberries', label: 'Fresh Whole Blueberries', gramsPerCup: 148, note: '220 g ≈ 1½ cups'},
  {id: 'blueberry-puree', label: 'Blueberry Puree (smooth)', gramsPerCup: 240, note: 'Similar density to fruit puree'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar (sifted)', gramsPerCup: 120, note: '15 g ≈ 2 tbsp'},
];

export interface EasyBlueberryNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// Estimated totals from actual recipe ingredients (10 slices incl. optional 15 g powdered sugar & 45 g garnish berries)
export const EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES: EasyBlueberryNutritionTotals = {
  calories: 2846,
  proteinG: 43.2,
  carbsG: 416.8,
  fatG: 112.4,
  saturatedFatG: 65.1,
  fibreG: 13.6,
  sugarG: 224.5,
  sodiumMg: 2018,
};

export function calculateEasyBlueberryNutrition(servings: number): {
  perServing: EasyBlueberryNutritionTotals;
  selectedTotal: EasyBlueberryNutritionTotals;
} {
  const safeServings = Math.max(1, Math.min(20, Math.round(servings)));
  const base = EASY_BLUEBERRY_META.baseServings;
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const perServing: EasyBlueberryNutritionTotals = {
    calories: Math.round(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.calories / base),
    proteinG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.proteinG / base),
    carbsG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.carbsG / base),
    fatG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.fatG / base),
    saturatedFatG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.saturatedFatG / base),
    fibreG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.fibreG / base),
    sugarG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.sugarG / base),
    sodiumMg: Math.round(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.sodiumMg / base),
  };

  const scale = safeServings / base;
  const selectedTotal: EasyBlueberryNutritionTotals = {
    calories: Math.round(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.calories * scale),
    proteinG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.proteinG * scale),
    carbsG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.carbsG * scale),
    fatG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.fatG * scale),
    saturatedFatG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.saturatedFatG * scale),
    fibreG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.fibreG * scale),
    sugarG: round1(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.sugarG * scale),
    sodiumMg: Math.round(EASY_BLUEBERRY_BASE_NUTRITION_10_SLICES.sodiumMg * scale),
  };

  return {perServing, selectedTotal};
}

export function formatBlueberryFraction(value: number): string {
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

export function formatScaledBlueberryQuantity(
  ing: EasyBlueberryIngredient,
  servings: number,
): string {
  const scale = servings / EASY_BLUEBERRY_META.baseServings;

  if (ing.metricUnit === 'large') {
    const scaledEggs = ing.metricAmount * scale;
    const roundedEggs = Math.max(0.5, Math.round(scaledEggs * 2) / 2);
    return `${formatBlueberryFraction(roundedEggs)} large`;
  }

  const scaledMetric = ing.metricAmount * scale;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : (Math.round(scaledMetric * 10) / 10).toString();

  if (ing.cupAmount && ing.cupUnit) {
    const scaledCup = ing.cupAmount * scale;
    const cupText = formatBlueberryFraction(scaledCup);
    let unitLabel: string = ing.cupUnit;
    if (ing.cupUnit === 'cups' || ing.cupUnit === 'cup') {
      unitLabel = scaledCup > 1.05 ? 'cups' : 'cup';
    }
    return `${formattedMetric} ${ing.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ing.metricUnit}`;
}
