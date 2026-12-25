export const EGGLESS_MARBLE_SLUG = 'super-easy-eggless-marble-cake';
export const EGGLESS_MARBLE_PATH =
  '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/super-easy-eggless-marble-cake';

export const EGGLESS_MARBLE_IMAGES = {
  hero: '/src/assets/images/eggless-marble-cake-hero.webp',
  heroAlt:
    'Super Easy Eggless Marble Cake sliced on a white ceramic platter revealing bold vanilla and dark chocolate swirl patterns inside a soft, moist crumb.',
  ingredients: '/src/assets/images/eggless-marble-cake-ingredients.webp',
  ingredientsAlt:
    'Measured eggless marble cake ingredients arranged in clear glass bowls and a milk pitcher: all-purpose flour, granulated sugar, plain yogurt, whole milk, neutral vegetable oil, unsweetened cocoa powder, baking powder, baking soda, fine salt, pure vanilla extract and white vinegar.',
  step01: '/src/assets/images/eggless-marble-cake-step-01.webp',
  step02: '/src/assets/images/eggless-marble-cake-step-02.webp',
  step03: '/src/assets/images/eggless-marble-cake-step-03.webp',
  step04: '/src/assets/images/eggless-marble-cake-step-04.webp',
  step05: '/src/assets/images/eggless-marble-cake-step-05.webp',
  step06: '/src/assets/images/eggless-marble-cake-step-06.webp',
  step07: '/src/assets/images/eggless-marble-cake-step-07.webp',
  step08: '/src/assets/images/eggless-marble-cake-step-08.webp',
  step09: '/src/assets/images/eggless-marble-cake-step-09.webp',
  step10: '/src/assets/images/eggless-marble-cake-step-10.webp',
  step11: '/src/assets/images/eggless-marble-cake-step-11.webp',
  step12: '/src/assets/images/eggless-marble-cake-step-12.webp',
  step13: '/src/assets/images/eggless-marble-cake-step-13.webp',
  step14: '/src/assets/images/eggless-marble-cake-step-14.webp',
  step15: '/src/assets/images/eggless-marble-cake-step-15.webp',
  step16: '/src/assets/images/eggless-marble-cake-step-16.webp',
} as const;

export const EGGLESS_MARBLE_META = {
  title: 'Super Easy Eggless Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
  seoTitle: 'Super Easy Eggless Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
  metaDescription:
    'Bake a soft, moist Super Easy Eggless Marble Cake with distinct vanilla and chocolate swirls using plain yogurt, oil, milk, and cocoa powder—no eggs needed. Includes 1–20 serving & nutrition calculators, grams-to-cups converter, 16 step-by-step photos, and 10 FAQs.',
  shortSummary:
    'A soft, moist, and beginner-friendly homemade eggless marble cake combining a tender vanilla yogurt batter with a smooth cocoa swirl batter—100% egg-free, balanced in sweetness, and crafted for crisp vanilla-chocolate marbling in every slice.',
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
  cookMinutes: 40,
  coolMinutes: 45,
  totalActiveMinutes: 20,
  totalMinutes: 105,
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan (2 inches / 5 cm deep)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'International Home Baking',
  dietaryLabel: 'Egg-Free · Vegetarian (Contains Dairy & Wheat)',
  tags: [
    'Eggless Marble Cake',
    'Vanilla & Chocolate Swirl',
    '100% Egg-Free',
    'Moist & Soft',
    'Beginner Friendly',
  ],
  keywords: [
    'eggless marble cake recipe',
    'super easy eggless marble cake',
    'moist eggless marble cake',
    'vanilla and chocolate swirl cake',
    'eggless marble cake recipe without eggs',
    'soft eggless marble cake',
    'homemade eggless marble cake',
    'eggless vanilla chocolate cake',
    'eggless marble cake without oven',
  ].join(', '),
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const EGGLESS_MARBLE_QUICK_JUMP: QuickJumpItem[] = [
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

export type EgglessMarbleIngredientGroup = 'Vanilla Cake Batter' | 'Chocolate Swirl Batter';

export interface EgglessMarbleIngredient {
  id: string;
  group: EgglessMarbleIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  metricGrams: number;
  notes?: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: NutritionMetrics;
}

export const EGGLESS_MARBLE_INGREDIENTS: EgglessMarbleIngredient[] = [
  {
    id: 'emc-flour',
    group: 'Vanilla Cake Batter',
    name: 'All-purpose flour / maida (spooned and levelled)',
    amount: 250,
    unit: 'g',
    altMeasure: '2 cups',
    metricGrams: 250,
    notes: 'Weighing 250 g on a scale prevents a heavy crumb and keeps both swirl batters balanced.',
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
    id: 'emc-sugar',
    group: 'Vanilla Cake Batter',
    name: 'Granulated white sugar (or caster sugar)',
    amount: 190,
    unit: 'g',
    altMeasure: 'scant 1 cup (180–200 g)',
    metricGrams: 190,
    notes: 'Provides balanced sweetness across both vanilla and dark cocoa layers.',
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
    id: 'emc-yogurt',
    group: 'Vanilla Cake Batter',
    name: 'Plain unsweetened yogurt / curd (room temperature)',
    amount: 120,
    unit: 'g',
    altMeasure: '½ cup',
    metricGrams: 120,
    notes: 'Acts as the key egg replacement, supplying tenderness, moisture, and gentle acidity.',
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
    id: 'emc-milk',
    group: 'Vanilla Cake Batter',
    name: 'Whole milk (room temperature, plus 1 tbsp if needed)',
    amount: 150,
    unit: 'ml',
    altMeasure: '⅔ cup (~155 g)',
    metricGrams: 155,
    notes: 'Adjust slightly by 1 tablespoon if your flour absorbs more moisture so the batter stays pourable.',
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
    id: 'emc-oil',
    group: 'Vanilla Cake Batter',
    name: 'Neutral vegetable oil (sunflower, canola, or light vegetable)',
    amount: 100,
    unit: 'ml',
    altMeasure: '⅓ cup + 2 tbsp (~92 g)',
    metricGrams: 92,
    notes: 'Keeps the eggless crumb soft and moist even after chilling.',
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
    id: 'emc-baking-powder',
    group: 'Vanilla Cake Batter',
    name: 'Baking powder (fresh, double-acting)',
    amount: 1.5,
    unit: 'tsp',
    altMeasure: '6 g',
    metricGrams: 6,
    notes: 'Provides steady oven lift across the full 8-inch pan depth.',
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
    id: 'emc-baking-soda',
    group: 'Vanilla Cake Batter',
    name: 'Baking soda (bicarbonate of soda, fresh)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2.5 g',
    metricGrams: 2.5,
    notes: 'Reacts with plain yogurt and white vinegar to lighten the eggless crumb.',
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
    id: 'emc-vanilla',
    group: 'Vanilla Cake Batter',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    altMeasure: '10 ml',
    metricGrams: 10,
    notes: 'Gives the pale swirl layers bright bakery vanilla aroma.',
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
    id: 'emc-vinegar',
    group: 'Vanilla Cake Batter',
    name: 'White vinegar',
    amount: 1,
    unit: 'tbsp',
    altMeasure: '15 ml',
    metricGrams: 15,
    notes: 'Activates baking soda for a light, fluffy rise; completely flavourless after baking.',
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
  {
    id: 'emc-salt',
    group: 'Vanilla Cake Batter',
    name: 'Fine sea salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: '1.5 g',
    metricGrams: 1.5,
    notes: 'Sharpens both the vanilla sweetness and the rich cocoa notes.',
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
    id: 'emc-cocoa',
    group: 'Chocolate Swirl Batter',
    name: 'Unsweetened cocoa powder (sifted)',
    amount: 25,
    unit: 'g',
    altMeasure: '¼ cup (approx. 3–4 tbsp)',
    metricGrams: 25,
    notes: 'Blended with warm milk and folded into half of the prepared vanilla batter.',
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
    id: 'emc-warm-milk',
    group: 'Chocolate Swirl Batter',
    name: 'Warm milk (for blooming cocoa powder)',
    amount: 45,
    unit: 'ml',
    altMeasure: '3 tbsp (2–3 tbsp as required)',
    metricGrams: 46,
    notes: 'Prevents cocoa from making the chocolate batter thicker than the vanilla batter.',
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

export const EGGLESS_MARBLE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {
    id: 'flour',
    label: 'All-Purpose Flour (Maida)',
    gramsPerCup: 125,
    defaultGrams: 250,
    note: '250 g spooned-and-levelled all-purpose flour equals about 2 standard 240 ml US cups.',
  },
  {
    id: 'sugar',
    label: 'Granulated Sugar',
    gramsPerCup: 200,
    defaultGrams: 190,
    note: '190 g granulated white sugar equals a scant 1 US cup (~15 tbsp).',
  },
  {
    id: 'yogurt',
    label: 'Plain Yogurt (Curd)',
    gramsPerCup: 240,
    defaultGrams: 120,
    note: '120 g plain unsweetened yogurt measures ½ standard US cup.',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 244,
    defaultGrams: 155,
    note: '150 ml whole milk equals approx. ⅔ US cup (~155 g).',
  },
  {
    id: 'oil',
    label: 'Neutral Vegetable Oil',
    gramsPerCup: 220,
    defaultGrams: 92,
    note: '100 ml neutral oil weighs ~92 g (approx. ⅓ cup + 2 tbsp).',
  },
  {
    id: 'cocoa',
    label: 'Unsweetened Cocoa Powder',
    gramsPerCup: 100,
    defaultGrams: 25,
    note: 'Sifted unsweetened cocoa powder is light: 25 g measures approx. ¼ US cup.',
  },
  {
    id: 'baking-powder',
    label: 'Baking Powder',
    gramsPerCup: 192,
    defaultGrams: 6,
    note: '1½ level teaspoons of baking powder weigh ~6 g.',
  },
  {
    id: 'baking-soda',
    label: 'Baking Soda',
    gramsPerCup: 240,
    defaultGrams: 2.5,
    note: '½ level teaspoon of baking soda weighs ~2.5 g.',
  },
  {
    id: 'butter',
    label: 'Unsalted Butter (for optional buttercream)',
    gramsPerCup: 227,
    defaultGrams: 115,
    note: '115 g softened butter equals ½ US cup (1 standard stick).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / Icing Sugar (for optional glaze/dusting)',
    gramsPerCup: 120,
    defaultGrams: 120,
    note: '120 g sifted icing sugar equals 1 standard US cup.',
  },
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'flame' | 'circle' | 'bowl' | 'utensils' | 'scale' | 'sparkles';
}

export const EGGLESS_MARBLE_EQUIPMENT: EquipmentItem[] = [
  {
    name: '8-Inch (20 cm) Round Cake Pan',
    detail: '2-inch deep round metal pan greased lightly and lined with parchment paper.',
    iconKey: 'circle',
  },
  {
    name: 'Oven',
    detail: 'Preheated to 175°C conventional / 160°C fan / 350°F with rack centred.',
    iconKey: 'flame',
  },
  {
    name: 'Mixing Bowls',
    detail: 'One large bowl for the main vanilla batter plus two medium bowls for sifted dry ingredients and chocolate batter.',
    iconKey: 'bowl',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    detail: 'Weighing flour, sugar, yogurt, and cocoa in grams gives consistent marble texture.',
    iconKey: 'scale',
  },
  {
    name: 'Whisk or Electric Mixer',
    detail: 'Emulsifies yogurt, sugar, oil, vanilla, and vinegar smoothly into a glossy wet base.',
    iconKey: 'sparkles',
  },
  {
    name: 'Fine-Mesh Sieve',
    detail: 'Aerates flour, baking powder, baking soda, salt, and cocoa powder lump-free.',
    iconKey: 'bowl',
  },
  {
    name: 'Spatula',
    detail: 'Folds dry ingredients and cocoa gently without overworking gluten.',
    iconKey: 'utensils',
  },
  {
    name: 'Toothpick (or Skewer)',
    detail: 'Creates crisp figure-eight marble swirls and checks centre doneness accurately.',
    iconKey: 'utensils',
  },
  {
    name: 'Cooling Rack',
    detail: 'Allows air to circulate under the baked cake so the base stays tender, never soggy.',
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
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const EGGLESS_MARBLE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prepare the Cake Pan',
    title: 'Step 1 — Prepare the Cake Pan',
    instruction:
      'Position an oven rack in the centre and preheat your oven to 175°C conventional (160°C fan / 350°F) for 12–15 minutes. Lightly grease an 8-inch (20 cm) round cake pan (at least 2 inches deep) with neutral oil and line the bottom—and optionally the sides—with fitted parchment paper for an effortless release.',
    durationHint: '3 min',
    tip: 'Proper preheating is essential in eggless baking so the baking powder and baking soda start lifting the batter the moment the pan enters the oven.',
    image: EGGLESS_MARBLE_IMAGES.step01,
    imageAlt:
      'Prepared 8-inch round metal cake pan neatly greased and lined on the base and sides with baking parchment.',
    imageCaption: 'Grease and parchment-line an 8-inch round cake pan while the oven preheats to 175°C (350°F).',
  },
  {
    stepNumber: 2,
    stageLabel: 'Sift the Dry Ingredients',
    title: 'Step 2 — Sift the Dry Ingredients',
    instruction:
      'Set a fine-mesh sieve over a clean mixing bowl and sift together all-purpose flour (250 g / 2 cups), fresh baking powder (1½ tsp / 6 g), baking soda (½ tsp / 2.5 g), and fine sea salt (¼ tsp / 1.5 g). Whisk the sifted mixture lightly for 10 seconds to distribute the raising agents evenly.',
    durationHint: '3 min',
    tip: 'Sifting removes lumps of baking soda and aerates the flour so you need fewer strokes when folding the batter.',
    image: EGGLESS_MARBLE_IMAGES.step02,
    imageAlt:
      'All-purpose flour, baking powder, baking soda and salt being sifted through a fine-mesh sieve into a clear glass mixing bowl.',
    imageCaption: 'Sift flour, baking powder, baking soda and salt together for an even, lump-free rise.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Mix Yogurt and Sugar',
    title: 'Step 3 — Mix Yogurt and Sugar',
    instruction:
      'In a large mixing bowl, combine room-temperature plain unsweetened yogurt (120 g / ½ cup) and granulated sugar (190 g / scant 1 cup). Whisk smoothly by hand (or on low electric mixer speed) for about 60 seconds until creamy and glossy with the sugar mostly dissolved.',
    durationHint: '2 min',
    tip: 'Room-temperature yogurt blends cleanly with sugar and oil without turning grainy or chilling the fat.',
    image: EGGLESS_MARBLE_IMAGES.step03,
    imageAlt:
      'Plain unsweetened yogurt and granulated sugar whisked together until smooth and creamy in a clear glass mixing bowl.',
    imageCaption: 'Whisk room-temperature plain yogurt and sugar together until creamy and glossy.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Add Oil, Vanilla and Vinegar',
    title: 'Step 4 — Add Oil, Vanilla and Vinegar',
    instruction:
      'Pour neutral vegetable oil (100 ml / ⅓ cup + 2 tbsp), pure vanilla extract (2 tsp / 10 ml), and white vinegar (1 tbsp / 15 ml) directly into the smooth yogurt-sugar mixture.',
    durationHint: '1 min',
    tip: 'White vinegar teams up with plain yogurt to activate the baking soda—leaving zero vinegar taste after baking.',
    image: EGGLESS_MARBLE_IMAGES.step04,
    imageAlt:
      'Neutral vegetable oil, dark pure vanilla extract and white vinegar added onto the yogurt-sugar mixture in a glass bowl.',
    imageCaption: 'Add neutral vegetable oil, pure vanilla extract and white vinegar into the yogurt base.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Whisk the Wet Ingredients',
    title: 'Step 5 — Whisk the Wet Ingredients',
    instruction:
      'Whisk the yogurt, sugar, oil, vanilla extract, and white vinegar vigorously for 30–45 seconds until completely emulsified, smooth, pale, and uniform with no floating streaks of oil along the bowl rim.',
    durationHint: '1 min',
    tip: 'A well-emulsified wet base distributes oil evenly throughout the cake so the crumb stays tender rather than greasy.',
    image: EGGLESS_MARBLE_IMAGES.step05,
    imageAlt:
      'Wire whisk emulsifying yogurt, sugar, oil, vanilla extract and vinegar into a pale smooth wet cake base in a glass bowl.',
    imageCaption: 'Whisk until completely emulsified and pale with zero separated oil streaks.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Combine Wet and Dry Ingredients',
    title: 'Step 6 — Combine Wet and Dry Ingredients',
    instruction:
      'Add the sifted dry ingredients into the emulsified wet base in two additions, folding gently with a silicone spatula in light cut-and-fold motions so the flour begins hydrating cleanly without overworking gluten.',
    durationHint: '2 min',
    tip: 'Never beat vigorously once flour touches liquid—overmixing develops tough gluten and makes eggless cakes dense.',
    image: EGGLESS_MARBLE_IMAGES.step06,
    imageAlt:
      'Pink silicone spatula folding sifted flour mixture gently into the creamy wet base inside a glass bowl.',
    imageCaption: 'Fold the sifted dry ingredients gently into the wet mixture using a spatula.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Add Milk to the Batter',
    title: 'Step 7 — Add Milk to the Batter',
    instruction:
      'Gradually pour in room-temperature whole milk (150 ml / ⅔ cup) while gently folding or whisking just until the last dry flour streak vanishes and the vanilla batter is smooth, lump-free, and falls in a slow, soft ribbon. Add up to 1 extra tablespoon of milk only if the batter feels overly thick.',
    durationHint: '2 min',
    tip: 'Aim for a smooth, pourable ribbon consistency—neither runny like crepe batter nor stiff like cookie dough.',
    image: EGGLESS_MARBLE_IMAGES.step07,
    imageAlt:
      'Room-temperature whole milk pouring from a glass pitcher into the eggless vanilla cake batter in a glass mixing bowl.',
    imageCaption: 'Pour in room-temperature milk gradually and mix just until smooth and ribbon-like.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Divide the Batter and Prepare Chocolate Batter',
    title: 'Step 8 — Divide the Batter and Prepare Chocolate Batter',
    instruction:
      'Divide the finished vanilla batter roughly in half between two clean bowls (about 420 g each, or 60% vanilla / 40% chocolate if you prefer more vanilla contrast). In a small cup, stir sifted unsweetened cocoa powder (25 g / ¼ cup) with 2–3 tablespoons (30–45 ml) of warm milk into a smooth, glossy paste, then gently fold that cocoa paste into one bowl of batter until evenly rich brown and matching the vanilla batter in pourable consistency.',
    durationHint: '3 min',
    tip: 'Blooming cocoa powder in warm milk first prevents dry pockets and stops the chocolate batter from becoming thicker than the vanilla batter—critical for crisp swirls.',
    image: EGGLESS_MARBLE_IMAGES.step08,
    imageAlt:
      'Two glass bowls side by side holding equal-consistency smooth pale vanilla cake batter and rich dark chocolate cake batter.',
    imageCaption: 'Match the chocolate batter consistency to the vanilla batter using warm milk so both layer smoothly.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Add Alternating Batter Layers',
    title: 'Step 9 — Add Alternating Batter Layers',
    instruction:
      'Spoon or pour alternating portions of vanilla batter and chocolate batter into the centre of the prepared 8-inch cake pan—starting with 3–4 tablespoons of vanilla batter, pouring 3–4 tablespoons of chocolate batter right into its centre, and repeating in concentric rings (or alternating spoonfuls) until both bowls are used up.',
    durationHint: '3 min',
    tip: 'Pouring alternating rings directly into the centre naturally spreads both batters into crisp zebra-like layers before you even swirl.',
    image: EGGLESS_MARBLE_IMAGES.step09,
    imageAlt:
      'Dark chocolate cake batter pouring into the centre of alternating concentric rings of vanilla and chocolate batter inside a lined 8-inch round cake pan.',
    imageCaption: 'Layer alternating portions of vanilla and chocolate batter so both colours stay sharply defined.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Create the Marble Swirl',
    title: 'Step 10 — Create the Marble Swirl',
    instruction:
      'Insert a wooden skewer, toothpick, or thin butter knife vertically into the batter and glide it gently through the pan in 3–4 slow figure-eight or light circular motions to create distinct ribbons of chocolate and vanilla. Tap the pan lightly once on the countertop to settle any trapped air bubbles.',
    durationHint: '1 min',
    tip: 'Stop after 3–4 gentle passes—over-swirling blends the two batters together into one muddy brown shade and erases the dramatic marble pattern.',
    image: EGGLESS_MARBLE_IMAGES.step10,
    imageAlt:
      'Wooden skewer gently swirling vanilla and dark chocolate cake batters into distinct marbled ribbons inside a round cake pan.',
    imageCaption: 'Make just 3–4 gentle figure-eight passes with a skewer—never over-swirl.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Bake the Cake',
    title: 'Step 11 — Bake the Cake',
    instruction:
      'Transfer the pan promptly to the centre rack of your preheated 175°C (160°C fan / 350°F) oven and bake for 35–45 minutes (typically 38–42 minutes in a standard 8-inch light metal pan). Keep the oven door closed during the first 30 minutes so the eggless rise never collapses; baking time varies slightly with oven calibration and pan material.',
    durationHint: '35–45 min',
    tip: 'If the top browns early after minute 32 while the centre still needs a few minutes, tent loosely with a sheet of foil.',
    image: EGGLESS_MARBLE_IMAGES.step11,
    imageAlt:
      'Swirled eggless marble cake rising in a round cake pan on the centre wire rack inside a lit preheated oven.',
    imageCaption: 'Bake on the centre rack at 175°C (350°F) for 35–45 minutes without opening the door early.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Check for Doneness',
    title: 'Step 12 — Check for Doneness',
    instruction:
      'Begin checking at minute 35: insert a clean wooden toothpick straight into the deepest centre of the marble cake. The cake is done when the toothpick emerges clean or with just one or two tiny moist crumbs (never wet batter) and the centre springs back gently when lightly pressed. If wet batter clings to the pick, bake 3–5 minutes longer and retest.',
    durationHint: '1 min',
    tip: 'Pull the cake as soon as the toothpick tests clean—overbaking dries out the soft eggless crumb quickly.',
    image: EGGLESS_MARBLE_IMAGES.step12,
    imageAlt:
      'Clean wooden toothpick inserted into the golden marbled centre of a freshly baked eggless marble cake inside its round pan.',
    imageCaption: 'Test the centre with a toothpick—remove promptly once it comes out clean or with 1–2 moist crumbs.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Cool the Cake',
    title: 'Step 13 — Cool the Cake',
    instruction:
      'Remove the cake pan from the oven and rest it on a wire cooling rack for 10–15 minutes so the tender eggless crumb firms up cleanly. Then carefully turn out onto the cooling rack so air circulates underneath and cools the cake gently to room temperature.',
    durationHint: '15–45 min',
    tip: 'Allowing the cake to rest in the pan first prevents a soft egg-free sponge from breaking apart when lifted.',
    image: EGGLESS_MARBLE_IMAGES.step13,
    imageAlt:
      'Whole baked round eggless marble cake with golden vanilla and chocolate top swirls cooling on a black wire cooling rack.',
    imageCaption: 'Rest 10–15 minutes in the pan, then cool completely on a wire rack so steam escapes freely.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Release the Cake from the Pan',
    title: 'Step 14 — Release the Cake from the Pan',
    instruction:
      'Run a thin butter knife or offset spatula gently around the inner pan rim if needed, invert cleanly, peel away the parchment paper liner from the base, and place the golden marbled cake upright onto a clean serving plate once fully cooled.',
    durationHint: '2 min',
    tip: 'Always peel off the bottom parchment circle while transferring so every slice lifts cleanly from the platter.',
    image: EGGLESS_MARBLE_IMAGES.step14,
    imageAlt:
      'Fully cooled whole round eggless marble cake cleanly released from its pan and resting upright on a white ceramic serving plate.',
    imageCaption: 'Peel off the parchment paper and transfer the cooled cake upright onto your serving plate.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Slice the Cake',
    title: 'Step 15 — Slice the Cake',
    instruction:
      'Wait until the marble cake is completely cool to room temperature, then slice gently into 10 neat wedges using a sharp serrated bread knife with light sawing strokes—revealing the dramatic vanilla and rich chocolate swirls inside the soft, moist crumb.',
    durationHint: '2 min',
    tip: 'Wipe the serrated knife clean with a damp cloth between cuts for bakery-sharp marble slices.',
    image: EGGLESS_MARBLE_IMAGES.step15,
    imageAlt:
      'Whole homemade eggless marble cake on a white plate with one freshly cut slice revealing vivid vanilla and dark chocolate swirl ribbons.',
    imageCaption: 'Slice with a sharp serrated knife once 100% cool to showcase clean vanilla-chocolate swirls.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Final Serving',
    title: 'Step 16 — Final Serving',
    instruction:
      'Plate each moist, fluffy wedge of eggless marble cake with a dessert fork and enjoy plain alongside hot tea, coffee, or milk—or finish the cooled cake with optional chocolate ganache, vanilla buttercream, chocolate glaze, or a light dusting of powdered sugar below.',
    durationHint: '1 min',
    tip: 'Plain eggless marble cake shines on its own; add any optional glaze or frosting only after the cake cools completely.',
    image: EGGLESS_MARBLE_IMAGES.step16,
    imageAlt:
      'Plated wedge of Super Easy Eggless Marble Cake beside a silver dessert fork on a white plate, highlighting bold chocolate-vanilla swirls and a tender crumb.',
    imageCaption: 'Serve your soft, moist eggless marble cake plain or dressed with an optional finishing touch below.',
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

export const EGGLESS_MARBLE_OPTIONAL_FINISHES = {
  title: 'Optional Frosting & Finishing Ideas (All Egg-Free)',
  summary:
    'A classic eggless marble cake is rich, aromatic, and meant to be enjoyed completely plain so the golden-and-cocoa swirl top shines. If you want an extra celebration finish, wait until the cake cools 100% and choose any of these four optional egg-free ideas.',
  options: [
    {
      name: '1. Glossy Chocolate Ganache',
      prepTime: '6 min',
      ingredients: [
        '120 g dark or semi-sweet chocolate, finely chopped',
        '120 ml (½ cup) heavy cream (or full-fat coconut cream for dairy-free)',
      ],
      method:
        'Warm the cream until just steaming (do not boil), pour over chopped chocolate, let sit 2 minutes, then stir gently from the centre outward until smooth and glossy.',
      applicationAndDecor:
        'Cool 10 minutes until slightly thickened, then drizzle over the top of the cooled marble cake so ribbons cascade down the sides.',
      storageNote:
        'Contains dairy cream—refrigerate airtight up to 3–4 days and rest slices 15 minutes before serving.',
    },
    {
      name: '2. Classic Vanilla Buttercream',
      prepTime: '6 min',
      ingredients: [
        '115 g (½ cup) unsalted butter, softened',
        '200 g (1⅔ cups) sifted powdered / icing sugar',
        '1½–2 tbsp whole milk + 1 tsp pure vanilla extract + pinch of salt',
      ],
      method:
        'Beat softened butter 2 minutes until creamy, gradually mix in sifted icing sugar on low speed, then whip with vanilla, salt, and milk until light and spreadable.',
      applicationAndDecor:
        'Spread a light rustic swirl over the cooled top or pipe simple border rosettes; garnish lightly with chocolate curls.',
      storageNote:
        'Keep covered in a cool room briefly for same-day serving, or refrigerate airtight up to 4 days.',
    },
    {
      name: '3. Quick Chocolate Glaze',
      prepTime: '4 min',
      ingredients: [
        '90 g (¾ cup) sifted powdered / icing sugar',
        '15 g (2 tbsp) sifted unsweetened cocoa powder',
        '2–3 tbsp warm milk + ½ tsp pure vanilla extract',
      ],
      method:
        'Whisk sifted icing sugar, cocoa powder, vanilla, and 2 tablespoons warm milk until pourable and glossy, adding up to 1 extra tablespoon milk only if needed.',
      applicationAndDecor:
        'Spoon over the completely cooled marble cake for a crisp thin chocolate sheen that sets cleanly in 15–20 minutes.',
      storageNote:
        'Store airtight in a cool dry spot briefly, or refrigerate in warm or humid kitchens.',
    },
    {
      name: '4. Light Dusting of Powdered Sugar',
      prepTime: '1 min',
      ingredients: ['1–2 tbsp powdered / icing sugar'],
      method:
        'Place icing sugar into a small fine-mesh tea strainer right before serving.',
      applicationAndDecor:
        'Tap lightly across the cooled marble top for a delicate bakery snow effect that still lets the dark cocoa swirl shine through.',
      storageNote:
        'Dust fresh just before serving, as stored moisture gradually dissolves powdered sugar.',
    },
  ] as OptionalFinishOption[],
} as const;

export const EGGLESS_MARBLE_TIPS = [
  {
    title: 'Use Room-Temperature Yogurt & Milk',
    detail:
      'Setting plain yogurt and milk out 20–30 minutes before mixing helps the oil emulsify seamlessly and supports an even, fluffy oven rise.',
  },
  {
    title: 'Measure Flour Accurately by Weight',
    detail:
      'Weighing 250 g all-purpose flour (or spooning and levelling gently) stops excess flour from making an eggless marble cake dry or heavy.',
  },
  {
    title: 'Do Not Overmix the Batter',
    detail:
      'Once flour meets liquid, fold gently and stop the second dry streaks disappear—excess mixing develops gluten and toughens the crumb.',
  },
  {
    title: 'Keep Both Batters at a Similar Consistency',
    detail:
      'Always bloom cocoa powder with 2–3 tablespoons of warm milk before folding into half the batter so the chocolate portion stays as fluid as the vanilla portion.',
  },
  {
    title: 'Avoid Over-Swirling the Batter',
    detail:
      'Use only 3–4 gentle figure-eight or circular passes with a skewer; extra swirling blends vanilla and cocoa together into one flat brown colour.',
  },
  {
    title: 'Preheat the Oven Properly',
    detail:
      'Because baking soda reacts immediately with yogurt and vinegar, a fully preheated 175°C (350°F) oven captures maximum lift right away.',
  },
  {
    title: 'Avoid Opening the Oven Door Too Early',
    detail:
      'Keep the oven shut for at least the first 30 minutes so cool drafts cannot cause the rising eggless centre to dip or collapse.',
  },
  {
    title: 'Check Doneness Before Removing the Cake',
    detail:
      'Test the thickest centre with a clean toothpick from minute 35 onward—look for a clean pick or 1–2 moist crumbs, never wet batter.',
  },
  {
    title: 'Allow the Cake to Cool Before Slicing',
    detail:
      'Resting 10–15 minutes in the pan and cooling completely on a wire rack firms up the tender crumb so every wedge shows sharp marble swirls.',
  },
];

export const EGGLESS_MARBLE_STORAGE_NOTE =
  'Food Safety & Best Freshness: Cool the eggless marble cake completely before sealing in an airtight container. Plain unfrosted cake keeps well for a short period at a cool, dry room temperature (under 21°C / 70°F) when conditions are safe; in hot or humid weather—or whenever finished with ganache, cream, or perishable frosting—refrigerate promptly and keep unrefrigerated serving time under 2 hours.';

export const EGGLESS_MARBLE_STORAGE = [
  {
    method: 'Cool Room Temp (Plain)',
    duration: 'Short-term (2–3 days)',
    detail:
      'Keep completely cooled plain marble cake sealed in an airtight container in a cool, dry kitchen; cover cut faces with parchment to prevent drying.',
  },
  {
    method: 'Refrigerator (Warm / Frosted)',
    duration: 'Up to 4–5 days',
    detail:
      'Always refrigerate in hot or humid weather or when topped with ganache or buttercream. Oil keeps chilled crumb soft; rest slices 10–15 minutes before eating.',
  },
  {
    method: 'Freezer (Whole or Slices)',
    duration: 'Up to 2–3 months',
    detail:
      'Wrap the cooled whole cake or individual slices tightly in plastic wrap plus a layer of foil or freezer bag to lock out freezer odour.',
  },
  {
    method: 'Safe Thawing',
    duration: 'Overnight fridge / 1 hr slice',
    detail:
      'Thaw wrapped whole cakes overnight in the refrigerator (or individual wrapped slices ~1 hour in a cool room) before unwrapping to retain moisture.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const EGGLESS_MARBLE_FAQS: FaqItem[] = [
  {
    question: 'What ingredients replace eggs in an eggless marble cake?',
    answer:
      'Plain yogurt is a useful egg replacement in this eggless marble cake. It adds moisture and helps create a soft, tender crumb. Baking powder and baking soda help the cake rise, while vinegar reacts with baking soda to support the leavening process. The correct balance of yogurt, milk and raising agents is important for a light cake. Do not add eggs to this recipe.',
  },
  {
    question:
      'How do I get a distinct marble swirl without muddling the vanilla and chocolate batters?',
    answer:
      'First, prepare the vanilla batter and divide it into two portions. Mix cocoa powder with a little warm milk, then gently combine it with one portion of the batter. Add alternating spoonfuls of vanilla and chocolate batter into the prepared cake pan. Use a skewer or thin knife to make a few gentle figure-eight or circular movements. Avoid excessive swirling because it can blend the two colours and remove the distinct marble pattern.',
  },
  {
    question: 'Why did my eggless marble cake turn out dense or heavy?',
    answer:
      'A dense cake can result from overmixing, adding too much flour, using expired baking powder or baking soda, or using batter with an incorrect consistency. Too much mixing can develop excess gluten and make the crumb heavy. Measure ingredients accurately, sift the dry ingredients, use fresh raising agents and fold the batter gently until just combined. Also check that the oven is properly preheated.',
  },
  {
    question: 'Why did my cake sink in the middle or fail to rise properly?',
    answer:
      'A cake may sink if the oven door is opened too early, the batter is overmixed, the raising agents are expired or the centre is underbaked. Incorrect ingredient proportions can also affect the cake structure. Measure the ingredients carefully, preheat the oven, avoid disturbing the cake during the early baking stage and check the centre with a toothpick before removing it from the oven.',
  },
  {
    question: 'How do I keep the chocolate batter from becoming thicker than the vanilla batter?',
    answer:
      'Cocoa powder absorbs moisture, so the chocolate batter can become thicker than the vanilla batter. Mix the cocoa powder with a small amount of warm milk before adding it to the reserved batter. Add the mixture gradually and adjust with a little more milk if necessary. The chocolate and vanilla batters should have similar consistency so they spread and swirl properly.',
  },
  {
    question: 'Can I bake an eggless marble cake in a kadai or pressure cooker without an oven?',
    answer:
      "Yes, an eggless marble cake can be prepared in a heavy-bottomed kadai or a suitable pressure cooker using an appropriate baking setup. Place a heat-safe stand inside the cookware and preheat it according to the equipment's instructions. Use a cake pan that fits comfortably, keep the cookware covered and bake over low heat. Never use the pressure cooker with its pressure regulator or weight in place for this method. Follow the manufacturer's safety guidance and never heat an empty or unsuitable vessel in a way that could damage it.",
  },
  {
    question: 'What is the best temperature and baking time for an eggless marble cake in an oven?',
    answer:
      "A typical starting point for an 8-inch eggless marble cake is a preheated oven at approximately 170–180°C (340–350°F). Baking may take around 35–45 minutes, depending on the oven, pan and batter depth. Start checking near the lower end of the range. Insert a toothpick into the centre; it should come out clean or with a few moist crumbs, not wet batter. Use the final recipe's verified temperature and timing.",
  },
  {
    question: 'Can I substitute whole wheat flour (atta) for all-purpose flour (maida)?',
    answer:
      'Yes, you can use whole wheat flour, but the cake may become slightly denser and have a more noticeable whole-wheat flavour. Whole wheat flour absorbs liquid differently, so the batter may need a small adjustment in milk. For a softer texture, you can start by replacing only part of the all-purpose flour with whole wheat flour. Avoid changing the flour quantity and liquid proportions without checking the batter consistency.',
  },
  {
    question: 'How can I make an eggless marble cake vegan or dairy-free?',
    answer:
      'To make this recipe dairy-free, use an unsweetened plant-based yogurt and an unflavoured plant milk such as soy milk. Check that the sugar, cocoa powder and other ingredients are suitable for a vegan diet. Use a neutral vegetable oil instead of butter. Plant-based yogurt acidity and consistency can vary, so adjust the liquid carefully and test the batter consistency before baking. The result may differ slightly from the original version.',
  },
  {
    question: 'How long does an eggless marble cake stay fresh, and what is the best way to store it?',
    answer:
      'Allow the cake to cool completely before storing it in an airtight container. Its freshness depends on the room temperature, humidity and ingredients used. In a cool environment, a plain cake may remain good for a short period at room temperature; in hot or humid conditions, refrigeration is the safer choice. For longer storage, wrap the cake or individual slices securely and freeze them. Thaw in the refrigerator or under suitable safe conditions before serving. Cakes with perishable frosting or filling should be refrigerated.',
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

export const EGGLESS_MARBLE_RELATED_FEATURED: RelatedFeaturedCard[] = [
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-sponge-cake-recipe',
    title: 'Eggless Sponge Cake Recipe – Soft, Fluffy & Light Homemade Cake',
    summary:
      'Feather-light homemade eggless vanilla sponge cake baked with plain yogurt, milk, oil, and vinegar.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/eggless-sponge-cake-hero.webp',
    imageAlt: 'Homemade eggless vanilla sponge cake with a soft fluffy crumb and freshly cut slices.',
    prepMinutes: 15,
    cookMinutes: 30,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe',
    title: 'Easy Eggless Vanilla Cake Recipe (Soft, Moist & Fluffy)',
    summary:
      'Moist everyday homemade egg-free vanilla cake made with neutral oil, plain yogurt, and acidified milk.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/eggless-vanilla-cake-hero.jpg',
    imageAlt: 'Easy Eggless Vanilla Cake sliced on an ivory plate showing soft moist crumb.',
    prepMinutes: 15,
    cookMinutes: 36,
  },
  {
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/marble-cake-recipe',
    title: 'Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
    summary:
      'Classic buttery vanilla and dark cocoa swirl marble cake with bold contrasting ribbons.',
    badge: 'Vanilla & Sponge Cakes',
    image: '/src/assets/images/marble-cake-hero.jpg',
    imageAlt: 'Classic homemade Marble Cake sliced to reveal golden vanilla and rich chocolate swirls.',
    prepMinutes: 20,
    cookMinutes: 40,
  },
];

export const EGGLESS_MARBLE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

export function calculateEgglessMarbleNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    EGGLESS_MARBLE_META.minServings,
    Math.min(
      EGGLESS_MARBLE_META.maxServings,
      Math.round(servings) || EGGLESS_MARBLE_META.baseServings,
    ),
  );
  const scale = safeServings / EGGLESS_MARBLE_META.baseServings;

  const baseTotals = EGGLESS_MARBLE_INGREDIENTS.filter(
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

  const base = EGGLESS_MARBLE_META.baseServings;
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

export function formatEgglessMarbleScaledQuantity(value: number): string {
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

export function formatEgglessMarbleCupFraction(cups: number): string {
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
