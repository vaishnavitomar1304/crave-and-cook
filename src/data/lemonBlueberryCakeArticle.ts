export const LEMON_BLUEBERRY_SLUG = 'lemon-blueberry-cake-recipe';
export const LEMON_BLUEBERRY_PATH =
  '/recipes/category/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe';

export const LEMON_BLUEBERRY_IMAGES = {
  hero: '/src/assets/images/lemon-blueberry-cake-hero.webp',
  heroAlt:
    'Two-layer Lemon Blueberry Cake frosted with smooth cream cheese frosting, piped swirls, fresh blueberries, and thin lemon slices on a white cake stand with one cut slice plated beside it showing juicy blueberries inside a moist pale-yellow crumb.',
  ingredients: '/src/assets/images/lemon-blueberry-cake-ingredients.webp',
  ingredientsAlt:
    'Measured lemon blueberry cake and cream cheese frosting ingredients neatly arranged on a marble counter: all-purpose flour, granulated sugar, fresh blueberries, cubed unsalted butter, cream cheese blocks, powdered sugar, buttermilk, three eggs, baking powder, baking soda, salt, vanilla extract, lemon zest, and fresh lemon.',
  equipment: '/src/assets/images/lemon-blueberry-cake-equipment.webp',
  equipmentAlt:
    'Essential baking tools for lemon blueberry layer cake arranged neatly: two 8-inch round cake pans, glass mixing bowls, fine-mesh sieve, measuring cup and spoons, electric hand mixer, silicone spatula, microplane zester, wire cooling rack, and cake turntable.',
  step01: '/src/assets/images/lemon-blueberry-cake-step-01-preheat.webp',
  step02: '/src/assets/images/lemon-blueberry-cake-step-02-pans.webp',
  step03: '/src/assets/images/lemon-blueberry-cake-step-03-zest-juice.webp',
  step04: '/src/assets/images/lemon-blueberry-cake-step-04-sift-dry.webp',
  step05: '/src/assets/images/lemon-blueberry-cake-step-05-cream.webp',
  step06: '/src/assets/images/lemon-blueberry-cake-step-06-eggs.webp',
  step07: '/src/assets/images/lemon-blueberry-cake-step-07-lemon-wet.webp',
  step08: '/src/assets/images/lemon-blueberry-cake-step-08-add-dry.webp',
  step09: '/src/assets/images/lemon-blueberry-cake-step-09-add-milk.webp',
  step10: '/src/assets/images/lemon-blueberry-cake-step-10-blueberries.webp',
  step11: '/src/assets/images/lemon-blueberry-cake-step-11-fold-berries.webp',
  step12: '/src/assets/images/lemon-blueberry-cake-step-12-divide-batter.webp',
  step13: '/src/assets/images/lemon-blueberry-cake-step-13-bake-layers.webp',
  step14: '/src/assets/images/lemon-blueberry-cake-step-14-toothpick.webp',
  step15: '/src/assets/images/lemon-blueberry-cake-step-15-cool-pans.webp',
  step16: '/src/assets/images/lemon-blueberry-cake-step-16-cool-rack.webp',
  step17: '/src/assets/images/lemon-blueberry-cake-step-17-frosting.webp',
  step18: '/src/assets/images/lemon-blueberry-cake-step-18-level-cake.webp',
  step19: '/src/assets/images/lemon-blueberry-cake-step-19-fill-stack.webp',
  step20: '/src/assets/images/lemon-blueberry-cake-step-20-crumb-coat.webp',
  step21: '/src/assets/images/lemon-blueberry-cake-step-21-final-frost.webp',
  step22: '/src/assets/images/lemon-blueberry-cake-step-22-decorate.webp',
  step23: '/src/assets/images/lemon-blueberry-cake-step-23-slice-serve.webp',
} as const;

export const LEMON_BLUEBERRY_META = {
  title: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
  seoTitle: 'Lemon Blueberry Cake Recipe – Moist, Fluffy Cake with Cream Cheese Frosting',
  metaDescription:
    'Bake a soft, moist Lemon Blueberry Layer Cake bursting with fresh blueberries, bright lemon zest, and silky tangy cream cheese frosting. Includes 1–20 serving & calorie calculators, grams-to-cups converter, 23 illustrated steps, storage safety, and 7 FAQs.',
  shortSummary:
    'A soft, fluffy homemade two-layer lemon blueberry cake made with creamed butter, buttermilk, fresh lemon zest and juice, and flour-dusted blueberries—finished with smooth, tangy cream cheese frosting, fresh berries, and bright lemon slices.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Lemon and Citrus Cakes',
  subcategorySlug: 'lemon-and-citrus-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 30,
  cookMinutes: 32,
  coolAndDecorateMinutes: 90,
  totalActiveMinutes: 50,
  totalMinutes: 152,
  ovenTempCelsius: 180,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans',
  baseServings: 12,
  yieldRangeLabel: '12 slices (two 8-inch layers)',
  minServings: 1,
  maxServings: 20,
  difficulty: 'Medium (Beginner-Friendly)',
  dietaryLabel: 'Vegetarian',
  cuisine: 'American & International Bakery Classic',
  tags: [
    'Lemon Blueberry Cake',
    'Cream Cheese Frosting',
    'Two-Layer Cake',
    'Fresh Blueberries',
    'Bright Citrus',
  ],
  keywords: [
    'Lemon Blueberry Cake Recipe',
    'Lemon Blueberry Cake',
    'Moist Lemon Blueberry Cake',
    'Fluffy Lemon Blueberry Cake',
    'Lemon Blueberry Cake with Cream Cheese Frosting',
    'Homemade Lemon Blueberry Cake',
    'Fresh Blueberry Lemon Cake',
    'Lemon Blueberry Layer Cake',
    'Blueberry Cake with Lemon Cream Cheese Frosting',
    'Easy Lemon Blueberry Cake Recipe',
  ].join(', '),
} as const;

export interface LemonBlueberryQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const LEMON_BLUEBERRY_QUICK_JUMP: LemonBlueberryQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: 'Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export type LemonBlueberryIngredientGroup =
  | 'Lemon Blueberry Cake'
  | 'Cream Cheese Frosting'
  | 'Decoration and Garnishing';

export interface LemonBlueberryIngredientItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  group: LemonBlueberryIngredientGroup;
  notes?: string;
}

export const LEMON_BLUEBERRY_INGREDIENTS: LemonBlueberryIngredientItem[] = [
  {
    id: 'lbc-flour',
    name: 'All-purpose flour (plain flour)',
    amount: 280,
    unit: 'g',
    altMeasure: '2¼ cups',
    group: 'Lemon Blueberry Cake',
    notes: 'Weigh on a digital scale or spoon-and-level cups for a soft, airy crumb',
  },
  {
    id: 'lbc-baking-powder',
    name: 'Baking powder (aluminum-free)',
    amount: 2,
    unit: 'tsp',
    altMeasure: 'approx. 8 g',
    group: 'Lemon Blueberry Cake',
    notes: 'Gives steady, even oven rise for fluffy cake layers',
  },
  {
    id: 'lbc-baking-soda',
    name: 'Baking soda (bicarbonate of soda)',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: 'approx. 1.5 g',
    group: 'Lemon Blueberry Cake',
    notes: 'Reacts with fresh lemon juice and buttermilk for extra lift and tenderness',
  },
  {
    id: 'lbc-salt',
    name: 'Fine sea salt',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: 'approx. 3 g',
    group: 'Lemon Blueberry Cake',
    notes: 'Sharpens bright citrus notes and balances sweetness',
  },
  {
    id: 'lbc-butter',
    name: 'Unsalted butter, softened to cool room temperature',
    amount: 170,
    unit: 'g',
    altMeasure: '¾ cup / 1½ US sticks',
    group: 'Lemon Blueberry Cake',
    notes: '18–20°C (65–68°F): yields lightly to a finger without looking greasy',
  },
  {
    id: 'lbc-sugar',
    name: 'Granulated white sugar',
    amount: 250,
    unit: 'g',
    altMeasure: '1¼ cups',
    group: 'Lemon Blueberry Cake',
    notes: 'Creams with butter to aerate the batter and lock in moisture',
  },
  {
    id: 'lbc-eggs',
    name: 'Large eggs, at room temperature',
    amount: 3,
    unit: 'large',
    altMeasure: 'approx. 150 g out of shell',
    group: 'Lemon Blueberry Cake',
    notes: 'Room-temperature eggs emulsify evenly into creamed butter',
  },
  {
    id: 'lbc-zest',
    name: 'Freshly grated lemon zest (from 2–3 large unwaxed lemons)',
    amount: 2,
    unit: 'tbsp',
    altMeasure: 'approx. 12 g',
    group: 'Lemon Blueberry Cake',
    notes: 'Grate only the bright yellow peel; avoid the bitter white pith underneath',
  },
  {
    id: 'lbc-juice',
    name: 'Freshly squeezed lemon juice, strained',
    amount: 45,
    unit: 'ml',
    altMeasure: '3 tbsp',
    group: 'Lemon Blueberry Cake',
    notes: 'Adds crisp citrus tang without making the batter watery',
  },
  {
    id: 'lbc-vanilla',
    name: 'Pure vanilla extract',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '7.5 ml',
    group: 'Lemon Blueberry Cake',
    notes: 'Softens sharp lemon acidity with warm bakery aroma',
  },
  {
    id: 'lbc-buttermilk',
    name: 'Buttermilk (or whole milk), at room temperature',
    amount: 200,
    unit: 'ml',
    altMeasure: '¾ cup + 1½ tbsp',
    group: 'Lemon Blueberry Cake',
    notes: 'No buttermilk? Stir 1 tsp lemon juice into 200 ml whole milk and rest 5–10 minutes',
  },
  {
    id: 'lbc-blueberries',
    name: 'Fresh blueberries, rinsed and thoroughly dried (or frozen, unthawed)',
    amount: 225,
    unit: 'g',
    altMeasure: '1½ cups',
    group: 'Lemon Blueberry Cake',
    notes: 'Pat fresh berries dry on paper towels; if using frozen, fold in straight from the freezer',
  },
  {
    id: 'lbc-berry-flour',
    name: 'All-purpose flour, for tossing the blueberries',
    amount: 1,
    unit: 'tbsp',
    altMeasure: 'approx. 8 g',
    group: 'Lemon Blueberry Cake',
    notes: 'A light dusting helps suspend juicy berries evenly throughout the baked layers',
  },
  {
    id: 'lbc-frost-cream-cheese',
    name: 'Full-fat brick cream cheese, cool-soft',
    amount: 225,
    unit: 'g',
    altMeasure: '8 oz / 1 standard block',
    group: 'Cream Cheese Frosting',
    notes: 'Use firm block cream cheese (not spreadable tub) at ~15°C (59°F) to prevent runny frosting',
  },
  {
    id: 'lbc-frost-butter',
    name: 'Unsalted butter, softened to cool room temperature',
    amount: 115,
    unit: 'g',
    altMeasure: '½ cup / 1 US stick',
    group: 'Cream Cheese Frosting',
    notes: 'Provides structure for smooth spreading and clean piped swirls',
  },
  {
    id: 'lbc-frost-powdered-sugar',
    name: 'Powdered sugar (icing / confectioners’ sugar), sifted',
    amount: 420,
    unit: 'g',
    altMeasure: '3½ cups',
    group: 'Cream Cheese Frosting',
    notes: 'Sifting ensures silky, lump-free frosting; adjust by 1–2 tbsp if needed for thickness',
  },
  {
    id: 'lbc-frost-vanilla',
    name: 'Pure vanilla extract (for frosting)',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '7.5 ml',
    group: 'Cream Cheese Frosting',
  },
  {
    id: 'lbc-frost-lemon',
    name: 'Freshly squeezed lemon juice, strained (optional, for frosting)',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 ml',
    group: 'Cream Cheese Frosting',
    notes: 'Adds gentle lemon brightness—keep to 1–2 tsp max so frosting stays firm and pipeable',
  },
  {
    id: 'lbc-frost-salt',
    name: 'Fine salt (for frosting)',
    amount: 0.125,
    unit: 'tsp',
    altMeasure: '1 small pinch',
    group: 'Cream Cheese Frosting',
  },
  {
    id: 'lbc-decor-blueberries',
    name: 'Fresh blueberries, rinsed and dried (for decorating)',
    amount: 120,
    unit: 'g',
    altMeasure: '¾ cup',
    group: 'Decoration and Garnishing',
    notes: 'For the neat base ring and top berry cluster',
  },
  {
    id: 'lbc-decor-lemon-slices',
    name: 'Thin fresh lemon slices, patted dry',
    amount: 4,
    unit: 'slices',
    altMeasure: 'from ½ fresh lemon',
    group: 'Decoration and Garnishing',
    notes: 'Blot lightly with kitchen towel before setting on top of the frosting',
  },
  {
    id: 'lbc-decor-zest',
    name: 'Fresh lemon zest curls (for garnish)',
    amount: 1,
    unit: 'tsp',
    altMeasure: 'from ½ fresh lemon',
    group: 'Decoration and Garnishing',
    notes: 'Bright yellow sprinkle over the piped cream cheese swirls',
  },
];

export interface LemonBlueberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const LEMON_BLUEBERRY_CONVERTER_INGREDIENTS: LemonBlueberryConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-Purpose Flour (Plain Flour)',
    gramsPerCup: 125,
    defaultGrams: 280,
    note: 'Weighing flour in grams avoids accidentally packing 20–30% extra weight into a cup.',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 250,
    note: '250 g equals 1¼ US cups of standard granulated white sugar.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (Icing / Confectioners’ Sugar)',
    gramsPerCup: 120,
    defaultGrams: 420,
    note: '420 g equals 3½ US cups of sifted powdered sugar for the cream cheese frosting.',
  },
  {
    id: 'unsalted-butter',
    label: 'Unsalted Butter (Softened)',
    gramsPerCup: 227,
    defaultGrams: 170,
    note: '170 g equals ¾ US cup (1½ sticks) for the cake; 115 g equals ½ cup (1 stick) for frosting.',
  },
  {
    id: 'cream-cheese',
    label: 'Full-Fat Brick Cream Cheese',
    gramsPerCup: 232,
    defaultGrams: 225,
    note: '225 g equals one standard 8 oz block (just under 1 US cup).',
  },
  {
    id: 'buttermilk',
    label: 'Buttermilk',
    gramsPerCup: 245,
    defaultGrams: 200,
    note: '200 ml equals roughly ¾ cup + 1½ tablespoons (approx. 204 g).',
  },
  {
    id: 'whole-milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 200,
    note: '200 ml whole milk can be soured with 1 tsp lemon juice for 5–10 minutes as a buttermilk substitute.',
  },
  {
    id: 'fresh-lemon-juice',
    label: 'Fresh Lemon Juice (Strained)',
    gramsPerCup: 244,
    defaultGrams: 45,
    note: '45 ml equals 3 US tablespoons.',
  },
  {
    id: 'fresh-blueberries',
    label: 'Fresh Blueberries',
    gramsPerCup: 148,
    defaultGrams: 225,
    note: '225 g equals approximately 1½ US cups of fresh blueberries.',
  },
  {
    id: 'neutral-oil',
    label: 'Neutral Vegetable Oil (Reference)',
    gramsPerCup: 218,
    defaultGrams: 120,
    note: 'Included for reference conversions; this layer cake formula uses real butter for structure and flavour.',
  },
];

export interface LemonBlueberryEquipmentItem {
  name: string;
  detail: string;
  iconKey: 'tin' | 'flame' | 'bowl' | 'scale' | 'utensils' | 'sparkles';
}

export const LEMON_BLUEBERRY_EQUIPMENT: LemonBlueberryEquipmentItem[] = [
  {
    name: 'Two 8-Inch (20 cm) Round Cake Pans',
    detail:
      'Light-coloured aluminum pans bake evenly with tender golden sides. Alternative: two 9-inch pans (reduce bake time by 4–5 minutes).',
    iconKey: 'tin',
  },
  {
    name: 'Parchment Paper Circles & Pastry Brush',
    detail:
      'Guarantees clean release of delicate blueberry cake layers without sticking to the bottom.',
    iconKey: 'sparkles',
  },
  {
    name: 'Digital Kitchen Scale, Measuring Cups & Spoons',
    detail:
      'Weighing flour, butter, cream cheese, and sugar in grams delivers consistent cake crumb and stable frosting.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Hand Mixer (or Stand Mixer) & Mixing Bowls',
    detail:
      'Creams butter and sugar evenly and whips brick cream cheese frosting smoothly without lumps.',
    iconKey: 'bowl',
  },
  {
    name: 'Fine-Mesh Sieve, Silicone Spatula, Zester & Citrus Juicer',
    detail:
      'Sifts dry ingredients cleanly, folds blueberries gently without bruising, and extracts pit-free zest and juice.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack, Serrated Knife & Offset Spatula',
    detail:
      'Cools layers evenly, trims domes cleanly if needed, and glides cream cheese frosting smoothly over the sides (a turntable helps too).',
    iconKey: 'sparkles',
  },
];

export interface LemonBlueberryStepItem {
  stepNumber: number;
  stageLabel: string;
  title: string;
  durationHint?: string;
  isOptional?: boolean;
  instruction: string;
  tip?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const LEMON_BLUEBERRY_STEPS: LemonBlueberryStepItem[] = [
  {
    stepNumber: 1,
    stageLabel: 'Oven Prep',
    title: 'Preheat the Oven to 180°C (350°F)',
    durationHint: '10 min',
    instruction:
      'Arrange an oven rack in the center position and preheat your oven to 180°C (160°C fan / 350°F). Allow the oven at least 10–15 minutes to come fully up to temperature so the baking powder and baking soda activate immediately for tall, fluffy cake layers.',
    image: LEMON_BLUEBERRY_IMAGES.step01,
    imageAlt:
      'Countertop oven preheating cleanly to 180 degrees Celsius with center rack positioned for baking lemon blueberry cake layers.',
    imageCaption:
      'Preheat the oven fully to 180°C (160°C fan / 350°F) before mixing the batter.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Preparation',
    title: 'Grease & Line Two 8-Inch Round Cake Pans',
    durationHint: '4 min',
    instruction:
      'Brush the bottoms and sides of two 8-inch (20 cm) round cake pans lightly with softened butter, then press a fitted parchment paper circle flat onto the base of each pan. Lightly brush the top of the parchment as well so juicy baked blueberries near the bottom release effortlessly.',
    image: LEMON_BLUEBERRY_IMAGES.step02,
    imageAlt:
      'Two 8-inch round metal cake pans lined with parchment paper circles beside a small bowl of softened butter, pastry brush, and spare parchment rounds.',
    imageCaption:
      'Butter both 8-inch cake pans and line the bottoms with parchment rounds for clean unmolding.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Citrus Prep',
    title: 'Zest and Juice the Fresh Lemons',
    durationHint: '4 min',
    instruction:
      'Scrub and dry 2–3 fresh unwaxed lemons. Using a fine microplane zester, grate only the bright yellow outer peel—rotating the lemon after each stroke so you never dig into the bitter white pith—until you have 2 full tablespoons of aromatic lemon zest. Halve the lemons, squeeze them on a citrus reamer, and strain out seeds to measure 3 tablespoons (45 ml) fresh juice for the cake batter (plus 1 optional teaspoon for the frosting).',
    tip: 'Zest the lemons before cutting them in half—grating whole firm lemons is much safer and quicker.',
    image: LEMON_BLUEBERRY_IMAGES.step03,
    imageAlt:
      'Microplane zester beside a mound of freshly grated yellow lemon zest on a wooden board, a glass citrus reamer filled with fresh lemon juice, and fresh yellow lemons.',
    imageCaption:
      'Grate only the bright yellow zest for fragrant citrus oils, then juice and strain the fresh lemons.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Dry Mixture',
    title: 'Sift the Dry Ingredients Together',
    durationHint: '2 min',
    instruction:
      'Set a fine-mesh sieve over a medium mixing bowl and sift together the 280 g (2¼ cups) all-purpose flour, 2 teaspoons baking powder, ¼ teaspoon baking soda, and ½ teaspoon fine sea salt. Whisk briefly to distribute the raising agents evenly through the flour.',
    image: LEMON_BLUEBERRY_IMAGES.step04,
    imageAlt:
      'Fine-mesh sieve sifting all-purpose flour into a clear glass bowl beside small bowls of baking powder and salt.',
    imageCaption:
      'Sift flour, baking powder, baking soda, and salt together for an even, tender cake crumb.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Creaming',
    title: 'Cream the Softened Butter and Granulated Sugar',
    durationHint: '4 min',
    instruction:
      'Place the 170 g (¾ cup) softened unsalted butter and 250 g (1¼ cups) granulated sugar in a large mixing bowl. Beat with an electric hand mixer (or stand mixer with paddle attachment) on medium-high speed for 3 to 4 minutes, scraping down the bowl once, until the mixture is pale ivory, light, and visibly fluffy.',
    tip: 'Proper creaming traps tiny air bubbles in the butter that expand in the oven, keeping this blueberry layer cake light rather than dense.',
    image: LEMON_BLUEBERRY_IMAGES.step05,
    imageAlt:
      'Electric hand mixer beating softened butter and granulated sugar in a large glass bowl until pale, creamy, and fluffy, beside bowls of butter cubes and sugar.',
    imageCaption:
      'Beat butter and granulated sugar for 3–4 minutes until noticeably pale and fluffy.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Emulsifying',
    title: 'Add the Room-Temperature Eggs One at a Time',
    durationHint: '3 min',
    instruction:
      'Add the 3 room-temperature large eggs one at a time, beating on medium speed for about 25–30 seconds after each egg until fully blended before adding the next. Scrape down the sides and bottom of the bowl so the mixture stays smooth and glossy.',
    image: LEMON_BLUEBERRY_IMAGES.step06,
    imageAlt:
      'Room-temperature egg added into pale creamed butter and sugar inside a glass mixing bowl with electric hand mixer beaters and a bowl of eggs beside it.',
    imageCaption:
      'Beat in each room-temperature egg fully before adding the next for a smooth emulsion.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Flavouring',
    title: 'Mix in Fresh Lemon Zest, Lemon Juice & Vanilla',
    durationHint: '2 min',
    instruction:
      'Add the 2 tablespoons of freshly grated lemon zest, 3 tablespoons (45 ml) of strained fresh lemon juice, and 1½ teaspoons of pure vanilla extract into the wet mixture. Mix on low-medium speed just until combined—the batter may look slightly curdled from the fresh citrus juice, which is completely normal and will smooth out as soon as the flour is added.',
    image: LEMON_BLUEBERRY_IMAGES.step07,
    imageAlt:
      'Freshly grated lemon zest and vanilla extract added to the creamed batter in a glass bowl with hand mixer beaters and a small bowl of fresh lemon juice beside it.',
    imageCaption:
      'Blend in the fragrant fresh lemon zest, measured fresh lemon juice, and pure vanilla extract.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Combining Dry & Wet',
    title: 'Add the Sifted Dry Ingredients in Alternating Additions',
    durationHint: '2 min',
    instruction:
      'Add roughly one-third of the sifted dry flour mixture to the wet batter and fold gently with a silicone spatula (or mix on the lowest speed) until just partly combined. Beginning and ending with dry ingredients keeps the batter smooth and prevents gluten overdevelopment.',
    image: LEMON_BLUEBERRY_IMAGES.step08,
    imageAlt:
      'Portion of sifted flour mixture added into the pale yellow lemon cake batter inside a glass bowl with a pink silicone spatula.',
    imageCaption:
      'Add the sifted dry ingredients in thirds, folding gently to keep the crumb fluffy and tender.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Liquid Balance',
    title: 'Pour in the Room-Temperature Buttermilk (or Milk)',
    durationHint: '2 min',
    instruction:
      'Pour in half of the 200 ml room-temperature buttermilk (or soured whole milk) and fold gently until blended. Repeat with the second third of dry ingredients, the remaining buttermilk, and the final third of flour, stopping the moment no dry streaks remain—do not overmix.',
    tip: 'The finished base batter should be thick enough to hold blueberries in suspension without dripping like pancake batter.',
    image: LEMON_BLUEBERRY_IMAGES.step09,
    imageAlt:
      'Room-temperature buttermilk being poured from a glass measuring cup into the smooth pale yellow lemon cake batter.',
    imageCaption:
      'Alternate the room-temperature buttermilk with the dry ingredients and stop mixing as soon as smooth.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Blueberry Prep',
    title: 'Dry & Lightly Toss Blueberries with Flour',
    durationHint: '2 min',
    instruction:
      'Ensure fresh blueberries (225 g / 1½ cups) are rinsed and patted completely dry on paper towels so excess water cannot thin the batter. Place the berries in a bowl, sprinkle with 1 tablespoon (8 g) of all-purpose flour, and toss gently until each berry wears a light, powdery coat (if using frozen blueberries, shake off ice crystals and toss frozen without thawing).',
    tip: 'Pairing a thick, well-emulsified batter with dry, lightly flour-dusted berries helps minimize blueberry sinking during baking.',
    image: LEMON_BLUEBERRY_IMAGES.step10,
    imageAlt:
      'Fresh blueberries lightly dusted with all-purpose flour in a clear glass bowl beside a small dish of flour.',
    imageCaption:
      'Coat thoroughly dried blueberries lightly in 1 tablespoon flour to help keep them suspended while baking.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Folding Berries',
    title: 'Gently Fold the Blueberries into the Cake Batter',
    durationHint: '1 min',
    instruction:
      'Tip the flour-coated blueberries into the lemon cake batter (leaving behind any loose excess flour at the bottom of the bowl). Use a wide silicone spatula to sweep underneath and fold them in with just 6–8 gentle turns so the berries distribute evenly without bursting or streaking the pale-yellow batter purple.',
    image: LEMON_BLUEBERRY_IMAGES.step11,
    imageAlt:
      'Silicone spatula gently folding plump whole blueberries evenly into smooth pale-yellow lemon cake batter inside a glass bowl.',
    imageCaption:
      'Fold the berries with just a few gentle strokes so they stay whole and evenly distributed.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Panning',
    title: 'Divide the Batter Evenly Between Both Pans',
    durationHint: '2 min',
    instruction:
      'Divide the lemon blueberry batter evenly between the two buttered and parchment-lined 8-inch round cake pans—using a digital scale if you want identical layer heights. Smooth the tops gently with your spatula and give each pan one light tap on the counter to settle the batter.',
    image: LEMON_BLUEBERRY_IMAGES.step12,
    imageAlt:
      'Pale yellow blueberry-studded cake batter divided evenly and smoothed inside two parchment-lined 8-inch round metal cake pans.',
    imageCaption:
      'Split the batter evenly between both lined 8-inch pans so the layers bake at the same rate.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Baking',
    title: 'Bake the Cake Layers Until Golden & Springy',
    durationHint: '30–35 min',
    instruction:
      'Place both pans side by side on the center rack of the preheated 180°C (160°C fan / 350°F) oven, leaving space around each pan for even airflow. Bake for 30 to 35 minutes (frozen blueberries may add 2–4 minutes) until the tops are lightly golden, edges pull slightly from the pan walls, and centers spring back gently when tapped.',
    image: LEMON_BLUEBERRY_IMAGES.step13,
    imageAlt:
      'Two 8-inch round pans of lemon blueberry cake baking side by side on the center rack of a warm illuminated oven.',
    imageCaption:
      'Bake both layers on the center rack at 180°C (350°F) for 30–35 minutes until lightly golden.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Doneness Test',
    title: 'Check Doneness with a Wooden Toothpick',
    durationHint: '1 min',
    instruction:
      'Insert a wooden toothpick or thin skewer into the center of each cake layer (avoiding piercing directly through a juicy blueberry). It should emerge clean or with a few moist golden crumbs—never wet batter. If raw batter clings to the toothpick, bake 3–4 minutes more and test again.',
    image: LEMON_BLUEBERRY_IMAGES.step14,
    imageAlt:
      'Baker inserting a wooden toothpick into the center of a freshly baked golden lemon blueberry cake layer inside its round pan on a wire rack.',
    imageCaption:
      'Check the center of each cake layer with a toothpick; avoid mistaking juicy berry juice for raw batter.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Initial Cooling',
    title: 'Cool the Cake Layers in the Pans (10–15 Minutes)',
    durationHint: '10–15 min',
    instruction:
      'Transfer both hot pans to a wire cooling rack and let the layers rest undisturbed in their tins for 10 to 15 minutes. This short rest firms up the tender butter crumb so the layers do not crack when inverted.',
    image: LEMON_BLUEBERRY_IMAGES.step15,
    imageAlt:
      'Two freshly baked golden blueberry-studded cake layers resting inside their 8-inch round cake pans on a black wire cooling rack.',
    imageCaption:
      'Let the warm layers rest in their pans for 10–15 minutes before turning out.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Complete Cooling',
    title: 'Turn Out onto a Wire Rack & Cool Completely',
    durationHint: '60 min',
    instruction:
      'Run a thin butter knife gently around the outer edge if needed, invert each cake onto a wire cooling rack, peel off the parchment circle, and flip right-side up. Allow both layers to cool completely to room temperature (about 60 minutes)—even slight residual warmth will melt cream cheese frosting.',
    image: LEMON_BLUEBERRY_IMAGES.step16,
    imageAlt:
      'Two unmolded golden brown lemon blueberry cake layers studded with visible dark blueberries cooling side by side on a wire cooling rack.',
    imageCaption:
      'Unmold both layers and cool completely to room temperature before leveling or frosting.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Cream Cheese Frosting',
    title: 'Beat the Smooth, Tangy Cream Cheese Frosting',
    durationHint: '5 min',
    instruction:
      'In a large bowl, beat the 225 g cool-soft brick cream cheese and 115 g softened unsalted butter together on medium speed for 1–2 minutes until completely creamy and lump-free. Reduce speed to low and gradually mix in 420 g (3½ cups) sifted powdered sugar, 1½ teaspoons pure vanilla extract, 1 pinch of salt, and 1 optional teaspoon of strained fresh lemon juice. Once combined, beat on medium for 30–60 seconds just until silky and spreadable—do not overwhip, or cream cheese frosting can loosen. If your kitchen is warm, chill the bowl for 15–20 minutes before frosting.',
    tip: 'Always use full-fat brick cream cheese straight from a brief 15-minute counter rest—never warm or tub-style cream cheese.',
    image: LEMON_BLUEBERRY_IMAGES.step17,
    imageAlt:
      'Electric hand mixer whipping smooth, creamy white cream cheese frosting in a glass bowl beside bowls of brick cream cheese, cubed butter, powdered sugar, and vanilla extract.',
    imageCaption:
      'Beat brick cream cheese, butter, sifted powdered sugar, and vanilla just until thick, silky, and smooth.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Leveling',
    title: 'Level the Cooled Cake Layers (If Needed)',
    durationHint: '3 min',
    isOptional: true,
    instruction:
      'If either cooled cake layer baked with a slight dome, place it on a cutting board or turntable and use a long serrated bread knife held parallel to the board to saw off just the thin rounded peak so your stacked cake sits perfectly flat and even.',
    image: LEMON_BLUEBERRY_IMAGES.step18,
    imageAlt:
      'Long serrated cake knife gently leveling the top of a cooled golden blueberry cake layer on a round wooden board.',
    imageCaption:
      'Trim away any slight dome with a serrated bread knife so the two layers stack level.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Assembly & Filling',
    title: 'Assemble and Fill the Cake Layers',
    durationHint: '5 min',
    instruction:
      'Dab a teaspoon of cream cheese frosting onto the center of your cake stand or serving plate to anchor the bottom cake layer. Set the first cooled layer flat-side down, spread an even layer (about ¾ to 1 cup) of cream cheese frosting to the edges with an offset spatula, and gently set the second cake layer on top (inverted flat-side up for a crisp top edge).',
    image: LEMON_BLUEBERRY_IMAGES.step19,
    imageAlt:
      'Two golden blueberry cake layers stacked on a white pedestal cake stand with an even thick filling of white cream cheese frosting between them.',
    imageCaption:
      'Spread an even layer of cream cheese frosting between the two completely cooled cake layers.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Crumb Coat & Chill',
    title: 'Apply a Thin Crumb Coat & Chill 20–30 Minutes',
    durationHint: '25 min',
    instruction:
      'Spread a thin, translucent layer of cream cheese frosting over the top and sides of the stacked cake using an offset spatula to trap loose golden crumbs and blueberry flecks. Place the crumb-coated cake in the refrigerator for 20 to 30 minutes until the frosting feels firm to the touch—this locks crumbs in place and stabilizes the layers.',
    image: LEMON_BLUEBERRY_IMAGES.step20,
    imageAlt:
      'Stacked lemon blueberry layer cake coated in a thin semi-naked crumb coat of cream cheese frosting on a white cake turntable beside a metal offset spatula.',
    imageCaption:
      'Lock loose crumbs in place with a thin crumb coat, then chill 20–30 minutes until firm.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Final Frosting',
    title: 'Apply the Smooth Final Coat of Cream Cheese Frosting',
    durationHint: '8 min',
    instruction:
      'Remove the chilled cake from the refrigerator and spread a generous, smooth final coat of cream cheese frosting over the top and sides (reserving about ¾ cup in a piping bag fitted with a star tip if you plan to pipe decorative swirls). Use a clean offset spatula or bench scraper to create neat, creamy bakery sides.',
    image: LEMON_BLUEBERRY_IMAGES.step21,
    imageAlt:
      'Two-layer lemon blueberry cake smoothly covered in a clean final coat of ivory cream cheese frosting on a white pedestal stand.',
    imageCaption:
      'Spread a clean, smooth final coat of cream cheese frosting over the chilled cake.',
  },
  {
    stepNumber: 22,
    stageLabel: 'Decoration',
    title: 'Decorate with Piped Swirls, Blueberries & Fresh Lemon',
    durationHint: '8 min',
    instruction:
      'Pipe neat cream cheese frosting rosettes around the top border, press an even ring of fresh dry blueberries around the bottom base of the cake, and mound fresh blueberries with 3–4 blotted thin fresh lemon slices in the center. Finish with a light scatter of bright fresh lemon zest curls over the swirls.',
    image: LEMON_BLUEBERRY_IMAGES.step22,
    imageAlt:
      'Fully decorated Lemon Blueberry Cake on a white platter with piped cream cheese swirls, fresh blueberries along the base and crown, fresh lemon slices on top, and fresh lemons beside it.',
    imageCaption:
      'Crown the frosted cake with piped swirls, fresh blueberries, thin lemon slices, and bright zest curls.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Slicing & Serving',
    title: 'Slice Cleanly and Serve',
    durationHint: '5 min',
    instruction:
      'Chill the decorated cake briefly for 15–20 minutes if the kitchen is warm so slices cut razor-clean. Use a long sharp knife dipped in warm water and wiped dry between each cut to slice into 12 generous pieces, revealing soft pale-yellow lemon layers, juicy blueberry pockets, and cool, tangy cream cheese frosting.',
    image: LEMON_BLUEBERRY_IMAGES.step23,
    imageAlt:
      'Decorated Lemon Blueberry Cake sliced on a white pedestal stand with a neat slice plated beside it displaying moist layers, whole blueberries, and smooth cream cheese frosting.',
    imageCaption:
      'Wipe the knife clean between cuts for crisp bakery slices showcasing bright lemon crumb and juicy blueberries.',
  },
];

export interface FrostingGuidePoint {
  title: string;
  detail: string;
}

export const LEMON_BLUEBERRY_FROSTING_SECTION = {
  heading: 'Cream Cheese Frosting & Decoration Guide',
  intro:
    'Smooth, tangy cream cheese frosting is the signature counterpart to sweet blueberries and bright lemon zest. Because cream cheese softens quickly at warm temperatures, temperature control and gentle mixing make all the difference between silky pipeable frosting and a runny bowl.',
  quantities: [
    {label: 'Full-Fat Brick Cream Cheese', value: '225 g (8 oz / 1 block, cool-soft)'},
    {label: 'Unsalted Butter', value: '115 g (½ cup / 1 stick, cool room temp)'},
    {label: 'Sifted Powdered Sugar', value: '420 g (3½ US cups)'},
    {label: 'Vanilla & Optional Lemon', value: '1½ tsp vanilla + optional 1 tsp fresh lemon juice'},
  ],
  points: [
    {
      title: 'Brick Cream Cheese Only',
      detail:
        'Always buy firm full-fat block cream cheese wrapped in foil—never whipped or spreadable tub cream cheese, which contains extra moisture and turns frosting soupy.',
    },
    {
      title: 'Keep Mixing Speed Controlled',
      detail:
        'Beat cream cheese and butter on medium just until lump-free (1–2 min), blend in sifted powdered sugar on low, then whip on medium for 30–60 seconds max. Overbeating breaks down cream cheese structure and thins the frosting.',
    },
    {
      title: 'How to Fix Runny Frosting',
      detail:
        'Keep optional fresh lemon juice to 1 teaspoon (never add extra liquid). If frosting feels too soft to hold peaks, refrigerate the bowl for 20–30 minutes or whisk in 2–4 extra tablespoons of sifted powdered sugar.',
    },
    {
      title: 'Cool Layers Completely First',
      detail:
        'Both 8-inch cake layers must cool fully to room temperature (about 60 minutes on a wire rack) before assembly—any trapped heat softens butter and melts cream cheese frosting off the sides.',
    },
    {
      title: 'Crumb Coat, Chill & Final Finish',
      detail:
        'Apply a thin crumb coat first (Step 20) and chill 20–30 minutes until firm so golden crumbs and berry streaks stay sealed underneath the clean final coat (Step 21).',
    },
    {
      title: 'Fresh Blueberry & Lemon Garnishing',
      detail:
        'Always pat fresh blueberries and thin lemon slices completely dry on kitchen towel before placing them onto cream cheese frosting so moisture does not cause colors or icing to bleed (Step 22).',
    },
  ] as FrostingGuidePoint[],
};

export interface LemonBlueberryTipItem {
  title: string;
  detail: string;
}

export const LEMON_BLUEBERRY_TIPS: LemonBlueberryTipItem[] = [
  {
    title: 'Weigh Flour & Sugar Accurately',
    detail:
      'Too much packed flour makes layer cakes dry and heavy. Weigh 280 g all-purpose flour on a digital scale—or fluff, spoon into your measuring cup, and level flat with a knife.',
  },
  {
    title: 'Use Proper Ingredient Temperatures',
    detail:
      'Cake butter, eggs, and buttermilk should sit at cool room temperature (18–20°C / 65–68°F) for a smooth emulsion, while frosting cream cheese should stay slightly cooler (~15°C / 59°F) for firm peaks.',
  },
  {
    title: 'Avoid Overmixing After Adding Flour',
    detail:
      'Once sifted dry ingredients touch the wet batter, fold gently or mix on the lowest speed and stop the moment no dry streaks remain. Overworking gluten creates a tough, chewy crumb.',
  },
  {
    title: 'Handle Blueberries Gently & Keep Dry',
    detail:
      'Pat washed fresh blueberries completely dry, toss lightly with 1 tablespoon flour, and fold in with just 6–8 gentle spatula turns so berries stay whole and avoid bleeding purple streaks.',
  },
  {
    title: 'Do Not Add Excess Lemon Juice',
    detail:
      'Rely on 2 tablespoons of freshly grated yellow lemon zest for bold aroma and stick to the measured 3 tablespoons (45 ml) lemon juice—extra acid and liquid can weaken the cake rise.',
  },
  {
    title: 'Check Doneness Carefully',
    detail:
      'Insert a toothpick into the center crumb—not through a blueberry—and check around minute 30. Overbaking dries out the tender lemon crumb quickly.',
  },
  {
    title: 'Cool Completely Before Frosting',
    detail:
      'Let cake layers cool 10–15 minutes in the pans, then a full 60 minutes on a wire rack. Frosting even slightly warm cake causes cream cheese frosting to slide.',
  },
  {
    title: 'Chill Between Frosting Stages',
    detail:
      'If your kitchen is warm, chilling the crumb-coated cake for 20–30 minutes makes spreading the final smooth coat and piping sharp swirls effortless.',
  },
];

export interface LemonBlueberryStorageItem {
  method: string;
  duration: string;
  guidance: string;
}

export const LEMON_BLUEBERRY_STORAGE: LemonBlueberryStorageItem[] = [
  {
    method: 'Frosted Cake — Refrigeration (Required)',
    duration: 'Best quality: 3–4 days (food-safety limit: up to 4–5 days)',
    guidance:
      'Because cream cheese frosting is a perishable dairy topping, store the frosted lemon blueberry cake covered in a tall airtight cake carrier in the refrigerator. Do not leave cream cheese-frosted cake sitting out at room temperature for more than 2 hours (or 1 hour in warm kitchens above 27°C / 80°F).',
  },
  {
    method: 'Serving Texture from the Fridge',
    duration: 'Rest 20–30 minutes before serving',
    guidance:
      'Real butter in the cake layers firms up when cold. Remove sliced pieces (or the whole cake) from the refrigerator 20 to 30 minutes before serving so the lemon crumb softens back to its fluffy, tender texture while the cream cheese frosting stays cool and creamy.',
  },
  {
    method: 'Freezing Unfrosted Cake Layers',
    duration: 'Best quality: up to 2–3 months',
    guidance:
      'Cool baked unfrosted layers completely, wrap each tightly in two layers of plastic wrap plus heavy-duty foil, and freeze flat. Thaw overnight in the refrigerator while still wrapped to prevent condensation on the cake, then frost and decorate fresh.',
  },
  {
    method: 'Freezing Frosted Slices & Spoilage Signs',
    duration: 'Best quality: up to 1 month (slices)',
    guidance:
      'Freeze individual frosted slices uncovered for 1 hour until firm, then wrap tightly and store in an airtight freezer container; thaw overnight in the refrigerator. Always discard any cake showing sour or off-odours, weeping/separated frosting, mould, or slimy berries.',
  },
];

export const LEMON_BLUEBERRY_STORAGE_NOTE =
  'Food-safety reminder: Cream cheese frosting requires refrigeration and should never be left at room temperature overnight or for extended periods. Keep frosted cake chilled in an airtight container, remove only shortly before serving, and separate peak-freshness quality timelines from food-safety limits.';

export interface LemonBlueberryFaqItem {
  question: string;
  answer: string;
}

export const LEMON_BLUEBERRY_FAQS: LemonBlueberryFaqItem[] = [
  {
    question: 'Can I use frozen blueberries instead of fresh ones?',
    answer:
      'Yes. Frozen blueberries can be used instead of fresh blueberries in lemon blueberry cake. They are a convenient option when fresh berries are unavailable. For the best results, use the blueberries straight from the freezer rather than thawing them first. Add them gently to the batter at the final mixing stage to reduce colour bleeding. If they have visible ice crystals, remove the excess before adding them. Frozen blueberries may slightly affect the batter temperature and baking time, so check the cake for doneness rather than relying only on the recipe timer.',
  },
  {
    question: 'Should I thaw frozen blueberries before adding them to the batter?',
    answer:
      'No. It is generally better to add frozen blueberries directly to the batter without thawing them. Thawed blueberries release extra juice and can turn the batter purple, add excess moisture and become more fragile when folded in. Measure the frozen berries, remove any excess ice crystals and gently fold them into the batter just before baking. Avoid overmixing so the berries remain as intact as possible.',
  },
  {
    question: 'Can I use bottled lemon juice instead of fresh lemon juice?',
    answer:
      'Fresh lemon juice is recommended for the best flavour in this cake. It gives a brighter, fresher citrus taste. Bottled lemon juice can be used in a pinch, but its flavour may be less fresh and can vary by brand. Use an unsweetened lemon juice product and avoid lemonade or sweetened lemon drinks. Fresh lemon zest is especially important because it provides aromatic lemon oils that bottled juice cannot replace. Do not substitute away all the fresh zest if you want a noticeable lemon flavour.',
  },
  {
    question: 'Can I substitute other berries, like raspberries or blackberries?',
    answer:
      "Yes. You can replace blueberries with raspberries or blackberries, but the cake's flavour and texture will change slightly. Raspberries are softer and more delicate, so fold them into the batter very gently. Blackberries are larger and may need to be cut into smaller pieces depending on their size. Use a similar overall quantity of berries and avoid adding excess juice. If using frozen alternatives, add them frozen and adjust the baking time based on doneness.",
  },
  {
    question: 'Can I use cake mix and just add blueberries and lemon zest?',
    answer:
      'Yes. A boxed vanilla or white cake mix can be used as a shortcut. Prepare the mix according to its package instructions, then add fresh lemon zest and gently fold in blueberries if the batter consistency allows. You can also use a small amount of fresh lemon juice, but avoid adding too much extra liquid because it can affect the cake structure. Bake according to the package guidance and check doneness with a toothpick. The result will be a shortcut version rather than the fully homemade recipe presented in this article.',
  },
  {
    question: 'What can I substitute for buttermilk or sour cream?',
    answer:
      "If the cake formula uses buttermilk, plain milk mixed with a small amount of lemon juice or white vinegar can be used as a substitute. Let the mixture stand for about 5–10 minutes before using it. If the formula uses sour cream, plain unsweetened Greek yogurt is generally a suitable substitute in a similar quantity. Regular plain yogurt may also work, although its thinner consistency can slightly affect the batter. Choose the substitution that matches the ingredient in the actual recipe. Do not replace buttermilk and sour cream interchangeably without checking the recipe's liquid balance.",
  },
  {
    question: 'Can I make this cake eggless, gluten-free, or dairy-free?',
    answer:
      "Yes, variations are possible, but each requires careful ingredient adjustments and recipe testing—the main recipe here is not eggless, gluten-free, or dairy-free. For an eggless adaptation, use a tested egg-replacement formula suitable for cakes (yogurt or a commercial egg replacer may work, though texture and rise can change; do not simply remove the eggs). For a gluten-free adaptation, use a suitable gluten-free baking flour blend designed for cakes with an appropriate binder, noting results can differ from wheat flour. For a dairy-free adaptation, use suitable plant-based butter, dairy-free milk, and a dairy-free cream cheese alternative for the frosting, keeping in mind that frosting texture and stability may vary.",
  },
];

export interface LemonBlueberryRelatedCard {
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  badge: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
}

export const LEMON_BLUEBERRY_RELATED_FEATURED: LemonBlueberryRelatedCard[] = [
  {
    title: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
    to: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe',
    image: '/src/assets/images/easy-lemon-pound-cake-hero.webp',
    imageAlt:
      'Easy Lemon Pound Cake loaf topped with glossy lemon glaze and bright lemon zest curls beside cut slices.',
    badge: 'Lemon & Citrus Cakes',
    summary:
      'Rich, buttery homemade lemon loaf cake with a fine tender crumb, fresh lemon zest, and optional sweet lemon glaze.',
    prepMinutes: 20,
    cookMinutes: 58,
  },
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    to: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    imageAlt:
      'Easy Lemon Drizzle Cake sliced on a white serving platter showing moist golden crumb and crisp sweet lemon glaze.',
    badge: 'Lemon & Citrus Cakes',
    summary:
      'Fluffy citrus loaf soaked while warm with a classic crunchy fresh lemon-sugar drizzle plus optional smooth lemon icing.',
    prepMinutes: 20,
    cookMinutes: 48,
  },
  {
    title: 'Moist Vanilla Cake Recipe – Soft, Fluffy Bakery-Style Layer Cake',
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    imageAlt:
      'Two-layer Moist Vanilla Cake frosted with smooth vanilla bean buttercream beside cut slices.',
    badge: 'Vanilla & Sponge Cakes',
    summary:
      'Soft, buttery two-layer vanilla celebration cake enriched with sour cream and whipped vanilla bean buttercream.',
    prepMinutes: 25,
    cookMinutes: 28,
  },
];

export const LEMON_BLUEBERRY_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface LemonBlueberryNutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export interface LemonBlueberryCalculatedNutrition {
  servings: number;
  perServing: LemonBlueberryNutritionMetrics;
  batchTotal: LemonBlueberryNutritionMetrics;
}

/**
 * Reference whole-cake totals (12 slices) for the two-layer 8-inch Lemon Blueberry Cake
 * with Cream Cheese Frosting and fresh blueberry garnish:
 * Cake layers (288 g flour, 170 g butter, 250 g sugar, 3 eggs, 200 ml buttermilk,
 * 225 g blueberries, lemon zest/juice, vanilla, leavening, salt) +
 * Frosting & garnish (225 g full-fat brick cream cheese, 115 g butter, 420 g powdered sugar,
 * vanilla, lemon juice, salt, 120 g fresh blueberries).
 */
const BASE_BATCH_TOTAL: LemonBlueberryNutritionMetrics = {
  calories: 7012,
  proteinG: 74.4,
  carbsG: 965.1,
  fatG: 328.2,
  saturatedFatG: 195.9,
  fibreG: 17.5,
  sugarG: 717.1,
  sodiumMg: 3808,
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function calculateLemonBlueberryNutrition(servings: number): LemonBlueberryCalculatedNutrition {
  const safeServings = Math.max(
    LEMON_BLUEBERRY_META.minServings,
    Math.min(
      LEMON_BLUEBERRY_META.maxServings,
      Math.round(servings) || LEMON_BLUEBERRY_META.baseServings,
    ),
  );
  const scale = safeServings / LEMON_BLUEBERRY_META.baseServings;

  const perServing: LemonBlueberryNutritionMetrics = {
    calories: Math.round(BASE_BATCH_TOTAL.calories / LEMON_BLUEBERRY_META.baseServings),
    proteinG: round1(BASE_BATCH_TOTAL.proteinG / LEMON_BLUEBERRY_META.baseServings),
    carbsG: round1(BASE_BATCH_TOTAL.carbsG / LEMON_BLUEBERRY_META.baseServings),
    fatG: round1(BASE_BATCH_TOTAL.fatG / LEMON_BLUEBERRY_META.baseServings),
    saturatedFatG: round1(BASE_BATCH_TOTAL.saturatedFatG / LEMON_BLUEBERRY_META.baseServings),
    fibreG: round1(BASE_BATCH_TOTAL.fibreG / LEMON_BLUEBERRY_META.baseServings),
    sugarG: round1(BASE_BATCH_TOTAL.sugarG / LEMON_BLUEBERRY_META.baseServings),
    sodiumMg: Math.round(BASE_BATCH_TOTAL.sodiumMg / LEMON_BLUEBERRY_META.baseServings),
  };

  const batchTotal: LemonBlueberryNutritionMetrics = {
    calories: Math.round(BASE_BATCH_TOTAL.calories * scale),
    proteinG: round1(BASE_BATCH_TOTAL.proteinG * scale),
    carbsG: round1(BASE_BATCH_TOTAL.carbsG * scale),
    fatG: round1(BASE_BATCH_TOTAL.fatG * scale),
    saturatedFatG: round1(BASE_BATCH_TOTAL.saturatedFatG * scale),
    fibreG: round1(BASE_BATCH_TOTAL.fibreG * scale),
    sugarG: round1(BASE_BATCH_TOTAL.sugarG * scale),
    sodiumMg: Math.round(BASE_BATCH_TOTAL.sodiumMg * scale),
  };

  return {
    servings: safeServings,
    perServing,
    batchTotal,
  };
}

export function formatLemonBlueberryScaledQuantity(amount: number): string {
  if (amount <= 0) return '0';
  if (amount < 1) {
    const fracs: Array<[number, string]> = [
      [0.125, '⅛'],
      [0.25, '¼'],
      [0.333, '⅓'],
      [0.5, '½'],
      [0.667, '⅔'],
      [0.75, '¾'],
    ];
    for (const [val, label] of fracs) {
      if (Math.abs(amount - val) < 0.04) return label;
    }
    return amount.toFixed(2).replace(/\.?0+$/, '');
  }
  if (amount < 10) {
    return Number(amount.toFixed(1))
      .toString()
      .replace(/\.0$/, '');
  }
  return Math.round(amount).toString();
}

export function formatLemonBlueberryCupFraction(cups: number): string {
  if (cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const rem = cups - whole;
  const fracs: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, '1'],
  ];
  let best = fracs[0];
  let minDiff = Infinity;
  for (const f of fracs) {
    const diff = Math.abs(rem - f[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = f;
    }
  }
  if (best[0] === 1) {
    const total = whole + 1;
    return `${total} ${total === 1 ? 'cup' : 'cups'}`;
  }
  if (whole === 0 && !best[1]) {
    return `${cups.toFixed(2)} cups`;
  }
  const combined = whole > 0 ? `${whole}${best[1] ? ` ${best[1]}` : ''}` : best[1];
  return `${combined} ${whole === 0 || (whole === 1 && !best[1]) ? 'cup' : 'cups'}`;
}
