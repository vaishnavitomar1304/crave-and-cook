export const LEMON_POUND_SLUG = 'easy-lemon-pound-cake-recipe';
export const LEMON_POUND_PATH =
  '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe';

export const LEMON_POUND_IMAGES = {
  hero: '/src/assets/images/easy-lemon-pound-cake-hero.webp',
  heroAlt:
    'Easy Lemon Pound Cake loaf topped with glossy white lemon glaze and bright grated lemon zest on a white rectangular serving platter, with two freshly cut slices revealing a rich, moist golden crumb alongside fresh halved lemons.',
  step01: '/src/assets/images/lemon-pound-cake-step-01-ingredients.webp',
  step02: '/src/assets/images/lemon-pound-cake-step-02-prepare-pan.webp',
  step03: '/src/assets/images/lemon-pound-cake-step-03-zest-juice.webp',
  step04: '/src/assets/images/lemon-pound-cake-step-04-cream-butter.webp',
  step05: '/src/assets/images/lemon-pound-cake-step-05-add-eggs.webp',
  step06: '/src/assets/images/lemon-pound-cake-step-06-sift-flour.webp',
  step07: '/src/assets/images/lemon-pound-cake-step-07-add-dry.webp',
  step08: '/src/assets/images/lemon-pound-cake-step-08-mix-batter.webp',
  step09: '/src/assets/images/lemon-pound-cake-step-09-pour-batter.webp',
  step10: '/src/assets/images/lemon-pound-cake-step-10-bake-loaf.webp',
  step11: '/src/assets/images/lemon-pound-cake-step-11-toothpick-test.webp',
  step12: '/src/assets/images/lemon-pound-cake-step-12-cool-in-pan.webp',
  step13: '/src/assets/images/lemon-pound-cake-step-13-cooling-rack.webp',
  step14: '/src/assets/images/lemon-pound-cake-step-14-prepare-glaze.webp',
  step15: '/src/assets/images/lemon-pound-cake-step-15-glaze-cake.webp',
  step16: '/src/assets/images/lemon-pound-cake-step-16-garnish-serve.webp',
} as const;

export const LEMON_POUND_META = {
  title: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
  seoTitle: 'Easy Lemon Pound Cake Recipe – Buttery, Rich & Homemade Loaf Cake',
  metaDescription:
    'Bake an Easy Lemon Pound Cake with a rich buttery flavour, fine tender crumb, fresh lemon zest and juice, and optional sweet lemon glaze. Includes 1–20 serving & calorie calculators, grams-to-cups converter, 16 clear step-by-step photos, and 11 FAQs.',
  shortSummary:
    'A classic homemade buttery lemon pound cake baked in a loaf pan with softened unsalted butter, fresh lemon zest and juice, whole milk, and three eggs for a rich, close-textured, moist golden crumb—delicious plain or finished with a glossy lemon icing glaze.',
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
  cookMinutes: 58,
  coolMinutes: 75,
  totalActiveMinutes: 20,
  totalMinutes: 78,
  ovenTempCelsius: 170,
  ovenTempFanCelsius: 155,
  ovenTempFahrenheit: 340,
  panSize: 'One 9×5-inch (23×13 cm) metal loaf pan',
  baseServings: 10,
  yieldRangeLabel: '10–12 slices',
  minServings: 1,
  maxServings: 20,
  difficulty: 'Easy',
  dietaryLabel: 'Vegetarian',
  cuisine: 'Classic Homemade & International Baking',
  tags: [
    'Lemon Pound Cake',
    'Buttery Loaf Cake',
    'Fresh Lemon Zest',
    'Optional Lemon Glaze',
    'Homemade Classic',
  ],
  keywords: [
    'Easy Lemon Pound Cake Recipe',
    'Lemon Pound Cake',
    'Homemade Lemon Pound Cake',
    'Buttery Lemon Pound Cake',
    'Moist Lemon Pound Cake',
    'Rich Lemon Loaf Cake',
    'Easy Lemon Cake Recipe',
    'Fresh Lemon Pound Cake',
    'Classic Lemon Pound Cake',
    'Lemon Loaf Cake Recipe',
  ].join(', '),
} as const;

export interface LemonPoundQuickJumpItem {
  href: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const LEMON_POUND_QUICK_JUMP: LemonPoundQuickJumpItem[] = [
  {href: '#serving-calculator', label: 'Serving Calculator (1–20)', iconKey: 'calculator'},
  {href: '#grams-to-cups', label: 'Grams to Cups', iconKey: 'scale'},
  {href: '#ingredients', label: 'Ingredients', iconKey: 'list'},
  {href: '#instructions', label: '16-Step Recipe', iconKey: 'recipe'},
  {href: '#nutrition-calculator', label: 'Calories & Nutrition', iconKey: 'nutrition'},
];

export type LemonPoundIngredientGroup =
  | 'Lemon Pound Cake Batter'
  | 'Optional Lemon Glaze & Garnish';

export interface LemonPoundIngredientItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  altMeasure: string;
  group: LemonPoundIngredientGroup;
  notes?: string;
}

export const LEMON_POUND_INGREDIENTS: LemonPoundIngredientItem[] = [
  {
    id: 'lpc-flour',
    name: 'All-purpose flour (plain flour)',
    amount: 190,
    unit: 'g',
    altMeasure: '1½ cups',
    group: 'Lemon Pound Cake Batter',
    notes: 'Spoon and level if using cups, or weigh on a digital scale for the tenderest crumb',
  },
  {
    id: 'lpc-butter',
    name: 'Unsalted butter, softened to cool room temperature',
    amount: 170,
    unit: 'g',
    altMeasure: '¾ cup / 1½ US sticks / 12 tbsp',
    group: 'Lemon Pound Cake Batter',
    notes: '18–20°C (65–68°F): yields to gentle finger pressure without feeling greasy or melted',
  },
  {
    id: 'lpc-sugar',
    name: 'Granulated white sugar',
    amount: 190,
    unit: 'g',
    altMeasure: '1 cup (scant) / 15 tbsp',
    group: 'Lemon Pound Cake Batter',
    notes: 'Rub fresh lemon zest into the sugar beforehand for an extra-fragrant citrus base',
  },
  {
    id: 'lpc-eggs',
    name: 'Large eggs, at room temperature',
    amount: 3,
    unit: 'large',
    altMeasure: 'approx. 150 g out of shell',
    group: 'Lemon Pound Cake Batter',
    notes: 'Room-temperature eggs emulsify smoothly into creamed butter without curdling',
  },
  {
    id: 'lpc-milk',
    name: 'Whole milk, at room temperature',
    amount: 70,
    unit: 'ml',
    altMeasure: '¼ cup + 1 tbsp',
    group: 'Lemon Pound Cake Batter',
    notes: 'Keeps the rich butter crumb moist and velvety without making the batter spongy',
  },
  {
    id: 'lpc-zest',
    name: 'Freshly grated lemon zest (from 2 large unwaxed lemons)',
    amount: 2,
    unit: 'tbsp',
    altMeasure: 'approx. 12 g tightly packed',
    group: 'Lemon Pound Cake Batter',
    notes: 'Grate only the bright yellow outer skin; leave behind the bitter white pith',
  },
  {
    id: 'lpc-juice',
    name: 'Freshly squeezed lemon juice, strained',
    amount: 45,
    unit: 'ml',
    altMeasure: '3 tbsp',
    group: 'Lemon Pound Cake Batter',
    notes: 'Stay within this measured quantity so excess liquid does not weaken the pound cake crumb',
  },
  {
    id: 'lpc-baking-powder',
    name: 'Baking powder (aluminum-free)',
    amount: 1,
    unit: 'tsp',
    altMeasure: 'approx. 4 g',
    group: 'Lemon Pound Cake Batter',
    notes: 'Provides gentle, even rise while preserving a fine, close-textured pound cake crumb',
  },
  {
    id: 'lpc-salt',
    name: 'Fine sea salt or table salt',
    amount: 0.25,
    unit: 'tsp',
    altMeasure: 'approx. 1.5 g',
    group: 'Lemon Pound Cake Batter',
    notes: 'Balances sweetness and sharpens both butter richness and bright lemon flavour',
  },
  {
    id: 'lpc-vanilla',
    name: 'Pure vanilla extract',
    amount: 1,
    unit: 'tsp',
    altMeasure: '5 ml',
    group: 'Lemon Pound Cake Batter',
    notes: 'Rounds out fresh lemon tartness with warm bakery depth',
  },
  {
    id: 'lpc-glaze-sugar',
    name: 'Powdered sugar (icing / confectioners’ sugar), sifted',
    amount: 120,
    unit: 'g',
    altMeasure: '1 cup',
    group: 'Optional Lemon Glaze & Garnish',
    notes: 'Sifting prevents lumps for a silky, bakery-smooth glaze',
  },
  {
    id: 'lpc-glaze-juice',
    name: 'Freshly squeezed lemon juice, strained (for glaze)',
    amount: 22,
    unit: 'ml',
    altMeasure: '1½ tbsp (plus ½ tsp if needed)',
    group: 'Optional Lemon Glaze & Garnish',
    notes: 'Add gradually until the glaze flows off a spoon in a thick, slow ribbon',
  },
  {
    id: 'lpc-garnish-zest',
    name: 'Fresh lemon zest curls (for garnish)',
    amount: 1,
    unit: 'tsp',
    altMeasure: 'from ½ fresh lemon',
    group: 'Optional Lemon Glaze & Garnish',
    notes: 'Optional bright yellow finishing touch sprinkled before the glaze sets',
  },
];

export interface LemonPoundConverterIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  defaultGrams: number;
  note: string;
}

export const LEMON_POUND_CONVERTER_INGREDIENTS: LemonPoundConverterIngredient[] = [
  {
    id: 'all-purpose-flour',
    label: 'All-Purpose Flour (Plain Flour)',
    gramsPerCup: 125,
    defaultGrams: 190,
    note: 'Spoon flour into the cup and level flat—scooping directly from the bag packs in extra weight and makes pound cake dry.',
  },
  {
    id: 'unsalted-butter',
    label: 'Unsalted Butter (Softened)',
    gramsPerCup: 227,
    defaultGrams: 170,
    note: '170 g equals ¾ US cup (1½ sticks or 12 tablespoons).',
  },
  {
    id: 'granulated-sugar',
    label: 'Granulated White Sugar',
    gramsPerCup: 200,
    defaultGrams: 190,
    note: 'Fine granulated or caster sugar creams smoothly into softened butter for a delicate, close-textured crumb.',
  },
  {
    id: 'whole-milk',
    label: 'Whole Milk (Room Temperature)',
    gramsPerCup: 244,
    defaultGrams: 70,
    note: '70 ml equals ¼ cup + 1 tablespoon (approx. 72 g).',
  },
  {
    id: 'fresh-lemon-juice',
    label: 'Fresh Lemon Juice (Strained)',
    gramsPerCup: 244,
    defaultGrams: 45,
    note: '45 ml equals 3 US tablespoons; use freshly squeezed juice for the brightest citrus aroma.',
  },
  {
    id: 'powdered-sugar',
    label: 'Powdered Sugar (Icing / Confectioners’ Sugar)',
    gramsPerCup: 120,
    defaultGrams: 120,
    note: '120 g equals 1 US cup of sifted powdered sugar for the optional lemon glaze.',
  },
  {
    id: 'baking-powder',
    label: 'Baking Powder',
    gramsPerCup: 192,
    defaultGrams: 4,
    note: '1 level teaspoon weighs approximately 4 g.',
  },
];

export interface LemonPoundEquipmentItem {
  name: string;
  detail: string;
  iconKey: 'tin' | 'flame' | 'bowl' | 'scale' | 'utensils' | 'sparkles';
}

export const LEMON_POUND_EQUIPMENT: LemonPoundEquipmentItem[] = [
  {
    name: '9×5-Inch (23×13 cm) Metal Loaf Pan',
    detail:
      'Light-to-medium coloured metal conducts steady, even heat for a golden crust and tall domed pound cake crown.',
    iconKey: 'tin',
  },
  {
    name: 'Parchment Paper & Pastry Brush',
    detail:
      'Brush the pan with butter and line with a parchment sling leaving overhang on both long sides for effortless lifting.',
    iconKey: 'sparkles',
  },
  {
    name: 'Electric Hand Mixer (or Stand Mixer)',
    detail:
      'Creams softened butter and sugar until pale, light, and aerated—the foundation of classic pound cake texture.',
    iconKey: 'utensils',
  },
  {
    name: 'Microplane Zester & Citrus Juicer',
    detail:
      'Extracts ultra-fine aromatic yellow lemon zest without bitter white pith, plus clean seed-free fresh juice.',
    iconKey: 'sparkles',
  },
  {
    name: 'Digital Kitchen Scale & Fine-Mesh Sieve',
    detail:
      'Weighing flour, butter, and sugar in grams guarantees repeatable bakery richness; sifting removes dry lumps.',
    iconKey: 'scale',
  },
  {
    name: 'Mixing Bowls, Silicone Spatula & Wire Cooling Rack',
    detail:
      'A flexible spatula keeps batter scraped evenly from bowl walls; a wire rack prevents trapped steam while cooling.',
    iconKey: 'bowl',
  },
];

export interface LemonPoundStepItem {
  stepNumber: number;
  stageLabel: string;
  title: string;
  durationHint?: string;
  isOptional?: boolean;
  instruction: string;
  tip?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const LEMON_POUND_STEPS: LemonPoundStepItem[] = [
  {
    stepNumber: 1,
    stageLabel: 'Ingredient Preparation',
    title: 'Gather & Measure All Ingredients at Room Temperature',
    durationHint: '5 min',
    instruction:
      'Weigh out the all-purpose flour (190 g), granulated sugar (190 g), cubed unsalted butter (170 g), baking powder (1 tsp), fine salt (¼ tsp), pure vanilla extract (1 tsp), whole milk (70 ml), 3 large eggs, and 2–3 fresh unwaxed lemons. Set the butter, eggs, and milk on the counter 30–45 minutes before mixing so everything reaches cool room temperature (18–20°C / 65–68°F).',
    tip: 'Room-temperature butter, eggs, and milk blend into a smooth, unified emulsion—cold ingredients can cause the batter to look curdled and bake unevenly.',
    image: LEMON_POUND_IMAGES.step01,
    imageAlt:
      'All measured lemon pound cake ingredients arranged in glass bowls and a measuring pitcher on a kitchen counter: flour, granulated sugar, butter cubes, 3 eggs, milk, lemon juice, vanilla extract, baking powder, salt, lemon zest, fresh lemons, loaf pan, and whisk.',
    imageCaption:
      'Organize and weigh every pound cake ingredient beforehand so mixing moves smoothly without pauses.',
  },
  {
    stepNumber: 2,
    stageLabel: 'Oven & Pan Prep',
    title: 'Prepare the Loaf Pan & Preheat the Oven',
    durationHint: '5 min',
    instruction:
      'Position an oven rack in the center of the oven and preheat to 170°C (155°C fan / 340°F). Lightly brush the inside of a 9×5-inch (23×13 cm) metal loaf pan with softened butter, then line the bottom and two long sides with a strip of parchment paper leaving a 2-inch (5 cm) overhang on both sides so you can lift the cooled loaf straight out cleanly.',
    tip: 'Baking a dense, buttery pound cake at 170°C (340°F) rather than a hotter temperature lets the center cook through evenly without over-browning the golden crust.',
    image: LEMON_POUND_IMAGES.step02,
    imageAlt:
      'A 9x5-inch metal loaf pan neatly lined with parchment paper beside a small bowl of softened butter with a pastry brush and a digital oven preheating to 170 degrees Celsius.',
    imageCaption:
      'Butter the tin, fit a parchment sling with side overhang, and preheat the oven fully to 170°C (340°F).',
  },
  {
    stepNumber: 3,
    stageLabel: 'Citrus Prep',
    title: 'Zest & Juice the Fresh Lemons',
    durationHint: '4 min',
    instruction:
      'Wash and pat dry 2 large fresh lemons. Using a fine microplane zester, grate only the bright yellow outer peel until you have 2 full tablespoons of aromatic lemon zest, avoiding the bitter white pith underneath. Slice the zested lemons in half, juice them on a citrus reamer, and strain out any seeds to measure exactly 3 tablespoons (45 ml) for the batter, setting aside extra juice for the optional glaze.',
    tip: 'Fresh lemon zest holds concentrated essential oils that deliver deep natural lemon aroma without adding extra liquid that would thin out your pound cake batter.',
    image: LEMON_POUND_IMAGES.step03,
    imageAlt:
      'Microplane zester beside a mound of freshly grated yellow lemon zest on a wooden cutting board, a small glass bowl of zest, a bowl of freshly squeezed lemon juice, a glass citrus reamer, and fresh lemons.',
    imageCaption:
      'Zest the lemons before halving and juicing them—always stop before hitting the bitter white pith.',
  },
  {
    stepNumber: 4,
    stageLabel: 'Creaming Method',
    title: 'Cream the Butter and Sugar Until Light & Fluffy',
    durationHint: '4 min',
    instruction:
      'Place the softened unsalted butter (170 g) and granulated sugar (190 g) into a large mixing bowl. Beat with an electric hand mixer on medium-high speed for 3 to 4 minutes, pausing once to scrape down the sides and bottom of the bowl, until the mixture turns noticeably pale ivory, fluffy, and ribbon-smooth.',
    tip: 'Proper creaming traps thousands of microscopic air pockets in the butter, creating a tender, fine-grained pound cake crumb instead of a heavy, greasy loaf.',
    image: LEMON_POUND_IMAGES.step04,
    imageAlt:
      'Electric hand mixer beaters creaming softened butter and granulated sugar in a large glass bowl until pale, light, and fluffy, with extra butter and sugar bowls on the counter.',
    imageCaption:
      'Beat butter and sugar for a full 3–4 minutes until pale, aerated, and creamy.',
  },
  {
    stepNumber: 5,
    stageLabel: 'Emulsifying',
    title: 'Add Eggs One at a Time, Then Mix in Lemon Zest & Vanilla',
    durationHint: '3 min',
    instruction:
      'Crack in the room-temperature eggs one at a time, beating on medium speed for 25–30 seconds after each addition until completely absorbed before adding the next egg. Scrape down the sides of the bowl, then add the 2 tablespoons of fresh lemon zest and 1 teaspoon of pure vanilla extract and mix briefly until fragrant and evenly distributed.',
    tip: 'Adding eggs gradually prevents the butter emulsion from splitting; if it looks slightly separated after the third egg, it will come right back together as soon as you add the flour.',
    image: LEMON_POUND_IMAGES.step05,
    imageAlt:
      'A fresh egg yolk added into pale creamed butter and sugar inside a large glass bowl with electric hand mixer beaters, alongside bowls of eggs, grated lemon zest, and vanilla extract.',
    imageCaption:
      'Incorporate each room-temperature egg fully before adding the next, followed by fresh lemon zest and vanilla.',
  },
  {
    stepNumber: 6,
    stageLabel: 'Dry Ingredients',
    title: 'Sift Together the Flour, Baking Powder & Salt',
    durationHint: '2 min',
    instruction:
      'Set a fine-mesh sieve over a medium bowl and sift together the all-purpose flour (190 g), baking powder (1 tsp), and fine salt (¼ tsp). Give the sifted dry ingredients a quick stir so the baking powder and salt are evenly dispersed throughout every spoonful of flour.',
    image: LEMON_POUND_IMAGES.step06,
    imageAlt:
      'Fine-mesh metal sieve sifting all-purpose flour, baking powder, and fine salt into a clear glass bowl beside small bowls of leavening and salt.',
    imageCaption:
      'Sift flour, baking powder, and salt together for a lump-free batter and an even, fine crumb.',
  },
  {
    stepNumber: 7,
    stageLabel: 'Combining Batter',
    title: 'Add the Dry Ingredients to the Wet Mixture in Stages',
    durationHint: '2 min',
    instruction:
      'Add roughly half of the sifted dry ingredients to the creamed butter-egg bowl. Using a silicone spatula (or a mixer on the very lowest speed), gently fold the flour into the wet mixture just until mostly incorporated, taking care not to beat aggressively.',
    tip: 'Overmixing after flour hits the wet batter develops gluten and turns a tender homemade pound cake tough or rubbery.',
    image: LEMON_POUND_IMAGES.step07,
    imageAlt:
      'Sifted flour mixture added into the pale yellow butter-and-egg batter in a glass bowl with a pink silicone spatula ready to fold gently.',
    imageCaption:
      'Fold the sifted dry ingredients gently in stages rather than dumping everything in at once.',
  },
  {
    stepNumber: 8,
    stageLabel: 'Liquid Balance',
    title: 'Add Lemon Juice and Milk, Mix Until Smooth',
    durationHint: '2 min',
    instruction:
      'Pour in the room-temperature whole milk (70 ml) and measured fresh lemon juice (45 ml / 3 tbsp), gently stirring until blended, then fold in the remaining sifted dry ingredients. Stop folding the moment no dry flour streaks remain—the finished lemon pound cake batter should look thick, pale yellow, glossy, and velvety.',
    tip: 'Scrape all the way down to the bottom center of the bowl with your spatula to ensure no hidden pockets of unmixed butter or dry flour remain.',
    image: LEMON_POUND_IMAGES.step08,
    imageAlt:
      'Smooth, velvety pale yellow lemon pound cake batter being folded with a silicone spatula in a large glass bowl beside a small pitcher of milk and a bowl of fresh lemon juice.',
    imageCaption:
      'Alternate milk and lemon juice with the remaining flour, stopping as soon as the batter is velvety smooth.',
  },
  {
    stepNumber: 9,
    stageLabel: 'Panning',
    title: 'Pour & Level the Batter in the Prepared Loaf Pan',
    durationHint: '2 min',
    instruction:
      'Pour and scrape the thick, glossy batter into the buttered and parchment-lined 9×5-inch loaf pan. Use the back of your spatula to spread the batter smoothly into the corners and level the surface evenly. Tap the filled pan firmly once or twice against the counter to pop any large trapped air bubbles.',
    tip: 'For a neat bakery-style center split, you can optionally draw a buttered knife lightly down the center line of the batter before sliding the pan into the oven.',
    image: LEMON_POUND_IMAGES.step09,
    imageAlt:
      'Thick, silky lemon pound cake batter being poured from a glass mixing bowl into a parchment-lined 9x5-inch metal loaf pan.',
    imageCaption:
      'Transfer the thick pound cake batter into the lined loaf tin and smooth the top evenly.',
  },
  {
    stepNumber: 10,
    stageLabel: 'Baking',
    title: 'Bake Until Deep Golden with a Domed Cracked Top',
    durationHint: '55–60 min',
    instruction:
      'Bake on the center rack at 170°C (155°C fan / 340°F) for 55 to 60 minutes, resisting the urge to open the oven door during the first 40 minutes. The loaf is ready when it rises into a domed golden crown with a natural center crack, springs back lightly when pressed, and reaches an internal temperature of about 96–98°C (205–208°F). If the top browns quickly after minute 40, tent loosely with foil for the remaining bake time.',
    image: LEMON_POUND_IMAGES.step10,
    imageAlt:
      'Freshly baked golden lemon pound cake with a domed natural center crack inside a parchment-lined 9x5-inch metal loaf pan resting on a wire cooling rack.',
    imageCaption:
      'Bake at 170°C (340°F) until richly golden with a signature pound cake crack down the center.',
  },
  {
    stepNumber: 11,
    stageLabel: 'Doneness Check',
    title: 'Check Doneness with a Toothpick',
    durationHint: '1 min',
    instruction:
      'Insert a clean wooden toothpick or thin metal skewer straight into the thickest part of the center crack right down to the middle of the loaf. Pull it out and inspect: it should come out completely clean or with one or two moist golden crumbs attached—never wet batter. If raw batter clings to the pick, return the loaf to the oven for 5 minutes and test again.',
    image: LEMON_POUND_IMAGES.step11,
    imageAlt:
      'Baker inserting a wooden toothpick into the center crack of a freshly baked golden lemon pound cake in a lined loaf tin to test doneness.',
    imageCaption:
      'Always test right in the deepest center crack—a clean toothpick with a few moist crumbs means the loaf is done.',
  },
  {
    stepNumber: 12,
    stageLabel: 'Initial Cooling',
    title: 'Cool the Cake in the Pan (10–15 Minutes)',
    durationHint: '10–15 min',
    instruction:
      'Place the hot loaf pan on a wire cooling rack and allow the cake to rest undisturbed in the tin for 10 to 15 minutes. This brief cooling window lets the buttery outer crust settle and the tender interior firm up enough so the heavy loaf holds its clean rectangular shape when lifted.',
    tip: 'Do not leave the cake in the hot pan longer than 15 minutes, or trapped steam can soften the crisp golden crust.',
    image: LEMON_POUND_IMAGES.step12,
    imageAlt:
      'Freshly baked golden lemon pound cake resting inside its parchment-lined dark metal loaf pan on a wire rack for initial cooling.',
    imageCaption:
      'Let the loaf rest in the pan for 10–15 minutes so the rich butter crumb sets before lifting.',
  },
  {
    stepNumber: 13,
    stageLabel: 'Complete Cooling',
    title: 'Transfer to a Wire Cooling Rack & Cool Completely',
    durationHint: '60 min',
    instruction:
      'Grip both sides of the parchment paper sling, gently lift the warm lemon pound cake out of the tin, and set it directly onto the wire cooling rack. Peel the parchment carefully away from the sides and let the loaf cool completely to room temperature (about 60 minutes) before applying glaze or slicing.',
    tip: 'Patience pays off: glazing a warm pound cake causes icing to melt and slide off, while slicing too early compresses the tender butter crumb.',
    image: LEMON_POUND_IMAGES.step13,
    imageAlt:
      'Unmolded golden brown homemade lemon pound cake loaf cooling completely on a black wire rack with the empty loaf pan and fresh lemons in the background.',
    imageCaption:
      'Cool the unmolded loaf completely to room temperature on a wire rack before glazing or slicing.',
  },
  {
    stepNumber: 14,
    stageLabel: 'Optional Lemon Glaze',
    title: 'Prepare the Smooth Lemon Glaze',
    durationHint: '3 min',
    isOptional: true,
    instruction:
      'To finish the loaf with a sweet-tangy glaze, place 120 g (1 cup) of sifted powdered sugar in a medium bowl. Add 1½ tablespoons (22 ml) of freshly squeezed, strained lemon juice and whisk vigorously until smooth and glossy. Test the flow: the glaze should ribbon slowly off the whisk without looking watery—add lemon juice ¼ teaspoon at a time if too stiff, or a spoonful of sifted powdered sugar if too thin.',
    image: LEMON_POUND_IMAGES.step14,
    imageAlt:
      'Metal wire whisk mixing smooth glossy white lemon glaze inside a clear glass bowl beside small bowls of sifted powdered sugar and freshly squeezed lemon juice.',
    imageCaption:
      'Whisk sifted powdered sugar with fresh lemon juice until thick, silky, and slowly pourable.',
  },
  {
    stepNumber: 15,
    stageLabel: 'Glazing & Setting',
    title: 'Drizzle the Glaze Evenly Over the Cooled Loaf',
    durationHint: '15–20 min',
    isOptional: true,
    instruction:
      'Slip a sheet of parchment paper under the wire cooling rack to catch drips. Once the pound cake is completely cool to the touch, use a spoon to drizzle the lemon glaze back and forth across the top, allowing neat white ribbons to cascade slowly down the golden sides. Leave the cake undisturbed for 15–20 minutes so the glaze sets into a delicate opaque sheen.',
    tip: 'Prefer a plain buttery lemon pound cake? Skip Steps 14–15 and enjoy the crisp golden loaf plain or dusted lightly with powdered sugar.',
    image: LEMON_POUND_IMAGES.step15,
    imageAlt:
      'Spoon drizzling glossy white lemon icing glaze in even ribbons over the completely cooled golden lemon pound cake on a wire cooling rack.',
    imageCaption:
      'Drizzle glaze only once the loaf is completely cool so the icing sets into thick, glossy ribbons.',
  },
  {
    stepNumber: 16,
    stageLabel: 'Garnish & Serving',
    title: 'Garnish with Fresh Lemon Zest, Slice & Serve',
    durationHint: '5 min',
    instruction:
      'Sprinkle fresh bright yellow lemon zest curls along the top while the glaze is still slightly tacky so the zest adheres neatly. Transfer the finished lemon pound cake onto a serving platter, use a sharp serrated bread knife with gentle sawing strokes to cut 10–12 clean slices, and serve at room temperature with tea, coffee, or fresh berries.',
    image: LEMON_POUND_IMAGES.step16,
    imageAlt:
      'Finished glazed Easy Lemon Pound Cake garnished with fresh yellow lemon zest curls and sliced on a white rectangular serving platter beside fresh lemons and white blossoms.',
    imageCaption:
      'Finish with fresh lemon zest curls and cut clean slices with a serrated knife to show off the rich golden crumb.',
  },
];

export interface LemonGlazeGuideItem {
  title: string;
  detail: string;
}

export const LEMON_POUND_GLAZE_SECTION = {
  heading: 'Lemon Glaze & Finishing Guide',
  intro:
    'This buttery lemon pound cake tastes wonderful completely plain with a cup of tea or coffee, and an optional two-ingredient lemon icing glaze adds a crisp-tender citrus contrast when you want a bakery-style presentation.',
  powderedSugarQty: '120 g (1 US cup) sifted powdered / icing sugar',
  lemonJuiceQty: '22 ml (1½ tbsp) strained fresh lemon juice, plus up to ½ tsp as needed',
  points: [
    {
      title: 'Sift & Whisk Smooth',
      detail:
        'Always sift powdered sugar first so your glaze whisks completely lump-free in seconds without gritty pockets.',
    },
    {
      title: 'Dial In Pourable—Not Watery—Consistency',
      detail:
        'Aim for the consistency of thick heavy cream or warm honey: it should slowly ribbon off a spoon and hold its opaque white colour on the crust. Too stiff? Add ¼ teaspoon lemon juice at a time. Too thin? Whisk in 1 tablespoon sifted powdered sugar.',
    },
    {
      title: 'Cool the Loaf Completely First',
      detail:
        'Never pour icing-sugar glaze over a hot or even warm loaf—residual heat melts the sugar immediately so it runs straight off instead of forming bakery ribbons. Wait a full 60 minutes on a wire rack until room temperature.',
    },
    {
      title: 'Drizzle Evenly & Let Set',
      detail:
        'Place parchment beneath the wire rack, drizzle back and forth with a spoon, and let rest 15–20 minutes until the surface dries to a delicate, touch-dry sheen before moving or slicing.',
    },
    {
      title: 'Fresh Lemon Zest Garnish',
      detail:
        'Scatter 1 teaspoon of freshly grated lemon zest curls across the glaze within 2–3 minutes of drizzling so the bright yellow citrus curls cling cleanly as the icing sets.',
    },
    {
      title: 'Plain & Alternative Serving Ideas',
      detail:
        'Skip the glaze entirely for a classic plain buttery lemon pound cake, or finish individual slices with a light dusting of powdered sugar, fresh raspberries or blueberries, or a dollop of lightly sweetened whipped cream.',
    },
  ] as LemonGlazeGuideItem[],
};

export interface LemonPoundTipItem {
  title: string;
  detail: string;
}

export const LEMON_POUND_TIPS: LemonPoundTipItem[] = [
  {
    title: 'Use Cool Room-Temperature Butter & Eggs',
    detail:
      'Butter should sit around 18–20°C (65–68°F)—soft enough to dent lightly when pressed, never warm or shiny. Pair it with room-temperature eggs and milk so the batter emulsifies into a smooth, even crumb.',
  },
  {
    title: 'Cream Butter & Sugar Thoroughly',
    detail:
      'Beat butter and sugar for a full 3–4 minutes until visibly pale and fluffy. Because pound cake relies on mechanical aeration alongside a modest amount of baking powder, proper creaming makes the difference between tender and dense.',
  },
  {
    title: 'Measure Flour Accurately in Grams',
    detail:
      'Even 25–30 g of extra flour from scooping directly out of the bag can turn a moist lemon pound cake dry. Weigh 190 g on a digital scale, or fluff, spoon, and level your measuring cup.',
  },
  {
    title: 'Rely on Fresh Lemon Zest for Aroma',
    detail:
      'Lemon peel oils pack far stronger natural lemon flavour than juice alone. Grate only the bright yellow exterior and rub it into the sugar before creaming for maximum bakery citrus fragrance.',
  },
  {
    title: 'Respect the Measured Lemon Juice',
    detail:
      'Adding extra splashes of lemon juice can thin the batter, disrupt the fat-to-liquid emulsion, and leave a gummy streak along the bottom of the loaf. Keep juice at the tested 3 tablespoons (45 ml).',
  },
  {
    title: 'Stop Mixing Once Flour Disappears',
    detail:
      'Fold gently on low speed or by hand with a silicone spatula as soon as dry ingredients go in. Overmixing builds gluten strands that make a pound cake chewy instead of melt-in-your-mouth tender.',
  },
  {
    title: 'Test the Deepest Center for Doneness',
    detail:
      'Loaf cakes finish baking from the edges inward, so the tall center crack cooks last. Insert a toothpick right into the deepest middle and tent loosely with foil after 40 minutes if the crust darkens early.',
  },
  {
    title: 'Cool Completely Before Glazing & Slicing',
    detail:
      'Give the loaf 10–15 minutes in the tin, then roughly 60 minutes on a wire rack. Cooling sets the butter structure for clean bakery slices and keeps optional lemon glaze glossy rather than melted.',
  },
];

export interface LemonPoundStorageItem {
  method: string;
  duration: string;
  guidance: string;
}

export const LEMON_POUND_STORAGE: LemonPoundStorageItem[] = [
  {
    method: 'Plain Lemon Pound Cake (Room Temperature)',
    duration: 'Best quality: up to 3–4 days',
    guidance:
      'Once completely cooled, wrap the plain loaf tightly in parchment and plastic wrap—or store in an airtight cake keeper—in a cool, dry spot away from sunlight and stove heat. Plain butter pound cake actually tastes even richer on Day 2.',
  },
  {
    method: 'Glazed Lemon Pound Cake (Room Temperature)',
    duration: 'Best quality: up to 2–3 days',
    guidance:
      'Wait until the lemon glaze is completely dry and set before covering. Store in a tall airtight container so the lid does not touch the icing; avoid tightly wrapping cling film directly against glazed tops, which can make the icing sticky.',
  },
  {
    method: 'Refrigeration (Warm Climates or Extended Storage)',
    duration: 'Up to 5–6 days refrigerated',
    guidance:
      'In hot, humid kitchens (above 24°C / 75°F), refrigerate tightly sealed in an airtight container for food safety and freshness. Because real butter firms up when cold, let refrigerated slices rest at room temperature for 20–30 minutes before serving so the buttery crumb softens back to peak tenderness.',
  },
  {
    method: 'Freezing & Safe Thawing (Plain Loaf or Slices)',
    duration: 'Best quality: up to 2–3 months',
    guidance:
      'For best texture, freeze the cake unglazed (either whole or pre-sliced with parchment squares between slices). Wrap tightly in a layer of plastic wrap followed by heavy-duty foil, then seal inside a freezer bag. Thaw overnight in the refrigerator or for 2–3 hours at cool room temperature while still wrapped so condensation forms outside the wrapper rather than on the cake, then glaze freshly before serving.',
  },
];

export const LEMON_POUND_STORAGE_NOTE =
  'Quality vs. food safety: The durations above reflect peak moistness and bright lemon flavour in a cool, dry kitchen. In warm or humid weather, move the airtight container to the refrigerator sooner, and discard any baked good that shows moisture pooling, off-odours, or signs of spoilage. Never wrap or seal a warm loaf—trapped steam quickly ruins the crust and shortens shelf life.';

export interface LemonPoundFaqItem {
  question: string;
  answer: string;
}

export const LEMON_POUND_FAQS: LemonPoundFaqItem[] = [
  {
    question: 'What is the best recipe for pound cake?',
    answer:
      'A good pound cake recipe uses a balanced combination of butter, sugar, eggs and flour to create a rich flavour and a tender, close-textured crumb. For this lemon pound cake, softened butter is creamed with sugar, eggs are incorporated gradually, and fresh lemon zest and juice provide a bright citrus flavour. Accurate measurements, gentle mixing and proper baking are important for a successful loaf.',
  },
  {
    question: 'What is lemon pound cake?',
    answer:
      'Lemon pound cake is a rich, buttery cake flavoured with fresh lemon zest and lemon juice. It traditionally has a fine, tender crumb and a golden crust. It can be served plain or finished with a simple lemon glaze. This homemade version is baked in a loaf pan and combines classic pound cake richness with refreshing citrus flavour.',
  },
  {
    question: 'What is the secret to a good pound cake?',
    answer:
      'The key is using properly softened butter, room-temperature eggs, accurate ingredient measurements and the correct mixing method. Cream the butter and sugar until pale and fluffy, add the eggs gradually and avoid overmixing after adding flour. Bake at the correct temperature and check the centre for doneness so the cake stays moist rather than dry.',
  },
  {
    question: 'What should I top lemon pound cake with?',
    answer:
      'A simple lemon glaze made with powdered sugar and fresh lemon juice is an excellent choice. You can also serve the cake with a light dusting of powdered sugar, fresh lemon zest, berries or a little whipped cream. Allow the cake to cool completely before applying glaze so it sets properly.',
  },
  {
    question: 'What is the best flour to use for lemon pound cake (all-purpose vs. cake flour)?',
    answer:
      'All-purpose flour is a reliable choice for this homemade lemon pound cake because it provides enough structure for a rich loaf while keeping the crumb tender when measured correctly. Cake flour can produce a softer, finer texture, but substitutions may require adjustments to the recipe. For the most reliable result, follow the flour quantity and type specified in this recipe.',
  },
  {
    question: 'Can I use bottled lemon juice instead of fresh lemons?',
    answer:
      'Fresh lemon juice is recommended because it gives the cake a fresher citrus flavour. Bottled lemon juice can be used in a pinch, but it may taste less bright. Do not replace fresh lemon zest with additional bottled juice, because zest provides concentrated lemon aroma without adding excess liquid.',
  },
  {
    question: 'How do I get the strongest lemon flavor without making the batter too runny?',
    answer:
      "Use freshly grated lemon zest for the strongest natural lemon aroma. Rub the zest into the sugar before creaming it with butter to release its fragrant citrus oils. Keep the lemon juice within the recipe's measured quantity. Adding too much juice can change the batter's liquid balance and affect the cake's texture.",
  },
  {
    question: 'Can I substitute Greek yogurt for sour cream or buttermilk?',
    answer:
      'Plain, unsweetened Greek yogurt can work as a substitute for sour cream in many cake recipes, but it is thicker and may need adjustment. Buttermilk is thinner and has a different liquid balance, so it is not always a direct one-to-one replacement. Follow the original recipe first; if making substitutions, adjust the liquid carefully and check the batter consistency.',
  },
  {
    question: 'Can I use oil instead of butter, or a combination of both?',
    answer:
      'Butter is recommended for this recipe because it provides the classic rich pound cake flavour and contributes to its structure. Oil can make cakes feel moist, but replacing all the butter may change the flavour and texture. A butter-and-oil combination may be possible, but it requires recipe testing and quantity adjustments. For the intended buttery result, use the specified butter.',
  },
  {
    question: 'Do all ingredients really need to be at room temperature?',
    answer:
      'Room-temperature butter and eggs are especially helpful because they combine more evenly and support a smooth, well-emulsified batter. If the ingredients are too cold, the mixture may look curdled or combine unevenly. Let refrigerated ingredients warm slightly before starting, while keeping food-safety considerations in mind.',
  },
  {
    question: 'Can I make a dairy-free or egg-free lemon pound cake?',
    answer:
      "Yes, but both changes require a separately tested recipe. For a dairy-free version, use a suitable plant-based butter alternative and an appropriate dairy-free milk. For an egg-free version, use a tested egg replacement and adjust the recipe to maintain structure and moisture. Do not simply remove butter, milk or eggs from this formula without adjusting the other ingredients. Clearly label any alternative version and keep the main recipe's ingredients and instructions accurate.",
  },
];

export interface LemonPoundRelatedCard {
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  badge: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
}

export const LEMON_POUND_RELATED_FEATURED: LemonPoundRelatedCard[] = [
  {
    title: 'Easy Lemon Drizzle Cake Recipe – Moist, Fluffy & Tangy with Sweet Lemon Glaze',
    to: '/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake',
    image: '/src/assets/images/easy-lemon-drizzle-cake-hero.webp',
    imageAlt:
      'Easy Lemon Drizzle Cake sliced on a white serving platter showing moist golden lemon crumb and crunchy sweet lemon glaze.',
    badge: 'Lemon & Citrus Cakes',
    summary:
      'Lighter citrus loaf soaked while warm in a crunchy fresh lemon-sugar drizzle for bright, tangy flavour in every bite.',
    prepMinutes: 20,
    cookMinutes: 48,
  },
  {
    title: 'Marble Cake Recipe – Moist Vanilla & Chocolate Swirl Cake',
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/marble-cake-recipe',
    image: '/src/assets/images/marble-cake-hero.jpg',
    imageAlt:
      'Classic homemade Marble Cake loaf sliced to show golden vanilla and rich dark chocolate swirls.',
    badge: 'Easy Homemade Cakes',
    summary:
      'Classic buttery loaf cake swirling tender vanilla batter with rich bloomed cocoa ribbons for everyday coffee-table baking.',
    prepMinutes: 20,
    cookMinutes: 52,
  },
  {
    title: 'Victoria Sponge Cake Recipe – Classic British Afternoon Tea Cake',
    to: '/recipes/category/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe',
    image: '/src/assets/images/victoria-sponge-cake-hero.jpg',
    imageAlt:
      'Classic British Victoria Sponge Cake layered with raspberry jam, whipped cream, and dusted icing sugar.',
    badge: 'Vanilla & Sponge Cakes',
    summary:
      'Traditional equal-weight butter sponge layered with sweet berry jam and whipped cream for timeless afternoon tea.',
    prepMinutes: 20,
    cookMinutes: 25,
  },
];

export const LEMON_POUND_RELATED_SLUGS: string[] = [
  'classic-vanilla-celebration-cake',
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
];

export interface LemonPoundNutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

export interface LemonPoundCalculatedNutrition {
  servings: number;
  perServing: LemonPoundNutritionMetrics;
  batchTotal: LemonPoundNutritionMetrics;
}

/**
 * Reference whole-loaf totals (10 generous slices) for the Easy Lemon Pound Cake
 * with optional Lemon Glaze:
 * 190 g AP flour + 170 g unsalted butter + 190 g granulated sugar + 3 large eggs (150 g) +
 * 70 ml whole milk + 45 ml lemon juice + 12 g zest + 4 g baking powder + 1.5 g salt +
 * 5 ml vanilla + optional glaze (120 g powdered sugar + 22 ml lemon juice).
 * Plain loaf (without glaze) totals 2935 kcal (~294 kcal / 19.7 g sugar per slice).
 */
const BASE_BATCH_TOTAL: LemonPoundNutritionMetrics = {
  calories: 3407,
  proteinG: 42.5,
  carbsG: 467.4,
  fatG: 156.5,
  saturatedFatG: 93.6,
  fibreG: 6.5,
  sugarG: 315.0,
  sodiumMg: 1275,
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function calculateLemonPoundNutrition(servings: number): LemonPoundCalculatedNutrition {
  const safeServings = Math.max(
    LEMON_POUND_META.minServings,
    Math.min(
      LEMON_POUND_META.maxServings,
      Math.round(servings) || LEMON_POUND_META.baseServings,
    ),
  );
  const scale = safeServings / LEMON_POUND_META.baseServings;

  const perServing: LemonPoundNutritionMetrics = {
    calories: Math.round(BASE_BATCH_TOTAL.calories / LEMON_POUND_META.baseServings),
    proteinG: round1(BASE_BATCH_TOTAL.proteinG / LEMON_POUND_META.baseServings),
    carbsG: round1(BASE_BATCH_TOTAL.carbsG / LEMON_POUND_META.baseServings),
    fatG: round1(BASE_BATCH_TOTAL.fatG / LEMON_POUND_META.baseServings),
    saturatedFatG: round1(BASE_BATCH_TOTAL.saturatedFatG / LEMON_POUND_META.baseServings),
    fibreG: round1(BASE_BATCH_TOTAL.fibreG / LEMON_POUND_META.baseServings),
    sugarG: round1(BASE_BATCH_TOTAL.sugarG / LEMON_POUND_META.baseServings),
    sodiumMg: Math.round(BASE_BATCH_TOTAL.sodiumMg / LEMON_POUND_META.baseServings),
  };

  const batchTotal: LemonPoundNutritionMetrics = {
    calories: Math.round(BASE_BATCH_TOTAL.calories * scale),
    proteinG: round1(BASE_BATCH_TOTAL.proteinG * scale),
    carbsG: round1(BASE_BATCH_TOTAL.carbsG * scale),
    fatG: round1(BASE_BATCH_TOTAL.fatG * scale),
    saturatedFatG: round1(BASE_BATCH_TOTAL.saturatedFatG * scale),
    fibreG: round1(BASE_BATCH_TOTAL.fibreG * scale),
    sugarG: round1(BASE_BATCH_TOTAL.sugarG * scale),
    sodiumMg: Math.round(BASE_BATCH_TOTAL.sodiumMg * scale),
  };

  return {
    servings: safeServings,
    perServing,
    batchTotal,
  };
}

export function formatLemonPoundScaledQuantity(amount: number): string {
  if (amount <= 0) return '0';
  if (amount < 1) {
    const fracs: Array<[number, string]> = [
      [0.125, '⅛'],
      [0.25, '¼'],
      [0.333, '⅓'],
      [0.5, '½'],
      [0.667, '⅔'],
      [0.75, '¾'],
    ];
    for (const [val, label] of fracs) {
      if (Math.abs(amount - val) < 0.04) return label;
    }
    return amount.toFixed(2).replace(/\.?0+$/, '');
  }
  if (amount < 10) {
    return Number(amount.toFixed(1))
      .toString()
      .replace(/\.0$/, '');
  }
  return Math.round(amount).toString();
}

export function formatLemonPoundCupFraction(cups: number): string {
  if (cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const rem = cups - whole;
  const fracs: Array<[number, string]> = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, '1'],
  ];
  let best = fracs[0];
  let minDiff = Infinity;
  for (const f of fracs) {
    const diff = Math.abs(rem - f[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = f;
    }
  }
  if (best[0] === 1) {
    const total = whole + 1;
    return `${total} ${total === 1 ? 'cup' : 'cups'}`;
  }
  if (whole === 0 && !best[1]) {
    return `${cups.toFixed(2)} cups`;
  }
  const combined = whole > 0 ? `${whole}${best[1] ? ` ${best[1]}` : ''}` : best[1];
  return `${combined} ${whole === 0 || (whole === 1 && !best[1]) ? 'cup' : 'cups'}`;
}
