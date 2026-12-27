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
    categories: ['indian', 'street-food', 'vegan', 'vegetarian', 'gluten-free', 'budget-friendly'],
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
    categories: ['cookies', 'cakes-baking', 'kids-friendly', 'vegetarian'],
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
