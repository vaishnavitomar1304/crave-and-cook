export const LAVA_CAKE_SLUG = 'easy-homemade-chocolate-lava-cake';
export const LAVA_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-chocolate-lava-cake';

export const LAVA_CAKE_IMAGES = {
  hero: '/src/assets/images/lava_cake_hero_1798047698042.jpg',
  ingredients: '/src/assets/images/lava_cake_ingredients_1798047698066.jpg',
  meltChoc: '/src/assets/images/lava_cake_melt_choc_1798047700429.jpg',
  whiskEggs: '/src/assets/images/lava_cake_whisk_eggs_1798047700869.jpg',
  foldBatter: '/src/assets/images/lava_step_fold_batter_1798048247035.jpg',
  fillRamekins: '/src/assets/images/lava_cake_fill_ramekins_1798047698985.jpg',
  bakeOven: '/src/assets/images/lava_step_bake_oven_1798048248901.jpg',
  invertUnmould: '/src/assets/images/lava_step_invert_unmould_1798048248179.jpg',
  bakedCut: '/src/assets/images/lava_cake_baked_cut_1798047702484.jpg',
} as const;

export const LAVA_CAKE_META = {
  title: 'Easy Homemade Chocolate Lava Cake – Gooey, Rich & Delicious',
  seoTitle: 'Easy Homemade Chocolate Lava Cake – Gooey, Rich & Delicious',
  metaDescription:
    'Bake foolproof Easy Homemade Chocolate Lava Cakes from scratch in under 25 minutes—tender dark chocolate outer walls wrapping a warm, flowing molten centre. Includes 1–20 serving calculator, grams-to-cups converter, USDA-derived nutrition estimates, storage guide, and FAQs.',
  shortSummary:
    'Restaurant-style individual molten chocolate cakes baked in 6 oz ramekins—soft, delicate outer edges giving way to a warm, glossy, genuinely flowing dark chocolate centre the moment your spoon breaks in.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategorySlug: 'chocolate-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Creator, CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-23',
  lastUpdated: '2026-12-23',
  baseServings: 4,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 12,
  cookMinutes: 12,
  totalMinutes: 24,
  ovenTempCelsius: 220,
  ovenTempFahrenheit: 425,
  panSize: 'Four 6 oz (175 ml) fluted ceramic ramekins',
  difficulty: 'Easy',
  keywords:
    'Easy Homemade Chocolate Lava Cake, Chocolate Lava Cake Recipe, Homemade Chocolate Lava Cake, Easy Chocolate Lava Cake Recipe, Molten Chocolate Lava Cake, Gooey Chocolate Lava Cake, Chocolate Lava Cake from Scratch, Rich Chocolate Lava Cake, Individual Chocolate Lava Cakes, Chocolate Cake with Molten Centre',
  tags: ['Individual Dessert', 'Molten Centre', 'Vegetarian', 'Quick Bake'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const LAVA_CAKE_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface NutritionPer100g {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export type LavaIngredientGroup =
  | 'Chocolate Lava Cake Batter'
  | 'Ramekin Prep'
  | 'Optional Serving Toppings';

export interface LavaCakeIngredient {
  id: string;
  group: LavaIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  metricGrams: number;
  altMeasure: string;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionPer100g;
}

/**
 * Classic foolproof French moelleux au chocolat ratio for 4 individual 6 oz (175 ml) ramekins.
 * High heat (220°C / 425°F for 11–13 min) sets delicate outer walls while preserving a
 * luxuriously flowing molten dark chocolate centre with no separate ganache core needed.
 */
export const LAVA_CAKE_INGREDIENTS: LavaCakeIngredient[] = [
  // Batter
  {
    id: 'lava-chocolate',
    group: 'Chocolate Lava Cake Batter',
    name: 'Dark bittersweet chocolate (60–70% cacao, finely chopped)',
    amount: 170,
    unit: 'g',
    metricGrams: 170,
    altMeasure: '1 cup chopped',
    notes: 'Use high-quality baking bars rather than chips for the smoothest molten flow',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'lava-butter',
    group: 'Chocolate Lava Cake Batter',
    name: 'Unsalted butter (cubed)',
    amount: 113,
    unit: 'g',
    metricGrams: 113,
    altMeasure: '½ cup (1 stick)',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'lava-whole-eggs',
    group: 'Chocolate Lava Cake Batter',
    name: 'Large whole eggs (room temperature)',
    amount: 2,
    unit: 'eggs',
    metricGrams: 100,
    altMeasure: '100 g edible weight',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5, saturatedFatG: 3.1, sugarG: 0.4, fibreG: 0, sodiumMg: 142},
  },
  {
    id: 'lava-egg-yolks',
    group: 'Chocolate Lava Cake Batter',
    name: 'Large egg yolks (room temperature)',
    amount: 2,
    unit: 'yolks',
    metricGrams: 34,
    altMeasure: '34 g edible weight',
    notes: 'Extra yolks create the silky custard-like molten interior',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 322, proteinG: 15.9, carbsG: 3.6, fatG: 26.5, saturatedFatG: 9.6, sugarG: 0.6, fibreG: 0, sodiumMg: 48},
  },
  {
    id: 'lava-sugar',
    group: 'Chocolate Lava Cake Batter',
    name: 'Powdered (icing) sugar (sifted)',
    amount: 100,
    unit: 'g',
    metricGrams: 100,
    altMeasure: '¾ cup + 2 tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'lava-flour',
    group: 'Chocolate Lava Cake Batter',
    name: 'All-purpose flour (spooned & levelled)',
    amount: 60,
    unit: 'g',
    metricGrams: 60,
    altMeasure: '½ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 364, proteinG: 10.3, carbsG: 76.3, fatG: 1.0, saturatedFatG: 0.2, sugarG: 0.3, fibreG: 2.7, sodiumMg: 2},
  },
  {
    id: 'lava-cocoa',
    group: 'Chocolate Lava Cake Batter',
    name: 'Unsweetened Dutch-process cocoa powder (sifted)',
    amount: 10,
    unit: 'g',
    metricGrams: 10,
    altMeasure: '1½ tbsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'lava-vanilla',
    group: 'Chocolate Lava Cake Batter',
    name: 'Pure vanilla extract',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },
  {
    id: 'lava-salt',
    group: 'Chocolate Lava Cake Batter',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 1.5,
    altMeasure: '1.5 g pinch',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },
  {
    id: 'lava-espresso',
    group: 'Chocolate Lava Cake Batter',
    name: 'Instant espresso powder (optional)',
    amount: 0.25,
    unit: 'tsp',
    metricGrams: 0.5,
    altMeasure: 'pinch',
    notes: 'Sharpens dark chocolate depth without coffee flavour',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 353, proteinG: 12.2, carbsG: 75.4, fatG: 0.5, saturatedFatG: 0.2, sugarG: 0, fibreG: 0, sodiumMg: 37},
  },

  // Ramekin Prep
  {
    id: 'prep-butter',
    group: 'Ramekin Prep',
    name: 'Softened butter for greasing ramekins',
    amount: 8,
    unit: 'g',
    metricGrams: 8,
    altMeasure: '~2 tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'prep-cocoa',
    group: 'Ramekin Prep',
    name: 'Cocoa powder for dusting ramekins',
    amount: 8,
    unit: 'g',
    metricGrams: 8,
    altMeasure: '~1 tbsp',
    notes: 'Prevents sticking without leaving white flour patches',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },

  // Optional Serving Toppings
  {
    id: 'topping-sugar',
    group: 'Optional Serving Toppings',
    name: 'Powdered sugar for light dusting',
    amount: 8,
    unit: 'g',
    metricGrams: 8,
    altMeasure: '~1 tbsp (optional)',
    notes: 'Excluded from base nutrition calculation below',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 389, proteinG: 0, carbsG: 99.8, fatG: 0, saturatedFatG: 0, sugarG: 97.8, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'topping-berries',
    group: 'Optional Serving Toppings',
    name: 'Fresh raspberries & mint leaves',
    amount: 30,
    unit: 'g',
    metricGrams: 30,
    altMeasure: '8 berries (optional)',
    notes: 'Excluded from base nutrition calculation below',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 52, proteinG: 1.2, carbsG: 11.9, fatG: 0.7, saturatedFatG: 0, sugarG: 4.4, fibreG: 6.5, sodiumMg: 1},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const LAVA_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'dark-choc', label: 'Chopped dark chocolate', gramsPerCup: 170, defaultGrams: 170, note: 'Finely chopped 60–70% bar'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 113, note: '1 stick = 113.5 g = ½ cup'},
  {id: 'powdered-sugar', label: 'Powdered (icing) sugar', gramsPerCup: 120, defaultGrams: 100, note: 'Unsifted; fluff lightly first'},
  {id: 'granulated-sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 100, note: 'Optional substitute for powdered'},
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 60, note: 'Spooned lightly and levelled'},
  {id: 'cocoa', label: 'Unsweetened cocoa powder', gramsPerCup: 85, defaultGrams: 10, note: 'Sifted before measuring'},
  {id: 'heavy-cream', label: 'Heavy whipping cream', gramsPerCup: 238, defaultGrams: 60, note: 'For optional whipped topping'},
  {id: 'milk', label: 'Whole milk', gramsPerCup: 245, defaultGrams: 120, note: 'Liquid density ~1.02 g/ml'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'scale' | 'bowl' | 'utensils' | 'sparkles';
}

export const LAVA_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Oven (220°C / 425°F)',
    detail: 'High heat sets tender cake edges quickly while keeping the centre molten.',
    iconKey: 'flame',
  },
  {
    name: 'Four 6 oz (175 ml) Ramekins',
    detail: 'Fluted ceramic oven-safe ramekins ensure even conduction and effortless unmoulding.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Precision matters most with flour (60 g)—too much flour stops the molten flow.',
    iconKey: 'scale',
  },
  {
    name: 'Heatproof Bowl & Small Saucepan',
    detail: 'For gentle double-boiler (bain-marie) melting so dark chocolate never scorches.',
    iconKey: 'utensils',
  },
  {
    name: 'Mixing Bowl, Whisk & Spatula',
    detail: 'Whisk eggs/sugar airy, then gently fold in melted chocolate and sifted flour.',
    iconKey: 'bowl',
  },
  {
    name: 'Rimmed Baking Tray & Kitchen Towel',
    detail: 'Makes sliding hot ramekins in/out of the oven safe and inverting cleanly effortless.',
    iconKey: 'sparkles',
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

export const LAVA_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Prep Oven, Ingredients & Fluted Ramekins',
    instruction:
      'Preheat your oven to 220°C (425°F) with the rack in the centre. Measure out all ingredients at room temperature. Brush the insides of four 6 oz (175 ml) fluted ceramic ramekins generously with softened butter using upward strokes, then dust lightly with cocoa powder and tap out any excess. Arrange the prepared ramekins on a rimmed baking tray.',
    durationHint: '5 min',
    image: LAVA_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of Chocolate Lava Cake ingredients including chopped dark chocolate, butter cubes, whole eggs, extra yolks, powdered sugar, flour, cocoa powder, vanilla, salt, espresso powder, and four fluted white ramekins',
    imageCaption: 'Every ingredient measured and four fluted 6 oz ramekins ready on white marble.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Melt Chocolate',
    title: 'Gently Melt Dark Chocolate & Butter Together',
    instruction:
      'Place finely chopped dark bittersweet chocolate (170 g) and cubed unsalted butter (113 g) in a heatproof glass bowl set over a small saucepan holding 2–3 cm of barely simmering water (bain-marie—do not let the bowl touch the water). Stir gently with a silicone spatula until completely melted, velvety, and glossy. Remove from heat and cool 2–3 minutes so it feels warm, not piping hot.',
    durationHint: '4 min',
    tip: 'If using a microwave instead, heat in 20-second bursts at 50% power, stirring well after every interval to prevent scorching.',
    image: LAVA_CAKE_IMAGES.meltChoc,
    imageAlt:
      'Melting chopped dark bittersweet chocolate and cubed unsalted butter in a clear glass bowl over a simmering saucepan stirred with a grey silicone spatula',
    imageCaption: 'Melting chocolate and butter gently over simmering water until mirror-glossy.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Whisk Eggs',
    title: 'Whisk Whole Eggs, Extra Yolks & Powdered Sugar',
    instruction:
      'In a large clear mixing bowl, combine the room-temperature whole eggs (2), extra egg yolks (2), sifted powdered sugar (100 g), pure vanilla extract (1 tsp), fine sea salt (¼ tsp), and optional instant espresso pinch. Whisk briskly by hand for 1–2 minutes until pale golden, airy, glossy, and gently thickened.',
    durationHint: '2 min',
    image: LAVA_CAKE_IMAGES.whiskEggs,
    imageAlt:
      'Whisking whole eggs, egg yolks, and powdered sugar in a clear glass mixing bowl until pale golden, glossy, and lightly thickened',
    imageCaption: 'Whisking eggs, yolks, and powdered sugar until pale and silky.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Fold Batter',
    title: 'Fold in Warm Melted Chocolate & Dry Ingredients',
    instruction:
      'Pour the warm glossy melted chocolate-butter mixture gently into the whisked eggs and fold with a silicone spatula until streaked smoothly. Sift the all-purpose flour (60 g) and unsweetened cocoa powder (10 g) directly over the top, then fold gently just until no dry flour pockets remain. Stop mixing immediately—the batter should look thick, satin-smooth, and ribbony.',
    durationHint: '2 min',
    tip: 'Do not overmix once flour enters; gentle folding keeps the exterior walls impossibly tender and airy.',
    image: LAVA_CAKE_IMAGES.foldBatter,
    imageAlt:
      'Gently folding warm glossy melted dark chocolate and sifted flour-cocoa mixture into pale whisked eggs in a clear glass bowl using a wooden-handled grey silicone spatula beside a fine-mesh sieve',
    imageCaption: 'Folding warm melted chocolate and sifted dry ingredients gently until satin-smooth and ribbony.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Fill Ramekins',
    title: 'Pour Batter Evenly Into Prepared Ramekins',
    instruction:
      'Transfer the glossy batter to a spouted jug or ladle and divide evenly among the four buttered, cocoa-dusted ramekins, filling each about ¾ full. Wipe any stray rim drips clean with a damp paper towel so the cakes rise straight and release cleanly.',
    durationHint: '2 min',
    image: LAVA_CAKE_IMAGES.fillRamekins,
    imageAlt:
      'Pouring silky dark chocolate lava cake batter from a clear spouted glass jug into four buttered cocoa-dusted fluted white ceramic ramekins on a dark baking tray',
    imageCaption: 'Filling four greased, cocoa-dusted 6 oz ramekins about three-quarters full.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Bake',
    title: 'Bake at High Heat Until Edges Set & Centres Jiggle',
    instruction:
      'Slide the baking tray onto the centre rack of the preheated 220°C (425°F) oven and bake for 11–13 minutes. Pull the tray out the exact moment the outer 1 cm rim looks puffed, matte, and firmly set while the very centre still looks slightly soft and gives a subtle jiggle when nudged gently.',
    durationHint: '11–13 min',
    tip: 'Start checking at 10½ minutes! Every oven runs differently, and 90 extra seconds turns molten lava into ordinary brownie cake.',
    image: LAVA_CAKE_IMAGES.bakeOven,
    imageAlt:
      'Four white fluted ceramic 6 oz ramekins of chocolate lava cake baking on a dark rimmed tray inside an open oven, edges puffed and matte with soft glossy jiggling centres',
    imageCaption: 'Checking the tray at 11–13 minutes: edges puffed and set, centres still softly glossy.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Rest & Unmould',
    title: 'Rest 1 Minute, Then Carefully Invert & Release',
    instruction:
      'Let the baked ramekins rest on the counter for 1 full minute (not longer—they continue setting from residual heat). Slide a small thin offset knife gently around the top 1 cm edge only if clinging. Hold a warm dessert plate firmly over the top of a ramekin, protect your hands with a folded kitchen towel, invert smoothly in one confident motion, wait 5 seconds, and lift the ramekin straight up.',
    durationHint: '2 min',
    image: LAVA_CAKE_IMAGES.invertUnmould,
    imageAlt:
      'Baker holding a warm white fluted ceramic 6 oz ramekin wrapped in a grey-beige linen kitchen towel and lifting it straight up to reveal a steaming freshly unmoulded chocolate lava cake on a white plate beside a small offset knife',
    imageCaption: 'Resting 1 minute and lifting the warm ramekin straight up for a clean, intact release.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Cut & Serve',
    title: 'Dust, Break Open & Serve Immediately While Warm',
    instruction:
      'Optionally dust lightly with powdered sugar and add fresh raspberries or a tiny mint sprig. Break right through the tender outer wall with a spoon or fork to release the warm, glossy, flowing molten dark chocolate centre straight onto the plate. Enjoy immediately while piping warm!',
    durationHint: 'Serve warm',
    image: LAVA_CAKE_IMAGES.bakedCut,
    imageAlt:
      'Close-up freshly unmoulded Chocolate Lava Cake cut open on a white ceramic plate with a silver fork revealing soft baked cake walls and a thick glossy pool of flowing molten dark chocolate',
    imageCaption: 'Tender baked outer walls contrasting with a lush, warm, flowing molten dark chocolate centre.',
  },
];

export const LAVA_CAKE_FILLING_GUIDE = {
  title: 'Understanding the Molten Centre & Finishing Touches',
  summary:
    'Unlike a chocolate cupcake filled with truffle sauce, authentic French-style lava cake creates its flowing molten core naturally through exact batter ratios and brief high-heat baking—zero separate ganache needed.',
  columns: [
    {
      heading: 'How to Guarantee a Flowing Centre',
      points: [
        'Use real 60–70% dark chocolate bars (never stabilizer-heavy baking chips) for a smooth, silky flow.',
        'Weigh flour accurately (60 g for 4 ramekins)—even 2 extra tablespoons turns the lava core cakey.',
        'Bake hot at 220°C (425°F) and pull when the outer edge is set and the middle still gently jiggles.',
        'Serve within 2 minutes of unmoulding so residual heat does not solidify the liquid centre.',
      ],
    },
    {
      heading: 'Optional Serving Toppings',
      points: [
        'Light dusting of fine powdered (icing) sugar applied through a small tea strainer.',
        'Fresh tart raspberries, sliced strawberries, or orange zest to cut through dark richness.',
        'One small scoop of cold vanilla bean ice cream or softly whipped unsweetened cream.',
        'Pinch of flaky sea salt over the top rim for a dramatic sweet-salted finish.',
      ],
    },
  ],
};

export const LAVA_CAKE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Choose Real 60–70% Dark Chocolate Bars',
    detail:
      'Baking bars melt thinner and glossier than chocolate chips, producing a true velvety molten ribbon inside the cake.',
  },
  {
    title: 'Brush Butter Upward Inside Ramekins',
    detail:
      'Brushing softened butter vertically upward helps the batter climb straight up the fluted walls without clinging or tearing during unmoulding.',
  },
  {
    title: 'Watch the Clock Closely at 11 Minutes',
    detail:
      'Oven calibration differs widely. Pull the tray as soon as the sides feel firm and the middle dips slightly with a soft jiggle.',
  },
  {
    title: 'Prep Ahead & Bake Fresh for Guests',
    detail:
      'You can fill the ramekins hours ahead, cover, and refrigerate up to 24 hours—just add 1–2 extra minutes of baking straight from the fridge.',
  },
];

export const LAVA_CAKE_STORAGE_NOTE =
  'Best Eaten Warm: Chocolate lava cakes shine immediately out of the oven. Unbaked filled ramekins refrigerate safely up to 24 hours (contains raw eggs), while leftover baked cakes should be refrigerated within 2 hours of cooling.';

export const LAVA_CAKE_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Unbaked (Fridge)',
    duration: 'Up to 24 hours',
    detail:
      'Cover buttered, batter-filled ramekins tightly with plastic wrap and chill. Bake straight from cold, adding 1–2 extra minutes.',
  },
  {
    method: 'Baked (Fridge)',
    duration: 'Up to 2 days',
    detail:
      'Store cooled baked cakes covered in an airtight container; note the interior sets softly into rich chocolate fondant when chilled.',
  },
  {
    method: 'Reheating',
    duration: '15–20 sec microwave',
    detail:
      'Warm an individual refrigerated cake gently in 10-second bursts to soften the centre back into a warm fudgy spoonful (do not overheat).',
  },
  {
    method: 'Freezer (Unbaked)',
    duration: 'Up to 1 month',
    detail:
      'Wrap filled ramekins tightly in plastic wrap plus foil; bake directly from frozen at 220°C (425°F) adding 4–5 extra minutes.',
  },
];

export const LAVA_CAKE_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'Why didn’t the centre of my chocolate lava cake stay molten?',
    answer:
      'Almost always slight overbaking or too much flour. Start checking at 10½ minutes—pull the ramekins when the outer 1 cm edge looks firmly set and the very centre still looks slightly soft and jiggles gently. Weighing flour (60 g for 4 cakes) prevents a cakey core.',
  },
  {
    question: 'Can I make chocolate lava cake batter ahead of time?',
    answer:
      'Yes! Divide the batter into prepared ramekins, cover tightly with plastic wrap, and refrigerate for up to 24 hours (or freeze up to 1 month). Bake straight from chilled by adding 1–2 extra minutes, or from frozen by adding 4–5 extra minutes.',
  },
  {
    question: 'What kind of chocolate works best for lava cake?',
    answer:
      'Good-quality 60–70% dark bittersweet baking chocolate bars give the deepest flavour and silkiest molten flow. Avoid standard chocolate chips when possible—they contain added stabilizers designed to hold their shape rather than melt fluidly.',
  },
  {
    question: 'Do I have to unmould chocolate lava cakes onto plates?',
    answer:
      'No—unmoulding onto warm plates gives the dramatic flowing lava pool, but if you are short on time or serving straight out of the oven, you can eat them directly from the fluted ceramic ramekins dusted with powdered sugar.',
  },
  {
    question: 'Why do lava cakes use both whole eggs and extra egg yolks?',
    answer:
      'Whole eggs provide structure for the delicate baked outer cake ring, while extra yolks add pure richness and prevent the warm interior from setting into a dry sponge—creating that signature glossy custard-like molten flow.',
  },
];

export const LAVA_RELATED_RECIPES: Array<{
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
  badge: string;
}> = [
  {
    title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
    to: '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe',
    image: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
    imageAlt: 'Three-layer Triple Chocolate Cake showing dark sponge, milk chocolate frosting, and white chocolate ganache drip',
    summary:
      'Real dark, milk, and white chocolate combined across three lush layers with 12 unique photos and interactive calculators.',
    prepMinutes: 35,
    cookMinutes: 28,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
    to: '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake',
    image: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
    imageAlt: 'Three-layer Best Chocolate Fudge Cake topped with glossy dark ganache and curls',
    summary:
      'Ultra-moist dark chocolate fudge layers coated in velvety fudge frosting and glossy 1:1 dark chocolate ganache.',
    prepMinutes: 30,
    cookMinutes: 28,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'German Chocolate Cake Recipe – Moist Chocolate Cake with Coconut Pecan Frosting',
    to: '/recipes/category/cakes-baking/chocolate-cakes/german-chocolate-cake',
    image: '/src/assets/images/german_choc_cake_hero_1798030087033.jpg',
    imageAlt: 'Three-layer homemade German Chocolate Cake topped with golden coconut-pecan frosting',
    summary:
      'Classic American chocolate layers filled and topped with cooked golden coconut-pecan frosting.',
    prepMinutes: 30,
    cookMinutes: 32,
    badge: 'Chocolate Cakes',
  },
];

export const LAVA_RELATED_RECIPE_SLUGS: string[] = [
  'chewy-walnut-chocolate-brownies',
  'classic-black-forest-cake',
  'classic-baked-vanilla-cheesecake',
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

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateLavaCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    LAVA_CAKE_META.minServings,
    Math.min(
      LAVA_CAKE_META.maxServings,
      Math.round(servings) || LAVA_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / LAVA_CAKE_META.baseServings;

  const baseTotals = LAVA_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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

  const perServing: NutritionMetrics = {
    calories: Math.round(baseTotals.calories / LAVA_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / LAVA_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / LAVA_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / LAVA_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / LAVA_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / LAVA_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / LAVA_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / LAVA_CAKE_META.baseServings),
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

  return {
    servings: safeServings,
    perServing,
    batchTotal,
  };
}

export function formatLavaScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatLavaCupFraction(cups: number): string {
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
