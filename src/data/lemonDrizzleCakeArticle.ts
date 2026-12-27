export const LEMON_DRIZZLE_SLUG = 'easy-lemon-drizzle-cake';
export const LEMON_DRIZZLE_PATH =
  '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake';

export const LEMON_DRIZZLE_IMAGES = {
  hero: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
  heroAlt:
    'Easy Lemon Drizzle Cake sliced on a white serving platter showing a moist golden lemon crumb, sweet lemon glaze ribbons, fresh grated lemon zest, and halved yellow lemons.',
  ingredients: '/src/assets/images/lemon-drizzle-cake-ingredients.webp',
  ingredientsAlt:
    'Measured lemon drizzle cake ingredients neatly arranged on a kitchen counter: self-raising flour, caster sugar, softened unsalted butter cubes, fresh eggs, milk, baking powder, salt, grated lemon zest, freshly squeezed lemon juice, and a whole lemon.',
  step01: '/src/assets/images/prepare-lemon-loaf-tin.webp',
  step02: '/src/assets/images/zest-and-juice-fresh-lemons.webp',
  step03: '/src/assets/images/sift-cake-flour.webp',
  step04: '/src/assets/images/cream-butter-and-sugar.webp',
  step05: '/src/assets/images/add-eggs-to-cake-batter.webp',
  step06: '/src/assets/images/add-fresh-lemon-zest.webp',
  step07: '/src/assets/images/fold-flour-into-lemon-batter.webp',
  step08: '/src/assets/images/lemon-cake-batter-consistency.webp',
  step09: '/src/assets/images/fill-lemon-loaf-tin.webp',
  step10: '/src/assets/images/lemon-cake-baking-in-oven.webp',
  step11: '/src/assets/images/check-lemon-cake-doneness.webp',
  step12: '/src/assets/images/prepare-lemon-sugar-drizzle.webp',
  step13: '/src/assets/images/pierce-warm-lemon-cake.webp',
  step14: '/src/assets/images/pour-lemon-drizzle-over-cake.webp',
  step15: '/src/assets/images/cool-lemon-drizzle-loaf.webp',
  step16: '/src/assets/images/mix-smooth-lemon-glaze.webp',
  step17: '/src/assets/images/decorate-lemon-loaf-with-glaze.webp',
  step18: '/src/assets/images/slice-lemon-drizzle-cake.webp',
  finalServing: '/src/assets/images/serve-lemon-drizzle-cake.webp',
} as const;

export const LEMON_DRIZZLE_META = {
  title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
  seoTitle: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
  metaDescription:
    'Bake an Easy Lemon Drizzle Cake with a soft, fluffy crumb, bright fresh lemon zest, classic crunchy lemon sugar drizzle, and optional smooth lemon glaze. Includes 1–20 serving & nutrition calculators, grams-to-cups converter, 18 illustrated steps, and 10 FAQs.',
  shortSummary:
    'A classic homemade lemon drizzle loaf cake baked with softened butter, fresh lemon zest, and a bright lemon-sugar drizzle that soaks into the warm sponge for a tender, fluffy crumb and a delicate crisp sugar top—plus an optional smooth icing-sugar lemon glaze for cooled loaves.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Lemon and Citrus Cakes',
  subcategorySlug: 'lemon-and-citrus-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-25',
  lastUpdated: '2026-12-25',
  prepMinutes: 20,
  cookMinutes: 45,
  coolMinutes: 45,
  totalMinutes: 110,
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 160,
  ovenTempFahrenheit: 350,
  panSize: 'One 2 lb loaf tin (approx. 23 × 13 cm / 9 × 5 inches)',
  baseServings: 10,
  yieldRangeLabel: '10–12 slices',
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  cuisine: 'British & International Home Baking',
  dietaryLabel: 'Vegetarian (Contains Eggs, Dairy & Wheat)',
  tags: [
    'Lemon Drizzle Cake',
    'Moist & Fluffy',
    'Fresh Lemon Zest',
    'Crunchy Sugar Top',
    'Classic Loaf Cake',
  ],
  keywords: [
    'lemon drizzle cake recipe',
    'easy lemon drizzle cake',
    'moist lemon drizzle cake',
    'fluffy lemon cake',
    'lemon cake with sweet lemon glaze',
    'homemade lemon drizzle cake',
    'tangy lemon cake recipe',
    'classic lemon drizzle loaf cake',
    'lemon sugar drizzle cake',
    'easy homemade lemon cake',
  ].join(', '),
} as const;

export interface LemonQuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const LEMON_DRIZZLE_QUICK_JUMP: LemonQuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface LemonNutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

/**
 * USDA-reference batch totals for the 10-slice 2 lb Lemon Drizzle Loaf Cake
 * including the classic warm lemon sugar drizzle (225 g butter, 225 g caster sugar,
 * 4 large eggs, 225 g self-raising flour, 2 tbsp milk, zest of 2 lemons, ½ tsp baking powder,
 * pinch of salt, plus 100 g drizzle sugar & 60 ml lemon juice). Excludes optional smooth glaze.
 */
export const LEMON_DRIZZLE_BASE_BATCH_NUTRITION: LemonNutritionMetrics = {
  calories: 3993,
  proteinG: 50.8,
  carbsG: 501.6,
  fatG: 204.8,
  saturatedFatG: 122.8,
  fibreG: 7.6,
  sugarG: 330.2,
  sodiumMg: 1990,
};

export function calculateLemonDrizzleNutrition(servings: number): {
  servings: number;
  perServing: LemonNutritionMetrics;
  batchTotal: LemonNutritionMetrics;
} {
  const safeServings = Math.max(
    LEMON_DRIZZLE_META.minServings,
    Math.min(LEMON_DRIZZLE_META.maxServings, Math.round(servings) || LEMON_DRIZZLE_META.baseServings),
  );
  const perScale = 1 / LEMON_DRIZZLE_META.baseServings;
  const batchScale = safeServings / LEMON_DRIZZLE_META.baseServings;

  const scaleMetrics = (factor: number): LemonNutritionMetrics => ({
    calories: Math.round(LEMON_DRIZZLE_BASE_BATCH_NUTRITION.calories * factor),
    proteinG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.proteinG * factor).toFixed(1)),
    carbsG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.carbsG * factor).toFixed(1)),
    fatG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.fatG * factor).toFixed(1)),
    saturatedFatG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.saturatedFatG * factor).toFixed(1)),
    fibreG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.fibreG * factor).toFixed(1)),
    sugarG: Number((LEMON_DRIZZLE_BASE_BATCH_NUTRITION.sugarG * factor).toFixed(1)),
    sodiumMg: Math.round(LEMON_DRIZZLE_BASE_BATCH_NUTRITION.sodiumMg * factor),
  });

  return {
    servings: safeServings,
    perServing: scaleMetrics(perScale),
    batchTotal: scaleMetrics(batchScale),
  };
}

export type LemonIngredientGroup =
  | 'Lemon Cake Batter'
  | 'Classic Crunchy Lemon Drizzle (Warm Cake)'
  | 'Optional Smooth Lemon Glaze (Cooled Cake)';

export interface LemonIngredientItem {
  id: string;
  group: LemonIngredientGroup;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  notes?: string;
}

export const LEMON_DRIZZLE_INGREDIENTS: LemonIngredientItem[] = [
  // Lemon Cake Batter
  {
    id: 'ldc-butter',
    group: 'Lemon Cake Batter',
    name: 'Unsalted butter, softened',
    amount: 225,
    unit: 'g',
    altMeasure: '1 cup / 2 sticks',
    notes: 'Soft to the touch at room temperature, not melted or oily',
  },
  {
    id: 'ldc-caster-sugar',
    group: 'Lemon Cake Batter',
    name: 'Caster sugar (superfine sugar)',
    amount: 225,
    unit: 'g',
    altMeasure: '1 cup + 1 tbsp',
    notes: 'Fine white granulated sugar also works cleanly if caster sugar is unavailable',
  },
  {
    id: 'ldc-eggs',
    group: 'Lemon Cake Batter',
    name: 'Large eggs, room temperature',
    amount: 4,
    unit: 'large',
    altMeasure: 'approx. 200 g shelled',
    notes: 'Bring to room temperature so the creamed butter stays emulsified',
  },
  {
    id: 'ldc-sr-flour',
    group: 'Lemon Cake Batter',
    name: 'Self-raising flour, sifted',
    amount: 225,
    unit: 'g',
    altMeasure: '1¾ cups',
    notes: 'No self-raising flour? Whisk 225 g plain (all-purpose) flour with 2¼ tsp baking powder',
  },
  {
    id: 'ldc-lemons',
    group: 'Lemon Cake Batter',
    name: 'Fresh unwaxed lemons (zest for batter, juice for drizzle)',
    amount: 2,
    unit: 'medium-large',
    altMeasure: 'approx. 2 tbsp zest + 60 ml juice',
    notes: 'Finely grate only the bright yellow peel—avoid the bitter white pith',
  },
  {
    id: 'ldc-milk',
    group: 'Lemon Cake Batter',
    name: 'Whole milk, room temperature (only if needed)',
    amount: 2,
    unit: 'tbsp',
    altMeasure: '30 ml',
    notes: 'Add 1–2 tbsp only if the batter feels stiff; it should drop slowly off a spoon',
  },
  {
    id: 'ldc-bp',
    group: 'Lemon Cake Batter',
    name: 'Baking powder (gentle extra lift)',
    amount: 0.5,
    unit: 'tsp',
    altMeasure: '2 g',
    notes: 'Helps a deep 2 lb loaf rise evenly; use 2¼ tsp total if substituting plain flour',
  },
  {
    id: 'ldc-salt',
    group: 'Lemon Cake Batter',
    name: 'Fine sea salt',
    amount: 0.125,
    unit: 'tsp',
    altMeasure: 'small pinch',
    notes: 'Sharpens bright citrus notes and balances the sweet drizzle',
  },

  // Classic Crunchy Lemon Drizzle
  {
    id: 'ldc-drizzle-sugar',
    group: 'Classic Crunchy Lemon Drizzle (Warm Cake)',
    name: 'Granulated sugar (or caster sugar)',
    amount: 100,
    unit: 'g',
    altMeasure: '½ cup',
    notes: 'Granulated sugar creates the classic crisp, sparkling sugar crust on the warm loaf',
  },
  {
    id: 'ldc-drizzle-juice',
    group: 'Classic Crunchy Lemon Drizzle (Warm Cake)',
    name: 'Freshly squeezed lemon juice',
    amount: 60,
    unit: 'ml',
    altMeasure: '¼ cup / approx. 4 tbsp',
    notes: 'Juice from the 2 zested lemons; stir briefly so sugar stays slushy, not fully dissolved',
  },

  // Optional Smooth Lemon Glaze
  {
    id: 'ldc-glaze-sugar',
    group: 'Optional Smooth Lemon Glaze (Cooled Cake)',
    name: 'Icing sugar (powdered / confectioners’ sugar), sifted',
    amount: 100,
    unit: 'g',
    altMeasure: '¾ cup + 2 tbsp',
    notes: 'Optional separate finish—apply only once the loaf is completely cool',
  },
  {
    id: 'ldc-glaze-juice',
    group: 'Optional Smooth Lemon Glaze (Cooled Cake)',
    name: 'Freshly squeezed lemon juice (for smooth glaze)',
    amount: 25,
    unit: 'ml',
    altMeasure: '1½–2 tbsp',
    notes: 'Add ½ tbsp at a time until thick, glossy, and slow to ribbon off a spoon',
  },
];

export interface LemonConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const LEMON_DRIZZLE_CONVERTER_INGREDIENTS: LemonConverterIngredient[] = [
  {
    id: 'butter',
    label: 'Unsalted Butter',
    gramsPerCup: 227,
    defaultGrams: 225,
    note: '1 US cup equals 2 sticks (227 g); standard UK blocks are 250 g.',
  },
  {
    id: 'caster-sugar',
    label: 'Caster Sugar (Superfine)',
    gramsPerCup: 200,
    defaultGrams: 225,
    note: 'Dissolves quickly into softened butter for a finer, lighter sponge crumb.',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated Sugar',
    gramsPerCup: 200,
    defaultGrams: 100,
    note: 'Coarser crystals resist full dissolving in lemon juice to build a crisp drizzle crust.',
  },
  {
    id: 'icing-sugar',
    label: 'Icing Sugar (Powdered)',
    gramsPerCup: 120,
    defaultGrams: 100,
    note: 'Very light and airy—always sift before mixing into smooth lemon glaze.',
  },
  {
    id: 'self-raising-flour',
    label: 'Self-Raising Flour',
    gramsPerCup: 125,
    defaultGrams: 225,
    note: 'Spoon and level gently if measuring by cups; weighing in grams prevents dense loaves.',
  },
  {
    id: 'plain-flour',
    label: 'Plain / All-Purpose Flour',
    gramsPerCup: 125,
    defaultGrams: 225,
    note: 'To replace 225 g self-raising flour, whisk 225 g plain flour with 2¼ tsp baking powder.',
  },
  {
    id: 'lemon-juice',
    label: 'Fresh Lemon Juice',
    gramsPerCup: 244,
    defaultGrams: 60,
    note: 'Two medium-large juicy lemons typically yield 55–70 ml (about ¼ cup).',
  },
  {
    id: 'milk',
    label: 'Whole Milk',
    gramsPerCup: 245,
    defaultGrams: 30,
    note: '1 US tablespoon equals 15 ml; use room-temperature milk so the butter batter stays smooth.',
  },
  {
    id: 'baking-powder',
    label: 'Baking Powder',
    gramsPerCup: 230,
    defaultGrams: 2.5,
    note: '1 level teaspoon weighs roughly 4.5–5 g; half a teaspoon weighs about 2–2.5 g.',
  },
];

export interface LemonEquipmentItem {
  name: string;
  detail: string;
  iconKey: 'tin' | 'flame' | 'bowl' | 'scale' | 'utensils' | 'sparkles';
}

export const LEMON_DRIZZLE_EQUIPMENT: LemonEquipmentItem[] = [
  {
    name: '2 lb Loaf Tin (approx. 23 × 13 cm)',
    detail: 'Standard 9 × 5-inch metal loaf pan lined with parchment overhang for clean lifting.',
    iconKey: 'tin',
  },
  {
    name: 'Oven (Conventional or Fan)',
    detail: 'Preheated accurately to 175°C (160°C fan / 350°F) on the middle rack.',
    iconKey: 'flame',
  },
  {
    name: 'Large Mixing Bowl',
    detail: 'Gives plenty of space to cream butter and sugar airy and fold flour gently.',
    iconKey: 'bowl',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    detail: 'Weighing butter, sugar, and flour in grams guarantees balanced, repeatable loaves.',
    iconKey: 'scale',
  },
  {
    name: 'Electric Hand Mixer or Wire Whisk',
    detail: 'Whips pale, aerated butter and sugar effortlessly in 3–4 minutes.',
    iconKey: 'utensils',
  },
  {
    name: 'Fine Grater or Zester',
    detail: 'Lifts fragrant yellow lemon peel cleanly without scraping the bitter white pith.',
    iconKey: 'sparkles',
  },
  {
    name: 'Fine-Mesh Sieve',
    detail: 'Aerates self-raising flour and removes lumps from optional icing sugar.',
    iconKey: 'bowl',
  },
  {
    name: 'Silicone Spatula',
    detail: 'Folds sifted flour cleanly without knocking out air and scrapes down bowl edges.',
    iconKey: 'utensils',
  },
  {
    name: 'Wooden Skewer or Toothpick',
    detail: 'Tests centre doneness and pierces neat channels across the warm loaf for the drizzle.',
    iconKey: 'sparkles',
  },
  {
    name: 'Wire Cooling Rack',
    detail: 'Circulates air underneath the loaf so the sides stay crisp rather than steamy.',
    iconKey: 'tin',
  },
];

export interface LemonStepItem {
  stepNumber: number;
  stageLabel: string;
  title: string;
  durationHint?: string;
  isOptional?: boolean;
  image: string;
  imageAlt: string;
  imageCaption: string;
  imagePosition?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImageCaption?: string;
  secondaryImagePosition?: string;
  instruction: string;
  tip?: string;
}

export const LEMON_DRIZZLE_STEPS: LemonStepItem[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Prepare the Oven and Loaf Tin',
    durationHint: '3 min',
    image: LEMON_DRIZZLE_IMAGES.step01,
    imageAlt:
      'A 2 lb rectangular metal loaf tin neatly greased and lined with white baking parchment with overhanging edges.',
    imageCaption: 'Step 1 — Line a 2 lb (23 × 13 cm) loaf tin cleanly with baking parchment.',
    imagePosition: 'object-center',
    instruction:
      'Preheat your oven to 175°C (160°C fan / 350°F) with a rack positioned in the centre. Lightly grease a 2 lb loaf tin (approx. 23 × 13 cm / 9 × 5 inches) with a smear of butter, then line the base and long sides with a strip of baking parchment leaving a small overhang on the sides so the cooled loaf lifts out cleanly without disturbing the drizzle crust.',
    tip: 'Crisp-folding the parchment corners keeps the loaf sides tidy and prevents batter from sneaking under the paper.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Citrus Prep',
    title: 'Prepare the Lemons',
    durationHint: '4 min',
    image: LEMON_DRIZZLE_IMAGES.step02,
    imageAlt:
      'Fresh bright yellow lemon zest piled beside a fine stainless-steel zester and a glass bowl filled with freshly squeezed lemon juice.',
    imageCaption: 'Step 2 — Finely zest the washed lemons first, then squeeze and strain their juice.',
    imagePosition: 'object-center',
    instruction:
      'Wash and thoroughly dry 2 medium-large unwaxed lemons. Using a fine grater or microplane zester, finely grate only the bright yellow outer skin into a small dish—stop before reaching the pale white pith underneath, which tastes bitter. Halve the zested lemons and squeeze out roughly 60 ml (¼ cup) of fresh lemon juice, straining away any seeds and setting the juice aside for the drizzle.',
    tip: 'Always zest whole lemons before slicing them in half—trying to grate squeezed lemon halves is awkward and messy.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Dry Mix',
    title: 'Measure and Prepare the Dry Ingredients',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step03,
    imageAlt:
      'Self-raising flour being sifted through a fine stainless-steel sieve into a clear glass bowl.',
    imageCaption: 'Step 3 — Sift the self-raising flour, baking powder, and salt together for a light crumb.',
    imagePosition: 'object-center',
    instruction:
      'Weigh 225 g self-raising flour (or 225 g plain flour plus 2¼ tsp baking powder) accurately on a digital kitchen scale. Sift the flour together with ½ tsp baking powder (if using for extra loaf lift) and a small pinch of fine salt into a clean mixing bowl. Sifting breaks up compacted flour pockets and disperses the raising agent evenly so the cake rises level.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Creaming',
    title: 'Cream the Butter and Sugar',
    durationHint: '3–4 min',
    image: LEMON_DRIZZLE_IMAGES.step04,
    imageAlt:
      'Softened unsalted butter and caster sugar creamed pale, light, and fluffy with an electric hand mixer in a glass mixing bowl.',
    imageCaption: 'Step 4 — Beat softened butter and caster sugar until visibly pale, airy, and fluffy.',
    imagePosition: 'object-center',
    instruction:
      'Place 225 g softened unsalted butter and 225 g caster sugar into a large mixing bowl. Beat with an electric hand mixer on medium-high speed (or vigorously with a wooden spoon) for 3–4 minutes, scraping down the sides halfway through, until the mixture transforms from dense yellow butter into a pale, creamy, whipped texture full of tiny air pockets.',
    tip: 'Properly creamed butter and sugar builds the fluffy lift of a classic lemon drizzle loaf—do not rush past the pale, fluffy stage.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Emulsifying',
    title: 'Add the Eggs',
    durationHint: '2–3 min',
    image: LEMON_DRIZZLE_IMAGES.step05,
    imageAlt:
      'A whole egg added to the creamed butter and sugar mixture with electric beaters ready to mix smoothly.',
    imageCaption: 'Step 5 — Beat in the room-temperature eggs one at a time until fully emulsified.',
    imagePosition: 'object-center',
    instruction:
      'Crack 4 room-temperature large eggs into a small cup one at a time and beat each egg thoroughly into the creamed butter mixture before adding the next. Scraping down the bowl between additions keeps the emulsion glossy. If the batter ever begins to look slightly grainy or curdled after the third or fourth egg, stir in 1 tablespoon of the measured flour with the last egg to pull it back smooth.',
    tip: 'Cold eggs straight from the fridge chill the softened butter and are the most common cause of a curdled-looking cake batter.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Flavouring',
    title: 'Add the Lemon Zest',
    durationHint: '1 min',
    image: LEMON_DRIZZLE_IMAGES.step06,
    imageAlt:
      'Bright yellow freshly grated lemon zest scattered across the pale creamed cake batter before mixing.',
    imageCaption: 'Step 6 — Mix the fresh lemon zest into the butter-egg base to infuse natural citrus aroma.',
    imagePosition: 'object-center',
    instruction:
      'Tip the finely grated zest of both lemons into the creamed butter-and-egg mixture and mix briefly on low speed for 15–20 seconds until the golden flecks are distributed evenly throughout. Adding zest into the fat-rich base allows the butter to capture and carry the fragrant lemon essential oils right through the finished crumb.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Folding',
    title: 'Incorporate the Flour',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step07,
    imageAlt:
      'Sifted flour resting on top of the lemon cake batter as a pink silicone spatula begins folding it gently together.',
    imageCaption: 'Step 7 — Fold the sifted dry ingredients gently into the batter with a spatula.',
    imagePosition: 'object-center',
    instruction:
      'Add the sifted flour mixture in two additions and fold gently with a silicone spatula (or mix on the lowest mixer speed for just a few seconds), sweeping around the edge and cutting cleanly through the centre. Stop as soon as the final streaks of dry flour disappear—overmixing develops gluten and turns a fluffy sponge dense or rubbery.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Consistency',
    title: 'Check the Batter Consistency',
    durationHint: '1 min',
    image: LEMON_DRIZZLE_IMAGES.step08,
    imageAlt:
      'Smooth, glossy pale-yellow lemon cake batter dropping softly in a thick ribbon from a silicone spatula.',
    imageCaption: 'Step 8 — Aim for a smooth, thick, spoonable dropping consistency (add 1–2 tbsp milk only if stiff).',
    imagePosition: 'object-center',
    instruction:
      'Lift a spoonful of batter to test its dropping consistency: it should be smooth, glossy, thick, and drop slowly off the spatula with a soft shake. If the batter clings stiffly (which can happen with smaller eggs or drier flour), gently fold in 1 to 2 tablespoons of room-temperature milk, one tablespoon at a time, until it reaches a soft, spoonable consistency.',
    tip: 'Avoid adding extra lemon juice to thin the raw batter—keep the juice for the warm drizzle so the batter stays light and balanced.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Panning',
    title: 'Transfer Batter into the Tin',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step09,
    imageAlt:
      'Smooth lemon cake batter transferred into the parchment-lined 2 lb loaf tin and levelled evenly.',
    imageCaption: 'Step 9 — Spoon the lemon batter into the lined loaf tin and smooth the surface gently.',
    imagePosition: 'object-center',
    instruction:
      'Scrape all of the lemon cake batter into the parchment-lined 2 lb loaf tin using your silicone spatula. Spread the batter neatly into all four corners and level the top smoothly—creating a very slight shallow dip down the centre line encourages a clean, even dome as the loaf rises.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Baking',
    title: 'Bake the Cake',
    durationHint: '45–50 min',
    image: LEMON_DRIZZLE_IMAGES.step10,
    imageAlt:
      'Golden-risen lemon drizzle loaf cake baking steadily on the middle rack inside a warm lit oven.',
    imageCaption: 'Step 10 — Bake at 175°C (160°C fan / 350°F) until golden brown and risen cleanly.',
    imagePosition: 'object-center',
    instruction:
      'Bake on the centre oven rack at 175°C (160°C fan / 350°F) for 45–50 minutes until the loaf is well-risen, lightly golden across the top, and beginning to shrink ever so slightly from the parchment edges. Keep the oven door shut for at least the first 35 minutes so cool air cannot cause the centre to dip. If the top browns quickly after 35 minutes, lay a loose sheet of foil over the tin for the final 10 minutes.',
    tip: 'Home ovens vary widely in true temperature and heat spots—rely on the skewer test rather than the clock alone.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Doneness Check',
    title: 'Check Whether the Cake Is Done',
    durationHint: '1 min',
    image: LEMON_DRIZZLE_IMAGES.step11,
    imageAlt:
      'A wooden skewer inserted straight into the tallest golden centre of the baked lemon loaf cake.',
    imageCaption: 'Step 11 — Test the deepest centre with a skewer: it should come out clean with no wet batter.',
    imagePosition: 'object-[56%_center]',
    instruction:
      'Remove the loaf carefully to a heatproof surface and insert a clean wooden skewer or toothpick deep into the thickest middle section. If the skewer emerges completely clean or with one or two dry cooked crumbs, the cake is baked through. If you see streaks of shiny wet batter clinging to the wood, return the loaf to the oven for 5 more minutes and retest.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Lemon Drizzle',
    title: 'Prepare the Lemon Drizzle',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step12,
    imageAlt:
      'Granulated sugar and freshly squeezed lemon juice being stirred briefly with a metal spoon in a small glass bowl into a snowy slushy drizzle.',
    imageCaption: 'Step 12 — Stir granulated sugar and fresh lemon juice briefly so crystals remain intact.',
    imagePosition: 'object-center',
    instruction:
      'During the last few minutes of baking, combine 100 g granulated (or caster) sugar with approximately 60 ml freshly squeezed lemon juice in a small bowl. Give it a brief stir so the sugar is thoroughly moistened into a snowy, pourable slush—do not heat it or stir until every grain dissolves, because those intact sugar crystals are what dry into the signature crisp, crunchy lemon drizzle topping.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Piercing',
    title: 'Pierce the Warm Cake',
    durationHint: '1 min',
    image: LEMON_DRIZZLE_IMAGES.step13,
    imageAlt:
      'The warm golden baked lemon loaf still in its tin being pierced evenly across the top with a wooden skewer.',
    imageCaption: 'Step 13 — Let the baked loaf settle for 3–5 minutes in the tin, then poke even holes across the top.',
    imagePosition: 'object-center',
    instruction:
      'Leave the baked loaf resting in its lined tin for 3–5 minutes so the delicate crumb settles slightly while remaining hot. Use a wooden skewer to poke neat, evenly spaced holes all over the surface—pushing roughly three-quarters of the way down into the loaf without piercing through the bottom parchment. These tiny channels draw the tangy lemon juice deep into every slice.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Drizzling',
    title: 'Pour the Lemon Drizzle',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step14,
    imageAlt:
      'Tangy lemon-sugar drizzle being spooned and poured evenly across the pierced warm lemon cake inside the loaf tin.',
    imageCaption: 'Step 14 — Spoon the lemon-sugar drizzle slowly over the warm pierced loaf while it is in the tin.',
    imagePosition: 'object-center',
    instruction:
      'Give the lemon-sugar mixture a quick stir to scoop up the sugar crystals from the bottom of the bowl, then spoon it slowly and evenly across the entire warm cake surface, including the edges and corners. Because the loaf is warm and snugly held inside the tin, the bright lemon juice soaks into the sponge while the moistened sugar rests on top and sets into a delicate, tangy crunchy crust as it dries.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Cooling',
    title: 'Cool the Cake',
    durationHint: '45 min',
    image: LEMON_DRIZZLE_IMAGES.step15,
    imageAlt:
      'The glazed golden lemon drizzle loaf cooling undisturbed on a black wire cooling rack.',
    imageCaption: 'Step 15 — Cool the loaf until firm in the tin, then lift by the parchment onto a wire rack.',
    imagePosition: 'object-center',
    instruction:
      'Allow the drizzled cake to cool inside the loaf tin for at least 20–30 minutes so the syrup finishes absorbing and the tender hot crumb sets firmly enough not to break. Use the parchment overhangs to lift the loaf carefully onto a wire cooling rack and let it cool completely to room temperature before slicing or adding any optional icing glaze.',
    tip: 'Trying to turn a freshly drizzled loaf upside down while hot can crack the sponge and smudge the crisp sugar crust—always lift straight up using the parchment.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Optional Glaze',
    title: 'Optional Smooth Lemon Glaze',
    durationHint: '3 min',
    isOptional: true,
    image: LEMON_DRIZZLE_IMAGES.step16,
    imageAlt:
      'Sifted icing sugar and fresh lemon juice being whisked smoothly in a clear glass bowl into a glossy lemon glaze.',
    imageCaption: 'Step 16 (Optional) — Whisk sifted icing sugar with lemon juice only if making the smooth glaze finish.',
    imagePosition: 'object-center',
    instruction:
      'If you prefer a smooth, glossy bakery-style lemon icing instead of—or as a very light decorative accent over—the traditional crunchy drizzle, sift 100 g icing sugar into a small bowl. Whisk in 1½ to 2 tablespoons of fresh lemon juice gradually (half a tablespoon at a time) until completely smooth, opaque, and thick enough to fall from a spoon in a slow ribbon.',
    tip: 'This smooth icing-sugar glaze is an optional separate finish. Keep it thick rather than watery so it drips neatly without soaking the crust.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Optional Finish',
    title: 'Decorate the Cooled Cake',
    durationHint: '3 min',
    isOptional: true,
    image: LEMON_DRIZZLE_IMAGES.step17,
    imageAlt:
      'Smooth glossy white lemon icing glaze drizzled in neat ribbons over the completely cooled loaf cake on a wire rack with fresh lemon zest on top.',
    imageCaption: 'Step 17 (Optional) — Drizzle smooth glaze over the completely cooled loaf and scatter fresh zest.',
    imagePosition: 'object-center',
    instruction:
      'Only once the loaf cake has cooled completely to room temperature, spoon or drizzle the optional smooth lemon glaze back and forth across the top so elegant ribbons cascade slightly down the golden sides. Finish with a light scattering of freshly grated lemon zest while the glaze is still tacky, then let it set for 15–20 minutes before slicing.',
    tip: 'Never pour icing-sugar glaze onto a hot loaf—heat melts powdered sugar into a thin clear runoff instead of setting opaque.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Slice & Serve',
    title: 'Slice and Serve',
    durationHint: '2 min',
    image: LEMON_DRIZZLE_IMAGES.step18,
    imageAlt:
      'Finished Easy Lemon Drizzle Cake sliced cleanly on a white rectangular platter showing its bright golden moist interior and sweet lemon topping.',
    imageCaption: 'Step 18 — Cut thick, neat slices with a serrated bread knife to keep the crisp top intact.',
    imagePosition: 'object-[54%_center]',
    secondaryImage: LEMON_DRIZZLE_IMAGES.finalServing,
    secondaryImageAlt:
      'A single thick slice of moist, fluffy homemade lemon drizzle cake plated on a white dessert plate with a fork and fresh yellow lemons in the background.',
    secondaryImageCaption:
      'Final Serving — Soft, tender lemon crumb paired with a tangy sweet top, ideal alongside afternoon tea or coffee.',
    secondaryImagePosition: 'object-[48%_center]',
    instruction:
      'Transfer the finished lemon drizzle loaf to a serving board or platter and slice with a sharp serrated knife using gentle sawing strokes so the delicate crunchy topping stays crisp without squashing the fluffy yellow crumb. Serve at room temperature alongside hot tea, coffee, or a spoonful of fresh berries.',
  },
];

export interface LemonFinishOption {
  badge: string;
  name: string;
  applyWhen: string;
  textureResult: string;
  ingredients: string[];
  method: string;
  stepLinks: {label: string; href: string}[];
}

export const LEMON_DRIZZLE_FINISHING_OPTIONS = {
  title: 'Lemon Drizzle Finishing Options: Crunchy Sugar Drizzle vs. Smooth Glaze',
  summary:
    'A classic British lemon drizzle loaf gets its signature sparkle and crunch from granulated sugar stirred with lemon juice poured over the warm sponge. A smooth icing-sugar glaze is a distinct, optional finish applied only after cooling. Choose the finish that fits your preference—or use a light classic warm drizzle and a minimal decorative ribbon of smooth glaze once cold rather than piling both on thickly.',
  options: [
    {
      badge: 'Option A · Traditional',
      name: 'Classic Crunchy Lemon Sugar Drizzle',
      applyWhen: 'Apply while the cake is still warm (3–5 minutes out of the oven)',
      textureResult:
        'Juicy, deeply lemon-infused crumb underneath with a delicate, sparkling crisp sugar crust on top.',
      ingredients: [
        '100 g (½ cup) granulated sugar (or caster sugar for finer crunch)',
        '60 ml (¼ cup / approx. 4 tbsp) freshly squeezed lemon juice from 2 lemons',
      ],
      method:
        'Stir the sugar and lemon juice briefly so the crystals stay slushy rather than completely dissolved. Pierce the warm loaf evenly with a skewer while still in the tin, then spoon the mixture slowly across the entire top. The warm sponge drinks up the tangy juice while the surface sugar crystallises into a crisp crust as it cools.',
      stepLinks: [
        {label: 'See Step 12 — Prepare Drizzle', href: '#step-12'},
        {label: 'See Step 14 — Pour Over Warm Cake', href: '#step-14'},
      ],
    },
    {
      badge: 'Option B · Optional Finish',
      name: 'Smooth Sweet Lemon Glaze',
      applyWhen: 'Apply ONLY after the cake has cooled completely to room temperature',
      textureResult:
        'Glossy, opaque, sweet bakery-style lemon icing ribbons that set smooth without a sugar crunch.',
      ingredients: [
        '100 g (¾ cup + 2 tbsp) sifted icing sugar (powdered sugar)',
        '1½–2 tbsp (22–30 ml) freshly squeezed lemon juice, added gradually',
      ],
      method:
        'Sift the icing sugar to remove lumps and whisk in fresh lemon juice half a tablespoon at a time until thick, smooth, and glossy. Drizzle across the completely cooled loaf (never hot, or it will melt and turn translucent) and scatter a pinch of fresh lemon zest on top before it sets.',
      stepLinks: [
        {label: 'See Step 16 — Mix Smooth Glaze', href: '#step-16'},
        {label: 'See Step 17 — Drizzle Cooled Cake', href: '#step-17'},
      ],
    },
  ] as LemonFinishOption[],
};

export interface LemonTipItem {
  title: string;
  detail: string;
}

export const LEMON_DRIZZLE_TIPS: LemonTipItem[] = [
  {
    title: 'Use Softened Unsalted Butter',
    detail:
      'Butter should yield easily to a gentle fingertip press—never melted. Properly softened butter traps fine air bubbles when creamed with caster sugar.',
  },
  {
    title: 'Bring Eggs to Room Temperature',
    detail:
      'Room-temperature eggs emulsify smoothly into creamed butter. Cold eggs chill the fat and can make the batter look split or curdled.',
  },
  {
    title: 'Weigh Flour Accurately',
    detail:
      'Scooping straight from the bag packs extra flour into measuring cups and makes loaf cakes dry. Use a digital scale for 225 g every time.',
  },
  {
    title: 'Fold Gently After Adding Flour',
    detail:
      'Stop folding the instant no dry streaks remain. Overworking wheat flour strengthens gluten and steals the cake’s light, fluffy lift.',
  },
  {
    title: 'Rely on Fresh Lemon Zest for Aroma',
    detail:
      'Fragrant citrus oils live in the yellow outer peel, not the juice. Grate only the bright yellow layer and leave the bitter white pith behind.',
  },
  {
    title: 'Do Not Over-Add Lemon Juice to the Batter',
    detail:
      'Excess raw lemon juice can thin the batter or interfere with rise. Put the zest in the batter and reserve the fresh juice for the drizzle.',
  },
  {
    title: 'Keep the Oven Door Closed Early',
    detail:
      'Opening the oven during the first 35 minutes releases rising heat and can make a tall loaf sink in the middle before its structure sets.',
  },
  {
    title: 'Check the Deep Centre with a Skewer',
    detail:
      'Loaf cakes bake from the outside in, so the centre finishes last. Always test the deepest middle point before removing the tin.',
  },
  {
    title: 'Match Topping Timing to Cake Heat',
    detail:
      'Spoon classic granulated lemon-sugar drizzle onto the warm cake for crunch; wait until the loaf is completely cold before drizzling optional smooth icing glaze.',
  },
];

export interface LemonStorageItem {
  method: string;
  duration: string;
  detail: string;
}

export const LEMON_DRIZZLE_STORAGE_NOTE =
  'Storage life varies with kitchen temperature, humidity, handling, and topping choice. Plain lemon drizzle cake keeps well at cool room temperature, whereas hot/humid weather or any perishable dairy-based frosting (such as lemon cream cheese or whipped cream) requires prompt refrigeration.';

export const LEMON_DRIZZLE_STORAGE: LemonStorageItem[] = [
  {
    method: 'Cool Completely First',
    duration: 'Before packing',
    detail:
      'Always allow the drizzled loaf to cool thoroughly to room temperature. Packing warm cake traps condensation and softens the crunchy sugar top.',
  },
  {
    method: 'Cool Room Temperature',
    duration: 'Short-term (typ. 3–4 days)',
    detail:
      'Store a plain or traditionally drizzled loaf in a clean, airtight container in a cool, dry spot away from direct sunlight and oven heat.',
  },
  {
    method: 'Refrigeration (When Needed)',
    duration: 'Warm climates / dairy toppings',
    detail:
      'Refrigerate in an airtight box in hot, humid climates or if you add a perishable cream-based topping. Let slices come back to room temperature before serving so the butter crumb softens.',
  },
  {
    method: 'Freezer (Individual Slices)',
    duration: 'Longer storage (up to 2–3 months)',
    detail:
      'Wrap individual cooled slices tightly in parchment and freezer-safe wrap or a sealed freezer bag. Thaw safely at cool room temperature or overnight in the fridge before enjoying.',
  },
];

export interface LemonFaqItem {
  question: string;
  answer: string;
}

/**
 * Exact 10 recipe-specific FAQs with complete verbatim answers for the Lemon Drizzle Cake article.
 */
export const LEMON_DRIZZLE_FAQS: LemonFaqItem[] = [
  {
    question: 'Should I put the drizzle on the cake while it is hot or after it cools?',
    answer:
      'For a classic lemon drizzle cake, pour the lemon juice and sugar mixture over the cake while it is still warm, shortly after it comes out of the oven. The warm cake absorbs the lemon juice, while the sugar forms a delicate crunchy topping. If you are using a separate smooth icing-sugar glaze, wait until the cake has cooled completely before adding it.',
  },
  {
    question: 'Why did my lemon drizzle cake sink in the middle?',
    answer:
      "A lemon drizzle cake can sink if it is underbaked, the oven door is opened too early, the batter is overmixed, or the raising agents are used incorrectly. Too much liquid or an inaccurate ingredient ratio can also affect the cake's structure. Measure ingredients carefully, use fresh raising agents when required, avoid opening the oven early and check the centre with a skewer before removing the cake.",
  },
  {
    question: 'Can I use bottled lemon juice instead of fresh lemons?',
    answer:
      'Yes, bottled lemon juice can be used for the drizzle if fresh lemons are unavailable. However, freshly squeezed lemon juice usually gives a brighter, fresher flavour. Fresh lemon zest is especially useful in the cake because it contains aromatic lemon oils that juice alone cannot provide. If possible, use fresh lemons for both zest and juice.',
  },
  {
    question: 'How do I get a crunchy sugar crust on top instead of a soggy glaze?',
    answer:
      'Mix fresh lemon juice with granulated or caster sugar and spoon it over the cake while it is still warm. Do not dissolve all the sugar completely before applying it. The warm cake absorbs the lemon juice while some sugar remains on the surface, creating a delicate crunchy finish. A smooth icing-sugar glaze is a different topping and will not create the same crust.',
  },
  {
    question: 'Can I use all-purpose flour (plain flour) instead of self-raising flour?',
    answer:
      'Yes. You can use all-purpose flour, also called plain flour, but you will need to add an appropriate amount of baking powder to provide the raising needed for the cake. Use a tested flour-to-baking-powder ratio and avoid adding extra raising agent if the recipe already includes it. Mix gently after adding the flour to help keep the cake light.',
  },
  {
    question: 'Why did my cake turn out dry or dense?',
    answer:
      'A lemon drizzle cake may turn out dry if it is overbaked, contains too much flour or has too little moisture. It can become dense if the butter and sugar are not creamed properly, the ingredients are too cold, or the batter is overmixed after adding flour. Measure ingredients accurately, use softened butter and room-temperature eggs, and check the cake for doneness without overbaking.',
  },
  {
    question: 'Can I use oil instead of butter?',
    answer:
      'Oil can be used in some lemon cake recipes, but it changes the flavour, texture and mixing method. Butter provides a rich flavour and helps create the traditional cake structure when creamed with sugar. If you want to use oil, follow a properly tested oil-based lemon cake formula rather than replacing butter with the same quantity of oil without adjusting the other ingredients.',
  },
  {
    question: 'How many lemons do I need for both the cake and the drizzle?',
    answer:
      'The number depends on the size and juiciness of the lemons and how strong you want the lemon flavour. For this recipe, begin with the lemons specified in the ingredient list. Use their zest in the cake and measure the freshly squeezed juice needed for the drizzle. If extra juice is required, use another lemon. Measure the juice rather than relying only on the number of lemons.',
  },
  {
    question: 'Can I make a lemon drizzle cake without eggs?',
    answer:
      'Yes, an eggless lemon drizzle cake is possible, but eggs provide structure, moisture and richness in the traditional recipe. You should use a properly tested egg-free cake formula with suitable replacements, such as an appropriate combination of yogurt and other ingredients. Do not simply remove the eggs from this recipe without adjusting the remaining ingredients and liquid proportions.',
  },
  {
    question: 'How should I store lemon drizzle cake?',
    answer:
      'Allow the cake to cool completely before placing it in an airtight container. A plain lemon drizzle loaf can generally be stored for short-term use in a cool, suitable environment. In hot or humid conditions, refrigeration may be more appropriate. If the cake has a perishable cream-based topping, refrigerate it. For longer storage, wrap individual slices securely and freeze them. Thaw safely before serving. Storage duration depends on the ingredients, temperature and handling.',
  },
];

export interface LemonRelatedFeatured {
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  badge: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
}

export const LEMON_DRIZZLE_RELATED_FEATURED: LemonRelatedFeatured[] = [
  {
    title: 'Victoria Sponge Cake Recipe – Classic British Afternoon Tea Cake',
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe',
    image: '/src/assets/images/victoria-sponge-cake-hero.jpg',
    imageAlt:
      'Classic British Victoria Sponge Cake layered with raspberry jam, whipped cream, and dusted icing sugar.',
    badge: 'Vanilla & Sponge Cakes',
    summary:
      'An equal-weight British butter sponge layered with strawberry or raspberry jam and light cream for classic afternoon tea.',
    prepMinutes: 20,
    cookMinutes: 25,
  },
  {
    title: 'Super Easy Eggless Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/super-easy-eggless-marble-cake',
    image: '/src/assets/images/eggless-marble-cake-hero.webp',
    imageAlt:
      'Sliced Super Easy Eggless Marble Cake revealing distinct vanilla and chocolate swirl patterns.',
    badge: 'Easy Homemade Cakes',
    summary:
      'Soft, moist everyday egg-free vanilla and chocolate swirl cake made with yogurt, milk, neutral oil, and cocoa.',
    prepMinutes: 20,
    cookMinutes: 40,
  },
  {
    title: 'Best Moist Carrot Cake Recipe with Cream Cheese Frosting',
    to: '/recipes/category/cakes-baking/carrot-cakes/best-moist-carrot-cake',
    image: '/src/assets/images/pineapple-carrot-cake-hero-v2.jpg',
    imageAlt:
      'Sliced Moist Carrot Cake layered with smooth cream cheese frosting and chopped walnuts.',
    badge: 'Carrot Cakes',
    summary:
      'Warmly spiced freshly grated carrot cake topped with tangy cream cheese frosting and toasted walnuts.',
    prepMinutes: 25,
    cookMinutes: 35,
  },
];

export const LEMON_DRIZZLE_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'velvety-red-velvet-cake',
  'rich-dark-chocolate-fudge-cake',
];

export function formatLemonScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value >= 100) return String(Math.round(value));
  if (value >= 10) {
    const r = Math.round(value * 2) / 2;
    return Number.isInteger(r) ? String(r) : r.toFixed(1);
  }
  const fractions: [number, string][] = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  const whole = Math.floor(value);
  const rem = value - whole;
  if (rem < 0.06) return String(Math.max(1, whole));
  if (rem > 0.94) return String(whole + 1);
  for (const [f, sym] of fractions) {
    if (Math.abs(rem - f) < 0.065) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  return value.toFixed(1).replace(/\.0$/, '');
}

export function formatLemonCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  if (cups < 0.06) return '< ⅛ cup';
  const whole = Math.floor(cups);
  const rem = cups - whole;
  const fracs: [number, string][] = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];
  let best = fracs[0];
  let bestDiff = 99;
  for (const f of fracs) {
    const diff = Math.abs(rem - f[0]);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = f;
    }
  }
  const adjWhole = best[0] === 1 ? whole + 1 : whole;
  const label =
    adjWhole > 0 && best[1]
      ? `${adjWhole} ${best[1]}`
      : adjWhole > 0
        ? String(adjWhole)
        : best[1];
  const unit = adjWhole > 1 || (adjWhole === 1 && Boolean(best[1])) ? 'cups' : 'cup';
  return `${label} ${unit}`;
}
