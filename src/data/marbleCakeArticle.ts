export const MARBLE_CAKE_SLUG = 'marble-cake-recipe';
export const MARBLE_CAKE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/marble-cake-recipe';

export const MARBLE_CAKE_IMAGES = {
  hero: '/src/assets/images/marble-cake-hero.jpg',
  preparePan: '/src/assets/images/marble-cake-step-01-prepare-pan.jpg',
  ingredients: '/src/assets/images/marble-cake-step-02-ingredients.jpg',
  creamingButter: '/src/assets/images/marble-cake-step-03-creaming-butter.jpg',
  eggsVanilla: '/src/assets/images/marble-cake-step-04-eggs-vanilla.jpg',
  vanillaBatter: '/src/assets/images/marble-cake-step-05-vanilla-batter.jpg',
  chocolateBatter: '/src/assets/images/marble-cake-step-06-chocolate-batter.jpg',
  layerBatters: '/src/assets/images/marble-cake-step-07-layer-batters.jpg',
  marbleSwirl: '/src/assets/images/marble-cake-step-08-marble-swirl.jpg',
  bakingOven: '/src/assets/images/marble-cake-step-09-baking-oven.jpg',
  toothpickTest: '/src/assets/images/marble-cake-step-10-toothpick-test.jpg',
  coolingRack: '/src/assets/images/marble-cake-step-11-cooling-rack.jpg',
  slicingMarble: '/src/assets/images/marble-cake-step-12-slicing-marble.jpg',
} as const;

export const MARBLE_CAKE_META = {
  title: 'Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
  seoTitle: 'Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
  metaDescription:
    'Bake a soft, moist homemade Marble Cake with a tender golden vanilla crumb and rich cocoa chocolate swirls. Includes exact grams and cups, 1–20 serving and calorie calculators, optional ganache and buttercream finishes, storage guidance, and 5 FAQs.',
  shortSummary:
    'A classic homemade vanilla and chocolate swirl marble cake crafted with real creamed butter, whole milk, pure vanilla, and bloomed cocoa batter for a soft, moist crumb and dramatic natural marble ribbons in every slice.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Vanilla and Sponge Cakes',
  subcategorySlug: 'vanilla-and-sponge-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'craveandcook01@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 20,
  cookMinutes: 52,
  coolMinutes: 60,
  totalActiveMinutes: 20,
  totalMinutes: 132,
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'One 9×5-inch (23×13 cm) metal loaf pan',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'European & International Classic Baking',
  dietaryLabel: 'Vegetarian · Contains Dairy, Eggs & Wheat',
  tags: [
    'Marble Cake Recipe',
    'Vanilla & Chocolate Swirl',
    'Moist Loaf Cake',
    'Homemade Classic',
    'Unfrosted or Glazed',
  ],
  keywords: [
    'marble cake recipe',
    'moist marble cake recipe',
    'vanilla and chocolate marble cake',
    'homemade marble cake',
    'soft marble cake',
    'easy chocolate swirl cake',
    'vanilla chocolate swirl cake',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const MARBLE_CAKE_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface NutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export type MarbleCakeIngredientGroup = 'Vanilla Cake Batter' | 'Chocolate Swirl Batter';

export interface MarbleCakeIngredient {
  id: string;
  group: MarbleCakeIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const MARBLE_CAKE_INGREDIENTS: MarbleCakeIngredient[] = [
  {
    id: 'mc-flour',
    group: 'Vanilla Cake Batter',
    name: 'All-purpose flour / plain flour (spooned and levelled)',
    amount: 250,
    unit: 'g',
    altMeasure: '2 cups',
    metricGrams: 250,
    notes: 'Weigh or spoon lightly into the measuring cup so the marble crumb stays tender and never dense.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 364,
      proteinG: 10.3,
      carbsG: 76.3,
      fatG: 1.0,
      saturatedFatG: 0.2,
      sugarG: 0.3,
      fibreG: 2.7,
      sodiumMg: 2,
    },
  },
  {
    id: 'mc-butter',
    group: 'Vanilla Cake Batter',
    name: 'Unsalted butter (softened to cool room temp, ~19°C / 66°F)',
    amount: 170,
    unit: 'g',
    altMeasure: '¾ cup (1½ sticks)',
    metricGrams: 170,
    notes: 'Creams into fine air pockets for a soft, buttery, even rise.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 717,
      proteinG: 0.9,
      carbsG: 0.1,
      fatG: 81.1,
      saturatedFatG: 51.4,
      sugarG: 0.1,
      fibreG: 0,
      sodiumMg: 11,
    },
  },
  {
    id: 'mc-sugar',
    group: 'Vanilla Cake Batter',
    name: 'Granulated white sugar (or caster sugar)',
    amount: 200,
    unit: 'g',
    altMeasure: '1 cup',
    metricGrams: 200,
    notes: 'Aerates butter during creaming and locks in soft bakery moisture.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 100,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'mc-eggs',
    group: 'Vanilla Cake Batter',
    name: 'Large eggs (room temperature)',
    amount: 3,
    unit: 'eggs',
    altMeasure: '~150 g shelled',
    metricGrams: 150,
    notes: 'Room-temperature eggs emulsify cleanly into creamed butter without curdling.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 143,
      proteinG: 12.6,
      carbsG: 0.7,
      fatG: 9.5,
      saturatedFatG: 3.1,
      sugarG: 0.4,
      fibreG: 0,
      sodiumMg: 142,
    },
  },
  {
    id: 'mc-milk',
    group: 'Vanilla Cake Batter',
    name: 'Whole milk (room temperature)',
    amount: 120,
    unit: 'ml',
    altMeasure: '½ cup (124 g)',
    metricGrams: 124,
    notes: 'Hydrates flour smoothly so the batter bakes soft rather than dry.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.2,
      carbsG: 4.8,
      fatG: 3.3,
      saturatedFatG: 1.9,
      sugarG: 5.1,
      fibreG: 0,
      sodiumMg: 43,
    },
  },
  {
    id: 'mc-baking-powder',
    group: 'Vanilla Cake Batter',
    name: 'Baking powder (fresh, double-acting)',
    amount: 2,
    unit: 'tsp',
    altMeasure: '8 g',
    metricGrams: 8,
    notes: 'Gives steady, even lift throughout the deep loaf pan.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 53,
      proteinG: 0,
      carbsG: 27.7,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0.2,
      sodiumMg: 10600,
    },
  },
  {
    id: 'mc-vanilla',
    group: 'Vanilla Cake Batter',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Creates a fragrant golden vanilla base that contrasts cleanly with dark cocoa.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 288,
      proteinG: 0.1,
      carbsG: 12.7,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 12.7,
      fibreG: 0,
      sodiumMg: 9,
    },
  },
  {
    id: 'mc-salt',
    group: 'Vanilla Cake Batter',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.5 g',
    metricGrams: 1.5,
    notes: 'Sharpens both vanilla warmth and chocolate depth.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 38758,
    },
  },
  {
    id: 'mc-cocoa',
    group: 'Chocolate Swirl Batter',
    name: 'Unsweetened cocoa powder (sifted)',
    amount: 25,
    unit: 'g',
    altMeasure: '¼ cup (4 tbsp)',
    metricGrams: 25,
    notes: 'Sifted and whisked with warm milk, then folded into approx. ⅓ (~300 g) of the prepared vanilla batter.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 228,
      proteinG: 19.6,
      carbsG: 57.9,
      fatG: 13.7,
      saturatedFatG: 8.1,
      sugarG: 1.8,
      fibreG: 33.2,
      sodiumMg: 21,
    },
  },
  {
    id: 'mc-warm-milk',
    group: 'Chocolate Swirl Batter',
    name: 'Warm whole milk (approx. 2–3 tbsp, as needed)',
    amount: 3,
    unit: 'tbsp',
    altMeasure: '45 ml (46 g)',
    metricGrams: 46,
    notes: 'Blooms the cocoa smoothly and loosens the chocolate portion to match the vanilla batter consistency.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.2,
      carbsG: 4.8,
      fatG: 3.3,
      saturatedFatG: 1.9,
      sugarG: 5.1,
      fibreG: 0,
      sodiumMg: 43,
    },
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const MARBLE_CAKE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose / Plain Flour',
    gramsPerCup: 125,
    defaultGrams: 250,
    note: '250 g equals 2 standard 240 ml US cups when spooned lightly and levelled.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (softened)',
    gramsPerCup: 227,
    defaultGrams: 170,
    note: '170 g equals ¾ US cup (1½ standard sticks).',
  },
  {
    id: 'sugar',
    label: 'Granulated / Caster Sugar',
    gramsPerCup: 200,
    defaultGrams: 200,
    note: '200 g granulated sugar measures 1 level US cup.',
  },
  {
    id: 'cocoa',
    label: 'Unsweetened Cocoa Powder (sifted)',
    gramsPerCup: 100,
    defaultGrams: 25,
    note: 'Cocoa is much lighter than flour—25 g equals ¼ cup (4 level tablespoons).',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 124,
    note: '120 ml whole milk equals ½ US cup (124 g); 3 tbsp warm milk equals 45 ml (~46 g).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (for optional glaze/buttercream)',
    gramsPerCup: 120,
    defaultGrams: 100,
    note: '100 g sifted powdered sugar equals roughly ¾ cup + 1 tbsp.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const MARBLE_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Preheated Oven',
    detail: '175°C conventional / 160°C fan / 350°F, centre rack.',
    iconKey: 'flame',
  },
  {
    name: '9×5-Inch (23×13 cm) Loaf Pan',
    detail: 'Light-coloured metal loaf pan greased and lined with overhanging baking parchment.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Accurate flour, butter, and cocoa weights prevent a dry or dense crumb.',
    iconKey: 'scale',
  },
  {
    name: 'Two Mixing Bowls & Fine Sieve',
    detail: 'One large bowl for vanilla batter, one medium bowl for smooth chocolate batter.',
    iconKey: 'bowl',
  },
  {
    name: 'Electric Hand Mixer or Sturdy Whisk',
    detail: 'Creams butter and sugar airy and pale; a sturdy whisk also works by hand.',
    iconKey: 'sparkles',
  },
  {
    name: 'Silicone Spatula & Spoon',
    detail: 'Folds dry ingredients gently and spoons alternating vanilla and cocoa mounds.',
    iconKey: 'utensils',
  },
  {
    name: 'Wooden Skewer or Butter Knife',
    detail: 'Draws clean figure-of-eight marble swirls without blurring the two batters.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack & Serrated Knife',
    detail: 'Cools the loaf evenly before slicing crisp marble wedges.',
    iconKey: 'circle',
  },
];

export interface RecipeStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  durationHint?: string;
  tip?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export const MARBLE_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep Oven & Loaf Pan',
    title: 'Preheat Oven and Grease & Parchment-Line a 9×5-Inch Loaf Pan',
    instruction:
      'Position an oven rack in the centre and preheat to 175°C conventional (160°C fan / 350°F). Lightly grease a 9×5-inch (23×13 cm) metal loaf pan with butter, then press a wide strip of baking parchment across the bottom and up the two long sides with a slight overhang so you can lift the baked marble loaf cleanly out after cooling.',
    durationHint: '3 min',
    tip: 'Use a light-coloured metal loaf pan if you have one—dark nonstick or glass pans brown outer edges faster and may require checking 4–5 minutes earlier.',
    image: MARBLE_CAKE_IMAGES.preparePan,
    imageAlt:
      'Home baker in a dark-taupe linen apron pressing a wide strip of baking parchment with overhanging sides into a lightly buttered 9x5-inch silver metal loaf pan on dark charcoal slate beside softened butter, a pastry brush, kitchen scissors, and a softly glowing preheated oven behind',
    imageCaption: 'Butter the 9×5-inch loaf pan lightly and press in overhanging parchment for easy lifting after baking.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Measure & Whisk Dry Mix',
    title: 'Measure Room-Temperature Ingredients and Whisk Flour, Baking Powder & Salt',
    instruction:
      'Bring unsalted butter (170 g), 3 large eggs (~150 g), and whole milk (120 ml) to cool room temperature (about 19–20°C / 66–68°F). Measure granulated sugar (200 g), pure vanilla extract (2 tsp), sifted unsweetened cocoa powder (25 g), and warm whole milk (2–3 tbsp / 30–45 ml) ready in separate bowls. In a medium bowl, whisk together spooned-and-levelled all-purpose flour (250 g), baking powder (2 tsp), and fine sea salt (¼ tsp) until aerated and evenly distributed.',
    durationHint: '5 min',
    tip: 'Whisking or sifting the flour with baking powder and salt distributes the leavening evenly so the cake rises uniformly with no dense pockets.',
    image: MARBLE_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Marble Cake ingredients arranged on dark charcoal slate around a parchment-lined 9x5-inch silver loaf pan including flour with whisk, butter cubes, granulated sugar, eggs, milk pitcher, baking powder, salt, vanilla extract, sifted unsweetened cocoa powder, and warm milk',
    imageCaption: 'Having room-temperature dairy, eggs, sifted cocoa, and whisked dry ingredients ready makes assembly effortless.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Cream Butter & Sugar',
    title: 'Cream Softened Butter and Granulated Sugar Until Pale and Fluffy',
    instruction:
      'Place softened unsalted butter (170 g) and granulated sugar (200 g) in a large mixing bowl. Beat on medium-high speed with an electric hand mixer (or cream vigorously by hand with a sturdy whisk or wooden spoon) for 3 full minutes, stopping once to scrape down the bowl walls, until the mixture turns noticeably paler, light, and fluffy.',
    durationHint: '3 min',
    tip: 'Well-creamed butter traps fine microscopic air bubbles that keep the loaf crumb tender and bouncy instead of compact.',
    image: MARBLE_CAKE_IMAGES.creamingButter,
    imageAlt:
      'Home baker in a warm dark-taupe linen apron holding an electric hand mixer beating softened unsalted butter and granulated sugar inside a speckled stoneware bowl until pale, airy, and fluffy on dark charcoal slate beside three eggs',
    imageCaption: 'Beat butter and sugar for a full 3 minutes until pale ivory and airy.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Eggs & Vanilla',
    title: 'Beat in the Eggs One at a Time and Blend in Pure Vanilla Extract',
    instruction:
      'Lower the mixer to medium speed and add the 3 room-temperature eggs one at a time, mixing about 25 seconds after each egg until completely incorporated before adding the next. Beat in 2 teaspoons (10 ml) of pure vanilla extract and scrape the bottom and sides of the bowl thoroughly so the butter-egg emulsion looks smooth and unified.',
    durationHint: '3 min',
    tip: 'If the mixture looks slightly grainy after the third egg, stir in 1 tablespoon of your measured flour mixture to smooth it right back together.',
    image: MARBLE_CAKE_IMAGES.eggsVanilla,
    imageAlt:
      'Home baker in a dark-taupe linen apron pouring a room-temperature egg from a small white ceramic ramekin into pale, fluffy creamed butter and sugar inside a speckled stoneware bowl on dark charcoal slate beside the remaining eggs, pure vanilla extract bottle, and measuring spoon',
    imageCaption: 'Beat in room-temperature eggs one at a time, then blend in pure vanilla extract until smooth.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Combine Vanilla Batter',
    title: 'Alternate Whisked Dry Ingredients and Milk Without Overmixing',
    instruction:
      'Working on low speed or gently by hand with a silicone spatula, add the whisked flour mixture in three additions alternating with the room-temperature whole milk (120 ml) in two additions—starting and ending with dry ingredients (Dry → Milk → Dry → Milk → Dry). Fold gently just until the final streak of dry flour vanishes and the golden vanilla batter looks smooth and softly scoopable.',
    durationHint: '3 min',
    tip: 'Stop mixing as soon as no dry streaks remain—overworking the flour develops gluten and makes marble cake dense or tough.',
    image: MARBLE_CAKE_IMAGES.vanillaBatter,
    imageAlt:
      'Home baker in a dark-taupe linen apron gently folding whisked flour and whole milk into creamy, pale-golden vanilla cake batter with a silicone spatula inside a speckled stoneware bowl beside the flour bowl and milk pitcher on dark charcoal slate',
    imageCaption: 'Alternate flour and milk gently just until the last dry streak disappears into smooth vanilla batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Prepare Chocolate Batter',
    title: 'Divide Batter and Fold in Smooth Cocoa & Warm Milk Paste',
    instruction:
      'In a separate medium bowl, whisk sifted unsweetened cocoa powder (25 g) with 2 tablespoons (30 ml) of warm whole milk until completely smooth, glossy, and lump-free. Spoon roughly one-third of the prepared vanilla batter (about 300 g / 1⅓ cups) into the cocoa paste and fold gently with a silicone spatula until evenly chocolate-brown. Stir in up to 1 additional tablespoon (15 ml) of warm milk if needed so the chocolate batter matches the exact creamy, scoopable consistency of the vanilla batter.',
    durationHint: '3 min',
    tip: 'Matching the thickness of both batters is crucial: if the chocolate batter is stiffer than the vanilla, it can sink or bake drier inside the loaf.',
    image: MARBLE_CAKE_IMAGES.chocolateBatter,
    imageAlt:
      'Home baker in a dark-taupe linen apron folding glossy dark cocoa and warm milk paste into reserved pale-golden vanilla cake batter inside a ceramic bowl with a silicone spatula right beside the bowl of remaining golden vanilla batter, cocoa ramekin, and milk jug on charcoal slate',
    imageCaption: 'Bloom cocoa with warm milk first, then fold in one-third of the vanilla batter to match both consistencies.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Layer Both Batters',
    title: 'Alternate Spoonfuls of Vanilla and Chocolate Batter in the Loaf Pan',
    instruction:
      'Drop large alternating spoonfuls of vanilla batter and chocolate batter into the parchment-lined 9×5-inch loaf pan in a checkerboard pattern across the base (about 3 scoops vanilla, 2 scoops chocolate). Repeat with a second layer, placing chocolate scoops over vanilla and vanilla scoops over chocolate until both bowls are completely emptied, then nudge the surface lightly level.',
    durationHint: '3 min',
    tip: 'Alternating scoops in two staggered layers distributes chocolate pockets from end to end so every single slice reveals bold contrast.',
    image: MARBLE_CAKE_IMAGES.layerBatters,
    imageAlt:
      'Home baker in a dark-taupe linen apron using two spoons to drop alternating, distinct checkerboard spoonfuls of golden vanilla batter and dark cocoa chocolate batter into a parchment-lined 9x5-inch silver loaf pan between both stoneware batter bowls on charcoal slate',
    imageCaption: 'Spoon alternating mounds of vanilla and chocolate batter in staggered layers before swirling.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Swirl Marble Pattern',
    title: 'Create the Marble Pattern with Gentle Skewer Motions',
    instruction:
      'Insert a thin wooden skewer or butter knife straight down to the bottom of the pan near one end and draw it gently through the two batters in 3–4 slow figure-of-eight or S-shaped sweeps from one end of the pan to the other. Rotate the pan and make just 1 or 2 light cross-sweeps near the top surface, then stop immediately so distinct golden vanilla and dark chocolate ribbons remain crisp.',
    durationHint: '1 min',
    tip: 'Less is more when swirling—over-swirling blends the two batters together into a uniform light-brown cake instead of crisp marble veins.',
    image: MARBLE_CAKE_IMAGES.marbleSwirl,
    imageAlt:
      'Close-up 45-degree baking shot of home baker in a dark-taupe apron gently dragging a wooden skewer through alternating vanilla and dark chocolate cake batters inside a parchment-lined 9x5-inch silver loaf pan to create distinct marble swirl ribbons',
    imageCaption: 'Three or four slow figure-of-eight sweeps create vivid, natural marble ribbons without muddy blending.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Bake Evenly',
    title: 'Bake at 175°C (350°F) for 50–55 Minutes Until Golden and Risen',
    instruction:
      'Place the loaf pan on the centre oven rack and bake for 50–55 minutes without opening the oven door during the first 40 minutes. The loaf should rise into a gently domed, warm golden-brown top with a classic bakery crack down the centre. If the top browns quickly after minute 40, tent a piece of aluminium foil loosely over the top for the final 10 minutes.',
    durationHint: '50–55 min',
    image: MARBLE_CAKE_IMAGES.bakingOven,
    imageAlt:
      'Parchment-lined 9x5-inch silver metal loaf pan resting on the centre rack inside a warm lit home oven, holding a risen golden-brown Marble Loaf Cake with a classic domed bakery crack down the centre and dark chocolate swirl ribbons peeking through',
    imageCaption: 'Bake on the centre rack at 175°C (350°F) for 50–55 minutes until risen and golden-domed.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Check Doneness',
    title: 'Test the Centre with a Clean Wooden Toothpick',
    instruction:
      'Start checking at minute 50: insert a clean wooden toothpick or cake skewer deep into the thickest centre part of the loaf. It should come out completely clean or with just one or two moist crumbs clinging to it—never wet raw batter. If wet batter remains, bake 3–5 minutes longer and retest.',
    durationHint: '2 min',
    tip: 'Avoid baking past a clean toothpick test; extra minutes in a hot oven are the main reason homemade loaf cakes dry out.',
    image: MARBLE_CAKE_IMAGES.toothpickTest,
    imageAlt:
      'Home baker in a dark-taupe linen apron pulling a clean wooden toothpick with just one or two moist crumbs from the thickest centre of a freshly baked golden-brown Marble Loaf Cake inside its parchment-lined 9x5-inch silver loaf pan on a matte-black wire rack',
    imageCaption: 'Pull the loaf as soon as a centre wooden toothpick emerges clean or with just one or two moist crumbs.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Cool Completely',
    title: 'Rest 15 Minutes in the Pan, Then Cool Fully on a Wire Rack',
    instruction:
      'Set the baked pan on a wire cooling rack and let the marble cake rest in the pan for 15 minutes so the tender crumb firms up enough to lift safely. Grasp the overhanging parchment strips to lift the whole loaf cleanly out onto the wire rack, peel the parchment gently down from the sides, and cool completely to room temperature (about 45 minutes more) before slicing or adding any optional glaze.',
    durationHint: '60 min cool',
    tip: 'Slicing a hot loaf releases trapped steam and causes the crumb to compress or crumble; waiting until fully cool yields spotless marble cross-sections.',
    image: MARBLE_CAKE_IMAGES.coolingRack,
    imageAlt:
      'Whole freshly baked, unsliced golden-brown Marble Loaf Cake with crisp dark chocolate swirls cooling upright on a matte-black wire cooling rack on dark charcoal slate beside the peeled baking parchment and emptied 9x5-inch loaf pan',
    imageCaption: 'Lift out by the parchment overhang after 15 minutes and cool completely on a wire rack before slicing.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Slice & Serve',
    title: 'Slice with a Serrated Knife and Serve the Finished Marble Cake',
    instruction:
      'Transfer the completely cooled marble loaf to a cutting board or serving platter. Using a long serrated bread knife with gentle sawing strokes, slice into 12 even wedges revealing the soft golden vanilla crumb woven with rich dark chocolate swirls. Enjoy plain alongside coffee or tea—or dress the cooled top with one of the optional chocolate or vanilla finishes below.',
    durationHint: '5 min',
    image: MARBLE_CAKE_IMAGES.slicingMarble,
    imageAlt:
      'Home baker in a dark-taupe linen apron slicing a cooled golden-brown homemade Marble Loaf Cake with a serrated bread knife on a walnut cutting board, clearly revealing moist vanilla and rich dark chocolate swirls with natural crumbs and wire cooling rack behind',
    imageCaption: 'Gentle sawing strokes with a serrated knife reveal clean, moist vanilla and chocolate marble patterns.',
  },
];

export interface OptionalFinishOption {
  name: string;
  prepTime: string;
  ingredients: string[];
  method: string;
  applicationAndDecor: string;
  storageNote: string;
}

export const MARBLE_CAKE_OPTIONAL_FINISHES = {
  title: 'Optional Frosting, Ganache & Glaze Finishes',
  summary:
    'Classic homemade marble cake is delicious served completely plain and unfrosted so the golden crust and marbled slices shine on their own. If you want to dress it up for a gathering or afternoon tea, pick any of these four optional finishes once the loaf has cooled completely.',
  options: [
    {
      name: '1. Silky Chocolate Ganache (Glossy Bakery Drip)',
      prepTime: '10 min active + 15 min cool',
      ingredients: [
        '150 g (5.3 oz) dark or semi-sweet chocolate (55–65% cocoa), finely chopped',
        '150 ml (⅔ cup) heavy whipping cream / double cream',
        'Pinch of fine sea salt',
      ],
      method:
        'Heat cream until just steaming around the edges (do not boil). Pour over finely chopped chocolate, let stand 2 minutes untouched, then stir gently from the centre outward until glossy and smooth. Cool 15 minutes until thick enough to coat the back of a spoon.',
      applicationAndDecor:
        'Pour slowly down the centre of the completely cooled loaf, guiding gentle drips over the rim with a spoon. Finish with shaved dark chocolate curls or a light sprinkle of toasted hazelnuts.',
      storageNote:
        'Because ganache contains heavy cream, refrigerate the glazed loaf airtight if keeping past 1 day (bring slices to room temperature 15–20 minutes before serving).',
    },
    {
      name: '2. Classic Vanilla Buttercream',
      prepTime: '6 min',
      ingredients: [
        '115 g (½ cup / 1 stick) unsalted butter, softened',
        '225 g (1¾ cups + 2 tbsp) sifted powdered / icing sugar',
        '1–2 tbsp (15–30 ml) whole milk',
        '1 tsp pure vanilla extract + tiny pinch of salt',
      ],
      method:
        'Beat softened butter on medium-high speed for 2 minutes until pale. Mix in sifted powdered sugar on low speed, then beat in vanilla, salt, and 1–2 tbsp milk until smooth, fluffy, and easily spreadable.',
      applicationAndDecor:
        'Spread rustic swoops across the top of the cooled cake with an offset spatula or pipe simple rosettes along the crown; dust lightly with cocoa powder for visual contrast.',
      storageNote:
        'Keep covered in a cool kitchen for short same-day serving or refrigerate airtight up to 4 days.',
    },
    {
      name: '3. Light Chocolate Buttercream',
      prepTime: '7 min',
      ingredients: [
        '115 g (½ cup / 1 stick) unsalted butter, softened',
        '200 g (1⅔ cups) sifted powdered / icing sugar',
        '25 g (¼ cup) sifted unsweetened cocoa powder',
        '2–3 tbsp (30–45 ml) whole milk + ½ tsp pure vanilla extract',
      ],
      method:
        'Beat softened butter 2 minutes until creamy. Sift powdered sugar and cocoa powder together, add gradually on low speed with milk and vanilla, then whip 1–2 minutes until silky and light.',
      applicationAndDecor:
        'Swirl softly over the top of the loaf with a palette knife or pipe decorative waves with a star tip; garnish with a few white chocolate curls.',
      storageNote:
        'Store covered in a cool room briefly or refrigerate airtight up to 4 days; rest slices 15 minutes before eating.',
    },
    {
      name: '4. Simple 5-Minute Chocolate Glaze',
      prepTime: '5 min',
      ingredients: [
        '100 g (¾ cup + 1 tbsp) sifted powdered / icing sugar',
        '20 g (3 tbsp) sifted unsweetened cocoa powder',
        '2–3 tbsp (30–45 ml) warm whole milk',
        '1 tbsp (15 g) melted unsalted butter + ½ tsp vanilla extract',
      ],
      method:
        'Whisk sifted powdered sugar and cocoa powder in a small bowl. Stir in melted butter, vanilla, and warm milk 1 tablespoon at a time until glossy and pourable.',
      applicationAndDecor:
        'Drizzle neatly back and forth across the cooled top with a spoon so crisp chocolate ribbons decorate the golden crust without hiding the marble loaf. Sets softly in 15–20 minutes.',
      storageNote:
        'Store airtight in a cool room for 1–2 days or refrigerate in warm weather.',
    },
  ] as OptionalFinishOption[],
} as const;

export const MARBLE_CAKE_TIPS = [
  {
    title: 'Use Room-Temperature Butter, Eggs & Milk',
    detail:
      'Cool room-temperature dairy and eggs (~19–20°C / 66–68°F) combine smoothly without curdling, yielding a fine, even crumb from edge to centre.',
  },
  {
    title: 'Cream Butter and Sugar Properly',
    detail:
      'Take the full 3 minutes to beat butter and sugar pale and airy; this creates natural lift so your marble cake stays soft rather than compact.',
  },
  {
    title: 'Never Overmix After Adding Flour',
    detail:
      'Once flour hits the bowl, fold on low speed or by hand only until dry streaks disappear—excess mixing toughens gluten and makes slices chewy.',
  },
  {
    title: 'Keep Vanilla and Chocolate Batters Equal Consistency',
    detail:
      'Cocoa powder absorbs liquid rapidly. Whisking cocoa with 2–3 tablespoons of warm milk first prevents dry chocolate streaks and keeps both batters swirling smoothly together.',
  },
  {
    title: 'Do Not Over-Swirl the Batter',
    detail:
      'Limit yourself to 3–4 slow figure-of-eight sweeps with a skewer. Extra stirring merges the two colours into a muted brown batter instead of crisp marble ribbons.',
  },
  {
    title: 'Keep the Oven Door Closed Early On',
    detail:
      'Avoid opening the oven during the first 40 minutes of baking so sudden drafts of cool air cannot deflate the rising loaf centre.',
  },
  {
    title: 'Check Doneness Accurately at Minute 50',
    detail:
      'Every oven runs slightly differently; pull the loaf as soon as a centre toothpick emerges clean or with 1–2 moist crumbs so the interior stays tender.',
  },
  {
    title: 'Cool Completely Before Slicing',
    detail:
      'Resting 15 minutes in the pan and 45 minutes on a wire rack lets the butter-rich crumb set cleanly so every slice displays razor-sharp vanilla and chocolate swirls.',
  },
];

export const MARBLE_CAKE_STORAGE_NOTE =
  'Food Safety vs. Best Quality: An unfrosted homemade marble cake stays fresh and safe wrapped airtight at cool room temperature (under 21°C / 70°F) for short-term storage (best quality within 3–4 days). If your kitchen is warm/humid, or if you add dairy-based ganache, cream, or buttercream frosting, refrigerate promptly in an airtight container and keep unrefrigerated serving time under 2 hours.';

export const MARBLE_CAKE_STORAGE = [
  {
    method: 'Room Temp (Unfrosted)',
    duration: 'Best within 3–4 days',
    detail:
      'Once completely cool, wrap the unfrosted loaf snugly or place it in an airtight cake tin in a cool, dry spot away from sunlight. Press parchment against the cut face to prevent drying.',
  },
  {
    method: 'Refrigerator (Warm Rooms / Frosted)',
    duration: 'Up to 5–6 days',
    detail:
      'Refrigerate airtight in hot, humid climates or whenever topped with dairy ganache or buttercream. Let chilled slices sit at room temperature 15–20 minutes before serving so butter softens.',
  },
  {
    method: 'Freezer (Whole Loaf or Slices)',
    duration: 'Up to 3 months',
    detail:
      'Wrap the cooled unfrosted loaf (or individual slices separated by parchment) tightly in plastic wrap plus a layer of foil or freezer bag to guard against freezer burn.',
  },
  {
    method: 'Safe Thawing',
    duration: 'Overnight fridge / 1–2 hrs',
    detail:
      'Thaw wrapped whole loaves overnight in the refrigerator (or individual wrapped slices 1–2 hours at cool room temperature). Unwrap only once thawed so condensation stays off the crust.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const MARBLE_CAKE_FAQS: FaqItem[] = [
  {
    question: 'What makes a marble cake moist and soft?',
    answer:
      'A moist and soft marble cake depends on the correct balance of butter, sugar, eggs, flour and milk. Creaming the butter and sugar properly helps create a light texture, while adding the dry ingredients without overmixing helps prevent a dense cake. Accurate measurements and avoiding overbaking are also important.',
  },
  {
    question: 'How do you make the chocolate and vanilla swirl in a marble cake?',
    answer:
      'First, prepare the vanilla cake batter and transfer a portion into a separate bowl. Mix unsweetened cocoa powder with a little warm milk to make a smooth chocolate mixture, then combine it with the reserved batter. Add alternating spoonfuls of vanilla and chocolate batter to the cake pan. Gently move a skewer or knife through the layers in a few sweeping motions to create the marble effect. Avoid overmixing, or the two colours may blend together.',
  },
  {
    question: 'Why did my marble cake turn out dry or dense?',
    answer:
      'A marble cake can become dry if it is overbaked or contains too much flour. It may become dense if the butter and sugar are not creamed properly, the ingredients are too cold, or the batter is overmixed after adding flour. Measure ingredients accurately, follow the mixing instructions and check the cake for doneness at the recommended time.',
  },
  {
    question: 'Can I make marble cake without an electric mixer?',
    answer:
      'Yes. You can make marble cake with a sturdy hand whisk and a mixing bowl. Softened butter can be creamed with sugar by hand, although it takes more effort. Mix the remaining ingredients gently and avoid overworking the batter. An electric mixer is convenient but not essential.',
  },
  {
    question: 'How should I store homemade marble cake?',
    answer:
      'Store an unfrosted marble cake in an airtight container once it has cooled completely. Keep it in a cool, suitable place for short-term storage, following local food-safety guidance. Refrigerate it when required by the room conditions or any perishable frosting or filling. For longer storage, wrap individual slices or the whole cake securely and freeze them. Thaw frozen cake safely before serving.',
  },
];

export interface RelatedFeaturedCard {
  to: string;
  title: string;
  summary: string;
  badge: string;
  image: string;
  imageAlt: string;
  prepMinutes: number;
  cookMinutes: number;
}

export const MARBLE_CAKE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe',
    title: 'Victoria Sponge Cake Recipe (Classic British Cake with Jam & Cream)',
    summary:
      'Traditional British two-layer equal-weight vanilla sponge filled with ruby berry jam and softly whipped cream.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/victoria-sponge-cake-hero.jpg',
    imageAlt: 'Classic British Victoria Sponge Cake with jam and whipped cream on fluted stand',
    prepMinutes: 20,
    cookMinutes: 24,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    title: 'Moist Vanilla Cake Recipe (Soft, Rich & Buttery)',
    summary:
      'Tender two-layer butter vanilla cake enriched with full-fat sour cream and whipped vanilla bean buttercream.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    imageAlt: 'Moist Vanilla Cake frosted with smooth vanilla bean buttercream beside cut slices',
    prepMinutes: 25,
    cookMinutes: 28,
  },
  {
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake',
    title: 'Easy Chocolate Ganache Cake Recipe – Soft, Moist & Glossy',
    summary:
      'Rich homemade chocolate cake draped in silky dark chocolate ganache with simple bakery steps.',
    badge: 'Chocolate Cakes',
    image: '/src/assets/images/ganache_cake_hero_1798074477174.jpg',
    imageAlt: 'Easy Chocolate Ganache Cake coated in glossy dark chocolate ganache',
    prepMinutes: 25,
    cookMinutes: 34,
  },
];

export const MARBLE_CAKE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateMarbleCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    MARBLE_CAKE_META.minServings,
    Math.min(
      MARBLE_CAKE_META.maxServings,
      Math.round(servings) || MARBLE_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / MARBLE_CAKE_META.baseServings;

  const baseTotals = MARBLE_CAKE_INGREDIENTS.filter(
    (i) => i.includeInBaseNutrition,
  ).reduce<NutritionMetrics>(
    (acc, ing) => {
      const factor = ing.metricGrams / 100;
      acc.calories += ing.nutritionPer100g.calories * factor;
      acc.proteinG += ing.nutritionPer100g.proteinG * factor;
      acc.carbsG += ing.nutritionPer100g.carbsG * factor;
      acc.fatG += ing.nutritionPer100g.fatG * factor;
      acc.saturatedFatG += ing.nutritionPer100g.saturatedFatG * factor;
      acc.sugarG += ing.nutritionPer100g.sugarG * factor;
      acc.fibreG += ing.nutritionPer100g.fibreG * factor;
      acc.sodiumMg += ing.nutritionPer100g.sodiumMg * factor;
      return acc;
    },
    {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  );

  const base = MARBLE_CAKE_META.baseServings;
  const perServing: NutritionMetrics = {
    calories: Math.round(baseTotals.calories / base),
    proteinG: Number((baseTotals.proteinG / base).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / base).toFixed(1)),
    fatG: Number((baseTotals.fatG / base).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / base).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / base).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / base).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / base),
  };

  const batchTotal: NutritionMetrics = {
    calories: Math.round(baseTotals.calories * scale),
    proteinG: Number((baseTotals.proteinG * scale).toFixed(1)),
    carbsG: Number((baseTotals.carbsG * scale).toFixed(1)),
    fatG: Number((baseTotals.fatG * scale).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG * scale).toFixed(1)),
    sugarG: Number((baseTotals.sugarG * scale).toFixed(1)),
    fibreG: Number((baseTotals.fibreG * scale).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg * scale),
  };

  return {servings: safeServings, perServing, batchTotal};
}

export function formatMarbleCakeScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (Math.abs(value - Math.round(value)) < 0.03) return String(Math.round(value));
  if (value >= 25) return String(Math.round(value));
  if (value >= 10) return value.toFixed(1).replace(/\.0$/, '');

  const whole = Math.floor(value);
  const frac = value - whole;
  const fractions: Array<[number, string]> = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  for (const [target, glyph] of fractions) {
    if (Math.abs(frac - target) < 0.05) {
      return whole > 0 ? `${whole}${glyph}` : glyph;
    }
  }
  return value.toFixed(2).replace(/\.?0+$/, '');
}

export function formatMarbleCakeCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const frac = cups - whole;
  const glyphs: Array<[number, string]> = [
    [0, ''],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];
  let best = glyphs[0];
  let bestDiff = Math.abs(frac - best[0]);
  for (const g of glyphs) {
    const diff = Math.abs(frac - g[0]);
    if (diff < bestDiff) {
      best = g;
      bestDiff = diff;
    }
  }
  if (best[0] === 1) {
    const total = whole + 1;
    return `${total} ${total === 1 ? 'cup' : 'cups'}`;
  }
  if (best[0] === 0) {
    if (whole === 0) return `${cups.toFixed(2)} cup`;
    return `${whole} ${whole === 1 ? 'cup' : 'cups'}`;
  }
  const label = whole > 0 ? `${whole} ${best[1]}` : best[1];
  return `${label} ${whole > 0 ? 'cups' : 'cup'}`;
}
