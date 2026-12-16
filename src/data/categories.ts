export interface CategoryItem {
  slug: string;
  name: string;
  shortDesc: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  featuredOnHome?: boolean;
  relatedSlugs: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'indian',
    name: 'Indian Recipes',
    shortDesc: 'Aromatic dals, slow-simmered curries, spice-tempered flatbreads, and regional classics.',
    intro:
      'Indian home cooking balances whole roasted spices, bright citrus, slow-caramelised aromatics, and comforting grains or flatbreads. Explore everyday dals, vibrant sabzis, and celebratory dishes built around thoughtful technique.',
    seoTitle: 'Indian Recipes — Authentic Everyday Curries, Dal & Spice-Tempered Dishes',
    metaDescription:
      'Discover approachable Indian recipes on CRAVE & COOK, from slow-simmered dals and spiced chickpea masalas to fragrant rice and snacks.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    featuredOnHome: true,
    relatedSlugs: ['vegetarian', 'vegan', 'festive', 'street-food'],
  },
  {
    slug: 'breakfast',
    name: 'Breakfast Recipes',
    shortDesc: 'Warm oat bowls, savoury herb scrambles, spiced parathas, and bright morning plates.',
    intro:
      'Start your morning with recipes designed for steady energy—from five-minute citrus yogurt bowls and soaked oats to crisp weekend frittatas and warm Indian breakfast staples.',
    seoTitle: 'Breakfast Recipes — Wholesome Morning Bowls, Eggs & Warm Classics',
    metaDescription:
      'Browse nourishing breakfast recipes on CRAVE & COOK including oats, smoothies, savoury plates, and beginner-friendly morning meals.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    featuredOnHome: true,
    relatedSlugs: ['healthy', 'smoothies-juices', 'quick-meals', 'high-protein'],
  },
  {
    slug: 'lunch',
    name: 'Lunch Recipes',
    shortDesc: 'Balanced grain bowls, vibrant salads, warm wraps, and midday pasta plates.',
    intro:
      'Midday meals should satisfy without weighing down the afternoon. Explore layered harvest bowls, crisp salads, and skillet meals that pack cleanly or come together in twenty minutes.',
    seoTitle: 'Lunch Recipes — Balanced Bowls, Salads & Midday Comforts',
    metaDescription:
      'Find fresh, practical lunch recipes on CRAVE & COOK with clear prep times, scaling tools, and estimated nutrition details.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    featuredOnHome: true,
    relatedSlugs: ['salads-bowls', 'quick-meals', 'healthy', 'budget-friendly'],
  },
  {
    slug: 'dinner',
    name: 'Dinner Recipes',
    shortDesc: 'Weeknight pastas, comforting curries, roasted traybakes, and unhurried suppers.',
    intro:
      'Whether you have twenty minutes after work or a slow Sunday evening, these dinner recipes focus on layered flavour, dependable pantry ingredients, and minimal cleanup.',
    seoTitle: 'Dinner Recipes — Satisfying Weeknight Meals & Comforting Suppers',
    metaDescription:
      'Explore dinner recipes on CRAVE & COOK from quick weeknight pastas and stir-fries to slow-simmered curries and sheet-pan meals.',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    featuredOnHome: true,
    relatedSlugs: ['italian', 'indian', 'quick-meals', 'vegetarian'],
  },
  {
    slug: 'vegetarian',
    name: 'Vegetarian Recipes',
    shortDesc: 'Plant-forward mains, lentil stews, herb pastas, and seasonal vegetable feasts.',
    intro:
      'Vegetarian cooking shines when vegetables, legumes, herbs, and dairy or nuts are treated as the centrepiece rather than an afterthought. Explore bold textures and deeply savoury dishes.',
    seoTitle: 'Vegetarian Recipes — Flavour-Forward Plant & Dairy Classics',
    metaDescription:
      'Discover vegetarian recipes across Indian, Italian, Mexican, and Asian cuisines on CRAVE & COOK with serving calculators.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    featuredOnHome: true,
    relatedSlugs: ['vegan', 'indian', 'salads-bowls', 'healthy'],
  },
  {
    slug: 'vegan',
    name: 'Vegan Food',
    shortDesc: '100% plant-based curries, tahini bowls, oat bakes, and dairy-free desserts.',
    intro:
      'Wholesome plant-based dishes built with legumes, whole grains, cold-pressed oils, nuts, and fresh herbs—crafted for vibrant texture and everyday kitchen practicality.',
    seoTitle: 'Vegan Recipes — Whole-Food Plant-Based Meals & Desserts',
    metaDescription:
      'Explore 100% plant-based vegan recipes on CRAVE & COOK, complete with substitutions and step-by-step instructions.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    featuredOnHome: true,
    relatedSlugs: ['vegetarian', 'gluten-free', 'healthy', 'salads-bowls'],
  },
  {
    slug: 'healthy',
    name: 'Healthy Food',
    shortDesc: 'Nutrient-dense bowls, fibre-rich breakfasts, light broths, and balanced plates.',
    intro:
      'Everyday cooking centred on whole ingredients, gentle cooking methods, and balanced portions of fibre, protein, and nourishing fats.',
    seoTitle: 'Healthy Recipes — Balanced, Whole-Ingredient Cooking',
    metaDescription:
      'Cook nourishing, balanced meals with CRAVE & COOK healthy recipes featuring transparent estimated nutrition.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    featuredOnHome: true,
    relatedSlugs: ['salads-bowls', 'high-protein', 'low-carb', 'breakfast'],
  },
  {
    slug: 'italian',
    name: 'Italian Cuisine',
    shortDesc: 'Silky emulsions, handmade-style pasta, olive-oil roasted vegetables, and citrus tarts.',
    intro:
      'Italian cuisine celebrates restraint and ingredient quality—letting slow-roasted garlic, good olive oil, starchy pasta water, and fresh basil speak with clarity.',
    seoTitle: 'Italian Recipes — Classic Pasta, Sauces & Seasonal Bakes',
    metaDescription:
      'Explore authentic-inspired Italian recipes on CRAVE & COOK including silky garlic basil tagliatelle, risottos, and tarts.',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    featuredOnHome: true,
    relatedSlugs: ['dinner', 'vegetarian', 'cakes-baking', 'quick-meals'],
  },
  {
    slug: 'chinese',
    name: 'Chinese Recipes',
    shortDesc: 'High-heat wok stir-fries, fragrant sesame noodles, and ginger-scallion broths.',
    intro:
      'Quick aromatics, crisp vegetables, and balanced umami sauces define home-style Chinese cooking. Learn timing and prep mise-en-place for fast, crisp results.',
    seoTitle: 'Chinese Recipes — Wok Stir-Fries, Sesame Noodles & Broths',
    metaDescription:
      'Cook fast, flavourful Chinese-inspired stir-fries, noodles, and soups with clear step-by-step prep on CRAVE & COOK.',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    relatedSlugs: ['asian', 'quick-meals', 'dinner', 'snacks'],
  },
  {
    slug: 'mexican',
    name: 'Mexican Recipes',
    shortDesc: 'Charred bean bowls, lime-bright salsas, spiced corn tacos, and vibrant sides.',
    intro:
      'Bright acidity from lime, smoky dried chillies, earthy cumin, and creamy avocado come together in versatile weekday bowls and tacos.',
    seoTitle: 'Mexican Recipes — Vibrant Bowls, Tacos & Fresh Salsas',
    metaDescription:
      'Explore Mexican-inspired bowls, tacos, and pantry-friendly bean dishes on CRAVE & COOK.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    relatedSlugs: ['lunch', 'vegan', 'quick-meals', 'gluten-free'],
  },
  {
    slug: 'asian',
    name: 'Asian Cuisine',
    shortDesc: 'Noodle bowls, miso-glazed greens, fragrant curries, and crisp ginger dressings.',
    intro:
      'A broad pantry of ginger, garlic, soy, miso, sesame, and fresh herbs powers weeknight dishes across East and Southeast Asian home kitchens.',
    seoTitle: 'Asian Recipes — Noodles, Rice Bowls & Aromatic Stir-Fries',
    metaDescription:
      'Discover Asian-inspired noodle dishes, fragrant curries, and rice bowls on CRAVE & COOK.',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    featuredOnHome: true,
    relatedSlugs: ['chinese', 'indian', 'quick-meals', 'dinner'],
  },
  {
    slug: 'desserts',
    name: 'Desserts',
    shortDesc: 'Fruit tarts, spiced almond bakes, dark chocolate mousse, and citrus puddings.',
    intro:
      'Thoughtful desserts that highlight ripe seasonal fruit, toasted nuts, warm spices, and balanced sweetness rather than heavy frostings.',
    seoTitle: 'Desserts — Fruit Tarts, Almond Bakes & Sweet Classics',
    metaDescription:
      'Bake and chill refined desserts on CRAVE & COOK with exact gram/cup scaling and clear oven temperatures.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'cookies', 'festive', 'vegetarian'],
  },
  {
    slug: 'cakes-baking',
    name: 'Cakes & Baking',
    shortDesc: 'Reliable loaf cakes, flaky tart shells, focaccia, and warm weekend bakes.',
    intro:
      'Precision meets warmth in baking. Every CRAVE & COOK baking recipe pairs metric weights with practical kitchen cues for golden, tender results.',
    seoTitle: 'Cakes & Baking Recipes — Tarts, Loaves & Artisan Breads',
    metaDescription:
      'Explore reliable baking recipes on CRAVE & COOK with gram-to-cup conversions and oven temperature guides.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    featuredOnHome: true,
    relatedSlugs: ['desserts', 'cookies', 'festive', 'breakfast'],
  },
  {
    slug: 'cookies',
    name: 'Cookies',
    shortDesc: 'Crisp-edged oat cookies, almond biscotti, and spiced brown-butter rounds.',
    intro:
      'Small-batch cookie recipes tested for dependable spread, chewy centres, and crisp golden edges—easy to scale for gifting or quiet tea breaks.',
    seoTitle: 'Cookie Recipes — Crisp, Chewy & Small-Batch Bakes',
    metaDescription:
      'Bake small-batch cookies on CRAVE & COOK with clear dough chilling times and scalable ingredient lists.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    relatedSlugs: ['cakes-baking', 'desserts', 'snacks', 'kids-friendly'],
  },
  {
    slug: 'snacks',
    name: 'Snacks',
    shortDesc: 'Spiced roasted chickpeas, crisp flatbread bites, energy oat squares, and dips.',
    intro:
      'Afternoon and evening snacks designed to bridge meals with wholesome crunch, warm spices, and minimal prep.',
    seoTitle: 'Snack Recipes — Roasted Legumes, Dips & Wholesome Bites',
    metaDescription:
      'Find quick, satisfying snack recipes on CRAVE & COOK for study sessions, workdays, and gatherings.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    featuredOnHome: true,
    relatedSlugs: ['street-food', 'quick-meals', 'budget-friendly', 'kids-friendly'],
  },
  {
    slug: 'street-food',
    name: 'Street Food',
    shortDesc: 'Tangy chaat bowls, crispy skillet wraps, and bold market-inspired favourites.',
    intro:
      'Vibrant, high-contrast flavours inspired by bustling street stalls—bright chutneys, crunchy toppings, and freshly griddled breads made cleanly at home.',
    seoTitle: 'Street Food Recipes — Tangy Chaat, Wraps & Bold Bites',
    metaDescription:
      'Recreate vibrant street food classics at home with CRAVE & COOK step-by-step recipes.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    relatedSlugs: ['indian', 'snacks', 'mexican', 'quick-meals'],
  },
  {
    slug: 'smoothies-juices',
    name: 'Drinks & Smoothies',
    shortDesc: 'Citrus-ginger coolers, creamy berry smoothies, spiced chai, and herbal infusions.',
    intro:
      'Hydrating drinks and blended smoothies built with whole fruits, soaked seeds, warming spices, and zero artificial syrups.',
    seoTitle: 'Smoothies, Juices & Drinks — Refreshing Blends & Infusions',
    metaDescription:
      'Blend nourishing smoothies, citrus coolers, and warming spiced drinks on CRAVE & COOK.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    featuredOnHome: true,
    relatedSlugs: ['breakfast', 'healthy', 'vegan', 'quick-meals'],
  },
  {
    slug: 'high-protein',
    name: 'High Protein Food',
    shortDesc: 'Lentil-quinoa bowls, paneer & tofu skillets, Greek yogurt parfaits, and egg dishes.',
    intro:
      'Satisfying meals centred around lentils, chickpeas, tofu, paneer, eggs, yogurt, and seeds to support steady fullness.',
    seoTitle: 'High Protein Recipes — Lentil Bowls, Yogurt Plates & More',
    metaDescription:
      'Browse high-protein vegetarian and omnivore-friendly recipes on CRAVE & COOK with estimated macro breakdowns.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    featuredOnHome: true,
    relatedSlugs: ['healthy', 'breakfast', 'lunch', 'salads-bowls'],
  },
  {
    slug: 'low-carb',
    name: 'Low Carb Recipes',
    shortDesc: 'Herb-roasted vegetables, cauliflower rice skillets, leafy salads, and light soups.',
    intro:
      'Lighter, vegetable-rich plates that focus on crisp greens, roasted brassicas, healthy oils, and savoury proteins.',
    seoTitle: 'Low Carb Recipes — Roasted Vegetables, Salads & Light Mains',
    metaDescription:
      'Discover flavourful low-carb recipes on CRAVE & COOK designed with fresh produce and herbs.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    relatedSlugs: ['healthy', 'salads-bowls', 'gluten-free', 'dinner'],
  },
  {
    slug: 'quick-meals',
    name: 'Quick Meals',
    shortDesc: '20-minute weeknight pastas, 15-minute grain bowls, and pantry rescue skillets.',
    intro:
      'Designed for busy evenings and student schedules—every dish here moves from chopping board to table in thirty minutes or less.',
    seoTitle: 'Quick Meals — 15 to 30 Minute Recipes for Busy Days',
    metaDescription:
      'Cook delicious meals in under 30 minutes with CRAVE & COOK quick recipes and pantry shortcuts.',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    featuredOnHome: true,
    relatedSlugs: ['dinner', 'lunch', 'budget-friendly', 'breakfast'],
  },
  {
    slug: 'budget-friendly',
    name: 'Budget Meals',
    shortDesc: 'Pantry-smart lentil curries, seasonal vegetable pastas, and thrifty oat bakes.',
    intro:
      'Great cooking never requires luxury ingredients. These recipes turn affordable staples—lentils, oats, rice, pasta, and seasonal vegetables—into memorable meals.',
    seoTitle: 'Budget-Friendly Recipes — Wholesome Meals on a Smart Budget',
    metaDescription:
      'Save on groceries without sacrificing flavour using CRAVE & COOK budget-friendly recipes and cost calculators.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    featuredOnHome: true,
    relatedSlugs: ['quick-meals', 'indian', 'vegetarian', 'dinner'],
  },
  {
    slug: 'kids-friendly',
    name: 'Kids-Friendly Recipes',
    shortDesc: 'Mild creamy pastas, fruit oat cups, crispy baked bites, and gentle flavours.',
    intro:
      'Approachable textures and gentle seasoning that appeal to younger palates while remaining genuinely enjoyable for adults at the same table.',
    seoTitle: 'Kids-Friendly Recipes — Mild, Nourishing Family Favourites',
    metaDescription:
      'Find family-friendly recipes on CRAVE & COOK that are easy to prepare and loved by kids.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    relatedSlugs: ['cookies', 'breakfast', 'snacks', 'italian'],
  },
  {
    slug: 'festive',
    name: 'Festive Recipes',
    shortDesc: 'Cardamom tarts, saffron rice pilafs, celebratory curries, and table centrepieces.',
    intro:
      'Dishes made for sharing around a long table—fragrant with cardamom, roasted nuts, slow-simmered spices, and bright citrus.',
    seoTitle: 'Festive Recipes — Celebratory Mains, Pilafs & Patisserie Tarts',
    metaDescription:
      'Plan memorable gatherings with CRAVE & COOK festive recipes, serving scalers, and menu planning tools.',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    relatedSlugs: ['indian', 'desserts', 'cakes-baking', 'dinner'],
  },
  {
    slug: 'gluten-free',
    name: 'Gluten-Free Recipes',
    shortDesc: 'Naturally gluten-free rice bowls, lentil stews, nut tarts, and herb salads.',
    intro:
      'Naturally gluten-free cooking centred on rice, quinoa, chickpeas, lentils, corn, fresh produce, and almond flour bakes.',
    seoTitle: 'Gluten-Free Recipes — Naturally Wholesome Bowls & Curries',
    metaDescription:
      'Explore naturally gluten-free meals and snacks on CRAVE & COOK with clear ingredient notes.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    relatedSlugs: ['vegan', 'healthy', 'indian', 'salads-bowls'],
  },
  {
    slug: 'salads-bowls',
    name: 'Salads & Bowls',
    shortDesc: 'Layered harvest bowls, citrus-herb salads, warm quinoa plates, and dressings.',
    intro:
      'Building a memorable salad or bowl is an exercise in contrast: crisp greens, warm roasted roots, creamy dressings, and toasted seeds.',
    seoTitle: 'Salads & Bowls — Vibrant Grain Plates & Crisp Dressings',
    metaDescription:
      'Discover layered salads and nourish bowls on CRAVE & COOK with homemade dressings and nutrition estimates.',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    relatedSlugs: ['healthy', 'lunch', 'vegetarian', 'vegan'],
  },
];

export const HOME_FEATURED_CATEGORIES = CATEGORIES.filter((c) => c.featuredOnHome).slice(0, 16);
