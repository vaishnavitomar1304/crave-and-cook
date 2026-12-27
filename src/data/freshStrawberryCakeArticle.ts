export const FRESH_STRAWBERRY_SLUG = 'fresh-strawberry-cake';

// Reuses the existing Fruit Cakes subcategory slug ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const FRESH_STRAWBERRY_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake';

export const FRESH_STRAWBERRY_IMAGES = {
  // Dedicated separate round hero photograph — NEVER used as a step image
  hero: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
  // Exact 29 collage panels extracted 1:1 in supplied chronological sequence (Steps 1–29)
  step01: '/src/assets/images/fresh-strawberry-cake-step-01-finished-preview.webp',
  step02: '/src/assets/images/fresh-strawberry-cake-step-02-gather-ingredients.webp',
  step03: '/src/assets/images/fresh-strawberry-cake-step-03-prepare-round-pans.webp',
  step04: '/src/assets/images/fresh-strawberry-cake-step-04-wash-dry-strawberries.webp',
  step05: '/src/assets/images/fresh-strawberry-cake-step-05-hull-chop-strawberries.webp',
  step06: '/src/assets/images/fresh-strawberry-cake-step-06-make-strawberry-puree.webp',
  step07: '/src/assets/images/fresh-strawberry-cake-step-07-reduce-strawberry-puree.webp',
  step08: '/src/assets/images/fresh-strawberry-cake-step-08-cool-reduced-puree.webp',
  step09: '/src/assets/images/fresh-strawberry-cake-step-09-sift-dry-ingredients.webp',
  step10: '/src/assets/images/fresh-strawberry-cake-step-10-cream-butter-sugar.webp',
  step11: '/src/assets/images/fresh-strawberry-cake-step-11-add-eggs.webp',
  step12: '/src/assets/images/fresh-strawberry-cake-step-12-add-vanilla-extract.webp',
  step13: '/src/assets/images/fresh-strawberry-cake-step-13-zest-juice-lemons.webp',
  step14: '/src/assets/images/fresh-strawberry-cake-step-14-mix-lemon-zest-juice.webp',
  step15: '/src/assets/images/fresh-strawberry-cake-step-15-add-strawberry-puree.webp',
  step16: '/src/assets/images/fresh-strawberry-cake-step-16-mix-well-combined.webp',
  step17: '/src/assets/images/fresh-strawberry-cake-step-17-add-sifted-dry.webp',
  step18: '/src/assets/images/fresh-strawberry-cake-step-18-add-milk-mix.webp',
  step19: '/src/assets/images/fresh-strawberry-cake-step-19-fold-chopped-strawberries.webp',
  step20: '/src/assets/images/fresh-strawberry-cake-step-20-divide-batter-pans.webp',
  step21: '/src/assets/images/fresh-strawberry-cake-step-21-filled-cake-pans.webp',
  step22: '/src/assets/images/fresh-strawberry-cake-step-22-bake-preheated-oven.webp',
  step23: '/src/assets/images/fresh-strawberry-cake-step-23-baked-cake-layers.webp',
  step24: '/src/assets/images/fresh-strawberry-cake-step-24-cool-in-pans.webp',
  step25: '/src/assets/images/fresh-strawberry-cake-step-25-transfer-cooling-rack.webp',
  step26: '/src/assets/images/fresh-strawberry-cake-step-26-prepare-strawberry-frosting.webp',
  step27: '/src/assets/images/fresh-strawberry-cake-step-27-level-cake-layers.webp',
  step28: '/src/assets/images/fresh-strawberry-cake-step-28-apply-crumb-coat.webp',
  step29: '/src/assets/images/fresh-strawberry-cake-step-29-final-frosting-serve.webp',
} as const;

export const FRESH_STRAWBERRY_META = {
  title: 'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting',
  seoTitle:
    'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting | CRAVE & COOK',
  metaDescription:
    'Bake a moist, soft, and fluffy Fresh Strawberry Cake from scratch using real reduced strawberry puree, diced ripe berries, and homemade strawberry buttercream frosting. Complete 29-step visual guide, serving calculator, converter, nutrition calculator, and 16 FAQs.',
  shortSummary:
    'A soft, tender two-layer round strawberry cake flavoured with real reduced strawberry puree and juicy diced berries, finished in silky homemade strawberry buttercream and fresh strawberries.',
  primaryKeyword: 'Fresh Strawberry Cake Recipe',
  secondaryKeywords: [
    'Strawberry Cake Recipe',
    'Homemade Strawberry Cake',
    'Moist Strawberry Cake',
    'Fresh Strawberry Cake',
    'Soft and Fluffy Strawberry Cake',
    'Strawberry Cake with Fresh Strawberries',
    'Homemade Strawberry Frosting',
    'Strawberry Cake from Scratch',
    'Easy Strawberry Cake Recipe',
    'Strawberry Buttercream Cake',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 35,
  cookMinutes: 30,
  coolAndFrostMinutes: 65,
  totalMinutes: 65,
  totalWithCoolingLabel: '1 hr 5 mins active + bake (approx. 2 hrs 10 mins including cooling & frosting)',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  panSize: 'Two 8-inch (20 cm) round cake pans (greased and parchment-lined)',
  layersCount: 2,
  ovenTempCelsius: 180,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  difficulty: 'Medium · Confident Beginner-Friendly',
  cuisine: 'International Home Baking',
  diet: 'Vegetarian (Contains Eggs & Dairy)',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  heroAlt:
    'Round two-layer Fresh Strawberry Cake frosted in natural pastel pink homemade strawberry buttercream with piped rosettes, whole and halved fresh strawberries on top, and a neat plated slice showing moist strawberry cake crumb',
  tags: ['Fresh Strawberry', 'Layer Cake', 'Fruit Cakes', 'Strawberry Frosting', 'Real Fruit'],
} as const;

export interface FreshStrawberryQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump links as required
export const FRESH_STRAWBERRY_QUICK_JUMP: FreshStrawberryQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type FreshStrawberryIngredientGroup =
  | 'Strawberry Cake Layers'
  | 'Homemade Strawberry Frosting'
  | 'Optional Decoration';

export interface FreshStrawberryIngredient {
  id: string;
  group: FreshStrawberryIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const FRESH_STRAWBERRY_INGREDIENTS: FreshStrawberryIngredient[] = [
  // Group 1 — Strawberry Cake Layers
  {
    id: 'fresh-strawberries-cake',
    group: 'Strawberry Cake Layers',
    name: 'Fresh ripe strawberries, washed, dried, and hulled',
    metricAmount: 450,
    metricUnit: 'g',
    cupAmount: 3,
    cupUnit: 'cups',
    note: 'Divide: puree 360 g and reduce to 120 g (90 g for batter + 30 g for frosting); finely dice remaining 90 g and pat very dry for folding into batter',
    schemaLine: '450 g (3 cups) fresh ripe strawberries, washed, dried, and hulled (divided for puree and chopped fruit)',
  },
  {
    id: 'all-purpose-flour',
    group: 'Strawberry Cake Layers',
    name: 'All-purpose flour (plain flour)',
    metricAmount: 260,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Weighed accurately or spooned and leveled; reserve 1 tsp to toss lightly with the finely chopped strawberries',
    schemaLine: '260 g (2 cups) all-purpose flour',
  },
  {
    id: 'baking-powder',
    group: 'Strawberry Cake Layers',
    name: 'Baking powder',
    metricAmount: 10,
    metricUnit: 'g',
    cupAmount: 2.5,
    cupUnit: 'tsp',
    note: 'Ensure baking powder is fresh for tall, light, evenly risen round layers',
    schemaLine: '10 g (2 1/2 teaspoons) baking powder',
  },
  {
    id: 'salt-cake',
    group: 'Strawberry Cake Layers',
    name: 'Fine sea salt',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Sharpens natural berry aroma and balances sweetness',
    schemaLine: '2.5 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'unsalted-butter-cake',
    group: 'Strawberry Cake Layers',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 170,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Soft enough to indent gently with a fingertip (about 18–20°C), never melted or greasy',
    schemaLine: '170 g (3/4 cup) unsalted butter, softened to room temperature',
  },
  {
    id: 'granulated-sugar',
    group: 'Strawberry Cake Layers',
    name: 'Granulated white sugar',
    metricAmount: 250,
    metricUnit: 'g',
    cupAmount: 1.25,
    cupUnit: 'cups',
    note: 'Creams with butter to trap fine air bubbles for a fluffy, tender crumb',
    schemaLine: '250 g (1 1/4 cups) granulated white sugar',
  },
  {
    id: 'large-eggs',
    group: 'Strawberry Cake Layers',
    name: 'Large eggs, room temperature',
    metricAmount: 3,
    metricUnit: 'large',
    note: 'Standard egg-based cake (~150 g out of shell); room-temperature eggs emulsify smoothly without curdling',
    schemaLine: '3 large eggs, room temperature',
  },
  {
    id: 'vanilla-extract-cake',
    group: 'Strawberry Cake Layers',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Rounds out ripe strawberry sweetness with warm bakery depth',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract',
  },
  {
    id: 'lemon-zest-optional',
    group: 'Strawberry Cake Layers',
    name: 'Fresh lemon zest, finely grated (optional)',
    metricAmount: 5,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Optional citrus lift—brightens strawberry flavour without overpowering it',
    schemaLine: '5 g (1 teaspoon) finely grated fresh lemon zest (optional)',
  },
  {
    id: 'lemon-juice-optional',
    group: 'Strawberry Cake Layers',
    name: 'Freshly squeezed lemon juice (optional)',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Optional—adds subtle fresh brightness; do not exceed this measured quantity',
    schemaLine: '10 ml (2 teaspoons) freshly squeezed lemon juice (optional)',
  },
  {
    id: 'whole-milk',
    group: 'Strawberry Cake Layers',
    name: 'Whole milk, room temperature',
    metricAmount: 120,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: 'Added gently after the dry ingredients to achieve a smooth, cohesive cake batter',
    schemaLine: '120 ml (1/2 cup) whole milk, room temperature',
  },

  // Group 2 — Homemade Strawberry Frosting
  {
    id: 'frosting-butter',
    group: 'Homemade Strawberry Frosting',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 225,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: 'Two US sticks, cool-soft (not warm or glossy) so the buttercream whips thick and stable',
    schemaLine: '225 g (1 cup) unsalted butter, softened (for frosting)',
  },
  {
    id: 'frosting-powdered-sugar',
    group: 'Homemade Strawberry Frosting',
    name: 'Powdered (icing) sugar, sifted',
    metricAmount: 420,
    metricUnit: 'g',
    cupAmount: 3.5,
    cupUnit: 'cups',
    note: 'Sift before beating for lump-free, pipeable strawberry buttercream',
    schemaLine: '420 g (3 1/2 cups) powdered icing sugar, sifted (for frosting)',
  },
  {
    id: 'frosting-reduced-puree',
    group: 'Homemade Strawberry Frosting',
    name: 'Cooled reduced strawberry puree (reserved from cake prep)',
    metricAmount: 30,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Must be completely cold and thick so the buttercream stays silky and never splits; optionally add 2 tbsp finely ground freeze-dried strawberry powder for extra colour and berry intensity',
    schemaLine: '30 g (2 tablespoons) completely cooled reduced strawberry puree (for frosting)',
  },
  {
    id: 'frosting-vanilla',
    group: 'Homemade Strawberry Frosting',
    name: 'Pure vanilla extract',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Enhances the fresh berry notes in the buttercream',
    schemaLine: '5 ml (1 teaspoon) pure vanilla extract (for frosting)',
  },
  {
    id: 'frosting-cream',
    group: 'Homemade Strawberry Frosting',
    name: 'Heavy whipping cream or whole milk (as needed)',
    metricAmount: 15,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tbsp',
    note: 'Add only a teaspoon at a time if the frosting feels overly stiff after mixing in the puree',
    schemaLine: '15 ml (1 tablespoon) heavy whipping cream or whole milk, as needed (for frosting)',
  },
  {
    id: 'frosting-salt',
    group: 'Homemade Strawberry Frosting',
    name: 'Fine sea salt',
    metricAmount: 0.5,
    metricUnit: 'g',
    cupAmount: 0.125,
    cupUnit: 'tsp',
    note: 'A tiny pinch cuts excessive sweetness in buttercream',
    schemaLine: '1/8 teaspoon fine sea salt (for frosting)',
  },

  // Group 3 — Optional Decoration
  {
    id: 'garnish-strawberries',
    group: 'Optional Decoration',
    name: 'Fresh ripe strawberries, washed and thoroughly dried',
    metricAmount: 150,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: 'Leave whole with bright green leaves or slice in half cleanly just before decorating the round cake top',
    schemaLine: '150 g (1 cup) fresh ripe strawberries, whole and halved for decoration',
  },
];

export interface FreshStrawberryEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
}

export const FRESH_STRAWBERRY_EQUIPMENT: FreshStrawberryEquipmentItem[] = [
  {
    name: 'Two 8-inch (20 cm) round cake pans & parchment circles',
    purpose: 'Bakes two even, circular strawberry cake layers with clean release.',
    alternative: 'Two 9-inch (23 cm) round pans produce slightly thinner layers—reduce bake time by 3–5 minutes.',
  },
  {
    name: 'Food processor or blender & small heavy saucepan',
    purpose: 'Blends fresh berries into smooth puree and reduces excess moisture into concentrated strawberry flavour.',
    alternative: 'Immersion stick blender in a tall jug plus any medium non-stick pot.',
  },
  {
    name: 'Digital kitchen scale & measuring spoons',
    purpose: 'Weighing flour, butter, sugar, and reduced puree keeps the fruit-to-batter moisture ratio accurate.',
    alternative: 'Standard dry measuring cups (spoon-and-level method) plus liquid measuring jug.',
  },
  {
    name: 'Electric hand mixer (or stand mixer) & mixing bowls',
    purpose: 'Creams butter and sugar light and airy and whips silky strawberry buttercream.',
    alternative: 'Sturdy balloon whisk and wooden spoon (allow extra mixing time for creaming).',
  },
  {
    name: 'Fine-mesh sieve, silicone spatula & colander',
    purpose: 'Colander drains washed berries; sieve aerates dry ingredients; spatula folds batter and chopped fruit gently.',
    alternative: 'Whisk dry ingredients thoroughly in a bowl if you do not have a sieve.',
  },
  {
    name: 'Wire cooling rack & wooden toothpick',
    purpose: 'Toothpick verifies centre doneness; wire rack cools layers completely before frosting.',
    alternative: 'Thin metal cake tester and clean oven racks set on trivets.',
  },
  {
    name: 'Cake turntable, serrated knife & offset spatula (helpful)',
    purpose: 'Makes leveling domes, spreading crumb coat, and smoothing pink frosting neat and effortless.',
    alternative: 'A flat serving plate and long butter knife or clean bench scraper.',
  },
];

export interface FreshStrawberryStep {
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
  imageCaption: string;
}

// Authoritative 29-step chronological sequence mapped strictly 1:1 to Collage Steps 1–29
export const FRESH_STRAWBERRY_STEPS: FreshStrawberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Finished Preview',
    title: 'Fresh Strawberry Cake: Finished Cake Preview',
    instruction:
      'Before starting, look at what you are building: a neatly circular two-layer homemade strawberry cake with a soft, evenly risen pink-tinted crumb speckled with real fruit, filled and coated in smooth pastel-pink strawberry buttercream, and crowned with fresh ripe strawberries. Use this preview as your visual reference throughout the recipe.',
    isPreview: true,
    image: FRESH_STRAWBERRY_IMAGES.step01,
    imageAlt: 'Step 1 – Finished round pink Fresh Strawberry Cake preview with fresh strawberries and a visible cut slice',
    imageCaption: 'Step 1 (Visual Preview): Two even round strawberry layers, silky pink buttercream, and fresh berry garnish.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Gather and Measure Ingredients',
    instruction:
      'Weigh and arrange all cake and frosting ingredients before turning on the mixer: 450 g fresh strawberries (plus 150 g for decoration), 260 g all-purpose flour, 10 g baking powder, 2.5 g salt, 170 g softened unsalted butter for the cake (plus 225 g for frosting), 250 g granulated sugar, 3 room-temperature large eggs, 120 ml room-temperature whole milk, vanilla extract, optional lemon, and 420 g powdered sugar.',
    tip: 'Bring butter, eggs, and milk to room temperature (about 30–45 minutes) so the cake batter emulsifies smoothly without curdling.',
    durationHint: '8 mins',
    image: FRESH_STRAWBERRY_IMAGES.step02,
    imageAlt: 'Step 2 – Measured Fresh Strawberry Cake ingredients arranged neatly in bowls including strawberries, flour, butter, sugar, milk, and eggs',
    imageCaption: 'Step 2: Measure all cake ingredients accurately in grams or cups before mixing.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Pan Prep',
    title: 'Prepare Round Cake Pans',
    instruction:
      'Preheat your oven to 180°C (160°C fan / 350°F) with a rack in the centre. Grease the bottoms and sides of two 8-inch (20 cm) round cake pans lightly with butter, then press a fitted circle of parchment (baking) paper cleanly into the base of each round pan.',
    durationHint: '3 mins',
    image: FRESH_STRAWBERRY_IMAGES.step03,
    imageAlt: 'Step 3 – Two 8-inch round cake pans greased and lined neatly with parchment paper rounds',
    imageCaption: 'Step 3: Grease two 8-inch round cake pans and line each base with parchment paper.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Strawberry Prep',
    title: 'Wash and Dry Strawberries',
    instruction:
      'Rinse all 450 g of fresh ripe strawberries gently under cool running water in a strainer or colander—keep the green hulls attached while washing so the berries do not absorb water. Drain well and pat every berry completely dry with clean paper towels or a lint-free kitchen cloth.',
    tip: 'Removing excess surface water prevents watery cake batter and keeps chopped berries from streaking.',
    durationHint: '4 mins',
    image: FRESH_STRAWBERRY_IMAGES.step04,
    imageAlt: 'Step 4 – Fresh whole red strawberries washed and draining in a stainless-steel strainer',
    imageCaption: 'Step 4: Wash whole strawberries gently in a strainer and pat completely dry.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Strawberry Prep',
    title: 'Hull and Chop Strawberries',
    instruction:
      'Trim off the green stems and hulls. Weigh 360 g of strawberries and chop them coarsely for pureeing. Weigh the remaining 90 g, dice them into small even pieces (about 5–6 mm / ¼ inch), lay them on fresh paper towels to blot away surface juice, and set aside for Step 19.',
    durationHint: '5 mins',
    image: FRESH_STRAWBERRY_IMAGES.step05,
    imageAlt: 'Step 5 – Hulled and chopped ripe red strawberries measured in a glass bowl',
    imageCaption: 'Step 5: Hull and divide strawberries—360 g coarsely chopped for puree, 90 g finely diced and blotted dry.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Strawberry Puree',
    title: 'Make Strawberry Puree',
    instruction:
      'Place the 360 g of coarsely chopped strawberries into a food processor or blender and process until completely smooth with no large fruit chunks remaining. Scrape down the sides once halfway through to catch any stray pieces.',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step06,
    imageAlt: 'Step 6 – Blending fresh strawberries into a vibrant smooth red puree inside a food processor',
    imageCaption: 'Step 6: Process the 360 g chopped strawberries into a smooth, lump-free puree.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Flavour Concentration',
    title: 'Cook and Reduce Strawberry Puree (Optional)',
    instruction:
      'Pour the smooth strawberry puree into a small heavy-bottomed saucepan over medium-low heat. Simmer gently for 12–15 minutes, stirring frequently with a silicone spatula so it does not scorch, until the puree thickens to a jammy consistency and reduces to 120 g (about ½ cup). This concentrates natural strawberry flavour and removes excess water that could make the cake dense.',
    tip: 'Keep heat gentle and stir around the edges often—do not boil aggressively or burn the fruit sugars.',
    durationHint: '12–15 mins',
    isOptional: true,
    image: FRESH_STRAWBERRY_IMAGES.step07,
    imageAlt: 'Step 7 – Simmering and stirring red strawberry puree in a saucepan with a pink silicone spatula',
    imageCaption: 'Step 7: Simmer puree gently until thickened to 120 g (½ cup) to concentrate natural berry flavour.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Cooling Puree',
    title: 'Cool the Reduced Strawberry Puree Completely',
    instruction:
      'Scrape the thickened strawberry reduction into a clean glass bowl and let it cool completely to room temperature (about 15–20 minutes; you can chill it briefly in the fridge to speed up cooling). Measure out 90 g (6 tablespoons) for the cake batter and reserve the remaining 30 g (2 tablespoons) chilled for the strawberry frosting.',
    tip: 'Never add warm puree to creamed butter or frosting—it will melt the butter and ruin the fluffy emulsion.',
    durationHint: '15–20 mins cool',
    image: FRESH_STRAWBERRY_IMAGES.step08,
    imageAlt: 'Step 8 – Thickened, concentrated red strawberry puree cooling completely in a clean glass bowl',
    imageCaption: 'Step 8: Transfer the reduced puree to a clean bowl and cool completely before using.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Dry Mixture',
    title: 'Sift Flour, Baking Powder, and Salt',
    instruction:
      'Place a fine-mesh sieve over a medium bowl and sift together 260 g (2 cups) all-purpose flour, 10 g (2½ teaspoons) baking powder, and 2.5 g (½ teaspoon) fine sea salt. Reserve 1 teaspoon of the sifted flour mixture to lightly dust the finely diced strawberries later.',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step09,
    imageAlt: 'Step 9 – Sifting all-purpose flour, baking powder, and salt through a fine sieve into a glass mixing bowl',
    imageCaption: 'Step 9: Sift flour, baking powder, and fine sea salt together for an airy, lump-free crumb.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Creaming Base',
    title: 'Cream Butter and Sugar',
    instruction:
      'In a large mixing bowl, beat 170 g (¾ cup) softened unsalted butter and 250 g (1¼ cups) granulated sugar on medium-high speed for 3–4 minutes until noticeably pale, fluffy, and increased in volume. Scrape down the sides and bottom of the bowl halfway through.',
    tip: 'Proper creaming traps fine air pockets that give homemade strawberry cake its soft, cloud-like rise.',
    durationHint: '3–4 mins',
    image: FRESH_STRAWBERRY_IMAGES.step10,
    imageAlt: 'Step 10 – Beating softened butter and granulated sugar with electric mixer beaters until light and fluffy',
    imageCaption: 'Step 10: Beat softened butter and granulated sugar for 3–4 minutes until pale and fluffy.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Adding Eggs',
    title: 'Add Eggs One at a Time',
    instruction:
      'Add the 3 room-temperature large eggs one at a time, beating on medium speed for about 20–30 seconds after each egg until fully blended before adding the next. Scrape down the bowl so no pockets of unmixed butter cling to the bottom.',
    tip: 'If the mixture looks slightly separated because an egg was cool, beat for 15 seconds longer or add 1 tablespoon of your measured flour—it will smooth right back out.',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step11,
    imageAlt: 'Step 11 – Adding room-temperature eggs into the creamed butter and sugar mixture with mixer beaters',
    imageCaption: 'Step 11: Beat in room-temperature eggs one at a time until smooth and emulsified.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Flavouring',
    title: 'Add Vanilla Extract',
    instruction:
      'Pour in 10 ml (2 teaspoons) pure vanilla extract and mix on low-medium speed for 15–20 seconds until thoroughly incorporated into the glossy, pale batter base.',
    durationHint: '30 secs',
    image: FRESH_STRAWBERRY_IMAGES.step12,
    imageAlt: 'Step 12 – Pouring pure vanilla extract into the pale creamed butter, sugar, and egg mixture',
    imageCaption: 'Step 12: Add 2 teaspoons pure vanilla extract and mix gently until evenly blended.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Optional Citrus Lift',
    title: 'Zest and Juice the Lemons (Optional)',
    instruction:
      'If using the optional citrus brightness, wash and dry a fresh lemon, finely grate 1 teaspoon (5 g) of yellow outer zest (avoiding bitter white pith), and squeeze 2 teaspoons (10 ml) of strained lemon juice. Skip straight to Step 15 if you prefer pure strawberry-vanilla flavour.',
    durationHint: '2 mins',
    isOptional: true,
    image: FRESH_STRAWBERRY_IMAGES.step13,
    imageAlt: 'Step 13 – Fresh lemon, stainless fine grater, grated lemon zest, and small pitcher of fresh lemon juice',
    imageCaption: 'Step 13 (Optional): Prepare 1 tsp fresh lemon zest and 2 tsp lemon juice to lift berry sweetness.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Optional Citrus Lift',
    title: 'Mix in Lemon Zest and Juice (Optional)',
    instruction:
      'Add the optional 1 teaspoon lemon zest and 2 teaspoons fresh lemon juice to the wet batter base and stir gently just until combined. Do not add extra lemon juice beyond the measured 10 ml so the batter stays balanced.',
    durationHint: '30 secs',
    isOptional: true,
    image: FRESH_STRAWBERRY_IMAGES.step14,
    imageAlt: 'Step 14 – Fresh yellow lemon zest added to the pale wet cake mixture ready for gentle stirring',
    imageCaption: 'Step 14 (Optional): Stir in the measured lemon zest and juice without exceeding the liquid ratio.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Adding Puree',
    title: 'Add Cooled Strawberry Puree to the Wet Mixture',
    instruction:
      'Spoon the 90 g (6 tablespoons) of completely cooled reduced strawberry puree directly onto the pale creamed mixture, reserving the remaining 30 g (2 tablespoons) for the frosting.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step15,
    imageAlt: 'Step 15 – Concentrated red strawberry puree spooned onto the pale yellow wet cake mixture in a glass bowl',
    imageCaption: 'Step 15: Add 90 g (6 tbsp) of completely cooled reduced strawberry puree to the wet base.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Combining Wet Base',
    title: 'Mix Until Well Combined',
    instruction:
      'Use a silicone spatula (or mixer on lowest speed) to fold and stir the strawberry puree smoothly through the wet base until the colour turns an even, natural blush pink. Do not overbeat—the mixture may look slightly textured before the flour goes in, which is completely normal.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step16,
    imageAlt: 'Step 16 – Smooth pastel pink strawberry wet cake mixture stirred evenly with a pink silicone spatula',
    imageCaption: 'Step 16: Stir until the strawberry puree blends evenly into a natural pink wet mixture.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Adding Dry Ingredients',
    title: 'Add Sifted Dry Ingredients',
    instruction:
      'Add the sifted flour, baking powder, and salt mixture to the pink wet bowl (in two halves for the gentlest fold). Begin folding gently with your silicone spatula using wide strokes from the bottom of the bowl upward.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step17,
    imageAlt: 'Step 17 – Sifted flour mixture heaped atop the pink strawberry cake base with a pink silicone spatula',
    imageCaption: 'Step 17: Add the sifted dry ingredients gently into the pink strawberry base.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Finishing Batter',
    title: 'Add Milk and Mix Until Smooth',
    instruction:
      'Pour in the 120 ml (½ cup) room-temperature whole milk gradually as you finish folding in the dry ingredients. Mix gently just until the batter is smooth, thick, and cohesive with no dry flour streaks left—do not add extra milk to thin it, and stop as soon as it is combined.',
    tip: 'A slightly thick, velvety batter holds diced strawberries evenly in suspension during baking.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step18,
    imageAlt: 'Step 18 – Smooth, velvety pink strawberry cake batter mixed gently after adding room-temperature milk',
    imageCaption: 'Step 18: Incorporate 120 ml whole milk gently until the pink cake batter is smooth and lump-free.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Adding Fresh Fruit',
    title: 'Fold in Chopped Strawberries',
    instruction:
      'Toss the 90 g of blotted-dry, finely diced fresh strawberries lightly with the reserved 1 teaspoon of measured flour, then scatter them over the batter. Fold gently 5–6 times with the silicone spatula just until evenly distributed—avoid crushing the fruit or overworking the batter.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step19,
    imageAlt: 'Step 19 – Finely chopped fresh red strawberries folded gently into the pastel pink cake batter',
    imageCaption: 'Step 19: Fold the patted-dry diced strawberries gently into the thick pink batter.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Panning',
    title: 'Divide Batter into Round Pans',
    instruction:
      'Pour and divide the pink strawberry batter evenly between the two prepared 8-inch (20 cm) round cake pans. Using a digital kitchen scale to weigh each filled pan guarantees two perfectly matched round layers that bake at the exact same rate.',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step20,
    imageAlt: 'Step 20 – Pouring smooth pink strawberry cake batter evenly into a prepared 8-inch round cake pan',
    imageCaption: 'Step 20: Divide the strawberry batter evenly between both parchment-lined 8-inch round pans.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Ready to Bake',
    title: 'Filled Cake Pans Ready to Bake',
    instruction:
      'Smooth the tops gently toward the edges with a spatula so both round layers bake flat and even, leaving ample room near the pan rims for rising. Tap each pan lightly on the counter twice to release trapped air pockets.',
    durationHint: '1 min',
    image: FRESH_STRAWBERRY_IMAGES.step21,
    imageAlt: 'Step 21 – Two 8-inch round cake pans evenly filled and smoothed with pink strawberry batter ready for the oven',
    imageCaption: 'Step 21: Level both filled round pans smoothly and tap lightly to settle air pockets.',
  },
  {
    stepNumber: 22,
    stageLabel: 'Baking',
    title: 'Bake in a Preheated Oven',
    instruction:
      'Place both round pans side by side on the centre rack of your preheated 180°C (160°C fan / 350°F) oven with space for air to circulate between them. Bake for 26–32 minutes without opening the oven door during the first 22 minutes (oven temperatures vary, so begin testing at 26 minutes).',
    durationHint: '26–32 mins',
    image: FRESH_STRAWBERRY_IMAGES.step22,
    imageAlt: 'Step 22 – Two round cake pans of strawberry batter baking side by side inside a preheated oven',
    imageCaption: 'Step 22: Bake at 180°C (160°C fan / 350°F) for 26–32 minutes until risen and lightly golden.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Doneness Check',
    title: 'Baked Strawberry Cake Layers',
    instruction:
      'Remove the two golden-pink round layers when the tops spring back lightly to a gentle touch, the edges pull faintly from the pan sides, and a wooden toothpick inserted into the centre of each cake comes out clean or with a few moist crumbs attached (never wet batter).',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step23,
    imageAlt: 'Step 23 – Two freshly baked golden-pink round strawberry cake layers sitting in their cake pans',
    imageCaption: 'Step 23: Confirm centre doneness with a toothpick—edges should be lightly golden and springy.',
  },
  {
    stepNumber: 24,
    stageLabel: 'Cooling',
    title: 'Cool in Pans for Approximately 10 Minutes',
    instruction:
      'Set both round pans on a wire rack and allow the cake layers to cool undisturbed in their pans for 10 minutes. Hot berry-studded layers are fragile right out of the oven; resting helps the crumb set cleanly without tearing.',
    durationHint: '10 mins',
    image: FRESH_STRAWBERRY_IMAGES.step24,
    imageAlt: 'Step 24 – Freshly baked round strawberry cake layer cooling inside its round pan on a wire rack',
    imageCaption: 'Step 24: Rest the baked layers in their round pans for 10 minutes so the crumb firms up.',
  },
  {
    stepNumber: 25,
    stageLabel: 'Cooling',
    title: 'Transfer to a Cooling Rack and Cool Completely',
    instruction:
      'Run a thin butter knife gently around the inner rim of each pan, invert onto a plate, peel off the parchment rounds, and turn both round cake layers right-side up onto a wire cooling rack. Cool completely to room temperature (45–60 minutes) before leveling or frosting.',
    tip: 'Never frost even slightly warm layers—buttercream will melt, slide, and lose its crisp piped shape.',
    durationHint: '45–60 mins cool',
    image: FRESH_STRAWBERRY_IMAGES.step25,
    imageAlt: 'Step 25 – Two released golden-pink round strawberry cake layers cooling completely on a wire cooling rack',
    imageCaption: 'Step 25: Release both round layers cleanly onto a wire rack and cool completely before frosting.',
  },
  {
    stepNumber: 26,
    stageLabel: 'Homemade Frosting',
    title: 'Prepare Homemade Strawberry Frosting',
    instruction:
      'Beat 225 g (1 cup) softened unsalted butter on medium-high speed for 2 minutes until creamy and pale. Reduce speed to low and gradually add 420 g (3½ cups) sifted powdered sugar, 30 g (2 tablespoons) completely cold reduced strawberry puree, 1 teaspoon vanilla extract, and ⅛ teaspoon salt. Beat on medium-high for 2 minutes until smooth, fluffy, and naturally pastel pink, adding up to 1 tablespoon heavy cream or milk only if needed for silky spreadability.',
    tip: 'For deeper pink colour and punchier berry flavour without adding moisture, beat in 2 tablespoons of finely sifted freeze-dried strawberry powder.',
    durationHint: '6 mins',
    image: FRESH_STRAWBERRY_IMAGES.step26,
    imageAlt: 'Step 26 – Whipping smooth pastel pink homemade strawberry buttercream frosting in a glass mixing bowl with electric beaters',
    imageCaption: 'Step 26: Whip butter, sifted powdered sugar, and cold reduced strawberry puree until silky and spreadable.',
  },
  {
    stepNumber: 27,
    stageLabel: 'Assembly Prep',
    title: 'Level the Cake Layers (If Needed)',
    instruction:
      'If either cooled round cake layer has a slight dome on top, use a long serrated bread knife or cake leveller to trim off just the thin domed crown in a gentle horizontal sawing motion so both round layers stack flat and sturdy. Skip trimming if your layers baked flat.',
    durationHint: '2 mins',
    image: FRESH_STRAWBERRY_IMAGES.step27,
    imageAlt: 'Step 27 – Leveling the top of a cooled round strawberry cake layer on a white cake stand with a long offset blade',
    imageCaption: 'Step 27: Gently trim any slight dome from the cooled round layers so the cake stacks evenly.',
  },
  {
    stepNumber: 28,
    stageLabel: 'Assembly',
    title: 'Fill, Stack, and Apply a Crumb Coat',
    instruction:
      'Place the first cooled round layer on a cake stand or turntable and spread an even 1 cm layer of strawberry frosting across the top (around 1 cup). Set the second round layer cleanly on top. Spread a very thin coat of frosting all over the top and sides to trap loose crumbs, then chill the cake in the refrigerator for 15–20 minutes until the crumb coat feels firm to the touch.',
    durationHint: '5 mins + 15–20 mins chill',
    image: FRESH_STRAWBERRY_IMAGES.step28,
    imageAlt: 'Step 28 – Round two-layer strawberry cake neatly sealed with a thin pink buttercream crumb coat on a white cake stand',
    imageCaption: 'Step 28: Stack the filled layers, apply a thin crumb coat to lock in crumbs, and chill 15–20 minutes.',
  },
  {
    stepNumber: 29,
    stageLabel: 'Final Decoration & Serve',
    title: 'Final Frosting, Fresh Strawberry Decoration, and Serve',
    instruction:
      'Spread the remaining strawberry buttercream smoothly over the chilled crumb coat using an offset spatula. Pipe decorative pink buttercream rosettes around the top border, arrange the thoroughly dried fresh halved and whole strawberries neatly on top, and slice with a clean, warm knife (wiping the blade between cuts) to serve crisp, beautiful wedges.',
    durationHint: '10 mins',
    image: FRESH_STRAWBERRY_IMAGES.step29,
    imageAlt: 'Step 29 – Finished round pastel pink Fresh Strawberry Cake decorated with piped frosting rosettes and fresh strawberries alongside a neat plated slice',
    imageCaption: 'Step 29: Smooth the final frosting coat, pipe border rosettes, top with fresh strawberries, and slice cleanly.',
  },
];

export const FRESH_STRAWBERRY_FROSTING_GUIDE = {
  selectedStyle: 'Homemade Real-Fruit Strawberry Buttercream',
  intro:
    'A classic American-style real-fruit strawberry buttercream gives this layer cake stable structure for neat round sides and piped rosettes while carrying genuine berry taste from our cold reduced strawberry puree—never greasy, never overly runny.',
  prepTime: '6–8 minutes (plus 15–20 minutes crumb-coat chill)',
  consistency:
    'Light, silky, and creamy—holds soft peaks on a spatula and glides smoothly across chilled cake layers without tearing the crumb.',
  moistureControl:
    'The secret to vibrant strawberry buttercream that never splits or weeps is keeping added liquid minimal. Use only 30 g (2 tablespoons) of thick, completely cold reduced puree; if you want stronger berry flavour or deeper pink colour, fold in 15–20 g (2–3 tablespoons) finely ground freeze-dried strawberry powder rather than extra liquid puree.',
  coolingAndAssembly: [
    'Wait until both 8-inch round layers are completely cool to room temperature before spreading a single spoonful of buttercream.',
    'Spread roughly 1 cup of frosting evenly between the two layers, then lock loose crumbs in with a thin crumb coat (Step 28) and chill 15–20 minutes.',
    'Finish with the remaining buttercream, pipe top rosettes, and add washed, thoroughly patted-dry fresh strawberries just before serving so fruit juices never bleed into the frosting (Step 29).',
  ],
  storageNote:
    'Because this cake is decorated with fresh strawberries and uses real fruit puree in dairy buttercream, keep the assembled frosted cake refrigerated in an airtight cake carrier and let slices rest at cool room temperature for 15–20 minutes before serving so the buttercream softens nicely.',
};

export const FRESH_STRAWBERRY_INGREDIENT_GUIDANCE: Array<{title: string; body: string}> = [
  {
    title: 'Fresh, Frozen & Freeze-Dried Strawberries',
    body: 'Ripe, fragrant fresh strawberries give bright natural flavour and are best for decorating and finely diced mix-ins. Frozen strawberries work well for making puree or cooked reduction—thaw and drain excess watery thaw liquid first. Freeze-dried strawberries grind into a concentrated berry powder with virtually zero moisture, ideal for boosting flavour and colour in buttercream or batter. Never swap one strawberry form for another by equal weight without adjusting moisture.',
  },
  {
    title: 'When & Why to Reduce Strawberry Puree',
    body: 'Fresh strawberries are roughly 90% water. Simmering pureed berries gently for 12–15 minutes evaporates excess water and concentrates natural fruit sugars and aroma so you get noticeable strawberry taste without turning the cake batter gummy or making buttercream runny. Always cool reduced puree completely before mixing. Not every strawberry cake requires reduction if its liquid ratio was balanced around raw puree, so follow the verified formula.',
  },
  {
    title: 'Preventing Chopped Strawberries from Sinking',
    body: 'Cut mix-in berries into small, uniform 5–6 mm dice, blot away every drop of surface juice on paper towels, toss lightly with 1 teaspoon of the measured flour, and fold gently into a thick, properly creamed batter. Avoid overloading the batter with large wet pieces.',
  },
  {
    title: 'Natural Strawberry Colour Expectations',
    body: 'Real reduced puree and freeze-dried strawberry powder tint cake and frosting a lovely soft natural dusty-rose or pastel pink without artificial food dye or gelatin packets. Natural pink tones bake slightly warmer and lighter than artificially dyed bakery cakes depending on berry ripeness.',
  },
  {
    title: 'Cake Flour vs. All-Purpose Flour',
    body: 'All-purpose flour gives dependable structure that easily supports fruit puree and diced berries in a stacked 2-layer round cake. Cake flour has lower protein and yields an even more delicate, velvet-soft crumb, though swapping directly can slightly change moisture absorption and rise—stick to the measured 260 g all-purpose flour here for the most predictable result.',
  },
  {
    title: 'Whole Eggs vs. Egg Whites (and Eggless Adaptation)',
    body: 'Some strawberry cakes use only egg whites to keep the crumb very pale pink, while this recipe uses 3 whole large eggs for richer flavour, tender yolk emulsification, and sturdy layer structure. Because eggs provide critical structure here, do not simply omit them—an eggless strawberry cake requires a separately balanced formula using an appropriate replacement such as plain yogurt and adjusted leavening.',
  },
];

export const FRESH_STRAWBERRY_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Pick ripe, deeply fragrant strawberries',
    detail:
      'Pale, under-ripe berries taste watery even when reduced. Look for berries that are bright red all the way to the hull with a strong sweet aroma.',
  },
  {
    title: 'Wash whole and dry thoroughly',
    detail:
      'Always rinse berries before hulling so water does not seep inside, then pat completely dry before chopping or decorating.',
  },
  {
    title: 'Cool the reduced puree completely',
    detail:
      'Warm puree melts softened butter and breaks the creamy emulsion in both cake batter and frosting. Chill briefly if short on time.',
  },
  {
    title: 'Weigh flour and reduced puree accurately',
    detail:
      'Using 260 g all-purpose flour and exactly 90 g reduced puree in the batter prevents dense, heavy layers.',
  },
  {
    title: 'Use room-temperature butter, eggs, and milk',
    detail:
      'Ingredients around 18–20°C blend into a smooth, aerated batter that rises evenly across both 8-inch round pans.',
  },
  {
    title: 'Stop mixing as soon as dry streaks vanish',
    detail:
      'Overmixing once the flour goes in develops tough gluten strands and collapses the delicate air whipped during creaming.',
  },
  {
    title: 'Divide batter evenly by weight',
    detail:
      'Weighing each filled 8-inch round pan ensures identical baking time and two evenly matched round cake layers.',
  },
  {
    title: 'Keep the oven door closed early & cool layers fully',
    detail:
      'Avoid peeking during the first 22 minutes so the centres do not dip, and let baked layers cool completely on a rack before leveling or frosting.',
  },
];

export const FRESH_STRAWBERRY_STORAGE = {
  coolFirst:
    'Allow freshly baked cake layers to cool completely to room temperature before wrapping, stacking, or frosting so trapped steam never creates sogginess or melted buttercream.',
  refrigerationRequired:
    'Because the finished cake contains real strawberry puree in dairy buttercream and fresh cut strawberry garnish, store the frosted cake in an airtight cake dome in the refrigerator. Do not leave the perishable frosted cake sitting out at room temperature for extended periods (no more than 2 hours in cool conditions, or 1 hour in warm kitchens).',
  bestQualityDuration:
    'Best quality is within 2–3 days refrigerated; food-safe refrigerated storage is up to 3–4 days (add fresh cut strawberry garnish on the day of serving when possible, as cut berries soften fastest). Bring chilled slices to cool room temperature for 15–20 minutes before eating so the butter-based crumb and frosting taste soft and fragrant.',
  freezingLayers:
    'Unfrosted, completely cooled round cake layers freeze wonderfully: wrap each layer tightly in two layers of plastic wrap plus aluminium foil, label with the date, and freeze for up to 2–3 months for best quality. Frosted cake slices without fresh fruit garnish can also be frozen wrapped for up to 1 month.',
  safeThawing:
    'Thaw wrapped frozen cake layers overnight in the refrigerator, then unwrap and bring to cool room temperature before frosting and garnishing with fresh berries.',
  spoilageSigns:
    'Discard immediately if you notice visible mould, weeping fermented fruit smell, sour dairy odour, slimy berries, or off-tasting frosting.',
};

export interface FreshStrawberryFaq {
  id: string;
  question: string;
  answer: string;
}

// Explicit 16 recipe-specific FAQs preserved in exact order with complete answers
export const FRESH_STRAWBERRY_FAQS: FreshStrawberryFaq[] = [
  {
    id: 'faq-1',
    question: 'Should I use fresh, frozen, or freeze-dried strawberries?',
    answer:
      'Fresh strawberries are a great choice when they are ripe, fragrant and naturally sweet. They provide fresh fruit flavour and work well for decoration, puree and chopped fruit when properly prepared. Frozen strawberries can also be used for puree or cooked strawberry reduction—thaw and drain them when necessary because they can release extra liquid. Freeze-dried strawberries provide concentrated strawberry flavour with very little added moisture; they can be ground into a powder and used in suitable cake or frosting formulas. Choose the strawberry form according to the recipe and do not replace fresh strawberries with the same weight of freeze-dried strawberries without adjusting the formula.',
  },
  {
    id: 'faq-2',
    question: 'Do I need to reduce the strawberry puree before adding it to the batter?',
    answer:
      'Not always—it depends on how much liquid the recipe is designed to handle. Reducing strawberry puree in a saucepan removes excess water and concentrates its flavour, which helps prevent the cake batter from becoming too wet and creates a more noticeable strawberry taste. Allow the reduced puree to cool completely before adding it to the batter. If a recipe has already been formulated for a specific amount of fresh puree, follow those quantities rather than reducing it unnecessarily.',
  },
  {
    id: 'faq-3',
    question: 'How do I prevent fresh chopped strawberries from sinking to the bottom of the cake?',
    answer:
      'Use small, evenly sized strawberry pieces and remove excess surface moisture before adding them to the batter. A light coating with a little of the measured flour may help in some cake batters, though it is not a guaranteed solution. Avoid adding too many large or wet strawberry pieces, use a batter with the correct consistency, fold the fruit in gently, and follow the measured quantities in the recipe so extra fruit does not weigh down the cake.',
  },
  {
    id: 'faq-4',
    question: 'Can I make strawberry cake without artificial food colouring or strawberry Jell-O?',
    answer:
      'Yes. You can make strawberry cake using real strawberries without relying on artificial food colouring or strawberry gelatin. Fresh or reduced strawberry puree and freeze-dried strawberry powder can add natural strawberry flavour and colour. Keep in mind that the natural pink colour may be lighter or less vibrant than a cake made with food colouring, depending on the strawberries and the recipe.',
  },
  {
    id: 'faq-5',
    question: 'Should I use cake flour or all-purpose flour for strawberry cake?',
    answer:
      'Both can work, but they create slightly different textures. Cake flour has a lower protein content and can produce a finer, softer crumb, while all-purpose flour is more widely available and makes a great strawberry cake when the recipe is balanced correctly. Use the flour specified in the recipe (all-purpose flour here) for the most reliable result rather than swapping without considering how it affects the batter.',
  },
  {
    id: 'faq-6',
    question: 'Why do some strawberry cake recipes call for only egg whites instead of whole eggs?',
    answer:
      'Some recipes use egg whites to create a lighter-coloured cake with a particular soft texture. Egg yolks contain fat and emulsifying components that add richness, colour and a different crumb. Using only egg whites can help preserve a pale cake colour when a light pink strawberry cake is desired, while whole eggs—used in this recipe—produce a delicious, rich, tender strawberry cake. The best choice depends on the desired flavour, colour and structure.',
  },
  {
    id: 'faq-7',
    question: 'What can I use as an egg substitute for an eggless strawberry cake?',
    answer:
      'Plain yogurt or curd can be used in some eggless cake formulas because it contributes moisture and acidity. Other options include buttermilk, applesauce and suitable commercial egg replacers, though these substitutes behave differently and are not interchangeable in equal quantities. For an eggless strawberry cake, use a formula specifically developed for an egg-free cake with adjusted moisture and raising agents—do not simply remove eggs from this standard strawberry cake recipe.',
  },
  {
    id: 'faq-8',
    question: 'Can I use oil instead of butter in strawberry cake?',
    answer:
      "Yes, oil can be used in some strawberry cake formulas, though it changes the flavour and texture. Oil helps a cake stay moist because it remains liquid at room temperature, whereas butter contributes a richer flavour and supports structure during creaming. They are not always interchangeable in equal quantities—use a suitable tested substitution ratio and adjust other ingredients if needed, or follow this recipe's unsalted butter for the most reliable result.",
  },
  {
    id: 'faq-9',
    question: 'What are some strawberry cake recipes?',
    answer:
      'Strawberry cake can be made in several ways depending on desired texture and flavour. Popular variations include fresh strawberry layer cake with strawberry buttercream, strawberry shortcake, strawberry sponge cake, strawberry pound cake, strawberry cake with cream cheese frosting, eggless strawberry cake, and strawberry cake with fresh fruit filling. This CRAVE & COOK recipe focuses on a soft homemade two-layer round strawberry cake with homemade strawberry frosting.',
  },
  {
    id: 'faq-10',
    question: 'How do you describe strawberry cake?',
    answer:
      'Strawberry cake is a sweet, tender cake with a fruity strawberry flavour and a soft crumb. Depending on the recipe, it may contain fresh strawberries, strawberry puree or freeze-dried strawberry powder, paired with strawberry buttercream, whipped cream or cream cheese frosting. Its flavour can range from lightly fruity to strongly strawberry-forward depending on the ingredients used.',
  },
  {
    id: 'faq-11',
    question: 'What are common strawberry cake mistakes?',
    answer:
      'Common mistakes include adding too much watery strawberry puree, using wet chopped strawberries, measuring flour incorrectly, overmixing the batter, using expired baking powder, baking at the wrong temperature, removing the cake before it is fully baked, frosting the cake before it has cooled completely, and adding too much liquid to strawberry frosting. Measure ingredients carefully, control excess moisture, and follow the baking and cooling instructions.',
  },
  {
    id: 'faq-12',
    question: 'What makes a strawberry cake better?',
    answer:
      'A delicious strawberry cake starts with flavourful strawberries and a balanced recipe. Use ripe fruit, concentrate strawberry flavour appropriately, measure ingredients accurately, avoid excess moisture, and do not overmix the batter or overbake the cake. A suitable homemade strawberry frosting, fresh strawberry decoration, and cooling layers completely before assembling elevate both flavour and presentation.',
  },
  {
    id: 'faq-13',
    question: 'How do you make a simple strawberry cake?',
    answer:
      'A simple strawberry cake is made by preparing a balanced cake batter, incorporating the measured strawberry puree and fruit, dividing the batter evenly between prepared round pans, and baking until the centre is fully cooked. After baking, cool the layers completely before frosting. Follow this recipe’s exact ingredient quantities and 29-step instructions for a reliable homemade result.',
  },
  {
    id: 'faq-14',
    question: "What's the secret to a perfect strawberry cake?",
    answer:
      'The key is balancing real strawberry flavour with the cake’s moisture and structure. Use flavourful ripe strawberries, control excess liquid by reducing the puree, measure flour accurately, avoid overmixing, bake at 180°C (350°F), and let the round layers cool completely before frosting. Pairing the layers with a concentrated real-fruit strawberry buttercream adds deep berry character without making the crumb soggy.',
  },
  {
    id: 'faq-15',
    question: 'What is a three-ingredient cake?',
    answer:
      'A three-ingredient cake is a simplified cake recipe made with only three main ingredients, depending on the particular formula. Some versions rely on prepared cake mix and shortcuts, while others combine basic pantry staples. A three-ingredient cake is not automatically equivalent to a traditional homemade strawberry layer cake made from scratch, so check the exact formula before treating it as a substitute.',
  },
  {
    id: 'faq-16',
    question: 'How can I make a two-ingredient strawberry cake?',
    answer:
      'Two-ingredient strawberry cake recipes usually depend on convenience ingredients, such as a prepared cake mix combined with a fruit-based ingredient or soda, and the exact method varies by recipe. They are quick simplified alternatives rather than a direct replacement for a scratch-made cake—for the best soft crumb and balanced natural strawberry flavour, follow the complete recipe in this article.',
  },
];

export interface FreshStrawberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
}

// Verified real published CRAVE & COOK articles (Fruit/Citrus Cakes, Vanilla Cakes, Homemade Layer Cakes)
export const FRESH_STRAWBERRY_RELATED: FreshStrawberryRelatedRecipe[] = [
  {
    title: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe',
    image: '/src/assets/images/lemon-blueberry-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Two soft 8-inch lemon layers loaded with juicy blueberries and tangy cream cheese frosting.',
    timeLabel: '55 mins active + bake',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Moist & Zesty Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Soft, fragrant egg-free lemon yogurt cake finished with a simple glossy citrus glaze.',
    timeLabel: '50 mins',
  },
  {
    title: 'Victoria Sponge Cake Recipe – Light & Classic Jam & Cream Cake',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe',
    image: '/src/assets/images/victoria-sponge-cake-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary: 'Classic two-layer British sponge filled with sweet strawberry jam and pillowy whipped cream.',
    timeLabel: '45 mins',
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy & Homemade Classic',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary: 'Tender everyday vanilla cake layers with a fine crumb ideal for berry fillings and buttercream.',
    timeLabel: '50 mins',
  },
  {
    title: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe',
    image: '/src/assets/images/easy-lemon-pound-cake-hero.webp',
    categoryLabel: 'Lemon & Citrus Cakes',
    summary: 'Velvety, buttery citrus loaf cake packed with fresh lemon zest and sweet lemon icing.',
    timeLabel: '1 hr 15 mins',
  },
  {
    title: 'Red Velvet Cake Recipe – Soft, Moist & Classic Cream Cheese Layers',
    path: '/recipes/category/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake',
    image: '/src/assets/images/red_velvet_hero_v3_1798088644644.jpg',
    categoryLabel: 'Red Velvet Cakes',
    summary: 'Celebration-ready two-layer velvety cocoa-buttermilk cake frosted in rich cream cheese icing.',
    timeLabel: '1 hr',
  },
];

// Ingredient-specific baking density data (grams per US cup of 240 ml)
export interface FreshStrawberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const FRESH_STRAWBERRY_CONVERTER_INGREDIENTS: FreshStrawberryConverterIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & leveled)', gramsPerCup: 130, note: '260 g = 2 cups'},
  {id: 'cake-flour', label: 'Cake Flour (sifted)', gramsPerCup: 115, note: 'Lighter density than AP flour'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: '250 g = 1¼ cups'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar (sifted)', gramsPerCup: 120, note: '420 g = 3½ cups'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '170 g = ¾ cup · 225 g = 1 cup'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: '120 ml = ½ cup'},
  {id: 'buttermilk', label: 'Buttermilk', gramsPerCup: 245, note: '240 ml ≈ 1 cup'},
  {id: 'neutral-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: 'Lighter than water/milk'},
  {id: 'strawberry-puree', label: 'Reduced Strawberry Puree', gramsPerCup: 240, note: '90 g ≈ 6 tbsp · 30 g ≈ 2 tbsp'},
  {id: 'chopped-strawberries', label: 'Fresh Chopped Strawberries', gramsPerCup: 150, note: '450 g ≈ 3 cups'},
];

export interface FreshStrawberryNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

// USDA-derived estimates for the complete frosted & garnished 12-slice round layer cake
export const FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES: FreshStrawberryNutritionTotals = {
  calories: 6924,
  proteinG: 57.4,
  carbsG: 927.2,
  fatG: 344.6,
  saturatedFatG: 211.5,
  fibreG: 19.4,
  sugarG: 700.3,
  sodiumMg: 2561,
};

export function calculateFreshStrawberryNutrition(servings: number): {
  perServing: FreshStrawberryNutritionTotals;
  selectedTotal: FreshStrawberryNutritionTotals;
} {
  const safeServings = Math.max(1, Math.min(20, Math.round(servings)));
  const base = FRESH_STRAWBERRY_META.baseServings;
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const perServing: FreshStrawberryNutritionTotals = {
    calories: Math.round(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.calories / base),
    proteinG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.proteinG / base),
    carbsG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.carbsG / base),
    fatG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.fatG / base),
    saturatedFatG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.saturatedFatG / base),
    fibreG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.fibreG / base),
    sugarG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.sugarG / base),
    sodiumMg: Math.round(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.sodiumMg / base),
  };

  const scale = safeServings / base;
  const selectedTotal: FreshStrawberryNutritionTotals = {
    calories: Math.round(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.calories * scale),
    proteinG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.proteinG * scale),
    carbsG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.carbsG * scale),
    fatG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.fatG * scale),
    saturatedFatG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.saturatedFatG * scale),
    fibreG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.fibreG * scale),
    sugarG: round1(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.sugarG * scale),
    sodiumMg: Math.round(FRESH_STRAWBERRY_BASE_NUTRITION_12_SLICES.sodiumMg * scale),
  };

  return {perServing, selectedTotal};
}

export function formatStrawberryFraction(value: number): string {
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

export function formatScaledStrawberryQuantity(
  ing: FreshStrawberryIngredient,
  servings: number,
): string {
  const scale = servings / FRESH_STRAWBERRY_META.baseServings;

  if (ing.metricUnit === 'large') {
    const scaledEggs = ing.metricAmount * scale;
    const roundedEggs = Math.max(0.5, Math.round(scaledEggs * 2) / 2);
    const eggText = formatStrawberryFraction(roundedEggs);
    return `${eggText} large`;
  }

  const scaledMetric = ing.metricAmount * scale;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : (Math.round(scaledMetric * 10) / 10).toString();

  if (ing.cupAmount && ing.cupUnit) {
    const scaledCup = ing.cupAmount * scale;
    const cupText = formatStrawberryFraction(scaledCup);
    let unitLabel: string = ing.cupUnit;
    if (ing.cupUnit === 'cups' || ing.cupUnit === 'cup') {
      unitLabel = scaledCup > 1.05 ? 'cups' : 'cup';
    }
    return `${formattedMetric} ${ing.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ing.metricUnit}`;
}
