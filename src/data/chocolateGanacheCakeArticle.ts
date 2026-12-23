export const GANACHE_CAKE_SLUG = 'easy-chocolate-ganache-cake';
export const GANACHE_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake';

export const GANACHE_CAKE_IMAGES = {
  hero: '/src/assets/images/ganache_cake_hero_1798048921953.jpg',
  ingredients: '/src/assets/images/ganache_step1_ingredients_v2_1798049400658.jpg',
  dryMix: '/src/assets/images/ganache_step2_dry_mix_1798049399637.jpg',
  batterMix: '/src/assets/images/ganache_step_batter_mix_1798048921255.jpg',
  fillPans: '/src/assets/images/ganache_step4_fill_pans_1798049400495.jpg',
  panBake: '/src/assets/images/ganache_step_pan_bake_1798048924630.jpg',
  chopCream: '/src/assets/images/ganache_step6_chop_cream_1798049401227.jpg',
  makeGanache: '/src/assets/images/ganache_step_make_ganache_1798048926060.jpg',
  emulsifyGanache: '/src/assets/images/ganache_step8_emulsify_ganache_1798049403838.jpg',
  decorateSquare: '/src/assets/images/ganache_step9_decorate_square_1798049402766.jpg',
  sliceServe: '/src/assets/images/ganache_step_slice_serve_1798048927727.jpg',
} as const;

export const GANACHE_CAKE_META = {
  title: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
  seoTitle: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
  metaDescription:
    'Bake an original square two-layer Easy Chocolate Ganache Cake with plush, soft dark chocolate sponge and glossy satin-smooth bittersweet ganache. Includes 1–20 serving calculator, grams-to-cups converter, USDA-derived nutrition calculator, storage guide, and FAQs.',
  shortSummary:
    'An unmistakable 8-inch square two-layer chocolate cake coated in glossy satin-dark bittersweet ganache with sculpted wave-ribbon swirls, thin feathered dark-chocolate fans, and crushed roasted cacao nibs—wrapping tender, velvety sponge inside.',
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
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 30,
  cookMinutes: 34,
  totalMinutes: 64,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Two 8-inch (20 cm) square baking pans',
  difficulty: 'Easy',
  keywords:
    'Easy Chocolate Ganache Cake, Chocolate Ganache Cake Recipe, Homemade Chocolate Ganache Cake, Easy Chocolate Cake with Ganache, Rich Chocolate Ganache Cake, Soft Chocolate Ganache Cake, Moist Chocolate Ganache Cake, Chocolate Cake with Ganache Frosting, Chocolate Ganache Icing Cake, Chocolate Cake from Scratch',
  tags: ['Square Layer Cake', 'Silky Ganache', 'Vegetarian', 'Deep Chocolate'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const GANACHE_CAKE_QUICK_JUMP: QuickJumpItem[] = [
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

export type GanacheIngredientGroup =
  | 'Chocolate Sponge Cake'
  | 'Silky Chocolate Ganache'
  | 'Optional Decorations';

export interface GanacheCakeIngredient {
  id: string;
  group: GanacheIngredientGroup;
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
 * Balanced two-layer 8-inch square chocolate sponge + satin bittersweet ganache ratio.
 * Sponge yields tender, plush layers without drying out; ganache ratio (~1.1:1 dark chocolate
 * to cream plus butter) sets smoothly for crisp sides and sculptural wave-ribbon swirls.
 */
export const GANACHE_CAKE_INGREDIENTS: GanacheCakeIngredient[] = [
  // Sponge
  {
    id: 'gc-flour',
    group: 'Chocolate Sponge Cake',
    name: 'All-purpose flour (spooned & levelled)',
    amount: 250,
    unit: 'g',
    metricGrams: 250,
    altMeasure: '2 cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 364, proteinG: 10.3, carbsG: 76.3, fatG: 1.0, saturatedFatG: 0.2, sugarG: 0.3, fibreG: 2.7, sodiumMg: 2},
  },
  {
    id: 'gc-cocoa',
    group: 'Chocolate Sponge Cake',
    name: 'Dark Dutch-process cocoa powder (sifted)',
    amount: 100,
    unit: 'g',
    metricGrams: 100,
    altMeasure: '1 cup + 2 tbsp',
    notes: 'Sifting prevents cocoa lumps for a fine, velvety crumb',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 228, proteinG: 19.6, carbsG: 57.9, fatG: 13.7, saturatedFatG: 8.1, sugarG: 1.8, fibreG: 37.0, sodiumMg: 21},
  },
  {
    id: 'gc-white-sugar',
    group: 'Chocolate Sponge Cake',
    name: 'Granulated white sugar',
    amount: 300,
    unit: 'g',
    metricGrams: 300,
    altMeasure: '1½ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 387, proteinG: 0, carbsG: 100, fatG: 0, saturatedFatG: 0, sugarG: 99.8, fibreG: 0, sodiumMg: 1},
  },
  {
    id: 'gc-brown-sugar',
    group: 'Chocolate Sponge Cake',
    name: 'Light brown sugar (packed)',
    amount: 150,
    unit: 'g',
    metricGrams: 150,
    altMeasure: '¾ cup',
    notes: 'Adds gentle molasses warmth and extra softness',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 380, proteinG: 0.1, carbsG: 98.1, fatG: 0, saturatedFatG: 0, sugarG: 97.0, fibreG: 0, sodiumMg: 28},
  },
  {
    id: 'gc-baking-powder',
    group: 'Chocolate Sponge Cake',
    name: 'Baking powder',
    amount: 1,
    unit: 'tsp',
    metricGrams: 4,
    altMeasure: '4 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 53, proteinG: 0, carbsG: 27.7, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0.2, sodiumMg: 10600},
  },
  {
    id: 'gc-baking-soda',
    group: 'Chocolate Sponge Cake',
    name: 'Baking soda (bicarbonate of soda)',
    amount: 1,
    unit: 'tsp',
    metricGrams: 5,
    altMeasure: '5 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 27360},
  },
  {
    id: 'gc-salt',
    group: 'Chocolate Sponge Cake',
    name: 'Fine sea salt',
    amount: 0.5,
    unit: 'tsp',
    metricGrams: 3,
    altMeasure: '3 g',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },
  {
    id: 'gc-eggs',
    group: 'Chocolate Sponge Cake',
    name: 'Large eggs (room temperature)',
    amount: 2,
    unit: 'eggs',
    metricGrams: 100,
    altMeasure: '100 g edible weight',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5, saturatedFatG: 3.1, sugarG: 0.4, fibreG: 0, sodiumMg: 142},
  },
  {
    id: 'gc-milk',
    group: 'Chocolate Sponge Cake',
    name: 'Whole milk (room temperature)',
    amount: 120,
    unit: 'ml',
    metricGrams: 124,
    altMeasure: '½ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 61, proteinG: 3.2, carbsG: 4.8, fatG: 3.3, saturatedFatG: 1.9, sugarG: 5.1, fibreG: 0, sodiumMg: 43},
  },
  {
    id: 'gc-buttermilk',
    group: 'Chocolate Sponge Cake',
    name: 'Buttermilk (room temperature)',
    amount: 120,
    unit: 'ml',
    metricGrams: 124,
    altMeasure: '½ cup',
    notes: 'Sub: ½ cup milk + 1½ tsp lemon juice, rested 5 min',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 40, proteinG: 3.3, carbsG: 4.8, fatG: 0.9, saturatedFatG: 0.5, sugarG: 4.8, fibreG: 0, sodiumMg: 105},
  },
  {
    id: 'gc-oil',
    group: 'Chocolate Sponge Cake',
    name: 'Neutral vegetable or sunflower oil',
    amount: 120,
    unit: 'ml',
    metricGrams: 110,
    altMeasure: '½ cup',
    notes: 'Keeps the chocolate crumb soft and plush even when chilled',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 884, proteinG: 0, carbsG: 0, fatG: 100, saturatedFatG: 10.3, sugarG: 0, fibreG: 0, sodiumMg: 0},
  },
  {
    id: 'gc-coffee',
    group: 'Chocolate Sponge Cake',
    name: 'Hot brewed dark coffee (or hot water)',
    amount: 240,
    unit: 'ml',
    metricGrams: 240,
    altMeasure: '1 cup',
    notes: 'Blooms the Dutch cocoa for richer chocolate depth without coffee flavour',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 1, proteinG: 0.1, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 2},
  },
  {
    id: 'gc-vanilla',
    group: 'Chocolate Sponge Cake',
    name: 'Pure vanilla extract',
    amount: 2,
    unit: 'tsp',
    metricGrams: 10,
    altMeasure: '10 ml',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 288, proteinG: 0.1, carbsG: 12.7, fatG: 0.1, saturatedFatG: 0, sugarG: 12.7, fibreG: 0, sodiumMg: 9},
  },

  // Silky Chocolate Ganache (Generous filling + crisp square coating + wave-ribbon top)
  {
    id: 'gan-choc',
    group: 'Silky Chocolate Ganache',
    name: 'Bittersweet dark chocolate (60–65% cacao, finely chopped)',
    amount: 400,
    unit: 'g',
    metricGrams: 400,
    altMeasure: '2⅓ cups chopped',
    notes: 'Use quality baking bars rather than chips for silky emulsification',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'gan-cream',
    group: 'Silky Chocolate Ganache',
    name: 'Heavy whipping cream (35–36% milk fat)',
    amount: 360,
    unit: 'ml',
    metricGrams: 356,
    altMeasure: '1½ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 340, proteinG: 2.1, carbsG: 2.8, fatG: 36.1, saturatedFatG: 23.0, sugarG: 2.9, fibreG: 0, sodiumMg: 27},
  },
  {
    id: 'gan-butter',
    group: 'Silky Chocolate Ganache',
    name: 'Unsalted butter (softened, cubed)',
    amount: 45,
    unit: 'g',
    metricGrams: 45,
    altMeasure: '3 tbsp',
    notes: 'Adds satin-mirror sheen and smooth spreadability without greasiness',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 717, proteinG: 0.9, carbsG: 0.1, fatG: 81.1, saturatedFatG: 51.4, sugarG: 0.1, fibreG: 0, sodiumMg: 11},
  },
  {
    id: 'gan-salt',
    group: 'Silky Chocolate Ganache',
    name: 'Pinch of fine sea salt',
    amount: 0.125,
    unit: 'tsp',
    metricGrams: 0.8,
    altMeasure: 'pinch',
    notes: 'Sharpens bittersweet richness and balances sweetness',
    includeInBaseNutrition: true,
    nutritionPer100g: {calories: 0, proteinG: 0, carbsG: 0, fatG: 0, saturatedFatG: 0, sugarG: 0, fibreG: 0, sodiumMg: 38758},
  },

  // Optional Decorations
  {
    id: 'dec-fans',
    group: 'Optional Decorations',
    name: 'Dark chocolate for feathered fans & ribbons',
    amount: 60,
    unit: 'g',
    metricGrams: 60,
    altMeasure: '⅓ cup chopped (optional)',
    notes: 'Excluded from base nutrition calculation below',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 598, proteinG: 7.8, carbsG: 45.9, fatG: 42.6, saturatedFatG: 24.5, sugarG: 24.0, fibreG: 10.9, sodiumMg: 20},
  },
  {
    id: 'dec-nibs',
    group: 'Optional Decorations',
    name: 'Crushed roasted cacao nibs',
    amount: 10,
    unit: 'g',
    metricGrams: 10,
    altMeasure: '~1 tbsp (optional)',
    notes: 'Adds crisp toasted contrast; excluded from base nutrition',
    includeInBaseNutrition: false,
    nutritionPer100g: {calories: 600, proteinG: 12.0, carbsG: 34.0, fatG: 48.0, saturatedFatG: 29.0, sugarG: 0, fibreG: 28.0, sodiumMg: 10},
  },
];

export interface ConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const GANACHE_CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'flour', label: 'All-purpose flour', gramsPerCup: 125, defaultGrams: 250, note: 'Spooned lightly and levelled'},
  {id: 'cocoa', label: 'Dutch-process cocoa powder', gramsPerCup: 85, defaultGrams: 100, note: 'Sifted before measuring'},
  {id: 'white-sugar', label: 'Granulated white sugar', gramsPerCup: 200, defaultGrams: 300, note: 'Standard caster/granulated'},
  {id: 'brown-sugar', label: 'Light brown sugar', gramsPerCup: 200, defaultGrams: 150, note: 'Packed lightly'},
  {id: 'dark-choc', label: 'Chopped dark chocolate', gramsPerCup: 170, defaultGrams: 400, note: 'Finely chopped 60–65% bar'},
  {id: 'heavy-cream', label: 'Heavy whipping cream', gramsPerCup: 238, defaultGrams: 356, note: '35–36% milk fat'},
  {id: 'butter', label: 'Unsalted butter', gramsPerCup: 227, defaultGrams: 45, note: '1 tbsp ≈ 14 g'},
  {id: 'milk', label: 'Whole milk / buttermilk', gramsPerCup: 245, defaultGrams: 124, note: 'Room temperature liquid'},
];

export interface EquipmentItem {
  name: string;
  detail: string;
  iconKey: 'pan' | 'flame' | 'scale' | 'bowl' | 'utensils' | 'sparkles';
}

export const GANACHE_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Two 8-Inch Square Cake Pans',
    detail: 'Creates the signature sharp-edged geometric silhouette with parchment slings for clean release.',
    iconKey: 'pan',
  },
  {
    name: 'Digital Scale or Measuring Cups',
    detail: 'Weighing flour, cocoa, and chocolate guarantees velvety sponge and stable silky ganache.',
    iconKey: 'scale',
  },
  {
    name: 'Mixing Bowls, Whisk & Sieve',
    detail: 'One large bowl for sifted dry & silky batter; a heatproof stoneware bowl for emulsifying ganache.',
    iconKey: 'bowl',
  },
  {
    name: 'Small Saucepan & Silicone Spatula',
    detail: 'Heats heavy cream just to steaming without boiling and folds ganache gently with zero air bubbles.',
    iconKey: 'utensils',
  },
  {
    name: 'Wire Cooling Rack & Wooden Skewer',
    detail: 'Cools square layers evenly flat and verifies doneness with a few moist crumbs.',
    iconKey: 'flame',
  },
  {
    name: 'Offset Spatula & Bench Scraper',
    detail: 'Smooths crisp square sides and sweeps delicate curved wave-ribbon swirls across the top.',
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

export const GANACHE_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Prep',
    title: 'Measure All Ingredients & Line Two 8-Inch Square Pans',
    instruction:
      'Preheat your oven to 175°C (350°F) with the rack in the middle. Bring eggs, milk, and buttermilk to room temperature. Lightly grease two 8-inch (20 cm) square baking pans and line the bottoms with parchment paper leaving small side overhang tabs for easy lifting. Weigh out all sponge and ganache ingredients so everything flows smoothly.',
    durationHint: '8 min',
    image: GANACHE_CAKE_IMAGES.ingredients,
    imageAlt:
      'Overhead flat-lay of all Easy Chocolate Ganache Cake ingredients in stoneware and glass bowls on pale travertine stone beside chopped dark chocolate, cream, butter, cacao nibs, and two parchment-lined 8-inch square aluminium baking pans',
    imageCaption: 'All sponge and ganache ingredients neatly arranged beside two parchment-lined 8-inch square pans.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Dry Mix',
    title: 'Sift & Whisk the Dry Sponge Ingredients',
    instruction:
      'Set a fine-mesh sieve over a large mixing bowl and sift together the all-purpose flour (250 g), dark Dutch-process cocoa powder (100 g), baking powder (1 tsp), and baking soda (1 tsp). Add the granulated white sugar (300 g), light brown sugar (150 g), and fine sea salt (½ tsp), then whisk thoroughly for 20 seconds so leaveners and sugars distribute evenly.',
    durationHint: '3 min',
    image: GANACHE_CAKE_IMAGES.dryMix,
    imageAlt:
      'Baker in charcoal linen apron sifting all-purpose flour and dark Dutch-process cocoa powder through a fine-mesh sieve into a matte cream stoneware mixing bowl beside small bowls of sugars, leaveners, salt, a digital scale, and brass measuring spoons',
    imageCaption: 'Measuring and sifting flour and Dutch-process cocoa directly into the stoneware bowl.',
  },
  {
    stepNumber: 3,
    stageLabel: 'Batter',
    title: 'Whisk Wet Ingredients & Combine Into Silky Batter',
    instruction:
      'In a jug or medium bowl, whisk together the room-temperature eggs (2), whole milk (120 ml), buttermilk (120 ml), neutral oil (120 ml), and pure vanilla extract (2 tsp). Pour the wet mixture into the dry bowl and whisk slowly just until no dry pockets remain. Gently stream in the hot brewed dark coffee (240 ml) and whisk smoothly until the batter becomes dark, satin-glossy, and pourably thin.',
    durationHint: '5 min',
    tip: 'Do not panic when the batter looks liquidy—hot coffee blooms the Dutch cocoa and guarantees an ultra-soft, moist crumb.',
    image: GANACHE_CAKE_IMAGES.batterMix,
    imageAlt:
      'Home baker in charcoal linen apron lifting a stainless steel balloon whisk with a smooth velvety dark ribbon of chocolate cake batter over a matte cream stoneware bowl',
    imageCaption: 'Whisking until the chocolate batter falls off the balloon whisk in a smooth satin ribbon.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Bake',
    title: 'Divide Between Square Pans & Bake Until Set',
    instruction:
      'Divide the batter evenly between the two prepared 8-inch square pans (around 720 g per pan for crisp, level layers) and tap each pan once firmly on the counter to pop large air bubbles. Slide onto the centre oven rack and bake 30–36 minutes, rotating pans halfway if your oven has hot spots, until the tops spring back gently and a wooden skewer inserted in the centre comes out with a few moist crumbs.',
    durationHint: '30–36 min',
    image: GANACHE_CAKE_IMAGES.fillPans,
    imageAlt:
      'Baker in charcoal linen apron pouring silky dark chocolate cake batter from a clear glass jug into two parchment-lined 8-inch square aluminium baking pans on warm travertine stone',
    imageCaption: 'Dividing silky batter evenly between two parchment-lined 8-inch square pans before baking.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Cool Layers',
    title: 'Rest 15 Minutes, Release & Cool Completely Flat',
    instruction:
      'Remove both square pans from the oven and rest on a wire rack for 15 minutes until comfortably warm. Run a thin palette knife along the edges, lift out cleanly using the parchment tabs, peel away the liners, and cool both square sponge layers completely flat to room temperature (about 45–60 minutes) before applying ganache.',
    durationHint: '1 hr cool',
    tip: 'Wrap completely cooled layers tightly in cling film and chill 20 minutes before frosting if you want razor-sharp square corners.',
    image: GANACHE_CAKE_IMAGES.panBake,
    imageAlt:
      'Two freshly baked flat-topped 8-inch square moist dark chocolate sponge layers cooling side by side on a matte black wire rack beside a wooden testing skewer',
    imageCaption: 'Two flat-topped 8-inch square dark chocolate sponge layers cooling evenly on a wire rack.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Ganache Prep',
    title: 'Finely Chop Dark Chocolate & Steam Heavy Cream',
    instruction:
      'Finely chop the bittersweet dark chocolate bar (400 g) into small, even pieces on a dry cutting board so it melts effortlessly without scorching, and place it into a matte heatproof ceramic mixing bowl along with cubed unsalted butter (45 g) and a pinch of fine sea salt. Pour heavy whipping cream (360 ml) into a small saucepan and heat over medium-low just until tiny bubbles form around the rim and gentle steam rises—never let it reach a rolling boil.',
    durationHint: '5 min',
    image: GANACHE_CAKE_IMAGES.chopCream,
    imageAlt:
      'Baker hands finely chopping dark bittersweet chocolate bars on a pale oak board beside a small stainless saucepan of gently steaming heavy cream and a dish of cubed unsalted butter',
    imageCaption: 'Finely chopping dark chocolate bars while heating heavy cream just until gentle rim bubbles appear.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Pour Cream',
    title: 'Pour Hot Cream Over Chopped Chocolate & Butter',
    instruction:
      'Immediately remove the steaming cream from the stove and pour it in a slow, steady arc directly over the chopped bittersweet dark chocolate and butter cubes, submerging every piece. Resist stirring immediately—let the bowl sit undisturbed for 3 full minutes so the residual heat gently melts the chocolate from within without trapping air.',
    durationHint: '4 min',
    image: GANACHE_CAKE_IMAGES.makeGanache,
    imageAlt:
      'Pouring steaming hot heavy cream from a small stainless saucepan directly over finely chopped bittersweet dark chocolate and butter cubes in a matte cream stoneware bowl',
    imageCaption: 'Pouring steaming heavy cream steadily over finely chopped dark chocolate and butter.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Emulsify',
    title: 'Stir Gently Until Glossy & Cool to Spreading Consistency',
    instruction:
      'Using a silicone spatula, stir very slowly in small concentric circles starting from the centre of the bowl and gradually widening outward until the ganache transforms into a completely smooth, mirror-glossy dark emulsion with zero streaks. Cover the surface lightly and leave at cool room temperature 45–60 minutes (stirring gently every 15 minutes) until thickened to the consistency of soft satin peanut butter—creamy, spreadable, and holding clean ridges.',
    durationHint: '45–60 min',
    tip: 'If ganache accidentally splits or looks oily from overheated cream, whisk in 1 tablespoon of warm milk gently until glossy again.',
    image: GANACHE_CAKE_IMAGES.emulsifyGanache,
    imageAlt:
      'Close-up of baker hand slowly stirring mirror-glossy satin-smooth dark bittersweet chocolate ganache in gentle concentric circles inside a matte cream stoneware bowl with a black-and-wood silicone spatula',
    imageCaption: 'Slow concentric stirring creates a glossy, lump-free, velvety bittersweet ganache.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Assemble & Design',
    title: 'Fill, Smooth Crisp Square Sides & Add Wave-Ribbon Finish',
    instruction:
      'Place the first cooled square sponge layer flat on a square serving stand and spread a generous even layer of creamy ganache right out to the edges. Top gently with the second square layer, apply a thin crumb coat across all four vertical sides and the top, and chill 15 minutes. Apply the final smooth coating of satin ganache, pulling an offset bench scraper cleanly along the four vertical sides for crisp geometric edges. Using the rounded tip of an offset spatula, comb soft curved wave-ribbon swirls across the top. Finish one diagonal corner asymmetrically with thin feathered dark-chocolate fans, delicate curls, and crushed roasted cacao nibs.',
    durationHint: '20 min',
    image: GANACHE_CAKE_IMAGES.decorateSquare,
    imageAlt:
      'Baker combing delicate curved wave-ribbon swirls across an 8-inch square two-layer Easy Chocolate Ganache Cake on a matte sage-stone square pedestal stand with feathered dark-chocolate fans, ribbons, and roasted cacao nibs resting beside it',
    imageCaption: 'Combing delicate wave-ribbon swirls across the square cake before placing feathered chocolate fans and cacao nibs.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Slice & Serve',
    title: 'Rest Briefly, Cut Clean Slices & Serve Soft',
    instruction:
      'Allow the finished square ganache cake to sit at cool room temperature for 15–20 minutes so the sponge feels plush and the ganache softens into a luscious creamy bite. Dip a sharp chef knife into hot water, wipe dry between each cut, and serve generous slices showing off the moist two-layer crumb and glossy dark ganache interior.',
    durationHint: 'Serve ready',
    image: GANACHE_CAKE_IMAGES.sliceServe,
    imageAlt:
      'Freshly cut slice of two-layer Easy Chocolate Ganache Cake lifted on a brushed-brass pastry server over a matte sage-stone plate showing moist dark sponge, creamy ganache centre, feathered dark-chocolate fan garnish, and cacao nibs',
    imageCaption: 'Plush two-layer dark chocolate sponge paired with smooth creamy bittersweet ganache.',
  },
];

export const GANACHE_CAKE_GUIDE = {
  title: 'Chocolate Sponge vs. Silky Ganache: Getting Both Perfect',
  summary:
    'The secret behind this cake’s clean bakery contrast is pairing a high-moisture oil-and-coffee sponge with a rich, slow-emulsified bittersweet ganache finished with sculpted wave-ribbon swirls instead of heavy drips.',
  columns: [
    {
      heading: 'Soft, Moist Chocolate Sponge',
      points: [
        'Vegetable oil keeps the sponge pillowy and tender even straight out of the refrigerator.',
        'Hot brewed dark coffee blooms Dutch cocoa for rich bittersweet depth without coffee flavour.',
        'Weighing flour (250 g) and cocoa (100 g) ensures fine crumbs that cut neatly into square edges.',
        'Cool both layers completely flat before frosting so warm steam never loosens the ganache.',
      ],
    },
    {
      heading: 'Smooth, Glossy Satin Ganache',
      points: [
        'Use real 60–65% dark chocolate bars finely chopped—avoid waxy baking chips that refuse to emulsify.',
        'Heat cream only until steaming with tiny rim bubbles; boiling cream can scorch and split chocolate.',
        'Wait 3 undisturbed minutes after pouring, then stir slowly from the centre outward for zero bubbles.',
        'Let cool naturally until soft-spreadable before smoothing sides and combing wave-ribbon top swirls.',
      ],
    },
  ],
};

export const GANACHE_CAKE_TIPS: Array<{title: string; detail: string}> = [
  {
    title: 'Never Rush Ganache Cooling',
    detail:
      'Warm ganache runs straight off the cake; cool at room temperature until it holds soft ribbon peaks before applying your final crisp coat.',
  },
  {
    title: 'How to Fix Split or Grainy Ganache',
    detail:
      'If oil separates around the bowl edge, gently whisk in 1–2 tablespoons of warm milk or warm cream until the emulsion snaps back silky and glossy.',
  },
  {
    title: 'Make Simple Feathered Chocolate Fans',
    detail:
      'Spread a thin layer of melted dark chocolate over parchment, chill until just firm-pliable, then gently gather edges together or shave curls with a chef knife.',
  },
  {
    title: 'Hot-Knife Trick for Crisp Slices',
    detail:
      'Run a long thin knife under hot tap water, wipe completely dry, and press straight down in one smooth cut—wiping between every slice.',
  },
];

export const GANACHE_CAKE_STORAGE_NOTE =
  'Best Texture at Cool Room Temperature: Because this ganache is made with fresh heavy cream, refrigerate the cake after 2 hours on the counter, then let slices stand 20–30 minutes at room temperature before serving so both sponge and ganache return to velvety softness.';

export const GANACHE_CAKE_STORAGE: Array<{
  method: string;
  duration: string;
  detail: string;
}> = [
  {
    method: 'Refrigerator',
    duration: 'Up to 4–5 days',
    detail:
      'Cover loosely under a cake dome or in an airtight cake carrier so the ganache stays glossy without absorbing fridge odours.',
  },
  {
    method: 'Before Serving',
    duration: '20–30 min rest',
    detail:
      'Set chilled slices on dessert plates at cool room temperature so the bittersweet ganache softens from firm truffle to creamy silk.',
  },
  {
    method: 'Unfrosted Layers',
    duration: 'Freeze up to 2 months',
    detail:
      'Wrap cooled square sponge layers tightly in two layers of plastic wrap plus foil; thaw overnight in the fridge before frosting.',
  },
  {
    method: 'Frosted Slices',
    duration: 'Freeze up to 1 month',
    detail:
      'Flash-freeze individual slices on parchment until firm, wrap snugly, and thaw gently in the refrigerator overnight.',
  },
];

export const GANACHE_CAKE_FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'Why did my chocolate ganache split or look oily?',
    answer:
      'Boiling heavy cream or stirring too vigorously while chocolate is still hot can separate cocoa butter from the cream. Fix it easily by gently whisking in 1–2 tablespoons of warm milk or cream until smooth and satin-glossy again.',
  },
  {
    question: 'Can I make this Easy Chocolate Ganache Cake in round pans instead of square?',
    answer:
      'Yes! Two 8-inch (20 cm) round cake pans hold nearly the same volume as two 8-inch square pans—just check for doneness 2–4 minutes earlier (around 28–33 minutes) because round edges bake slightly faster.',
  },
  {
    question: 'Will this cake taste like coffee?',
    answer:
      'No—the hot brewed coffee only deepens the dark Dutch cocoa flavour and gives the sponge extraordinary softness. If you prefer to skip coffee completely, substitute an equal amount (240 ml) of hot boiling water.',
  },
  {
    question: 'Can I whip the ganache into a lighter frosting instead of smoothing it?',
    answer:
      'Yes! Once the ganache cools to a thick pudding consistency, beat it gently with a hand mixer on medium speed for 1–2 minutes until slightly paler, airy, and pipeable—stop before it turns grainy.',
  },
  {
    question: 'How do I keep leftover ganache cake soft and moist for days?',
    answer:
      'Store it covered inside an airtight cake dome in the refrigerator for up to 4–5 days, and cover any exposed cut sponge face with a strip of parchment paper. Rest slices 20–30 minutes at room temperature before eating.',
  },
];

export const GANACHE_RELATED_RECIPES: Array<{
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
    title: 'Easy Homemade Chocolate Lava Cake – Gooey, Rich & Delicious',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-chocolate-lava-cake',
    image: '/src/assets/images/lava_cake_hero_1798047698042.jpg',
    imageAlt: 'Individual warm Chocolate Lava Cake dusted with sugar and raspberries revealing molten centre',
    summary:
      'Individual 6 oz ramekin molten chocolate cakes baked in 12 minutes with flowing dark chocolate centres.',
    prepMinutes: 12,
    cookMinutes: 12,
    badge: 'Chocolate Cakes',
  },
  {
    title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
    to: '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe',
    image: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
    imageAlt: 'Three-layer Triple Chocolate Cake showing dark sponge, milk chocolate frosting, and white chocolate ganache drip',
    summary:
      'Real dark, milk, and white chocolate across three tall celebratory layers with interactive calculators.',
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
      'Ultra-moist dark chocolate fudge layers coated in velvety fudge frosting and glossy dark ganache.',
    prepMinutes: 30,
    cookMinutes: 28,
    badge: 'Chocolate Cakes',
  },
];

export const GANACHE_RELATED_RECIPE_SLUGS: string[] = [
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

export function calculateGanacheCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    GANACHE_CAKE_META.minServings,
    Math.min(
      GANACHE_CAKE_META.maxServings,
      Math.round(servings) || GANACHE_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / GANACHE_CAKE_META.baseServings;

  const baseTotals = GANACHE_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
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
    calories: Math.round(baseTotals.calories / GANACHE_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / GANACHE_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / GANACHE_CAKE_META.baseServings),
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

export function formatGanacheScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatGanacheCupFraction(cups: number): string {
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
