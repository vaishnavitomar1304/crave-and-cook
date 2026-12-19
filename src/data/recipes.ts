import {ADDITIONAL_RECIPES} from './additionalRecipes';
import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {SAVORY_DINNER_RECIPES} from './savoryDinnerRecipes';

export interface RecipeIngredient {
  amount: number;
  unit: string;
  item: string;
  note?: string;
}

export interface RecipeFaq {
  question: string;
  answer: string;
}

export interface RecipeNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fibreG: number;
}

export interface Recipe {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  author: string;
  publishedAt: string;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Refined';
  cuisine: string;
  foodType?: string;
  keywords?: string[];
  dietary: string[];
  categories: string[];
  ingredients: RecipeIngredient[];
  instructions: string[];
  cookingTips: string[];
  substitutions: string[];
  storage: string;
  servingSuggestions: string;
  nutrition: RecipeNutrition;
  faqs: RecipeFaq[];
  trending?: boolean;
}

const CORE_RECIPES: Recipe[] = [
  {
    slug: 'roasted-garlic-basil-tagliatelle',
    title: 'Roasted Garlic & Fresh Basil Tagliatelle',
    summary: 'Silky ribbon pasta glossed with sweet slow-roasted garlic oil, starchy pasta water, aged parmesan, and torn basil.',
    intro:
      'Proof that memorable Italian-inspired cooking needs only a handful of pantry staples handled with care. Slow-roasting the garlic cloves in extra-virgin olive oil turns sharp pungency into buttery sweetness, while a splash of pasta cooking water emulsifies the cheese into a glossy sauce without heavy cream.',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    imageAlt: 'Tagliatelle pasta swirled on stoneware plate with roasted garlic, basil leaves, and parmesan shavings',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-10',
    prepMinutes: 10,
    cookMinutes: 18,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Italian',
    dietary: ['Vegetarian'],
    categories: ['italian', 'dinner', 'quick-meals', 'vegetarian', 'kids-friendly'],
    trending: true,
    ingredients: [
      {amount: 220, unit: 'g', item: 'dried egg or bronze-die tagliatelle'},
      {amount: 3, unit: 'tbsp', item: 'extra-virgin olive oil'},
      {amount: 6, unit: 'cloves', item: 'garlic', note: 'lightly smashed or sliced thick'},
      {amount: 0.25, unit: 'tsp', item: 'crushed red chilli flakes', note: 'optional'},
      {amount: 45, unit: 'g', item: 'finely grated parmesan or vegetarian hard cheese'},
      {amount: 1, unit: 'handful', item: 'fresh sweet basil leaves', note: 'torn'},
      {amount: 0.5, unit: 'tsp', item: 'finely grated lemon zest'},
      {amount: 0.5, unit: 'tsp', item: 'sea salt', note: 'plus more for pasta water'},
      {amount: 0.25, unit: 'tsp', item: 'freshly cracked black pepper'},
    ],
    instructions: [
      'Bring a wide pot of water to a rolling boil and salt generously until it tastes pleasantly seasoned.',
      'Add the tagliatelle and cook 1 to 2 minutes shy of the package al dente timing so it finishes gently in the sauce.',
      'Meanwhile, warm the olive oil in a wide skillet over low-medium heat. Add the garlic cloves and cook slowly for 4 to 5 minutes until golden at the edges and fragrant—avoid browning too fast.',
      'Stir in the chilli flakes (if using) and ladle about 90 ml (6 tbsp) of starchy pasta cooking water into the skillet to pause the sizzle.',
      'Transfer the tagliatelle directly into the skillet using tongs, toss over low heat for 1 minute, then remove from the burner.',
      'Sprinkle in the grated cheese gradually while tossing vigorously so it forms a silky emulsion. Finish with lemon zest, black pepper, and torn basil leaves.',
    ],
    cookingTips: [
      'Never rinse cooked pasta—surface starch is essential for binding olive oil and cheese into a cohesive sauce.',
      'Keep the pan off direct high heat when adding cheese so it melts smoothly instead of clumping.',
    ],
    substitutions: [
      'Use fettuccine, linguine, or spaghetti if tagliatelle is unavailable.',
      'For a plant-based version, replace cheese with 2 tbsp nutritional yeast and 1 tbsp toasted pine nuts.',
    ],
    storage: 'Best enjoyed immediately. Leftovers keep in an airtight container for up to 2 days and reheat gently in a skillet with 2 tbsp water.',
    servingSuggestions: 'Serve with a crisp lemon-dressed arugula salad and warm crusty sourdough.',
    nutrition: {calories: 540, proteinG: 19, carbsG: 66, fatG: 22, fibreG: 4},
    faqs: [
      {
        question: 'Can I make this ahead of time?',
        answer: 'The garlic oil can be infused up to 2 days ahead, though the pasta itself tastes best freshly tossed.',
      },
      {
        question: 'Why did my cheese clump?',
        answer: 'Clumping happens when the skillet is too hot. Always remove from direct heat and add pasta water first.',
      },
    ],
  },
  {
    slug: 'spiced-chickpea-red-lentil-masala',
    title: 'Spiced Chickpea & Red Lentil Masala',
    summary: 'Slow-simmered chickpeas and red lentils tempered with toasted cumin, cardamom, tomatoes, and warm ginger.',
    intro:
      'Red lentils break down naturally during simmering, creating a velvety, deeply comforting gravy around tender chickpeas without needing heavy cream. Finished with a quick cumin-coriander tadka and bright lime, it works wonderfully for weeknight dinners or batch meal prep.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    imageAlt: 'Ceramic bowl of rich spiced chickpea and red lentil masala with fresh coriander and flatbread',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-12',
    prepMinutes: 12,
    cookMinutes: 28,
    servings: 4,
    difficulty: 'Easy',
    cuisine: 'Indian',
    dietary: ['Vegan', 'Vegetarian', 'Gluten-Free', 'High Protein'],
    categories: ['indian', 'dinner', 'lunch', 'vegan', 'vegetarian', 'high-protein', 'budget-friendly', 'gluten-free'],
    trending: true,
    ingredients: [
      {amount: 100, unit: 'g', item: 'split red lentils (masoor dal)', note: 'rinsed well'},
      {amount: 400, unit: 'g', item: 'cooked chickpeas', note: 'drained and rinsed'},
      {amount: 2, unit: 'tbsp', item: 'cold-pressed neutral or mustard oil'},
      {amount: 1, unit: 'tsp', item: 'whole cumin seeds'},
      {amount: 2, unit: 'pods', item: 'green cardamom', note: 'lightly crushed'},
      {amount: 1, unit: 'medium', item: 'yellow onion', note: 'finely diced'},
      {amount: 1.5, unit: 'tbsp', item: 'fresh ginger-garlic paste'},
      {amount: 300, unit: 'g', item: 'ripe tomatoes', note: 'finely chopped or crushed'},
      {amount: 0.5, unit: 'tsp', item: 'ground turmeric'},
      {amount: 1, unit: 'tsp', item: 'ground coriander'},
      {amount: 0.75, unit: 'tsp', item: 'garam masala'},
      {amount: 550, unit: 'ml', item: 'warm water or vegetable stock'},
      {amount: 1, unit: 'tsp', item: 'sea salt', note: 'to taste'},
      {amount: 1, unit: 'handful', item: 'fresh coriander leaves', note: 'chopped'},
    ],
    instructions: [
      'Warm the oil in a heavy-bottomed pot over medium heat. Add cumin seeds and green cardamom pods; let them sizzle for 30 seconds until aromatic.',
      'Add diced onion with a pinch of salt and sauté for 7 to 8 minutes until deeply golden brown.',
      'Stir in the ginger-garlic paste and cook for 1 minute until the raw aroma fades.',
      'Add chopped tomatoes, turmeric, and ground coriander. Cook for 5 minutes until tomatoes soften and release their juices.',
      'Stir in the rinsed red lentils, chickpeas, and warm water. Bring to a gentle simmer, cover partially, and cook for 16 to 18 minutes, stirring occasionally so lentils do not stick.',
      'Stir in garam masala and salt. Simmer 2 minutes uncovered until thick and glossy. Garnish with fresh coriander and a squeeze of lime before serving.',
    ],
    cookingTips: [
      'Allowing the onions to brown patiently creates natural sweetness that balances the warm spices.',
      'If the curry thickens too much after resting, splash in warm water while reheating.',
    ],
    substitutions: [
      'Yellow split mung dal can replace red lentils with a similar 20-minute cooking time.',
      'Use canned diced tomatoes out of season for consistent acidity.',
    ],
    storage: 'Keeps refrigerated for up to 4 days (flavour deepens overnight) or freezes cleanly for 2 months.',
    servingSuggestions: 'Pair with warm whole-wheat roti, steamed basmati rice, and sliced red onions.',
    nutrition: {calories: 325, proteinG: 16, carbsG: 46, fatG: 9, fibreG: 11},
    faqs: [
      {
        question: 'Do I need to soak red lentils beforehand?',
        answer: 'No, split red lentils cook quickly without soaking—just rinse thoroughly until the water runs mostly clear.',
      },
      {
        question: 'Can I make this spicier?',
        answer: 'Add 1 slit green chilli alongside the ginger-garlic paste or 1/2 tsp Kashmiri red chilli powder with the turmeric.',
      },
    ],
  },
  {
    slug: 'citrus-tahini-sweet-potato-harvest-bowl',
    title: 'Citrus Tahini & Roasted Sweet Potato Harvest Bowl',
    summary: 'Herbaceous quinoa layered with caramelised sweet potatoes, creamy avocado, blood orange segments, and lemon-tahini dressing.',
    intro:
      'Designed as an everyday lunch or light dinner that delivers crisp greens, warm spiced roots, bright citrus, and nutty seeds in every forkful. Everything holds texture well, making it ideal for prepping ahead.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Harvest grain bowl with avocado, roasted sweet potato, quinoa, blood orange, and tahini drizzle',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-14',
    prepMinutes: 15,
    cookMinutes: 25,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Mediterranean-Inspired',
    dietary: ['Vegan', 'Vegetarian', 'Gluten-Free', 'High Protein'],
    categories: ['lunch', 'healthy', 'salads-bowls', 'vegan', 'vegetarian', 'gluten-free', 'high-protein', 'low-carb'],
    trending: true,
    ingredients: [
      {amount: 320, unit: 'g', item: 'sweet potatoes', note: 'cut into 2 cm cubes'},
      {amount: 100, unit: 'g', item: 'dry quinoa', note: 'rinsed well'},
      {amount: 1, unit: 'tbsp', item: 'olive oil'},
      {amount: 0.5, unit: 'tsp', item: 'smoked paprika'},
      {amount: 60, unit: 'g', item: 'baby arugula or mixed greens'},
      {amount: 1, unit: 'medium', item: 'ripe avocado', note: 'sliced'},
      {amount: 1, unit: 'medium', item: 'orange or blood orange', note: 'segmented'},
      {amount: 80, unit: 'g', item: 'shelled edamame or cooked green peas'},
      {amount: 2, unit: 'tbsp', item: 'toasted pumpkin seeds'},
      {amount: 3, unit: 'tbsp', item: 'smooth tahini'},
      {amount: 2, unit: 'tbsp', item: 'fresh lemon juice'},
      {amount: 2, unit: 'tbsp', item: 'cold water', note: 'to thin dressing'},
    ],
    instructions: [
      'Preheat oven to 210°C (410°F). Toss sweet potato cubes with olive oil, smoked paprika, and a pinch of salt; roast for 22 to 25 minutes until tender and caramelised on the edges.',
      'Meanwhile, simmer rinsed quinoa in 220 ml salted water covered for 13 minutes, then rest off the heat for 5 minutes and fluff with finely chopped herbs.',
      'Whisk tahini, lemon juice, a pinch of salt, and cold water until silky and pourable.',
      'Assemble two wide bowls with greens at the base, followed by warm herb quinoa, roasted sweet potatoes, edamame, avocado slices, and citrus segments.',
      'Finish with toasted pumpkin seeds and drizzle generously with lemon-tahini dressing.',
    ],
    cookingTips: [
      'Always rinse quinoa under running water to remove natural saponins, which can taste slightly bitter.',
      'Whisking cold water into tahini gradually transforms it from thick paste to creamy emulsion.',
    ],
    substitutions: [
      'Swap quinoa for brown rice, millet, or cooked buckwheat.',
      'Use roasted carrots or butternut squash in place of sweet potato.',
    ],
    storage: 'Store components separately for up to 3 days; slice avocado and add dressing just before eating.',
    servingSuggestions: 'Serve warm or at room temperature with toasted seeded flatbread.',
    nutrition: {calories: 495, proteinG: 16, carbsG: 54, fatG: 24, fibreG: 12},
    faqs: [
      {
        question: 'Can I roast the sweet potatoes in an air fryer?',
        answer: 'Yes—cook at 200°C for 14 to 16 minutes, shaking the basket halfway through.',
      },
    ],
  },
  {
    slug: 'strawberry-fig-cardamom-oat-bowl',
    title: 'Strawberry, Fig & Cardamom Morning Oat Bowl',
    summary: 'Creamy stovetop oats infused with ground cardamom and orange zest, topped with Greek yogurt, strawberries, figs, and toasted almonds.',
    intro:
      'A soothing, aromatic breakfast that turns simple rolled oats into a cafe-style morning ritual in under 12 minutes. Gentle cardamom warmth pairs effortlessly with bright orange zest and fresh fruit.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    imageAlt: 'Morning oat bowl with strawberries, sliced figs, yogurt, toasted almonds, and mint leaves',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-13',
    prepMinutes: 5,
    cookMinutes: 7,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'International',
    dietary: ['Vegetarian'],
    categories: ['breakfast', 'healthy', 'quick-meals', 'vegetarian', 'kids-friendly', 'budget-friendly'],
    trending: true,
    ingredients: [
      {amount: 90, unit: 'g', item: 'rolled oats'},
      {amount: 420, unit: 'ml', item: 'milk or unsweetened almond/oat milk'},
      {amount: 0.25, unit: 'tsp', item: 'ground green cardamom'},
      {amount: 1, unit: 'pinch', item: 'fine sea salt'},
      {amount: 4, unit: 'tbsp', item: 'thick plain or Greek yogurt'},
      {amount: 100, unit: 'g', item: 'fresh strawberries', note: 'halved'},
      {amount: 2, unit: 'fresh', item: 'figs', note: 'halved or quartered'},
      {amount: 20, unit: 'g', item: 'flaked almonds', note: 'lightly toasted'},
      {amount: 0.5, unit: 'tsp', item: 'fresh orange zest'},
      {amount: 1, unit: 'tbsp', item: 'pure honey or maple syrup'},
    ],
    instructions: [
      'Combine rolled oats, milk, cardamom, and a pinch of salt in a small saucepan over medium heat.',
      'Bring to a gentle simmer and cook for 5 to 6 minutes, stirring regularly until creamy and thick.',
      'Divide between two warmed bowls. Spoon yogurt into the centre of each bowl.',
      'Arrange strawberries, fresh figs, and toasted flaked almonds over top. Finish with grated orange zest, fresh mint leaves, and a drizzle of honey or maple syrup.',
    ],
    cookingTips: [
      'Adding a tiny pinch of salt to sweet porridge amplifies both the oat flavour and the spice aroma.',
      'Toast flaked almonds in a dry skillet for 2 minutes beforehand for deeper crunch.',
    ],
    substitutions: [
      'Use plant milk and coconut yogurt for a vegan breakfast.',
      'Replace figs with sliced banana, poached pears, or blueberries when out of season.',
    ],
    storage: 'Oat base keeps refrigerated for 3 days; reheat with a splash of milk and add fresh fruit on top.',
    servingSuggestions: 'Serve alongside black filter coffee, masala chai, or warm lemon water.',
    nutrition: {calories: 365, proteinG: 13, carbsG: 50, fatG: 12, fibreG: 7},
    faqs: [
      {
        question: 'Can I prepare this as overnight oats?',
        answer: 'Yes—stir oats, milk, yogurt, and cardamom together in jars and chill overnight instead of cooking.',
      },
    ],
  },
  {
    slug: 'blood-orange-pistachio-almond-tart',
    title: 'Blood Orange & Pistachio Almond Tart',
    summary: 'Crisp shortcrust pastry filled with fragrant almond frangipane, baked blood orange slices, and crushed roasted pistachios.',
    intro:
      'An understated patisserie tart that looks striking on a weekend table yet relies on straightforward mixing-bowl techniques. Ground almonds keep the crumb moist while caramelised citrus balances sweetness with lively acidity.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    imageAlt: 'Golden baked almond and blood orange tart garnished with crushed pistachios and fresh mint',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-09',
    prepMinutes: 25,
    cookMinutes: 38,
    servings: 8,
    difficulty: 'Medium',
    cuisine: 'European',
    dietary: ['Vegetarian'],
    categories: ['desserts', 'cakes-baking', 'festive', 'vegetarian'],
    trending: true,
    ingredients: [
      {amount: 180, unit: 'g', item: 'all-purpose flour'},
      {amount: 100, unit: 'g', item: 'cold unsalted butter', note: 'cubed, for crust'},
      {amount: 40, unit: 'g', item: 'powdered sugar', note: 'for crust'},
      {amount: 2, unit: 'tbsp', item: 'ice-cold water'},
      {amount: 110, unit: 'g', item: 'almond flour (ground almonds)', note: 'for filling'},
      {amount: 90, unit: 'g', item: 'softened butter', note: 'for filling'},
      {amount: 90, unit: 'g', item: 'caster or fine granulated sugar', note: 'for filling'},
      {amount: 2, unit: 'large', item: 'eggs', note: 'room temperature'},
      {amount: 2, unit: 'medium', item: 'blood oranges or navel oranges', note: 'thinly sliced'},
      {amount: 30, unit: 'g', item: 'shelled pistachios', note: 'roughly chopped'},
    ],
    instructions: [
      'Rub cold cubed butter into flour and powdered sugar until crumbly, add ice water, bring together into a disc, and chill 20 minutes.',
      'Roll dough into a 23 cm fluted tart pan, prick the base lightly, and chill 15 minutes while preheating the oven to 180°C (350°F).',
      'Whisk softened butter and caster sugar until pale, beat in eggs one at a time, then fold in almond flour and a pinch of salt to make the frangipane.',
      'Spread frangipane into the chilled shell, arrange thin orange slices evenly on top, and bake 35 to 38 minutes until golden and set in the centre.',
      'Cool 20 minutes before scattering chopped pistachios and fresh mint leaves over the tart.',
    ],
    cookingTips: [
      'Chilling the lined tart pan before baking prevents pastry sides from shrinking in the oven.',
      'Slice oranges very thinly (2–3 mm) so they soften and candy gently during baking.',
    ],
    substitutions: [
      'Use mandarins, thin pear slices, or figs when blood oranges are out of season.',
    ],
    storage: 'Keeps covered at cool room temperature for 2 days or refrigerated up to 4 days.',
    servingSuggestions: 'Serve warm or at room temperature with lightly whipped cream or plain Greek yogurt.',
    nutrition: {calories: 380, proteinG: 8, carbsG: 34, fatG: 24, fibreG: 3},
    faqs: [
      {
        question: 'Do I need to blind-bake the crust first?',
        answer: 'For an almond frangipane filling, a cold chilled crust bakes crisp alongside the filling if placed on the lower-middle rack.',
      },
    ],
  },
  {
    slug: 'sesame-ginger-crispy-tofu-noodles',
    title: 'Sesame Ginger Crispy Noodle Bowl',
    summary: 'Springy noodles tossed with toasted sesame oil, fresh grated ginger, crisp greens, and soy-garlic glaze in 20 minutes.',
    intro:
      'Fast, aromatic, and endlessly adaptable to whatever crisp vegetables sit in your crisper drawer. A quick emulsion of soy, sesame, ginger, and rice vinegar coats every strand.',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    imageAlt: 'Sunlit dining table featuring fresh herb noodles and crisp green vegetables',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-11',
    prepMinutes: 10,
    cookMinutes: 12,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Asian',
    dietary: ['Vegan', 'Vegetarian'],
    categories: ['asian', 'chinese', 'quick-meals', 'dinner', 'lunch', 'vegan', 'vegetarian'],
    trending: true,
    ingredients: [
      {amount: 180, unit: 'g', item: 'wheat or rice noodles'},
      {amount: 150, unit: 'g', item: 'firm tofu', note: 'cubed and patted dry'},
      {amount: 2, unit: 'tbsp', item: 'soy sauce or tamari'},
      {amount: 1, unit: 'tbsp', item: 'toasted sesame oil'},
      {amount: 1, unit: 'tbsp', item: 'rice vinegar'},
      {amount: 1, unit: 'tbsp', item: 'freshly grated ginger'},
      {amount: 2, unit: 'cloves', item: 'garlic', note: 'minced'},
      {amount: 120, unit: 'g', item: 'bok choy or tender greens', note: 'sliced'},
      {amount: 2, unit: 'stalks', item: 'spring onions', note: 'thinly sliced'},
      {amount: 1, unit: 'tbsp', item: 'toasted sesame seeds'},
    ],
    instructions: [
      'Boil noodles according to package instructions, drain, and toss with a drop of sesame oil.',
      'Sear dried tofu cubes in a hot skillet with 1 tbsp neutral oil until crisp and golden on edges, about 5 minutes.',
      'Add garlic, ginger, and greens to the skillet; toss over high heat for 2 minutes until greens just wilt.',
      'Pour in soy sauce and rice vinegar, add noodles, and toss vigorously for 1 minute. Top with spring onions and sesame seeds.',
    ],
    cookingTips: [
      'Patting tofu dry thoroughly before searing ensures crisp golden edges without sticking.',
    ],
    substitutions: [
      'Use tamari and rice noodles to make the bowl naturally gluten-free.',
    ],
    storage: 'Best eaten fresh; leftovers keep 2 days refrigerated.',
    servingSuggestions: 'Serve with chilli crisp and lime wedges.',
    nutrition: {calories: 440, proteinG: 18, carbsG: 56, fatG: 15, fibreG: 5},
    faqs: [
      {
        question: 'Can I add extra vegetables?',
        answer: 'Thinly sliced bell peppers, snow peas, or shredded carrots stir-fry cleanly alongside the greens.',
      },
    ],
  },
  {
    slug: 'charred-corn-black-bean-lime-tacos',
    title: 'Charred Corn & Black Bean Lime Tacos',
    summary: 'Smoky skillet-charred corn and cumin-spiced black beans tucked into warm tortillas with avocado and pickled onions.',
    intro:
      'A bright, weeknight-ready Mexican-inspired dinner built around pantry black beans, sweet corn kernels, and plenty of fresh lime juice.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Colourful roasted vegetables, avocado, greens, and citrus inspired Mexican harvest',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-08',
    prepMinutes: 10,
    cookMinutes: 12,
    servings: 3,
    difficulty: 'Easy',
    cuisine: 'Mexican',
    dietary: ['Vegan', 'Vegetarian', 'Gluten-Free'],
    categories: ['mexican', 'dinner', 'lunch', 'quick-meals', 'vegan', 'vegetarian', 'gluten-free', 'street-food', 'budget-friendly'],
    ingredients: [
      {amount: 240, unit: 'g', item: 'cooked black beans', note: 'rinsed'},
      {amount: 160, unit: 'g', item: 'sweet corn kernels'},
      {amount: 1, unit: 'tbsp', item: 'olive oil'},
      {amount: 1, unit: 'tsp', item: 'ground cumin'},
      {amount: 0.5, unit: 'tsp', item: 'smoked paprika'},
      {amount: 6, unit: 'small', item: 'corn tortillas'},
      {amount: 1, unit: 'medium', item: 'avocado', note: 'sliced'},
      {amount: 1, unit: 'medium', item: 'lime', note: 'juiced'},
      {amount: 1, unit: 'handful', item: 'fresh cilantro', note: 'chopped'},
    ],
    instructions: [
      'Heat olive oil in a cast-iron or heavy skillet over high heat and char corn kernels for 4 minutes until blistered in spots.',
      'Lower heat to medium, stir in black beans, cumin, paprika, salt, and 2 tbsp water; warm through for 4 minutes.',
      'Warm corn tortillas briefly in a dry pan until pliable.',
      'Fill tortillas with bean-corn mixture, sliced avocado, cilantro, and fresh lime juice.',
    ],
    cookingTips: ['Warming tortillas in a dry pan right before serving prevents cracking.'],
    substitutions: ['Pinto beans or chickpeas work effortlessly instead of black beans.'],
    storage: 'Store filling refrigerated up to 3 days and warm tortillas fresh.',
    servingSuggestions: 'Pair with crisp cabbage slaw and salsa verde.',
    nutrition: {calories: 390, proteinG: 13, carbsG: 56, fatG: 14, fibreG: 12},
    faqs: [{question: 'Are corn tortillas gluten-free?', answer: '100% masa corn tortillas are naturally gluten-free—check packaging to confirm no wheat flour was blended in.'}],
  },
  {
    slug: 'crispy-spiced-masala-chickpea-snack',
    title: 'Crispy Roasted Masala Chickpeas',
    summary: 'Crunchy oven-roasted chickpeas coated in warm cumin, turmeric, chaat masala, and smoked paprika.',
    intro:
      'An endlessly snackable, budget-friendly crunch for afternoon tea, study sessions, or topping salads and soups.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    imageAlt: 'Spiced roasted chickpeas and warm Indian seasonings',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-07',
    prepMinutes: 8,
    cookMinutes: 30,
    servings: 4,
    difficulty: 'Easy',
    cuisine: 'Indian',
    dietary: ['Vegan', 'Vegetarian', 'Gluten-Free', 'High Protein'],
    categories: ['snacks', 'indian', 'street-food', 'vegan', 'vegetarian', 'gluten-free', 'high-protein', 'budget-friendly'],
    ingredients: [
      {amount: 400, unit: 'g', item: 'cooked chickpeas', note: 'drained and patted very dry'},
      {amount: 1.5, unit: 'tbsp', item: 'olive or sunflower oil'},
      {amount: 0.75, unit: 'tsp', item: 'ground cumin'},
      {amount: 0.5, unit: 'tsp', item: 'chaat masala'},
      {amount: 0.25, unit: 'tsp', item: 'turmeric'},
      {amount: 0.5, unit: 'tsp', item: 'sea salt'},
    ],
    instructions: [
      'Preheat oven to 200°C (390°F). Pat chickpeas completely dry on a clean kitchen towel.',
      'Toss chickpeas with oil and salt on a wide baking sheet and roast 25 to 30 minutes, shaking halfway, until crisp.',
      'Toss hot chickpeas immediately with cumin, turmeric, and chaat masala. Cool completely for maximum crunch.',
    ],
    cookingTips: ['Adding dry spices at the end prevents them from scorching during the 30-minute bake.'],
    substitutions: ['Swap chaat masala for smoked paprika and lemon zest.'],
    storage: 'Store in a loosely lidded jar at room temperature for up to 3 days.',
    servingSuggestions: 'Serve in small bowls alongside mint tea or sprinkle over grain salads.',
    nutrition: {calories: 185, proteinG: 8, carbsG: 24, fatG: 6, fibreG: 6},
    faqs: [{question: 'Why did my chickpeas turn soft the next day?', answer: 'Moisture trapped inside an airtight jar softens the crust; let them cool fully before storing.'}],
  },
  {
    slug: 'citrus-ginger-berry-sunrise-smoothie',
    title: 'Citrus Ginger & Strawberry Morning Smoothie',
    summary: 'Velvety blended strawberries, fresh orange juice, yogurt, oats, and warming fresh ginger.',
    intro:
      'Balanced, vibrant, and ready in 4 minutes—blending whole strawberries with citrus brightness, a touch of rolled oats for body, and ginger zing.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    imageAlt: 'Fresh morning strawberries, citrus, and creamy oat yogurt inspiration',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-06',
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'International',
    dietary: ['Vegetarian'],
    categories: ['smoothies-juices', 'breakfast', 'healthy', 'quick-meals', 'vegetarian', 'kids-friendly'],
    ingredients: [
      {amount: 180, unit: 'g', item: 'fresh or frozen strawberries'},
      {amount: 240, unit: 'ml', item: 'fresh orange juice or milk'},
      {amount: 120, unit: 'g', item: 'plain yogurt'},
      {amount: 20, unit: 'g', item: 'rolled oats'},
      {amount: 1, unit: 'tsp', item: 'freshly grated ginger'},
      {amount: 1, unit: 'tsp', item: 'chia seeds'},
    ],
    instructions: [
      'Add liquid first to your blender, followed by yogurt, strawberries, oats, ginger, and chia seeds.',
      'Blend on high for 45 seconds until completely smooth and frothy.',
      'Pour into chilled glasses and garnish with a thin slice of strawberry or mint.',
    ],
    cookingTips: ['Frozen berries yield a thicker texture without diluting flavour with ice cubes.'],
    substitutions: ['Use soy yogurt and almond milk for a plant-based version.'],
    storage: 'Best served immediately; keeps chilled up to 12 hours in a sealed bottle.',
    servingSuggestions: 'Enjoy alongside toasted sourdough or whole-grain crackers.',
    nutrition: {calories: 210, proteinG: 8, carbsG: 34, fatG: 4, fibreG: 5},
    faqs: [{question: 'Can I omit the oats?', answer: 'Yes—oats simply add creamy body and soluble fibre.'}],
  },
  {
    slug: 'spiced-oat-almond-crunch-cookies',
    title: 'Brown-Butter Oat & Almond Spice Cookies',
    summary: 'Nutty browned butter, rolled oats, cinnamon, and flaked almonds baked into crisp-edged, tender cookies.',
    intro:
      'Small-batch baking with warm spice depth—browning the butter for three minutes unlocks toasted hazelnut notes that pair beautifully with oats and almonds.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    imageAlt: 'Golden baked almond and nut patisserie',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-05',
    prepMinutes: 15,
    cookMinutes: 12,
    servings: 12,
    difficulty: 'Easy',
    cuisine: 'Bakery',
    dietary: ['Vegetarian'],
    categories: ['cookies', 'cakes-baking', 'desserts', 'snacks', 'kids-friendly', 'vegetarian'],
    ingredients: [
      {amount: 115, unit: 'g', item: 'unsalted butter'},
      {amount: 100, unit: 'g', item: 'light brown sugar'},
      {amount: 1, unit: 'large', item: 'egg', note: 'room temperature'},
      {amount: 1, unit: 'tsp', item: 'vanilla extract'},
      {amount: 110, unit: 'g', item: 'all-purpose flour'},
      {amount: 85, unit: 'g', item: 'rolled oats'},
      {amount: 0.5, unit: 'tsp', item: 'baking soda'},
      {amount: 0.75, unit: 'tsp', item: 'ground cinnamon'},
      {amount: 35, unit: 'g', item: 'flaked almonds'},
    ],
    instructions: [
      'Melt butter in a light-coloured saucepan over medium heat, swirling until golden specks form and it smells nutty (about 3 minutes). Cool 10 minutes.',
      'Whisk brown sugar, egg, and vanilla into the cooled butter.',
      'Fold in flour, oats, baking soda, cinnamon, a pinch of salt, and almonds.',
      'Scoop 12 mounds onto a lined tray and bake at 180°C (350°F) for 10 to 12 minutes until golden around the edges.',
    ],
    cookingTips: ['Remove cookies while centres still look slightly soft; they firm up cleanly as they cool on the tray.'],
    substitutions: ['Swap flaked almonds for chopped walnuts or dark chocolate chunks.'],
    storage: 'Store in a sealed tin at room temperature for up to 5 days.',
    servingSuggestions: 'Serve warm with masala chai or cold milk.',
    nutrition: {calories: 175, proteinG: 3, carbsG: 20, fatG: 9, fibreG: 2},
    faqs: [{question: 'Do I need to chill the cookie dough?', answer: '15 minutes in the fridge helps prevent excessive spreading if your kitchen is warm.'}],
  },
  {
    slug: 'herb-roasted-cauliflower-lemon-bowl',
    title: 'Herb-Roasted Cauliflower & Lemon Quinoa Salad',
    summary: 'Caramelised florets tossed with warm lemon dressing, toasted seeds, crisp greens, and fresh dill.',
    intro:
      'Roasting cauliflower at high heat turns florets sweet and nutty, creating a satisfying low-carb-leaning salad or vibrant side dish.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Vibrant herb roasted bowl with crisp greens and lemon dressing',
    author: 'Vaishnavi Tomar',
    publishedAt: '2026-12-04',
    prepMinutes: 12,
    cookMinutes: 22,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    dietary: ['Vegan', 'Vegetarian', 'Gluten-Free'],
    categories: ['low-carb', 'salads-bowls', 'healthy', 'vegan', 'vegetarian', 'gluten-free', 'lunch'],
    ingredients: [
      {amount: 400, unit: 'g', item: 'cauliflower florets', note: 'bite-sized'},
      {amount: 2, unit: 'tbsp', item: 'extra-virgin olive oil'},
      {amount: 1, unit: 'tsp', item: 'ground coriander'},
      {amount: 60, unit: 'g', item: 'baby spinach or arugula'},
      {amount: 1, unit: 'medium', item: 'lemon', note: 'zested and juiced'},
      {amount: 2, unit: 'tbsp', item: 'pumpkin or sunflower seeds'},
      {amount: 2, unit: 'tbsp', item: 'chopped fresh parsley and dill'},
    ],
    instructions: [
      'Toss cauliflower with 1.5 tbsp olive oil, ground coriander, and salt; roast at 220°C (425°F) for 20 to 22 minutes until deeply browned in spots.',
      'Whisk remaining olive oil with lemon juice, zest, and herbs.',
      'Toss warm florets gently over crisp greens, drizzle with lemon dressing, and scatter toasted seeds.',
    ],
    cookingTips: ['Give cauliflower plenty of space on the baking sheet so it roasts rather than steams.'],
    substitutions: ['Broccoli or Brussels sprouts work identically with this method.'],
    storage: 'Keeps refrigerated up to 3 days; best tossed with greens right before serving.',
    servingSuggestions: 'Pair with grilled paneer, hummus, or lentil soup.',
    nutrition: {calories: 260, proteinG: 7, carbsG: 16, fatG: 19, fibreG: 6},
    faqs: [{question: 'Can I eat this cold?', answer: 'Yes, it makes a crisp meal-prep lunch straight from the fridge.'}],
  },
];

export const RECIPES: Recipe[] = [
  ...CORE_RECIPES,
  ...ADDITIONAL_RECIPES,
  ...BAKERY_AND_DRINK_RECIPES,
  ...SAVORY_DINNER_RECIPES,
];
