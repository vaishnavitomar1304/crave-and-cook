export const EGGLESS_APPLE_SLUG = 'eggless-apple-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const EGGLESS_APPLE_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake';

export const EGGLESS_APPLE_IMAGES = {
  // Dedicated separate single-round hero photograph — NEVER reused in ingredients, steps, or Part 13
  hero: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
  // Dedicated overhead ingredients flat-lay for Part 9 Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/eggless-apple-cake-ingredients.webp',
  // Complete 20 unique chronological step photographs (Steps 1–20)
  step01: '/src/assets/images/eggless-apple-cake-step-01.webp',
  step02: '/src/assets/images/eggless-apple-cake-step-02.webp',
  step03: '/src/assets/images/eggless-apple-cake-step-03.webp',
  step04: '/src/assets/images/eggless-apple-cake-step-04.webp',
  step05: '/src/assets/images/eggless-apple-cake-step-05.webp',
  step06: '/src/assets/images/eggless-apple-cake-step-06.webp',
  step07: '/src/assets/images/eggless-apple-cake-step-07.webp',
  step08: '/src/assets/images/eggless-apple-cake-step-08.webp',
  step09: '/src/assets/images/eggless-apple-cake-step-09.webp',
  step10: '/src/assets/images/eggless-apple-cake-step-10.webp',
  step11: '/src/assets/images/eggless-apple-cake-step-11.webp',
  step12: '/src/assets/images/eggless-apple-cake-step-12.webp',
  step13: '/src/assets/images/eggless-apple-cake-step-13.webp',
  step14: '/src/assets/images/eggless-apple-cake-step-14.webp',
  step15: '/src/assets/images/eggless-apple-cake-step-15.webp',
  step16: '/src/assets/images/eggless-apple-cake-step-16.webp',
  step17: '/src/assets/images/eggless-apple-cake-step-17.webp',
  step18: '/src/assets/images/eggless-apple-cake-step-18.webp',
  step19: '/src/assets/images/eggless-apple-cake-step-19.webp',
  step20: '/src/assets/images/eggless-apple-cake-step-20.webp',
  // Dedicated Part 13 optional finishing & topping close-up photographs (never reused in steps or hero)
  toppingCinnamon: '/src/assets/images/eggless-apple-cake-topping-cinnamon.webp',
  glazeDetail: '/src/assets/images/eggless_apple_glaze_detail_1798315299457.jpg',
} as const;

export const EGGLESS_APPLE_META = {
  title: 'Easy Eggless Apple Cake Recipe – Soft, Moist & Fluffy Homemade Cake',
  seoTitle:
    'Easy Eggless Apple Cake Recipe – Soft, Moist & Fluffy Homemade Cake | CRAVE & COOK',
  metaDescription:
    'Make an easy eggless apple cake from scratch with fresh crisp apples, plain yogurt, milk, neutral oil, and cinnamon in one 8-inch round pan. 20 mins prep, 42–48 mins bake, 20 step photos, calculators, converter, and 10 FAQs.',
  shortSummary:
    'A soft, moist, and fluffy homemade eggless apple cake made with plain yogurt, neutral oil, warm cinnamon, and fresh diced apples—20 minutes of simple prep for a tender golden round fruit cake without eggs.',
  primaryKeyword: 'Eggless Apple Cake Recipe',
  secondaryKeywords: [
    'Easy Eggless Apple Cake',
    'Homemade Eggless Apple Cake',
    'Apple Cake Without Eggs',
    'Soft and Moist Apple Cake',
    'Eggless Apple Cake at Home',
    '20 Minute Eggless Apple Cake',
    'Eggless Apple Cake Without Oven',
    'Whole Wheat Eggless Apple Cake',
    'Easy Apple Cake Without Eggs',
    'Homemade Apple Cake Recipe',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 20,
  cookMinutes: 45,
  coolMinutes: 35,
  totalMinutes: 65,
  totalWithCoolingLabel: '1 hr 5 mins (20 mins prep + 42–48 mins bake; allow ~35 mins cooling)',
  baseServings: 10,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  difficulty: 'Easy',
  cuisine: 'International Home Baking',
  diet: 'Vegetarian & Eggless',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  panSize: 'One 8-inch (20 cm) round cake pan, greased and parchment-lined',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  tags: [
    'Eggless Apple Cake',
    'Apple Cake Without Eggs',
    'Fruit Cakes',
    'Eggless Baking',
    'Vegetarian Cake',
    'Tea Time Cake',
    'Homemade Apple Cake',
  ],
  heroAlt:
    'Homemade single-layer 8-inch round Easy Eggless Apple Cake on a white ceramic pedestal stand topped with thin baked apple slices and a light dusting of powdered sugar, with a tender moist cut slice revealing diced apples inside the crumb',
  ingredientsAlt:
    'Overhead flat-lay of all measured eggless apple cake ingredients in glass bowls on a marble counter: all-purpose flour, granulated sugar, plain yogurt, vegetable oil, milk, cinnamon, baking powder, baking soda, vanilla extract, fresh red apples, lemon half, and powdered sugar with zero eggs',
  toppingCinnamonAlt:
    'Close-up detail of thin overlapping baked apple slices lightly dusted with golden caramelized cinnamon sugar on top of a round homemade eggless apple cake',
  glazeDetailAlt:
    'Glossy light vanilla-cinnamon glaze drizzled gently in thin ribbons from a spoon over a cooled homemade golden eggless apple cake on a ceramic plate',
} as const;

export interface EgglessAppleQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 compact Quick Jump options (Part 5)
export const EGGLESS_APPLE_QUICK_JUMP: EgglessAppleQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {label: 'Nutrition & Calorie Calculator', href: '#nutrition-calculator', iconKey: 'nutrition'},
];

export type EgglessAppleIngredientGroup =
  | 'Cake Ingredients'
  | 'Apple Preparation'
  | 'Optional Topping or Decoration';

export interface EgglessAppleIngredient {
  id: string;
  group: EgglessAppleIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml';
  cupApprox: string;
  note: string;
  schemaLine: string;
  optional?: boolean;
}

export const EGGLESS_APPLE_INGREDIENTS: EgglessAppleIngredient[] = [
  // Group 1 — Cake Ingredients (100% Eggless)
  {
    id: 'all-purpose-flour',
    group: 'Cake Ingredients',
    name: 'All-purpose flour (spooned & levelled)',
    baseAmount: 220,
    unit: 'g',
    cupApprox: '1¾ cups',
    note: 'Provides light structure for an eggless crumb; reserve 1 tbsp (8 g) from this total to lightly coat the diced apples so they stay suspended.',
    schemaLine: '220 g (1¾ cups) all-purpose flour, spooned and levelled (reserve 1 tbsp to toss with apples)',
  },
  {
    id: 'baking-powder',
    group: 'Cake Ingredients',
    name: 'Baking powder (fresh, double-acting)',
    baseAmount: 7,
    unit: 'g',
    cupApprox: '1½ tsp',
    note: 'Supplies primary vertical oven lift in place of whipped eggs; check that your tin is fresh and active.',
    schemaLine: '7 g (1½ tsp) fresh baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Cake Ingredients',
    name: 'Baking soda (bicarbonate of soda)',
    baseAmount: 2.5,
    unit: 'g',
    cupApprox: '½ tsp',
    note: 'Reacts directly with the natural acidity of plain yogurt to produce a feathery, well-risen eggless sponge.',
    schemaLine: '2.5 g (½ tsp) baking soda',
  },
  {
    id: 'ground-cinnamon',
    group: 'Cake Ingredients',
    name: 'Ground cinnamon',
    baseAmount: 4,
    unit: 'g',
    cupApprox: '1½ tsp',
    note: 'Adds warm bakery aroma that highlights natural orchard apple flavour without overpowering the crumb.',
    schemaLine: '4 g (1½ tsp) ground cinnamon',
  },
  {
    id: 'fine-sea-salt',
    group: 'Cake Ingredients',
    name: 'Fine sea salt',
    baseAmount: 2,
    unit: 'g',
    cupApprox: '⅓ tsp',
    note: 'Balances sweetness and sharpens both the fresh apple and warm cinnamon notes.',
    schemaLine: '2 g (⅓ tsp) fine sea salt',
  },
  {
    id: 'granulated-sugar',
    group: 'Cake Ingredients',
    name: 'Granulated white sugar (or fine caster sugar)',
    baseAmount: 155,
    unit: 'g',
    cupApprox: '¾ cup + 1 tbsp',
    note: 'Sweetens cleanly while binding moisture and encouraging a tender golden-brown top crust.',
    schemaLine: '155 g (¾ cup + 1 tbsp) granulated white sugar',
  },
  {
    id: 'plain-yogurt',
    group: 'Cake Ingredients',
    name: 'Thick plain yogurt or curd (room temperature)',
    baseAmount: 150,
    unit: 'g',
    cupApprox: '⅔ cup',
    note: 'Key eggless binding and tenderizing ingredient; its mild acidity activates the baking soda for a plush, fluffy crumb.',
    schemaLine: '150 g (⅔ cup) room-temperature thick plain yogurt or curd',
  },
  {
    id: 'neutral-vegetable-oil',
    group: 'Cake Ingredients',
    name: 'Neutral vegetable oil (sunflower, canola, or light olive)',
    baseAmount: 90,
    unit: 'ml',
    cupApprox: '⅓ cup + 1 tbsp',
    note: 'Keeps the eggless crumb remarkably soft and moist for days, even after refrigeration.',
    schemaLine: '90 ml (⅓ cup + 1 tbsp) neutral vegetable oil',
  },
  {
    id: 'milk',
    group: 'Cake Ingredients',
    name: 'Whole milk (room temperature, or unsweetened soy/oat milk)',
    baseAmount: 100,
    unit: 'ml',
    cupApprox: '⅓ cup + 1½ tbsp',
    note: 'Loosens the yogurt mixture to a smooth, velvety batter consistency without adding excess wateriness.',
    schemaLine: '100 ml (⅓ cup + 1½ tbsp) room-temperature milk',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake Ingredients',
    name: 'Pure vanilla extract',
    baseAmount: 8,
    unit: 'ml',
    cupApprox: '1½ tsp',
    note: 'Rounds out the yogurt tang and deepens the homemade orchard-cake fragrance.',
    schemaLine: '8 ml (1½ tsp) pure vanilla extract',
  },

  // Group 2 — Apple Preparation
  {
    id: 'diced-fresh-apples',
    group: 'Apple Preparation',
    name: 'Fresh crisp apples, peeled, cored & finely diced (1 cm cubes)',
    baseAmount: 260,
    unit: 'g',
    cupApprox: '2 cups (~2 medium apples)',
    note: 'Use firm baking varieties such as Honeycrisp, Gala, Fuji, or Granny Smith (or a sweet-tart mix) so pieces bake tender without turning mushy.',
    schemaLine: '260 g (approx. 2 cups / 2 medium) fresh crisp apples, peeled, cored, and finely diced',
  },
  {
    id: 'fresh-lemon-juice',
    group: 'Apple Preparation',
    name: 'Fresh lemon juice',
    baseAmount: 10,
    unit: 'ml',
    cupApprox: '2 tsp',
    note: 'Tossed directly with the freshly cut apples to prevent browning and brighten sweet apple flavour.',
    schemaLine: '10 ml (2 tsp) fresh lemon juice',
  },

  // Group 3 — Optional Topping or Decoration
  {
    id: 'thin-apple-slices',
    group: 'Optional Topping or Decoration',
    name: 'Thin fresh apple slices for top ring (optional)',
    baseAmount: 85,
    unit: 'g',
    cupApprox: '½ medium apple, thinly sliced',
    note: 'Optional: cored and sliced 2–3 mm thin, then fanned lightly in a circle over the levelled batter before baking.',
    schemaLine: '85 g (½ medium) fresh crisp apple, cored and thinly sliced for optional top ring',
    optional: true,
  },
  {
    id: 'cinnamon-sugar-topping',
    group: 'Optional Topping or Decoration',
    name: 'Cinnamon-sugar topping (1 tbsp sugar + ¼ tsp cinnamon, optional)',
    baseAmount: 15,
    unit: 'g',
    cupApprox: '1 tbsp',
    note: 'Optional: sprinkled lightly over the arranged apple slices right before baking for a gentle caramelized sparkle crust.',
    schemaLine: '15 g (1 tbsp) granulated or demerara sugar mixed with ¼ tsp ground cinnamon (optional topping)',
    optional: true,
  },
  {
    id: 'powdered-sugar-dusting',
    group: 'Optional Topping or Decoration',
    name: 'Sifted powdered / icing sugar for dusting (optional)',
    baseAmount: 10,
    unit: 'g',
    cupApprox: '1 tbsp',
    note: 'Optional: dusted lightly through a fine tea strainer only once the baked cake is completely cool.',
    schemaLine: '10 g (1 tbsp) sifted powdered sugar for optional light dusting',
    optional: true,
  },
];

export function formatScaledEgglessAppleQuantity(
  ing: EgglessAppleIngredient,
  servings: number,
): string {
  const ratio = servings / EGGLESS_APPLE_META.baseServings;
  const scaled = ing.baseAmount * ratio;

  const formatMetric = (val: number, unit: 'g' | 'ml') => {
    if (val < 10) {
      const rounded1 = Math.round(val * 10) / 10;
      return `${rounded1} ${unit}`;
    }
    return `${Math.round(val)} ${unit}`;
  };

  if (servings === EGGLESS_APPLE_META.baseServings) {
    return `${formatMetric(ing.baseAmount, ing.unit)} (${ing.cupApprox})`;
  }

  return formatMetric(scaled, ing.unit);
}

export interface EgglessAppleConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

// All 10 required converter ingredients with authentic baking densities (Part 8)
export const EGGLESS_APPLE_CONVERTER_INGREDIENTS: EgglessAppleConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-purpose flour',
    gramsPerCup: 125,
    note: 'Spooned & levelled (this cake uses 220 g ≈ 1¾ cups)',
  },
  {
    id: 'whole-wheat-flour',
    label: 'Whole wheat flour',
    gramsPerCup: 120,
    note: 'Slightly lighter per cup but absorbs more liquid than all-purpose flour',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated sugar',
    gramsPerCup: 200,
    note: 'Standard white sugar (this cake uses 155 g ≈ ¾ cup + 1 tbsp)',
  },
  {
    id: 'brown-sugar',
    label: 'Brown sugar',
    gramsPerCup: 213,
    note: 'Lightly packed light or dark brown sugar',
  },
  {
    id: 'butter',
    label: 'Butter',
    gramsPerCup: 227,
    note: '2 US sticks = 1 cup = 227 g (1 tbsp ≈ 14.2 g)',
  },
  {
    id: 'milk',
    label: 'Milk',
    gramsPerCup: 244,
    note: 'Room-temperature whole milk (this cake uses 100 ml)',
  },
  {
    id: 'yogurt',
    label: 'Yogurt',
    gramsPerCup: 245,
    note: 'Thick plain yogurt / curd (this cake uses 150 g ≈ ⅔ cup)',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable oil',
    gramsPerCup: 218,
    note: 'Neutral oil weighs ~218 g per 240 ml US cup (this cake uses 90 ml)',
  },
  {
    id: 'chopped-apples',
    label: 'Chopped apples',
    gramsPerCup: 125,
    note: 'Peeled, finely diced 1 cm cubes (this cake folds in 260 g ≈ 2 cups)',
  },
  {
    id: 'apple-puree',
    label: 'Apple puree',
    gramsPerCup: 250,
    note: 'Smooth unsweetened applesauce / apple puree',
  },
];

export interface EgglessAppleEquipmentItem {
  name: string;
  purpose: string;
  iconKey:
    | 'bowls'
    | 'scale'
    | 'whisk'
    | 'spatula'
    | 'sieve'
    | 'pan'
    | 'oven'
    | 'rack'
    | 'knife';
}

// Concise 9-item essential equipment list (Part 10)
export const EGGLESS_APPLE_EQUIPMENT: EgglessAppleEquipmentItem[] = [
  {
    name: '2 Mixing Bowls (Medium & Large)',
    purpose: 'One bowl for sifting dry ingredients cleanly and one for whisking the yogurt, sugar, oil, and milk.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Weighing Scale or Measuring Cups',
    purpose: 'Weighing flour, yogurt, and apples in grams prevents dense or overly wet eggless batter.',
    iconKey: 'scale',
  },
  {
    name: 'Balloon Wire Whisk',
    purpose: 'Emulsifies plain yogurt, oil, milk, and sugar quickly without needing an electric mixer.',
    iconKey: 'whisk',
  },
  {
    name: 'Silicone Spatula',
    purpose: 'Gently folds dry flour and diced apples into the batter without overmixing and scrapes the bowl clean.',
    iconKey: 'spatula',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Aerates flour, cinnamon, baking powder, and baking soda evenly—crucial for a fluffy eggless rise.',
    iconKey: 'sieve',
  },
  {
    name: '8-Inch (20 cm) Round Cake Pan & Parchment',
    purpose: 'Greased sides and a bottom parchment circle ensure the tender apple cake releases neatly intact.',
    iconKey: 'pan',
  },
  {
    name: 'Oven (or Covered Heavy-Bottomed Pot with Trivet)',
    purpose: 'Standard 175°C (350°F) oven for even golden browning, or a safe preheated heavy pot with wire stand for the stovetop method.',
    iconKey: 'oven',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Allows air to circulate underneath the warm cake so the bottom crust stays light rather than steamy.',
    iconKey: 'rack',
  },
  {
    name: 'Sharp Knife, Peeler & Chopping Board',
    purpose: 'Peels, cores, and cuts crisp apples into uniform 1 cm dice plus optional thin top slices.',
    iconKey: 'knife',
  },
];

export interface EgglessAppleStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  image: string;
  imageAlt: string;
  instruction: string;
  durationHint?: string;
  tip?: string;
  isOptional?: boolean;
}

// Complete 20-step chronological visual guide (Part 11) — 20 unique matching step photos
export const EGGLESS_APPLE_STEPS: EgglessAppleStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Mise en Place',
    title: 'Gather and Measure All Ingredients',
    image: EGGLESS_APPLE_IMAGES.step01,
    imageAlt:
      'Measured bowls of all-purpose flour on a digital kitchen scale, granulated sugar, thick plain yogurt, neutral oil, milk, cinnamon, and fresh apples beside an 8-inch round pan with no eggs',
    durationHint: '4 mins',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with a rack positioned in the centre. Weigh and measure every eggless ingredient upfront: 220 g all-purpose flour, 7 g (1½ tsp) baking powder, 2.5 g (½ tsp) baking soda, 4 g (1½ tsp) cinnamon, 2 g (⅓ tsp) salt, 155 g granulated sugar, 150 g room-temperature plain yogurt, 90 ml neutral oil, 100 ml room-temperature milk, 8 ml (1½ tsp) vanilla, and fresh crisp apples.',
    tip: 'Bring cold yogurt and milk to room temperature (about 20 minutes on the counter) so the batter blends smoothly and rises evenly in the oven.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Preparation',
    title: 'Grease and Line the 8-Inch Round Cake Pan',
    image: EGGLESS_APPLE_IMAGES.step02,
    imageAlt:
      'Baker pressing a neatly cut round parchment paper circle into the bottom of a greased 8-inch silver metal round cake pan',
    durationHint: '2 mins',
    instruction:
      'Lightly brush the base and inner sides of one 8-inch (20 cm) round cake pan with a drop of neutral oil or butter. Press a fitted 8-inch circle of parchment paper smoothly onto the bottom (and add a parchment collar if your pan is shallow) so the tender fruit-studded cake releases effortlessly.',
    tip: 'Eggless fruit cakes are softer while warm than egg-based sponges—lining the base with parchment prevents sticking every single time.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Apple Preparation',
    title: 'Wash the Fresh Apples Thoroughly',
    image: EGGLESS_APPLE_IMAGES.step03,
    imageAlt:
      'Fresh crisp red-and-gold apples being rinsed cleanly under cool running tap water inside a stainless steel colander',
    durationHint: '1 min',
    instruction:
      'Rinse 2 to 3 crisp, firm fresh apples (such as Honeycrisp, Gala, Fuji, or Granny Smith) under cool running water in a colander to remove surface wax and residue, then pat them completely dry with a clean kitchen towel.',
    tip: 'Avoid mealy, overly soft eating apples—firm sweet-tart varieties hold pleasant soft bites inside the cake instead of dissolving into mush.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Apple Preparation',
    title: 'Peel and Core the Apples Cleanly',
    image: EGGLESS_APPLE_IMAGES.step04,
    imageAlt:
      'Hands using a vegetable peeler to peel a fresh apple cleanly over a wooden cutting board with cored apple halves nearby',
    durationHint: '3 mins',
    instruction:
      'Using a sharp vegetable peeler, peel 2 medium apples cleanly, slice them into quarters, and cut out the fibrous cores and seeds. If you plan to arrange optional decorative apple slices on top, core an extra ½ medium apple as well (you can leave its thin red skin on or peel it for a rustic finish).',
  },
  {
    stepNumber: 5,
    stageLabel: 'Apple Preparation',
    title: 'Finely Dice the Apples and Toss with Lemon Juice',
    image: EGGLESS_APPLE_IMAGES.step05,
    imageAlt:
      'Finely diced 1 cm pale apple cubes in a glass bowl being drizzled with fresh lemon juice from a spoon',
    durationHint: '3 mins',
    instruction:
      'Dice the peeled apples into even 1 cm (⅜-inch) cubes until you have 260 g (about 2 cups). Place the cubes in a clean bowl, drizzle with 10 ml (2 tsp) fresh lemon juice, and toss gently. Blot any pooled juice if your apples are extra juicy, then toss the cubes with 1 tablespoon (8 g) reserved from your measured flour.',
    tip: 'Uniform small cubes distribute sweet apple pockets in every forkful without creating heavy wet gaps, and the light flour dusting helps keep them suspended evenly.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Ingredients',
    title: 'Sift the Dry Ingredients Together',
    image: EGGLESS_APPLE_IMAGES.step06,
    imageAlt:
      'Fine-mesh metal sieve sifting all-purpose flour, baking powder, baking soda, ground cinnamon, and salt into a white ceramic mixing bowl',
    durationHint: '2 mins',
    instruction:
      'Set a fine-mesh sieve over a large mixing bowl. Sift together the remaining 212 g all-purpose flour (from your 220 g total), 7 g (1½ tsp) baking powder, 2.5 g (½ tsp) baking soda, 4 g (1½ tsp) ground cinnamon, and 2 g (⅓ tsp) fine sea salt. Whisk briefly for 10 seconds to distribute the leavening evenly.',
    tip: 'Never skip sifting in eggless cakes—clumps of baking soda can cause uneven rise or bitter spots.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Wet Ingredients',
    title: 'Combine the Eggless Wet Ingredients',
    image: EGGLESS_APPLE_IMAGES.step07,
    imageAlt:
      'Clear glass mixing bowl containing thick plain yogurt, granulated sugar, golden vegetable oil, milk, and a spoon adding pure vanilla extract with no eggs',
    durationHint: '1 min',
    instruction:
      'In a separate medium bowl, combine 150 g (⅔ cup) room-temperature thick plain yogurt (curd), 155 g (¾ cup + 1 tbsp) granulated sugar, 90 ml neutral vegetable oil, 100 ml room-temperature milk, and 8 ml (1½ tsp) pure vanilla extract.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Wet Ingredients',
    title: 'Whisk the Wet Mixture Until Smooth and Creamy',
    image: EGGLESS_APPLE_IMAGES.step08,
    imageAlt:
      'Stainless wire balloon whisk blending plain yogurt, sugar, oil, milk, and vanilla into a pale smooth creamy emulsion inside a glass bowl',
    durationHint: '1–2 mins',
    instruction:
      'Whisk briskly by hand for 60 to 90 seconds until the granulated sugar begins dissolving, no yogurt lumps remain, and the oil is fully emulsified into a smooth, pale, glossy cream.',
    tip: 'If the yogurt is watery or separated, stir it smooth first or drain excess whey so the batter stays balanced rather than runny.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mixing Batter',
    title: 'Gently Fold Dry and Wet Ingredients Together',
    image: EGGLESS_APPLE_IMAGES.step09,
    imageAlt:
      'Silicone spatula gently folding cinnamon-specked sifted flour mixture into creamy wet eggless cake batter inside a white mixing bowl',
    durationHint: '1 min',
    instruction:
      'Pour the smooth wet mixture into the bowl of sifted dry ingredients. Using a silicone spatula, fold gently from the bottom up around the sides of the bowl until almost combined—stop while a few faint flour streaks remain so you finish combining when adding the apples.',
    tip: 'Overmixing develops gluten and makes eggless cakes chewy or rubbery. Use slow, light folding strokes and never beat vigorously once flour meets liquid.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Adding Fruit',
    title: 'Fold in the Prepared Diced Apples',
    image: EGGLESS_APPLE_IMAGES.step10,
    imageAlt:
      'Silicone spatula gently folding flour-dusted fresh diced apple cubes into the smooth light-spiced eggless cake batter',
    durationHint: '1 min',
    instruction:
      'Add the lemon-and-flour-tossed diced apples (260 g) directly over the batter. Fold gently with your silicone spatula for just 8 to 12 strokes until the apple cubes are evenly dispersed and no dry pockets of flour remain at the bottom of the bowl.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Texture Check',
    title: 'Check the Final Batter Consistency',
    image: EGGLESS_APPLE_IMAGES.step11,
    imageAlt:
      'Close-up of a silicone spatula lifted over the bowl showing thick, velvety, apple-studded eggless cake batter falling in a slow soft ribbon',
    durationHint: '30 secs',
    instruction:
      'Lift your spatula briefly to check the finished batter: it should look thick, velvety, and scoopable-yet-pourable, falling slowly off the spatula in a soft, wide ribbon with diced apples suspended cleanly throughout—not thin or watery.',
    tip: 'If using a whole-wheat flour blend and the batter feels stiff or doughy, gently fold in 1 to 2 tablespoons (15–30 ml) extra room-temperature milk until it matches this soft ribbon consistency.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Panning',
    title: 'Transfer the Batter to the Prepared Round Pan',
    image: EGGLESS_APPLE_IMAGES.step12,
    imageAlt:
      'Pouring and scraping thick pale apple-studded eggless cake batter from a mixing bowl into the parchment-lined 8-inch silver round cake pan',
    durationHint: '1 min',
    instruction:
      'Scrape all of the apple-studded batter straight into your greased and parchment-lined 8-inch (20 cm) round cake pan right away so you bake while the yogurt and baking soda reaction is fresh and active.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Panning',
    title: 'Level the Batter Surface Evenly',
    image: EGGLESS_APPLE_IMAGES.step13,
    imageAlt:
      'Small offset spatula smoothing and levelling the top surface of the raw apple cake batter evenly inside the 8-inch round metal pan',
    durationHint: '30 secs',
    instruction:
      'Use a small offset spatula or the back of a spoon to smooth the batter right to the edges so the surface is level. Give the pan one gentle tap on the counter to settle any large trapped air pockets without slamming it.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Optional Topping',
    title: 'Arrange Thin Apple Slices & Light Cinnamon Sugar',
    image: EGGLESS_APPLE_IMAGES.step14,
    imageAlt:
      'Baker hands arranging thin overlapping fresh apple slices in a neat circular ring on top of the levelled apple cake batter with a light sprinkle of cinnamon sugar',
    durationHint: '2 mins',
    isOptional: true,
    instruction:
      'For a classic bakery look, fan 85 g of thin (2–3 mm) crisp apple slices gently in a neat overlapping ring around the top of the batter—resting them lightly on the surface without pressing them deep inside. Sprinkle 15 g (1 tbsp) cinnamon-sugar mixture evenly over the top.',
    tip: 'Skipping the top slices is completely fine if you prefer a plain smooth golden top ready for powdered sugar or light vanilla glaze.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Baking',
    title: 'Bake the Eggless Apple Cake at 175°C (350°F)',
    image: EGGLESS_APPLE_IMAGES.step15,
    imageAlt:
      'The 8-inch round cake pan baking on the centre wire rack inside a warm glowing home oven as the apple cake rises evenly golden-brown',
    durationHint: '42–48 mins',
    instruction:
      'Place the pan on the centre rack of the preheated 175°C (155°C fan / 350°F) oven and bake for 42 to 48 minutes until the top is richly golden-brown, the edges begin pulling slightly away from the pan sides, and your kitchen smells warmly of baked apples and cinnamon.',
    tip: 'Avoid opening the oven door during the first 30 minutes—a sudden drop in oven heat can cause an eggless cake centre to dip.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Doneness Check',
    title: 'Test the Centre with a Toothpick',
    image: EGGLESS_APPLE_IMAGES.step16,
    imageAlt:
      'Freshly baked golden-brown round eggless apple cake resting on a trivet while a hand withdraws a clean wooden toothpick from the centre',
    durationHint: '1 min',
    instruction:
      'At the 42-minute mark, insert a wooden toothpick or thin skewer into the thickest centre spot of the cake (aiming into crumb rather than directly through a soft apple chunk). It should come out clean or with one or two dry crumbs—never wet batter. If needed, return for 3–5 minutes and retest.',
    tip: 'If the top browns quickly after 35 minutes while the centre still needs time, tent the pan loosely with a sheet of foil for the final minutes.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Cooling',
    title: 'Rest the Baked Cake in the Pan',
    image: EGGLESS_APPLE_IMAGES.step17,
    imageAlt:
      'Baked golden-brown homemade eggless apple cake resting calmly inside its 8-inch round metal pan on a sunlit marble counter',
    durationHint: '15 mins',
    instruction:
      'Set the hot pan on a heatproof trivet or wire rack and allow the eggless apple cake to rest undisturbed inside the pan for 15 minutes. This brief rest lets the delicate steam-filled crumb firm up so it will not break when turned out.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Cooling',
    title: 'Transfer to a Wire Cooling Rack',
    image: EGGLESS_APPLE_IMAGES.step18,
    imageAlt:
      'Warm golden-brown round apple cake resting cleanly upright on a black wire cooling rack with parchment peeled away',
    durationHint: '20–25 mins',
    instruction:
      'Run a thin blunt knife gently around the inside rim, invert the cake carefully onto a plate, peel off the bottom parchment circle, and turn the cake right-side up onto a wire cooling rack. Cool completely (about 20–25 more minutes) before dusting or slicing.',
    tip: 'Slicing an eggless apple cake while piping hot traps steam inside the crumb and can make slices look slightly gummy.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Optional Finishing',
    title: 'Dust Lightly with Powdered Sugar (Optional)',
    image: EGGLESS_APPLE_IMAGES.step19,
    imageAlt:
      'Fine-mesh tea strainer lightly dusting a soft delicate snowfall of white powdered sugar over the cooled round eggless apple cake on a cake stand',
    durationHint: '1 min',
    isOptional: true,
    instruction:
      'Once the cake feels completely cool to the touch, place it on a serving plate or cake stand and tap 10 g (1 tbsp) powdered sugar lightly through a fine-mesh tea strainer over the golden top—or drizzle with the optional light vanilla glaze detailed below.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Serving',
    title: 'Slice Cleanly and Serve',
    image: EGGLESS_APPLE_IMAGES.step20,
    imageAlt:
      'Serrated cake knife slicing a neat triangular wedge from the cooled round eggless apple cake onto a white ceramic dessert plate showing fluffy golden crumb studded with tender apple pieces',
    durationHint: '2 mins',
    instruction:
      'Using a clean serrated cake knife in gentle sawing motions, slice the cooled 8-inch round cake into 10 neat wedges. Serve plain with hot tea or coffee, or alongside a light spoonful of plain yogurt or custard for dessert.',
  },
];

// Part 13 — Optional Finishing, Topping & Decoration + Clear Recipe Variations (Whole-Wheat & Stovetop No-Oven)
export const EGGLESS_APPLE_PART13 = {
  intro:
    'A classic homemade eggless apple cake shines best with simple, light finishes rather than thick, heavy frosting. Keep it unadorned for everyday tea time, or pick one of the optional finishes below without weighing down the tender apple crumb.',
  options: [
    {
      title: 'Option 1: Baked Thin Apple Fan & Light Cinnamon-Sugar Crust (Optional)',
      badge: 'Baked-On Finish',
      ingredients: '85 g (½ medium) crisp apple sliced 2–3 mm thin + 15 g (1 tbsp) granulated or demerara sugar mixed with ¼ tsp ground cinnamon.',
      method:
        'Fan the thin apple slices lightly across the levelled raw batter in Step 14 and dust evenly with cinnamon sugar right before baking. As the cake bakes, the edges gently caramelize into a crisp, fragrant golden crown without adding excess moisture.',
    },
    {
      title: 'Option 2: Delicate Powdered Sugar Dusting (Optional)',
      badge: '2-Minute Finish',
      ingredients: '10 g (1 tbsp) sifted powdered / icing sugar.',
      method:
        'Wait until the baked cake has cooled completely on the wire rack (powdered sugar melts immediately on a warm surface). Tap gently through a fine tea strainer right before serving.',
    },
    {
      title: 'Option 3: Light Vanilla-Cinnamon Glaze Drizzle (Optional)',
      badge: 'Optional Glaze',
      ingredients: '60 g (½ cup) sifted powdered sugar + 12–15 ml (2½–3 tsp) milk + ¼ tsp pure vanilla extract + a small pinch of ground cinnamon.',
      method:
        'Whisk the sifted powdered sugar, 2½ tsp milk, vanilla, and cinnamon in a tiny bowl until glossy and slowly pourable (add the final ½ tsp milk only if too stiff). Drizzle sparingly in fine ribbons from a spoon over the completely cooled cake and let set 10–15 minutes before slicing. Keep light so the cake never turns overly sweet or soggy.',
    },
  ],
  variations: [
    {
      title: 'Whole Wheat Eggless Apple Cake Variation',
      detail:
        'For a wholesome nuttier crumb, replace half of the all-purpose flour (110 g whole wheat flour + 110 g all-purpose flour) or use 220 g fine stone-ground whole wheat flour (chakki atta). Because whole wheat bran absorbs extra moisture, stir in an additional 15–30 ml (1–2 tbsp) room-temperature milk until the batter reaches the same soft ribbon consistency in Step 11.',
    },
    {
      title: 'Stovetop No-Oven Method (Heavy-Bottomed Pot / Cooker)',
      detail:
        'Place a sturdy metal wire trivet or stand inside a wide, heavy-bottomed covered pot (or a pressure cooker with both the rubber gasket and whistle/weight REMOVED—never block a pressure valve). Preheat covered over medium-low heat for 8–10 minutes. Carefully set the filled 8-inch (or 7-inch if your pot is narrower) round pan onto the trivet so it does not touch the pot base, cover tightly, and bake over low flame for 45–55 minutes until a centre toothpick comes out clean. Always follow your cookware manufacturer’s safety guidelines.',
    },
    {
      title: 'Dairy-Free Eggless Apple Cake Variation',
      detail:
        'Swap the plain yogurt for 150 g unsweetened thick plant-based yogurt (soy or coconut) and replace whole milk with 100 ml unsweetened soy or oat milk. Keep the neutral oil and lemon juice the same.',
    },
  ],
} as const;

// Part 14 — Concise Practical Tips
export const EGGLESS_APPLE_TIPS = [
  {
    title: 'Choose Crisp, Balanced Fresh Apples',
    detail:
      'Honeycrisp, Gala, Fuji, Pink Lady, and Granny Smith stay pleasantly tender without dissolving into wet puree. Blending one sweet apple with one tart Granny Smith gives lively flavour.',
  },
  {
    title: 'Control Excess Apple Moisture',
    detail:
      'Pat washed apples dry, dice evenly into 1 cm cubes, and drain any extra liquid after tossing with lemon juice before dusting with 1 tbsp reserved flour so the crumb never turns soggy.',
  },
  {
    title: 'Measure Flour Accurately',
    detail:
      'Weighing 220 g on a digital scale is most reliable. If using cups, fluff the flour, spoon it lightly into the cup, and level flat with a knife rather than scooping tightly from the bag.',
  },
  {
    title: 'Fold Gently—Never Overmix',
    detail:
      'Once flour touches the yogurt-milk mixture, fold slowly with a silicone spatula just until combined. Overmixing builds tough gluten and creates a dense, chewy eggless cake.',
  },
  {
    title: 'Check Leavening Freshness',
    detail:
      'Eggless cakes rely heavily on baking powder and baking soda for height. Make sure both are well within date and react vigorously when tested.',
  },
  {
    title: 'Use Room-Temperature Yogurt & Milk',
    detail:
      'Cold dairy straight from the refrigerator slows the leavening reaction and can cause uneven rising. Let yogurt and milk sit out 20 minutes before mixing.',
  },
  {
    title: 'Preheat the Oven Completely',
    detail:
      'Wait until your oven genuinely reaches 175°C (155°C fan / 350°F) before sliding the pan in—baking soda activates immediately on contact with yogurt, so steady initial heat locks in the rise.',
  },
  {
    title: 'Keep the Oven Door Closed Early',
    detail:
      'Resist peeking during the first 30 minutes of baking. A sudden rush of cool air can collapse the delicate eggless crumb before its structure sets.',
  },
  {
    title: 'Test Doneness in Crumb, Not Apple',
    detail:
      'Insert your toothpick into the centre cake crumb rather than directly through a juicy apple piece—it should come out clean or with a few dry crumbs.',
  },
  {
    title: 'Cool Thoroughly Before Slicing',
    detail:
      'Rest 15 minutes in the pan and 20–25 minutes on a wire rack. Cutting while steaming hot compresses the soft eggless crumb and makes slices appear underbaked.',
  },
] as const;

// Part 15 — Safe, Recipe-Specific Storage Guidance
export const EGGLESS_APPLE_STORAGE = {
  plainCakeRoomTemp:
    'Because this cake is packed with moist fresh apples, cool it completely first, then store plain (unfrosted) eggless apple cake in a clean airtight container at cool, dry room temperature (below 22°C / 72°F) for up to 2 days. In warm or humid kitchens, move it straight to the refrigerator after cooling.',
  refrigerator:
    'Store well-wrapped or in an airtight cake container in the refrigerator (at or below 4°C / 40°F) for 4 to 5 days. Oil keeps the crumb supple even when chilled; bring slices to room temperature for 15–20 minutes or warm gently for 10 seconds before serving.',
  perishableToppings:
    'If you serve or finish the cake with any perishable dairy topping—such as whipped cream, cream cheese frosting, custard, or mascarpone—refrigerate immediately and consume within 2 to 3 days. Never leave dairy-frosted cake sitting out at room temperature for more than 2 hours.',
  freezingAndWrapping:
    'Freeze the completely cooled plain cake whole or as individual slices for up to 2 months. Wrap each slice tightly in food-safe wrap followed by a layer of foil or an airtight freezer bag, squeezing out excess air to prevent freezer burn.',
  safeThawing:
    'Thaw wrapped slices overnight in the refrigerator or for 1 to 2 hours at cool room temperature before unwrapping so condensation forms on the wrapper rather than soaking the cake surface. Dust with fresh powdered sugar only after thawing.',
  spoilageSigns:
    'Always inspect stored apple cake before eating. Discard immediately if you notice any sour or fermented odour, visible fuzz or mould spots, slimy or overly wet fruit pockets, or an off taste.',
} as const;

// Part 16 — Estimated Nutrition (10-slice whole cake total, calculated from actual ingredients via USDA averages)
export const EGGLESS_APPLE_BASE_NUTRITION_10_SLICES = {
  calories: 2605,
  proteinG: 32.3,
  carbsG: 414.2,
  fatG: 94.1,
  saturatedFatG: 16.2,
  fibreG: 16.4,
  sugarG: 229.3,
  sodiumMg: 2324,
} as const;

export interface EgglessAppleNutritionSnapshot {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export function calculateEgglessAppleNutrition(servings: number): {
  perServing: EgglessAppleNutritionSnapshot;
  selectedTotal: EgglessAppleNutritionSnapshot;
} {
  const safeServings = Math.max(
    EGGLESS_APPLE_META.minServings,
    Math.min(EGGLESS_APPLE_META.maxServings, Math.round(servings)),
  );
  const base = EGGLESS_APPLE_BASE_NUTRITION_10_SLICES;
  const baseCount = EGGLESS_APPLE_META.baseServings;
  const scale = safeServings / baseCount;

  const round1 = (n: number) => Math.round(n * 10) / 10;

  return {
    perServing: {
      calories: Math.round(base.calories / baseCount),
      proteinG: round1(base.proteinG / baseCount),
      carbsG: round1(base.carbsG / baseCount),
      fatG: round1(base.fatG / baseCount),
      saturatedFatG: round1(base.saturatedFatG / baseCount),
      fibreG: round1(base.fibreG / baseCount),
      sugarG: round1(base.sugarG / baseCount),
      sodiumMg: Math.round(base.sodiumMg / baseCount),
    },
    selectedTotal: {
      calories: Math.round(base.calories * scale),
      proteinG: round1(base.proteinG * scale),
      carbsG: round1(base.carbsG * scale),
      fatG: round1(base.fatG * scale),
      saturatedFatG: round1(base.saturatedFatG * scale),
      fibreG: round1(base.fibreG * scale),
      sugarG: round1(base.sugarG * scale),
      sodiumMg: Math.round(base.sodiumMg * scale),
    },
  };
}

export interface EgglessAppleFaq {
  id: string;
  question: string;
  answer: string;
}

// Part 17 — EXACTLY 10 Required Editable FAQs (exact questions and complete helpful answers)
export const EGGLESS_APPLE_FAQS: EgglessAppleFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make a 20-minute eggless apple cake at home?',
    answer:
      'To make an eggless apple cake at home, prepare a balanced batter using flour, sugar, a suitable egg substitute such as yogurt or curd, milk, oil or butter, baking powder and prepared apples. Mix the ingredients gently, transfer the batter to a prepared cake pan and bake until a toothpick inserted in the centre comes out clean. The 20-minute claim generally refers to active preparation time (about 20 minutes in this recipe) or a quick single-serve method, not the complete baking time—an 8-inch round cake needs 42 to 48 minutes in the oven to bake cleanly through the centre.',
  },
  {
    id: 'faq-2',
    question: 'Can you make eggless apple cake without an oven?',
    answer:
      'Yes. An eggless apple cake can be prepared in a suitable heavy-bottomed pot or cooker using a safe stovetop baking method. Place a metal trivet or wire stand inside the pot, preheat it covered over medium-low heat for 8 to 10 minutes, and set the prepared cake pan on the stand. Cover and cook over low heat for 45 to 55 minutes until a toothpick inserted in the centre comes out clean. Always follow the cookware manufacturer’s safety instructions, remove the gasket and weight if using a pressure cooker, and never use a pressure cooker with its pressure valve blocked or an unsafe setup.',
  },
  {
    id: 'faq-3',
    question: 'How do you make a soft and moist eggless apple cake?',
    answer:
      'For a soft and moist eggless apple cake, weigh or measure the flour accurately (220 g), use a balanced combination of plain yogurt, neutral vegetable oil, and room-temperature milk, and control apple moisture by dicing crisp apples evenly and draining any pooled juice. Fold gently only until the batter is combined, use fresh baking powder and baking soda, bake at 175°C (350°F) without overbaking, and let the cake cool properly on a rack before slicing.',
  },
  {
    id: 'faq-4',
    question: 'What is the best egg substitute for apple cake?',
    answer:
      'Thick plain yogurt or curd (150 g in this recipe) is one of the most reliable egg substitutes for apple cake because it adds moisture, binds the batter gently, and reacts with baking soda for a light, fluffy rise. Unsweetened applesauce or a commercial egg replacer can also work in specially balanced recipes. Because each substitute behaves differently, follow the exact quantity specified by a balanced eggless formula rather than swapping eggs one-for-one arbitrarily.',
  },
  {
    id: 'faq-5',
    question: 'Can you make eggless apple cake with whole wheat flour?',
    answer:
      'Yes. Whole wheat flour can be used to make eggless apple cake. Because it contains more bran, it typically produces a slightly denser, nuttier, and more rustic crumb than all-purpose flour and absorbs extra liquid—so you may need an extra 1 to 2 tablespoons (15–30 ml) of milk to keep the batter pourable. For the softest homemade texture, try a 50/50 blend of whole wheat and all-purpose flour or use finely milled whole wheat flour.',
  },
  {
    id: 'faq-6',
    question: 'How do you make an easy apple cake without eggs?',
    answer:
      'Prepare a simple batter by sifting flour, baking powder, baking soda, cinnamon, and salt together, then whisking plain yogurt, sugar, neutral oil, milk, and vanilla in a second bowl. Gently fold the wet and dry mixtures together, fold in finely diced fresh apples tossed with lemon juice and a spoonful of flour, transfer to a lined 8-inch round cake pan, and bake at 175°C (350°F) for 42 to 48 minutes until a centre toothpick comes out clean.',
  },
  {
    id: 'faq-7',
    question: 'Can you bake eggless apple cake in a microwave?',
    answer:
      'Yes, though the texture and browning depend on the microwave mode. A microwave-safe mug or small dish works for a quick small apple mug cake using a recipe developed specifically for microwave power, as standard microwave-only cooking does not brown a crust like an oven. For a full-sized 8-inch round cake, use a convection microwave setting preheated to 175°C (350°F) and follow your appliance’s baking time guidelines.',
  },
  {
    id: 'faq-8',
    question: 'Which apples are best for homemade eggless apple cake?',
    answer:
      'Choose fresh, firm apples that keep their flavour and gentle bite during baking with a pleasant balance of sweetness and acidity. Granny Smith apples deliver crisp tartness, while Honeycrisp, Gala, Fuji, and Pink Lady bring natural sweetness. Using a mix of one sweet apple and one tart apple works wonderfully. Trim away any bruised areas and dice cleanly into 1 cm cubes.',
  },
  {
    id: 'faq-9',
    question: 'How do you store homemade eggless apple cake?',
    answer:
      'Let the cake cool completely before placing it in an airtight container. Plain eggless apple cake can be kept in a cool, dry spot for up to 2 days only if room temperatures are cool; in warm or humid weather—or if you add perishable dairy toppings like whipped cream or cream cheese—refrigerate promptly. For longer storage, wrap slices tightly and freeze for up to 2 months, then thaw safely in the refrigerator or at cool room temperature before unwrapping.',
  },
  {
    id: 'faq-10',
    question: 'How long does eggless apple cake stay fresh?',
    answer:
      'Freshness depends on ingredients, room temperature, humidity, and storage method. Plain homemade eggless apple cake generally keeps well for up to 2 days at cool room temperature or 4 to 5 days refrigerated in an airtight container, and up to 2 months frozen. Cakes finished with dairy frosting or whipped cream require refrigeration and are best enjoyed within 2 to 3 days. Always check for off odours, mould, or sliminess and discard if there is any doubt about safety.',
  },
];

export interface EgglessAppleRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

// Part 18 — 6 Verified Existing CRAVE & COOK Related Recipes (Fruit Cakes, Apple Cake, & Eggless Cakes)
export const EGGLESS_APPLE_RELATED: EgglessAppleRelatedRecipe[] = [
  {
    title: 'Easy Apple Cake Recipe – Moist, Soft and Made with Fresh Apples',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-apple-cake',
    image: '/src/assets/images/easy_apple_cake_hero_1798299811282.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 13 mins',
    difficultyLabel: 'Easy',
    summary:
      'Our classic butter-and-egg single-round fresh apple cake with warm cinnamon and a neat ring of baked apple slices.',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Soft, Moist & Zesty Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Eggless Citrus Cake',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, tender eggless lemon sponge made with plain yogurt, fresh lemon zest, and a zesty citrus glaze.',
  },
  {
    title: 'Easy Eggless Carrot Cake Recipe – Moist, Spiced & Fluffy',
    path: '/recipes/category/cakes-baking/carrot-cakes/easy-eggless-carrot-cake',
    image: '/src/assets/images/eggless-carrot-cake-hero-v2.jpg',
    categoryLabel: 'Eggless Spiced Cake',
    timeLabel: '55 mins',
    difficultyLabel: 'Easy',
    summary:
      'Wholesome freshly grated carrot cake baked completely without eggs using yogurt and warm baking spices.',
  },
  {
    title: 'Eggless Vanilla Cake Recipe – Soft, Fluffy & Simple Homemade Sponge',
    path: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe',
    image: '/src/assets/images/eggless-vanilla-cake-hero.jpg',
    categoryLabel: 'Eggless Classic Cake',
    timeLabel: '45 mins',
    difficultyLabel: 'Easy',
    summary:
      'Everyday fluffy vanilla sponge cake without eggs—light, tender, and ideal for tea time or celebration layering.',
  },
  {
    title: 'Easy Blueberry Cake Recipe – Soft, Moist & Bursting with Fresh Blueberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake',
    image: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 2 mins',
    difficultyLabel: 'Easy',
    summary:
      'Single-layer round lemon-kissed homemade blueberry cake packed with juicy fresh berries that never sink.',
  },
  {
    title: 'Orange Fruit Cake Recipe – Soft, Moist & Bursting with Fresh Citrus',
    path: '/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake',
    image: '/src/assets/images/orange_fruit_cake_hero_1798278714598.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 5 mins',
    difficultyLabel: 'Easy',
    summary:
      'Fragrant homemade round orange fruit cake made with fresh orange zest, pure orange juice, and a light glaze.',
  },
];
