export const EGGLESS_LEMON_SLUG = 'easy-eggless-lemon-cake';

export const EGGLESS_LEMON_PATH =
  '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake';

export const EGGLESS_LEMON_IMAGES = {
  // Dedicated unique hero photograph — used ONLY in the hero position & card/SEO metadata, never as a step image
  hero: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
  // Exact 23 supplied photographs in exact supplied chronological sequence (Steps 1–23)
  step01: '/src/assets/images/easy-eggless-lemon-cake-step-01-ingredients.webp',
  step02: '/src/assets/images/easy-eggless-lemon-cake-step-02-prepare-pan.webp',
  step03: '/src/assets/images/easy-eggless-lemon-cake-step-03-preheat-oven.webp',
  step04: '/src/assets/images/easy-eggless-lemon-cake-step-04-zest-lemons.webp',
  step05: '/src/assets/images/easy-eggless-lemon-cake-step-05-juice-lemons.webp',
  step06: '/src/assets/images/easy-eggless-lemon-cake-step-06-sift-dry.webp',
  step07: '/src/assets/images/easy-eggless-lemon-cake-step-07-yogurt-sugar.webp',
  step08: '/src/assets/images/easy-eggless-lemon-cake-step-08-oil-vanilla.webp',
  step09: '/src/assets/images/easy-eggless-lemon-cake-step-09-zest-juice.webp',
  step10: '/src/assets/images/easy-eggless-lemon-cake-step-10-mix-wet.webp',
  step11: '/src/assets/images/easy-eggless-lemon-cake-step-11-add-dry.webp',
  step12: '/src/assets/images/easy-eggless-lemon-cake-step-12-add-milk.webp',
  step13: '/src/assets/images/easy-eggless-lemon-cake-step-13-batter-ribbon.webp',
  step14: '/src/assets/images/easy-eggless-lemon-cake-step-14-pour-batter.webp',
  step15: '/src/assets/images/easy-eggless-lemon-cake-step-15-level-batter.webp',
  step16: '/src/assets/images/easy-eggless-lemon-cake-step-16-bake-cake.webp',
  step17: '/src/assets/images/easy-eggless-lemon-cake-step-17-toothpick-test.webp',
  step18: '/src/assets/images/easy-eggless-lemon-cake-step-18-cool-in-pan.webp',
  step19: '/src/assets/images/easy-eggless-lemon-cake-step-19-cooling-rack.webp',
  step20: '/src/assets/images/easy-eggless-lemon-cake-step-20-cool-completely.webp',
  step21: '/src/assets/images/easy-eggless-lemon-cake-step-21-prepare-glaze.webp',
  step22: '/src/assets/images/easy-eggless-lemon-cake-step-22-glaze-cake.webp',
  step23: '/src/assets/images/easy-eggless-lemon-cake-step-23-slice-serve.webp',
} as const;

export const EGGLESS_LEMON_META = {
  title: 'Easy Eggless Lemon Cake Recipe – Moist & Zesty Homemade Cake',
  seoTitle: 'Easy Eggless Lemon Cake Recipe – Moist & Zesty Homemade Cake | CRAVE & COOK',
  metaDescription:
    'Make a soft, moist, and zesty Easy Eggless Lemon Cake at home using plain yogurt, fresh lemon zest, and fresh lemon juice. Complete step-by-step recipe with optional lemon glaze, serving calculator, converter, and 10 FAQs.',
  shortSummary:
    'A soft, fluffy, completely egg-free homemade lemon cake made with plain yogurt, neutral oil, fresh lemon zest, and bright lemon juice—finished with a simple optional lemon glaze.',
  primaryKeyword: 'Easy Eggless Lemon Cake Recipe',
  secondaryKeywords: [
    'Eggless Lemon Cake',
    'Moist Eggless Lemon Cake',
    'Zesty Lemon Cake Without Eggs',
    'Homemade Eggless Lemon Cake',
    'Easy Lemon Cake Without Eggs',
    'Soft Eggless Lemon Cake',
    'Fluffy Eggless Lemon Cake',
    'Eggless Lemon Loaf Cake',
    'Fresh Lemon Cake Recipe',
    'Eggless Vanilla Lemon Cake',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Lemon & Citrus Cakes',
  subcategorySlug: 'lemon-and-citrus-cakes',
  prepMinutes: 15,
  cookMinutes: 35,
  coolAndGlazeMinutes: 45,
  totalMinutes: 50,
  totalWithCoolingLabel: '50 mins active + bake (approx. 1 hr 35 mins with cooling)',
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
  diet: 'Egg-Free · Vegetarian',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  heroAlt:
    'Freshly baked Easy Eggless Lemon Cake glazed with glossy white lemon icing, fresh lemon zest, lemon slices, and mint leaves, with a cut slice showing a soft, moist yellow crumb',
  tags: ['Eggless', 'Lemon & Citrus', 'Yogurt Cake', 'No Eggs', 'Optional Glaze'],
} as const;

export interface EgglessLemonQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump links as required
export const EGGLESS_LEMON_QUICK_JUMP: EgglessLemonQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type EgglessLemonIngredientGroup = 'Eggless Lemon Cake' | 'Optional Lemon Glaze & Garnish';

export interface EgglessLemonIngredient {
  id: string;
  group: EgglessLemonIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const EGGLESS_LEMON_INGREDIENTS: EgglessLemonIngredient[] = [
  // Group 1 — Eggless Lemon Cake
  {
    id: 'flour',
    group: 'Eggless Lemon Cake',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 195,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'cups',
    note: 'Weighed accurately or spooned and leveled for a soft, airy crumb',
    schemaLine: '195 g (1 1/2 cups) all-purpose flour',
  },
  {
    id: 'granulated-sugar',
    group: 'Eggless Lemon Cake',
    name: 'Granulated white sugar',
    metricAmount: 165,
    metricUnit: 'g',
    cupAmount: 0.8125,
    cupUnit: 'cup',
    note: 'Approximately ¾ cup + 1 tbsp; balances fresh citrus acidity and locks in tenderness',
    schemaLine: '165 g (3/4 cup plus 1 tablespoon) granulated white sugar',
  },
  {
    id: 'plain-yogurt',
    group: 'Eggless Lemon Cake',
    name: 'Plain whole-milk yogurt (curd), room temperature',
    metricAmount: 180,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Primary egg replacement—adds moisture, tender structure, and mild acidity to activate baking soda',
    schemaLine: '180 g (3/4 cup) plain whole-milk yogurt, room temperature',
  },
  {
    id: 'vegetable-oil',
    group: 'Eggless Lemon Cake',
    name: 'Neutral vegetable oil',
    metricAmount: 80,
    metricUnit: 'ml',
    cupAmount: 0.333,
    cupUnit: 'cup',
    note: 'Sunflower, canola, or light olive oil—stays liquid when cool so the eggless crumb stays moist',
    schemaLine: '80 ml (1/3 cup) neutral vegetable oil',
  },
  {
    id: 'whole-milk',
    group: 'Eggless Lemon Cake',
    name: 'Whole milk, room temperature',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: 'Brings the egg-free batter to a smooth, pourable ribbon consistency',
    schemaLine: '120 ml (1/2 cup) whole milk, room temperature',
  },
  {
    id: 'lemon-zest',
    group: 'Eggless Lemon Cake',
    name: 'Fresh lemon zest, finely grated',
    metricAmount: 12,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'From about 2 large unwaxed lemons—grate only the bright yellow peel and avoid bitter white pith',
    schemaLine: '12 g (2 tablespoons) finely grated fresh lemon zest',
  },
  {
    id: 'lemon-juice',
    group: 'Eggless Lemon Cake',
    name: 'Freshly squeezed lemon juice, strained',
    metricAmount: 45,
    metricUnit: 'ml',
    cupAmount: 3,
    cupUnit: 'tbsp',
    note: 'Adds bright citrus tang and works with plain yogurt to trigger gentle leavening',
    schemaLine: '45 ml (3 tablespoons) freshly squeezed lemon juice',
  },
  {
    id: 'vanilla-extract',
    group: 'Eggless Lemon Cake',
    name: 'Pure vanilla extract',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Softens sharp citrus edges and enhances the bakery-style aroma',
    schemaLine: '5 ml (1 teaspoon) pure vanilla extract',
  },
  {
    id: 'baking-powder',
    group: 'Eggless Lemon Cake',
    name: 'Baking powder',
    metricAmount: 6,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'tsp',
    note: 'Check freshness before baking for reliable height without eggs',
    schemaLine: '6 g (1 1/2 teaspoons) baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Eggless Lemon Cake',
    name: 'Baking soda (bicarbonate of soda)',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Reacts with plain yogurt and lemon juice to create an airy, springy crumb',
    schemaLine: '2.5 g (1/2 teaspoon) baking soda',
  },
  {
    id: 'salt',
    group: 'Eggless Lemon Cake',
    name: 'Fine sea salt',
    metricAmount: 1.5,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'tsp',
    note: 'Enhances lemon brightness and rounds out sweetness',
    schemaLine: '1.5 g (1/4 teaspoon) fine sea salt',
  },

  // Group 2 — Optional Lemon Glaze & Garnish
  {
    id: 'glaze-powdered-sugar',
    group: 'Optional Lemon Glaze & Garnish',
    name: 'Powdered (icing) sugar, sifted',
    metricAmount: 120,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: 'Optional—creates a smooth, glossy white lemon glaze once the cake is fully cool',
    schemaLine: '120 g (1 cup) powdered icing sugar, sifted (for optional glaze)',
  },
  {
    id: 'glaze-lemon-juice',
    group: 'Optional Lemon Glaze & Garnish',
    name: 'Freshly squeezed lemon juice (for glaze)',
    metricAmount: 22,
    metricUnit: 'ml',
    cupAmount: 1.5,
    cupUnit: 'tbsp',
    note: 'Add a few drops more if needed until the glaze pours in a thick, glossy ribbon',
    schemaLine: '22 ml (1 1/2 tablespoons) fresh lemon juice (for optional glaze)',
  },
  {
    id: 'garnish-lemon-zest',
    group: 'Optional Lemon Glaze & Garnish',
    name: 'Extra fresh lemon zest (for garnish)',
    metricAmount: 3,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tbsp',
    note: 'Sprinkled over the fresh glaze for colour and natural citrus aroma',
    schemaLine: '3 g (1/2 tablespoon) fresh lemon zest for garnish (optional)',
  },
];

export interface EgglessLemonEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
}

export const EGGLESS_LEMON_EQUIPMENT: EgglessLemonEquipmentItem[] = [
  {
    name: '8-inch (20 cm) round cake pan & parchment paper',
    purpose: 'Gives the eggless batter even depth, golden edges, and clean release after baking.',
    alternative: 'An 8.5 × 4.5-inch (21 × 11 cm) loaf pan also works—extend bake time to 42–50 minutes and test early.',
  },
  {
    name: 'Two medium-to-large mixing bowls',
    purpose: 'Keeps dry ingredients sifted separately from the yogurt-sugar-oil wet base until folding.',
    alternative: 'Any heatproof glass, ceramic, or stainless-steel kitchen bowls.',
  },
  {
    name: 'Digital kitchen scale & measuring spoons',
    purpose: 'Weighing flour, sugar, and yogurt prevents dense or dry eggless crumbs.',
    alternative: 'Standard dry measuring cups (spoon-and-level method) plus liquid measuring jug.',
  },
  {
    name: 'Balloon hand whisk & silicone spatula',
    purpose: 'Whisk emulsifies the yogurt, sugar, oil, and lemon smoothly; spatula folds dry flour gently without overmixing.',
    alternative: 'Electric hand mixer on low speed for wet ingredients, then wooden spoon for folding.',
  },
  {
    name: 'Fine-mesh sieve',
    purpose: 'Aerates flour, baking powder, baking soda, and salt together and removes powdered-sugar lumps for the glaze.',
    alternative: 'Whisk dry ingredients thoroughly for 30 seconds in a bowl if a sieve is unavailable.',
  },
  {
    name: 'Fine lemon zester or box grater & citrus juicer',
    purpose: 'Captures fragrant yellow lemon zest cleanly without bitter pith and extracts seed-free lemon juice.',
    alternative: 'Fine side of a handheld cheese grater and squeezing halved lemons through a small strainer.',
  },
  {
    name: 'Wire cooling rack & wooden toothpick',
    purpose: 'Toothpick checks centre doneness accurately; cooling rack lets steam escape so the bottom never turns soggy.',
    alternative: 'A thin metal cake tester or skewer, and a clean oven rack resting on trivets.',
  },
];

export interface EgglessLemonStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  isOptional?: boolean;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

// Complete 23-step chronological sequence mapped 1:1 to all 23 supplied photographs
export const EGGLESS_LEMON_STEPS: EgglessLemonStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Gather and Measure All Ingredients Accurately',
    instruction:
      'Set out all cake ingredients—195 g all-purpose flour, 165 g granulated sugar, 180 g plain whole-milk yogurt, 80 ml neutral vegetable oil, 120 ml whole milk, 2 large unwaxed fresh lemons, 5 ml vanilla extract, 6 g baking powder, 2.5 g baking soda, and 1.5 g fine salt. Bring the yogurt and milk to room temperature (about 20 minutes on the counter) so the wet mixture emulsifies smoothly.',
    tip: 'Weighing flour and yogurt on a digital scale gives the most reliable soft eggless texture.',
    durationHint: '5 mins',
    image: EGGLESS_LEMON_IMAGES.step01,
    imageAlt: 'Step 1 – All measured eggless lemon cake ingredients neatly arranged on a marble counter',
    imageCaption: 'Step 1: Measure every cake ingredient in advance and let yogurt and milk reach room temperature.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Prep',
    title: 'Prepare the 8-Inch Round Cake Pan',
    instruction:
      'Lightly grease the bottom and inner sides of an 8-inch (20 cm) round cake pan with a thin film of neutral oil or butter. Line the base with a fitted round of parchment paper so the tender eggless cake releases cleanly without sticking.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_IMAGES.step02,
    imageAlt: 'Step 2 – 8-inch round cake pan greased and lined neatly with parchment paper',
    imageCaption: 'Step 2: Grease the 8-inch cake pan and line the bottom with parchment paper.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Oven Setup',
    title: 'Preheat the Oven to 180°C (350°F)',
    instruction:
      'Position an oven rack in the centre of your oven and preheat to 180°C (160°C fan / 350°F) for at least 10–15 minutes. Because baking soda begins reacting as soon as wet and dry ingredients meet, the oven must already be fully heated when the batter is ready.',
    durationHint: '10–15 mins preheat',
    image: EGGLESS_LEMON_IMAGES.step03,
    imageAlt: 'Step 3 – Oven dial set to 180°C for baking the eggless lemon cake',
    imageCaption: 'Step 3: Preheat the oven to 180°C (160°C fan / 350°F) before mixing the batter.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Citrus Prep',
    title: 'Wash, Dry, and Zest the Lemons',
    instruction:
      'Scrub the fresh lemons under warm water and dry them completely with a clean kitchen towel. Using a fine grater or microplane, grate only the bright yellow outer peel until you have 2 tablespoons (12 g) of fresh lemon zest (plus ½ tablespoon extra if garnishing the glazed cake).',
    tip: 'Stop grating as soon as you see the pale white pith underneath—the white pith tastes bitter.',
    durationHint: '3 mins',
    image: EGGLESS_LEMON_IMAGES.step04,
    imageAlt: 'Step 4 – Fresh whole lemons beside a stainless grater and glass bowl of finely grated yellow lemon zest',
    imageCaption: 'Step 4: Grate only the bright yellow outer peel for fragrant natural citrus aroma.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Citrus Prep',
    title: 'Juice the Lemons and Measure Accurately',
    instruction:
      'Slice the zested lemons in half and squeeze them on a citrus juicer. Strain out any seeds or coarse pulp, then measure exactly 45 ml (3 tablespoons) of fresh lemon juice for the cake batter, setting aside another 22 ml (1½ tablespoons) if you plan to make the optional lemon glaze.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_IMAGES.step05,
    imageAlt: 'Step 5 – Glass citrus juicer filled with freshly squeezed lemon juice alongside halved lemons',
    imageCaption: 'Step 5: Squeeze and strain fresh lemon juice, then measure 45 ml (3 tbsp) for the batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Mixture',
    title: 'Sift the Dry Ingredients Together',
    instruction:
      'Place a fine-mesh sieve over a medium bowl and add 195 g all-purpose flour, 6 g (1½ teaspoons) baking powder, 2.5 g (½ teaspoon) baking soda, and 1.5 g (¼ teaspoon) fine sea salt. Sift thoroughly so the raising agents distribute evenly and no flour lumps remain.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_IMAGES.step06,
    imageAlt: 'Step 6 – Sifting flour, baking powder, baking soda, and salt through a fine-mesh sieve into a glass bowl',
    imageCaption: 'Step 6: Sift flour, baking powder, baking soda, and salt together for an even, airy rise.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Wet Mixture',
    title: 'Combine the Plain Yogurt and Granulated Sugar',
    instruction:
      'In a large mixing bowl, add 180 g (¾ cup) room-temperature plain yogurt and 165 g granulated sugar. Whisk vigorously for 45–60 seconds until the sugar starts dissolving and the mixture looks pale, smooth, and slightly creamy.',
    tip: 'Whisking sugar into yogurt first helps melt the granules so the baked crust develops a fine, even golden finish.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step07,
    imageAlt: 'Step 7 – Whisking plain yogurt and granulated sugar together in a large glass bowl',
    imageCaption: 'Step 7: Whisk room-temperature plain yogurt and granulated sugar until smooth and creamy.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Wet Mixture',
    title: 'Add Neutral Oil and Vanilla Extract',
    instruction:
      'Pour in 80 ml (⅓ cup) neutral vegetable oil and 5 ml (1 teaspoon) pure vanilla extract. Whisk steadily for 30 seconds until the oil is completely emulsified into the yogurt-sugar base with no oily streaks along the sides of the bowl.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step08,
    imageAlt: 'Step 8 – Neutral vegetable oil and vanilla extract added to the yogurt-sugar mixture with a balloon whisk',
    imageCaption: 'Step 8: Whisk in neutral vegetable oil and pure vanilla extract until fully emulsified.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Citrus Flavour',
    title: 'Add Fresh Lemon Zest and Measured Lemon Juice',
    instruction:
      'Add the 2 tablespoons (12 g) of freshly grated lemon zest and 45 ml (3 tablespoons) of strained fresh lemon juice directly to the wet bowl. Stir gently so the aromatic lemon oils disperse through the fat and yogurt.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_IMAGES.step09,
    imageAlt: 'Step 9 – Adding finely grated lemon zest and fresh lemon juice into the glass mixing bowl',
    imageCaption: 'Step 9: Incorporate fresh lemon zest and measured lemon juice into the wet mixture.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Wet Mixture',
    title: 'Mix the Wet Ingredients Well',
    instruction:
      'Whisk the combined wet ingredients for another 20–30 seconds until uniformly pale yellow, fragrant, and glossy, with tiny flecks of lemon zest evenly suspended throughout.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_IMAGES.step10,
    imageAlt: 'Step 10 – Smooth, emulsified lemon-scented wet cake mixture whisked in a glass bowl',
    imageCaption: 'Step 10: Whisk until the wet base is glossy, cohesive, and flecked with fresh lemon zest.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Combining Batter',
    title: 'Add the Sifted Dry Ingredients Gradually',
    instruction:
      'Switch from the whisk to a silicone spatula. Add about half of the sifted dry flour mixture to the wet bowl and gently fold using broad J-shaped sweeps until mostly incorporated.',
    tip: 'Adding dry ingredients in stages keeps the batter lump-free without forcing you to beat the flour aggressively.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step11,
    imageAlt: 'Step 11 – Folding sifted dry flour ingredients into the wet lemon mixture using a pink silicone spatula',
    imageCaption: 'Step 11: Fold in the sifted dry ingredients gradually using a silicone spatula.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Combining Batter',
    title: 'Add Milk and Remaining Dry Ingredients, Then Mix Gently',
    instruction:
      'Pour in 120 ml (½ cup) room-temperature whole milk along with the remaining dry ingredients. Fold gently from the bottom and sides of the bowl just until no dry pockets of flour remain—stop mixing as soon as the batter comes together.',
    tip: 'Overmixing develops gluten and makes eggless cakes dense or chewy instead of soft and fluffy.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step12,
    imageAlt: 'Step 12 – Gently mixing milk and remaining flour into a smooth pale-yellow eggless lemon batter with a pink spatula',
    imageCaption: 'Step 12: Add room-temperature milk and remaining flour, folding gently until just combined.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Consistency Check',
    title: 'Check the Final Batter Consistency',
    instruction:
      'Lift the spatula above the bowl to check the batter texture. It should be silky, lump-free, lightly airy from the yogurt-and-soda reaction, and fall back into the bowl in a thick, smooth ribbon that settles within a couple of seconds. If it feels overly stiff, fold in 1 extra tablespoon of milk.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_IMAGES.step13,
    imageAlt: 'Step 13 – Lifting smooth, silky lemon cake batter with a pink spatula showing proper ribbon consistency',
    imageCaption: 'Step 13: Verify the batter flows off the spatula in a smooth, thick ribbon without lumps.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Panning',
    title: 'Pour the Batter into the Prepared Pan',
    instruction:
      'Immediately transfer the finished batter into your greased, parchment-lined 8-inch round cake pan, using the silicone spatula to scrape every last bit cleanly from the bowl.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step14,
    imageAlt: 'Step 14 – Pouring smooth eggless lemon cake batter into the parchment-lined 8-inch round pan',
    imageCaption: 'Step 14: Transfer the batter promptly into the prepared 8-inch round pan.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Panning',
    title: 'Level the Batter Smoothly',
    instruction:
      'Use the back of your spatula to smooth the surface of the batter gently toward the edges so the cake bakes evenly. Tap the pan lightly on the counter twice to release any large trapped air pockets.',
    durationHint: '30 secs',
    image: EGGLESS_LEMON_IMAGES.step15,
    imageAlt: 'Step 15 – Smoothly leveled eggless lemon cake batter resting in the round cake pan ready for the oven',
    imageCaption: 'Step 15: Smooth the surface and give the pan two light taps to settle large air bubbles.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Baking',
    title: 'Bake at 180°C (350°F) for 30–40 Minutes',
    instruction:
      'Place the pan on the centre rack of the preheated 180°C (160°C fan / 350°F) oven and bake for 32–38 minutes (start checking at 30 minutes, up to 40 minutes depending on your oven). Avoid opening the oven door during the first 25 minutes so the eggless rise stays tall and even.',
    tip: 'If the top browns quickly after 28 minutes, loosely tent a sheet of foil over the pan while the centre finishes baking.',
    durationHint: '32–38 mins',
    image: EGGLESS_LEMON_IMAGES.step16,
    imageAlt: 'Step 16 – Golden eggless lemon cake rising and baking evenly inside the preheated oven',
    imageCaption: 'Step 16: Bake on the centre rack at 180°C (350°F) until risen, golden, and fragrant.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Doneness Test',
    title: 'Check Doneness with a Toothpick',
    instruction:
      'Remove the pan briefly to a trivet or cooling rack and insert a wooden toothpick or cake tester into the thickest centre of the cake. The cake is ready when the toothpick comes out clean or with a few moist crumbs attached—never wet liquid batter—and the top springs back lightly when pressed.',
    durationHint: '1 min',
    image: EGGLESS_LEMON_IMAGES.step17,
    imageAlt: 'Step 17 – Testing the centre of the freshly baked golden eggless lemon cake with a wooden toothpick',
    imageCaption: 'Step 17: Insert a toothpick into the centre—it should emerge clean or with a few moist crumbs.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Cooling',
    title: 'Cool the Cake in the Pan for 10–15 Minutes',
    instruction:
      'Set the cake pan on a wire cooling rack and let the cake rest undisturbed in the pan for 10–15 minutes. Eggless cakes are especially delicate right out of the oven; this short rest lets the crumb set firmly enough to release without cracking.',
    durationHint: '10–15 mins',
    image: EGGLESS_LEMON_IMAGES.step18,
    imageAlt: 'Step 18 – Baked golden eggless lemon cake cooling inside its round cake pan on a wire rack',
    imageCaption: 'Step 18: Let the cake rest in the pan on a cooling rack for 10–15 minutes to firm up.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Cooling',
    title: 'Transfer the Cake to a Wire Cooling Rack',
    instruction:
      'Run a thin butter knife or offset spatula gently around the inner rim of the pan if needed, invert the cake onto a plate, peel off the parchment circle from the base, and turn the cake right-side up onto the wire cooling rack.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_IMAGES.step19,
    imageAlt: 'Step 19 – Released round golden eggless lemon cake resting right-side up on a wire cooling rack',
    imageCaption: 'Step 19: Turn the cake out cleanly, peel away the parchment paper, and place it on a wire rack.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Cooling',
    title: 'Cool the Cake Completely',
    instruction:
      'Allow the cake to cool completely to room temperature on the wire rack (about 30–35 additional minutes). Cooling fully locks in internal moisture for clean slicing and ensures any optional glaze sets in a crisp, glossy layer instead of melting off.',
    tip: 'If you prefer a plain homemade eggless lemon cake without glaze, dust lightly with powdered sugar or serve straight from this stage.',
    durationHint: '30–35 mins',
    image: EGGLESS_LEMON_IMAGES.step20,
    imageAlt: 'Step 20 – Golden homemade eggless lemon cake cooling completely to room temperature on a wire rack',
    imageCaption: 'Step 20: Cool the cake completely to room temperature before glazing or slicing.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Optional Finishing',
    title: 'Prepare the Simple Lemon Glaze (Optional)',
    instruction:
      'In a small bowl, whisk 120 g (1 cup) sifted powdered sugar with 22 ml (1½ tablespoons) freshly squeezed lemon juice until completely smooth, glossy, and thick enough to slowly coat the back of a spoon. Adjust by ½ teaspoon of lemon juice if too stiff, or 1 tablespoon powdered sugar if too thin.',
    durationHint: '3 mins',
    isOptional: true,
    image: EGGLESS_LEMON_IMAGES.step21,
    imageAlt: 'Step 21 – Whisking sifted powdered sugar and fresh lemon juice into a smooth glossy lemon glaze in a glass bowl',
    imageCaption: 'Step 21 (Optional): Whisk sifted powdered sugar and fresh lemon juice until smooth and pourable.',
  },
  {
    stepNumber: 22,
    stageLabel: 'Optional Finishing',
    title: 'Glaze and Garnish the Completely Cooled Cake',
    instruction:
      'Place the completely cooled cake on a serving plate or cake stand. Spoon the lemon glaze slowly over the centre, guiding it gently toward the edges so natural drips cascade down the sides. Sprinkle immediately with the reserved ½ tablespoon of fresh lemon zest and let the glaze set for 10–15 minutes.',
    durationHint: '5 mins + 10 mins set',
    isOptional: true,
    image: EGGLESS_LEMON_IMAGES.step22,
    imageAlt: 'Step 22 – Spooning glossy white lemon glaze over the completely cooled eggless lemon cake with fresh lemon zest',
    imageCaption: 'Step 22 (Optional): Drizzle the glaze over the cooled cake and finish with fresh lemon zest.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Serving',
    title: 'Slice and Serve Your Homemade Eggless Lemon Cake',
    instruction:
      'Use a clean, sharp serrated or straight-edge knife to cut neat wedges—wiping the blade between cuts for tidy slices. Serve at room temperature alongside tea, coffee, fresh berries, or a spoonful of lightly sweetened yogurt.',
    durationHint: '2 mins',
    image: EGGLESS_LEMON_IMAGES.step23,
    imageAlt: 'Step 23 – Sliced glazed Easy Eggless Lemon Cake on a white ceramic plate revealing a soft, moist yellow crumb',
    imageCaption: 'Step 23: Slice cleanly and serve at room temperature to enjoy the tender, zesty crumb.',
  },
];

export const EGGLESS_LEMON_GLAZE_GUIDE = {
  intro:
    'This cake tastes wonderful completely plain or lightly dusted with powdered sugar, so glazing is entirely optional. When you want a bright sweet-tart bakery finish, this 3-minute lemon glaze adds an extra citrus pop without heavy buttercream frosting.',
  prepTime: '3–5 minutes (plus 10–15 minutes setting time)',
  consistency:
    'Thick, glossy, and slow-pouring—similar to warm honey. It should ribbon off a spoon and cling to the top of the cake rather than soaking straight through.',
  keyRules: [
    'Always cool the cake completely first: warm cake melts powdered-sugar glaze and turns it translucent and runny.',
    'Sift the 120 g (1 cup) powdered sugar before whisking so the glaze stays silky and free of tiny sugar lumps.',
    'Add fresh lemon juice gradually (start with 1½ tbsp / 22 ml, then add ¼–½ tsp at a time) until you hit the exact drizzle thickness you want.',
    'Sprinkle fresh lemon zest over the glaze while it is still wet so the zest adheres neatly as the glaze sets.',
  ],
  storageNote:
    'Allow the glaze to crust lightly for 10–15 minutes before covering. Store loosely tented or in a tall airtight cake dome so the lid does not smudge the glaze.',
};

export const EGGLESS_LEMON_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Weigh flour and yogurt accurately',
    detail:
      'Scooping flour straight from the bag can pack up to 30% extra flour into a measuring cup, which makes eggless cake dry or tight. Use a digital kitchen scale (195 g flour, 180 g yogurt) or spoon flour loosely into cups and level with a knife.',
  },
  {
    title: 'Use room-temperature yogurt and milk',
    detail:
      'Cold dairy straight from the refrigerator can cause oil to separate and slows down oven spring. Set plain yogurt and milk on the counter 20 minutes before mixing.',
  },
  {
    title: 'Rely on fresh lemon zest for true aroma',
    detail:
      'Most of a lemon’s fragrant citrus oils live in the bright yellow skin rather than the juice. Finely grating 2 full tablespoons of fresh zest perfumes the entire cake naturally.',
  },
  {
    title: 'Avoid grating the bitter white pith',
    detail:
      'Grate each section of the lemon with one or two light passes and rotate as soon as the pale white layer shows underneath.',
  },
  {
    title: 'Measure lemon juice accurately',
    detail:
      'Too much extra liquid acid can upset the balance with baking soda and leave an overly dense, wet crumb. Stick to 45 ml (3 tablespoons) inside the batter and put extra citrus punch into the optional glaze.',
  },
  {
    title: 'Fold gently and never overmix',
    detail:
      'Once the dry flour meets the wet yogurt base, switch to a silicone spatula and fold just until dry streaks disappear. Overworking the batter builds tough gluten strands.',
  },
  {
    title: 'Verify fresh baking powder and baking soda',
    detail:
      'Without eggs, your cake depends heavily on active chemical leaveners. Test baking powder in warm water (it should fizz briskly) and baking soda in a drop of lemon juice if your tins have been open for more than 6 months.',
  },
  {
    title: 'Avoid overbaking',
    detail:
      'Start testing at 30 minutes and pull the cake as soon as a toothpick emerges clean or with a few moist crumbs. Even 5 extra minutes in a hot oven can dry out a delicate eggless crumb.',
  },
  {
    title: 'Cool completely before glazing or slicing',
    detail:
      'Cutting into a hot eggless cake compresses the tender crumb and can make it look gummy. Let it rest 10–15 minutes in the pan, then cool fully on a wire rack.',
  },
];

export const EGGLESS_LEMON_STORAGE = {
  coolFirst:
    'Always cool the baked cake completely to room temperature before covering or wrapping. Trapping residual steam inside an airtight container creates condensation, softens the glaze, and shortens shelf life.',
  roomTemp:
    'In a cool, dry kitchen (around 18–22°C / 65–72°F), store plain or lemon-glazed cake in a clean airtight cake dome or sealed container at room temperature for up to 2–3 days for best quality. Keep away from direct sunlight and heat sources.',
  refrigerator:
    'In warm or humid weather (above 24°C / 75°F)—or if you add any perishable topping such as whipped cream or cream cheese—refrigerate promptly in an airtight container for up to 4–5 days. Bring chilled slices to room temperature for 15–20 minutes before serving so the oil-based crumb tastes extra soft.',
  freezer:
    'Freeze best unglazed (though glazed slices also freeze reasonably well once the glaze is firm). Wrap the cooled whole cake or individual slices tightly in plastic wrap, then a second layer of aluminium foil or a heavy freezer bag, label with the date, and freeze for up to 2–3 months for best quality.',
  thawing:
    'Thaw wrapped overnight in the refrigerator, then unwrap and bring to room temperature on the counter for 30–45 minutes before glazing or serving.',
  spoilageSigns:
    'Discard the cake immediately if you notice any visible mould, sour or fermented off-odours, slimy moisture on the crust, or an unusual bitter taste.',
};

export interface EgglessLemonFaq {
  id: string;
  question: string;
  answer: string;
}

// Explicit 10 recipe-specific FAQs required by user specification
export const EGGLESS_LEMON_FAQS: EgglessLemonFaq[] = [
  {
    id: 'faq-1',
    question: 'Can I make lemon cake without eggs?',
    answer:
      "Yes. You can make a soft and moist lemon cake without eggs by using a suitable egg-replacement combination. Plain yogurt is one option because it adds moisture and helps create a tender crumb. The recipe must balance the yogurt, liquid and raising agents correctly to support the cake's structure. Follow the quantities in this eggless recipe rather than simply removing eggs from a regular cake recipe.",
  },
  {
    id: 'faq-2',
    question: 'What can I use instead of eggs in an eggless cake?',
    answer:
      'Common egg substitutes include plain yogurt, curd, buttermilk, condensed milk and applesauce. However, they do not behave identically. Yogurt can add moisture and tenderness; buttermilk adds moisture and acidity; condensed milk adds sweetness and moisture, so sugar may need adjustment; and applesauce adds moisture but can make some cakes heavier. Choose an egg substitute designed for the particular cake formula. For this recipe, follow the specified yogurt-based egg-free formula rather than combining several substitutes without adjusting the recipe.',
  },
  {
    id: 'faq-3',
    question: 'What is the best eggless lemon cake recipe?',
    answer:
      'A good eggless lemon cake recipe balances flour, sugar, liquid, fat, acidity and raising agents. Fresh lemon zest gives the cake a fragrant citrus flavour, while a suitable egg replacement helps create a soft and tender crumb. This recipe uses a carefully balanced egg-free yogurt and oil method—accurate measurements, gentle mixing and correct baking time are important for the best result.',
  },
  {
    id: 'faq-4',
    question: 'How do I make a simple lemon cake at home?',
    answer:
      'To make a simple lemon cake at home, prepare the cake pan, measure the ingredients, combine the wet and dry mixtures separately where appropriate, and gently mix them into a smooth batter. Add fresh lemon zest and the measured lemon juice, transfer the batter to the pan and bake until a toothpick inserted in the centre comes out clean or with a few moist crumbs. Follow the full step-by-step instructions in this recipe for the eggless version.',
  },
  {
    id: 'faq-5',
    question: 'What can I use instead of eggs to keep an eggless lemon cake soft and moist?',
    answer:
      'Plain yogurt or curd is a practical option in a properly balanced eggless cake formula. It contributes moisture and acidity and can help produce a tender texture. Buttermilk or a suitable commercial egg replacer may also work in other formulations. Condensed milk and applesauce require additional adjustments to sweetness, moisture and structure. Do not replace eggs with an arbitrary quantity of another ingredient.',
  },
  {
    id: 'faq-6',
    question: 'Can I use bottled lemon juice instead of fresh lemons?',
    answer:
      'Yes, unsweetened bottled lemon juice can be used if fresh lemons are unavailable. However, fresh lemon juice generally provides a brighter flavour. Fresh lemon zest is especially valuable because it contains aromatic lemon oils that bottled juice cannot replace. For the best citrus flavour, use fresh zest whenever possible, and avoid using lemonade or sweetened lemon drinks as a direct substitute.',
  },
  {
    id: 'faq-7',
    question: 'Can I replace all-purpose flour with whole wheat flour or gluten-free flour?',
    answer:
      'You can adapt the recipe, but the texture may change. Whole wheat flour absorbs more liquid and can make the cake denser, so replacing all the all-purpose flour may require adjustments to the liquid and mixing method. For a gluten-free version, use a suitable gluten-free cake flour blend—results depend on the blend and whether it contains an appropriate binder. Note that the original recipe is made with wheat flour and is not gluten-free; treat flour substitutions as variations that may need testing.',
  },
  {
    id: 'faq-8',
    question: 'Can I substitute oil for butter, or butter for oil?',
    answer:
      "Oil can help make cakes moist because it remains liquid at room temperature, while butter contributes flavour and can provide a different crumb and structure. They are not always interchangeable in equal quantities. If adapting this recipe, use a suitable tested substitution ratio and adjust the other ingredients where necessary. Follow this recipe's neutral vegetable oil measurement for the most reliable, soft result.",
  },
  {
    id: 'faq-9',
    question: 'Can I make this eggless lemon cake vegan or dairy-free?',
    answer:
      'Yes, but the ingredients need careful adaptation. For a dairy-free version, use a suitable unsweetened plant-based yogurt and unsweetened plant milk alternative (this recipe already uses neutral oil instead of butter). Check that all other ingredients, including powdered sugar if glazing, are dairy-free and vegan-friendly. Keep in mind that the texture and rise may differ slightly from the original recipe, which uses dairy yogurt and whole milk and is therefore vegetarian and egg-free rather than vegan.',
  },
  {
    id: 'faq-10',
    question: "How do I make homemade buttermilk if I don't have any?",
    answer:
      'To make a simple buttermilk substitute, add approximately 1 tablespoon of lemon juice or white vinegar to 1 cup (240 ml) of milk, stir, and let it stand for around 5–10 minutes before using. The mixture may look slightly curdled, which is normal for this quick substitute. Use this only if a recipe calls for buttermilk—do not add extra liquid or acid to this formula, which already balances plain yogurt, whole milk, and measured lemon juice.',
  },
];

export interface EgglessLemonRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
}

// Real existing published CRAVE & COOK articles prioritized by Lemon & Citrus, Eggless, and Vanilla/Homemade Cakes
export const EGGLESS_LEMON_RELATED: EgglessLemonRelatedRecipe[] = [
  {
    title: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe',
    image: '/src/assets/images/lemon-blueberry-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Two soft 8-inch lemon cake layers studded with juicy blueberries and finished with tangy cream cheese frosting.',
    timeLabel: '55 mins active + bake',
  },
  {
    title: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe',
    image: '/src/assets/images/easy-lemon-pound-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Rich, velvety buttery lemon loaf cake scented with fresh zest and topped with a crisp citrus glaze.',
    timeLabel: '1 hr 15 mins',
  },
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Classic tender loaf soaked with warm crunchy lemon sugar drizzle for bright bakery-style flavour.',
    timeLabel: '1 hr 5 mins',
  },
  {
    title: 'Eggless Sponge Cake Recipe – Soft, Fluffy & Bakery-Style Sponge',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-sponge-cake-recipe',
    image: '/src/assets/images/eggless-sponge-cake-hero.webp',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary: 'Feather-light, reliable eggless vanilla sponge ideal for layering, frosting, or everyday tea-time slicing.',
    timeLabel: '45 mins',
  },
  {
    title: 'Super Easy Eggless Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/super-easy-eggless-marble-cake',
    image: '/src/assets/images/eggless-marble-cake-hero.webp',
    categoryLabel: 'Homemade Cakes',
    summary: 'Tender egg-free vanilla and cocoa swirl cake with clean zebra marbling and zero eggs required.',
    timeLabel: '55 mins',
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy & Homemade Classic',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary: 'Everyday soft vanilla cake with a delicate crumb and pure vanilla aroma for celebrations or afternoon tea.',
    timeLabel: '50 mins',
  },
];

// Ingredient-specific density data (grams per US cup of 240 ml)
export interface EgglessLemonConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const EGGLESS_LEMON_CONVERTER_INGREDIENTS: EgglessLemonConverterIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & leveled)', gramsPerCup: 130, note: '195 g = 1½ cups'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: '165 g ≈ ¾ cup + 1 tbsp'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar (sifted)', gramsPerCup: 120, note: '120 g = 1 cup'},
  {id: 'plain-yogurt', label: 'Plain Whole-Milk Yogurt (Curd)', gramsPerCup: 240, note: '180 g = ¾ cup'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: '120 ml = ½ cup'},
  {id: 'vegetable-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: '80 ml ≈ 73 g (⅓ cup)'},
  {id: 'butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '1 US stick = 113 g (½ cup)'},
  {id: 'lemon-juice', label: 'Fresh Lemon Juice', gramsPerCup: 244, note: '45 ml = 3 tbsp'},
];

// USDA-derived nutrition estimates for the complete 10-slice cake WITH optional lemon glaze
export interface EgglessLemonNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export const EGGLESS_LEMON_BASE_NUTRITION_10_SLICES: EgglessLemonNutritionTotals = {
  calories: 2683,
  proteinG: 30.7,
  carbsG: 457.3,
  fatG: 85.0,
  saturatedFatG: 11.8,
  fibreG: 7.1,
  sugarG: 300.3,
  sodiumMg: 2047,
};

export function calculateEgglessLemonNutrition(servings: number): {
  perServing: EgglessLemonNutritionTotals;
  selectedTotal: EgglessLemonNutritionTotals;
} {
  const safeServings = Math.max(1, Math.min(20, Math.round(servings)));
  const base = EGGLESS_LEMON_META.baseServings;
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const perServing: EgglessLemonNutritionTotals = {
    calories: Math.round(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.calories / base),
    proteinG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.proteinG / base),
    carbsG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.carbsG / base),
    fatG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.fatG / base),
    saturatedFatG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.saturatedFatG / base),
    fibreG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.fibreG / base),
    sugarG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.sugarG / base),
    sodiumMg: Math.round(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.sodiumMg / base),
  };

  const scale = safeServings / base;
  const selectedTotal: EgglessLemonNutritionTotals = {
    calories: Math.round(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.calories * scale),
    proteinG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.proteinG * scale),
    carbsG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.carbsG * scale),
    fatG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.fatG * scale),
    saturatedFatG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.saturatedFatG * scale),
    fibreG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.fibreG * scale),
    sugarG: round1(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.sugarG * scale),
    sodiumMg: Math.round(EGGLESS_LEMON_BASE_NUTRITION_10_SLICES.sodiumMg * scale),
  };

  return {perServing, selectedTotal};
}

export function formatReadableFraction(value: number): string {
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

export function formatScaledEgglessLemonQuantity(
  ing: EgglessLemonIngredient,
  servings: number,
): string {
  const scale = servings / EGGLESS_LEMON_META.baseServings;
  const scaledMetric = ing.metricAmount * scale;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : (Math.round(scaledMetric * 10) / 10).toString();

  if (ing.cupAmount && ing.cupUnit) {
    const scaledCup = ing.cupAmount * scale;
    const cupText = formatReadableFraction(scaledCup);
    let unitLabel: string = ing.cupUnit;
    if (ing.cupUnit === 'cups' || ing.cupUnit === 'cup') {
      unitLabel = scaledCup > 1.05 ? 'cups' : 'cup';
    }
    return `${formattedMetric} ${ing.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ing.metricUnit}`;
}
