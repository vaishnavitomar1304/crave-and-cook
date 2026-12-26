export const WHITE_CHOC_RASPBERRY_SLUG = 'white-chocolate-raspberry-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const WHITE_CHOC_RASPBERRY_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/white-chocolate-raspberry-cake';

export const WHITE_CHOC_RASPBERRY_IMAGES = {
  // Dedicated separate two-layer hero photograph — NEVER reused in ingredients, steps, or Part 12
  hero: '/src/assets/images/white_choc_raspberry_hero_1798313180676.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/white-chocolate-raspberry-ingredients.webp',
  // Dedicated Part 12 close-up of thick cooled raspberry filling & silky white chocolate buttercream
  fillingFrostingCloseUp: '/src/assets/images/white-chocolate-raspberry-filling-frosting.webp',
  // Complete 28 unique chronological step photographs (Steps 1–28)
  step01: '/src/assets/images/white-chocolate-raspberry-step-01.webp',
  step02: '/src/assets/images/white-chocolate-raspberry-step-02.webp',
  step03: '/src/assets/images/white-chocolate-raspberry-step-03.webp',
  step04: '/src/assets/images/white-chocolate-raspberry-step-04.webp',
  step05: '/src/assets/images/white-chocolate-raspberry-step-05.webp',
  step06: '/src/assets/images/white-chocolate-raspberry-step-06.webp',
  step07: '/src/assets/images/white-chocolate-raspberry-step-07.webp',
  step08: '/src/assets/images/white-chocolate-raspberry-step-08.webp',
  step09: '/src/assets/images/white-chocolate-raspberry-step-09.webp',
  step10: '/src/assets/images/white-chocolate-raspberry-step-10.webp',
  step11: '/src/assets/images/white-chocolate-raspberry-step-11.webp',
  step12: '/src/assets/images/white-chocolate-raspberry-step-12.webp',
  step13: '/src/assets/images/white-chocolate-raspberry-step-13.webp',
  step14: '/src/assets/images/white-chocolate-raspberry-step-14.webp',
  step15: '/src/assets/images/white-chocolate-raspberry-step-15.webp',
  step16: '/src/assets/images/white-chocolate-raspberry-step-16.webp',
  step17: '/src/assets/images/white-chocolate-raspberry-step-17.webp',
  step18: '/src/assets/images/white-chocolate-raspberry-step-18.webp',
  step19: '/src/assets/images/white-chocolate-raspberry-step-19.webp',
  step20: '/src/assets/images/white-chocolate-raspberry-step-20.webp',
  step21: '/src/assets/images/white-chocolate-raspberry-step-21.webp',
  step22: '/src/assets/images/white-chocolate-raspberry-step-22.webp',
  step23: '/src/assets/images/white-chocolate-raspberry-step-23.webp',
  step24: '/src/assets/images/white-chocolate-raspberry-step-24.webp',
  step25: '/src/assets/images/white-chocolate-raspberry-step-25.webp',
  step26: '/src/assets/images/white-chocolate-raspberry-step-26.webp',
  step27: '/src/assets/images/white-chocolate-raspberry-step-27.webp',
  step28: '/src/assets/images/white-chocolate-raspberry-step-28.webp',
} as const;

export const WHITE_CHOC_RASPBERRY_META = {
  title: 'White Chocolate Raspberry Cake Recipe – Moist, Creamy & Filled with Fresh Raspberries',
  seoTitle:
    'White Chocolate Raspberry Cake Recipe – Moist, Creamy & Filled with Fresh Raspberries | CRAVE & COOK',
  metaDescription:
    'Bake a homemade two-layer White Chocolate Raspberry Cake from scratch with melted real white chocolate sponge, tart homemade raspberry filling, and silky white chocolate buttercream. Includes 28 step photos, calculators, converter, and 10 FAQs.',
  shortSummary:
    'A soft, moist two-layer homemade white chocolate sponge dotted with fresh raspberries, layered with a bright, thick homemade raspberry filling and finished in silky real white chocolate buttercream.',
  primaryKeyword: 'White Chocolate Raspberry Cake',
  secondaryKeywords: [
    'White Chocolate Raspberry Cake Recipe',
    'Raspberry White Chocolate Cake',
    'White Chocolate Cake with Raspberries',
    'Fresh Raspberry Cake',
    'White Chocolate Raspberry Layer Cake',
    'Homemade White Chocolate Raspberry Cake',
    'Moist White Chocolate Cake',
    'Raspberry Cake Filling',
    'White Chocolate Buttercream',
    'White Chocolate Raspberry Frosting',
    'White Chocolate Cake from Scratch',
    'Raspberry Cake with White Chocolate Chips',
    'Eggless White Chocolate Raspberry Cake',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 35,
  cookMinutes: 29,
  totalMinutes: 64,
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  panSize: 'Two 8-inch (20 cm) round cake pans (2 inches deep, lined with parchment rounds)',
  layersLabel: '2 round layers with raspberry filling & buttercream',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  difficulty: 'Medium · Step-by-Step Guided',
  cuisine: 'Modern Bakery & International Home Baking',
  diet: 'Vegetarian (Contains Eggs & Dairy)',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  heroAlt:
    'Two-layer 8-inch homemade White Chocolate Raspberry Cake frosted in creamy ivory white chocolate buttercream topped with plump fresh ruby raspberries and white chocolate curls beside a plated slice showing moist raspberry-studded cake layers and glossy ruby raspberry filling',
  ingredientsAlt:
    'Overhead arrangement of measured White Chocolate Raspberry Cake ingredients in clear glass bowls on marble including all-purpose flour, granulated sugar, powdered sugar, chopped white chocolate bar, butter, eggs, buttermilk, heavy cream, fresh red raspberries, lemon, cornstarch, baking powder, salt, and vanilla extract',
  fillingFrostingAlt:
    'Close-up of thick glossy ruby-red cooled homemade raspberry cake filling on a silver spoon next to a clear glass bowl of smooth, silky ivory white chocolate buttercream',
  tags: [
    'White Chocolate',
    'Fresh Raspberries',
    'Layer Cake',
    'Fruit Cakes',
    'Scratch Baking',
  ],
} as const;

export interface WhiteChocRaspberryQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump options (Part 6)
export const WHITE_CHOC_RASPBERRY_QUICK_JUMP: WhiteChocRaspberryQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type WhiteChocRaspberryIngredientGroup =
  | 'Cake Layers'
  | 'Raspberry Filling'
  | 'White Chocolate Frosting'
  | 'Decoration';

export interface WhiteChocRaspberryIngredient {
  id: string;
  group: WhiteChocRaspberryIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const WHITE_CHOC_RASPBERRY_INGREDIENTS: WhiteChocRaspberryIngredient[] = [
  // Group 1 — Cake Layers (Two 8-inch rounds)
  {
    id: 'all-purpose-flour',
    group: 'Cake Layers',
    name: 'All-purpose flour (or cake flour), weighed accurately',
    metricAmount: 280,
    metricUnit: 'g',
    cupAmount: 2.25,
    cupUnit: 'cups',
    note: 'Reserve 1 tbsp (8 g) from this amount to lightly toss the fresh raspberries before folding into the batter',
    schemaLine: '280 g (2 1/4 cups) all-purpose flour (reserve 1 tbsp to toss the raspberries)',
  },
  {
    id: 'baking-powder',
    group: 'Cake Layers',
    name: 'Baking powder',
    metricAmount: 10,
    metricUnit: 'g',
    cupAmount: 2.5,
    cupUnit: 'tsp',
    note: 'Use fresh double-acting baking powder for an even, tender, fluffy two-layer rise',
    schemaLine: '10 g (2 1/2 teaspoons) baking powder',
  },
  {
    id: 'batter-salt',
    group: 'Cake Layers',
    name: 'Fine sea salt',
    metricAmount: 2.5,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Balances the creamy sweetness of real white chocolate',
    schemaLine: '2.5 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'batter-white-chocolate',
    group: 'Cake Layers',
    name: 'Real white chocolate baking bar (min. 28% cocoa butter), finely chopped',
    metricAmount: 115,
    metricUnit: 'g',
    cupAmount: 0.67,
    cupUnit: 'cup',
    note: '4 oz; melt gently and cool to lukewarm (~30–32°C) before mixing into the batter—never add hot chocolate to eggs or butter',
    schemaLine:
      '115 g (4 oz) real white chocolate baking bar, finely chopped, melted gently and cooled to lukewarm',
  },
  {
    id: 'batter-butter',
    group: 'Cake Layers',
    name: 'Unsalted butter, softened to room temperature',
    metricAmount: 140,
    metricUnit: 'g',
    cupAmount: 0.625,
    cupUnit: 'cup',
    note: '10 tablespoons (18–20°C); creams light and pale with sugar for a plush, tender crumb',
    schemaLine: '140 g (10 tablespoons) unsalted butter, softened to room temperature',
  },
  {
    id: 'batter-sugar',
    group: 'Cake Layers',
    name: 'Granulated white sugar',
    metricAmount: 220,
    metricUnit: 'g',
    cupAmount: 1.1,
    cupUnit: 'cups',
    note: 'About 1 cup + 1½ tbsp; kept balanced so the cake stays softly sweet rather than cloying',
    schemaLine: '220 g (1 cup + 1 1/2 tablespoons) granulated white sugar',
  },
  {
    id: 'large-eggs',
    group: 'Cake Layers',
    name: 'Large eggs, room temperature',
    metricAmount: 3,
    metricUnit: 'large',
    note: 'Approximately 150 g total; builds fluffy lift and dependable two-layer structure',
    schemaLine: '3 large eggs, room temperature',
  },
  {
    id: 'batter-vanilla',
    group: 'Cake Layers',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Deepens the creamy cocoa-butter aroma of real white chocolate',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract',
  },
  {
    id: 'buttermilk',
    group: 'Cake Layers',
    name: 'Buttermilk (or whole milk), room temperature',
    metricAmount: 220,
    metricUnit: 'ml',
    cupAmount: 0.92,
    cupUnit: 'cup',
    note: 'About ¾ cup + 3 tbsp; keeps the white chocolate crumb extra soft and light without excess wetness',
    schemaLine: '220 ml (3/4 cup + 3 tablespoons) buttermilk or whole milk, room temperature',
  },
  {
    id: 'batter-raspberries',
    group: 'Cake Layers',
    name: 'Fresh firm raspberries, gently rinsed & patted dry',
    metricAmount: 140,
    metricUnit: 'g',
    cupAmount: 1.1,
    cupUnit: 'cups',
    note: 'Toss lightly in 1 tbsp reserved flour before gentle folding. If using frozen raspberries in batter, fold in straight from frozen (do not thaw) and expect slight pink streaks.',
    schemaLine:
      '140 g (about 1 cup) fresh firm raspberries, gently rinsed, patted dry, and lightly tossed with 1 tbsp flour',
  },

  // Group 2 — Raspberry Filling
  {
    id: 'filling-raspberries',
    group: 'Raspberry Filling',
    name: 'Fresh or frozen raspberries (for cooked filling)',
    metricAmount: 250,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Fresh or frozen both work well here; if using frozen berries, simmer 2–3 minutes longer so excess juice cooks down cleanly',
    schemaLine: '250 g (2 cups) fresh or frozen raspberries for the filling',
  },
  {
    id: 'filling-sugar',
    group: 'Raspberry Filling',
    name: 'Granulated white sugar (for filling)',
    metricAmount: 60,
    metricUnit: 'g',
    cupAmount: 0.3,
    cupUnit: 'cup',
    note: 'About ¼ cup + 1 tbsp; preserves bright tart raspberry flavour to cut through creamy buttercream',
    schemaLine: '60 g (1/4 cup + 1 tablespoon) granulated white sugar for the filling',
  },
  {
    id: 'lemon-juice',
    group: 'Raspberry Filling',
    name: 'Fresh lemon juice',
    metricAmount: 15,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tbsp',
    note: 'Brightens the berries and enhances natural pectin set',
    schemaLine: '15 ml (1 tablespoon) fresh lemon juice',
  },
  {
    id: 'cornstarch',
    group: 'Raspberry Filling',
    name: 'Cornstarch (cornflour) whisked with 20 ml cold water',
    metricAmount: 12,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'tbsp',
    note: 'Thickens the cooked raspberries into a glossy, jam-like filling that stays neatly inside the cake layers',
    schemaLine: '12 g (1 1/2 tablespoons) cornstarch whisked smooth with 20 ml cold water',
  },

  // Group 3 — White Chocolate Frosting
  {
    id: 'frosting-white-chocolate',
    group: 'White Chocolate Frosting',
    name: 'Real white chocolate baking bar, finely chopped, melted & cooled completely',
    metricAmount: 170,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: '6 oz; cool to room temperature (~24–26°C, still fluid) before beating into buttercream so the butter never melts',
    schemaLine:
      '170 g (6 oz) real white chocolate baking bar, finely chopped, melted gently and cooled to room temperature',
  },
  {
    id: 'frosting-butter',
    group: 'White Chocolate Frosting',
    name: 'Unsalted butter, softened to cool room temperature',
    metricAmount: 230,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: '2 standard sticks; gives stable, smooth, spreadable buttercream structure',
    schemaLine: '230 g (1 cup) unsalted butter, softened to cool room temperature',
  },
  {
    id: 'powdered-sugar',
    group: 'White Chocolate Frosting',
    name: 'Powdered sugar (icing sugar), sifted',
    metricAmount: 300,
    metricUnit: 'g',
    cupAmount: 2.5,
    cupUnit: 'cups',
    note: 'Kept moderate because real white chocolate adds natural structure and sweetness',
    schemaLine: '300 g (2 1/2 cups) sifted powdered sugar',
  },
  {
    id: 'heavy-cream',
    group: 'White Chocolate Frosting',
    name: 'Heavy whipping cream (or whole milk), room temperature',
    metricAmount: 30,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tbsp',
    note: 'Add 1 tablespoon at a time to dial in a silky, spreadable consistency',
    schemaLine: '30 ml (2 tablespoons) room-temperature heavy whipping cream',
  },
  {
    id: 'frosting-vanilla-salt',
    group: 'White Chocolate Frosting',
    name: 'Pure vanilla extract (plus ⅛ tsp fine sea salt)',
    metricAmount: 5,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Rounds out the white chocolate flavour and prevents overly sweet frosting',
    schemaLine: '5 ml (1 teaspoon) pure vanilla extract plus 1/8 teaspoon fine sea salt',
  },

  // Group 4 — Decoration
  {
    id: 'decoration-raspberries',
    group: 'Decoration',
    name: 'Fresh whole firm raspberries, rinsed & gently dried',
    metricAmount: 120,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: 'Arranged cleanly around the top rim of the frosted cake right before serving',
    schemaLine: '120 g (about 1 cup) fresh whole raspberries, rinsed and dried for decoration',
  },
  {
    id: 'white-chocolate-curls',
    group: 'Decoration',
    name: 'White chocolate curls or shavings',
    metricAmount: 40,
    metricUnit: 'g',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: 'Shaved from a slightly cool white chocolate bar using a vegetable peeler for an effortless bakery finish',
    schemaLine: '40 g (1/4 cup) white chocolate curls or shavings for decoration',
  },
];

// Concise Essential Kitchen Equipment list (exact 11 tools from Part 10)
export interface WhiteChocRaspberryEquipmentItem {
  name: string;
  purpose: string;
  iconKey:
    | 'oven'
    | 'pans'
    | 'bowls'
    | 'scale'
    | 'mixer'
    | 'sieve'
    | 'spatula'
    | 'saucepan'
    | 'rack'
    | 'knife'
    | 'offset';
}

export const WHITE_CHOC_RASPBERRY_EQUIPMENT: WhiteChocRaspberryEquipmentItem[] = [
  {
    name: 'Oven (with Middle Rack)',
    purpose: 'Preheated accurately to 175°C (155°C fan / 350°F) for even pale-golden rising.',
    iconKey: 'oven',
  },
  {
    name: 'Two 8-Inch (20 cm) Round Cake Pans',
    purpose: 'Bakes two matching even layers cleanly when greased and lined with parchment rounds.',
    iconKey: 'pans',
  },
  {
    name: 'Mixing Bowls (Heatproof & Standard)',
    purpose: 'Separates sifted dry ingredients, double-boiler chocolate melting, batter, and buttercream.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Weighs flour, white chocolate, butter, and raspberries accurately to prevent dense or soggy crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Mixer or Whisk',
    purpose: 'Creams butter and sugar light and whips smooth, fluffy white chocolate buttercream.',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Sifts flour, baking powder, salt, and powdered sugar to eliminate lumps.',
    iconKey: 'sieve',
  },
  {
    name: 'Silicone Spatula',
    purpose: 'Stirs melting chocolate gently, folds delicate raspberries intact, and scrapes bowls cleanly.',
    iconKey: 'spatula',
  },
  {
    name: 'Small Saucepan (or Microwave-Safe Bowl)',
    purpose: 'Melts real white chocolate gently over barely simmering water and simmers the raspberry filling.',
    iconKey: 'saucepan',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Cools both baked 8-inch layers completely with full airflow before frosting.',
    iconKey: 'rack',
  },
  {
    name: 'Serrated Cake Knife or Cake Leveller',
    purpose: 'Trims slight domes flat if needed and slices neat wedges without crushing the filling.',
    iconKey: 'knife',
  },
  {
    name: 'Offset Spatula (plus Piping Bag for Dam)',
    purpose: 'Spreads raspberry filling smoothly, applies the crumb coat, and finishes the buttercream cleanly.',
    iconKey: 'offset',
  },
];

export interface WhiteChocRaspberryStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  isOptional?: boolean;
  image: string;
  imageAlt: string;
}

// Complete 28-step chronological visual guide mapped 1:1 to 28 unique text-free photographs (Part 11)
export const WHITE_CHOC_RASPBERRY_STEPS: WhiteChocRaspberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Preparation',
    title: 'Gather and Measure All Cake Ingredients',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with a rack in the centre. Weigh out the cake ingredients—280 g flour, 10 g baking powder, 2.5 g salt, 115 g real white chocolate bar, 140 g softened butter, 220 g granulated sugar, 3 room-temperature large eggs, 10 ml vanilla, 220 ml room-temperature buttermilk, and 140 g fresh raspberries—plus set aside the filling and frosting ingredients so everything is at the right temperature.',
    tip: 'Use real white chocolate made with cocoa butter (at least 28% cocoa butter)—white baking chips often contain stabilizers that melt thickly instead of smoothly.',
    durationHint: '6 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step01,
    imageAlt:
      'Measured White Chocolate Raspberry Cake ingredients arranged on a Carrara marble counter beside a digital kitchen scale and two empty 8-inch silver round cake pans',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Prep',
    title: 'Grease and Line Two 8-Inch Round Cake Pans',
    instruction:
      'Brush the bottoms and sides of two 8-inch (20 cm) round cake pans lightly with butter, press a fitted parchment paper circle flat into the base of each tin, and lightly grease the parchment tops so the tender raspberry-studded layers turn out cleanly.',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step02,
    imageAlt:
      'Hands smoothing circular parchment paper liners neatly onto the bottoms of two greased 8-inch silver round cake pans',
  },
  {
    stepNumber: 3,
    stageLabel: 'Berry Prep',
    title: 'Wash and Gently Dry the Fresh Raspberries',
    instruction:
      'Rinse 140 g fresh firm raspberries briefly in a fine-mesh strainer under cool water, shake gently, and lay them in a single layer on clean paper towels to pat completely dry so extra surface water never weakens the cake batter. (Keep the 120 g decorating raspberries dry and chilled until final assembly.)',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step03,
    imageAlt:
      'Fresh plump red raspberries rinsed in a stainless mesh strainer and drying gently on clean white paper towels',
  },
  {
    stepNumber: 4,
    stageLabel: 'Chocolate Prep',
    title: 'Finely Chop the Real White Chocolate Bar',
    instruction:
      'Using a sharp chef knife on a completely dry cutting board, chop 115 g real white chocolate baking bar into small, uniform shards so it melts quickly and evenly at low heat without scorching.',
    durationHint: '2 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step04,
    imageAlt:
      'Hands finely chopping a thick ivory white chocolate baking bar with a chef knife on a wooden cutting board',
  },
  {
    stepNumber: 5,
    stageLabel: 'Melting Chocolate',
    title: 'Melt the White Chocolate Gently',
    instruction:
      'Place the 115 g chopped white chocolate in a dry, heatproof glass bowl set over a small saucepan containing 2–3 cm of barely simmering water (ensure the bowl bottom never touches the water and no steam or water drops enter the chocolate). Stir gently with a dry silicone spatula until smooth and fully melted. Alternatively, microwave at 50% power in 15–20 second bursts, stirring between each burst.',
    tip: 'White chocolate scorches and seizes at a much lower temperature than dark chocolate—remove from heat as soon as a few tiny bits remain and stir until melted.',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step05,
    imageAlt:
      'Finely chopped ivory white chocolate melting gently inside a clear glass bowl set over a small stainless saucepan of barely simmering water, stirred with a pink silicone spatula',
  },
  {
    stepNumber: 6,
    stageLabel: 'Cooling Chocolate',
    title: 'Cool the Melted White Chocolate to Lukewarm',
    instruction:
      'Lift the glass bowl off the saucepan, wipe any condensation from the underside, and set the smooth melted white chocolate aside on the counter for 8–10 minutes, stirring occasionally, until lukewarm (~30–32°C) and fluid. Never pour hot chocolate into butter or eggs.',
    durationHint: '8–10 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step06,
    imageAlt:
      'Glossy melted pale-ivory white chocolate cooling in a clear glass bowl while a pink silicone spatula lifts a smooth ribbon',
  },
  {
    stepNumber: 7,
    stageLabel: 'Dry Ingredients',
    title: 'Sift Flour, Baking Powder, and Salt',
    instruction:
      'Scoop 1 tablespoon (8 g) out of the 280 g all-purpose flour and set it aside for dusting the raspberries in Step 13. Sift the remaining flour together with 10 g (2½ teaspoons) baking powder and 2.5 g (½ teaspoon) fine sea salt into a medium glass bowl.',
    durationHint: '2 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step07,
    imageAlt:
      'Sifting all-purpose flour, baking powder, and fine sea salt through a stainless fine-mesh sieve into a clear glass mixing bowl',
  },
  {
    stepNumber: 8,
    stageLabel: 'Creaming Base',
    title: 'Cream Softened Butter and Granulated Sugar',
    instruction:
      'In a large mixing bowl, beat 140 g softened unsalted butter and 220 g granulated white sugar on medium-high speed for 3 minutes until noticeably pale, aerated, and fluffy. Scrape down the sides of the bowl once halfway through.',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step08,
    imageAlt:
      'Electric hand mixer beaters creaming softened butter and granulated white sugar in a large clear glass bowl until pale and fluffy',
  },
  {
    stepNumber: 9,
    stageLabel: 'Adding Eggs & Vanilla',
    title: 'Beat in Eggs Gradually and Add Vanilla Extract',
    instruction:
      'Add the 3 room-temperature large eggs one at a time, beating well for 20–30 seconds after each egg until fully emulsified. Stir in 10 ml (2 teaspoons) pure vanilla extract and scrape the bowl edges.',
    durationHint: '2 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step09,
    imageAlt:
      'Adding a room-temperature egg and pouring pure dark vanilla extract into the fluffy creamed butter-and-sugar mixture in a glass bowl',
  },
  {
    stepNumber: 10,
    stageLabel: 'White Chocolate Base',
    title: 'Incorporate the Cooled Melted White Chocolate',
    instruction:
      'Pour the cooled lukewarm melted white chocolate (from Step 6) smoothly into the butter-and-egg mixture and mix on low speed (or fold steadily) just until glossy, uniform, and completely blended.',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step10,
    imageAlt:
      'Pouring smooth cooled melted pale-ivory white chocolate from a glass bowl into the fluffy butter-and-egg cake base',
  },
  {
    stepNumber: 11,
    stageLabel: 'Combining Batter',
    title: 'Add Dry Ingredients and Buttermilk in Stages',
    instruction:
      'Beginning and ending with dry ingredients, add the sifted flour mixture in 3 additions alternating with the 220 ml room-temperature buttermilk in 2 additions (dry → buttermilk → dry → buttermilk → dry), mixing gently on low speed or with a spatula after each addition.',
    durationHint: '2 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step11,
    imageAlt:
      'Adding sifted flour mixture and pouring creamy buttermilk alternately from a glass measuring jug into the ivory cake batter',
  },
  {
    stepNumber: 12,
    stageLabel: 'Batter Check',
    title: 'Mix Gently Until Smooth and Velvety',
    instruction:
      'Fold briefly from the bottom of the bowl with your silicone spatula just until the last streaks of dry flour vanish. The batter should look pale ivory, creamy, lump-free, and medium-thick—thick enough to suspend fresh raspberries evenly during baking.',
    tip: 'Stop mixing immediately once smooth; overmixing builds gluten and makes the white chocolate sponge tight instead of fluffy.',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step12,
    imageAlt:
      'Finished smooth, velvety pale-ivory white chocolate cake batter resting in a clear glass bowl with a pink silicone spatula',
  },
  {
    stepNumber: 13,
    stageLabel: 'Folding Raspberries',
    title: 'Toss Raspberries in Flour and Fold Gently',
    instruction:
      'Toss the 140 g dry fresh raspberries lightly in the reserved 1 tablespoon of flour so they grip the batter instead of sinking. Tip them over the batter and fold very gently with 5–7 slow turns of the spatula so the berries remain whole and only minimal pink streaks form. (If using frozen raspberries, fold in straight from the freezer without thawing.)',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step13,
    imageAlt:
      'Lightly flour-dusted fresh red raspberries being folded gently into the pale-ivory white chocolate cake batter with a pink silicone spatula',
  },
  {
    stepNumber: 14,
    stageLabel: 'Panning',
    title: 'Divide Batter Evenly Between Both 8-Inch Pans',
    instruction:
      'Divide the raspberry-studded cake batter evenly between the two greased, parchment-lined 8-inch round pans—weighing each filled pan on a kitchen scale guarantees identical layer heights and even baking.',
    durationHint: '2 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step14,
    imageAlt:
      'Pouring and dividing raspberry-studded pale-ivory cake batter evenly from a glass bowl into two parchment-lined 8-inch silver round cake pans',
  },
  {
    stepNumber: 15,
    stageLabel: 'Panning',
    title: 'Smooth and Level the Batter Tops',
    instruction:
      'Spread the batter gently to the edges of both 8-inch pans with your silicone spatula so the surfaces sit flat, then tap each pan once softly on the counter to pop large air pockets without bruising the berries.',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step15,
    imageAlt:
      'Leveling the raspberry-studded pale-ivory white chocolate cake batter smoothly across both 8-inch silver round cake pans with a pink spatula',
  },
  {
    stepNumber: 16,
    stageLabel: 'Baking',
    title: 'Bake Both Layers Until Pale Golden and Springy',
    instruction:
      'Place both 8-inch round cake pans side by side on the middle oven rack with space between them for air circulation. Bake at 175°C (155°C fan / 350°F) for 26–32 minutes until the edges pull slightly from the pan walls and the pale-golden tops spring back lightly when tapped.',
    durationHint: '26–32 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step16,
    imageAlt:
      'Two 8-inch silver round cake pans baking side by side on the middle wire rack inside a warm glowing home oven with evenly risen golden tops',
  },
  {
    stepNumber: 17,
    stageLabel: 'Doneness Check',
    title: 'Check Centre Doneness with a Toothpick',
    instruction:
      'Insert a clean wooden toothpick straight into the centre of each cake layer (avoiding a direct berry pocket). The layers are ready when the tester comes out clean or with a few moist pale crumbs—never wet raw batter.',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step17,
    imageAlt:
      'Hand inserting a clean wooden toothpick straight into the centre of a freshly baked golden-ivory 8-inch cake layer in its silver pan',
  },
  {
    stepNumber: 18,
    stageLabel: 'Cooling Layers',
    title: 'Cool 10 Minutes in Pans, Then Completely on a Rack',
    instruction:
      'Rest both baked pans on a wire cooling rack for 10 minutes so the delicate white chocolate crumb firms up, then run a thin knife around the rims, invert gently, peel off the parchment rounds, and cool both cake layers completely to room temperature (at least 60–75 minutes) before filling or frosting.',
    tip: 'Never frost even faintly warm cake layers—warm crumb melts buttercream and causes sliding.',
    durationHint: '10 mins + cool',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step18,
    imageAlt:
      'Two baked golden 8-inch round raspberry-speckled white chocolate cake layers cooling completely side by side on a black wire cooling rack',
  },
  {
    stepNumber: 19,
    stageLabel: 'Raspberry Filling',
    title: 'Simmer Raspberries, Sugar, and Lemon Juice',
    instruction:
      'While the cake layers cool, combine 250 g fresh or frozen raspberries, 60 g granulated sugar, and 15 ml (1 tablespoon) fresh lemon juice in a small stainless saucepan over medium heat. Stir and gently mash the berries with a silicone spatula for 4–5 minutes until juicy and simmering.',
    durationHint: '5 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step19,
    imageAlt:
      'Fresh ruby-red raspberries, white sugar, and lemon juice simmering inside a small stainless steel saucepan on a home stovetop, stirred with a pink spatula',
  },
  {
    stepNumber: 20,
    stageLabel: 'Cooling Filling',
    title: 'Thicken with Cornstarch Slurry and Cool Completely',
    instruction:
      'Whisk 12 g (1½ tablespoons) cornstarch smooth with 20 ml cold water, pour into the simmering berries, and cook while stirring constantly for 2–3 minutes until the filling turns visibly glossy, thick, and jam-like (it should coat the back of a spoon and hold a trail cleanly). Transfer into a shallow glass bowl and chill completely (30–45 minutes) so it firms into a non-runny spreadable filling.',
    durationHint: '3 mins + chill',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step20,
    imageAlt:
      'Thick, glossy, jam-like cooked ruby-red raspberry cake filling cooling in a shallow clear glass bowl next to the saucepan on marble',
  },
  {
    stepNumber: 21,
    stageLabel: 'White Chocolate Frosting',
    title: 'Whip Smooth, Stable White Chocolate Buttercream',
    instruction:
      'Melt 170 g finely chopped real white chocolate gently (as in Step 5) and cool it completely to room temperature (~24–26°C, still fluid). Beat 230 g cool room-temperature unsalted butter on medium-high for 2–3 minutes until creamy, then beat in 300 g sifted powdered sugar gradually on low. Pour in the cooled melted white chocolate, 5 ml vanilla, ⅛ tsp fine salt, and 1–2 tbsp (15–30 ml) heavy cream as needed, whipping 2 minutes until silky, pale ivory, and smoothly spreadable.',
    tip: 'If the white chocolate is even slightly warm, it will soften the buttercream—if that happens, chill the bowl for 10 minutes and re-whip briefly.',
    durationHint: '15 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step21,
    imageAlt:
      'Electric hand mixer whipping silky pale-ivory white chocolate buttercream frosting in a clear glass bowl until smooth and creamy',
  },
  {
    stepNumber: 22,
    stageLabel: 'Layer Prep',
    title: 'Level the Completely Cooled Cake Layers If Needed',
    instruction:
      'If either completely cooled 8-inch cake layer baked with a slight dome, use a long serrated cake knife or cake leveller to slice off just the thin rounded peak so both layers stack level and steady.',
    durationHint: '2 mins',
    isOptional: true,
    image: WHITE_CHOC_RASPBERRY_IMAGES.step22,
    imageAlt:
      'Hands gently leveling the slightly domed top of a completely cooled 8-inch round raspberry cake layer with a long serrated knife on a wooden board',
  },
  {
    stepNumber: 23,
    stageLabel: 'Filling Assembly',
    title: 'Pipe a Buttercream Dam and Spread Cooled Raspberry Filling',
    instruction:
      'Set the first cooled cake layer on a cake stand or turntable with a dab of frosting underneath to anchor it. Pipe a sturdy ring (about 1.5 cm wide and tall) of white chocolate buttercream around the outer rim—this dam prevents filling leaks—then spread the completely cooled, thickened raspberry filling evenly inside the dam using an offset spatula.',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step23,
    imageAlt:
      'Bottom 8-inch cake layer on a white turntable with a piped pale-ivory white chocolate buttercream dam ring around the edge and glossy cooled raspberry filling being spread smoothly inside with an offset spatula',
  },
  {
    stepNumber: 24,
    stageLabel: 'Stacking',
    title: 'Stack the Second Cooled Cake Layer Evenly',
    instruction:
      'Carefully invert the second completely cooled cake layer (flat bottom facing upward for crisp top edges) and centre it squarely on top of the raspberry filling and buttercream dam, pressing down very gently to level.',
    durationHint: '1 min',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step24,
    imageAlt:
      'Hands carefully placing the second completely cooled 8-inch round white chocolate raspberry cake layer squarely on top of the filled bottom layer on a white cake stand',
  },
  {
    stepNumber: 25,
    stageLabel: 'Crumb Coat',
    title: 'Apply a Thin Crumb Coat and Chill 20–30 Minutes',
    instruction:
      'Spread a thin, semi-sheer layer of white chocolate buttercream across the top and sides of the stacked cake with an offset spatula to seal in loose crumbs and lock the layers in place. Refrigerate the crumb-coated cake for 20–30 minutes until the surface feels firm to the touch.',
    durationHint: '5 mins + chill',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step25,
    imageAlt:
      'Applying a thin semi-sheer white chocolate buttercream crumb coat evenly over the stacked two-layer round cake with a stainless offset spatula',
  },
  {
    stepNumber: 26,
    stageLabel: 'Final Frosting',
    title: 'Apply the Smooth Final White Chocolate Frosting Coat',
    instruction:
      'Spread the remaining silky white chocolate buttercream generously over the top and sides of the chilled cake using an offset spatula, smoothing the sides neatly or adding soft, swooping bakery texture.',
    durationHint: '6 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step26,
    imageAlt:
      'Spreading and smoothing the thick final coat of creamy pale-ivory white chocolate buttercream neatly around the chilled two-layer cake with an offset spatula',
  },
  {
    stepNumber: 27,
    stageLabel: 'Decoration',
    title: 'Decorate with Fresh Raspberries and White Chocolate Curls',
    instruction:
      'Crown the top border of the frosted cake with the 120 g dry fresh whole raspberries arranged neatly in a ring, then tuck 40 g delicate white chocolate curls or shavings in the centre and around the berries.',
    durationHint: '4 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step27,
    imageAlt:
      'Hands arranging plump fresh whole ruby-red raspberries and curled ivory white chocolate shavings neatly around the top crown of the frosted white chocolate cake',
  },
  {
    stepNumber: 28,
    stageLabel: 'Slice & Serve',
    title: 'Slice Cleanly and Serve',
    instruction:
      'If chilled, let the frosted cake sit out for 15–20 minutes so the white chocolate buttercream softens slightly into a velvety bite. Use a long sharp knife dipped in warm water and wiped dry between cuts to slice 12 neat wedges revealing the fluffy raspberry-dotted crumb and ruby raspberry centre.',
    durationHint: '3 mins',
    image: WHITE_CHOC_RASPBERRY_IMAGES.step28,
    imageAlt:
      'Slicing the finished decorated two-layer White Chocolate Raspberry Cake on a white cake stand and lifting a clean wedge onto a white dessert plate showing pale crumb, baked raspberries, and glossy ruby filling',
  },
];

// Part 12 — Dedicated Frosting, Filling & Decoration details
export const WHITE_CHOC_RASPBERRY_PART12 = {
  filling: {
    cookTime: '8–10 minutes active simmering (plus 30–45 minutes complete cooling)',
    consistency:
      'Thick, glossy, jam-like compote that coats a spoon heavily and leaves a clean trail when scraped—never watery or syrupy.',
    coolingRule:
      'Transfer into a shallow bowl and refrigerate until completely cold before assembling; warm filling melts buttercream and leaks out the sides.',
    leakPrevention:
      'Always pipe a sturdy 1.5 cm white chocolate buttercream dam ring around the outer edge of the bottom layer, spread an even layer of cooled filling inside the border without overfilling, and avoid pressing hard when stacking the top layer.',
    ingredientsSummary:
      '250 g fresh or frozen raspberries · 60 g granulated sugar · 15 ml (1 tbsp) fresh lemon juice · 12 g (1½ tbsp) cornstarch whisked smooth with 20 ml cold water.',
    methodSummary:
      'Simmer raspberries, sugar, and lemon juice over medium heat for 4–5 minutes while mashing gently, whisk in the cold cornstarch slurry, and boil gently 2–3 minutes while stirring until glossy and thick.',
  },
  frosting: {
    prepTime: '15 minutes mixing (plus 15–20 minutes cooling for melted white chocolate)',
    consistency:
      'Silky, creamy pale-ivory white chocolate buttercream with crisp soft peaks that pipes a firm dam ring and spreads smoothly without slumping.',
    meltingRule:
      'Chop 170 g real cocoa-butter white chocolate finely, melt gently over barely simmering water (bowl never touching water, zero steam or water drops), then cool completely to ~24–26°C so it stays fluid without warming the butter.',
    ingredientsSummary:
      '170 g finely chopped real white chocolate (melted & cooled) · 230 g softened unsalted butter · 300 g sifted powdered sugar · 15–30 ml (1–2 tbsp) room-temperature heavy cream · 5 ml (1 tsp) vanilla extract · ⅛ tsp fine sea salt.',
    methodSummary:
      'Whip cool room-temperature butter 2–3 minutes until creamy, beat in sifted powdered sugar gradually on low, blend in completely cooled melted white chocolate, vanilla, and salt, then adjust spreadability with 1–2 tbsp cream and whip 2 minutes until silky.',
  },
  assemblySteps: [
    {
      step: '01',
      title: 'Cool both cake layers completely',
      detail: 'Let the 8-inch layers cool fully on a wire rack (60–75 minutes) so zero warmth reaches the filling or buttercream.',
    },
    {
      step: '02',
      title: 'Level layers only if required',
      detail: 'Use a serrated cake knife to trim only a slight top dome so the finished cake stands flat and balanced.',
    },
    {
      step: '03',
      title: 'Pipe buttercream dam & spread cooled filling evenly',
      detail: 'Pipe a neat border ring of white chocolate buttercream around the bottom layer edge and spread cold raspberry filling smoothly inside.',
    },
    {
      step: '04',
      title: 'Stack the top layer squarely',
      detail: 'Centre the second cooled layer flat-side up over the filling and press down very lightly to level without squeezing filling out.',
    },
    {
      step: '05',
      title: 'Apply a thin crumb coat',
      detail: 'Coat top and sides in a sheer layer of white chocolate buttercream with an offset spatula to lock in loose crumbs.',
    },
    {
      step: '06',
      title: 'Chill 20–30 minutes',
      detail: 'Refrigerate until the crumb coat sets firm—this keeps the two layers steady and produces a crisp, crumb-free outer finish.',
    },
    {
      step: '07',
      title: 'Apply the final white chocolate frosting',
      detail: 'Spread the remaining creamy buttercream evenly over top and sides, finishing smooth or with soft palette-knife swoops.',
    },
    {
      step: '08',
      title: 'Decorate with fresh raspberries & white chocolate',
      detail: 'Crown the top rim with dry whole fresh raspberries and delicate curls shaved from a chilled white chocolate bar.',
    },
  ],
} as const;

// Part 13 — Concise, practical pro baking tips
export const WHITE_CHOC_RASPBERRY_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Melt real white chocolate low and prevent seizing',
    detail:
      'Use a real cocoa-butter white chocolate bar, keep bowls and spatulas bone-dry, never let steam or water droplets touch the chocolate, and remove from heat while a few tiny shards remain.',
  },
  {
    title: 'Cool melted chocolate & match ingredient temperatures',
    detail:
      'Cool batter white chocolate to lukewarm (~30–32°C) and frosting white chocolate to room temperature (~24–26°C). Room-temperature butter, eggs, and buttermilk prevent curdling and greasy frosting.',
  },
  {
    title: 'Fresh vs. frozen raspberries & moisture control',
    detail:
      'Pat fresh berries completely dry before tossing in 1 tbsp flour so they stay suspended evenly without creating soggy pockets. Use frozen berries straight from frozen in batter (expect softer pink swirls) and cook frozen filling 2–3 minutes longer.',
  },
  {
    title: 'Avoid overmixing & check true doneness',
    detail:
      'Fold dry flour and buttermilk gently only until combined, and bake at 175°C (350°F) until a centre toothpick shows a few moist crumbs—overbaking dries out delicate white chocolate sponge quickly.',
  },
  {
    title: 'Cool layers fully & keep buttercream stable',
    detail:
      'Wait until both cake layers and the cooked raspberry filling are completely cool before assembling. In warm kitchens, chill the frosting briefly if it softens and always chill the crumb coat for 20–30 minutes.',
  },
  {
    title: 'Prevent raspberry filling from leaking',
    detail:
      'Simmer the cornstarch-thickened filling until truly jam-thick, cool it completely, and always pipe a continuous white chocolate buttercream dam ring around the cake edge before spreading the filling inside.',
  },
];

// Part 14 — Storage & Food Safety (safe refrigeration for dairy frosting & cooked fruit filling)
export const WHITE_CHOC_RASPBERRY_STORAGE = {
  unfrostedLayers:
    'Completely cooled unfrosted cake layers may be wrapped tightly in plastic wrap and stored in an airtight container in the refrigerator for up to 2 days, or double-wrapped (plastic wrap + foil) and frozen for up to 2 months before thawing overnight in the fridge.',
  assembledCake:
    'Because this assembled cake contains dairy-based white chocolate buttercream (butter + heavy cream) and cooked fresh raspberry filling, store it covered in an airtight cake carrier in the refrigerator rather than leaving it at room temperature for extended periods.',
  refrigerator:
    'Refrigerated in an airtight cake dome or with exposed cut faces pressed gently with parchment or plastic wrap, the assembled cake retains its best flavour and plush texture for 3–4 days. Let chilled slices sit at room temperature for 15–20 minutes right before serving so the buttercream turns velvety.',
  freezerAndSlices:
    'To freeze leftovers, chill the cake or individual slices on a tray for 30 minutes until the frosting firms up, wrap each slice tightly in plastic wrap followed by aluminium foil or an airtight freezer container, label with the date, and freeze for up to 2 months (fresh decorating raspberries soften on thawing, so remove them before freezing and garnish fresh when serving).',
  safeThawing:
    'Thaw wrapped cake or slices safely overnight in the refrigerator, then uncover and temper at room temperature for 15–20 minutes just before serving. Avoid repeated thawing and refreezing.',
  foodSafety:
    'Do not leave the finished frosted cake unrefrigerated for more than 2 hours (or 1 hour in warm kitchens above 32°C / 90°F). Discard any leftovers immediately if you notice sour dairy odours, weeping fermented berry juice, visible mould, or off flavours.',
};

export interface WhiteChocRaspberryFaq {
  id: string;
  question: string;
  answer: string;
}

// EXACTLY 10 owner-specified White Chocolate Raspberry Cake FAQs (Part 16) — exact order, practical answers
export const WHITE_CHOC_RASPBERRY_FAQS: WhiteChocRaspberryFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make white chocolate raspberry cake from scratch?',
    answer:
      'Start by melting finely chopped real white chocolate gently and letting it cool to lukewarm so it never scrambles the eggs or melts the butter. Cream softened unsalted butter and granulated sugar until fluffy, beat in room-temperature eggs and vanilla, blend in the cooled white chocolate, and alternate adding sifted flour, baking powder, and salt with room-temperature buttermilk. Lightly toss dry fresh raspberries in 1 tablespoon of flour and fold them gently into the batter right before dividing evenly between two greased, parchment-lined 8-inch round pans. Bake at 175°C (350°F) for 26–32 minutes until a toothpick emerges with a few moist crumbs, then cool both cake layers completely on a wire rack—even slight warmth will melt white chocolate buttercream and make the raspberry filling slide.',
  },
  {
    id: 'faq-2',
    question: 'Can you use fresh or frozen raspberries in white chocolate cake?',
    answer:
      'Yes, both fresh and frozen raspberries can work when handled appropriately. For folding into the cake batter, fresh raspberries should be ripe, firm, rinsed gently, and patted completely dry; frozen raspberries may be folded into the batter straight from frozen without thawing so they bleed less, though frozen berries release more moisture and naturally create soft pink streaks in the crumb. For the cooked raspberry filling, fresh or frozen berries both work well—simply simmer frozen raspberries 2–3 minutes longer so extra liquid cooks off before thickening. Never swap fresh and frozen raspberries blindly gram-for-gram without accounting for extra thaw liquid.',
  },
  {
    id: 'faq-3',
    question: 'How do you make white chocolate raspberry cake with raspberry filling?',
    answer:
      'Simmer 250 g fresh or frozen raspberries with 60 g granulated sugar and 1 tablespoon fresh lemon juice for 4–5 minutes until juicy, then whisk in a slurry of 12 g cornstarch and 20 ml cold water and cook 2–3 minutes more while stirring until glossy, thick, and jam-like. Transfer the filling to a shallow bowl and cool it completely in the fridge so it thickens cleanly. During assembly, pipe a continuous ring (dam) of white chocolate buttercream around the outer border of the bottom cake layer, spread an even layer of cold raspberry filling inside the ring without overfilling, and stack the top layer gently so the filling never leaks out the sides.',
  },
  {
    id: 'faq-4',
    question: 'What is the best frosting for white chocolate raspberry cake?',
    answer:
      'A stable real white chocolate buttercream is ideal because its smooth, creamy cocoa-butter richness pairs naturally with bright, tart raspberries while holding neat layers and piped borders without collapsing. Always cool the melted white chocolate completely to room temperature (~24–26°C) before beating it into butter and sifted powdered sugar, adjusting spreadability with 1–2 tablespoons of heavy cream. Tangy cream cheese frosting (or white chocolate cream cheese frosting) is also a delicious alternative if you prefer extra tang, though it is softer and must stay chilled in the refrigerator until shortly before serving.',
  },
  {
    id: 'faq-5',
    question: 'How do you keep white chocolate raspberry cake moist and fluffy?',
    answer:
      'Weigh your flour accurately (280 g) instead of scooping packed cups, bring butter, eggs, and buttermilk to room temperature so the batter emulsifies cleanly, and stick to the balanced liquid and melted white chocolate quantities without dumping in extra milk or juicy berries. Pat fresh raspberries completely dry, stop mixing as soon as dry flour streaks vanish, bake at an accurate 175°C (350°F), and pull the pans as soon as a centre toothpick shows a few moist crumbs rather than overbaking. Finally, cool the layers fully and store the finished cake well-covered in an airtight container.',
  },
  {
    id: 'faq-6',
    question: 'Can you make white chocolate raspberry cake with white chocolate chips?',
    answer:
      'Yes, white chocolate chips (around 60–80 g / ⅓–½ cup) can be tossed lightly with flour and folded gently into the finished batter alongside the raspberries if you enjoy small creamy pockets in every bite. However, melted real white chocolate baking bar and white chocolate chips play different roles: melted cocoa-butter chocolate infuses the entire sponge with smooth white chocolate flavour and tender texture, whereas chips stay as discrete morsels and often contain stabilizers that do not melt smoothly. Do not simply swap white chocolate chips 1-for-1 in place of the melted white chocolate without adjusting the recipe.',
  },
  {
    id: 'faq-7',
    question: 'How do you make white chocolate raspberry layer cake?',
    answer:
      'Weigh the batter evenly into two parchment-lined 8-inch round cake pans so both tiers bake to matching height, cool the baked layers completely on a wire rack, and trim off any slight top dome with a serrated knife only if needed. Anchor the bottom layer on a cake stand, pipe a buttercream dam ring around the outer edge, spread an even (not overly thick) layer of cold raspberry filling inside, and centre the second layer flat-side up. Coat the cake with a thin crumb coat, refrigerate 20–30 minutes until firm so the tiers stay steady, then finish with the final smooth white chocolate buttercream coat and fresh berry garnish.',
  },
  {
    id: 'faq-8',
    question: 'Can you make white chocolate raspberry cake without eggs?',
    answer:
      'Yes, an eggless white chocolate raspberry cake is completely possible, but it requires a separately balanced eggless cake formula rather than simply omitting the 3 eggs from this egg-based recipe. Depending on the eggless method, ingredients such as plain thick yogurt, extra buttermilk paired with a little baking soda, or a commercial starch-based egg replacer help replace lift and moisture—yet none behave identically to whole eggs in structure, browning, or bake time. Keep this main recipe as an egg-containing sponge, or use a dedicated eggless cake base paired with the same raspberry filling and white chocolate buttercream (both of which are naturally egg-free).',
  },
  {
    id: 'faq-9',
    question: 'How do you store homemade white chocolate raspberry cake?',
    answer:
      'Store the finished frosted cake inside an airtight cake carrier in the refrigerator, because both the white chocolate buttercream (butter and heavy cream) and the cooked fresh raspberry filling are perishable. Press a strip of parchment paper or plastic wrap lightly against any exposed cut cake surfaces to prevent drying, and enjoy within 3–4 days for best texture and fresh flavour. For the creamiest bite, take individual slices out of the fridge 15–20 minutes before serving—never leave the full frosted cake sitting out at room temperature for extended periods, and always check for sour odours or visible spoilage before serving leftovers.',
  },
  {
    id: 'faq-10',
    question: 'Can you freeze white chocolate raspberry cake with cream cheese frosting?',
    answer:
      'Yes, freezing is possible for both white chocolate buttercream and cream cheese frosted versions when wrapped carefully, though fresh berry garnish should be removed first. Chill the cake or individual slices uncovered in the refrigerator or freezer for 30 minutes until the frosting feels firm, wrap each portion tightly in plastic wrap followed by aluminium foil or place inside a labelled airtight freezer-safe container, and freeze for up to 2 months. Thaw wrapped portions slowly overnight in the refrigerator and avoid thawing and refreezing; keep in mind that cream cheese frosting can soften or look slightly less glossy after thawing and cooked berry filling may release a tiny bit of extra moisture.',
  },
];

export interface WhiteChocRaspberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
  difficultyLabel: string;
}

// Verified real published CRAVE & COOK recipes prioritized by Fruit Cakes & Layer Cakes (Part 17)
export const WHITE_CHOC_RASPBERRY_RELATED: WhiteChocRaspberryRelatedRecipe[] = [
  {
    title: 'Fresh Strawberry Cake Recipe – Moist, Soft & Fluffy with Homemade Strawberry Frosting',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Two plush strawberry cake layers baked with real reduced strawberry puree and silky strawberry buttercream.',
    timeLabel: '1 hr 5 mins',
    difficultyLabel: 'Medium',
  },
  {
    title: 'Easy Pineapple Upside-Down Cake Recipe – Classic, Moist & Buttery',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-pineapple-upside-down-cake',
    image: '/src/assets/images/easy_pineapple_upside_down_hero_1798312068252.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Classic caramelized brown-sugar pineapple upside-down cake baked over a tender buttery buttermilk sponge.',
    timeLabel: '1 hr 3 mins',
    difficultyLabel: 'Easy',
  },
  {
    title: 'Easy Blueberry Cake Recipe – Moist, Homemade Cake with Fresh Blueberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake',
    image: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Tender homemade round butter sponge studded evenly with juicy fresh blueberries and light powdered sugar.',
    timeLabel: '1 hr 4 mins',
    difficultyLabel: 'Easy',
  },
  {
    title: 'Easy Apple Cake Recipe – Moist, Soft and Made with Fresh Apples',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-apple-cake',
    image: '/src/assets/images/easy_apple_cake_hero_1798299811282.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Soft single-round cinnamon apple cake packed with diced fresh apples and topped with concentric baked slices.',
    timeLabel: '1 hr 13 mins',
    difficultyLabel: 'Easy',
  },
  {
    title: 'Best Orange Cake Recipe from Scratch – Moist, Soft & Fluffy with Fresh Oranges',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Fragrant single-round homemade orange fruit cake perfumed with fresh citrus zest, juice, and glossy orange glaze.',
    timeLabel: '1 hr 7 mins',
    difficultyLabel: 'Easy',
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy & Homemade Classic',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    categoryLabel: 'Vanilla & Sponge Cakes',
    summary:
      'Classic buttery homemade vanilla cake with a delicate golden crumb and warm pure vanilla aroma.',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
  },
];

// Ingredient-specific baking density values (grams per US cup of 240 ml) — exact 13 ingredients from Part 8
export interface WhiteChocRaspberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const WHITE_CHOC_RASPBERRY_CONVERTER_INGREDIENTS: WhiteChocRaspberryConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-Purpose Flour',
    gramsPerCup: 125,
    note: 'Spooned and leveled; 280 g ≈ 2¼ US cups',
  },
  {
    id: 'cake-flour',
    label: 'Cake Flour',
    gramsPerCup: 115,
    note: 'Lighter than all-purpose flour; sift before measuring',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated Sugar',
    gramsPerCup: 200,
    note: '220 g batter sugar ≈ 1 cup + 1½ tbsp; 60 g filling sugar ≈ ¼ cup + 1 tbsp',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (Icing Sugar)',
    gramsPerCup: 120,
    note: 'Sifted; 300 g frosting sugar ≈ 2½ US cups',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    note: '140 g batter butter ≈ 10 tbsp; 230 g frosting butter ≈ 1 US cup',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 245,
    note: '1 US metric cup = 240 ml (≈ 245 g)',
  },
  {
    id: 'buttermilk',
    label: 'Buttermilk',
    gramsPerCup: 245,
    note: '220 ml ≈ ¾ cup + 3 tbsp',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable Oil',
    gramsPerCup: 218,
    note: 'Lighter than water/milk by weight (~0.91 g/ml)',
  },
  {
    id: 'white-chocolate-chips',
    label: 'White Chocolate Chips',
    gramsPerCup: 170,
    note: 'Standard morsels pack differently from chopped baking bars',
  },
  {
    id: 'chopped-white-chocolate',
    label: 'Chopped White Chocolate',
    gramsPerCup: 170,
    note: '115 g ≈ ⅔ cup (batter); 170 g ≈ 1 cup (frosting)',
  },
  {
    id: 'raspberry-puree',
    label: 'Raspberry Puree / Filling',
    gramsPerCup: 250,
    note: 'Dense cooked fruit puree; weigh for consistent filling depth',
  },
  {
    id: 'fresh-raspberries',
    label: 'Fresh Raspberries (Whole)',
    gramsPerCup: 125,
    note: '140 g ≈ 1 cup (batter); 250 g ≈ 2 cups (filling); 120 g ≈ 1 cup (top)',
  },
  {
    id: 'heavy-cream',
    label: 'Heavy Whipping Cream',
    gramsPerCup: 238,
    note: '30 ml = 2 tbsp for silky white chocolate buttercream',
  },
];

// Estimated whole-cake nutrition for the 12-slice frosted two-layer White Chocolate Raspberry Cake
// Calculated transparently from cake layers + cooked raspberry filling + white chocolate buttercream + berry/curl garnish
export const WHITE_CHOC_RASPBERRY_BASE_NUTRITION_12_SLICES = {
  calories: 8444,
  proteinG: 84.1,
  carbsG: 1075.0,
  fatG: 437.6,
  saturatedFatG: 266.5,
  fibreG: 41.5,
  sugarG: 801.7,
  sodiumMg: 3228,
} as const;

export interface WhiteChocRaspberryNutritionSummary {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export function calculateWhiteChocRaspberryNutrition(servings: number): {
  perServing: WhiteChocRaspberryNutritionSummary;
  selectedTotal: WhiteChocRaspberryNutritionSummary;
} {
  const clamped = Math.max(
    WHITE_CHOC_RASPBERRY_META.minServings,
    Math.min(WHITE_CHOC_RASPBERRY_META.maxServings, Math.round(servings)),
  );
  const base = WHITE_CHOC_RASPBERRY_META.baseServings;
  const n = WHITE_CHOC_RASPBERRY_BASE_NUTRITION_12_SLICES;

  const perServing: WhiteChocRaspberryNutritionSummary = {
    calories: Math.round(n.calories / base),
    proteinG: Number((n.proteinG / base).toFixed(1)),
    carbsG: Number((n.carbsG / base).toFixed(1)),
    fatG: Number((n.fatG / base).toFixed(1)),
    saturatedFatG: Number((n.saturatedFatG / base).toFixed(1)),
    fibreG: Number((n.fibreG / base).toFixed(1)),
    sugarG: Number((n.sugarG / base).toFixed(1)),
    sodiumMg: Math.round(n.sodiumMg / base),
  };

  const ratio = clamped / base;
  const selectedTotal: WhiteChocRaspberryNutritionSummary = {
    calories: Math.round(n.calories * ratio),
    proteinG: Number((n.proteinG * ratio).toFixed(1)),
    carbsG: Number((n.carbsG * ratio).toFixed(1)),
    fatG: Number((n.fatG * ratio).toFixed(1)),
    saturatedFatG: Number((n.saturatedFatG * ratio).toFixed(1)),
    fibreG: Number((n.fibreG * ratio).toFixed(1)),
    sugarG: Number((n.sugarG * ratio).toFixed(1)),
    sodiumMg: Math.round(n.sodiumMg * ratio),
  };

  return {perServing, selectedTotal};
}

function formatFriendlyFraction(value: number): string {
  const rounded = Math.round(value * 8) / 8;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fracMap: Record<number, string> = {
    0.125: '⅛',
    0.25: '¼',
    0.375: '⅜',
    0.5: '½',
    0.625: '⅝',
    0.75: '¾',
    0.875: '⅞',
  };
  const fracStr = fracMap[frac] ?? (frac > 0 ? frac.toFixed(2).replace(/^0/, '') : '');
  if (whole === 0 && fracStr) return fracStr;
  if (whole > 0 && fracStr) return `${whole} ${fracStr}`;
  return String(whole);
}

export function formatScaledWhiteChocQuantity(
  ingredient: WhiteChocRaspberryIngredient,
  servings: number,
): string {
  const ratio = servings / WHITE_CHOC_RASPBERRY_META.baseServings;

  if (ingredient.metricUnit === 'large') {
    const scaledEggs = ingredient.metricAmount * ratio;
    const displayEggs =
      Math.abs(scaledEggs - Math.round(scaledEggs)) < 0.08
        ? String(Math.max(1, Math.round(scaledEggs)))
        : scaledEggs.toFixed(1);
    return `${displayEggs} large`;
  }

  const scaledMetric = ingredient.metricAmount * ratio;
  const formattedMetric =
    scaledMetric >= 10
      ? String(Math.round(scaledMetric))
      : Number(scaledMetric.toFixed(1)).toString();

  if (ingredient.cupAmount !== undefined && ingredient.cupUnit) {
    const scaledCup = ingredient.cupAmount * ratio;
    const cupText = formatFriendlyFraction(scaledCup);
    let unitLabel: string = ingredient.cupUnit;
    if (ingredient.cupUnit === 'cups' && scaledCup <= 1.05) unitLabel = 'cup';
    if (ingredient.cupUnit === 'cup' && scaledCup > 1.05) unitLabel = 'cups';
    return `${formattedMetric} ${ingredient.metricUnit} (${cupText} ${unitLabel})`;
  }

  return `${formattedMetric} ${ingredient.metricUnit}`;
}
