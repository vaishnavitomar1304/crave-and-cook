export const CHOC_RASPBERRY_SLUG = 'chocolate-raspberry-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const CHOC_RASPBERRY_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/chocolate-raspberry-cake';

export const CHOC_RASPBERRY_IMAGES = {
  // Dedicated separate two-layer hero photograph — NEVER reused in ingredients, steps, or Part 12
  hero: '/src/assets/images/choc_raspberry_hero_1798314116857.jpg',
  // Dedicated overhead ingredients flat-lay for the Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/chocolate-raspberry-ingredients.webp',
  // Dedicated Part 12 close-ups (separate from all steps and hero)
  fillingDetail: '/src/assets/images/chocolate-raspberry-filling-detail.webp',
  frostingDetail: '/src/assets/images/chocolate-raspberry-frosting-detail.webp',
  // Complete 27 unique chronological step photographs (Steps 1–27)
  step01: '/src/assets/images/chocolate-raspberry-step-01.webp',
  step02: '/src/assets/images/chocolate-raspberry-step-02.webp',
  step03: '/src/assets/images/chocolate-raspberry-step-03.webp',
  step04: '/src/assets/images/chocolate-raspberry-step-04.webp',
  step05: '/src/assets/images/chocolate-raspberry-step-05.webp',
  step06: '/src/assets/images/chocolate-raspberry-step-06.webp',
  step07: '/src/assets/images/chocolate-raspberry-step-07.webp',
  step08: '/src/assets/images/chocolate-raspberry-step-08.webp',
  step09: '/src/assets/images/chocolate-raspberry-step-09.webp',
  step10: '/src/assets/images/chocolate-raspberry-step-10.webp',
  step11: '/src/assets/images/chocolate-raspberry-step-11.webp',
  step12: '/src/assets/images/chocolate-raspberry-step-12.webp',
  step13: '/src/assets/images/chocolate-raspberry-step-13.webp',
  step14: '/src/assets/images/chocolate-raspberry-step-14.webp',
  step15: '/src/assets/images/chocolate-raspberry-step-15.webp',
  step16: '/src/assets/images/chocolate-raspberry-step-16.webp',
  step17: '/src/assets/images/chocolate-raspberry-step-17.webp',
  step18: '/src/assets/images/chocolate-raspberry-step-18.webp',
  step19: '/src/assets/images/chocolate-raspberry-step-19.webp',
  step20: '/src/assets/images/chocolate-raspberry-step-20.webp',
  step21: '/src/assets/images/chocolate-raspberry-step-21.webp',
  step22: '/src/assets/images/chocolate-raspberry-step-22.webp',
  step23: '/src/assets/images/chocolate-raspberry-step-23.webp',
  step24: '/src/assets/images/chocolate-raspberry-step-24.webp',
  step25: '/src/assets/images/chocolate-raspberry-step-25.webp',
  step26: '/src/assets/images/chocolate-raspberry-step-26.webp',
  step27: '/src/assets/images/chocolate-raspberry-step-27.webp',
} as const;

export const CHOC_RASPBERRY_META = {
  title: 'Chocolate Raspberry Cake Recipe – Rich, Moist & Decadent with Fresh Raspberry Filling',
  seoTitle:
    'Chocolate Raspberry Cake Recipe – Rich, Moist & Decadent with Fresh Raspberry Filling | CRAVE & COOK',
  metaDescription:
    'Bake a decadent homemade two-layer Chocolate Raspberry Cake from scratch with bloomed dark cocoa sponge, thick fresh raspberry filling, and velvety chocolate buttercream. Includes 27 step photos, calculators, converter, and 10 FAQs.',
  shortSummary:
    'Two plush, deeply chocolatey 8-inch round cake layers filled with a bright, thick homemade fresh raspberry filling and finished in silky dark chocolate buttercream crowned with fresh raspberries and chocolate curls.',
  primaryKeyword: 'Chocolate Raspberry Cake',
  secondaryKeywords: [
    'Chocolate Raspberry Cake Recipe',
    'Chocolate Cake with Raspberry Filling',
    'Raspberry Chocolate Cake',
    'Fresh Raspberry Chocolate Cake',
    'Chocolate Raspberry Layer Cake',
    'Moist Chocolate Raspberry Cake',
    'Homemade Chocolate Raspberry Cake',
    'Chocolate Cake with Fresh Raspberries',
    'Homemade Raspberry Filling for Chocolate Cake',
    'Chocolate Raspberry Frosting',
    'Chocolate Cake from Scratch',
    'Eggless Chocolate Raspberry Cake',
    'Raspberry Cake Filling',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 35,
  cookMinutes: 31,
  totalMinutes: 66,
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  panSize: 'Two 8-inch (20 cm) round cake pans (2 inches deep, lined with parchment rounds)',
  layersLabel: '2 round layers with raspberry filling & chocolate buttercream',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  difficulty: 'Medium · Step-by-Step Guided',
  cuisine: 'Classic Bakery & International Home Baking',
  diet: 'Vegetarian (Contains Eggs & Dairy)',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  heroAlt:
    'Decadent two-layer 8-inch round Chocolate Raspberry Cake frosted in velvety dark chocolate buttercream crowned with plump fresh ruby raspberries and dark chocolate curls beside a plated slice showing moist dark chocolate crumb and glossy ruby raspberry filling',
  ingredientsAlt:
    'Overhead flat-lay of measured Chocolate Raspberry Cake ingredients in clear glass bowls on marble including flour, unsweetened cocoa powder, granulated sugar, powdered sugar, baking powder, baking soda, salt, oil, butter, eggs, buttermilk, hot coffee, heavy cream, vanilla, fresh raspberries, lemon, cornstarch, and dark chocolate',
  fillingDetailAlt:
    'Close-up of thick glossy ruby-red cooled homemade raspberry filling lifted on a stainless spoon above a clear glass bowl on marble',
  frostingDetailAlt:
    'Close-up of silky, velvety rich dark chocolate buttercream swirled smoothly in a clear glass bowl with a stainless offset spatula resting on the rim',
  tags: [
    'Chocolate & Raspberry',
    'Fruit Cakes',
    'Raspberry Filling',
    'Layer Cake',
    'Scratch Baking',
  ],
} as const;

export interface ChocRaspberryQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 Quick Jump options (Part 6)
export const CHOC_RASPBERRY_QUICK_JUMP: ChocRaspberryQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type ChocRaspberryIngredientGroup =
  | 'Chocolate Cake Layers'
  | 'Raspberry Filling'
  | 'Chocolate Frosting'
  | 'Decoration';

export interface ChocRaspberryIngredient {
  id: string;
  group: ChocRaspberryIngredientGroup;
  name: string;
  metricAmount: number;
  metricUnit: 'g' | 'ml' | 'large';
  cupAmount?: number;
  cupUnit?: 'cup' | 'cups' | 'tbsp' | 'tsp';
  note: string;
  schemaLine: string;
}

export const CHOC_RASPBERRY_INGREDIENTS: ChocRaspberryIngredient[] = [
  // Group 1 — Chocolate Cake Layers (Two 8-inch rounds)
  {
    id: 'all-purpose-flour',
    group: 'Chocolate Cake Layers',
    name: 'All-purpose flour, weighed accurately',
    metricAmount: 245,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'cups',
    note: 'Weighed or spooned and leveled so the dark chocolate sponge stays fluffy and tender, never dry or dense',
    schemaLine: '245 g (2 cups) all-purpose flour',
  },
  {
    id: 'cocoa-powder',
    group: 'Chocolate Cake Layers',
    name: 'Unsweetened natural cocoa powder, sifted',
    metricAmount: 75,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Use rich, good-quality unsweetened cocoa powder; bloomed directly in the batter with hot coffee/water for intense chocolate flavour',
    schemaLine: '75 g (3/4 cup) unsweetened natural cocoa powder, sifted',
  },
  {
    id: 'batter-sugar',
    group: 'Chocolate Cake Layers',
    name: 'Granulated white sugar',
    metricAmount: 300,
    metricUnit: 'g',
    cupAmount: 1.5,
    cupUnit: 'cups',
    note: 'Balances dark cocoa bitterness and locks moisture into the soft crumb',
    schemaLine: '300 g (1 1/2 cups) granulated white sugar',
  },
  {
    id: 'baking-powder',
    group: 'Chocolate Cake Layers',
    name: 'Baking powder',
    metricAmount: 8,
    metricUnit: 'g',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Provides steady oven spring for two tall, even 8-inch layers',
    schemaLine: '8 g (2 teaspoons) baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Chocolate Cake Layers',
    name: 'Baking soda (bicarbonate of soda)',
    metricAmount: 6,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'tsp',
    note: 'Reacts with buttermilk and natural cocoa powder for an airy, dark, velvety crumb',
    schemaLine: '6 g (1 teaspoon) baking soda',
  },
  {
    id: 'batter-salt',
    group: 'Chocolate Cake Layers',
    name: 'Fine sea salt',
    metricAmount: 3,
    metricUnit: 'g',
    cupAmount: 0.5,
    cupUnit: 'tsp',
    note: 'Sharpens deep cocoa flavour and balances sweetness',
    schemaLine: '3 g (1/2 teaspoon) fine sea salt',
  },
  {
    id: 'vegetable-oil',
    group: 'Chocolate Cake Layers',
    name: 'Neutral vegetable oil (or melted cooled butter)',
    metricAmount: 115,
    metricUnit: 'ml',
    cupAmount: 0.5,
    cupUnit: 'cup',
    note: 'Keeps the chocolate cake plush and moist even after refrigeration (butter firms up more when chilled)',
    schemaLine: '115 ml (1/2 cup) neutral vegetable oil',
  },
  {
    id: 'large-eggs',
    group: 'Chocolate Cake Layers',
    name: 'Large eggs, room temperature',
    metricAmount: 2,
    metricUnit: 'large',
    note: 'Approximately 100 g total; binds the cocoa batter cleanly for neat stacking and slicing',
    schemaLine: '2 large eggs, room temperature',
  },
  {
    id: 'batter-vanilla',
    group: 'Chocolate Cake Layers',
    name: 'Pure vanilla extract',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'Rounds out roasted cocoa notes',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract',
  },
  {
    id: 'buttermilk',
    group: 'Chocolate Cake Layers',
    name: 'Buttermilk, room temperature',
    metricAmount: 240,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'cup',
    note: 'Activates the baking soda and tenderizes the crumb; substitute whole milk + 1 tbsp lemon juice rested 5 minutes if needed',
    schemaLine: '240 ml (1 cup) buttermilk, room temperature',
  },
  {
    id: 'hot-coffee',
    group: 'Chocolate Cake Layers',
    name: 'Freshly brewed hot coffee (or hot water)',
    metricAmount: 180,
    metricUnit: 'ml',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Blooms the cocoa powder right in the batter to deepen chocolate flavour without tasting like coffee; measure strictly so batter stays balanced',
    schemaLine: '180 ml (3/4 cup) freshly brewed hot coffee or hot water',
  },

  // Group 2 — Raspberry Filling
  {
    id: 'filling-raspberries',
    group: 'Raspberry Filling',
    name: 'Fresh or frozen raspberries (for cooked filling)',
    metricAmount: 280,
    metricUnit: 'g',
    cupAmount: 2.25,
    cupUnit: 'cups',
    note: 'Fresh or frozen both work smoothly; simmer frozen berries 2–3 minutes longer to reduce extra thaw moisture',
    schemaLine: '280 g (2 1/4 cups) fresh or frozen raspberries',
  },
  {
    id: 'filling-sugar',
    group: 'Raspberry Filling',
    name: 'Granulated white sugar (for filling)',
    metricAmount: 65,
    metricUnit: 'g',
    cupAmount: 0.33,
    cupUnit: 'cup',
    note: 'Sweetens gently while keeping vibrant tart raspberry zing against rich chocolate',
    schemaLine: '65 g (1/3 cup) granulated white sugar for the filling',
  },
  {
    id: 'lemon-juice',
    group: 'Raspberry Filling',
    name: 'Fresh lemon juice',
    metricAmount: 15,
    metricUnit: 'ml',
    cupAmount: 1,
    cupUnit: 'tbsp',
    note: 'Lifts natural berry acidity and helps the compote set cleanly',
    schemaLine: '15 ml (1 tablespoon) fresh lemon juice',
  },
  {
    id: 'cornstarch',
    group: 'Raspberry Filling',
    name: 'Cornstarch (cornflour) whisked with 25 ml cold water',
    metricAmount: 14,
    metricUnit: 'g',
    cupAmount: 1.75,
    cupUnit: 'tbsp',
    note: 'Thickens the cooked raspberries into a glossy, non-runny jam-like layer that never seeps out of the cake',
    schemaLine: '14 g (1 3/4 tablespoons) cornstarch whisked smooth with 25 ml cold water',
  },

  // Group 3 — Chocolate Frosting
  {
    id: 'frosting-butter',
    group: 'Chocolate Frosting',
    name: 'Unsalted butter, softened to cool room temperature',
    metricAmount: 230,
    metricUnit: 'g',
    cupAmount: 1,
    cupUnit: 'cup',
    note: '2 standard sticks (18–20°C); creates stable, creamy chocolate buttercream that holds layers securely',
    schemaLine: '230 g (1 cup) unsalted butter, softened to cool room temperature',
  },
  {
    id: 'frosting-cocoa',
    group: 'Chocolate Frosting',
    name: 'Unsweetened cocoa powder, sifted (for frosting)',
    metricAmount: 75,
    metricUnit: 'g',
    cupAmount: 0.75,
    cupUnit: 'cup',
    note: 'Always sift first so the buttercream whips silky and completely lump-free',
    schemaLine: '75 g (3/4 cup) unsweetened cocoa powder, sifted for the frosting',
  },
  {
    id: 'powdered-sugar',
    group: 'Chocolate Frosting',
    name: 'Powdered sugar (icing sugar), sifted',
    metricAmount: 360,
    metricUnit: 'g',
    cupAmount: 3,
    cupUnit: 'cups',
    note: 'Provides smooth spreadable body without overpowering the cocoa',
    schemaLine: '360 g (3 cups) sifted powdered sugar',
  },
  {
    id: 'heavy-cream',
    group: 'Chocolate Frosting',
    name: 'Heavy whipping cream (or whole milk), room temperature',
    metricAmount: 60,
    metricUnit: 'ml',
    cupAmount: 0.25,
    cupUnit: 'cup',
    note: '4 tablespoons; add gradually until the buttercream spreads effortlessly and holds crisp swoops',
    schemaLine: '60 ml (1/4 cup) room-temperature heavy whipping cream',
  },
  {
    id: 'frosting-vanilla-salt',
    group: 'Chocolate Frosting',
    name: 'Pure vanilla extract (plus ¼ tsp fine sea salt)',
    metricAmount: 10,
    metricUnit: 'ml',
    cupAmount: 2,
    cupUnit: 'tsp',
    note: 'A pinch of salt brings out rich dark chocolate depth and keeps the frosting balanced',
    schemaLine: '10 ml (2 teaspoons) pure vanilla extract plus 1/4 teaspoon fine sea salt',
  },

  // Group 4 — Decoration
  {
    id: 'decoration-raspberries',
    group: 'Decoration',
    name: 'Fresh whole firm raspberries, rinsed & gently dried',
    metricAmount: 150,
    metricUnit: 'g',
    cupAmount: 1.25,
    cupUnit: 'cups',
    note: 'Arrange in a neat crown around the top rim of the frosted cake right before serving',
    schemaLine: '150 g (about 1 1/4 cups) fresh whole raspberries, rinsed and dried for decoration',
  },
  {
    id: 'dark-chocolate-curls',
    group: 'Decoration',
    name: 'Dark chocolate curls or shavings',
    metricAmount: 50,
    metricUnit: 'g',
    cupAmount: 0.33,
    cupUnit: 'cup',
    note: 'Shaved from a room-temperature dark chocolate bar using a vegetable peeler for a crisp bakery finish',
    schemaLine: '50 g (1/3 cup) dark chocolate curls or shavings for decoration',
  },
];

// Concise Essential Kitchen Equipment list (exact 11 tools from Part 10)
export interface ChocRaspberryEquipmentItem {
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

export const CHOC_RASPBERRY_EQUIPMENT: ChocRaspberryEquipmentItem[] = [
  {
    name: 'Oven (with Middle Rack)',
    purpose: 'Preheated accurately to 175°C (155°C fan / 350°F) for even rising without dry edges.',
    iconKey: 'oven',
  },
  {
    name: 'Two 8-Inch (20 cm) Round Cake Pans',
    purpose: 'Bakes two matching round chocolate layers cleanly when greased and lined with parchment circles.',
    iconKey: 'pans',
  },
  {
    name: 'Mixing Bowls',
    purpose: 'Separates sifted cocoa-flour dry ingredients, wet batter mixing, cooled filling, and buttercream.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Weighs flour, cocoa powder, sugar, and raspberries accurately for a moist, balanced crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Mixer or Whisk',
    purpose: 'Whisks the oil-and-egg cake base smoothly and whips fluffy dark chocolate buttercream.',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Sifts flour, cocoa powder, baking soda, and powdered sugar to eliminate cocoa lumps.',
    iconKey: 'sieve',
  },
  {
    name: 'Silicone Spatula',
    purpose: 'Folds the bloomed chocolate batter gently, stirs simmering raspberries, and scrapes bowls clean.',
    iconKey: 'spatula',
  },
  {
    name: 'Small Saucepan',
    purpose: 'Cooks and thickens the fresh raspberry filling evenly over medium heat.',
    iconKey: 'saucepan',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Cools both baked dark chocolate layers completely before filling and frosting.',
    iconKey: 'rack',
  },
  {
    name: 'Serrated Cake Knife or Cake Leveller',
    purpose: 'Trims slight domes flat if needed and cuts clean slices through the raspberry filling.',
    iconKey: 'knife',
  },
  {
    name: 'Offset Spatula (plus Piping Bag for Dam)',
    purpose: 'Spreads raspberry filling neatly inside the buttercream dam, crumb coats, and finishes the frosting.',
    iconKey: 'offset',
  },
];

export interface ChocRaspberryStep {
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

// Complete 27-step chronological visual guide mapped 1:1 to 27 unique text-free photographs (Part 11)
export const CHOC_RASPBERRY_STEPS: ChocRaspberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Cake Preparation',
    title: 'Gather and Measure All Ingredients & Preheat Oven',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with a rack on the middle shelf. Weigh and arrange all chocolate cake ingredients (245 g flour, 75 g unsweetened cocoa powder, 300 g sugar, 8 g baking powder, 6 g baking soda, 3 g salt, 115 ml oil, 2 room-temperature eggs, 10 ml vanilla, 240 ml room-temperature buttermilk, and 180 ml freshly brewed hot coffee or hot water) alongside the filling and frosting ingredients.',
    tip: 'Using room-temperature eggs and buttermilk prevents cold pockets and helps the batter emulsify smoothly.',
    durationHint: '6 mins',
    image: CHOC_RASPBERRY_IMAGES.step01,
    imageAlt:
      'Measured Chocolate Raspberry Cake ingredients arranged on Carrara marble next to a digital kitchen scale and two empty 8-inch silver round cake pans',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Prep',
    title: 'Grease and Line Two 8-Inch Round Cake Pans',
    instruction:
      'Lightly grease the bottoms and sides of two 8-inch (20 cm) round cake pans, press a fitted round of parchment paper flat into the bottom of each tin, and brush lightly over the parchment so the tender dark cocoa layers release effortlessly.',
    durationHint: '3 mins',
    image: CHOC_RASPBERRY_IMAGES.step02,
    imageAlt:
      'Hands pressing fitted circular parchment paper liners flat into the bottoms of two greased 8-inch silver metal round cake pans',
  },
  {
    stepNumber: 3,
    stageLabel: 'Dry Ingredients',
    title: 'Sift Flour, Cocoa Powder, Baking Powder, Baking Soda & Salt',
    instruction:
      'Sift 245 g all-purpose flour, 75 g unsweetened natural cocoa powder, 8 g (2 teaspoons) baking powder, 6 g (1 teaspoon) baking soda, and 3 g (½ teaspoon) fine sea salt through a fine-mesh sieve into a glass bowl. Sifting breaks up stubborn cocoa clumps and distributes leaveners evenly.',
    durationHint: '2 mins',
    image: CHOC_RASPBERRY_IMAGES.step03,
    imageAlt:
      'Sifting all-purpose flour, dark unsweetened cocoa powder, baking powder, baking soda, and salt through a stainless fine-mesh sieve into a clear glass mixing bowl',
  },
  {
    stepNumber: 4,
    stageLabel: 'Wet Base',
    title: 'Whisk Oil, Sugar, Room-Temperature Eggs & Vanilla',
    instruction:
      'In a large mixing bowl, whisk 115 ml (½ cup) neutral vegetable oil, 300 g granulated white sugar, 2 room-temperature large eggs (added gradually), and 10 ml (2 teaspoons) pure vanilla extract together briskly for 1–2 minutes until smooth, pale golden, and well combined.',
    durationHint: '2 mins',
    image: CHOC_RASPBERRY_IMAGES.step04,
    imageAlt:
      'Whisking neutral vegetable oil, granulated white sugar, room-temperature eggs, and pure vanilla extract smoothly with a stainless wire whisk in a large glass bowl',
  },
  {
    stepNumber: 5,
    stageLabel: 'Combining Batter',
    title: 'Add Sifted Dry Ingredients and Buttermilk in Stages',
    instruction:
      'Add roughly half of the sifted flour-and-cocoa mixture into the wet bowl followed by half of the 240 ml room-temperature buttermilk, fold gently with a silicone spatula, then add the remaining dry mixture and remaining buttermilk until mostly combined.',
    durationHint: '2 mins',
    image: CHOC_RASPBERRY_IMAGES.step05,
    imageAlt:
      'Adding sifted dark cocoa-flour mixture and pouring creamy buttermilk from a glass measuring jug alternately into the chocolate cake batter',
  },
  {
    stepNumber: 6,
    stageLabel: 'Blooming Cocoa',
    title: 'Pour in Freshly Brewed Hot Coffee or Hot Water',
    instruction:
      'Pour 180 ml (¾ cup) freshly brewed hot coffee (or hot water) carefully into the bowl. The hot liquid blooms the unsweetened cocoa powder right in the batter, unlocking deep, rich dark chocolate flavour without making the cake taste like coffee.',
    tip: 'Measure the 180 ml strictly—too much hot liquid will thin the batter excessively and weaken the baked structure.',
    durationHint: '1 min',
    image: CHOC_RASPBERRY_IMAGES.step06,
    imageAlt:
      'Pouring steaming hot black coffee carefully from a glass measuring cup into the dark chocolate cake batter to bloom the cocoa powder',
  },
  {
    stepNumber: 7,
    stageLabel: 'Mixing Batter',
    title: 'Mix Gently Until Smooth and Lump-Free',
    instruction:
      'Stir slowly and gently with your silicone spatula from the bottom and walls of the bowl just until the hot liquid is completely absorbed and no dry flour or cocoa pockets remain. Stop as soon as the batter turns uniform so you do not overmix.',
    durationHint: '1 min',
    image: CHOC_RASPBERRY_IMAGES.step07,
    imageAlt:
      'Gently stirring the glossy dark chocolate cake batter in a clear glass bowl with a pink silicone spatula until smooth and uniform',
  },
  {
    stepNumber: 8,
    stageLabel: 'Batter Check',
    title: 'Check the Final Chocolate Batter Consistency',
    instruction:
      'Lift the silicone spatula cleanly above the bowl to check consistency: this bloomed cocoa buttermilk batter is naturally thinner and more fluid than creamed butter cake batter, flowing off the spatula in a smooth, glossy dark ribbon. That fluid texture is exactly what bakes into a plush, moist crumb.',
    durationHint: '30 secs',
    image: CHOC_RASPBERRY_IMAGES.step08,
    imageAlt:
      'Pink silicone spatula lifting a smooth, glossy, flowing ribbon of dark chocolate cake batter above the glass mixing bowl',
  },
  {
    stepNumber: 9,
    stageLabel: 'Panning',
    title: 'Divide Batter Evenly Between Both 8-Inch Round Pans',
    instruction:
      'Pour the glossy dark chocolate batter evenly into the two prepared parchment-lined 8-inch round cake pans—weighing each pan on your kitchen scale guarantees two matching layers that bake at the exact same pace.',
    durationHint: '2 mins',
    image: CHOC_RASPBERRY_IMAGES.step09,
    imageAlt:
      'Pouring glossy dark chocolate cake batter evenly from a glass bowl into two parchment-lined 8-inch silver round cake pans',
  },
  {
    stepNumber: 10,
    stageLabel: 'Panning',
    title: 'Level the Batter Tops Gently',
    instruction:
      'Glide your spatula gently across both filled 8-inch pans so the batter settles evenly to the rims, and give each pan one light tap on the countertop to release trapped air bubbles.',
    durationHint: '1 min',
    image: CHOC_RASPBERRY_IMAGES.step10,
    imageAlt:
      'Smoothing and leveling dark chocolate cake batter gently to the edges of both 8-inch silver round cake pans with a pink spatula',
  },
  {
    stepNumber: 11,
    stageLabel: 'Baking',
    title: 'Bake Both Chocolate Cake Layers Until Springy',
    instruction:
      'Place both 8-inch round cake pans side by side on the middle oven rack with breathing space between them. Bake at 175°C (155°C fan / 350°F) for 28–34 minutes until the tops rise evenly and spring back softly when lightly pressed.',
    durationHint: '28–34 mins',
    image: CHOC_RASPBERRY_IMAGES.step11,
    imageAlt:
      'Two 8-inch silver round chocolate cake pans baking side by side on the middle wire rack inside a warm glowing home oven',
  },
  {
    stepNumber: 12,
    stageLabel: 'Doneness Check',
    title: 'Test Centre Doneness with a Toothpick',
    instruction:
      'Remove the pans briefly to the counter and insert a clean wooden toothpick straight into the centre of each dark chocolate layer. The cake is properly baked when the tester emerges with a few moist dark crumbs—never wet raw batter. Avoid overbaking.',
    durationHint: '1 min',
    image: CHOC_RASPBERRY_IMAGES.step12,
    imageAlt:
      'Hand inserting a clean wooden toothpick straight into the centre of a freshly baked dark chocolate 8-inch round cake layer in its silver pan',
  },
  {
    stepNumber: 13,
    stageLabel: 'Pan Cooling',
    title: 'Cool the Cake Layers 10–12 Minutes in the Pans',
    instruction:
      'Set both baked round cake pans onto a wire cooling rack and let them rest undisturbed for 10–12 minutes. Because oil-and-buttermilk chocolate sponge is exceptionally tender while piping hot, this brief pan rest keeps the layers intact during release.',
    durationHint: '10–12 mins',
    image: CHOC_RASPBERRY_IMAGES.step13,
    imageAlt:
      'Both freshly baked dark chocolate 8-inch cake layers cooling inside their silver round pans on a black wire cooling rack',
  },
  {
    stepNumber: 14,
    stageLabel: 'Complete Cooling',
    title: 'Transfer Layers to a Wire Rack and Cool Completely',
    instruction:
      'Run a thin butter knife gently around the pan edges, invert both layers onto a black wire cooling rack, peel off the parchment circles, and allow the dark chocolate layers to cool completely to room temperature (at least 60–75 minutes) before filling or frosting.',
    tip: 'Never frost even slightly warm layers—residual heat softens buttercream and makes raspberry filling slide.',
    durationHint: '60–75 mins',
    image: CHOC_RASPBERRY_IMAGES.step14,
    imageAlt:
      'Two dark chocolate 8-inch round cake layers turned out of their pans and cooling completely side by side on a black wire cooling rack',
  },
  {
    stepNumber: 15,
    stageLabel: 'Raspberry Filling',
    title: 'Rinse and Gently Dry Fresh Raspberries',
    instruction:
      'Rinse your fresh raspberries gently in a fine-mesh strainer under cool water and lay them carefully on clean paper towels to dry. Keep the 150 g firmest whole berries set aside chilled for decorating Step 26, and weigh 280 g fresh (or frozen) raspberries for the cooked filling.',
    durationHint: '3 mins',
    image: CHOC_RASPBERRY_IMAGES.step15,
    imageAlt:
      'Plump fresh ruby-red raspberries rinsed in a stainless fine-mesh strainer and drying gently on clean white paper towels',
  },
  {
    stepNumber: 16,
    stageLabel: 'Raspberry Filling',
    title: 'Combine Raspberries, Sugar & Lemon Juice in a Saucepan',
    instruction:
      'Place 280 g fresh or frozen raspberries, 65 g (⅓ cup) granulated white sugar, and 15 ml (1 tablespoon) fresh lemon juice into a small stainless steel saucepan over medium heat.',
    durationHint: '2 mins',
    image: CHOC_RASPBERRY_IMAGES.step16,
    imageAlt:
      'Fresh ruby-red raspberries, white granulated sugar, and fresh lemon juice placed inside a small stainless saucepan on a clean stovetop',
  },
  {
    stepNumber: 17,
    stageLabel: 'Raspberry Filling',
    title: 'Simmer Until Raspberries Break Down and Release Juice',
    instruction:
      'Cook gently over medium heat for 4–5 minutes (6–7 minutes if starting from frozen berries), stirring and lightly mashing the berries with a silicone spatula until juicy, fragrant, and bubbling softly.',
    durationHint: '4–5 mins',
    image: CHOC_RASPBERRY_IMAGES.step17,
    imageAlt:
      'Simmering ruby-red raspberries breaking down into juicy red berry compote inside a small stainless saucepan stirred with a pink spatula',
  },
  {
    stepNumber: 18,
    stageLabel: 'Thickening Filling',
    title: 'Add Cornstarch Slurry and Stir Until Thick and Glossy',
    instruction:
      'Whisk 14 g (1¾ tablespoons) cornstarch completely smooth with 25 ml cold water, pour into the simmering raspberries, and cook for 2–3 minutes while stirring constantly until the filling turns bright, glossy, and noticeably thick.',
    durationHint: '2–3 mins',
    image: CHOC_RASPBERRY_IMAGES.step18,
    imageAlt:
      'Stirring thickened, glossy, bubbling ruby-red raspberry cake filling inside a small stainless saucepan on the stove',
  },
  {
    stepNumber: 19,
    stageLabel: 'Cooling Filling',
    title: 'Check Filling Consistency and Cool Completely',
    instruction:
      'Transfer the cooked raspberry filling into a shallow glass bowl, test that it coats a spoon heavily and holds its shape rather than running like syrup, then refrigerate uncovered until completely cold (35–45 minutes) so it sets to a spreadable jam-like thickness.',
    durationHint: '35–45 mins',
    image: CHOC_RASPBERRY_IMAGES.step19,
    imageAlt:
      'Completely cooled thick jam-like ruby-red raspberry cake filling inside a shallow clear glass bowl with a silver spoon resting on its thick surface',
  },
  {
    stepNumber: 20,
    stageLabel: 'Chocolate Frosting',
    title: 'Whip Smooth, Rich Chocolate Buttercream',
    instruction:
      'Beat 230 g cool room-temperature unsalted butter in a large glass bowl on medium-high speed for 2–3 minutes until creamy. Sift in 75 g unsweetened cocoa powder and 360 g powdered sugar gradually on low speed, then add 10 ml vanilla, ¼ tsp salt, and 45–60 ml (3–4 tbsp) room-temperature heavy cream, whipping 2 minutes until rich, silky, and stable.',
    tip: 'If the buttercream feels too soft in a warm kitchen, chill the bowl for 10 minutes before piping your filling dam.',
    durationHint: '10 mins',
    image: CHOC_RASPBERRY_IMAGES.step20,
    imageAlt:
      'Electric hand mixer whipping silky, rich dark chocolate buttercream frosting in a clear glass bowl until smooth and creamy',
  },
  {
    stepNumber: 21,
    stageLabel: 'Layer Prep',
    title: 'Level the Cooled Chocolate Cake Layers If Necessary',
    instruction:
      'If either completely cooled 8-inch chocolate cake layer baked with a slight rounded dome, slice off just the thin top crown gently with a long serrated knife or cake leveller so both layers sit flat.',
    durationHint: '2 mins',
    isOptional: true,
    image: CHOC_RASPBERRY_IMAGES.step21,
    imageAlt:
      'Hands gently trimming a slight dome off a completely cooled 8-inch dark chocolate cake layer using a long serrated knife on a wooden board',
  },
  {
    stepNumber: 22,
    stageLabel: 'Filling Assembly',
    title: 'Pipe a Chocolate Buttercream Dam & Spread Raspberry Filling',
    instruction:
      'Anchor the first cooled chocolate cake layer on a cake stand or turntable with a dab of buttercream. Pipe a sturdy 1.5 cm ring (dam) of chocolate buttercream around the outer rim to seal the edges, then spread the completely cold, thickened raspberry filling evenly inside the dam with an offset spatula.',
    durationHint: '3 mins',
    image: CHOC_RASPBERRY_IMAGES.step22,
    imageAlt:
      'Bottom 8-inch dark chocolate cake layer on a white turntable with a piped dark chocolate buttercream dam ring around the rim and glossy cooled ruby raspberry filling being spread smoothly inside',
  },
  {
    stepNumber: 23,
    stageLabel: 'Stacking',
    title: 'Add the Second Cooled Chocolate Cake Layer',
    instruction:
      'Centre the second completely cooled dark chocolate cake layer squarely on top of the filled bottom layer (flat bottom facing upward for sharp, even top edges) and press down very lightly to level without squeezing the filling.',
    durationHint: '1 min',
    image: CHOC_RASPBERRY_IMAGES.step23,
    imageAlt:
      'Hands carefully placing the second completely cooled 8-inch dark chocolate cake layer squarely on top of the raspberry-filled bottom layer',
  },
  {
    stepNumber: 24,
    stageLabel: 'Crumb Coat & Chill',
    title: 'Apply a Thin Crumb Coat and Chill 20–30 Minutes',
    instruction:
      'Spread a thin, semi-sheer coat of chocolate buttercream evenly over the top and sides of the stacked cake with an offset spatula to trap dark chocolate crumbs and stabilize the layers. Refrigerate for 20–30 minutes until firm to the touch.',
    durationHint: '5 mins + chill',
    image: CHOC_RASPBERRY_IMAGES.step24,
    imageAlt:
      'Applying a thin semi-sheer dark chocolate buttercream crumb coat evenly over the stacked two-layer chocolate cake with a stainless offset spatula',
  },
  {
    stepNumber: 25,
    stageLabel: 'Final Frosting',
    title: 'Apply the Velvety Final Chocolate Frosting Coat',
    instruction:
      'Coat the chilled cake generously with the remaining rich chocolate buttercream using an offset spatula, smoothing the sides neatly or creating soft swooping palette-knife swirls.',
    durationHint: '6 mins',
    image: CHOC_RASPBERRY_IMAGES.step25,
    imageAlt:
      'Spreading and smoothing the thick final coat of rich dark chocolate buttercream neatly around the chilled two-layer cake with an offset spatula',
  },
  {
    stepNumber: 26,
    stageLabel: 'Decoration',
    title: 'Decorate with Fresh Raspberries and Dark Chocolate Curls',
    instruction:
      'Arrange the 150 g dry whole fresh ruby raspberries neatly around the top edge of the frosted chocolate cake and tuck 50 g shaved dark chocolate curls inside the berry crown.',
    durationHint: '4 mins',
    image: CHOC_RASPBERRY_IMAGES.step26,
    imageAlt:
      'Hands arranging plump fresh whole ruby-red raspberries and shaved dark chocolate curls neatly in a crown around the top border of the frosted chocolate cake',
  },
  {
    stepNumber: 27,
    stageLabel: 'Slice & Serve',
    title: 'Slice Cleanly and Serve',
    instruction:
      'If chilled, allow the cake to temper at room temperature for 15–20 minutes so the chocolate buttercream turns creamy. Dip a long sharp knife in warm water, wipe dry between cuts, and slice 12 clean wedges showcasing the moist dark cocoa layers and glossy ruby raspberry filling.',
    durationHint: '3 mins',
    image: CHOC_RASPBERRY_IMAGES.step27,
    imageAlt:
      'Slicing the finished decorated two-layer Chocolate Raspberry Cake on a white stand and lifting a clean wedge onto a white dessert plate showing moist dark chocolate crumb and ruby raspberry filling',
  },
];

// Part 12 — Dedicated Homemade Raspberry Filling, Chocolate Frosting & Assembly guide
export const CHOC_RASPBERRY_PART12 = {
  filling: {
    ingredientsSummary:
      '280 g fresh or frozen raspberries · 65 g (⅓ cup) granulated white sugar · 15 ml (1 tbsp) fresh lemon juice · 14 g (1¾ tbsp) cornstarch whisked smooth with 25 ml cold water.',
    cookTime: '7–8 minutes active simmering (9–10 minutes from frozen) plus 35–45 minutes complete cooling',
    thickeningMethod:
      'Cook berries, sugar, and lemon juice until juicy, then whisk in a smooth cold cornstarch slurry and simmer 2–3 minutes while stirring until translucent, glossy, and thick.',
    consistency:
      'Thick, shiny, jam-like compote that holds firmly on a spoon and leaves a clean path across the saucepan—never thin or syrupy.',
    coolingAndLeakPrevention:
      'Cool completely in the refrigerator in a shallow bowl until cold. Pipe a sturdy 1.5 cm chocolate buttercream dam ring around the edge of the bottom layer, spread an even layer of cold filling inside the border without overfilling, and press the top layer gently.',
  },
  frosting: {
    ingredientsSummary:
      '230 g softened unsalted butter · 75 g (¾ cup) sifted unsweetened cocoa powder · 360 g (3 cups) sifted powdered sugar · 45–60 ml (3–4 tbsp) room-temperature heavy cream · 10 ml (2 tsp) pure vanilla extract · ¼ tsp fine sea salt.',
    prepTime: '10 minutes whipping',
    consistency:
      'Rich, smooth, velvety dark chocolate buttercream with firm yet creamy spreadability that pipes a dependable dam ring and holds two layers cleanly.',
    methodSummary:
      'Whip cool room-temperature butter 2–3 minutes until creamy, blend in sifted cocoa powder and powdered sugar gradually on low, then beat in vanilla, salt, and cream 1 tbsp at a time for 2 minutes until silky. Spread a thin crumb coat first, chill 20–30 minutes, then apply the final coat.',
  },
  assemblySteps: [
    {
      step: '01',
      title: 'Cool both cake layers completely',
      detail: 'Cool the two 8-inch dark chocolate rounds fully on a wire rack (60–75 mins) so no warmth softens the frosting.',
    },
    {
      step: '02',
      title: 'Level layers only if necessary',
      detail: 'Trim off only a slight rounded top dome with a serrated cake knife so the stacked cake stands even and tall.',
    },
    {
      step: '03',
      title: 'Apply buttercream dam & cooled raspberry filling',
      detail: 'Pipe a continuous chocolate buttercream border ring around the bottom layer edge and spread cold raspberry filling smoothly inside.',
    },
    {
      step: '04',
      title: 'Stack the second chocolate layer',
      detail: 'Place the second cooled layer flat-side up squarely over the filling and press down very lightly to level.',
    },
    {
      step: '05',
      title: 'Apply a thin crumb coat',
      detail: 'Spread a sheer layer of chocolate buttercream over top and sides to seal dark chocolate crumbs cleanly.',
    },
    {
      step: '06',
      title: 'Chill 20–30 minutes',
      detail: 'Refrigerate until the crumb coat feels firm to the touch so the two layers stay anchored during final frosting.',
    },
    {
      step: '07',
      title: 'Apply the final chocolate frosting',
      detail: 'Spread the remaining velvety dark chocolate buttercream evenly over top and sides with an offset spatula.',
    },
    {
      step: '08',
      title: 'Decorate with fresh raspberries & chocolate',
      detail: 'Crown the top rim with dry whole fresh ruby raspberries and shaved dark chocolate curls.',
    },
  ],
} as const;

// Part 13 — Concise, practical pro baking tips
export const CHOC_RASPBERRY_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Choose good unsweetened cocoa & bloom it cleanly',
    detail:
      'Use fresh, rich unsweetened natural cocoa powder sifted to remove lumps; hot coffee or hot water blooms the cocoa right in the batter for deep bakery flavour without adding excess moisture.',
  },
  {
    title: 'Weigh flour accurately & match ingredient temperatures',
    detail:
      'Scooping tightly packed cups adds too much flour and dries out chocolate cake. Weigh 245 g flour on a scale and use room-temperature eggs and buttermilk for a fine, even crumb.',
  },
  {
    title: 'Control raspberry moisture & prevent sinking berries',
    detail:
      'Pat fresh berries completely dry before using. If folding optional small berry pieces into a thicker cake batter, toss them lightly with a pinch of measured flour—avoid wet or oversized berries.',
  },
  {
    title: 'Avoid overmixing & bake evenly without overbaking',
    detail:
      'Fold dry cocoa-flour gently just until combined, weigh batter evenly into both 8-inch pans, and pull the pans as soon as a centre toothpick shows a few moist dark crumbs.',
  },
  {
    title: 'Cool layers & filling completely for clean assembly',
    detail:
      'Simmer the cornstarch raspberry filling until jam-thick and chill it completely before piping your chocolate buttercream dam ring—warm or runny filling causes layers to slip.',
  },
  {
    title: 'Keep chocolate buttercream stable in warm weather',
    detail:
      'Start with cool room-temperature butter (not shiny or melted), sift cocoa and powdered sugar, and refrigerate the bowl for 10 minutes if the frosting ever feels too soft.',
  },
];

// Part 14 — Storage & Food Safety (clear separation of best quality vs food safety)
export const CHOC_RASPBERRY_STORAGE = {
  unfrostedLayers:
    'Completely cooled unfrosted chocolate cake layers may be wrapped tightly in plastic wrap and stored in an airtight container in the refrigerator for up to 2 days, or double-wrapped (plastic wrap + foil) and frozen for up to 2 months before thawing overnight in the fridge.',
  assembledCake:
    'Because the homemade cooked raspberry filling and dairy-based chocolate buttercream (butter + heavy cream) are perishable, always store the assembled cake covered in an airtight cake carrier in the refrigerator rather than leaving it out at room temperature for extended periods.',
  refrigerator:
    'Stored covered in the refrigerator with exposed cut cake faces lightly pressed with parchment paper or plastic wrap, the cake keeps its best flavour and moist crumb for 3–4 days (oil-based dark cocoa sponge stays remarkably soft even when chilled). Let individual slices sit at room temperature for 15–20 minutes before serving.',
  freezerAndWrapping:
    'To freeze leftovers, chill the frosted cake or individual slices uncovered for 30 minutes until the buttercream firms up, remove fresh top raspberries (which soften upon thawing), wrap tightly in plastic wrap followed by foil or an airtight freezer container, label with the date, and freeze for up to 2 months.',
  safeThawing:
    'Thaw wrapped portions safely overnight in the refrigerator while still covered to minimize condensation, then uncover and temper at room temperature for 15–20 minutes right before serving. Avoid repeated thawing and refreezing.',
  foodSafety:
    'Distinguish best eating quality (3–4 days refrigerated) from food safety: do not leave the finished frosted cake unrefrigerated for more than 2 hours (1 hour in hot kitchens above 32°C / 90°F), and discard immediately if you notice sour dairy odours, fermented berry moisture, visible mould, or off flavours.',
};

export interface ChocRaspberryFaq {
  id: string;
  question: string;
  answer: string;
}

// EXACTLY 10 owner-specified Chocolate Raspberry Cake FAQs (Part 16) — exact order, practical answers
export const CHOC_RASPBERRY_FAQS: ChocRaspberryFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make chocolate raspberry cake from scratch?',
    answer:
      'To make chocolate raspberry cake from scratch, prepare a balanced chocolate cake batter using flour, cocoa powder, sugar, oil (or butter), eggs, vanilla, buttermilk, and hot coffee or water to bloom the cocoa. Divide the batter evenly between two prepared 8-inch round cake pans and bake at 175°C (350°F) until a toothpick inserted into the centre comes out with a few moist crumbs. Cool the layers completely, then assemble with homemade raspberry filling inside a buttercream dam and finish with rich chocolate buttercream and fresh raspberries.',
  },
  {
    id: 'faq-2',
    question: 'How do you make chocolate cake with raspberry filling?',
    answer:
      'Bake and completely cool the chocolate cake layers first. Prepare homemade raspberry filling by cooking raspberries with sugar, lemon juice, and a cornstarch slurry until it reaches a thick, glossy, spreadable consistency, then cool it completely in the fridge. Place the first cake layer on a cake stand, pipe a small chocolate buttercream dam ring around the border, spread an even layer of cold filling inside, and top with the second layer before frosting. Never use warm or runny filling because it can make the layers slide.',
  },
  {
    id: 'faq-3',
    question: 'Can you use fresh or frozen raspberries in chocolate cake?',
    answer:
      'Yes. Fresh raspberries work well when they are ripe, firm, and gently dried. Frozen raspberries can also work depending on the application: for cooked raspberry filling, simmer frozen berries 2–3 minutes longer so extra liquid cooks down before thickening; if folding berries into a cake batter that supports mix-ins, keep frozen berries unthawed so they bleed less. Keep in mind that frozen berries release more moisture and may alter colour and texture slightly.',
  },
  {
    id: 'faq-4',
    question: 'How do you make homemade raspberry filling for chocolate cake?',
    answer:
      'Add 280 g fresh or frozen raspberries, 65 g granulated sugar, and 1 tablespoon fresh lemon juice to a saucepan and cook gently over medium heat for 4–5 minutes until the berries break down and release their juices. Whisk 14 g cornstarch smooth with 25 ml cold water, stir it into the simmering berries, and cook 2–3 minutes while stirring until the filling turns glossy and thick enough to hold its shape on a spoon. Transfer to a shallow bowl and cool completely before spreading between cake layers—never assemble with hot or runny filling.',
  },
  {
    id: 'faq-5',
    question: 'What frosting goes best with chocolate raspberry cake?',
    answer:
      'Rich chocolate buttercream is an ideal choice because its smooth, deep cocoa flavour complements bright, tart raspberries while staying sturdy enough to hold two filled cake layers cleanly. Whipped dark chocolate ganache offers an even more intense chocolate finish, while cream cheese frosting delivers a tangy contrast (requiring reliable refrigeration). Whichever frosting you choose, ensure it is stable enough to form a neat dam ring around the raspberry filling.',
  },
  {
    id: 'faq-6',
    question: 'How do you keep chocolate raspberry cake moist and fluffy?',
    answer:
      'Weigh flour accurately (245 g) and avoid adding extra cocoa powder beyond the 75 g specified, as cocoa absorbs moisture quickly. Use room-temperature eggs and buttermilk, stick strictly to the measured liquid quantities, fold gently without overmixing after adding flour, and check doneness with a toothpick near the start of the 28–34 minute baking window so you never overbake. Cool the layers properly, keep the raspberry filling properly thickened so it does not soak the sponge, and store the finished cake well-covered.',
  },
  {
    id: 'faq-7',
    question: 'Can you make chocolate raspberry cake without eggs?',
    answer:
      'Yes, an eggless chocolate raspberry cake is possible, but it requires a separately balanced eggless chocolate cake formula rather than simply removing the 2 eggs from this recipe. Depending on the eggless formula, thick plain yogurt, extra buttermilk paired with baking soda and vinegar, or a commercial egg replacer can supply moisture and structure—yet none behave identically to whole eggs, so deleting eggs directly can yield a dense or crumbly sponge. Both the cooked raspberry filling and chocolate buttercream in this recipe are naturally egg-free.',
  },
  {
    id: 'faq-8',
    question: 'How do you stop raspberries from sinking into chocolate cake?',
    answer:
      'This main recipe keeps the chocolate layers clean and puts all the berry impact into a thick middle filling and fresh crown so the dark sponge bakes evenly. If you ever fold raspberries directly into a chocolate batter designed for mix-ins, use small, firm, evenly sized berries, pat away all surface moisture, toss them lightly with a tablespoon of measured flour, fold gently, and avoid using a very thin batter. These habits help distribute berries more evenly, though no method can guarantee every single berry stays suspended.',
  },
  {
    id: 'faq-9',
    question: 'How do you store chocolate raspberry layer cake?',
    answer:
      'Because the homemade raspberry filling and dairy-based chocolate buttercream contain perishable ingredients, store the assembled cake inside a covered airtight cake container in the refrigerator for up to 3–4 days. Press parchment paper or plastic wrap gently against exposed cut surfaces so the crumb does not dry out. Before serving, let individual slices sit at room temperature for 15–20 minutes so the frosting softens slightly—never leave the full frosted cake out for extended periods, and discard if you see any signs of spoilage.',
  },
  {
    id: 'faq-10',
    question: 'Can you freeze chocolate raspberry cake with raspberry filling?',
    answer:
      'Yes, freezing works well for this cake and its cornstarch-thickened raspberry filling when wrapped carefully (remove fresh top decorating raspberries before freezing). Chill the assembled cake or slices uncovered until the buttercream feels firm, wrap securely in plastic wrap followed by aluminium foil or place inside a labelled airtight freezer-safe container, and freeze for up to 2 months. Thaw slowly overnight in the refrigerator while still covered to reduce condensation, avoid repeated thawing and refreezing, and note that filling and frosting textures may soften slightly after thawing.',
  },
];

export interface ChocRaspberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  summary: string;
  timeLabel: string;
  difficultyLabel: string;
}

// Verified real published CRAVE & COOK recipes prioritized by Fruit Cakes, Raspberry & Chocolate Layer Cakes (Part 17)
export const CHOC_RASPBERRY_RELATED: ChocRaspberryRelatedRecipe[] = [
  {
    title: 'White Chocolate Raspberry Cake Recipe – Moist, Creamy & Filled with Fresh Raspberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/white-chocolate-raspberry-cake',
    image: '/src/assets/images/white_choc_raspberry_hero_1798313180676.jpg',
    categoryLabel: 'Fruit Cakes',
    summary:
      'Two soft real white chocolate cake layers dotted with fresh raspberries, tart filling, and silky white chocolate buttercream.',
    timeLabel: '1 hr 4 mins',
    difficultyLabel: 'Medium',
  },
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
    title: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
    path: '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake',
    image: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
    categoryLabel: 'Chocolate Cakes',
    summary:
      'Deeply cocoa-rich layered chocolate fudge cake filled with velvety chocolate fudge and glossy dark ganache.',
    timeLabel: '1 hr 10 mins',
    difficultyLabel: 'Medium',
  },
  {
    title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
    path: '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe',
    image: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
    categoryLabel: 'Chocolate Cakes',
    summary:
      'Moist dark chocolate sponge layers paired with creamy milk chocolate frosting and glossy white chocolate ganache drip.',
    timeLabel: '1 hr 15 mins',
    difficultyLabel: 'Medium',
  },
  {
    title: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
    path: '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake',
    image: '/src/assets/images/ganache_cake_hero_1798048921953.jpg',
    categoryLabel: 'Chocolate Cakes',
    summary:
      'Plush two-layer dark chocolate cake coated in glossy satin-smooth bittersweet chocolate ganache.',
    timeLabel: '1 hr 5 mins',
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
];

// Ingredient-specific baking density values (grams per US cup of 240 ml) — exact 14 ingredients from Part 8
export interface ChocRaspberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const CHOC_RASPBERRY_CONVERTER_INGREDIENTS: ChocRaspberryConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-Purpose Flour',
    gramsPerCup: 125,
    note: 'Spooned and leveled; 245 g ≈ 2 US cups',
  },
  {
    id: 'cake-flour',
    label: 'Cake Flour',
    gramsPerCup: 115,
    note: 'Lighter than all-purpose flour; always sift before measuring',
  },
  {
    id: 'cocoa-powder',
    label: 'Unsweetened Cocoa Powder',
    gramsPerCup: 100,
    note: 'Sifted cocoa is much lighter than flour; 75 g = ¾ US cup',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated Sugar',
    gramsPerCup: 200,
    note: '300 g batter sugar = 1½ cups; 65 g filling sugar ≈ ⅓ cup',
  },
  {
    id: 'brown-sugar',
    label: 'Light Brown Sugar (Packed)',
    gramsPerCup: 220,
    note: 'Firmly packed into the measuring cup',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (Icing Sugar)',
    gramsPerCup: 120,
    note: 'Sifted; 360 g frosting sugar = 3 US cups',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    note: '230 g frosting butter ≈ 1 US cup (2 sticks)',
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
    note: '240 ml = 1 US cup for the chocolate cake batter',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable Oil',
    gramsPerCup: 218,
    note: 'Lighter than water/milk by weight (~0.91 g/ml); 115 ml ≈ ½ cup',
  },
  {
    id: 'chocolate-chips',
    label: 'Chocolate Chips',
    gramsPerCup: 170,
    note: 'Standard dark or semi-sweet baking morsels',
  },
  {
    id: 'chopped-chocolate',
    label: 'Chopped Dark Chocolate',
    gramsPerCup: 170,
    note: 'Finely chopped baking bar; 50 g ≈ ⅓ cup curls/shavings',
  },
  {
    id: 'fresh-raspberries',
    label: 'Fresh Raspberries (Whole)',
    gramsPerCup: 125,
    note: '280 g ≈ 2¼ cups (filling); 150 g ≈ 1¼ cups (top garnish)',
  },
  {
    id: 'raspberry-puree',
    label: 'Raspberry Puree / Filling',
    gramsPerCup: 250,
    note: 'Dense cooked berry compote; weigh for consistent layer height',
  },
];

// Estimated whole-cake nutrition for the 12-slice frosted two-layer Chocolate Raspberry Cake
// Calculated transparently from cake layers + cooked raspberry filling + chocolate buttercream + garnish
export const CHOC_RASPBERRY_BASE_NUTRITION_12_SLICES = {
  calories: 7710,
  proteinG: 88.0,
  carbsG: 1104.1,
  fatG: 372.0,
  saturatedFatG: 175.9,
  fibreG: 95.6,
  sugarG: 767.9,
  sodiumMg: 4740,
} as const;

export interface ChocRaspberryNutritionSummary {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export function calculateChocRaspberryNutrition(servings: number): {
  perServing: ChocRaspberryNutritionSummary;
  selectedTotal: ChocRaspberryNutritionSummary;
} {
  const clamped = Math.max(
    CHOC_RASPBERRY_META.minServings,
    Math.min(CHOC_RASPBERRY_META.maxServings, Math.round(servings)),
  );
  const base = CHOC_RASPBERRY_META.baseServings;
  const n = CHOC_RASPBERRY_BASE_NUTRITION_12_SLICES;

  const perServing: ChocRaspberryNutritionSummary = {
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
  const selectedTotal: ChocRaspberryNutritionSummary = {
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

export function formatScaledChocRaspberryQuantity(
  ingredient: ChocRaspberryIngredient,
  servings: number,
): string {
  const ratio = servings / CHOC_RASPBERRY_META.baseServings;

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
