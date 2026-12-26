export const ORANGE_FRUIT_SLUG = 'orange-fruit-cake';

// Reuses the existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const ORANGE_FRUIT_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake';

export const ORANGE_FRUIT_IMAGES = {
  // Dedicated separate single-round hero photograph — NEVER used as a step image
  hero: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
  // Exact 29 clean text-free step photographs extracted 1:1 from the 29-panel collage (Steps 1–29)
  step01: '/src/assets/images/orange-fruit-cake-step-01.webp',
  step02: '/src/assets/images/orange-fruit-cake-step-02.webp',
  step03: '/src/assets/images/orange-fruit-cake-step-03.webp',
  step04: '/src/assets/images/orange-fruit-cake-step-04.webp',
  step05: '/src/assets/images/orange-fruit-cake-step-05.webp',
  step06: '/src/assets/images/orange-fruit-cake-step-06.webp',
  step07: '/src/assets/images/orange-fruit-cake-step-07.webp',
  step08: '/src/assets/images/orange-fruit-cake-step-08.webp',
  step09: '/src/assets/images/orange-fruit-cake-step-09.webp',
  step10: '/src/assets/images/orange-fruit-cake-step-10.webp',
  step11: '/src/assets/images/orange-fruit-cake-step-11.webp',
  step12: '/src/assets/images/orange-fruit-cake-step-12.webp',
  step13: '/src/assets/images/orange-fruit-cake-step-13.webp',
  step14: '/src/assets/images/orange-fruit-cake-step-14.webp',
  step15: '/src/assets/images/orange-fruit-cake-step-15.webp',
  step16: '/src/assets/images/orange-fruit-cake-step-16.webp',
  step17: '/src/assets/images/orange-fruit-cake-step-17.webp',
  step18: '/src/assets/images/orange-fruit-cake-step-18.webp',
  step19: '/src/assets/images/orange-fruit-cake-step-19.webp',
  step20: '/src/assets/images/orange-fruit-cake-step-20.webp',
  step21: '/src/assets/images/orange-fruit-cake-step-21.webp',
  step22: '/src/assets/images/orange-fruit-cake-step-22.webp',
  step23: '/src/assets/images/orange-fruit-cake-step-23.webp',
  step24: '/src/assets/images/orange-fruit-cake-step-24.webp',
  step25: '/src/assets/images/orange-fruit-cake-step-25.webp',
  step26: '/src/assets/images/orange-fruit-cake-step-26.webp',
  step27: '/src/assets/images/orange-fruit-cake-step-27.webp',
  step28: '/src/assets/images/orange-fruit-cake-step-28.webp',
  step29: '/src/assets/images/orange-fruit-cake-step-29.webp',
} as const;

export const ORANGE_FRUIT_META = {
  title: 'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges',
  seoTitle:
    'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges | CRAVE & COOK',
  metaDescription:
    'Bake a moist, soft, and fluffy homemade Orange Fruit Cake from scratch in one round pan using freshly squeezed orange juice, aromatic orange zest, optional orange-soaked dried fruits, and a glossy fresh orange glaze.',
  shortSummary:
    'A soft, tender single-round homemade orange fruit cake perfumed with freshly grated orange zest, freshly squeezed orange juice, optional soaked dried fruits, and a shining fresh orange glaze.',
  primaryKeyword: 'Orange Cake Recipe',
  secondaryKeywords: [
    'Orange Cake Recipe',
    'Orange Fruit Cake',
    'Fresh Orange Cake',
    'Moist Orange Cake',
    'Soft and Fluffy Orange Cake',
    'Orange Cake from Scratch',
    'Homemade Orange Cake',
    'Fresh Orange Juice Cake',
    'Orange Zest Cake',
    'Easy Orange Cake Recipe',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 25,
  cookMinutes: 42,
  coolAndGlazeMinutes: 45,
  totalMinutes: 67,
  totalWithCoolingLabel: '1 hr 7 mins active + bake (approx. 1 hr 52 mins with cooling & glazing)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  panSize: 'One 8-inch (20 cm) round cake pan (greased and parchment-lined)',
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
    'Single round homemade Orange Fruit Cake glazed with glossy fresh orange syrup, topped with thin orange slices, orange zest curls, toasted sliced almonds, and a mint leaf alongside a plated slice showing a soft, moist golden-orange crumb',
  tags: ['Fresh Orange', 'Fruit Cakes', 'Single Round Cake', 'Orange Glaze', 'Homemade'],
} as const;

export interface OrangeFruitQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump links
export const ORANGE_FRUIT_QUICK_JUMP: OrangeFruitQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type OrangeFruitIngredientGroup =
  | 'Cake Ingredients'
  | 'Optional Mixed Fruit Ingredients'
  | 'Orange Glaze & Decoration';

export interface OrangeFruitIngredient {
  id: string;
  group: OrangeFruitIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const ORANGE_FRUIT_INGREDIENTS: OrangeFruitIngredient[] = [
  // Group 1 — Cake Ingredients
  {
    id: 'all-purpose-flour',
    group: 'Cake Ingredients',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 220,
    metricUnit: 'g',
    cupAmount: 1.75,
    cupUnit: 'cups',
    note: 'Weighed accurately or spooned and leveled; reserve 1 tsp if dusting the optional soaked dried fruits',
    schemaLine: '220 g (1 3/4 cups) all-purpose flour',
  },
  {
    id: 'baking-powder',
    group: 'Cake Ingredients',
    name: 'Baking powder',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Use fresh double-acting baking powder for a tall, evenly domed round cake',
    schemaLine: '8 g (2 teaspoons) baking powder',
  },
  {
    id: 'salt',
    group: 'Cake Ingredients',
    name: 'Fine sea salt',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Sharpens sweet citrus flavour and balances the glaze',
    schemaLine: '2.5 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'unsalted-butter',
    group: 'Cake Ingredients',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 140,
    metricUnit: 'g',
    cupAmount: 0.625,
    cupUnit: 'cup',
    note: 'About 10 tablespoons; soft enough to yield gently to a fingertip (18–20°C), never melted',
    schemaLine: '140 g (10 tablespoons) unsalted butter, softened to room temperature',
  },
  {
    id: 'granulated-sugar',
    group: 'Cake Ingredients',
    name: 'Granulated white sugar',
    metricAmount: 180,
    metricUnit: 'g',
    cupAmount: 0.875,
    cupUnit: 'cup',
    note: 'Approximately ¾ cup + 2 tbsp; creams with butter to trap air for a soft, fluffy texture',
    schemaLine: '180 g (3/4 cup plus 2 tablespoons) granulated white sugar',
  },
  {
    id: 'large-eggs',
    group: 'Cake Ingredients',
    name: 'Large eggs, room temperature',
    metricAmount: 3,
    metricUnit: 'large',
    note: 'Added one at a time (~150 g total) for structure, richness, and even emulsion',
    schemaLine: '3 large eggs, room temperature',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake Ingredients',
    name: 'Pure vanilla extract',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Softens citrus acidity with warm homemade bakery aroma',
    schemaLine: '5 ml (1 teaspoon) pure vanilla extract',
  },
  {
    id: 'orange-zest',
    group: 'Cake Ingredients',
    name: 'Freshly grated orange zest',
    metricAmount: 15,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'From 2 large unwaxed oranges—grate only the bright orange outer skin and avoid bitter white pith',
    schemaLine: '15 g (2 tablespoons) finely grated fresh orange zest',
  },
  {
    id: 'orange-juice-cake',
    group: 'Cake Ingredients',
    name: 'Freshly squeezed orange juice, strained',
    metricAmount: 90,
    metricUnit: 'ml',
    cupAmount: 0.375,
    cupUnit: 'cup',
    note: '6 tablespoons; measure accurately so the batter stays light and never heavy or soggy',
    schemaLine: '90 ml (6 tablespoons) freshly squeezed orange juice, strained',
  },
  {
    id: 'whole-milk',
    group: 'Cake Ingredients',
    name: 'Whole milk, room temperature',
    metricAmount: 60,
    metricUnit: 'ml',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: 'Added in two parts alternating with the sifted dry mixture for a silky, tender crumb',
    schemaLine: '60 ml (1/4 cup) whole milk, room temperature',
  },

  // Group 2 — Optional Mixed Fruit Ingredients
  {
    id: 'mixed-dried-fruits',
    group: 'Optional Mixed Fruit Ingredients',
    name: 'Mixed dried & candied fruits (golden raisins, candied orange peel, chopped cherries/cranberries)',
    metricAmount: 120,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Optional—gives classic fruit cake character; omit cleanly for a pure fresh orange sponge cake',
    schemaLine: '120 g (3/4 cup) mixed dried and candied fruits (optional)',
  },
  {
    id: 'soaking-orange-juice',
    group: 'Optional Mixed Fruit Ingredients',
    name: 'Warm freshly squeezed orange juice (for soaking fruit)',
    metricAmount: 60,
    metricUnit: 'ml',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: 'Optional—plumps the dried fruit in 20 minutes; drain and pat dry thoroughly before folding into batter',
    schemaLine: '60 ml (1/4 cup) warm fresh orange juice for soaking dried fruits (optional)',
  },

  // Group 3 — Orange Glaze & Decoration
  {
    id: 'glaze-orange-juice',
    group: 'Orange Glaze & Decoration',
    name: 'Freshly squeezed orange juice, strained (for glaze)',
    metricAmount: 60,
    metricUnit: 'ml',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: 'Simmered gently with sugar into a bright, glossy citrus syrup glaze',
    schemaLine: '60 ml (1/4 cup) freshly squeezed orange juice (for glaze)',
  },
  {
    id: 'glaze-sugar',
    group: 'Orange Glaze & Decoration',
    name: 'Granulated white sugar (for glaze)',
    metricAmount: 50,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: 'Dissolves into a clear, shining orange glaze that keeps the crust fragrant and moist',
    schemaLine: '50 g (1/4 cup) granulated white sugar (for glaze)',
  },
  {
    id: 'glaze-zest',
    group: 'Orange Glaze & Decoration',
    name: 'Fresh orange zest (for glaze & garnish)',
    metricAmount: 4,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Infuses the warm glaze with fresh orange oils',
    schemaLine: '4 g (1 teaspoon) fresh orange zest (for glaze)',
  },
  {
    id: 'garnish-almonds-orange',
    group: 'Orange Glaze & Decoration',
    name: 'Toasted sliced almonds, fresh orange half-slices & mint (optional garnish)',
    metricAmount: 15,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'For finishing the cooled, glazed round cake before slicing',
    schemaLine: '15 g (2 tablespoons) toasted sliced almonds plus thin fresh orange slices for garnish (optional)',
  },
];

// Concise, practical 9-item Essential Kitchen Equipment list (Part 10)
export interface OrangeFruitEquipmentItem {
  name: string;
  purpose: string;
}

export const ORANGE_FRUIT_EQUIPMENT: OrangeFruitEquipmentItem[] = [
  {name: 'Round Cake Pan (8-inch / 20 cm)', purpose: 'Bakes one even, single round orange fruit cake.'},
  {name: 'Mixing Bowls', purpose: 'Separates sifted dry flour from the creamed wet batter.'},
  {name: 'Digital Kitchen Scale or Measuring Cups', purpose: 'Keeps flour, sugar, butter, and juice accurate.'},
  {name: 'Electric Hand Mixer or Whisk', purpose: 'Creams butter and sugar light and incorporates eggs smoothly.'},
  {name: 'Fine Grater or Zester', purpose: 'Removes fragrant orange zest without scraping bitter white pith.'},
  {name: 'Fine-Mesh Sieve', purpose: 'Sifts flour, baking powder, and salt evenly together.'},
  {name: 'Silicone Spatula', purpose: 'Folds dry batches, milk, and optional fruits gently without overmixing.'},
  {name: 'Wire Cooling Rack', purpose: 'Lets steam escape so the round cake cools completely before glazing.'},
  {name: 'Small Saucepan & Pastry Brush', purpose: 'Simmers the fresh orange glaze and brushes it smoothly over the cake.'},
];

export interface OrangeFruitStep {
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

// Authoritative 29-step chronological sequence mapped 1:1 to clean text-free images (Steps 1–29)
export const ORANGE_FRUIT_STEPS: OrangeFruitStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Final Cake Preview',
    title: 'Fresh Orange Fruit Cake: Final Cake Preview',
    instruction:
      'Take a quick look at your target finish before starting: one golden-brown, evenly risen 8-inch round orange fruit cake coated in a luminous fresh orange glaze, decorated simply with fresh orange slices and toasted almonds, and slicing cleanly to reveal a tender, fragrant golden crumb.',
    isPreview: true,
    image: ORANGE_FRUIT_IMAGES.step01,
    imageAlt: 'Finished single round Orange Fruit Cake on a white plate with a cut slice revealing golden fruit-studded crumb',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Gather and Measure Ingredients',
    instruction:
      'Weigh and arrange every ingredient in advance: 220 g all-purpose flour, 8 g baking powder, 2.5 g fine sea salt, 140 g softened unsalted butter, 180 g granulated sugar, 3 room-temperature large eggs, 5 ml vanilla extract, 2–3 fresh unwaxed oranges (for 15 g zest and 90 ml batter juice plus 60 ml glaze juice), 60 ml room-temperature whole milk, 50 g sugar for the glaze, and the optional 120 g mixed dried fruits with 60 ml warm soaking juice.',
    tip: 'Bringing butter, eggs, and milk to room temperature (about 30 minutes on the counter) prevents curdling and creates a finer crumb.',
    durationHint: '6 mins',
    image: ORANGE_FRUIT_IMAGES.step02,
    imageAlt: 'All measured Orange Fruit Cake ingredients arranged neatly in separate glass bowls on a countertop',
  },
  {
    stepNumber: 3,
    stageLabel: 'Pan Prep',
    title: 'Prepare a Round Cake Pan',
    instruction:
      'Preheat your oven to 180°C (160°C fan / 350°F) with an oven rack set in the centre. Grease the base and inner sides of ONE 8-inch (20 cm) round cake pan lightly with butter, then line the bottom cleanly with a fitted circle of parchment (baking) paper.',
    durationHint: '3 mins',
    image: ORANGE_FRUIT_IMAGES.step03,
    imageAlt: 'One 8-inch round cake pan greased and lined neatly on the bottom with parchment paper',
  },
  {
    stepNumber: 4,
    stageLabel: 'Citrus Prep',
    title: 'Wash and Dry Oranges',
    instruction:
      'Scrub 2–3 fresh, fragrant unwaxed oranges thoroughly under warm water to remove any surface wax or residue, then dry them completely with a clean kitchen towel before grating the peel.',
    durationHint: '2 mins',
    image: ORANGE_FRUIT_IMAGES.step04,
    imageAlt: 'Fresh whole oranges with green leaves beside a halved juicy orange on a countertop',
  },
  {
    stepNumber: 5,
    stageLabel: 'Citrus Prep',
    title: 'Grate Fresh Orange Zest',
    instruction:
      'Using a fine grater or microplane, grate only the bright orange outer skin of the dried oranges until you have 15 g (2 tablespoons) for the cake batter plus 4 g (1 teaspoon) set aside for the glaze.',
    tip: 'Rotate the orange after one or two light strokes—never grate into the pale white pith underneath, which tastes bitter.',
    durationHint: '3 mins',
    image: ORANGE_FRUIT_IMAGES.step05,
    imageAlt: 'Finely grated bright orange zest collected inside a small clear glass bowl',
  },
  {
    stepNumber: 6,
    stageLabel: 'Citrus Prep',
    title: 'Extract Fresh Orange Juice',
    instruction:
      'Halve the zested oranges, juice them thoroughly, and strain out any seeds or coarse pulp. Measure exactly 90 ml (6 tablespoons) for the cake batter, 60 ml (¼ cup) for the fresh orange glaze, and 60 ml (¼ cup) warm juice if soaking the optional dried fruits.',
    durationHint: '3 mins',
    image: ORANGE_FRUIT_IMAGES.step06,
    imageAlt: 'Freshly squeezed bright orange juice measured inside a clear glass jug',
  },
  {
    stepNumber: 7,
    stageLabel: 'Optional Fruit Soak',
    title: 'Soak Mixed Dried Fruits (Optional)',
    instruction:
      'If making the classic fruit-studded version, place 120 g (¾ cup) mixed dried and candied fruits in a small bowl, pour 60 ml (¼ cup) warm fresh orange juice over them, stir, and let soak for 15–20 minutes until plump. Drain thoroughly through a strainer, blot dry on paper towels, and toss lightly with 1 teaspoon of your measured flour. (Making a plain fresh orange cake? Skip this optional step and Step 19.)',
    durationHint: '20 mins soak',
    isOptional: true,
    image: ORANGE_FRUIT_IMAGES.step07,
    imageAlt: 'Mixed dried and candied fruits soaking in fresh orange juice inside a clear glass bowl',
  },
  {
    stepNumber: 8,
    stageLabel: 'Dry Mixture',
    title: 'Sift Dry Ingredients',
    instruction:
      'Place a fine-mesh sieve over a medium mixing bowl and sift together 220 g (1¾ cups) all-purpose flour, 8 g (2 teaspoons) baking powder, and 2.5 g (½ teaspoon) fine sea salt so the leavening disperses evenly and no flour lumps remain.',
    durationHint: '2 mins',
    image: ORANGE_FRUIT_IMAGES.step08,
    imageAlt: 'Sifting all-purpose flour, baking powder, and salt through a fine stainless sieve into a glass bowl',
  },
  {
    stepNumber: 9,
    stageLabel: 'Creaming Base',
    title: 'Cream Butter and Sugar',
    instruction:
      'In a large mixing bowl, beat 140 g softened unsalted butter and 180 g granulated sugar on medium speed for about 2–3 minutes until creamy, lighter in colour, and noticeably aerated. Scrape down the sides of the bowl with a spatula.',
    durationHint: '3 mins',
    image: ORANGE_FRUIT_IMAGES.step09,
    imageAlt: 'Creaming softened unsalted butter and granulated sugar in a glass bowl with electric mixer beaters',
  },
  {
    stepNumber: 10,
    stageLabel: 'Adding Eggs',
    title: 'Add Eggs One at a Time',
    instruction:
      'Add the 3 room-temperature large eggs one by one, beating well for 20–30 seconds after each addition so each egg fully emulsifies into the butter-sugar mixture before adding the next.',
    durationHint: '2 mins',
    image: ORANGE_FRUIT_IMAGES.step10,
    imageAlt: 'Adding room-temperature eggs into the creamed butter and sugar mixture with electric beaters',
  },
  {
    stepNumber: 11,
    stageLabel: 'Aerating Base',
    title: 'Beat Until Light and Fluffy',
    instruction:
      'Continue beating on medium speed for another 30–45 seconds until the butter-sugar-egg mixture looks pale, smooth, and mousse-like. Stop as soon as it is cohesive and fluffy—avoid overbeating.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step11,
    imageAlt: 'Pale, smooth, light and fluffy creamed butter, sugar, and egg cake base in a glass bowl',
  },
  {
    stepNumber: 12,
    stageLabel: 'Aromatics',
    title: 'Add Vanilla Extract',
    instruction:
      'Pour 5 ml (1 teaspoon) pure vanilla extract into the fluffy egg-butter mixture and stir gently until evenly incorporated.',
    durationHint: '30 secs',
    image: ORANGE_FRUIT_IMAGES.step12,
    imageAlt: 'Pouring pure vanilla extract from a small glass dish into the pale creamed cake base',
  },
  {
    stepNumber: 13,
    stageLabel: 'Citrus Flavour',
    title: 'Add Fresh Orange Zest',
    instruction:
      'Add the 15 g (2 tablespoons) of finely grated fresh orange zest directly into the wet bowl. Stir lightly so the aromatic citrus oils coat the butter fat, locking in vivid natural orange fragrance during baking.',
    durationHint: '30 secs',
    image: ORANGE_FRUIT_IMAGES.step13,
    imageAlt: 'Finely grated bright orange zest added atop the pale creamed cake mixture in a glass bowl',
  },
  {
    stepNumber: 14,
    stageLabel: 'Citrus Flavour',
    title: 'Mix in Fresh Orange Juice',
    instruction:
      'Slowly pour in the measured 90 ml (6 tablespoons) of freshly squeezed orange juice while mixing gently on low speed. Do not add extra juice beyond the formula—the mixture may look faintly curdled for a moment before the flour is added, which is completely normal.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step14,
    imageAlt: 'Pouring freshly squeezed orange juice smoothly into the creamed cake mixture',
  },
  {
    stepNumber: 15,
    stageLabel: 'Combining Batter',
    title: 'Add Dry Ingredients in Batches (First Part)',
    instruction:
      'Switch to a silicone spatula and add roughly half of the sifted flour, baking powder, and salt mixture to the wet citrus bowl. Fold gently from the bottom up until mostly blended.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step15,
    imageAlt: 'First batch of sifted dry flour ingredients added into the orange cake batter with a pink silicone spatula',
  },
  {
    stepNumber: 16,
    stageLabel: 'Combining Batter',
    title: 'Add Milk (First Part)',
    instruction:
      'Pour in half of the room-temperature whole milk (30 ml / 2 tablespoons) and fold gently until smoothly absorbed into the batter.',
    durationHint: '30 secs',
    image: ORANGE_FRUIT_IMAGES.step16,
    imageAlt: 'Pouring the first portion of whole milk from a small glass pitcher into the cake batter',
  },
  {
    stepNumber: 17,
    stageLabel: 'Combining Batter',
    title: 'Add Remaining Dry Ingredients',
    instruction:
      'Add the remaining half of the sifted dry ingredients and fold lightly with broad, gentle strokes so you never knock out the air or overdevelop gluten.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step17,
    imageAlt: 'Adding the remaining sifted dry flour mixture into the batter with a pink silicone spatula',
  },
  {
    stepNumber: 18,
    stageLabel: 'Combining Batter',
    title: 'Add Remaining Milk and Mix Gently',
    instruction:
      'Pour in the final 30 ml (2 tablespoons) of whole milk and fold gently just until no dry pockets of flour remain and the batter looks velvety and smooth.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step18,
    imageAlt: 'Smooth pale golden orange cake batter folded gently with a pink silicone spatula after adding the remaining milk',
  },
  {
    stepNumber: 19,
    stageLabel: 'Optional Mix-In',
    title: 'Fold in Soaked Candied Fruits (Optional)',
    instruction:
      'If using the soaked, thoroughly drained, blotted-dry, and lightly flour-dusted 120 g mixed dried and candied fruits from Step 7, scatter them over the batter and fold gently 5–6 times just until distributed evenly. (If making a plain fresh orange cake without dried fruit, skip this step.)',
    durationHint: '1 min',
    isOptional: true,
    image: ORANGE_FRUIT_IMAGES.step19,
    imageAlt: 'Folding soaked candied and dried fruits gently into the smooth orange cake batter with a pink spatula',
  },
  {
    stepNumber: 20,
    stageLabel: 'Consistency Check',
    title: 'Check Batter Consistency',
    instruction:
      'Lift the spatula above the bowl—the finished orange cake batter should be silky, lump-free, and fall back into the bowl in a thick, slow ribbon that holds its shape briefly before melting smooth.',
    durationHint: '30 secs',
    image: ORANGE_FRUIT_IMAGES.step20,
    imageAlt: 'Silky orange cake batter flowing smoothly in a thick ribbon off a spatula back into the mixing bowl',
  },
  {
    stepNumber: 21,
    stageLabel: 'Panning',
    title: 'Pour Batter into the Round Cake Pan',
    instruction:
      'Scrape all of the batter cleanly into your ONE prepared 8-inch (20 cm) round cake pan so the entire cake bakes as a single tall, even round loaf-style cake.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step21,
    imageAlt: 'Pouring smooth orange fruit cake batter into a single greased and lined 8-inch round cake pan',
  },
  {
    stepNumber: 22,
    stageLabel: 'Panning',
    title: 'Level the Batter',
    instruction:
      'Spread the batter smoothly out to the edges of the round pan with your spatula so it bakes level, then give the pan two gentle taps on the counter to pop any large trapped air bubbles.',
    durationHint: '30 secs',
    image: ORANGE_FRUIT_IMAGES.step22,
    imageAlt: 'Smoothly leveled orange fruit cake batter resting evenly inside the single 8-inch round pan',
  },
  {
    stepNumber: 23,
    stageLabel: 'Baking',
    title: 'Bake in a Preheated Oven',
    instruction:
      'Place the single round cake pan on the centre rack of your preheated 180°C (160°C fan / 350°F) oven and bake for 38–45 minutes until risen, fragrant, and deep golden. Keep the oven door closed for at least the first 30 minutes so the centre rises tall without sinking.',
    tip: 'If the top browns quickly after 30 minutes, tent a loose sheet of foil over the pan while the centre finishes baking.',
    durationHint: '38–45 mins',
    image: ORANGE_FRUIT_IMAGES.step23,
    imageAlt: 'Single 8-inch round cake pan of orange fruit cake baking on the centre rack inside a preheated oven',
  },
  {
    stepNumber: 24,
    stageLabel: 'Doneness Test',
    title: 'Check Cake Doneness',
    instruction:
      'Insert a wooden toothpick or cake tester straight into the centre of the golden cake. It is ready when the toothpick comes out clean or with a few moist crumbs attached (never wet liquid batter) and the centre springs back lightly when pressed.',
    durationHint: '1 min',
    image: ORANGE_FRUIT_IMAGES.step24,
    imageAlt: 'Wooden toothpick inserted into the centre of the freshly baked golden round orange fruit cake',
  },
  {
    stepNumber: 25,
    stageLabel: 'Cooling',
    title: 'Cool in the Pan',
    instruction:
      'Place the baked round pan on a wire cooling rack and allow the cake to rest undisturbed inside the pan for 10 minutes so the tender crumb sets cleanly before releasing.',
    durationHint: '10 mins',
    image: ORANGE_FRUIT_IMAGES.step25,
    imageAlt: 'Freshly baked golden round orange fruit cake cooling inside its round pan',
  },
  {
    stepNumber: 26,
    stageLabel: 'Cooling',
    title: 'Transfer to a Cooling Rack',
    instruction:
      'Run a thin butter knife gently around the pan rim if needed, invert onto a plate, peel off the parchment circle, and turn the single round cake right-side up onto a wire cooling rack. Cool completely to room temperature (about 30–35 minutes) before brushing on the fresh orange glaze.',
    durationHint: '30–35 mins cool',
    image: ORANGE_FRUIT_IMAGES.step26,
    imageAlt: 'Single released golden round orange fruit cake cooling completely on a black wire cooling rack',
  },
  {
    stepNumber: 27,
    stageLabel: 'Orange Glaze',
    title: 'Prepare Fresh Orange Glaze',
    instruction:
      'In a small saucepan over medium-low heat, combine 60 ml (¼ cup) strained freshly squeezed orange juice, 50 g (¼ cup) granulated sugar, and 4 g (1 teaspoon) fresh orange zest. Stir until the sugar dissolves completely, then simmer gently for 3–4 minutes until slightly thickened into a bright, glossy citrus syrup. Remove from heat and let cool for 3–5 minutes until warm rather than boiling hot.',
    durationHint: '5 mins',
    image: ORANGE_FRUIT_IMAGES.step27,
    imageAlt: 'Simmering glossy amber fresh orange glaze in a small stainless saucepan stirred with a pink spatula',
  },
  {
    stepNumber: 28,
    stageLabel: 'Glazing',
    title: 'Brush Orange Glaze on the Cake',
    instruction:
      'Using a silicone pastry brush, brush the fresh orange glaze evenly over the top and upper sides of the completely cooled round cake in two light coats (using about 3–4 tablespoons total, or all of it for an extra-juicy glossy sheen). Let the glaze set for 10 minutes before decorating.',
    durationHint: '3 mins + 10 mins set',
    image: ORANGE_FRUIT_IMAGES.step28,
    imageAlt: 'Brushing glossy fresh orange glaze evenly over the cooled golden round cake with a yellow pastry brush',
  },
  {
    stepNumber: 29,
    stageLabel: 'Decorate & Serve',
    title: 'Final Orange Fruit Cake: Decorate and Serve',
    instruction:
      'Transfer the glazed single round cake onto a serving plate and decorate cleanly with thin fresh orange half-slices, a light scatter of toasted sliced almonds, and fresh mint leaves. Slice neatly with a sharp knife and serve at room temperature with tea, coffee, or lightly whipped cream.',
    durationHint: '3 mins',
    image: ORANGE_FRUIT_IMAGES.step29,
    imageAlt: 'Finished single round glazed Orange Fruit Cake decorated with orange slices and almonds beside a neat plated slice',
  },
];

export const ORANGE_FRUIT_GLAZE_GUIDE = {
  intro:
    'A simple 5-minute fresh orange syrup glaze gives this single round cake a shimmering bakery sheen and an unmistakable burst of natural citrus aroma without heavy frosting that would hide the golden crust.',
  ingredientsSummary:
    '60 ml (¼ cup) freshly squeezed strained orange juice + 50 g (¼ cup) granulated white sugar + 4 g (1 teaspoon) finely grated fresh orange zest.',
  prepTime: '5 minutes simmering (plus 5 minutes cooling before brushing)',
  consistency:
    'Glossy, syrupy, and lightly coats the back of a spoon—thick enough to shine on the crust without hardening into brittle candy.',
  application:
    'Always wait until the cake has cooled completely on the wire rack, then brush the slightly cooled glaze evenly across the top and sides in two light layers using a pastry brush (3–4 tablespoons for a delicate sheen, or the full batch for a richer citrus soak). Finish with fresh orange slices and toasted almonds once the glaze sets for 10 minutes.',
};

export const ORANGE_FRUIT_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Choose heavy, fragrant unwaxed oranges',
    detail: 'Heavier oranges hold more sweet juice and bright aromatic peel oils than dry, thick-skinned fruit.',
  },
  {
    title: 'Wash, dry & grate only the orange peel',
    detail: 'Always dry washed oranges before zesting and stop before reaching the pale white pith, which adds bitterness.',
  },
  {
    title: 'Weigh flour & measure orange juice strictly',
    detail: 'Stick to 220 g flour and 90 ml orange juice in the batter—excess flour dries the crumb while extra liquid makes the cake dense.',
  },
  {
    title: 'Use room-temperature butter, eggs & milk',
    detail: 'Even-temperature ingredients blend into a silky, airy emulsion instead of splitting.',
  },
  {
    title: 'Check baking powder freshness & preheat fully',
    detail: 'Fresh baking powder and a properly preheated 180°C (350°F) oven give the single round cake an even, fluffy rise.',
  },
  {
    title: 'Fold dry batches gently & avoid early oven peeking',
    detail: 'Stop mixing as soon as flour streaks vanish, keep the oven door closed for the first 30 minutes, and test doneness cleanly with a toothpick.',
  },
  {
    title: 'Cool completely before glazing',
    detail: 'Allow the cake to cool 10 minutes in the pan and then fully on a wire rack so the orange glaze forms a glossy, fragrant finish.',
  },
];

export const ORANGE_FRUIT_STORAGE = {
  roomTemp:
    'Once completely cooled and glazed (without perishable fresh cream toppings), store the cake in a clean airtight container or cake dome at cool room temperature (18–22°C / 65–72°F) for up to 2–3 days for best flavour and softness.',
  refrigerator:
    'In warm or humid weather—or if topped with fresh cut orange slices—store tightly covered in the refrigerator for up to 3–5 days (best quality within 3–4 days). Let refrigerated slices sit at room temperature for 15–20 minutes before serving so the butter-based crumb softens nicely.',
  freezer:
    'Freeze best without fresh orange slice garnish: wrap the cooled whole cake or individual slices tightly in plastic wrap followed by aluminium foil or a freezer bag, label with the date, and freeze for up to 2–3 months for best quality.',
  thawingAndTexture:
    'Thaw wrapped overnight in the refrigerator, then unwrap and bring to room temperature on the counter for 30–45 minutes. Tight wrapping prevents freezer burn and keeps the citrus crumb tender.',
  spoilageSigns:
    'Discard immediately if you notice visible mould, sour or fermented odours, slimy moisture on the crust, or an off flavour—never rely on appearance alone if the cake was stored improperly.',
};

export interface OrangeFruitFaq {
  id: string;
  question: string;
  answer: string;
}

// All 10 required FAQs with complete, helpful, editable answers (Part 16)
export const ORANGE_FRUIT_FAQS: OrangeFruitFaq[] = [
  {
    id: 'faq-1',
    question: 'How to Make Orange Cake from Scratch?',
    answer:
      'To make a homemade orange cake from scratch, weigh your ingredients accurately, wash and dry fresh oranges, grate the orange zest without the bitter white pith, and squeeze the fresh juice. Cream softened butter and sugar until fluffy, beat in room-temperature eggs one at a time, stir in vanilla, orange zest, and measured orange juice, then alternate folding in sifted dry ingredients and milk gently (plus optional soaked dried fruits). Pour the batter into one greased, parchment-lined 8-inch round pan, bake at 180°C (350°F) until a toothpick emerges clean, cool completely, and brush with fresh orange glaze—following the exact quantities and 29 steps above.',
  },
  {
    id: 'faq-2',
    question: 'What Is the Best Moist Orange Cake Recipe?',
    answer:
      'A reliably moist homemade orange cake comes down to balanced proportions of butter, sugar, eggs, milk, and fresh orange juice, accurate flour weighing (220 g), gentle folding so gluten does not overdevelop, and pulling the cake as soon as the centre tests clean. Adding extra unmeasured orange juice can actually make a cake heavy, gummy, or soggy, so stick closely to the recipe’s verified liquid measurements.',
  },
  {
    id: 'faq-3',
    question: 'How to Make a Homemade Orange Cake with Fresh Orange Juice?',
    answer:
      'Combine freshly squeezed, strained orange juice (90 ml measured carefully for the batter and 60 ml for the glaze) with 2 full tablespoons of finely grated fresh orange zest. The juice delivers bright citrus flavour and balanced moisture, while the natural essential oils in the fresh orange zest provide the unmistakable sweet citrus aroma that survives oven heat.',
  },
  {
    id: 'faq-4',
    question: 'Can You Make Orange Cake Without Orange Extract?',
    answer:
      'Yes—orange extract is completely unnecessary when you have fresh oranges. Finely grated fresh orange zest carries concentrated aromatic citrus oils, and freshly squeezed orange juice contributes natural bright fruit flavour and balanced liquid inside both the batter and the warm orange glaze. Avoid pouring in excess orange juice to compensate, as the zest does most of the aromatic work.',
  },
  {
    id: 'faq-5',
    question: 'How to Make an Easy Orange Cake with Orange Zest?',
    answer:
      'Wash and thoroughly dry fresh unwaxed oranges, then use a fine zester or microplane to grate only the brightly coloured outer orange skin—avoiding the pale white pith underneath, which turns bitter. Stir the measured 2 tablespoons (15 g) of fresh zest directly into the creamed butter, sugar, and egg mixture so the citrus oils disperse evenly throughout the batter.',
  },
  {
    id: 'faq-6',
    question: 'What Is the Best Frosting for Orange Cake?',
    answer:
      'For this single round Orange Fruit Cake, a simple glossy fresh orange glaze is the cleanest and most natural finish because it highlights the golden crust and boosts citrus aroma without overpowering the tender crumb. If you prefer a thicker frosting for another occasion, lightly sweetened cream cheese frosting, vanilla buttercream, or whipped cream also pair nicely depending on how rich and sweet you want the cake.',
  },
  {
    id: 'faq-7',
    question: 'How to Make a Soft and Fluffy Orange Sponge Cake?',
    answer:
      'Soft, fluffy texture depends on weighing flour accurately (never scooping packed cups), using fresh baking powder, starting with room-temperature butter, eggs, and milk, creaming the butter and sugar until pale and airy, folding dry ingredients gently without overmixing, baking at an accurate 180°C (350°F), and removing the pan right when a toothpick comes out clean. This formula is balanced to bake up tender and fluffy in a single 8-inch round pan.',
  },
  {
    id: 'faq-8',
    question: 'Can You Make an Eggless Orange Cake at Home?',
    answer:
      'Yes, you can make a delicious eggless orange cake at home, but it requires a separately balanced egg-free formula designed around an appropriate replacement such as plain yogurt, buttermilk, or a commercial egg replacer with adjusted leavening and liquid. Do not simply leave the 3 eggs out of this standard butter cake recipe without re-balancing the formula, as eggs provide essential structure and lift here.',
  },
  {
    id: 'faq-9',
    question: 'How to Keep Homemade Orange Cake Moist?',
    answer:
      'Measure flour on a kitchen scale so the batter is never dry, use the exact measured butter, milk, and fresh orange juice, test early around 38 minutes to prevent overbaking, brush on the fresh orange glaze once cool, and store the cake tightly wrapped or inside an airtight container (refrigerating in warm weather or if garnished with fresh fruit slices).',
  },
  {
    id: 'faq-10',
    question: 'How Long Does Fresh Orange Cake Last in the Refrigerator?',
    answer:
      'Properly covered in an airtight container, this glazed orange fruit cake generally keeps for about 3–5 days in the refrigerator (best quality within 3–4 days), depending on exact ingredients, handling, and refrigerator temperature. Cakes topped with perishable dairy frostings such as whipped cream or cream cheese require strict refrigeration and shorter holding times. Always check for signs of spoilage—such as mould, sour smell, or off taste—and never rely solely on appearance.',
  },
];

export interface OrangeFruitRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
}

// Verified real published CRAVE & COOK articles prioritized by Fruit Cakes, Citrus Cakes, and Homemade Cakes
export const ORANGE_FRUIT_RELATED: OrangeFruitRelatedRecipe[] = [
  {
    title: 'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    summary: 'Two soft round strawberry layers made with real reduced puree and silky homemade strawberry buttercream.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Classic tender citrus loaf infused with fresh lemon zest and a bright sweet-tart lemon drizzle.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe',
    image: '/src/assets/images/easy-lemon-pound-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Velvety, rich buttery lemon pound cake scented with fresh zest and topped with smooth citrus glaze.',
    timeLabel: '1 hr 15 mins',
  },
  {
    title: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe',
    image: '/src/assets/images/lemon-blueberry-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Fluffy lemon cake layers studded with juicy blueberries and balanced with tangy cream cheese frosting.',
    timeLabel: '55 mins active + bake',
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

// Ingredient-specific baking density values (grams per US cup of 240 ml)
export interface OrangeFruitConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const ORANGE_FRUIT_CONVERTER_INGREDIENTS: OrangeFruitConverterIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & leveled)', gramsPerCup: 130, note: '220 g ≈ 1¾ cups'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: '180 g ≈ ¾ cup + 2 tbsp'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '140 g ≈ 10 tbsp'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: '60 ml = ¼ cup'},
  {id: 'orange-juice', label: 'Fresh Orange Juice', gramsPerCup: 248, note: '90 ml = 6 tbsp · 60 ml = ¼ cup'},
  {id: 'neutral-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: 'Lighter density than milk/juice'},
  {id: 'mixed-dried-fruit', label: 'Mixed Dried & Candied Fruits', gramsPerCup: 160, note: '120 g = ¾ cup'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar (sifted)', gramsPerCup: 120, note: '120 g = 1 cup'},
];

export interface OrangeFruitNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// USDA-derived estimates for the complete 10-slice glazed Orange Fruit Cake (with optional soaked dried fruits)
export const ORANGE_FRUIT_BASE_NUTRITION_10_SLICES: OrangeFruitNutritionTotals = {
  calories: 3507,
  proteinG: 51.8,
  carbsG: 519.4,
  fatG: 140.6,
  saturatedFatG: 78.8,
  fibreG: 14.9,
  sugarG: 322.1,
  sodiumMg: 2107,
};

export function calculateOrangeFruitNutrition(servings: number): {
  perServing: OrangeFruitNutritionTotals;
  selectedTotal: OrangeFruitNutritionTotals;
} {
  const safeServings = Math.max(1, Math.min(20, Math.round(servings)));
  const base = ORANGE_FRUIT_META.baseServings;
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const perServing: OrangeFruitNutritionTotals = {
    calories: Math.round(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.calories / base),
    proteinG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.proteinG / base),
    carbsG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.carbsG / base),
    fatG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.fatG / base),
    saturatedFatG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.saturatedFatG / base),
    fibreG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.fibreG / base),
    sugarG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.sugarG / base),
    sodiumMg: Math.round(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.sodiumMg / base),
  };

  const scale = safeServings / base;
  const selectedTotal: OrangeFruitNutritionTotals = {
    calories: Math.round(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.calories * scale),
    proteinG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.proteinG * scale),
    carbsG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.carbsG * scale),
    fatG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.fatG * scale),
    saturatedFatG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.saturatedFatG * scale),
    fibreG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.fibreG * scale),
    sugarG: round1(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.sugarG * scale),
    sodiumMg: Math.round(ORANGE_FRUIT_BASE_NUTRITION_10_SLICES.sodiumMg * scale),
  };

  return {perServing, selectedTotal};
}

export function formatOrangeFraction(value: number): string {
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

export function formatScaledOrangeQuantity(
  ing: OrangeFruitIngredient,
  servings: number,
): string {
  const scale = servings / ORANGE_FRUIT_META.baseServings;

  if (ing.metricUnit === 'large') {
    const scaledEggs = ing.metricAmount * scale;
    const roundedEggs = Math.max(0.5, Math.round(scaledEggs * 2) / 2);
    return `${formatOrangeFraction(roundedEggs)} large`;
  }

  const scaledMetric = ing.metricAmount * scale;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : (Math.round(scaledMetric * 10) / 10).toString();

  if (ing.cupAmount && ing.cupUnit) {
    const scaledCup = ing.cupAmount * scale;
    const cupText = formatOrangeFraction(scaledCup);
    let unitLabel: string = ing.cupUnit;
    if (ing.cupUnit === 'cups' || ing.cupUnit === 'cup') {
      unitLabel = scaledCup > 1.05 ? 'cups' : 'cup';
    }
    return `${formattedMetric} ${ing.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ing.metricUnit}`;
}
