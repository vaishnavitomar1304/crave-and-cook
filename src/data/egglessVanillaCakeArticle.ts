export const EGGLESS_VANILLA_SLUG = 'eggless-vanilla-cake-recipe';
export const EGGLESS_VANILLA_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe';

export const EGGLESS_VANILLA_IMAGES = {
  hero: '/src/assets/images/eggless-vanilla-cake-hero.jpg',
  preparePan: '/src/assets/images/eggless-vanilla-cake-step-01-prepare-pan.jpg',
  ingredients: '/src/assets/images/eggless-vanilla-cake-step-02-ingredients.jpg',
  yogurtMilk: '/src/assets/images/eggless-vanilla-cake-step-03-yogurt-milk.jpg',
  oilVanilla: '/src/assets/images/eggless-vanilla-cake-step-04-oil-vanilla.jpg',
  pourBatter: '/src/assets/images/eggless-vanilla-cake-step-06-pour-batter.jpg',
  bakingOven: '/src/assets/images/eggless-vanilla-cake-step-07-baking-oven.jpg',
  toothpickTest: '/src/assets/images/eggless-vanilla-cake-step-08-toothpick-test.jpg',
  coolingRack: '/src/assets/images/eggless-vanilla-cake-step-09-cooling-rack.jpg',
  slicingCake: '/src/assets/images/eggless-vanilla-cake-step-10-slicing-cake.jpg',
} as const;

export const EGGLESS_VANILLA_META = {
  title: 'Easy Eggless Vanilla Cake Recipe (Soft, Moist & Fluffy)',
  seoTitle: 'Easy Eggless Vanilla Cake Recipe – Soft, Moist & Fluffy',
  metaDescription:
    'Make a soft, moist and fluffy eggless vanilla cake at home with this easy recipe using oil, yogurt and simple pantry ingredients. Includes step-by-step photos, measurements and helpful baking tips.',
  shortSummary:
    'A soft, moist, and fluffy homemade eggless vanilla cake made with neutral vegetable oil, plain yogurt, acidified milk, and pure vanilla extract for a tender, airy sponge crumb—no eggs and no electric mixer required.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Vanilla and Sponge Cakes',
  subcategorySlug: 'vanilla-and-sponge-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor, CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 15,
  cookMinutes: 36,
  coolMinutes: 55,
  totalActiveMinutes: 15,
  totalMinutes: 106,
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan (2 inches / 5 cm deep)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'International Home Baking',
  dietaryLabel: 'Egg-Free · Vegetarian (Contains Dairy & Wheat — Not Vegan)',
  tags: [
    'Eggless Vanilla Cake',
    'Made with Oil',
    'Soft & Fluffy',
    'No Mixer Needed',
    'Unfrosted or Frosted',
  ],
  keywords: [
    'eggless vanilla cake recipe',
    'simple eggless vanilla cake recipe',
    'moist eggless vanilla cake',
    'soft eggless vanilla cake',
    'eggless vanilla sponge cake recipe',
    'eggless vanilla cake recipe with oil',
    'homemade eggless vanilla cake',
    'easy eggless cake recipe',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_VANILLA_QUICK_JUMP: QuickJumpItem[] = [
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

export type EgglessVanillaIngredientGroup = 'Dry Ingredients' | 'Wet Ingredients';

export interface EgglessVanillaIngredient {
  id: string;
  group: EgglessVanillaIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const EGGLESS_VANILLA_INGREDIENTS: EgglessVanillaIngredient[] = [
  {
    id: 'evc-flour',
    group: 'Dry Ingredients',
    name: 'All-purpose flour / plain flour / maida (spooned and levelled)',
    amount: 250,
    unit: 'g',
    altMeasure: '2 cups',
    metricGrams: 250,
    notes: 'Weigh or spoon lightly into cups before levelling—packed flour makes eggless cakes dense.',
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
    id: 'evc-sugar',
    group: 'Dry Ingredients',
    name: 'Granulated white sugar (or caster sugar)',
    amount: 180,
    unit: 'g',
    altMeasure: '¾ cup + 2 tbsp',
    metricGrams: 180,
    notes: 'Dissolves cleanly into plain yogurt for tender sweetness and a light golden crust.',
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
    id: 'evc-baking-powder',
    group: 'Dry Ingredients',
    name: 'Baking powder (fresh, double-acting)',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '6 g',
    metricGrams: 6,
    notes: 'Provides steady vertical rise throughout baking without eggs.',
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
    id: 'evc-baking-soda',
    group: 'Dry Ingredients',
    name: 'Baking soda (bicarbonate of soda, fresh)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2.5 g',
    metricGrams: 2.5,
    notes: 'Reacts immediately with yogurt and vinegar/lemon juice to create fine, airy sponge bubbles.',
    includeInBaseNutrition: true,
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
    id: 'evc-salt',
    group: 'Dry Ingredients',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.5 g',
    metricGrams: 1.5,
    notes: 'Balances sweetness and sharpens the warm vanilla aroma.',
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
    id: 'evc-yogurt',
    group: 'Wet Ingredients',
    name: 'Plain unsweetened yogurt or curd (room temperature, whole-milk)',
    amount: 120,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 120,
    notes: 'Replaces egg moisture and protein while supplying natural lactic acid to tenderise gluten.',
    includeInBaseNutrition: true,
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
    id: 'evc-milk',
    group: 'Wet Ingredients',
    name: 'Whole milk (room temperature, approx.)',
    amount: 180,
    unit: 'ml',
    altMeasure: '¾ cup (185 g)',
    metricGrams: 185,
    notes: 'Adjust by 1–2 tbsp only if your flour absorbs more liquid; batter should fall in a smooth ribbon.',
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
    id: 'evc-oil',
    group: 'Wet Ingredients',
    name: 'Neutral vegetable oil (sunflower, canola, or light vegetable)',
    amount: 120,
    unit: 'ml',
    altMeasure: '½ cup (110 g)',
    metricGrams: 110,
    notes: 'Stays liquid at room temperature so the egg-free crumb stays soft and moist even the next day.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 884,
      proteinG: 0,
      carbsG: 0,
      fatG: 100,
      saturatedFatG: 11.5,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'evc-vanilla',
    group: 'Wet Ingredients',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Gives clean, fragrant bakery vanilla flavour without artificial aftertaste.',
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
    id: 'evc-vinegar',
    group: 'Wet Ingredients',
    name: 'White vinegar (or fresh lemon juice)',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '15 ml',
    metricGrams: 15,
    notes: 'Curdles the milk slightly and reacts with baking soda for maximum fluffy lift; completely tasteless once baked.',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 18,
      proteinG: 0,
      carbsG: 0.04,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0.04,
      fibreG: 0,
      sodiumMg: 2,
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

export const EGGLESS_VANILLA_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose / Plain Flour (Maida)',
    gramsPerCup: 125,
    defaultGrams: 250,
    note: '250 g equals 2 standard 240 ml US cups when spooned lightly and levelled.',
  },
  {
    id: 'sugar',
    label: 'Granulated / Caster Sugar',
    gramsPerCup: 200,
    defaultGrams: 180,
    note: '180 g granulated sugar equals approx. ¾ US cup + 2 tablespoons.',
  },
  {
    id: 'yogurt',
    label: 'Plain Unsweetened Yogurt / Curd',
    gramsPerCup: 240,
    defaultGrams: 120,
    note: '120 g plain whole-milk yogurt measures ½ standard US cup.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 185,
    note: '180 ml whole milk equals ¾ US cup (~185 g).',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 110,
    note: 'Oil is lighter than water: 120 ml (½ US cup) weighs roughly 110 g.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (for optional frosting)',
    gramsPerCup: 120,
    defaultGrams: 240,
    note: '240 g sifted icing sugar equals approx. 2 US cups for buttercream or glaze.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const EGGLESS_VANILLA_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Preheated Oven',
    detail: '175°C conventional / 160°C fan / 350°F, centre rack.',
    iconKey: 'flame',
  },
  {
    name: '8-Inch (20 cm) Round Cake Pan',
    detail: 'Light-coloured metal pan (2 inches deep), greased and lined on the bottom with parchment.',
    iconKey: 'circle',
  },
  {
    name: 'Digital Scale or Measuring Cups & Spoons',
    detail: 'Accurate flour, yogurt, oil, and raising-agent ratios keep eggless cakes airy.',
    iconKey: 'scale',
  },
  {
    name: 'Two Mixing Bowls & Fine-Mesh Sieve',
    detail: 'One bowl for sifted dry ingredients, one large bowl for whisking the wet mix.',
    iconKey: 'bowl',
  },
  {
    name: 'Balloon Whisk & Silicone Spatula',
    detail: 'No electric mixer required—a hand whisk emulsifies oil and folds batter gently.',
    iconKey: 'utensils',
  },
  {
    name: 'Wooden Toothpick & Wire Cooling Rack',
    detail: 'Tests centre doneness cleanly and cools the baked sponge without trapped steam.',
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

export const EGGLESS_VANILLA_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep Oven & Pan',
    title: 'Preheat the Oven and Grease & Parchment-Line an 8-Inch Round Pan',
    instruction:
      'Position an oven rack in the centre and preheat to 175°C conventional (160°C fan / 350°F). Lightly brush the bottom and sides of an 8-inch (20 cm) round metal cake pan with neutral oil, line the bottom with a snug circle of baking parchment, and lightly dust the sides with a teaspoon of flour (tapping out any excess) so the tender eggless sponge releases effortlessly.',
    durationHint: '3 min',
    tip: 'Always let the oven preheat fully for at least 12–15 minutes before baking—eggless batters rely on immediate heat to activate baking powder and baking soda.',
    image: EGGLESS_VANILLA_IMAGES.preparePan,
    imageAlt:
      'Home baker in a soft sage-green linen apron pressing a neatly cut white round parchment circle into the bottom of a lightly oiled 8-inch silver round cake pan beside oil with a pastry brush, scissors, flour spoon, and a warmly glowing preheated oven behind',
    imageCaption: 'Lightly oil the 8-inch round pan, press in a parchment circle, and let the oven fully preheat to 175°C (350°F).',
  },
  {
    stepNumber: 2,
    stageLabel: 'Measure & Sift Dry Mix',
    title: 'Measure Room-Temperature Ingredients and Sift the Dry Ingredients Together',
    instruction:
      'Bring plain unsweetened yogurt (120 g) and whole milk (180 ml) to room temperature so the oil emulsifies smoothly. Measure granulated sugar (180 g), neutral vegetable oil (120 ml), pure vanilla extract (2 tsp), and white vinegar or fresh lemon juice (1 tbsp). Place a fine-mesh sieve over a medium mixing bowl and sift together all-purpose flour (250 g), baking powder (1½ tsp), baking soda (½ tsp), and fine sea salt (¼ tsp), then whisk lightly to aerate.',
    durationHint: '4 min',
    tip: 'Sifting distributes baking powder and baking soda evenly through every gram of flour so your cake rises level with zero bitter soda pockets.',
    image: EGGLESS_VANILLA_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of all Eggless Vanilla Cake ingredients arranged on pale limestone around a parchment-lined 8-inch round cake pan including flour with fine sieve, sugar, baking powder, baking soda, salt, plain yogurt, milk pitcher, neutral vegetable oil jug, vanilla extract bottle, and white vinegar',
    imageCaption: 'Gather room-temperature dairy, neutral oil, vinegar, and sifted dry ingredients before mixing.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Yogurt, Sugar & Acidified Milk',
    title: 'Prepare the Acidified Milk and Whisk Plain Yogurt with Sugar',
    instruction:
      'Stir 1 tablespoon (15 ml) of white vinegar or fresh lemon juice into the room-temperature whole milk (180 ml) in a jug and set aside for 2–3 minutes—it will thicken and look faintly curdled, creating instant homemade buttermilk that powers the baking soda. Meanwhile, in a large mixing bowl, whisk plain unsweetened yogurt (120 g) and granulated sugar (180 g) together briskly for about 60 seconds until smooth, glossy, and mostly dissolved.',
    durationHint: '3 min',
    tip: 'Both plain yogurt and vinegar/lemon juice provide gentle acidity that reacts with baking soda for an open, feathery crumb with no vinegar taste once baked.',
    image: EGGLESS_VANILLA_IMAGES.yogurtMilk,
    imageAlt:
      'Home baker in a soft sage-green linen apron whisking thick plain unsweetened yogurt and granulated white sugar with a balloon whisk inside a matte white ceramic bowl beside a glass pitcher of acidified milk, spoon, and vinegar ramekin on pale limestone',
    imageCaption: 'Whisk plain yogurt and sugar smoothly while the milk and vinegar rest 2–3 minutes into homemade buttermilk.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Emulsify Oil & Vanilla',
    title: 'Whisk in Neutral Vegetable Oil, Pure Vanilla Extract and Acidified Milk',
    instruction:
      'Pour neutral vegetable oil (120 ml) into the yogurt-sugar mixture while whisking continuously for 45–60 seconds until no oil streaks remain and the base looks creamy and unified. Whisk in 2 teaspoons (10 ml) of pure vanilla extract, then pour in the acidified milk mixture and stir gently until evenly combined.',
    durationHint: '2 min',
    tip: 'Choose a neutral-tasting oil such as sunflower, canola, or light vegetable oil—never olive or coconut oil unless you want those flavours to mask the delicate vanilla.',
    image: EGGLESS_VANILLA_IMAGES.oilVanilla,
    imageAlt:
      'Home baker in a soft sage-green linen apron pouring pale-golden neutral vegetable oil from a clear glass jug into a white ceramic bowl of whisked plain yogurt and sugar while whisking with a balloon whisk beside vanilla extract, milk pitcher, and vinegar ramekin',
    imageCaption: 'Whisk the neutral oil cleanly into the yogurt-sugar base before adding vanilla and acidified milk.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Combine Wet & Dry Gently',
    title: 'Fold Sifted Dry Ingredients Gradually Until Smooth and Lump-Free',
    instruction:
      'Add half of the sifted flour mixture to the wet bowl and fold gently using a silicone spatula or light figure-of-eight whisk strokes until mostly incorporated. Add the remaining dry ingredients and fold just until the last streak of dry flour disappears and the batter looks silky, smooth, and pourable—dropping from a lifted spatula in a thick, steady ribbon. Only if the batter feels overly stiff (some regional flours absorb extra liquid), fold in 1–2 tablespoons of extra room-temperature milk.',
    durationHint: '2 min',
    tip: 'Stop folding the instant no dry streaks remain—overmixing after flour hits wet ingredients develops gluten and turns an eggless cake chewy or dense.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Pour & Tap Pan',
    title: 'Pour the Smooth Batter into the Prepared Pan and Tap Gently',
    instruction:
      'Immediately pour the freshly mixed eggless vanilla batter into your parchment-lined 8-inch round cake pan, scraping the bowl clean with your silicone spatula and smoothing the top lightly. Lift the pan about 3 cm (1 inch) above the countertop and tap it gently 2–3 times to burst large trapped air pockets so the crumb bakes fine and even.',
    durationHint: '1 min',
    tip: 'Transfer the batter into the oven promptly—the vinegar and baking soda begin releasing lifting bubbles as soon as wet and dry ingredients meet.',
    image: EGGLESS_VANILLA_IMAGES.pourBatter,
    imageAlt:
      'Home baker in a soft sage-green linen apron using a silicone spatula to pour smooth, silky pale-ivory eggless vanilla cake batter in a velvety ribbon into a parchment-lined 8-inch silver round cake pan on a pale limestone countertop',
    imageCaption: 'The finished batter should flow in a smooth, lump-free ribbon; tap the pan gently twice before baking.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Bake Evenly',
    title: 'Bake at 175°C (350°F) for 34–38 Minutes Until Lightly Golden',
    instruction:
      'Place the pan on the centre rack of your preheated oven and bake for 34–38 minutes. Keep the oven door completely closed during the first 28 minutes so cool air cannot collapse the rising eggless sponge. When ready, the cake will be evenly risen, lightly golden across the top, pulling ever so slightly away from the pan rim, and springing back softly when pressed lightly in the centre.',
    durationHint: '34–38 min',
    tip: 'If using a dark nonstick pan or a fan-forced oven, begin checking around minute 31–32 so the edges stay soft and never overbrown.',
    image: EGGLESS_VANILLA_IMAGES.bakingOven,
    imageAlt:
      'Risen, evenly domed light golden-brown 8-inch round unfrosted eggless vanilla sponge cake baking inside its brushed-silver round cake pan on the centre metal wire rack of a warmly lit home oven',
    imageCaption: 'Bake on the centre oven rack at 175°C (350°F) until evenly risen and lightly golden across the top.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Check Doneness',
    title: 'Test the Centre with a Clean Wooden Toothpick',
    instruction:
      'At minute 34, insert a clean wooden toothpick or thin cake tester straight into the centre of the cake. It should come out completely clean or with just one or two tiny moist crumbs clinging to it—never wet raw batter. If wet batter clings to the wood, close the oven door and bake 3–4 minutes longer before retesting.',
    durationHint: '1 min',
    tip: 'Pull the cake promptly once the toothpick comes out clean; even 5 extra minutes in a hot oven can dry out an oil-based sponge.',
    image: EGGLESS_VANILLA_IMAGES.toothpickTest,
    imageAlt:
      'Home baker in a soft sage-green linen apron lifting a clean wooden toothpick straight out of the centre of a freshly baked, evenly risen light golden 8-inch round eggless vanilla cake resting inside its silver cake pan on a matte-black wire cooling rack',
    imageCaption: 'A clean wooden toothpick (or 1–2 tiny moist crumbs) confirms an evenly baked centre with zero density.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Cool Completely',
    title: 'Cool 10–12 Minutes in the Pan, Then Transfer to a Wire Rack',
    instruction:
      'Set the baked cake pan on a wire cooling rack and let the cake rest undisturbed in the pan for 10–12 minutes so the ultra-tender eggless crumb firms up cleanly. Run a thin butter knife or offset spatula gently around the rim, invert the cake onto the wire rack, peel off the bottom parchment circle, flip upright, and allow the cake to cool completely to room temperature (about 45 minutes) before slicing or frosting.',
    durationHint: '55 min cool',
    tip: 'Removing the cake from the pan after 10–12 minutes prevents condensation from softening the bottom crust, while cooling fully prevents crumbling when sliced.',
    image: EGGLESS_VANILLA_IMAGES.coolingRack,
    imageAlt:
      'Whole unsliced, evenly risen light golden-brown 8-inch round unfrosted eggless vanilla cake cooling upright on a matte-black wire cooling rack beside the emptied silver round cake pan, peeled parchment circle, offset spatula, and folded linen towel',
    imageCaption: 'Rest 10–12 minutes in the pan, peel off the parchment circle, and cool completely upright on a wire rack.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Slice & Serve',
    title: 'Slice with a Serrated Knife and Serve Plain or with Optional Frosting',
    instruction:
      'Transfer the completely cooled eggless vanilla cake to a serving board or cake plate. Using a long serrated bread knife with gentle sawing motions, slice into 10–12 neat wedges to reveal the soft, fluffy, pale-cream vanilla sponge crumb. Enjoy warm-tea-style plain right off the plate, or finish the cooled cake with any of the four optional frostings and glazes below.',
    durationHint: '4 min',
    image: EGGLESS_VANILLA_IMAGES.slicingCake,
    imageAlt:
      'Home baker in a soft sage-green linen apron slicing a completely cooled, unfrosted light golden 8-inch round eggless vanilla cake with a serrated bread knife on a warm oak cutting board, revealing its soft, fluffy, fine-grained pale-cream vanilla sponge crumb beside a wire cooling rack',
    imageCaption: 'Use gentle sawing strokes with a serrated knife to reveal the soft, airy egg-free vanilla crumb.',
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

export const EGGLESS_VANILLA_OPTIONAL_FINISHES = {
  title: 'Optional Frosting & Glaze Ideas (All Egg-Free)',
  summary:
    'This soft eggless vanilla cake shines served completely plain alongside afternoon tea or coffee. When you want a celebration finish, wait until the cake is 100% cool and pair it with any of these four simple egg-free frostings or glazes.',
  options: [
    {
      name: '1. Classic Vanilla Buttercream',
      prepTime: '6 min',
      ingredients: [
        '115 g (½ cup / 1 stick) unsalted butter, softened',
        '240 g (2 cups) sifted powdered / icing sugar',
        '2 tbsp (30 ml) whole milk or heavy cream',
        '1½ tsp pure vanilla extract + tiny pinch of salt',
      ],
      method:
        'Beat softened butter on medium-high speed for 2 minutes until pale and creamy. Mix in sifted powdered sugar gradually on low speed, then beat in vanilla, salt, and milk until light, fluffy, and smoothly spreadable.',
      applicationAndDecor:
        'Spread soft swoops across the top of the cooled cake with a palette knife or pipe classic border swirls. Garnish simply with a light scattering of white chocolate curls or fresh sliced strawberries right before serving.',
      storageNote:
        'Keep covered in a cool room briefly for same-day serving, or refrigerate airtight up to 4 days (bring slices to room temperature 15 minutes before eating).',
    },
    {
      name: '2. Light Whipped Cream Frosting',
      prepTime: '5 min',
      ingredients: [
        '240 ml (1 cup) cold heavy whipping cream / double cream (35%+ fat)',
        '30 g (¼ cup) sifted powdered / icing sugar',
        '1 tsp pure vanilla extract',
      ],
      method:
        'Chill the mixing bowl and beaters 10 minutes first. Whip cold heavy cream, sifted icing sugar, and vanilla extract on medium-high speed just until soft-to-medium peaks hold cleanly—do not overwhip or it turns grainy.',
      applicationAndDecor:
        'Cloud gently over the completely cooled top of the cake with the back of a spoon and decorate with fresh seasonal berries or lightly toasted flaked almonds just before serving.',
      storageNote:
        'Perishable dairy topping—refrigerate promptly in an airtight cake dome and enjoy within 2 days. Do not leave unrefrigerated for more than 2 hours.',
    },
    {
      name: '3. Tangy Cream Cheese Frosting',
      prepTime: '6 min',
      ingredients: [
        '170 g (6 oz) full-fat block cream cheese, slightly softened',
        '60 g (¼ cup) unsalted butter, softened',
        '180 g (1½ cups) sifted powdered / icing sugar',
        '1 tsp pure vanilla extract + pinch of salt',
      ],
      method:
        'Beat butter and block cream cheese together on medium speed until completely smooth and lump-free. Mix in sifted powdered sugar on low speed, add vanilla and salt, and whip 30 seconds until silky.',
      applicationAndDecor:
        'Spread generously across the top with rustic swirls or slice the cooled cake horizontally to layer cream cheese frosting in the middle and on top; finish with finely grated lemon or orange zest if desired.',
      storageNote:
        'Contains cream cheese—store refrigerated airtight for up to 4 days and keep out at room temperature for no more than 2 hours while serving.',
    },
    {
      name: '4. Simple 5-Minute Vanilla Glaze',
      prepTime: '4 min',
      ingredients: [
        '120 g (1 cup) sifted powdered / icing sugar',
        '2–2½ tbsp (30–37 ml) whole milk',
        '1 tsp pure vanilla extract + tiny pinch of salt',
      ],
      method:
        'Whisk sifted icing sugar, pure vanilla extract, salt, and 2 tablespoons milk in a small bowl until glossy and pourable, adding up to ½ tablespoon more milk only if needed for a smooth drizzle.',
      applicationAndDecor:
        'Spoon slowly over the centre of the completely cooled cake so delicate translucent drips run down the golden rim. Let set 15–20 minutes before slicing.',
      storageNote:
        'Store airtight in a cool room for 1–2 days, or refrigerate in warm, humid climates.',
    },
  ] as OptionalFinishOption[],
} as const;

export const EGGLESS_VANILLA_TIPS = [
  {
    title: 'Measure Flour by Weight or Spoon-and-Level',
    detail:
      'Dipping a measuring cup directly into the flour bag packs up to 30 g of extra flour, which makes eggless vanilla cake heavy and dry. Weigh 250 g or spoon lightly and level off.',
  },
  {
    title: 'Use Room-Temperature Yogurt & Milk',
    detail:
      'Cold dairy causes the oil-yogurt emulsion to separate and slows oven rise. Let plain yogurt and milk sit out 25–30 minutes before mixing.',
  },
  {
    title: 'Check That Baking Powder & Baking Soda Are Fresh',
    detail:
      'Without eggs, raising agents supply 100% of the lift. Expired baking powder or baking soda is the most common cause of a flat, gummy eggless sponge.',
  },
  {
    title: 'Let the Acidified Milk Rest 2–3 Minutes',
    detail:
      'Combining milk with white vinegar or lemon juice ensures plenty of active acidity to react cleanly with the ½ teaspoon baking soda for airy rise and zero metallic aftertaste.',
  },
  {
    title: 'Emulsify Oil Thoroughly with Yogurt First',
    detail:
      'Whisking neutral oil completely into the yogurt and sugar before flour enters guarantees a velvety, even crumb with no oily streaks at the bottom.',
  },
  {
    title: 'Never Overmix After Adding Flour',
    detail:
      'Fold gently just until dry pockets vanish. Vigorous beating develops tough gluten strands that turn soft sponge into a dense, chewy loaf.',
  },
  {
    title: 'Look for a Smooth Ribbon Batter Consistency',
    detail:
      'The batter should fall from a lifted spatula in a thick, steady ribbon—neither watery nor stiff. Add 1–2 tbsp extra milk only if your flour brand runs unusually thirsty.',
  },
  {
    title: 'Preheat Thoroughly & Keep the Oven Door Shut',
    detail:
      'Bake in a fully preheated 175°C (350°F) oven and resist peeking during the first 28 minutes so cold drafts do not deflate the delicate rising centre.',
  },
  {
    title: 'Test Doneness Accurately at Minute 34',
    detail:
      'Pull the pan as soon as a centre toothpick emerges clean or with 1–2 moist crumbs. Overbaking quickly evaporates moisture from oil-based sponges.',
  },
  {
    title: 'Cool Completely Before Slicing or Frosting',
    detail:
      'Resting 10–12 minutes in the pan and 45 minutes on a wire rack allows steam to settle so every slice cuts cleanly and optional frosting will not melt.',
  },
];

export const EGGLESS_VANILLA_STORAGE_NOTE =
  'Food Safety vs. Best Quality: An unfrosted homemade eggless vanilla cake stays safe and tender wrapped airtight in a cool, dry kitchen (under 21°C / 70°F) for short-term storage (best eating quality within 2–3 days). In warm or humid kitchens—or whenever topped with whipped cream, cream cheese frosting, or dairy buttercream—refrigerate promptly in an airtight container and keep unrefrigerated serving time under 2 hours.';

export const EGGLESS_VANILLA_STORAGE = [
  {
    method: 'Room Temp (Unfrosted)',
    duration: 'Best within 2–3 days',
    detail:
      'Once 100% cool, keep unfrosted cake in an airtight cake tin in a cool, dry spot away from sunlight. Press parchment gently against any cut face to lock in softness.',
  },
  {
    method: 'Refrigerator (Warm Rooms / Frosted)',
    duration: 'Up to 4–5 days',
    detail:
      'Refrigerate airtight in hot weather or whenever frosted with dairy cream, cream cheese, or buttercream. Because this cake uses oil, chilled slices soften quickly after 10–15 minutes at room temperature.',
  },
  {
    method: 'Freezer (Whole or Slices)',
    duration: 'Up to 3 months',
    detail:
      'Wrap the cooled unfrosted cake (or individual wedges separated by parchment) tightly in plastic wrap plus a layer of foil or freezer bag to prevent freezer burn.',
  },
  {
    method: 'Safe Thawing',
    duration: 'Overnight fridge / 1 hr slice',
    detail:
      'Thaw wrapped whole cakes overnight in the refrigerator (or single wrapped slices ~1 hour at cool room temperature). Keep wrapped while thawing so condensation stays off the cake.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const EGGLESS_VANILLA_FAQS: FaqItem[] = [
  {
    question: 'How do you make a simple eggless vanilla cake at home?',
    answer:
      'To make a simple eggless vanilla cake, combine flour, sugar, baking powder and baking soda in one bowl. In another bowl, mix yogurt, milk, vegetable oil and vanilla extract. Combine the wet and dry ingredients gently until you have a smooth batter. Transfer it to a prepared cake pan and bake in a preheated oven until a toothpick inserted into the centre comes out clean. Allow the cake to cool before slicing.',
  },
  {
    question: 'Can I make eggless vanilla cake with oil instead of butter?',
    answer:
      'Yes. Neutral vegetable oil can be used instead of butter in an eggless vanilla cake. Oil helps create a moist and tender crumb because it remains liquid at room temperature. Choose a neutral-flavoured oil so that it does not overpower the vanilla flavour. Use the quantity specified in the recipe rather than replacing butter and oil in equal amounts without adjusting the formulation.',
  },
  {
    question: 'How do I make a soft and fluffy eggless vanilla sponge cake?',
    answer:
      'For a soft and fluffy eggless vanilla sponge cake, measure the flour accurately, use fresh raising agents and maintain the correct balance of wet and dry ingredients. Yogurt and the acidic ingredient help activate the baking soda, while gentle mixing prevents excess gluten development. Avoid overbaking, as this can make the cake dry.',
  },
  {
    question: 'Why does my eggless vanilla cake become dense or hard?',
    answer:
      'An eggless vanilla cake may become dense if too much flour is used, the batter is overmixed, the raising agents are old or the oven temperature is incorrect. It can also become hard if it is overbaked. Measure the ingredients carefully, mix only until combined, preheat the oven properly and check the cake for doneness at the recommended time.',
  },
  {
    question: 'How should I store homemade eggless vanilla cake?',
    answer:
      'Allow the cake to cool completely before placing it in an airtight container. Store an unfrosted cake in a cool, suitable place for short-term storage, following local food-safety guidance. Refrigerate it when required by the room conditions or if it has perishable frosting. For longer storage, wrap the cake or individual slices securely and freeze them. Thaw safely before serving.',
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

export const EGGLESS_VANILLA_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe',
    title: 'Best Vanilla Sponge Cake Recipe – Light, Airy & Fluffy',
    summary:
      'Feather-light homemade vanilla sponge cake with airy whipped structure and clean bakery vanilla flavour.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/vanilla-sponge-cake-hero.jpg',
    imageAlt: 'Best Vanilla Sponge Cake dusted lightly on a cake stand showing airy crumb',
    prepMinutes: 20,
    cookMinutes: 28,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe',
    title: 'Moist Vanilla Cake Recipe (Soft, Rich & Buttery)',
    summary:
      'Rich, buttery two-layer vanilla cake enriched with sour cream and smooth whipped vanilla bean buttercream.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/moist-vanilla-cake-premium-hero.jpg',
    imageAlt: 'Moist Vanilla Cake frosted with vanilla bean buttercream beside cut slices',
    prepMinutes: 25,
    cookMinutes: 28,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/marble-cake-recipe',
    title: 'Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
    summary:
      'Classic homemade vanilla and cocoa marble loaf cake with bold natural chocolate swirl ribbons.',
    badge: 'Easy Homemade Cakes',
    image: '/src/assets/images/marble-cake-hero.jpg',
    imageAlt: 'Homemade Marble Cake loaf sliced to show vanilla and rich dark chocolate swirls',
    prepMinutes: 20,
    cookMinutes: 52,
  },
];

export const EGGLESS_VANILLA_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateEgglessVanillaNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_VANILLA_META.minServings,
    Math.min(
      EGGLESS_VANILLA_META.maxServings,
      Math.round(servings) || EGGLESS_VANILLA_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_VANILLA_META.baseServings;

  const baseTotals = EGGLESS_VANILLA_INGREDIENTS.filter(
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

  const base = EGGLESS_VANILLA_META.baseServings;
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

export function formatEgglessVanillaScaledQuantity(value: number): string {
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

export function formatEgglessVanillaCupFraction(cups: number): string {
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
