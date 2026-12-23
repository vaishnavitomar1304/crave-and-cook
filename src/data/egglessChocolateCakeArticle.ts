export const EGGLESS_CAKE_SLUG = 'easy-homemade-eggless-chocolate-cake';
export const EGGLESS_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake';

export const EGGLESS_CAKE_IMAGES = {
  hero: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
  ingredients: '/src/assets/images/eggless_choc_cake_ingredients_1798009514081.jpg',
  dryWet: '/src/assets/images/eggless_choc_cake_dry_wet_1798009514727.jpg',
  batterPan: '/src/assets/images/eggless_choc_cake_batter_pan_1798009517730.jpg',
  bakedCooling: '/src/assets/images/eggless_choc_cake_baked_cooling_1798009515433.jpg',
  frosting: '/src/assets/images/eggless_choc_cake_frosting_1798009515349.jpg',
} as const;

export const EGGLESS_CAKE_META = {
  title: 'Easy Homemade Eggless Chocolate Cake',
  seoTitle: 'Easy Homemade Eggless Chocolate Cake Recipe – Soft, Moist & Rich',
  metaDescription:
    'Bake a soft, moist, deeply rich Easy Homemade Eggless Chocolate Cake using everyday pantry ingredients. Includes serving scaler, grams-to-cups converter, nutrition estimator, storage guide, and frosting recipes.',
  shortSummary:
    'A soft, moist, deeply chocolatey eggless sponge made in two bowls with pantry staples—complete with serving scaling, grams-to-cups conversion, nutrition estimates, storage guidance, and three frosting options.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategorySlug: 'chocolate-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Creator, CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-22',
  lastUpdated: '2026-12-22',
  baseServings: 8,
  prepMinutes: 15,
  cookMinutes: 35,
  totalMinutes: 50,
  coolingMinutes: 25,
  ovenTempCelsius: 180,
  ovenTempFahrenheit: 350,
  panSize: '8-inch (20 cm) round cake pan',
  difficulty: 'Beginner Friendly',
  tags: ['Beginner Friendly', 'Eggless', 'Vegetarian', 'Dessert'],
} as const;

export interface TocItem {
  id: string;
  label: string;
}

export const EGGLESS_CAKE_TOC: TocItem[] = [
  {id: 'about', label: 'About This Chocolate Cake'},
  {id: 'serving-calculator', label: 'Serving Calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter'},
  {id: 'ingredients', label: 'Ingredients'},
  {id: 'equipment', label: 'Kitchen Equipment'},
  {id: 'instructions', label: 'Step-by-Step Chocolate Cake Recipe'},
  {id: 'baking-tips', label: 'Important Baking Tips'},
  {id: 'storage', label: 'How to Store Chocolate Cake'},
  {id: 'frosting', label: 'Chocolate Cake Frosting'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator'},
  {id: 'faqs', label: 'Frequently Asked Questions'},
  {id: 'related-recipes', label: 'Related Recipes'},
  {id: 'print-share', label: 'Print & Share Recipe'},
  {id: 'author', label: 'About the Author'},
];

export interface Per100gNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export interface EgglessCakeIngredient {
  id: string;
  name: string;
  group: 'Dry Ingredients' | 'Wet Ingredients';
  amount: number;
  unit: string;
  metricGrams: number;
  altMeasure: string;
  note: string;
  nutritionPer100g: Per100gNutrition;
}

/**
 * Base recipe formulated for 8 generous slices (one 8-inch / 20 cm round cake).
 * Per-100g nutrition values reflect standard USDA FoodData Central baseline estimates
 * for plain, un-frosted cake ingredients.
 */
export const EGGLESS_CAKE_INGREDIENTS: EgglessCakeIngredient[] = [
  {
    id: 'flour',
    name: 'All-Purpose Flour (Maida)',
    group: 'Dry Ingredients',
    amount: 190,
    unit: 'g',
    metricGrams: 190,
    altMeasure: '1½ cups + 1 tbsp (spooned & levelled)',
    note: 'Sift before measuring for a tender crumb',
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
    id: 'cocoa',
    name: 'Dutch-Process Cocoa Powder',
    group: 'Dry Ingredients',
    amount: 55,
    unit: 'g',
    metricGrams: 55,
    altMeasure: '⅔ cup (unsweetened)',
    note: 'Gives deep colour and rich chocolate flavour; natural cocoa also works',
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
    id: 'white-sugar',
    name: 'Granulated White Sugar',
    group: 'Dry Ingredients',
    amount: 150,
    unit: 'g',
    metricGrams: 150,
    altMeasure: '¾ cup',
    note: 'Provides sweetness and a light, even crumb',
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 99.8,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'brown-sugar',
    name: 'Light Brown Sugar',
    group: 'Dry Ingredients',
    amount: 60,
    unit: 'g',
    metricGrams: 60,
    altMeasure: '¼ cup + 1 tbsp (lightly packed)',
    note: 'Adds subtle caramel depth and extra moisture',
    nutritionPer100g: {
      calories: 380,
      proteinG: 0.1,
      carbsG: 98.1,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 97.0,
      fibreG: 0,
      sodiumMg: 28,
    },
  },
  {
    id: 'baking-powder',
    name: 'Baking Powder',
    group: 'Dry Ingredients',
    amount: 4,
    unit: 'g',
    metricGrams: 4,
    altMeasure: '1 tsp',
    note: 'Check the expiry date for reliable rise',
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
    id: 'baking-soda',
    name: 'Baking Soda (Bicarbonate of Soda)',
    group: 'Dry Ingredients',
    amount: 5,
    unit: 'g',
    metricGrams: 5,
    altMeasure: '1 tsp',
    note: 'Reacts with yogurt to keep the eggless sponge fluffy',
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 27360,
    },
  },
  {
    id: 'salt',
    name: 'Fine Table Salt',
    group: 'Dry Ingredients',
    amount: 3,
    unit: 'g',
    metricGrams: 3,
    altMeasure: '½ tsp',
    note: 'Sharpens chocolate flavour and balances sweetness',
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
    id: 'espresso',
    name: 'Instant Espresso or Coffee Powder',
    group: 'Dry Ingredients',
    amount: 2,
    unit: 'g',
    metricGrams: 2,
    altMeasure: '1 tsp (optional)',
    note: 'Deepens chocolate notes without tasting like coffee',
    nutritionPer100g: {
      calories: 353,
      proteinG: 12.2,
      carbsG: 75.4,
      fatG: 0.5,
      saturatedFatG: 0.2,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 37,
    },
  },
  {
    id: 'yogurt',
    name: 'Plain Thick Yogurt (Curd / Dahi)',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'g',
    metricGrams: 120,
    altMeasure: '½ cup',
    note: 'Room temperature; acts as the main egg replacer and tenderiser',
    nutritionPer100g: {
      calories: 61,
      proteinG: 3.5,
      carbsG: 4.7,
      fatG: 3.3,
      saturatedFatG: 2.1,
      sugarG: 4.7,
      fibreG: 0,
      sodiumMg: 46,
    },
  },
  {
    id: 'milk',
    name: 'Whole Milk',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'ml',
    metricGrams: 124,
    altMeasure: '½ cup',
    note: 'Room temperature; oat or soy milk also works well',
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
    id: 'oil',
    name: 'Neutral Vegetable or Sunflower Oil',
    group: 'Wet Ingredients',
    amount: 80,
    unit: 'ml',
    metricGrams: 74,
    altMeasure: '⅓ cup',
    note: 'Keeps the sponge soft even after chilling in the fridge',
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 10.3,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'vanilla',
    name: 'Pure Vanilla Extract',
    group: 'Wet Ingredients',
    amount: 10,
    unit: 'ml',
    metricGrams: 9,
    altMeasure: '2 tsp',
    note: 'Rounds out the cocoa aroma',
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
    id: 'warm-water',
    name: 'Warm Water',
    group: 'Wet Ingredients',
    amount: 120,
    unit: 'ml',
    metricGrams: 120,
    altMeasure: '½ cup (warm, not boiling)',
    note: 'Blooms the cocoa powder for a richer batter and velvety crumb',
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
];

export interface DensityIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const CONVERTER_INGREDIENTS: DensityIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & levelled)', gramsPerCup: 120, note: 'Avoid scooping directly from the bag, which compacts flour up to 150 g/cup.'},
  {id: 'cocoa-powder', label: 'Unsweetened Cocoa Powder', gramsPerCup: 85, note: 'Sift lightly before measuring to remove packed lumps.'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: 'Level off across the top of a dry measuring cup.'},
  {id: 'brown-sugar', label: 'Brown Sugar (lightly packed)', gramsPerCup: 213, note: 'Pack gently so it holds the cup shape without crushing.'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar', gramsPerCup: 120, note: 'Ideal for buttercream and dusting finished cakes.'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '1 US cup = 2 sticks = 16 tbsp.'},
  {id: 'plain-yogurt', label: 'Plain Thick Yogurt (Curd)', gramsPerCup: 245, note: 'Use at room temperature for smooth batter mixing.'},
  {id: 'whole-milk', label: 'Whole Milk', gramsPerCup: 244, note: 'Equivalent to roughly 240 ml in a standard liquid cup.'},
  {id: 'neutral-oil', label: 'Neutral Vegetable Oil', gramsPerCup: 218, note: 'Oil weighs less than water per cup (~0.92 g/ml).' },
  {id: 'dark-chocolate', label: 'Chopped Dark Chocolate / Chips', gramsPerCup: 170, note: 'Used for ganache and chocolate chip mix-ins.'},
  {id: 'heavy-cream', label: 'Heavy Whipping Cream', gramsPerCup: 238, note: 'Best chilled when whipping for frosting.'},
];

export interface EquipmentItem {
  id: string;
  name: string;
  iconKey:
    | 'flame'
    | 'bowl'
    | 'ruler'
    | 'scale'
    | 'utensils'
    | 'circle'
    | 'sparkles'
    | 'file'
    | 'wind';
  purpose: string;
  alternative: string;
}

export const EGGLESS_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'oven',
    name: 'Oven (Conventional or Convection)',
    iconKey: 'flame',
    purpose: 'Bakes the cake evenly at 180°C (350°F).',
    alternative: 'Use a heavy-bottomed covered kadai/Dutch oven on low-medium flame with a trivet and 10-minute preheat.',
  },
  {
    id: 'mixing-bowls',
    name: '2 Large Mixing Bowls',
    iconKey: 'bowl',
    purpose: 'Keeps dry ingredients separate from wet ingredients before combining.',
    alternative: 'Any deep stainless-steel, ceramic, or heat-safe glass bowls work well.',
  },
  {
    id: 'measuring-cups',
    name: 'Measuring Cups & Spoons',
    iconKey: 'ruler',
    purpose: 'Measures exact spoonfuls of leaveners, salt, vanilla, and liquids.',
    alternative: 'Use a digital scale for primary ingredients and standard metric spoons for baking soda/powder.',
  },
  {
    id: 'kitchen-scale',
    name: 'Digital Kitchen Scale (Recommended)',
    iconKey: 'scale',
    purpose: 'Ensures consistent flour, sugar, and cocoa ratios every single bake.',
    alternative: 'Follow the spoon-and-level cup amounts listed beside each gram measurement.',
  },
  {
    id: 'whisk-mixer',
    name: 'Hand Whisk (or Electric Mixer)',
    iconKey: 'utensils',
    purpose: 'Aerates dry ingredients and blends wet ingredients smoothly without overworking.',
    alternative: 'A sturdy balloon whisk is actually ideal for eggless batter; no stand mixer needed.',
  },
  {
    id: 'cake-pan',
    name: '8-Inch (20 cm) Round Cake Pan',
    iconKey: 'circle',
    purpose: 'Delivers a tall, even sponge with straight sides ready for slicing or frosting.',
    alternative: 'Two 6-inch pans (reduce bake time to 24–28 mins) or an 8×8-inch square tin.',
  },
  {
    id: 'spatula',
    name: 'Silicone Spatula',
    iconKey: 'sparkles',
    purpose: 'Folds the final batter cleanly and scrapes every drop from the bowl.',
    alternative: 'A wide wooden spoon works neatly if you fold gently from the bottom up.',
  },
  {
    id: 'parchment',
    name: 'Parchment / Baking Paper',
    iconKey: 'file',
    purpose: 'Guarantees effortless release so the delicate bottom never sticks.',
    alternative: 'Grease the tin thoroughly with oil or butter, dust with 1 tbsp cocoa powder, and tap out excess.',
  },
  {
    id: 'cooling-rack',
    name: 'Wire Cooling Rack',
    iconKey: 'wind',
    purpose: 'Lets air circulate beneath the cake so steam escapes instead of turning the base soggy.',
    alternative: 'Invert the cake onto a clean slatted wooden board or prop a dinner plate over two small cups.',
  },
];

export interface RecipeStep {
  stepNumber: number;
  title: string;
  timeHint: string;
  instruction: string;
  visualCue: string;
  image?: string;
  imageAlt?: string;
}

export const EGGLESS_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    title: 'Prepare and Measure Ingredients',
    timeHint: '5 min',
    instruction:
      'Preheat your oven to 180°C (350°F) on conventional bake mode (165°C / 330°F fan-forced). Bring the plain yogurt (120 g) and whole milk (120 ml) to room temperature about 15–20 minutes beforehand so they emulsify cleanly with oil. Weigh or spoon-and-level every ingredient into small bowls before you start mixing.',
    visualCue: 'All dry powders lump-free; yogurt and milk feel cool-neutral rather than fridge-cold.',
    image: EGGLESS_CAKE_IMAGES.ingredients,
    imageAlt: 'Measured baking ingredients for eggless chocolate cake laid out cleanly on a light marble kitchen counter',
  },
  {
    stepNumber: 2,
    title: 'Prepare the Cake Pan',
    timeHint: '3 min',
    instruction:
      'Lightly grease the bottom and inner sides of an 8-inch (20 cm) round cake pan with neutral oil or butter. Trace the pan base onto parchment paper, cut the circle out, and press it flat into the bottom. Dust the greased sides lightly with a teaspoon of cocoa powder so the cake edges stay dark and release effortlessly without white flour streaks.',
    visualCue: 'Smooth, wrinkle-free parchment liner and an even, light cocoa coating around the rim.',
  },
  {
    stepNumber: 3,
    title: 'Sift and Mix the Dry Ingredients',
    timeHint: '3 min',
    instruction:
      'Place a fine-mesh sieve over a large mixing bowl. Sift in 190 g all-purpose flour, 55 g Dutch-process cocoa powder, 4 g (1 tsp) baking powder, 5 g (1 tsp) baking soda, 3 g (½ tsp) salt, and 2 g (1 tsp) instant espresso powder if using. Whisk in 150 g granulated white sugar and 60 g light brown sugar until completely uniform with no streaks or cocoa clumps.',
    visualCue: 'Velvety, evenly cocoa-tinted dry mix with zero white pockets.',
    image: EGGLESS_CAKE_IMAGES.dryWet,
    imageAlt: 'Dry cocoa flour mixture being sifted alongside whisked wet ingredients in glass mixing bowls',
  },
  {
    stepNumber: 4,
    title: 'Whisk the Wet Ingredients',
    timeHint: '2 min',
    instruction:
      'In a second mixing bowl, whisk together 120 g room-temperature plain yogurt, 120 ml whole milk, 80 ml neutral vegetable oil, and 10 ml (2 tsp) pure vanilla extract for about 30–40 seconds. You want the yogurt thoroughly loosened so the mixture looks glossy and unified rather than separated.',
    visualCue: 'Smooth, creamy off-white liquid with tiny air bubbles along the edge.',
  },
  {
    stepNumber: 5,
    title: 'Combine Wet and Dry Ingredients',
    timeHint: '2 min',
    instruction:
      'Make a shallow well in the centre of the dry ingredients and pour in the whisked wet mixture. Stir gently with a hand whisk just until no large dry patches remain. Now slowly stream in 120 ml (½ cup) warm water (not boiling) while whisking lightly until the batter turns glossy and ribbony. Switch to a silicone spatula, scrape the bottom and sides once, and stop immediately—overmixing develops gluten and makes eggless cakes dense.',
    visualCue: 'Pourable, silky batter that falls off the spatula in a smooth, thick ribbon; tiny lumps disappear as you fold once.',
  },
  {
    stepNumber: 6,
    title: 'Pour Batter Into the Cake Pan',
    timeHint: '1 min',
    instruction:
      'Pour the glossy batter steadily into the centre of your lined 8-inch pan so it naturally pushes outward into an even layer. Gently tap the pan against the countertop 2 to 3 times to release trapped large air bubbles that could create tunnels inside the baked sponge.',
    visualCue: 'Level surface roughly two-thirds up the pan sides with small pinhead bubbles popping on top.',
    image: EGGLESS_CAKE_IMAGES.batterPan,
    imageAlt: 'Glossy dark chocolate cake batter pouring smoothly into a parchment-lined round metal baking pan',
  },
  {
    stepNumber: 7,
    title: 'Bake the Cake',
    timeHint: '32–38 min',
    instruction:
      'Place the pan directly on the middle rack of the preheated 180°C (350°F) oven. Bake undisturbed for the first 28 minutes—opening the oven door early causes a sudden temperature drop that can make an eggless cake sink in the middle. Total baking time typically falls between 32 and 38 minutes depending on your oven and pan depth.',
    visualCue: 'Rich chocolate aroma fills the kitchen; top domes gently and pulls a hair back from the pan rim.',
  },
  {
    stepNumber: 8,
    title: 'Check Doneness Accurately',
    timeHint: '1 min',
    instruction:
      'At the 32-minute mark, insert a clean wooden toothpick or thin skewer into the very centre of the cake. It is ready when it emerges clean or carrying only a few soft, moist crumbs—not wet, shiny batter. You can also press the centre lightly with a fingertip; a baked sponge springs back softly instead of leaving a deep dent. If wet batter clings, bake 3–5 minutes longer and recheck.',
    visualCue: 'Toothpick shows clean wood with 1–2 tiny dry-moist crumbs; top bounces back lightly.',
    image: EGGLESS_CAKE_IMAGES.bakedCooling,
    imageAlt: 'Freshly baked eggless chocolate cake cooling on a wire rack with a clean wooden toothpick nearby',
  },
  {
    stepNumber: 9,
    title: 'Cool the Cake Properly',
    timeHint: '20–25 min',
    instruction:
      'Transfer the hot cake pan onto a wire cooling rack and let it rest undisturbed for 10 to 15 minutes. This brief rest lets the delicate eggless crumb firm up so it will not split when unmoulded. After resting, run a thin butter knife or offset spatula gently around the rim, place the cooling rack over the pan, invert cleanly, and peel away the parchment paper.',
    visualCue: 'Steam dissipates freely from the underside; edges feel firm while the centre stays soft.',
  },
  {
    stepNumber: 10,
    title: 'Remove and Prepare for Decoration',
    timeHint: '5 min (after full cool)',
    instruction:
      'Allow the cake to cool completely to room temperature (about 45–60 minutes total) before slicing or spreading frosting—any trapped warmth will melt buttercream or ganache right off the surface. For a flat bakery-style layer cake, trim a slight dome with a serrated bread knife once cool, brush lightly with milk or coffee syrup if desired, and frost using any of the three options below.',
    visualCue: 'Cake feels completely cool to the touch on the underside and slices cleanly without crumbling.',
    image: EGGLESS_CAKE_IMAGES.hero,
    imageAlt: 'Rich sliced Easy Homemade Eggless Chocolate Cake finished with silky chocolate frosting on a cake stand',
  },
];

export interface BakingTip {
  title: string;
  body: string;
}

export const EGGLESS_CAKE_TIPS: BakingTip[] = [
  {
    title: 'Weigh Flour and Cocoa Properly',
    body: 'Scooping flour straight from the jar packs up to 25% extra weight into a cup, creating a heavy, dry cake. A kitchen scale keeps every bake consistent; if using cups, fluff the flour, spoon it in, and level with a knife.',
  },
  {
    title: 'Mind the Exact Batter Consistency',
    body: 'Eggless chocolate cake batter should look thinner than traditional butter-cake batter—closer to thick pouring cream that forms a smooth ribbon. That extra hydration keeps the crumb tender without eggs.',
  },
  {
    title: 'Check Oven Temperature Separately',
    body: 'Many home ovens run 10–20°C hotter or cooler than the dial claims. An inexpensive oven thermometer placed on the middle rack helps prevent burnt rims or sunken centres.',
  },
  {
    title: 'Stop Mixing as Soon as It Is Smooth',
    body: 'Once the wet ingredients and warm water hit the flour, gently fold until unified and put the whisk down. Aggressive or prolonged beating over-develops gluten and drives out leavening bubbles.',
  },
  {
    title: 'Prevent Dryness With Oil & Yogurt',
    body: 'Neutral oil stays liquid even when chilled, unlike butter which firms up in the fridge. Combined with thick yogurt, your cake stays plush and sliceable for days.',
  },
  {
    title: 'Avoid Common Eggless Sinking Mistakes',
    body: 'A sunken centre almost always traces back to opening the oven door too early, underbaking, or using expired baking soda/powder. Keep the door closed until at least 28 minutes have passed.',
  },
  {
    title: 'Respect the Toothpick Window',
    body: 'Do not wait until the skewer looks bone-dry and dusty—carryover heat finishes baking the centre during the 15-minute pan rest. Two tiny moist crumbs mean peak fudgy tenderness.',
  },
  {
    title: 'Cool Fully Before Frosting',
    body: 'Warm cake softens buttercream and thins ganache instantly. Wait until the bottom feels cool to your palm before transferring to a serving plate and decorating.',
  },
];

export interface StorageMethod {
  id: string;
  label: string;
  durationPlain: string;
  durationPerishableFrosting: string;
  howTo: string;
}

export const EGGLESS_CAKE_STORAGE: StorageMethod[] = [
  {
    id: 'room-temp',
    label: 'Room Temperature',
    durationPlain: 'Up to 3 days',
    durationPerishableFrosting: 'Not recommended above 2 hours',
    howTo:
      'Store an unfrosted cake (or cake frosted only with a cooked sugar/ganache style safe for cool rooms) inside an airtight cake dome or tightly wrapped in food-safe wrap away from sunlight and stove heat. Keep whipped cream, milk-based, or yogurt-frosted cakes out of room temperature.',
  },
  {
    id: 'fridge',
    label: 'Refrigerator (4°C / 40°F or below)',
    durationPlain: '5–6 days',
    durationPerishableFrosting: '3–4 days',
    howTo:
      'Wrap unfrosted cake layers snugly in cling film or place in an airtight container so the fridge does not draw out moisture. For cakes frosted with whipped chocolate cream or dairy ganache, chill inside a covered cake box. Bring slices to room temperature for 15–20 minutes before serving for the softest crumb.',
  },
  {
    id: 'freezer',
    label: 'Freezer (-18°C / 0°F)',
    durationPlain: 'Up to 2–3 months',
    durationPerishableFrosting: 'Up to 1 month (best unfrosted)',
    howTo:
      'Freeze completely cooled plain cake layers or individual slices wrapped tightly in a layer of plastic wrap followed by aluminium foil, then slipped into a labelled freezer bag. Squeeze out extra air to prevent freezer burn.',
  },
];

export const EGGLESS_CAKE_THAW_AND_SAFETY = {
  thawing:
    'Transfer frozen cake layers or slices to the refrigerator overnight while still wrapped so condensation forms on the outside of the wrap rather than dampening the sponge. Unwrap before letting slices rest 20–30 minutes at room temperature.',
  frostingDistinction:
    'Plain baked cake stays stable longer at cool room temperature because baking cooks out surface moisture. However, once filled or frosted with fresh whipped cream, cream cheese, fresh fruit, or dairy-heavy ganache, treat it as a perishable chilled dessert and refrigerate promptly.',
  spoilageSigns: [
    'Visible white, green, or grey fuzzy mould spots anywhere on the crust or cut edge.',
    'Sour, fermented, or sharply off smell—especially on milk or whipped-cream frostings.',
    'Slimy, weeping, or unusually sticky surface that was not there when baked.',
    'Frosting separation, curdled texture, or stale cardboard dryness after prolonged air exposure.',
  ],
};

export interface FrostingOption {
  id: string;
  name: string;
  texture: string;
  bestFor: string;
  prepTime: string;
  ingredients: {qty: string; item: string}[];
  steps: string[];
  decoratingTip: string;
}

export const EGGLESS_CAKE_FROSTINGS: FrostingOption[] = [
  {
    id: 'buttercream',
    name: 'Classic Chocolate Buttercream',
    texture: 'Fluffy, pipeable, rich & smooth',
    bestFor: 'Birthday layer cakes, swirls, and sharp bakery edges',
    prepTime: '10 min',
    ingredients: [
      {qty: '150 g (⅔ cup)', item: 'unsalted butter, softened at room temperature'},
      {qty: '240 g (2 cups)', item: 'powdered / icing sugar, sifted'},
      {qty: '45 g (½ cup)', item: 'unsweetened cocoa powder, sifted'},
      {qty: '30–45 ml (2–3 tbsp)', item: 'whole milk or heavy cream'},
      {qty: '5 ml (1 tsp)', item: 'pure vanilla extract'},
      {qty: '⅛ tsp', item: 'fine salt'},
    ],
    steps: [
      'Beat the softened butter for 2 minutes until pale, smooth, and creamy.',
      'Add sifted cocoa powder and half the icing sugar, mixing on low first so the sugar does not cloud the air.',
      'Add the remaining icing sugar, vanilla, salt, and 2 tbsp milk. Beat on medium speed for 2–3 minutes until airy.',
      'Adjust consistency with the extra tablespoon of milk if you want softer spreading swirls, or a spoonful of icing sugar for firmer piped roses.',
    ],
    decoratingTip:
      'Apply a thin crumb coat first, chill the cake 15 minutes to lock loose crumbs in place, then glide on the final silky layer with an offset spatula.',
  },
  {
    id: 'ganache',
    name: 'Glossy Dark Chocolate Ganache',
    texture: 'Silky mirror drip when warm; fudgy glaze when set',
    bestFor: 'Minimalist pours, elegant mirror finishes, and intense cocoa flavour',
    prepTime: '12 min (+ resting)',
    ingredients: [
      {qty: '200 g (1¼ cups)', item: 'dark chocolate (55–70% cocoa), finely chopped'},
      {qty: '200 ml (¾ cup + 1 tbsp)', item: 'heavy whipping cream (35% fat)'},
      {qty: '15 g (1 tbsp)', item: 'unsalted butter (optional, for extra shine)'},
      {qty: '½ tsp', item: 'pure vanilla extract (optional)'},
    ],
    steps: [
      'Place the finely chopped dark chocolate in a heat-safe bowl.',
      'Warm the heavy cream in a saucepan over medium heat until tiny bubbles ring the edge (just below a boil).',
      'Pour the hot cream over the chocolate and wait 3 minutes untouched so the heat melts it gently.',
      'Stir slowly from the centre outward with a spatula until dark, glossy, and lump-free. Stir in butter and vanilla if using.',
      'Cool 10–15 minutes to pourable drip consistency, or chill 45 minutes and whisk lightly to spread like truffle frosting.',
    ],
    decoratingTip:
      'Spoon warm ganache gently into the centre of a chilled cake and nudge it toward the rim so glossy drips cascade naturally down the sides.',
  },
  {
    id: 'whipped',
    name: 'Light Whipped Chocolate Frosting',
    texture: 'Airy, cloud-like, lightly sweet',
    bestFor: 'Everyday tea cakes and people who prefer less sugar',
    prepTime: '8 min',
    ingredients: [
      {qty: '240 ml (1 cup)', item: 'cold heavy whipping cream (well chilled)'},
      {qty: '35 g (¼ cup + 1 tbsp)', item: 'powdered / icing sugar, sifted'},
      {qty: '25 g (¼ cup)', item: 'unsweetened cocoa powder, sifted'},
      {qty: '2.5 ml (½ tsp)', item: 'pure vanilla extract'},
    ],
    steps: [
      'Chill a metal or glass mixing bowl and beaters in the fridge for 10 minutes before starting.',
      'Add the cold cream, sifted icing sugar, cocoa powder, and vanilla extract to the chilled bowl.',
      'Whip on medium-high speed just until soft-to-medium peaks hold their curl—stop immediately before it looks grainy.',
      'Use straight away and keep the frosted cake refrigerated until ready to serve.',
    ],
    decoratingTip:
      'Spread generously in soft swoops with the back of a spoon and scatter dark chocolate curls or fresh berries over the crown right before serving.',
  },
];

export interface RecipeFaqEntry {
  question: string;
  answer: string;
}

/**
 * Owner-supplied FAQs array.
 * Leave empty or populate with owner-researched questions & answers—no invented
 * search-volume claims or fabricated user-question statistics.
 */
export const EGGLESS_CAKE_FAQS: RecipeFaqEntry[] = [];

/**
 * Valid existing CRAVE & COOK recipe slugs for the Related Recipes section.
 */
export const RELATED_RECIPE_SLUGS: string[] = [
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
  'no-bake-chocolate-biscuit-cake',
  'velvety-red-velvet-cake',
  'classic-vanilla-celebration-cake',
  'chewy-walnut-chocolate-brownies',
];

export interface CalculatedNutritionTotals {
  servings: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

/**
 * Calculates ingredient-derived per-serving nutrition estimates for the base
 * un-frosted cake scaled evenly across `servings` (1–50).
 */
export function calculateEgglessCakeNutrition(servings: number): CalculatedNutritionTotals {
  const safeServings = Math.max(1, Math.min(50, Math.round(servings) || EGGLESS_CAKE_META.baseServings));
  const totals = EGGLESS_CAKE_INGREDIENTS.reduce(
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

  return {
    servings: safeServings,
    calories: Math.round(totals.calories / safeServings),
    proteinG: Number((totals.proteinG / safeServings).toFixed(1)),
    carbsG: Number((totals.carbsG / safeServings).toFixed(1)),
    fatG: Number((totals.fatG / safeServings).toFixed(1)),
    saturatedFatG: Number((totals.saturatedFatG / safeServings).toFixed(1)),
    sugarG: Number((totals.sugarG / safeServings).toFixed(1)),
    fibreG: Number((totals.fibreG / safeServings).toFixed(1)),
    sodiumMg: Math.round(totals.sodiumMg / safeServings),
  };
}

export function formatScaledQuantity(value: number): string {
  if (!Number.isFinite(value)) return '0';
  if (Math.abs(value - Math.round(value)) < 0.05) {
    return String(Math.round(value));
  }
  if (value < 10) {
    return value.toFixed(1).replace(/\.0$/, '');
  }
  return String(Math.round(value));
}

export function formatCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const remainder = cups - whole;
  const fractions: {val: number; label: string}[] = [
    {val: 0, label: ''},
    {val: 0.125, label: '⅛'},
    {val: 0.25, label: '¼'},
    {val: 0.333, label: '⅓'},
    {val: 0.5, label: '½'},
    {val: 0.667, label: '⅔'},
    {val: 0.75, label: '¾'},
    {val: 1, label: ''},
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const f of fractions) {
    const diff = Math.abs(remainder - f.val);
    if (diff < minDiff) {
      minDiff = diff;
      best = f;
    }
  }
  const adjWhole = best.val === 1 ? whole + 1 : whole;
  if (adjWhole === 0 && !best.label) {
    return `${(cups * 16).toFixed(1).replace(/\.0$/, '')} tbsp`;
  }
  const parts = [adjWhole > 0 ? String(adjWhole) : '', best.label].filter(Boolean).join(' ');
  const isSingular = adjWhole === 1 && !best.label;
  return `${parts} ${isSingular ? 'cup' : 'cups'}`;
}
