export const EGG_FREE_RASPBERRY_SLUG = 'egg-free-raspberry-cake';

// Reuses the exact existing Fruit Cakes subcategory ('fruit-cakes') under Cake Recipes ('cakes-baking')
export const EGG_FREE_RASPBERRY_PATH =
  '/recipes/category/cakes-baking/fruit-cakes/egg-free-raspberry-cake';

export const EGG_FREE_RASPBERRY_IMAGES = {
  // Dedicated separate two-layer hero photograph — NEVER reused in ingredients, steps, or Part 13
  hero: '/src/assets/images/egg_free_raspberry_hero_1798316331313.jpg',
  // Dedicated overhead ingredients flat-lay for Part 9 Ingredients section (separate from Step 1)
  ingredients: '/src/assets/images/egg-free-raspberry-ingredients.webp',
  // Complete 23 unique chronological step photographs (Steps 1–23)
  step01: '/src/assets/images/egg-free-raspberry-step-01.webp',
  step02: '/src/assets/images/egg-free-raspberry-step-02.webp',
  step03: '/src/assets/images/egg-free-raspberry-step-03.webp',
  step04: '/src/assets/images/egg-free-raspberry-step-04.webp',
  step05: '/src/assets/images/egg-free-raspberry-step-05.webp',
  step06: '/src/assets/images/egg-free-raspberry-step-06.webp',
  step07: '/src/assets/images/egg-free-raspberry-step-07.webp',
  step08: '/src/assets/images/egg-free-raspberry-step-08.webp',
  step09: '/src/assets/images/egg-free-raspberry-step-09.webp',
  step10: '/src/assets/images/egg-free-raspberry-step-10.webp',
  step11: '/src/assets/images/egg-free-raspberry-step-11.webp',
  step12: '/src/assets/images/egg-free-raspberry-step-12.webp',
  step13: '/src/assets/images/egg-free-raspberry-step-13.webp',
  step14: '/src/assets/images/egg-free-raspberry-step-14.webp',
  step15: '/src/assets/images/egg-free-raspberry-step-15.webp',
  step16: '/src/assets/images/egg-free-raspberry-step-16.webp',
  step17: '/src/assets/images/egg-free-raspberry-step-17.webp',
  step18: '/src/assets/images/egg-free-raspberry-step-18.webp',
  step19: '/src/assets/images/egg-free-raspberry-step-19.webp',
  step20: '/src/assets/images/egg-free-raspberry-step-20.webp',
  step21: '/src/assets/images/egg-free-raspberry-step-21.webp',
  step22: '/src/assets/images/egg-free-raspberry-step-22.webp',
  step23: '/src/assets/images/egg-free-raspberry-step-23.webp',
  // Dedicated 6 Part 13 Raspberry Frosting & Decoration photographs (100% separate from Steps 1–23 & Hero)
  frosting01Ingredients: '/src/assets/images/egg-free-raspberry-frosting-01-ingredients.webp',
  frosting02Preparing: '/src/assets/images/egg-free-raspberry-frosting-02-preparing.webp',
  frosting03Smooth: '/src/assets/images/egg-free-raspberry-frosting-03-smooth.webp',
  frosting04CrumbCoat: '/src/assets/images/egg-free-raspberry-frosting-04-crumb-coat.webp',
  frosting05FinalCoat: '/src/assets/images/egg-free-raspberry-frosting-05-final-coat.webp',
  frosting06Decor: '/src/assets/images/egg-free-raspberry-frosting-06-decor.webp',
} as const;

export const EGG_FREE_RASPBERRY_META = {
  title: 'Homemade Egg-Free Raspberry Cake – Light, Tender & Bursting with Berry Flavor',
  seoTitle:
    'Homemade Egg-Free Raspberry Cake – Light, Tender & Bursting with Berry Flavor | CRAVE & COOK',
  metaDescription:
    'Bake a light, tender Homemade Egg-Free Raspberry Cake from scratch with concentrated fresh raspberry puree, plain yogurt, whole berries, and silky natural raspberry buttercream. 23 step photos, 6 frosting photos, calculators, converter & 10 FAQs.',
  shortSummary:
    'A light, tender two-layer egg-free raspberry cake infused with reduced seedless raspberry puree and plump fresh berries, finished in silky natural blush-pink raspberry buttercream—zero eggs and vibrant orchard berry flavour.',
  primaryKeyword: 'Egg-Free Raspberry Cake',
  secondaryKeywords: [
    'Eggless Raspberry Cake',
    'Raspberry Cake Recipe Without Eggs',
    'Homemade Raspberry Cake',
    'Easy Egg-Free Raspberry Cake',
    'Fresh Raspberry Cake',
    'Raspberry Cake from Scratch',
    'Moist Eggless Raspberry Cake',
    'Vegan Raspberry Cake',
    'Raspberry Cake with Fresh Berries',
    'Raspberry Buttercream Cake',
  ],
  categoryName: 'Recipes',
  parentSubcategoryName: 'Cake Recipes',
  parentSubcategorySlug: 'cakes-baking',
  subcategoryName: 'Fruit Cakes',
  subcategorySlug: 'fruit-cakes',
  prepMinutes: 30,
  cookMinutes: 29,
  coolMinutes: 50,
  totalMinutes: 59,
  totalWithCoolingLabel: '59 mins active + bake (26–32 mins bake; allow ~50 mins cooling before frosting)',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  servingUnit: 'slices',
  difficulty: 'Easy–Medium',
  cuisine: 'International Bakery',
  diet: 'Vegetarian & Egg-Free (contains dairy; vegan swaps included)',
  ovenTempCelsius: 175,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) round cake pans, greased and parchment-lined',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  tags: [
    'Egg-Free Raspberry Cake',
    'Eggless Raspberry Cake',
    'Fruit Cakes',
    'Fresh Raspberry Cake',
    'Raspberry Buttercream',
    'Vegetarian Cake',
    'Layer Cake',
  ],
  heroAlt:
    'Homemade two-layer 8-inch round Egg-Free Raspberry Cake frosted in natural blush-pink raspberry buttercream with fresh whole ruby raspberries and mint leaves on a white pedestal stand, beside a tender berry-studded cut slice',
  ingredientsAlt:
    'Overhead flat-lay of all measured egg-free raspberry cake ingredients in glass bowls: flour, granulated sugar, plain yogurt, neutral oil, milk, softened butter, powdered sugar, fresh ruby raspberries, lemon, vanilla, baking powder, and freeze-dried raspberry powder with no eggs',
} as const;

export interface EggFreeRaspberryQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// Exactly 5 compact Quick Jump options (Part 5)
export const EGG_FREE_RASPBERRY_QUICK_JUMP: EggFreeRaspberryQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {label: 'Nutrition & Calorie Calculator', href: '#nutrition-calculator', iconKey: 'nutrition'},
];

export type EggFreeRaspberryIngredientGroup =
  | 'Cake Ingredients'
  | 'Raspberry Preparation'
  | 'Frosting Ingredients'
  | 'Optional Decoration';

export interface EggFreeRaspberryIngredient {
  id: string;
  group: EggFreeRaspberryIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml';
  cupApprox: string;
  note: string;
  schemaLine: string;
  optional?: boolean;
}

// 20 ingredients organized cleanly across the 4 required groups — 100% EGG-FREE
export const EGG_FREE_RASPBERRY_INGREDIENTS: EggFreeRaspberryIngredient[] = [
  // Group 1 — Cake Ingredients
  {
    id: 'all-purpose-flour',
    group: 'Cake Ingredients',
    name: 'All-purpose flour (spooned & levelled)',
    baseAmount: 270,
    unit: 'g',
    cupApprox: '2¼ cups',
    note: 'Builds light, even structure for two 8-inch egg-free layers; reserve 1 tbsp (8 g) from this total to lightly coat the fresh raspberries before folding.',
    schemaLine: '270 g (2¼ cups) all-purpose flour, spooned and levelled (reserve 1 tbsp to toss with berries)',
  },
  {
    id: 'baking-powder',
    group: 'Cake Ingredients',
    name: 'Baking powder (fresh, double-acting)',
    baseAmount: 10,
    unit: 'g',
    cupApprox: '2 tsp',
    note: 'Supplies gentle, airy vertical rise in place of whipped eggs.',
    schemaLine: '10 g (2 tsp) fresh double-acting baking powder',
  },
  {
    id: 'baking-soda',
    group: 'Cake Ingredients',
    name: 'Baking soda (bicarbonate of soda)',
    baseAmount: 2.5,
    unit: 'g',
    cupApprox: '½ tsp',
    note: 'Reacts with the acidity of plain yogurt and reduced raspberry puree for a fluffy, buoyant crumb.',
    schemaLine: '2.5 g (½ tsp) baking soda',
  },
  {
    id: 'fine-sea-salt',
    group: 'Cake Ingredients',
    name: 'Fine sea salt',
    baseAmount: 2.5,
    unit: 'g',
    cupApprox: '½ tsp',
    note: 'Amplifies fresh raspberry tang and balances the sweetness of both cake and buttercream.',
    schemaLine: '2.5 g (½ tsp) fine sea salt',
  },
  {
    id: 'granulated-sugar',
    group: 'Cake Ingredients',
    name: 'Granulated white sugar (or caster sugar)',
    baseAmount: 220,
    unit: 'g',
    cupApprox: '1 cup + 1½ tbsp',
    note: 'Locks in moisture and creates a tender, finely textured crumb without masking berry brightness.',
    schemaLine: '220 g (1 cup + 1½ tbsp) granulated white sugar',
  },
  {
    id: 'neutral-oil',
    group: 'Cake Ingredients',
    name: 'Neutral vegetable oil (sunflower or canola)',
    baseAmount: 110,
    unit: 'ml',
    cupApprox: '½ cup minus 1 tbsp',
    note: 'Keeps the egg-free raspberry layers wonderfully soft and moist even straight from the fridge.',
    schemaLine: '110 ml (½ cup minus 1 tbsp) neutral vegetable oil',
  },
  {
    id: 'plain-yogurt',
    group: 'Cake Ingredients',
    name: 'Thick plain yogurt or curd (room temperature)',
    baseAmount: 180,
    unit: 'g',
    cupApprox: '¾ cup',
    note: 'Core egg-free binder and tenderizer; activates baking soda for a light, non-gummy sponge.',
    schemaLine: '180 g (¾ cup) room-temperature thick plain yogurt or curd',
  },
  {
    id: 'milk',
    group: 'Cake Ingredients',
    name: 'Whole milk (room temperature)',
    baseAmount: 150,
    unit: 'ml',
    cupApprox: '⅔ cup minus 1 tbsp',
    note: 'Brings the yogurt and concentrated raspberry reduction to a velvety, pourable batter consistency.',
    schemaLine: '150 ml (⅔ cup minus 1 tbsp) room-temperature whole milk',
  },
  {
    id: 'vanilla-extract',
    group: 'Cake Ingredients',
    name: 'Pure vanilla extract',
    baseAmount: 10,
    unit: 'ml',
    cupApprox: '2 tsp',
    note: 'Softens tart berry acidity and deepens homemade bakery aroma.',
    schemaLine: '10 ml (2 tsp) pure vanilla extract',
  },
  {
    id: 'lemon-zest',
    group: 'Cake Ingredients',
    name: 'Finely grated fresh lemon zest',
    baseAmount: 4,
    unit: 'g',
    cupApprox: '1 tsp',
    note: 'Brightens natural raspberry perfume without making the cake taste overtly lemony.',
    schemaLine: '4 g (1 tsp) finely grated fresh lemon zest',
  },

  // Group 2 — Raspberry Preparation
  {
    id: 'puree-raspberries',
    group: 'Raspberry Preparation',
    name: 'Fresh or thawed frozen raspberries (for reduced puree)',
    baseAmount: 200,
    unit: 'g',
    cupApprox: '1½ cups',
    note: 'Blended, strained seedless, and simmered down to ~80 ml (⅓ cup) thick concentrated puree—split 55 ml into the batter and 25 ml into the frosting so excess water never makes the cake soggy.',
    schemaLine: '200 g (1½ cups) fresh or thawed frozen raspberries for reduced seedless puree',
  },
  {
    id: 'puree-sugar',
    group: 'Raspberry Preparation',
    name: 'Granulated sugar (for cooking puree)',
    baseAmount: 25,
    unit: 'g',
    cupApprox: '2 tbsp',
    note: 'Simmered gently with the strained raspberry juice to concentrate ruby colour and smooth sharpness.',
    schemaLine: '25 g (2 tbsp) granulated sugar for raspberry puree reduction',
  },
  {
    id: 'folding-raspberries',
    group: 'Raspberry Preparation',
    name: 'Fresh dry raspberries for folding into batter (halved if large)',
    baseAmount: 140,
    unit: 'g',
    cupApprox: '1 cup',
    note: 'Patted completely dry and tossed lightly with 1 tbsp reserved flour before gentle folding so berries bake evenly throughout the layers.',
    schemaLine: '140 g (1 cup) dry fresh raspberries for folding into cake batter',
  },

  // Group 3 — Frosting Ingredients (Natural Raspberry Buttercream)
  {
    id: 'frosting-butter',
    group: 'Frosting Ingredients',
    name: 'Unsalted butter, softened to cool room temperature (18–20°C)',
    baseAmount: 230,
    unit: 'g',
    cupApprox: '1 cup (2 US sticks)',
    note: 'Whipped pale and airy first so the natural raspberry buttercream stays silky, light, and stable between layers.',
    schemaLine: '230 g (1 cup) softened unsalted butter for raspberry buttercream',
  },
  {
    id: 'powdered-sugar',
    group: 'Frosting Ingredients',
    name: 'Powdered / icing sugar, sifted',
    baseAmount: 380,
    unit: 'g',
    cupApprox: '3 cups',
    note: 'Sifting removes lumps and gives smooth, pipeable frosting body that absorbs the reduced puree cleanly.',
    schemaLine: '380 g (3 cups) sifted powdered sugar',
  },
  {
    id: 'freeze-dried-raspberry-powder',
    group: 'Frosting Ingredients',
    name: 'Sifted freeze-dried raspberry powder (optional flavour & colour boost)',
    baseAmount: 15,
    unit: 'g',
    cupApprox: '2 tbsp',
    note: 'Optional: adds vivid natural blush-pink hue and intense tart raspberry punch to buttercream with zero added liquid.',
    schemaLine: '15 g (2 tbsp) sifted freeze-dried raspberry powder (optional)',
    optional: true,
  },
  {
    id: 'heavy-cream',
    group: 'Frosting Ingredients',
    name: 'Heavy cream or milk (room temperature, as needed)',
    baseAmount: 30,
    unit: 'ml',
    cupApprox: '2 tbsp',
    note: 'Add 1 tbsp at a time only after beating in the 25 ml cooled raspberry reduction so frosting never turns too wet.',
    schemaLine: '30 ml (2 tbsp) room-temperature heavy cream or milk, as needed',
  },
  {
    id: 'frosting-vanilla',
    group: 'Frosting Ingredients',
    name: 'Pure vanilla extract + tiny pinch of fine sea salt',
    baseAmount: 5,
    unit: 'ml',
    cupApprox: '1 tsp + pinch salt',
    note: 'Rounds out buttercream sweetness and lifts fresh raspberry tang.',
    schemaLine: '5 ml (1 tsp) pure vanilla extract plus a pinch of fine sea salt',
  },

  // Group 4 — Optional Decoration
  {
    id: 'decor-raspberries',
    group: 'Optional Decoration',
    name: 'Plump, completely dry fresh whole raspberries (optional)',
    baseAmount: 125,
    unit: 'g',
    cupApprox: '1 cup',
    note: 'Optional: arranged neatly around the top edge right before serving so berries stay vibrant and never weep.',
    schemaLine: '125 g (1 cup) dry fresh whole raspberries for optional decoration',
    optional: true,
  },
  {
    id: 'fresh-mint-leaves',
    group: 'Optional Decoration',
    name: 'Small fresh mint leaves (optional)',
    baseAmount: 4,
    unit: 'g',
    cupApprox: '6–8 small leaves',
    note: 'Optional: tucked gently beside the fresh raspberries for crisp colour contrast.',
    schemaLine: '4 g (6–8 small leaves) fresh mint for optional garnish',
    optional: true,
  },
];

export function formatScaledEggFreeRaspberryQuantity(
  ing: EggFreeRaspberryIngredient,
  servings: number,
): string {
  const ratio = servings / EGG_FREE_RASPBERRY_META.baseServings;
  const scaled = ing.baseAmount * ratio;

  const formatMetric = (val: number, unit: 'g' | 'ml') => {
    if (val < 10) {
      const rounded1 = Math.round(val * 10) / 10;
      return `${rounded1} ${unit}`;
    }
    return `${Math.round(val)} ${unit}`;
  };

  if (servings === EGG_FREE_RASPBERRY_META.baseServings) {
    return `${formatMetric(ing.baseAmount, ing.unit)} (${ing.cupApprox})`;
  }

  return formatMetric(scaled, ing.unit);
}

export interface EggFreeRaspberryConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

// All 12 required converter ingredients with authentic densities (Part 8)
export const EGG_FREE_RASPBERRY_CONVERTER_INGREDIENTS: EggFreeRaspberryConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-purpose flour',
    gramsPerCup: 125,
    note: 'Spooned & levelled (this cake uses 270 g ≈ 2¼ cups)',
  },
  {
    id: 'cake-flour',
    label: 'Cake flour',
    gramsPerCup: 115,
    note: 'Sifted soft wheat flour; lighter per cup than all-purpose flour',
  },
  {
    id: 'whole-wheat-flour',
    label: 'Whole wheat flour',
    gramsPerCup: 120,
    note: 'Absorbs extra liquid due to natural wheat bran',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated sugar',
    gramsPerCup: 200,
    note: 'White sugar (this cake batter uses 220 g + 25 g for puree)',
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
    note: '2 US sticks = 1 cup = 227 g (frosting uses 230 g)',
  },
  {
    id: 'milk',
    label: 'Milk',
    gramsPerCup: 244,
    note: 'Room-temperature whole milk (this cake uses 150 ml)',
  },
  {
    id: 'yogurt',
    label: 'Yogurt',
    gramsPerCup: 245,
    note: 'Thick plain yogurt / curd (this cake uses 180 g ≈ ¾ cup)',
  },
  {
    id: 'vegetable-oil',
    label: 'Vegetable oil',
    gramsPerCup: 218,
    note: 'Neutral oil weighs ~218 g per 240 ml US cup (this cake uses 110 ml)',
  },
  {
    id: 'fresh-raspberries',
    label: 'Fresh raspberries',
    gramsPerCup: 125,
    note: 'Whole loose berries (140 g folded + 200 g puree + 125 g garnish)',
  },
  {
    id: 'raspberry-puree',
    label: 'Raspberry puree',
    gramsPerCup: 245,
    note: 'Strained smooth puree before heavy reduction',
  },
  {
    id: 'freeze-dried-raspberry-powder',
    label: 'Freeze-dried raspberry powder',
    gramsPerCup: 75,
    note: 'Very light aerated berry dust (~4.7 g per tbsp; optional 15 g in frosting)',
  },
];

export interface EggFreeRaspberryEquipmentItem {
  name: string;
  purpose: string;
  alternative: string;
  iconKey:
    | 'bowls'
    | 'scale'
    | 'spoons'
    | 'mixer'
    | 'sieve'
    | 'pans'
    | 'spatula'
    | 'oven'
    | 'rack'
    | 'blender'
    | 'saucepan';
}

// Concise 11-item essential kitchen equipment list with practical alternatives (Part 10)
export const EGG_FREE_RASPBERRY_EQUIPMENT: EggFreeRaspberryEquipmentItem[] = [
  {
    name: '2–3 Mixing Bowls',
    purpose: 'Separates sifted dry ingredients, egg-free wet mixture, and buttercream whipping.',
    alternative: 'Any medium and large heat-safe glass or stainless bowls.',
    iconKey: 'bowls',
  },
  {
    name: 'Digital Kitchen Scale or Measuring Cups',
    purpose: 'Ensures accurate flour, yogurt, berry, and sugar weights so egg-free layers stay light.',
    alternative: 'Standard dry measuring cups (spooned & levelled) plus liquid jug.',
    iconKey: 'scale',
  },
  {
    name: 'Measuring Spoons',
    purpose: 'Measures baking powder, baking soda, salt, lemon zest, and vanilla accurately.',
    alternative: 'Gram scale with 0.1 g precision for leaveners.',
    iconKey: 'spoons',
  },
  {
    name: 'Balloon Whisk & Electric Hand Mixer',
    purpose: 'Whisk mixes the cake batter gently by hand; electric mixer whips buttercream airy and smooth.',
    alternative: 'Stand mixer with paddle attachment for frosting, or vigorous hand beating with softened butter.',
    iconKey: 'mixer',
  },
  {
    name: 'Fine-Mesh Sieve',
    purpose: 'Strains tiny seeds out of raspberry puree and sifts flour, leaveners, and powdered sugar cleanly.',
    alternative: 'Chinois strainer or double-layered cheesecloth for straining puree.',
    iconKey: 'sieve',
  },
  {
    name: 'Two 8-Inch (20 cm) Round Cake Pans',
    purpose: 'Greased and parchment-lined for even rising and effortless release of tender berry layers.',
    alternative: 'Two 9-inch pans (slightly thinner layers; check doneness 3–4 mins earlier).',
    iconKey: 'pans',
  },
  {
    name: 'Silicone Spatula & Offset Spatula',
    purpose: 'Silicone spatula folds berries gently without crushing; offset spatula spreads smooth buttercream.',
    alternative: 'Wooden spoon for gentle folding and a long blunt palette knife for frosting.',
    iconKey: 'spatula',
  },
  {
    name: 'Conventional or Fan Oven',
    purpose: 'Preheated steadily to 175°C (155°C fan / 350°F) for level golden-blush baking.',
    alternative: 'Convection microwave oven preheated accurately to 175°C.',
    iconKey: 'oven',
  },
  {
    name: 'Wire Cooling Rack',
    purpose: 'Cools both round cake layers completely from below so steam escapes and frosting never melts.',
    alternative: 'Clean removable oven rack elevated on two mugs.',
    iconKey: 'rack',
  },
  {
    name: 'Small Blender or Food Processor',
    purpose: 'Purees the 200 g raspberries smoothly in seconds before straining.',
    alternative: 'Immersion stick blender or mashing thoroughly with a fork before pushing through a sieve.',
    iconKey: 'blender',
  },
  {
    name: 'Small Heavy-Bottomed Saucepan',
    purpose: 'Simmers and reduces the strained raspberry puree down to thick jam-like concentration.',
    alternative: 'Small wide skillet (evaporates moisture slightly faster—watch closely).',
    iconKey: 'saucepan',
  },
];

export interface EggFreeRaspberryStep {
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

// Complete 23-step chronological visual guide (Part 11) — 23 unique matching photographs
export const EGG_FREE_RASPBERRY_STEPS: EggFreeRaspberryStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep & Mise en Place',
    title: 'Gather and Measure All Cake & Frosting Ingredients',
    image: EGG_FREE_RASPBERRY_IMAGES.step01,
    imageAlt:
      'Measured bowls of flour, granulated sugar, plain yogurt, neutral oil, milk, powdered sugar, fresh raspberries, and freeze-dried berry powder beside a digital kitchen scale and two 8-inch round pans',
    durationHint: '5 mins',
    instruction:
      'Preheat your oven to 175°C (155°C fan / 350°F) with an oven rack set in the centre. Weigh and lay out every egg-free ingredient upfront so the yogurt, milk, and frosting butter come to cool room temperature before mixing.',
    tip: 'Room-temperature yogurt and milk blend seamlessly without curdling the oil, while cool-soft butter (18–20°C) whips into sturdy frosting rather than runny icing.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Pan Preparation',
    title: 'Grease and Line Two 8-Inch Round Cake Pans',
    image: EGG_FREE_RASPBERRY_IMAGES.step02,
    imageAlt:
      'Baker hands pressing neat white round parchment paper circles into two lightly greased 8-inch silver round metal cake pans',
    durationHint: '2 mins',
    instruction:
      'Brush the bottoms and sides of two 8-inch (20 cm) round cake pans lightly with neutral oil or softened butter. Press a snug circle of parchment paper flat onto the base of each pan so the delicate egg-free berry sponges unmould cleanly.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Raspberry Prep',
    title: 'Inspect, Rinse Gently & Dry the Fresh Raspberries',
    image: EGG_FREE_RASPBERRY_IMAGES.step03,
    imageAlt:
      'Fresh plump ruby raspberries patted completely dry on clean white paper towels beside a glass bowl of reserved decoration berries',
    durationHint: '3 mins',
    instruction:
      'Sort through your raspberries and discard any crushed or overly soft berries. Rinse the berries gently in cool water only if needed, spread them in a single layer on clean paper towels, and pat thoroughly dry. Set aside 125 g of the prettiest firm whole berries in a small covered bowl in the fridge for final decoration.',
    tip: 'Wet berries carry extra surface water straight into the batter or bleed pink streaks into buttercream—always air-dry completely on paper towels.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Raspberry Puree',
    title: 'Blend and Strain 200 g Raspberries Seedless',
    image: EGG_FREE_RASPBERRY_IMAGES.step04,
    imageAlt:
      'Silicone spatula pressing freshly pureed ruby raspberries through a fine-mesh stainless steel sieve into a clear glass bowl to remove seeds',
    durationHint: '3 mins',
    instruction:
      'Blend 200 g fresh (or thawed, drained frozen) raspberries in a small blender or food processor until completely smooth. Scrape the puree into a fine-mesh sieve set over a bowl and press firmly with a silicone spatula to extract every drop of ruby juice while leaving the seeds behind.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Raspberry Puree',
    title: 'Reduce the Puree on the Stove & Cool Completely',
    image: EGG_FREE_RASPBERRY_IMAGES.step05,
    imageAlt:
      'Glossy concentrated ruby-red raspberry puree simmering gently in a small stainless saucepan on the stove while stirred with a wooden spoon',
    durationHint: '8–10 mins + cool',
    instruction:
      'Pour the strained seedless raspberry puree into a small saucepan with 25 g (2 tbsp) granulated sugar. Simmer over medium-low heat, stirring often with a wooden spoon for 8 to 10 minutes until thickened and reduced by more than half to about 80 ml (⅓ cup) of jam-thick ruby puree. Transfer immediately to a shallow cold bowl and cool completely (chill 10 minutes in the fridge if in a hurry).',
    tip: 'Reducing removes excess berry water so you get intense natural raspberry flavour in both the cake (55 ml) and buttercream (25 ml) without a dense, soggy crumb or split frosting.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Ingredients',
    title: 'Sift the Dry Ingredients Together',
    image: EGG_FREE_RASPBERRY_IMAGES.step06,
    imageAlt:
      'Fine-mesh metal sieve sifting white all-purpose flour, baking powder, baking soda, and fine salt into a clean white ceramic mixing bowl',
    durationHint: '2 mins',
    instruction:
      'Reserve 1 tablespoon (8 g) from your 270 g weighed all-purpose flour for coating the berries later. Sift the remaining 262 g all-purpose flour, 10 g (2 tsp) baking powder, 2.5 g (½ tsp) baking soda, and 2.5 g (½ tsp) fine sea salt into a large mixing bowl and whisk briefly for 10 seconds.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Egg-Free Wet Base',
    title: 'Whisk Yogurt, Sugar, Oil, Milk, Vanilla & Lemon Zest',
    image: EGG_FREE_RASPBERRY_IMAGES.step07,
    imageAlt:
      'Balloon wire whisk blending thick plain yogurt, granulated sugar, golden neutral oil, milk, vanilla extract, and yellow lemon zest inside a glass mixing bowl with zero eggs',
    durationHint: '2 mins',
    instruction:
      'In a second mixing bowl, combine 180 g (¾ cup) room-temperature plain yogurt, 220 g granulated sugar, 110 ml neutral vegetable oil, 150 ml room-temperature milk, 10 ml (2 tsp) pure vanilla extract, and 4 g (1 tsp) finely grated lemon zest. Whisk briskly for 60–90 seconds until smooth, pale, and emulsified.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Berry Infusion',
    title: 'Whisk 55 ml Cooled Raspberry Puree into the Wet Mixture',
    image: EGG_FREE_RASPBERRY_IMAGES.step08,
    imageAlt:
      'Pouring concentrated cooled ruby-red raspberry puree from a small bowl into the creamy pale egg-free wet mixture, turning it a natural blush pink',
    durationHint: '1 min',
    instruction:
      'Measure 55 ml (about 3½ tbsp) of the completely cooled reduced raspberry puree and whisk it gently into the creamy wet mixture until evenly tinted a soft natural blush pink. Reserve the remaining 25 ml (approx. 1½ tbsp) chilled puree for the raspberry buttercream.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mixing Batter',
    title: 'Fold the Sifted Dry Ingredients into the Wet Mixture',
    image: EGG_FREE_RASPBERRY_IMAGES.step09,
    imageAlt:
      'Silicone spatula gently folding sifted white flour into the blush-pink raspberry egg-free wet mixture inside a large ceramic bowl',
    durationHint: '1 min',
    instruction:
      'Pour the blush-pink raspberry wet mixture into the bowl of sifted dry ingredients. Using a silicone spatula, fold slowly from the bottom up and around the rim just until almost combined—stop while a few light streaks of flour remain so you do not overmix when adding the berries.',
    tip: 'Overmixing develops gluten and makes egg-free sponges heavy. Gentle folding keeps every trapped air bubble intact.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Folding Berries',
    title: 'Lightly Flour & Fold 140 g Fresh Raspberries into Batter',
    image: EGG_FREE_RASPBERRY_IMAGES.step10,
    imageAlt:
      'Fresh dry ruby raspberries lightly dusted with flour being gently folded with a silicone spatula into smooth blush-pink egg-free cake batter',
    durationHint: '1 min',
    instruction:
      'Gently halve any extra-large berries from your 140 g folding raspberries, toss lightly with the reserved 1 tablespoon (8 g) flour, and scatter them over the batter. Fold with just 6 to 8 gentle swoops of your spatula so berries distribute evenly without crushing or streaking the batter.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Texture Check',
    title: 'Check the Final Batter Consistency',
    image: EGG_FREE_RASPBERRY_IMAGES.step11,
    imageAlt:
      'Silicone spatula lifted over the bowl displaying thick, velvety, natural blush-pink raspberry-studded egg-free cake batter falling in a smooth soft ribbon',
    durationHint: '30 secs',
    instruction:
      'Lift the spatula briefly to check consistency: the finished batter should look lush, velvety, and naturally pale pink, dropping slowly in a thick ribbon that suspends the berry pieces rather than letting them drop straight to the bottom.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Panning',
    title: 'Divide Batter Evenly Between Both Round Cake Pans',
    image: EGG_FREE_RASPBERRY_IMAGES.step12,
    imageAlt:
      'Pouring and dividing smooth blush-pink raspberry-studded batter evenly between two parchment-lined 8-inch silver round cake pans',
    durationHint: '1 min',
    instruction:
      'Divide the batter evenly between the two prepared 8-inch round cake pans—weighing the filled pans on your kitchen scale guarantees two matching, uniform layers that finish baking at the exact same minute.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Panning',
    title: 'Level the Batter Surfaces Smoothly',
    image: EGG_FREE_RASPBERRY_IMAGES.step13,
    imageAlt:
      'Baker smoothing the blush-pink raspberry batter flat and even inside both 8-inch round metal cake pans with a small offset spatula',
    durationHint: '30 secs',
    instruction:
      'Smooth the surface of both pans gently right out to the parchment edges with an offset spatula, making a barely perceptible dip in the exact centre to encourage flat, even baking. Tap each pan once softly on the counter.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Baking',
    title: 'Bake Both Layers at 175°C (350°F)',
    image: EGG_FREE_RASPBERRY_IMAGES.step14,
    imageAlt:
      'Both 8-inch round cake pans baking side by side on the middle wire rack inside a warm lit oven as the raspberry layers rise lightly golden-blush',
    durationHint: '26–32 mins',
    instruction:
      'Place both pans side by side on the centre rack of your preheated 175°C (155°C fan / 350°F) oven with at least 2 cm of airflow space between them. Bake for 26 to 32 minutes until risen, lightly golden at the edges, and springy to a gentle fingertip press.',
    tip: 'Do not open the oven door during the first 22 minutes—premature cold drafts can sink tender egg-free layers.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Doneness Check',
    title: 'Verify Doneness with the Toothpick Test',
    image: EGG_FREE_RASPBERRY_IMAGES.step15,
    imageAlt:
      'Freshly baked golden-blush round raspberry cake layer resting on a wooden trivet while a hand withdraws a clean wooden toothpick from the centre',
    durationHint: '1 min',
    instruction:
      'At 26 minutes, insert a wooden toothpick into the centre crumb of each cake (avoiding a juicy raspberry pocket). When the toothpick comes out clean or with one or two dry crumbs, remove both pans promptly so you never overbake.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Cooling',
    title: 'Cool in Pans 10 Minutes, Then Completely on a Wire Rack',
    image: EGG_FREE_RASPBERRY_IMAGES.step16,
    imageAlt:
      'Two freshly baked golden-blush round raspberry cake layers studded with ruby berries cooling completely upright on a black wire cooling rack',
    durationHint: '50 mins total',
    instruction:
      'Let the cakes rest undisturbed inside their pans for 10 minutes so the delicate egg-free crumb stabilizes. Run a thin blunt knife around the rims, turn the layers carefully onto a wire cooling rack, peel away the parchment circles, and cool completely (40–45 more minutes) until zero warmth remains before frosting.',
  },
  {
    stepNumber: 17,
    stageLabel: 'Layer Prep',
    title: 'Level Cooled Cake Layers Gently (If Domed)',
    image: EGG_FREE_RASPBERRY_IMAGES.step17,
    imageAlt:
      'Baker gently trimming a thin slight dome off a completely cooled round raspberry cake layer using a long serrated bread knife',
    durationHint: '2 mins',
    isOptional: true,
    instruction:
      'Once both layers are completely cold, check their tops. If either layer baked with a slight dome, trim just a thin level sliver off the crest with a long serrated bread knife so your stacked two-layer cake stands tall and flat.',
  },
  {
    stepNumber: 18,
    stageLabel: 'Raspberry Buttercream',
    title: 'Whip Smooth Natural Raspberry Buttercream',
    image: EGG_FREE_RASPBERRY_IMAGES.step18,
    imageAlt:
      'Electric hand mixer whipping softened butter, sifted powdered sugar, reduced raspberry puree, and freeze-dried berry powder into fluffy natural blush-pink buttercream',
    durationHint: '8–10 mins',
    instruction:
      'Beat 230 g softened unsalted butter on medium-high speed for 3 minutes until pale and creamy. Beat in 380 g sifted powdered sugar one cup at a time on low speed, then whip in the reserved 25 ml cooled reduced raspberry puree, optional 15 g sifted freeze-dried raspberry powder, 5 ml vanilla, pinch of salt, and 1 to 2 tbsp heavy cream until satin-smooth and airy.',
    tip: 'Never add unreduced watery berry juice—only thick cooled puree and optional freeze-dried powder keep buttercream firm and non-curdled.',
  },
  {
    stepNumber: 19,
    stageLabel: 'Stacking & Filling',
    title: 'Spread Raspberry Buttercream Across the Bottom Layer',
    image: EGG_FREE_RASPBERRY_IMAGES.step19,
    imageAlt:
      'Offset spatula spreading an even generous layer of velvety blush-pink raspberry buttercream across the first cooled round cake layer on a pedestal stand',
    durationHint: '2 mins',
    instruction:
      'Dab a teaspoon of frosting onto the centre of your cake stand or board to anchor the first cooled cake layer. Spread roughly 1 cup of velvety pink raspberry buttercream evenly out to the edge with an offset spatula.',
  },
  {
    stepNumber: 20,
    stageLabel: 'Crumb Coat',
    title: 'Stack the Second Layer & Apply a Thin Crumb Coat',
    image: EGG_FREE_RASPBERRY_IMAGES.step20,
    imageAlt:
      'Second round raspberry cake layer centered cleanly on top and coated in a neat thin pale-pink crumb coat smoothed with an offset spatula',
    durationHint: '4 mins + 15 mins chill',
    instruction:
      'Invert the second cooled cake layer flat-side up neatly onto the frosting layer. Spread a thin, tidy crumb coat of raspberry buttercream over the top and sides to seal stray crumbs, then chill the cake in the refrigerator for 15 minutes until firm to the touch.',
  },
  {
    stepNumber: 21,
    stageLabel: 'Final Frosting',
    title: 'Apply the Smooth Final Raspberry Buttercream Coat',
    image: EGG_FREE_RASPBERRY_IMAGES.step21,
    imageAlt:
      'Spreading and smoothing the generous final coat of silky blush-pink raspberry buttercream across the sides and top of the two-layer cake on a turntable',
    durationHint: '5 mins',
    instruction:
      'Spread the remaining silky blush-pink raspberry buttercream generously over the chilled cake. Smooth the sides cleanly with a bench scraper or offset spatula and finish the top with soft, inviting artisanal swirls (reserve a small scoop if piping decorative rosettes).',
  },
  {
    stepNumber: 22,
    stageLabel: 'Decoration',
    title: 'Crown with Dry Fresh Raspberries & Mint Leaves',
    image: EGG_FREE_RASPBERRY_IMAGES.step22,
    imageAlt:
      'Baker hands arranging plump dry fresh ruby raspberries and crisp tiny green mint leaves neatly around the top rim of the pink-frosted egg-free raspberry cake',
    durationHint: '2 mins',
    isOptional: true,
    instruction:
      'Arrange your reserved 125 g plump, completely dry fresh ruby raspberries in a circular wreath around the top rim of the frosted cake (or nestled over piped buttercream rosettes) and tuck 6–8 tiny fresh mint leaves gently between the berries.',
  },
  {
    stepNumber: 23,
    stageLabel: 'Serving',
    title: 'Slice Cleanly and Serve',
    image: EGG_FREE_RASPBERRY_IMAGES.step23,
    imageAlt:
      'Serrated cake knife slicing a clean triangular wedge from the finished blush-pink frosted two-layer egg-free raspberry cake onto a white dessert plate showing light berry-studded crumb',
    durationHint: '2 mins',
    instruction:
      'Using a sharp chef’s or serrated cake knife dipped in warm water and wiped completely dry between cuts, slice the finished two-layer cake into 12 neat wedges. Serve chilled or after 15 minutes at cool room temperature so the buttercream turns melt-in-the-mouth creamy.',
  },
];

// Part 13 — Dedicated Raspberry Frosting & Decoration Master Guide (1 main frosting + 6 separate unique photographs)
export const EGG_FREE_RASPBERRY_PART13 = {
  frostingName: 'Natural Silky Raspberry Buttercream',
  prepTime: '8–10 minutes (after raspberry puree reduction is completely cold)',
  ingredientsSummary:
    '230 g (1 cup) cool room-temperature unsalted butter, 380 g (3 cups) sifted powdered sugar, 25 ml (1½ tbsp) completely cooled concentrated raspberry puree reduction, optional 15 g (2 tbsp) sifted freeze-dried raspberry powder, 15–30 ml (1–2 tbsp) room-temperature heavy cream or milk (added gradually only as needed), 5 ml (1 tsp) pure vanilla extract, and a tiny pinch of fine sea salt.',
  methodSummary:
    'Whip softened butter pale for 3 full minutes before adding sifted powdered sugar gradually on low speed. Beat in the completely cold concentrated puree (and optional sifted freeze-dried berry powder), vanilla, salt, and just enough heavy cream for satin smoothness. Always make sure both cake layers are 100% cool before frosting—even slight warmth softens buttercream immediately.',
  consistencyGuide:
    'Target a light, aerated, silky texture that holds soft stable peaks on a spatula and spreads without tearing the crumb. Never add unreduced watery berry juice—if frosting ever feels too soft, chill 10 minutes or beat in 2 tbsp extra sifted powdered sugar; if too stiff, beat in 1 tsp cream at a time.',
  applicationAndDecor:
    'Use ~1 cup between layers, apply a thin crumb coat and chill 15 minutes to trap crumbs, then finish with smooth sides, soft top swirls or piped rosettes, and a ring of plump dry fresh raspberries with tiny mint leaves right before serving.',
  storageNote:
    'Because this buttercream uses real dairy butter, cream, and fresh raspberry puree, refrigerate the frosted cake in an airtight cake carrier for up to 3–4 days (best flavour and berry freshness within 2–3 days).',
  visualStages: [
    {
      stage: 1,
      title: '1. Frosting Ingredients',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting01Ingredients,
      alt: 'Close-up of natural raspberry buttercream ingredients: softened butter cubes, sifted powdered sugar, concentrated ruby raspberry puree, pink freeze-dried raspberry powder, cream pitcher, and vanilla extract',
      caption:
        'Softened unsalted butter, sifted powdered sugar, completely cooled reduced raspberry puree, optional freeze-dried raspberry powder, heavy cream, and vanilla measured ready.',
    },
    {
      stage: 2,
      title: '2. Preparing the Frosting',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting02Preparing,
      alt: 'Adding sifted powdered sugar, thick ruby raspberry puree reduction, and pink freeze-dried raspberry powder into pale whipped butter inside a stainless bowl',
      caption:
        'Combining sifted powdered sugar, thick cooled raspberry puree, and freeze-dried berry powder directly into pale whipped butter without excess liquid.',
    },
    {
      stage: 3,
      title: '3. Beating Frosting to Smooth Consistency',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting03Smooth,
      alt: 'Silicone spatula lifting glossy, silky, airy natural blush-pink raspberry buttercream holding soft stable peaks inside a stainless bowl',
      caption:
        'Target buttercream texture: naturally blush-pink, velvety smooth, aerated, and sturdy enough to hold soft peaks without sliding.',
    },
    {
      stage: 4,
      title: '4. Applying the Crumb Coat',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting04CrumbCoat,
      alt: 'Close-up side view of a metal bench scraper smoothing a thin translucent blush-pink crumb coat around two stacked egg-free raspberry cake layers',
      caption:
        'A thin, crisp crumb coat smoothed cleanly around the cooled stacked layers locks in stray crumbs before a brief 15-minute chill.',
    },
    {
      stage: 5,
      title: '5. Applying the Final Frosting',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting05FinalCoat,
      alt: 'Close-up of a metal offset spatula sweeping soft decorative swirls across the thick final silky blush-pink raspberry buttercream coat on top of the cake',
      caption:
        'Sweeping graceful offset-spatula swirls across the thick final coat gives an effortless patisserie finish on the chilled cake.',
    },
    {
      stage: 6,
      title: '6. Adding Fresh Raspberry Decoration',
      image: EGG_FREE_RASPBERRY_IMAGES.frosting06Decor,
      alt: 'Macro close-up of piped blush-pink raspberry buttercream rosettes topped with plump fresh ruby raspberries and crisp tiny mint leaves along the rim',
      caption:
        'Piped natural raspberry rosettes crowned with completely dry fresh ruby raspberries and crisp mint leaves right before serving.',
    },
  ],
  veganAdaptationNote:
    'Want a 100% Vegan Raspberry Cake? The main recipe above is Vegetarian & Egg-Free (it uses dairy yogurt, whole milk, and butter). To make it completely vegan, replace plain yogurt with 180 g unsweetened thick soy or coconut yogurt, whole milk with 150 ml unsweetened soy or oat milk, butter with 230 g cold high-fat vegan block butter (not tub spread), and heavy cream with 1–2 tbsp oat/soy milk.',
} as const;

// Part 14 — Concise 12-Item Practical Baking Tips
export const EGG_FREE_RASPBERRY_TIPS = [
  {
    title: 'Choose Fragrant, Firm Raspberries',
    detail:
      'Sweet, ripe yet firm raspberries hold clean pockets inside the cake without turning sour or collapsing into wet pockets.',
  },
  {
    title: 'Dry Fresh Berries Thoroughly',
    detail:
      'Always air-dry or gently pat rinsed raspberries completely dry on paper towels before folding into batter or placing on top of buttercream.',
  },
  {
    title: 'Thaw & Drain Frozen Raspberries Properly',
    detail:
      'Frozen raspberries are wonderful for the cooked puree (thaw and blend), but if folding frozen berries directly into batter, keep them frozen, coat lightly in flour, and fold quickly so they do not bleed purple streaks.',
  },
  {
    title: 'Never Add Unreduced Excess Puree',
    detail:
      'Fresh raspberry juice is mostly water. Simmering the strained puree down to 80 ml concentrates real berry flavour while keeping the egg-free crumb fluffy rather than dense.',
  },
  {
    title: 'Avoid Overmixing the Egg-Free Batter',
    detail:
      'Stop folding the instant flour disappears. Overworked flour builds elastic gluten and turns egg-free cakes chewy.',
  },
  {
    title: 'Measure Flour by Weight',
    detail:
      'Weighing 270 g on a digital scale prevents accidentally packing 30–50 g of extra flour, which is the top cause of dry eggless sponges.',
  },
  {
    title: 'Check Baking Powder & Baking Soda Freshness',
    detail:
      'Because this cake has zero eggs, fresh active leavening provides virtually all of its light, tender lift.',
  },
  {
    title: 'Fold Berries Gently with a Spatula',
    detail:
      'Toss dry raspberries in 1 tbsp reserved flour and fold in 6–8 gentle motions so fruit stays intact and evenly suspended.',
  },
  {
    title: 'Do Not Open the Oven Door Early',
    detail:
      'Wait at least 22 minutes before checking—opening the door too soon drops oven temperature and can cause egg-free centres to dip.',
  },
  {
    title: 'Check Doneness in Cake Crumb',
    detail:
      'Test near the centre avoiding a melted raspberry pocket; look for a clean toothpick with 1–2 dry crumbs and lightly springy bounce.',
  },
  {
    title: 'Cool Cake Layers 100% Before Frosting',
    detail:
      'Even mildly warm cake softens buttercream instantly and causes layers to slide. Cool completely on a wire rack first.',
  },
  {
    title: 'Keep Buttercream Dry & Stable',
    detail:
      'Use only cooled thick puree reduction and optional freeze-dried berry powder, adding cream sparingly 1 tsp at a time so frosting stays silky and never watery.',
  },
] as const;

// Part 15 — Safe Storage Guidance (Perishable berries & dairy frosting)
export const EGG_FREE_RASPBERRY_STORAGE = {
  plainUnfrostedLayers:
    'Cool unfrosted egg-free raspberry cake layers completely, then wrap each round tightly in food-safe wrap. Because baked whole fresh raspberries hold high moisture, store unfrosted layers refrigerated (at or below 4°C / 40°F) for up to 2 days before assembling (do not leave berry-studded cake out in warm or humid rooms).',
  frostedCakeRefrigeration:
    'Fresh raspberries and dairy raspberry buttercream are both perishable—always refrigerate the assembled frosted cake promptly inside a tall airtight cake carrier or dome. Never leave the frosted cake out at room temperature for longer than 2 hours.',
  bestQualityVsSafety:
    'For best flavour, crisp berry garnish, and silky buttercream texture, enjoy within 2 to 3 days of assembling. Properly chilled in an airtight container at ≤ 4°C (40°F), the cake remains safe for up to 4 days (wait to add fresh mint and whole garnish berries just before serving if making a day ahead).',
  freezerAndWrapping:
    'Freeze unfrosted layers—or individual frosted slices without fresh top berries—for up to 2 months. Chill frosted slices uncovered 30 minutes until buttercream sets solid, wrap tightly in food-safe wrap plus a layer of foil, and seal in a freezer bag.',
  safeThawing:
    'Thaw wrapped cake or slices overnight inside the refrigerator (never on a warm counter). Let chilled slices sit at cool room temperature for 15–20 minutes right before serving so the raspberry buttercream softens smoothly.',
  spoilageSigns:
    'Inspect stored slices before eating and discard immediately if you notice fuzzy mould on raspberries or crumb, sour/yeasty odour, weeping separated frosting, or slimy berry pockets.',
} as const;

// Part 16 — Estimated Nutrition (12-slice frosted cake total, USDA ingredient averages)
export const EGG_FREE_RASPBERRY_BASE_NUTRITION_12_SLICES = {
  calories: 6604,
  proteinG: 48.7,
  carbsG: 919.0,
  fatG: 315.3,
  saturatedFatG: 145.4,
  fibreG: 42.9,
  sugarG: 662.0,
  sodiumMg: 3000,
} as const;

export interface EggFreeRaspberryNutritionSnapshot {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export function calculateEggFreeRaspberryNutrition(servings: number): {
  perServing: EggFreeRaspberryNutritionSnapshot;
  selectedTotal: EggFreeRaspberryNutritionSnapshot;
} {
  const safeServings = Math.max(
    EGG_FREE_RASPBERRY_META.minServings,
    Math.min(EGG_FREE_RASPBERRY_META.maxServings, Math.round(servings)),
  );
  const base = EGG_FREE_RASPBERRY_BASE_NUTRITION_12_SLICES;
  const baseCount = EGG_FREE_RASPBERRY_META.baseServings;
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

export interface EggFreeRaspberryFaq {
  id: string;
  question: string;
  answer: string;
}

// Part 17 — EXACTLY 10 Editable SEO-Friendly FAQs (FAQ 1 & FAQ 2 supplied + 8 targeted egg-free raspberry baking FAQs)
export const EGG_FREE_RASPBERRY_FAQS: EggFreeRaspberryFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make raspberry cake without eggs from scratch?',
    answer:
      'To make raspberry cake without eggs from scratch, prepare a balanced batter using flour, sugar, milk, oil or butter, yogurt or another suitable egg substitute, baking powder and vanilla. Add fresh raspberries or appropriately prepared raspberry puree for berry flavour. Mix the batter gently, transfer it to prepared round cake pans and bake until a toothpick inserted into the centre comes out clean. Allow the cake to cool completely before adding frosting.',
  },
  {
    id: 'faq-2',
    question: 'What can I use instead of eggs in raspberry cake?',
    answer:
      'Yogurt or plain curd is a useful egg substitute in many raspberry cake recipes because it adds moisture and helps bind the batter. Applesauce, buttermilk or a commercial egg replacer can also work in recipes formulated specifically for them. In this cake, 180 g of room-temperature plain yogurt works together with baking soda and baking powder to deliver a light, tender, well-risen crumb without eggs.',
  },
  {
    id: 'faq-3',
    question: 'Can you use fresh or frozen raspberries in an egg-free raspberry cake?',
    answer:
      'Yes, both fresh and frozen raspberries work well when handled properly. Use fresh, completely dried berries for folding into the batter and decorating the frosted top. Frozen raspberries are ideal for blending, straining, and simmering into the concentrated puree reduction—or if folding frozen berries straight into the batter, keep them frozen, dust lightly with flour, and fold gently so they do not bleed excess juice.',
  },
  {
    id: 'faq-4',
    question: 'How do you stop raspberries from sinking in eggless cake batter?',
    answer:
      'First, pat fresh raspberries completely dry on paper towels so surface moisture does not make them slippery. Second, toss the 140 g folding berries lightly with 1 tablespoon (8 g) reserved all-purpose flour before folding them into a thick, velvety batter. Reducing the raspberry puree first keeps the batter thick enough to hold the berries evenly suspended as the cake bakes.',
  },
  {
    id: 'faq-5',
    question: 'Is this egg-free raspberry cake also vegan?',
    answer:
      'No—egg-free and vegan are not the same. While this recipe contains zero eggs and is completely vegetarian, the main formula uses dairy plain yogurt, whole milk, unsalted butter, and heavy cream. To turn it into a 100% vegan raspberry cake, swap in unsweetened thick soy or coconut yogurt, unsweetened oat or soy milk, and high-fat block vegan butter for the frosting.',
  },
  {
    id: 'faq-6',
    question: 'Why should you reduce raspberry puree before adding it to cake and buttercream?',
    answer:
      'Raw raspberry puree is mostly water. Adding unreduced puree directly to egg-free cake batter dilutes the structure and can create a dense, gummy centre, while watery puree splits or thins buttercream. Simmering 200 g strained raspberries down to ~80 ml concentrates vivid ruby colour and fresh berry flavour while evaporating excess liquid.',
  },
  {
    id: 'faq-7',
    question: 'What frosting goes best with homemade egg-free raspberry cake?',
    answer:
      'Silky natural raspberry buttercream made with whipped unsalted butter, sifted powdered sugar, 25 ml completely cooled concentrated raspberry puree, and optional freeze-dried raspberry powder pairs beautifully with this tender sponge. It delivers clean berry tang, holds firm between two 8-inch layers, and pipes smoothly without artificial food dye.',
  },
  {
    id: 'faq-8',
    question: 'How do you keep an egg-free raspberry cake light and fluffy instead of dense?',
    answer:
      'Weigh the flour accurately (270 g), sift it with fresh double-acting baking powder and baking soda, bring yogurt and milk to room temperature, and fold the dry ingredients gently with a spatula just until combined. Avoid overmixing and resist opening the oven door during the first 22 minutes of baking so the delicate eggless crumb rises evenly.',
  },
  {
    id: 'faq-9',
    question: 'How do you store frosted egg-free raspberry cake safely?',
    answer:
      'Because fresh raspberries and dairy buttercream are perishable, store the frosted cake covered in an airtight cake container inside the refrigerator (at or below 4°C / 40°F). It keeps best quality for 2 to 3 days and stays safe up to 4 days chilled. Bring slices to cool room temperature for 15–20 minutes right before serving for the softest texture.',
  },
  {
    id: 'faq-10',
    question: 'Can you freeze egg-free raspberry cake?',
    answer:
      'Yes. Cool unfrosted cake layers completely, wrap tightly in food-safe wrap plus foil, and freeze for up to 2 months. You can also freeze frosted slices (without fresh whole garnish berries, which turn soft when thawed) by chilling until firm, wrapping well, and thawing overnight in the refrigerator before serving.',
  },
];

export interface EggFreeRaspberryRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

// Part 18 — 6 Verified Existing CRAVE & COOK Related Recipes
export const EGG_FREE_RASPBERRY_RELATED: EggFreeRaspberryRelatedRecipe[] = [
  {
    title: 'White Chocolate Raspberry Cake Recipe – Moist, Creamy & Filled with Fresh Raspberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/white-chocolate-raspberry-cake',
    image: '/src/assets/images/white_choc_raspberry_hero_1798313180676.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 11 mins',
    difficultyLabel: 'Medium',
    summary:
      'Two-layer real white chocolate celebration cake filled with thick homemade raspberry compote and silky white chocolate frosting.',
  },
  {
    title: 'Chocolate Raspberry Cake Recipe – Rich, Moist & Decadent with Fresh Raspberry Filling',
    path: '/recipes/category/cakes-baking/fruit-cakes/chocolate-raspberry-cake',
    image: '/src/assets/images/choc_raspberry_hero_1798314116857.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 6 mins',
    difficultyLabel: 'Medium',
    summary:
      'Bloomed dark cocoa layers paired with glossy tart raspberry filling, velvety chocolate buttercream, and fresh ruby berries.',
  },
  {
    title: 'Easy Eggless Apple Cake Recipe – Soft, Moist & Fluffy Homemade Cake',
    path: '/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake',
    image: '/src/assets/images/eggless_apple_hero_1798315294467.jpg',
    categoryLabel: 'Eggless Fruit Cake',
    timeLabel: '1 hr 5 mins',
    difficultyLabel: 'Easy',
    summary:
      'Soft, cinnamon-scented homemade eggless apple cake made with plain yogurt, crisp fresh apples, and zero eggs.',
  },
  {
    title: 'Fresh Strawberry Cake Recipe – Soft, Moist & Bursting with Real Strawberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake',
    image: '/src/assets/images/fresh_strawberry_cake_hero_1798275690947.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 5 mins',
    difficultyLabel: 'Medium',
    summary:
      'Two-layer homemade berry cake made with real reduced strawberry puree and naturally pink strawberry buttercream.',
  },
  {
    title: 'Easy Eggless Lemon Cake Recipe – Soft, Moist & Zesty Homemade Cake',
    path: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake',
    image: '/src/assets/images/easy-eggless-lemon-cake-hero.webp',
    categoryLabel: 'Eggless Citrus Cake',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Bright, feathery eggless yogurt sponge infused with fresh lemon zest and finished with a light citrus glaze.',
  },
  {
    title: 'Easy Blueberry Cake Recipe – Soft, Moist & Bursting with Fresh Blueberries',
    path: '/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake',
    image: '/src/assets/images/easy_blueberry_cake_hero_1798296357821.jpg',
    categoryLabel: 'Fruit Cakes',
    timeLabel: '1 hr 2 mins',
    difficultyLabel: 'Easy',
    summary:
      'Single-layer round lemon-kissed homemade blueberry cake packed with juicy fresh berries suspended evenly throughout.',
  },
];
