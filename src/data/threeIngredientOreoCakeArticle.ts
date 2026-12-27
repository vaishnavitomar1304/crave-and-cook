export const THREE_ING_OREO_SLUG = '3-ingredient-oreo-cake';
export const THREE_ING_OREO_PATH = `/recipes/category/cakes-baking/oreo-and-cookies-cakes/${THREE_ING_OREO_SLUG}`;

export interface ThreeIngOreoQuickJumpItem {
  label: string;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export type ThreeIngOreoIngredientGroup =
  | '3 Main Ingredients (No-Bake Base)'
  | 'Optional Decoration (Not Part of the 3-Ingredient Base)';

export interface ThreeIngOreoIngredient {
  id: string;
  group: ThreeIngOreoIngredientGroup;
  name: string;
  baseAmount: number;
  unit: 'g' | 'ml' | 'cookies';
  householdEquivalent?: number;
  householdUnitLabel?: string;
  note?: string;
  optional?: boolean;
  schemaLine: string;
}

export interface ThreeIngOreoConverterDensity {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export interface ThreeIngOreoEquipmentItem {
  name: string;
  note?: string;
  iconKey: 'pan' | 'bowl' | 'processor' | 'spatula' | 'scale' | 'fridge';
}

export interface ThreeIngOreoStep {
  stepNumber: number;
  stageLabel: string;
  title: string;
  instruction: string;
  tip?: string;
  durationHint?: string;
  image: string;
  imageAlt: string;
}

export interface ThreeIngOreoFaq {
  id: string;
  question: string;
  answer: string;
}

export interface ThreeIngOreoRelatedRecipe {
  title: string;
  path: string;
  image: string;
  categoryLabel: string;
  timeLabel: string;
  difficultyLabel: string;
  summary: string;
}

export interface ThreeIngOreoNutritionValues {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export const THREE_ING_OREO_IMAGES = {
  hero: '/src/assets/images/oreo_3ing_hero_1798342506121.jpg',
  ingredients: '/src/assets/images/oreo_3ing_ingredients_1798342544247.jpg',
  decorate: '/src/assets/images/oreo_3ing_decorate_1798342508943.jpg',
  steps: [
    '/src/assets/images/oreo-3ing-step-01.webp',
    '/src/assets/images/oreo-3ing-step-02.webp',
    '/src/assets/images/oreo-3ing-step-03.webp',
    '/src/assets/images/oreo-3ing-step-04.webp',
    '/src/assets/images/oreo-3ing-step-05.webp',
    '/src/assets/images/oreo-3ing-step-06.webp',
    '/src/assets/images/oreo-3ing-step-07.webp',
    '/src/assets/images/oreo-3ing-step-08.webp',
    '/src/assets/images/oreo-3ing-step-09.webp',
    '/src/assets/images/oreo-3ing-step-10.webp',
    '/src/assets/images/oreo-3ing-step-11.webp',
    '/src/assets/images/oreo-3ing-step-12.webp',
    '/src/assets/images/oreo-3ing-step-13.webp',
    '/src/assets/images/oreo-3ing-step-14.webp',
    '/src/assets/images/oreo-3ing-step-15.webp',
  ],
} as const;

export const THREE_ING_OREO_META = {
  title: '3-Ingredient Oreo Cake Recipe – Easy No-Bake Chocolate Biscuit Cake',
  seoTitle: '3-Ingredient Oreo Cake Recipe – Easy No-Bake Chocolate Biscuit Cake | CRAVE & COOK',
  metaDescription:
    'Make an easy no-bake 3-Ingredient Oreo Cake at home with just whole Oreo cookies, dark semi-sweet chocolate, and warm milk—refrigerator-set, eggless, oven-free, and richly sliceable.',
  shortSummary:
    'A deeply chocolatey, fudgy, refrigerator-set 3-Ingredient Oreo Cake made with whole Oreo cookies, finely chopped dark chocolate, and warm whole milk—no oven, no eggs, and no baking powder needed.',
  primaryKeyword: '3 Ingredient Oreo Cake',
  secondaryKeywords: [
    '3 Ingredient Oreo Cake Recipe',
    'No Bake Oreo Cake',
    'Easy Oreo Cake',
    'Homemade Oreo Cake',
    'Chocolate Biscuit Cake',
    'Oreo Cookie Cake',
    'Oreo Cake Without Oven',
    'Easy No Bake Chocolate Cake',
    'Oreo Dessert Recipe',
    'Three Ingredient Chocolate Cake',
  ],
  parentCategorySlug: 'cakes-baking',
  parentCategoryName: 'Cake Recipes',
  subcategorySlug: 'oreo-and-cookies-cakes',
  subcategoryName: 'Oreo and Cookies Cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Editor — CRAVE & COOK',
  publishedDate: '2026-12-26',
  lastUpdated: '2026-12-26',
  prepMinutes: 15,
  chillMinutes: 240,
  cookMinutes: 0,
  totalMinutes: 255,
  baseServings: 8,
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy' as const,
  cuisine: 'International No-Bake Dessert',
  dietLabel: 'Vegetarian · 100% Eggless · No-Bake',
  mouldSize: 'One 6-inch (15 cm) round springform pan or parchment-lined round cake tin',
  tags: [
    '3-Ingredient Oreo Cake',
    'No-Bake Cake',
    'Oreo & Cookies Cakes',
    'Chocolate Biscuit Cake',
    'Eggless Dessert',
    'Without Oven',
  ],
  heroAlt:
    'Chilled 6-inch round no-bake 3-Ingredient Oreo Cake on a white ceramic pedestal stand beside a cleanly cut slice revealing its rich, fudgy dark-chocolate biscuit interior speckled with Oreo cookie pieces',
  ingredientsAlt:
    'Overhead flat-lay on white marble showing ONLY the three exact main ingredients: one white bowl of whole Oreo cookies with white cream filling, one white bowl of finely chopped dark semi-sweet chocolate, and one glass measuring jug of whole milk',
  decorateAlt:
    'Hands gently decorating the chilled, set 6-inch no-bake 3-Ingredient Oreo Cake with optional crushed Oreo cookie crumbs, halved Oreo cookies, and delicate dark chocolate shavings',
};

// EXACTLY FIVE COMPACT QUICK JUMP OPTIONS
export const THREE_ING_OREO_QUICK_JUMP: ThreeIngOreoQuickJumpItem[] = [
  {label: 'Serving Calculator', href: '#serving-calculator', iconKey: 'calculator'},
  {label: 'Grams to Cups Converter', href: '#grams-to-cups', iconKey: 'scale'},
  {label: 'Ingredients', href: '#ingredients', iconKey: 'list'},
  {label: 'Recipe', href: '#instructions', iconKey: 'recipe'},
  {
    label: 'Nutrition & Calorie Calculator',
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

// STRICTLY THREE MAIN INGREDIENTS FOR THE NO-BAKE BASE + CLEARLY LABELLED OPTIONAL TOPPINGS
export const THREE_ING_OREO_INGREDIENTS: ThreeIngOreoIngredient[] = [
  {
    id: 'oreo-cookies',
    group: '3 Main Ingredients (No-Bake Base)',
    name: 'Whole Oreo cookies (with vanilla cream filling retained)',
    baseAmount: 360,
    unit: 'g',
    householdEquivalent: 32,
    householdUnitLabel: 'cookies',
    note: 'Forms the chocolate biscuit body (~3¼ cups crushed). Keep the cream filling intact—it softens the bite and helps bind the cake smoothly.',
    schemaLine: '360 g (32 standard cookies) whole Oreo cookies, with cream filling retained',
  },
  {
    id: 'dark-chocolate',
    group: '3 Main Ingredients (No-Bake Base)',
    name: 'Semi-sweet or dark chocolate (50–55% cocoa, finely chopped)',
    baseAmount: 220,
    unit: 'g',
    householdEquivalent: 1.333,
    householdUnitLabel: 'cups',
    note: 'Provides rich cocoa depth and natural cocoa-butter structure so the cake chills firm, glossy, and cleanly sliceable without baking.',
    schemaLine: '220 g (1 1/3 cups) semi-sweet or dark chocolate (50–55% cocoa), finely chopped',
  },
  {
    id: 'whole-milk',
    group: '3 Main Ingredients (No-Bake Base)',
    name: 'Whole milk (gently warmed until steaming)',
    baseAmount: 180,
    unit: 'ml',
    householdEquivalent: 0.75,
    householdUnitLabel: 'cup',
    note: 'Melts the chopped chocolate into a silky ganache and hydrates the crushed Oreo wafers so slices stay fudgy and tender rather than hard or crumbly.',
    schemaLine: '180 ml (3/4 cup) whole milk, gently warmed',
  },
  // Clearly separated Optional Toppings (not counted in the 3-ingredient base)
  {
    id: 'optional-oreo-crumbs',
    group: 'Optional Decoration (Not Part of the 3-Ingredient Base)',
    name: 'Extra crushed Oreo crumbs & halved Oreo cookies',
    baseAmount: 40,
    unit: 'g',
    householdEquivalent: 3.5,
    householdUnitLabel: 'cookies',
    note: 'Optional topping only—scatter over the chilled cake right before serving for crisp cookie contrast.',
    optional: true,
    schemaLine: 'Optional topping: 40 g (3 to 4 cookies) extra crushed or halved Oreo cookies',
  },
  {
    id: 'optional-choc-shavings',
    group: 'Optional Decoration (Not Part of the 3-Ingredient Base)',
    name: 'Dark chocolate shavings or light melted chocolate drizzle',
    baseAmount: 30,
    unit: 'g',
    householdEquivalent: 3,
    householdUnitLabel: 'tbsp',
    note: 'Optional finishing touch—shave with a vegetable peeler or drizzle lightly across the set top.',
    optional: true,
    schemaLine: 'Optional topping: 30 g (3 tbsp) dark chocolate shavings or melted chocolate drizzle',
  },
];

// INGREDIENT-SPECIFIC DENSITIES FOR THE CONVERTER (PART 8)
export const THREE_ING_OREO_CONVERTER_INGREDIENTS: ThreeIngOreoConverterDensity[] = [
  {
    id: 'crushed-oreos',
    label: 'Crushed Oreo cookies (with cream)',
    gramsPerCup: 110,
    note: 'Coarse-fine crushed whole Oreo cookies average 110 g per US cup (~10 cookies).',
  },
  {
    id: 'whole-oreos',
    label: 'Whole Oreo cookies (standard)',
    gramsPerCup: 102,
    note: '1 standard Oreo cookie weighs ~11.3 g (32 cookies ≈ 360 g; ~9 whole cookies per cup).',
  },
  {
    id: 'chopped-dark-chocolate',
    label: 'Chopped dark / semi-sweet chocolate',
    gramsPerCup: 170,
    note: 'Finely chopped chocolate or chips average 170 g per US cup (220 g ≈ 1⅓ cups).',
  },
  {
    id: 'whole-milk',
    label: 'Milk (whole)',
    gramsPerCup: 244,
    note: '1 US metric cup (240 ml) of whole milk weighs ~244 g (180 ml = ¾ cup).',
  },
  {
    id: 'heavy-cream',
    label: 'Heavy cream / whipping cream',
    gramsPerCup: 238,
    note: '1 US cup (240 ml) of heavy cream weighs ~238 g.',
  },
  {
    id: 'unsalted-butter',
    label: 'Butter (unsalted)',
    gramsPerCup: 227,
    note: '1 US cup = 2 sticks = 227 g (½ cup = 113.5 g).',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered / icing sugar (sifted)',
    gramsPerCup: 120,
    note: 'Sifted icing sugar averages 120 g per US cup.',
  },
  {
    id: 'condensed-milk',
    label: 'Sweetened condensed milk',
    gramsPerCup: 306,
    note: 'Dense sweet liquid averaging 306 g per US cup.',
  },
];

// PART 10 — EXTREMELY COMPACT EQUIPMENT NEEDED
export const THREE_ING_OREO_EQUIPMENT: ThreeIngOreoEquipmentItem[] = [
  {name: '6-inch (15 cm) Springform Pan', note: 'Or parchment-lined round cake tin', iconKey: 'pan'},
  {name: 'Large Mixing Bowl', note: 'Heat-safe for melting & mixing', iconKey: 'bowl'},
  {name: 'Food Processor or Zip-Top Bag', note: 'For pulsing or crushing Oreos', iconKey: 'processor'},
  {name: 'Silicone Spatula & Whisk', note: 'For smooth chocolate mixing & levelling', iconKey: 'spatula'},
  {name: 'Digital Scale or Measuring Cups', note: 'Weighing gives consistent setting', iconKey: 'scale'},
  {name: 'Refrigerator', note: 'Chills and sets cake for 4 hours', iconKey: 'fridge'},
];

// PART 11 — COMPLETE 15-STEP CHRONOLOGICAL NO-BAKE VISUAL GUIDE (15 UNIQUE PHOTOGRAPHS)
export const THREE_ING_OREO_STEPS: ThreeIngOreoStep[] = [
  {
    stepNumber: 1,
    stageLabel: 'Finished Preview',
    title: 'Finished Oreo Cake Preview',
    instruction:
      'Before you begin, here is the finished texture you are aiming for: a chilled, dark, deeply chocolatey no-bake Oreo cake that holds neat slices straight from the refrigerator with a soft, fudgy biscuit-speckled interior. No oven, no eggs, and no baking powder are used anywhere in this method.',
    durationHint: 'Target texture',
    image: THREE_ING_OREO_IMAGES.steps[0],
    imageAlt:
      'Step 1 preview: Tabletop three-quarter view of the finished chilled 6-inch round no-bake 3-Ingredient Oreo Cake on a white plate with one clean slice pulled forward showing its fudgy chocolate interior',
  },
  {
    stepNumber: 2,
    stageLabel: 'Preparation',
    title: 'Gather the Three Ingredients',
    instruction:
      'Weigh out exactly three ingredients on a digital kitchen scale: 360 g (32 standard cookies) whole Oreo cookies, 220 g (1⅓ cups) finely chopped 50–55% dark or semi-sweet chocolate, and 180 ml (¾ cup) whole milk. Accurate weights ensure the chilled cake sets firm enough to slice cleanly without becoming overly hard.',
    tip: 'Chop bar chocolate finely with a serrated knife so it melts effortlessly in the warm milk without lumps.',
    durationHint: '3 mins',
    image: THREE_ING_OREO_IMAGES.steps[1],
    imageAlt:
      'Step 2: Baker hands weighing whole Oreo cookies on a white digital kitchen scale next to a bowl of finely chopped dark chocolate and a glass measuring jug of whole milk',
  },
  {
    stepNumber: 3,
    stageLabel: 'Cookie Prep',
    title: 'Prepare the Oreo Cookies',
    instruction:
      'Open the packets and break the 32 whole Oreo cookies in half into a bowl or food processor work bowl. Leave the vanilla cream filling intact inside every cookie—this formula is specifically balanced for whole Oreo cookies so the cream adds tenderness and helps bind the chilled cake.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[2],
    imageAlt:
      'Step 3: Hands breaking whole Oreo cookies in half with the white cream filling left intact into a clean white ceramic bowl',
  },
  {
    stepNumber: 4,
    stageLabel: 'Crushing Cookies',
    title: 'Crush the Oreo Cookies',
    instruction:
      'Pulse the whole Oreo cookies in a food processor in 6 to 8 short bursts (or crush inside a sealed zip-top freezer bag with a rolling pin) until you get mostly fine dark crumbs with a light scatter of small pea-sized cookie pieces and white cream flecks. Stop before the mixture turns into a sticky, greasy paste.',
    tip: 'Keeping a few tiny crunchy cookie bits gives the chilled no-bake biscuit cake its signature contrast instead of turning heavy or gummy.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[3],
    imageAlt:
      'Step 4: Overhead close-up of freshly pulsed coarse-fine dark Oreo crumbs with small cookie pieces and flecks of white cream inside a food processor bowl',
  },
  {
    stepNumber: 5,
    stageLabel: 'Liquid Prep',
    title: 'Prepare the Liquid Ingredient',
    instruction:
      'Measure exactly 180 ml (¾ cup) whole milk. Warm it gently in a small saucepan over low-medium heat (or in a microwave-safe measuring jug for 45–60 seconds) until steaming hot around the edges—about 65–70°C (150–160°F)—without letting it boil over.',
    tip: 'Stick strictly to 180 ml milk: too much liquid softens the chocolate emulsion and prevents the chilled cake from slicing cleanly.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[4],
    imageAlt:
      'Step 5: Pouring gently warmed steaming whole milk from a small stainless saucepan into a clear glass measuring cup next to a bowl of finely chopped dark chocolate',
  },
  {
    stepNumber: 6,
    stageLabel: 'Chocolate Base',
    title: 'Melt the Chocolate with Warm Milk',
    instruction:
      'Place the 220 g finely chopped dark chocolate in a large heat-safe mixing bowl and pour the hot steaming milk directly over it. Let it rest undisturbed for 1 full minute so the heat softens every piece, then whisk slowly from the center outward until completely smooth, dark, and glossy.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[5],
    imageAlt:
      'Step 6: Balloon whisk blending warm whole milk with finely chopped dark chocolate inside a white ceramic bowl to form a silky dark chocolate ganache',
  },
  {
    stepNumber: 7,
    stageLabel: 'Combining',
    title: 'Combine the Ingredients',
    instruction:
      'While the dark chocolate-milk mixture is still warm and fluid, tip all 360 g of the crushed Oreo cookie crumbs directly into the mixing bowl. Warm ganache absorbs evenly into the dry cocoa wafers so every crumb hydrates cleanly.',
    durationHint: '1 min',
    image: THREE_ING_OREO_IMAGES.steps[6],
    imageAlt:
      'Step 7: Tipping freshly crushed dark Oreo cookie crumbs from a ceramic bowl directly into the white mixing bowl of glossy melted dark chocolate-milk mixture',
  },
  {
    stepNumber: 8,
    stageLabel: 'Mixing',
    title: 'Mix Until Smooth',
    instruction:
      'Switch to a sturdy silicone spatula and fold steadily from the bottom and sides of the bowl until every Oreo crumb is coated and the mixture comes together into a thick, glossy, spoonable dark-chocolate biscuit batter with no dry pockets remaining. Do not overbeat.',
    tip: 'The mixture should look like thick, rich brownie batter studded with small Oreo pieces—never watery or runny.',
    durationHint: '1–2 mins',
    image: THREE_ING_OREO_IMAGES.steps[7],
    imageAlt:
      'Step 8: White silicone spatula folding crushed Oreo cookies into the glossy dark chocolate-milk mixture inside a ceramic bowl until thick and cohesive',
  },
  {
    stepNumber: 9,
    stageLabel: 'Mould Setup',
    title: 'Prepare the Cake Mould',
    instruction:
      'Line the bottom of a 6-inch (15 cm) round springform pan with a circle of parchment paper and line the inner collar with a strip of parchment paper (or line a standard 6-inch round cake tin with overhanging parchment strips for easy lifting). Lining guarantees smooth sides and clean unmoulding.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[8],
    imageAlt:
      'Step 9: Hands fitting smooth white parchment paper cleanly across the base and inner walls of a 6-inch round silver springform cake pan',
  },
  {
    stepNumber: 10,
    stageLabel: 'Filling Mould',
    title: 'Transfer the Mixture',
    instruction:
      'Spoon the glossy Oreo chocolate mixture directly into the parchment-lined 6-inch round mould, scraping the mixing bowl clean with your silicone spatula so all of the chocolate base goes into the pan.',
    durationHint: '1 min',
    image: THREE_ING_OREO_IMAGES.steps[9],
    imageAlt:
      'Step 10: Spooning thick glossy dark chocolate Oreo cookie cake mixture from the ceramic bowl into the parchment-lined 6-inch silver springform pan',
  },
  {
    stepNumber: 11,
    stageLabel: 'Levelling',
    title: 'Level the Surface',
    instruction:
      'Gently press the mixture into the edges to eliminate air pockets—avoid packing it down aggressively, which can make the chilled slices overly compact—and sweep a small offset spatula or the back of a spoon across the top until flat and even.',
    durationHint: '1 min',
    image: THREE_ING_OREO_IMAGES.steps[10],
    imageAlt:
      'Step 11: Smoothing and levelling the dark chocolate Oreo cake surface flat inside the 6-inch springform pan using a small stainless offset spatula',
  },
  {
    stepNumber: 12,
    stageLabel: 'Chilling & Setting',
    title: 'Refrigerate to Set',
    instruction:
      'Cover the top of the mould tightly with cling film (without touching the chocolate surface) so the cake stays moist and does not absorb fridge odours. Place on a flat refrigerator shelf at 4°C (39°F) and chill for at least 4 hours (or overnight) until completely firm and set all the way to the center.',
    tip: 'Avoid rushing the chill time or trying to freeze it rapidly—slow refrigeration sets the cocoa butter smoothly for fudgy slices.',
    durationHint: '4 hours chill',
    image: THREE_ING_OREO_IMAGES.steps[11],
    imageAlt:
      'Step 12: Hands placing the cling-film covered 6-inch silver round springform cake pan neatly onto a clean bright refrigerator shelf to chill',
  },
  {
    stepNumber: 13,
    stageLabel: 'Unmoulding',
    title: 'Remove the Set Cake',
    instruction:
      'Remove the chilled pan from the refrigerator and lift off the cling film. Carefully unlatch the springform ring (or lift out using the parchment sling), gently peel the parchment paper away from the smooth dark-chocolate sides, and slide the set cake onto a serving plate or cake stand.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[12],
    imageAlt:
      'Step 13: Hands unlatching the 6-inch springform pan collar and gently peeling white parchment paper away from the firm chilled dark chocolate Oreo cake',
  },
  {
    stepNumber: 14,
    stageLabel: 'Slicing',
    title: 'Slice the Cake',
    instruction:
      'Let the chilled cake rest at cool room temperature for 5 to 10 minutes if straight from a very cold fridge. Dip a sharp chef’s knife briefly in warm water, wipe it completely dry with a clean towel, and cut cleanly into 8 neat slices, wiping the blade between cuts for crisp dark edges.',
    durationHint: '2 mins',
    image: THREE_ING_OREO_IMAGES.steps[13],
    imageAlt:
      'Step 14: Sharp clean chef knife slicing smoothly through the chilled 6-inch dark chocolate Oreo cake on a white plate, revealing the fudgy interior',
  },
  {
    stepNumber: 15,
    stageLabel: 'Serving',
    title: 'Serve the Oreo Cake',
    instruction:
      'Lift each clean slice onto a dessert plate with a cake server. Enjoy plain as a pure three-ingredient no-bake chocolate biscuit cake, or top lightly with optional crushed Oreo crumbs, halved cookies, or dark chocolate shavings right before serving.',
    durationHint: 'Ready to serve',
    image: THREE_ING_OREO_IMAGES.steps[14],
    imageAlt:
      'Step 15: Hands plating a thick neat triangular slice of chilled no-bake 3-Ingredient Oreo Cake onto a white dessert plate showing its biscuit-speckled fudgy crumb',
  },
];

// PART 12 — CONCISE SERVING & DECORATION IDEAS (OPTIONAL ONLY)
export const THREE_ING_OREO_DECORATION = {
  intro:
    'This no-bake Oreo cake is completely delicious served plain straight from the 3-ingredient base recipe. All toppings below are strictly optional and are not required for the cake to set.',
  ideas: [
    {
      title: 'Crushed Oreo Crumbs',
      detail:
        'Scatter 2 tbsp finely crushed Oreo crumbs across the chilled surface right before serving for crisp cocoa contrast.',
    },
    {
      title: 'Halved Oreo Cookie Pieces',
      detail:
        'Press 4 to 6 halved Oreo cookies upright around the perimeter so every slice gets a classic cookie crown.',
    },
    {
      title: 'Dark Chocolate Shavings',
      detail:
        'Run a vegetable peeler down a room-temperature dark chocolate bar for delicate curls over the center.',
    },
    {
      title: 'Light Melted Chocolate Drizzle',
      detail:
        'Melt 25–30 g dark chocolate and drizzle thin ribbons across the cold cake with a spoon—it sets cleanly in minutes.',
    },
  ],
};

// PART 13 — CONCISE IMPORTANT TIPS
export const THREE_ING_OREO_TIPS = [
  {
    title: 'Crush Cookies to Coarse-Fine Crumbs',
    detail:
      'Pulse in short bursts so you get mostly fine crumbs plus tiny cookie pieces—over-processing turns Oreo cream into a heavy paste.',
  },
  {
    title: 'Measure Warm Milk Accurately',
    detail:
      'Stick to 180 ml (¾ cup) milk per 8-slice cake. Excess liquid dilutes the chocolate emulsion and stops the cake from firming up cleanly.',
  },
  {
    title: 'Avoid a Runny Mixture',
    detail:
      'Use 50–55% dark or semi-sweet chocolate rather than soft low-cocoa compound coatings so the chilled cake sets naturally without butter or gelatin.',
  },
  {
    title: 'Line the Mould Before Mixing',
    detail:
      'Parchment paper on both the base and sides ensures the chilled chocolate biscuit cake releases smoothly without sticking.',
  },
  {
    title: 'Chill for the Full 4 Hours',
    detail:
      'Let the cake set undisturbed in the refrigerator for at least 4 hours so the cocoa butter firms cleanly all the way through the center.',
  },
  {
    title: 'Use a Warm, Sharp Knife & Wipe Clean',
    detail:
      'Briefly dip a sharp knife in hot water, wipe dry, slice straight down, and wipe the blade clean between cuts for patisserie-neat wedges.',
  },
];

// PART 14 — PRACTICAL DAIRY-SAFE STORAGE
export const THREE_ING_OREO_STORAGE = {
  refrigeration:
    'Because this no-bake recipe contains whole dairy milk, refrigeration is mandatory—do not leave leftover cake out at room temperature for more than 2 hours. Keep slices tightly sealed in a clean airtight container in the refrigerator (4°C / 39°F) for up to 4–5 days.',
  odourProtection:
    'Chocolate absorbs fridge odours quickly. Always use a tight-fitting lid or wrap the cake pan tightly with cling film before refrigerating.',
  freezingAndThawing:
    'For longer storage (best quality up to 2 months), wrap completely chilled individual slices tightly in cling film and seal inside a freezer-safe container. Thaw safely overnight in the refrigerator while still wrapped rather than on the counter.',
  textureAndSafety:
    'Straight from the fridge, the cake feels firm and truffle-like; letting a plated slice sit for 5–10 minutes softens it into a rich, fudgy bite. Optional cookie toppings soften slightly after day 1, so add fresh Oreo pieces right before serving. Discard immediately if you notice sour dairy odours, surface mould, or an off taste.',
};

// HONEST USDA NUTRITION TOTALS — 3-INGREDIENT BASE (8 SLICES)
const BASE_WHOLE_CAKE_NUTRITION: ThreeIngOreoNutritionValues = {
  calories: 3008,
  proteinG: 33.6,
  carbsG: 397.6,
  fatG: 149.1,
  saturatedFatG: 65.4,
  fibreG: 25.8,
  sugarG: 263.2,
  sodiumMg: 1561,
};

// OPTIONAL TOPPINGS DELTA (40 g extra Oreos + 30 g dark chocolate across 8 slices — added ONLY when toggled ON)
const OPTIONAL_TOPPINGS_DELTA: ThreeIngOreoNutritionValues = {
  calories: 352,
  proteinG: 3.4,
  carbsG: 46.6,
  fatG: 17.6,
  saturatedFatG: 8.0,
  fibreG: 3.3,
  sugarG: 30.9,
  sodiumMg: 166,
};

export function calculateThreeIngOreoNutrition(
  servings: number,
  includeOptionalToppings = false,
): {
  perServing: ThreeIngOreoNutritionValues;
  selectedTotal: ThreeIngOreoNutritionValues;
} {
  const safeServings = Math.max(
    THREE_ING_OREO_META.minServings,
    Math.min(THREE_ING_OREO_META.maxServings, Math.round(servings)),
  );

  const whole: ThreeIngOreoNutritionValues = includeOptionalToppings
    ? {
        calories: BASE_WHOLE_CAKE_NUTRITION.calories + OPTIONAL_TOPPINGS_DELTA.calories,
        proteinG: BASE_WHOLE_CAKE_NUTRITION.proteinG + OPTIONAL_TOPPINGS_DELTA.proteinG,
        carbsG: BASE_WHOLE_CAKE_NUTRITION.carbsG + OPTIONAL_TOPPINGS_DELTA.carbsG,
        fatG: BASE_WHOLE_CAKE_NUTRITION.fatG + OPTIONAL_TOPPINGS_DELTA.fatG,
        saturatedFatG:
          BASE_WHOLE_CAKE_NUTRITION.saturatedFatG + OPTIONAL_TOPPINGS_DELTA.saturatedFatG,
        fibreG: BASE_WHOLE_CAKE_NUTRITION.fibreG + OPTIONAL_TOPPINGS_DELTA.fibreG,
        sugarG: BASE_WHOLE_CAKE_NUTRITION.sugarG + OPTIONAL_TOPPINGS_DELTA.sugarG,
        sodiumMg: BASE_WHOLE_CAKE_NUTRITION.sodiumMg + OPTIONAL_TOPPINGS_DELTA.sodiumMg,
      }
    : BASE_WHOLE_CAKE_NUTRITION;

  const base = THREE_ING_OREO_META.baseServings;
  const perServing: ThreeIngOreoNutritionValues = {
    calories: Math.round(whole.calories / base),
    proteinG: Number((whole.proteinG / base).toFixed(1)),
    carbsG: Number((whole.carbsG / base).toFixed(1)),
    fatG: Number((whole.fatG / base).toFixed(1)),
    saturatedFatG: Number((whole.saturatedFatG / base).toFixed(1)),
    fibreG: Number((whole.fibreG / base).toFixed(1)),
    sugarG: Number((whole.sugarG / base).toFixed(1)),
    sodiumMg: Math.round(whole.sodiumMg / base),
  };

  const selectedTotal: ThreeIngOreoNutritionValues = {
    calories: Math.round(perServing.calories * safeServings),
    proteinG: Number((perServing.proteinG * safeServings).toFixed(1)),
    carbsG: Number((perServing.carbsG * safeServings).toFixed(1)),
    fatG: Number((perServing.fatG * safeServings).toFixed(1)),
    saturatedFatG: Number((perServing.saturatedFatG * safeServings).toFixed(1)),
    fibreG: Number((perServing.fibreG * safeServings).toFixed(1)),
    sugarG: Number((perServing.sugarG * safeServings).toFixed(1)),
    sodiumMg: Math.round(perServing.sodiumMg * safeServings),
  };

  return {perServing, selectedTotal};
}

function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [0.875, '⅞'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (best[0] === 1) return `${whole + 1}`;
  if (whole === 0) return best[1] || value.toFixed(1).replace(/\.0$/, '');
  return best[1] ? `${whole} ${best[1]}` : `${whole}`;
}

export function formatScaledThreeIngOreoQuantity(
  ing: ThreeIngOreoIngredient,
  servings: number,
): string {
  const factor = servings / THREE_ING_OREO_META.baseServings;
  const scaled = ing.baseAmount * factor;

  const metricStr =
    scaled >= 10
      ? `${Math.round(scaled)} ${ing.unit}`
      : `${Number(scaled.toFixed(1))} ${ing.unit}`;

  if (ing.householdEquivalent && ing.householdUnitLabel) {
    const scaledHouse = ing.householdEquivalent * factor;
    if (ing.householdUnitLabel === 'cookies') {
      const count = Math.max(1, Math.round(scaledHouse));
      return `${metricStr} (${count} ${count === 1 ? 'cookie' : 'cookies'})`;
    }
    const fracStr = formatFraction(scaledHouse);
    let unitWord = ing.householdUnitLabel;
    if (unitWord === 'cups' && scaledHouse <= 1.05) unitWord = 'cup';
    else if (unitWord === 'cup' && scaledHouse > 1.05) unitWord = 'cups';
    return `${metricStr} (${fracStr} ${unitWord})`;
  }
  return metricStr;
}

// PART 16 — EXACTLY 15 VERBATIM FAQs WITH COMPLETE ANSWERS
export const THREE_ING_OREO_FAQS: ThreeIngOreoFaq[] = [
  {
    id: 'faq-1',
    question: 'How do you make 3-ingredient Oreo cake at home?',
    answer:
      'Crush the Oreo cookies, combine them with the other two ingredients according to the recipe formula, and mix until the required consistency is achieved. Transfer the mixture to a prepared mould, level the surface and refrigerate until fully set. Remove from the mould and slice before serving.',
  },
  {
    id: 'faq-2',
    question: 'Can you make Oreo cake without eggs?',
    answer:
      'Yes. This three-ingredient no-bake Oreo cake does not require eggs. Its structure comes from the cookie mixture and the setting process rather than eggs. Follow the ingredient quantities and chilling instructions in the main recipe.',
  },
  {
    id: 'faq-3',
    question: 'Can you make 3-ingredient Oreo cake without an oven?',
    answer:
      'Yes. The main recipe is specifically a no-bake version. Prepare the mixture, transfer it to a mould and refrigerate until it becomes firm enough to slice. No oven is needed.',
  },
  {
    id: 'faq-4',
    question: 'How long does it take to cook Oreo cake in the microwave?',
    answer:
      'Microwave cooking applies to a different Oreo cake variation, not this no-bake recipe. Microwave times depend on the recipe, portion size, container and microwave wattage. A mug-sized version may cook in a short period, but check it frequently and follow a microwave-specific formula rather than applying microwave timing to this chilled cake.',
  },
  {
    id: 'faq-5',
    question: 'Can you make Oreo cake in a pressure cooker?',
    answer:
      'Yes, a separate baked Oreo cake variation can be prepared in a suitable pressure cooker using an appropriate heat-safe cake mould and a cooker-specific method. This is not the same as the no-bake recipe in this article. Follow a proper pressure-cooker cake method and never use an unsafe sealed-pressure arrangement for an ordinary baking setup.',
  },
  {
    id: 'faq-6',
    question: 'How many Oreo cookies are needed to make one cake?',
    answer:
      'The number depends on cookie size, mould size and the required cake quantity. Follow the exact cookie quantity listed in the ingredients for this recipe. For a larger cake, scale the ingredients proportionally and use a suitably sized mould.',
  },
  {
    id: 'faq-7',
    question: 'Can you use any type of milk for Oreo cake?',
    answer:
      'Different milk types can behave differently. Dairy milk generally works in recipes formulated for it, while plant-based milk may also work if its consistency is suitable. Use the type specified in the recipe and avoid adding too much liquid, as it can prevent the cake from setting properly.',
  },
  {
    id: 'faq-8',
    question: 'Do you need to remove the cream filling from Oreo cookies?',
    answer:
      'Not necessarily. The cream filling can usually remain when the recipe is formulated to use whole Oreo cookies. Removing it changes the cookie-to-cream balance and may affect the final texture, so follow the main recipe rather than removing it automatically.',
  },
  {
    id: 'faq-9',
    question: 'Why is my 3-ingredient Oreo cake dense or chewy?',
    answer:
      'It may be too dense because the cookies were crushed too finely, the liquid quantity was not balanced, or the mixture was compressed too firmly. An incorrect ingredient ratio can also affect the texture. Measure carefully and follow the recommended mixing and chilling method.',
  },
  {
    id: 'faq-10',
    question: 'How do you make Oreo cake soft and fluffy?',
    answer:
      'Texture depends on the specific recipe method. For this no-bake cake, aim for a smooth, tender and sliceable texture rather than expecting the airy crumb of a baked sponge cake. Use the correct liquid quantity and avoid compressing the mixture excessively.',
  },
  {
    id: 'faq-11',
    question: 'Can you make Oreo cake without baking powder?',
    answer:
      "Yes. This no-bake Oreo cake does not need baking powder because it is not intended to rise like a baked sponge cake. Its structure develops through the recipe's ingredient balance and chilling process.",
  },
  {
    id: 'faq-12',
    question: 'Can you use a blender to crush Oreo cookies?',
    answer:
      'Yes. A blender or food processor can crush Oreo cookies. Use short pulses and check the texture regularly. Avoid blending for too long if the cookies start becoming overly compact or pasty.',
  },
  {
    id: 'faq-13',
    question: 'How do you know when microwave Oreo cake is fully cooked?',
    answer:
      'For a separate microwave Oreo cake, the centre should be set rather than visibly liquid. Check it with a toothpick when the formula allows, and remember that microwave cooking continues briefly after heating. Avoid overcooking because it can make the cake rubbery. This check does not apply to the no-bake cake in this article.',
  },
  {
    id: 'faq-14',
    question: 'Can you make a 3-ingredient Oreo cake in a mug?',
    answer:
      'Yes, a separate mug-cake variation can be made using a microwave-specific formula. Use a microwave-safe mug and leave enough space for the mixture to rise. The cooking method and proportions differ from the no-bake cake, so do not simply transfer this chilled recipe into a mug and microwave it.',
  },
  {
    id: 'faq-15',
    question: 'How do you store leftover homemade Oreo cake?',
    answer:
      'Store leftover cake in an airtight container in the refrigerator when its ingredients require chilling. Keep it covered to prevent it from absorbing other food odours. For longer storage, freezing may be suitable depending on the formula; thaw it safely in the refrigerator before serving.',
  },
];

// PART 17 — 6 VERIFIED EXISTING CRAVE & COOK RELATED RECIPES (NO-BAKE BISCUIT & CHOCOLATE CAKES)
export const THREE_ING_OREO_RELATED: ThreeIngOreoRelatedRecipe[] = [
  {
    title: 'Easy Homemade Chocolate Lava Cake – Warm & Molten Center',
    path: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-chocolate-lava-cake',
    image: '/src/assets/images/lava_cake_hero_1798047664023.jpg',
    categoryLabel: 'Chocolate Cakes',
    timeLabel: '25 mins',
    difficultyLabel: 'Easy',
    summary:
      'Quick individual chocolate cakes with a tender baked shell and a rich, flowing molten dark chocolate center.',
  },
  {
    title: 'Super Easy Eggless Marble Cake – Soft Vanilla & Chocolate Swirl',
    path: '/recipes/category/cakes-baking/easy-homemade-cakes/super-easy-eggless-marble-cake',
    image: '/src/assets/images/eggless-marble-cake-hero.jpg',
    categoryLabel: 'Easy Homemade Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Tender egg-free homemade sponge swirled with rich cocoa and fragrant vanilla batters for everyday slicing.',
  },
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    path: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    categoryLabel: 'Chocolate Cakes',
    timeLabel: '50 mins',
    difficultyLabel: 'Easy',
    summary:
      'Soft, deeply moist 100% egg-free homemade chocolate sponge cake topped with smooth cocoa frosting.',
  },
  {
    title: 'Easy Chocolate Ganache Cake – Rich, Creamy & Soft',
    path: '/recipes/category/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake',
    image: '/src/assets/images/ganache_cake_hero_1798048921953.jpg',
    categoryLabel: 'Chocolate Cakes',
    timeLabel: '1 hr 10 mins',
    difficultyLabel: 'Medium',
    summary:
      'Tender dark cocoa layers coated in glossy two-ingredient dark chocolate ganache for classic bakery richness.',
  },
  {
    title: 'Best Chocolate Fudge Cake – Rich, Soft & Delicious',
    path: '/recipes/category/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake',
    image: '/src/assets/images/fudge_cake_hero_1798044409160.jpg',
    categoryLabel: 'Chocolate Cakes',
    timeLabel: '1 hr 15 mins',
    difficultyLabel: 'Medium',
    summary:
      'Three moist chocolate cake layers stacked with velvety homemade fudge frosting and silky dark ganache.',
  },
  {
    title: 'Triple Chocolate Cake Recipe – Simple, Rich & Decadent',
    path: '/recipes/category/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe',
    image: '/src/assets/images/triple_choc_hero_1798046269846.jpg',
    categoryLabel: 'Chocolate Cakes',
    timeLabel: '1 hr 15 mins',
    difficultyLabel: 'Medium',
    summary:
      'Intense cocoa sponge, creamy chocolate frosting, and glossy dark chocolate drip for dedicated chocolate lovers.',
  },
];
