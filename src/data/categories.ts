export interface CategoryItem {
  slug: string;
  name: string;
  shortDesc: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  iconKey:
    | 'flame'
    | 'coffee'
    | 'utensils'
    | 'chef-hat'
    | 'leaf'
    | 'sprout'
    | 'heart-pulse'
    | 'pizza'
    | 'soup'
    | 'citrus'
    | 'globe'
    | 'cake'
    | 'cupcake'
    | 'cookie'
    | 'sandwich'
    | 'sparkles'
    | 'glass'
    | 'dumbbell'
    | 'salad'
    | 'zap'
    | 'wallet'
    | 'smile'
    | 'party'
    | 'wheat-off'
    | 'snowflake'
    | 'ice-cream'
    | 'martini'
    | 'croissant'
    | 'beef'
    | 'fish'
    | 'drumstick';
  featuredOnHome?: boolean;
  trimBorder?: boolean;
  relatedSlugs: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'breakfast',
    name: 'Breakfast Recipes',
    shortDesc: 'Warm oat bowls, fluffy pancakes, poha, idli, masala dosa, and bright morning plates.',
    intro:
      'Start your morning with recipes designed for steady energy—from five-minute citrus yogurt bowls and soaked oats to crispy parathas and golden buttermilk pancakes.',
    seoTitle: 'Breakfast Recipes — Wholesome Morning Bowls, Pancakes & Warm Classics',
    metaDescription:
      'Browse nourishing breakfast recipes on CRAVE & COOK including poha, aloo paratha, pancakes, oats, idli, dosa, and smoothies.',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    iconKey: 'coffee',
    featuredOnHome: true,
    relatedSlugs: ['healthy', 'smoothies-juices', 'lunch'],
  },
  {
    slug: 'lunch',
    name: 'Lunch Recipes',
    shortDesc: 'Balanced grain bowls, vibrant salads, warm wraps, and midday pasta plates.',
    intro:
      'Midday meals should satisfy without weighing down the afternoon. Explore layered harvest bowls, grilled paneer sandwiches, and quick skillet meals.',
    seoTitle: 'Lunch Recipes — Balanced Bowls, Salads & Midday Comforts',
    metaDescription:
      'Find fresh, practical lunch recipes on CRAVE & COOK with clear prep times, scaling tools, and estimated nutrition details.',
    image: '/assets/aistudio/IMG_20261220_003140_601_7f857826.jpg',
    trimBorder: true,
    iconKey: 'utensils',
    featuredOnHome: true,
    relatedSlugs: ['salads-bowls', 'healthy', 'budget-friendly', 'dinner'],
  },
  {
    slug: 'dinner',
    name: 'Dinner Recipes',
    shortDesc: 'Weeknight pastas, comforting curries, roasted traybakes, and unhurried suppers.',
    intro:
      'Whether you have twenty minutes after work or a slow Sunday evening, these dinner recipes focus on layered flavour, dependable pantry ingredients, and minimal cleanup.',
    seoTitle: 'Dinner Recipes — Satisfying Weeknight Meals & Comforting Suppers',
    metaDescription:
      'Explore dinner recipes on CRAVE & COOK from quick weeknight pastas and stir-fries to slow-simmered curries and hearty bowls.',
    image: '/assets/aistudio/IMG_20261220_003515_735_b817a5a4.jpg',
    trimBorder: true,
    iconKey: 'chef-hat',
    featuredOnHome: true,
    relatedSlugs: ['international', 'pasta', 'casserole', 'soup'],
  },
  {
    slug: 'low-carb',
    name: 'Low Carb Recipes',
    shortDesc: 'Herb-roasted vegetables, cauliflower bowls, leafy salads, and light soups.',
    intro:
      'Lighter, vegetable-rich plates that focus on crisp greens, roasted brassicas, healthy oils, and savoury proteins.',
    seoTitle: 'Low Carb Recipes — Roasted Vegetables, Salads & Light Mains',
    metaDescription:
      'Discover flavourful low-carb recipes on CRAVE & COOK designed with fresh produce and herbs.',
    image: '/assets/aistudio/IMG_20261220_000600_308_b25bae45.jpg',
    trimBorder: true,
    iconKey: 'salad',
    relatedSlugs: ['healthy', 'salads-bowls', 'gluten-free', 'dinner'],
  },
  {
    slug: 'healthy',
    name: 'Healthy Recipes',
    shortDesc: 'Nutrient-dense bowls, fibre-rich breakfasts, light broths, and balanced plates.',
    intro:
      'Everyday cooking centred on whole ingredients, gentle cooking methods, and balanced portions of fibre, protein, and nourishing fats.',
    seoTitle: 'Healthy Recipes — Balanced, Whole-Ingredient Cooking',
    metaDescription:
      'Cook nourishing, balanced meals with CRAVE & COOK healthy recipes featuring transparent estimated nutrition.',
    image: '/assets/aistudio/IMG_20261220_010632_460_1adea3a9.jpg',
    trimBorder: true,
    iconKey: 'heart-pulse',
    featuredOnHome: true,
    relatedSlugs: ['salads-bowls', 'low-carb', 'breakfast', 'gluten-free'],
  },
  {
    slug: 'gluten-free',
    name: 'Gluten-Free Recipes',
    shortDesc: 'Naturally gluten-free rice bowls, lentil stews, sorbets, and herb salads.',
    intro:
      'Naturally gluten-free cooking centred on rice, quinoa, chickpeas, lentils, corn, fresh fruit, and almond flour bakes.',
    seoTitle: 'Gluten-Free Recipes — Naturally Wholesome Bowls & Sweets',
    metaDescription:
      'Explore naturally gluten-free meals and desserts on CRAVE & COOK with clear ingredient notes.',
    image: '/assets/aistudio/IMG_20261220_010424_195_98131c7b.jpg',
    trimBorder: true,
    iconKey: 'wheat-off',
    relatedSlugs: ['healthy', 'low-carb', 'salads-bowls', 'international'],
  },
  {
    slug: 'international',
    name: 'International Recipes',
    shortDesc: 'A delicious collection of popular global cuisines...',
    intro:
      'Explore beloved dishes from around the world—from wok-tossed noodles and zesty tacos to creamy herb pastas and vibrant street-style plates crafted for home kitchens.',
    seoTitle: 'International Recipes — Popular Global Cuisines & World Classics',
    metaDescription:
      'Explore International Recipes on CRAVE & COOK featuring a delicious collection of popular global cuisines, noodles, tacos, pasta, and everyday world favourites.',
    image: '/assets/aistudio/category-international-recipes.png',
    trimBorder: true,
    iconKey: 'chef-hat',
    featuredOnHome: true,
    relatedSlugs: ['pasta', 'pizza', 'dinner', 'street-food'],
  },
  {
    slug: 'indian-sweets',
    name: 'Indian Sweets',
    shortDesc: 'Traditional and popular Indian sweet recipes...',
    intro:
      'Celebrate timeless Indian mithai made cleanly at home—from warm syrup-soaked gulab jamun and crispy jalebi to festive motichoor laddu, kaju katli, rasgulla, and cardamom peda.',
    seoTitle: 'Indian Sweets — Traditional Mithai, Festive Laddus & Classic Desserts',
    metaDescription:
      'Discover traditional and popular Indian sweet recipes on CRAVE & COOK including gulab jamun, laddu, kaju katli, peda, rasgulla, and festive mithai.',
    image: '/assets/aistudio/category-indian-sweets.png',
    trimBorder: true,
    iconKey: 'sparkles',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'no-bake', 'cookies', 'street-food'],
  },
  {
    slug: 'pizza',
    name: 'Pizza Recipe',
    shortDesc: 'Hand-stretched crusts, bubbling mozzarella, tangy tomato sauce, and crisp oven-baked slices.',
    intro:
      'From classic Margherita and pepperoni-style pies to crisp flatbreads and vegetable-loaded crusts, explore homemade pizza ideas crafted for chewy edges and golden bottoms.',
    seoTitle: 'Pizza Recipe — Homemade Crusts, Sauces & Crispy Baked Slices',
    metaDescription:
      'Explore homemade Pizza Recipe ideas on CRAVE & COOK with dough ratios, baking temperatures, and crisp oven techniques.',
    image: '/assets/aistudio/IMG_20261220_223749_666_4a51f3f5.jpg',
    trimBorder: true,
    iconKey: 'pizza',
    featuredOnHome: true,
    relatedSlugs: ['international', 'bread-baking', 'dinner', 'casserole'],
  },
  {
    slug: 'pasta',
    name: 'Pasta Recipe',
    shortDesc: 'Silky tomato penne, creamy herb sauces, roasted garlic tagliatelle, and comforting pasta bowls.',
    intro:
      'Explore approachable pasta dishes built on properly salted boiling water, glossy emulsified sauces, ripe cherry tomatoes, fresh basil, and crisp grated cheese.',
    seoTitle: 'Pasta Recipe — Creamy Sauces, Tomato Penne & Weeknight Pasta Bowls',
    metaDescription:
      'Discover delicious Pasta Recipe ideas on CRAVE & COOK with clear boiling times, silky sauce tips, and serving scalers.',
    image: '/assets/aistudio/IMG_20261220_230002_577_c627f2e2.jpg',
    trimBorder: true,
    iconKey: 'utensils',
    featuredOnHome: true,
    relatedSlugs: ['international', 'pizza', 'dinner', 'casserole'],
  },
  {
    slug: 'casserole',
    name: 'Casserole Recipe',
    shortDesc: 'Bubbling cheesy bakes, tender roasted vegetables, pasta gratins, and comforting one-dish dinners.',
    intro:
      'Gather everyone around a golden, bubbling baking dish. Casserole cooking layers tender vegetables, hearty grains or pasta, savoury sauces, and melted cheese for effortless oven-to-table comfort.',
    seoTitle: 'Casserole Recipe — Comforting Cheesy Oven Bakes & One-Dish Meals',
    metaDescription:
      'Discover hearty Casserole Recipe ideas on CRAVE & COOK designed for simple oven prep, golden tops, and easy family dinners.',
    image: '/assets/aistudio/IMG_20261220_224124_973_b6bb29d5.jpg',
    iconKey: 'utensils',
    featuredOnHome: true,
    relatedSlugs: ['dinner', 'pizza', 'air-fryer', 'crockpot'],
  },
  {
    slug: 'air-fryer',
    name: 'Air Fryer Recipe',
    shortDesc: 'Crispy golden potatoes, roasted vegetables, quick weeknight bites, and low-oil favourites.',
    intro:
      'Rapid hot-air circulation delivers deeply crisp edges in a fraction of standard oven time using minimal oil. Explore fast vegetable roasts, golden potatoes, and easy weeknight mains.',
    seoTitle: 'Air Fryer Recipe — Crispy Vegetables, Potatoes & Fast Weeknight Meals',
    metaDescription:
      'Cook crispy, fast Air Fryer Recipe dishes on CRAVE & COOK with practical timing, temperature tips, and simple pantry seasoning.',
    image: '/assets/aistudio/IMG_20261220_224126_780_a10e8322.jpg',
    iconKey: 'zap',
    featuredOnHome: true,
    relatedSlugs: ['casserole', 'pizza', 'healthy', 'dinner'],
  },
  {
    slug: 'crockpot',
    name: 'Crockpot Recipes',
    shortDesc: 'Slow-simmered stews, tender pot roasts, hearty soups, and effortless hands-off dinners.',
    intro:
      'Let gentle, steady heat do the work. Explore comforting slow-cooker meals—rich stews, tender vegetables, savoury broths, and easy set-and-forget family dinners.',
    seoTitle: 'Crockpot Recipes — Slow-Cooked Stews, Soups & Effortless Dinners',
    metaDescription:
      'Discover comforting Crockpot Recipes on CRAVE & COOK crafted for simple prep, rich slow-simmered flavour, and hands-off weeknight dinners.',
    image: '/assets/aistudio/IMG_20261220_231136_866_c2520971.jpg',
    trimBorder: true,
    iconKey: 'soup',
    featuredOnHome: true,
    relatedSlugs: ['soup', 'casserole', 'air-fryer', 'dinner'],
  },
  {
    slug: 'soup',
    name: 'Soup Recipes',
    shortDesc: 'Creamy tomato basil, classic mushroom, comforting chicken noodle, and sweet corn soup.',
    intro:
      'Warm, restorative bowls built on slow-simmered aromatics, velvety vegetable purees, and balanced seasoning—ideal for cosy dinners or light midday meals.',
    seoTitle: 'Soup Recipes — Tomato, Mushroom, Chicken Noodle & Sweet Corn Soups',
    metaDescription:
      'Cook comforting homemade soups on CRAVE & COOK including creamy tomato soup, classic mushroom soup, chicken noodle soup, and sweet corn soup.',
    image: '/src/assets/images/cat_soup_bowl_1797701569632.jpg',
    iconKey: 'soup',
    featuredOnHome: true,
    relatedSlugs: ['dinner', 'lunch', 'healthy', 'crockpot'],
  },
  {
    slug: 'salads-bowls',
    name: 'Salad & Bowl Recipes',
    shortDesc: 'Layered harvest bowls, citrus-herb salads, warm quinoa plates, and dressings.',
    intro:
      'Building a memorable salad or bowl is an exercise in contrast: crisp greens, warm roasted roots, creamy dressings, and toasted seeds.',
    seoTitle: 'Salad & Bowl Recipes — Vibrant Grain Plates & Crisp Dressings',
    metaDescription:
      'Discover layered salads and nourish bowls on CRAVE & COOK with homemade dressings and nutrition estimates.',
    image: '/assets/aistudio/IMG_20261219_234044_326_a4b33d10.jpg',
    trimBorder: true,
    iconKey: 'salad',
    relatedSlugs: ['healthy', 'lunch', 'low-carb', 'gluten-free'],
  },
  {
    slug: 'kids-friendly',
    name: 'Kids Recipes',
    shortDesc: 'Mild creamy pastas, fluffy pancakes, cupcakes, fruit cups, and gentle flavours.',
    intro:
      'Approachable textures and gentle seasoning that appeal to younger palates while remaining genuinely enjoyable for adults at the same table.',
    seoTitle: 'Kids Recipes — Mild, Fun & Nourishing Family Favourites',
    metaDescription:
      'Find family-friendly recipes on CRAVE & COOK that are easy to prepare and loved by kids.',
    image: '/assets/aistudio/IMG_20261220_001306_355_5f0529d6.jpg',
    trimBorder: true,
    iconKey: 'smile',
    relatedSlugs: ['cupcakes-muffins', 'cookies', 'breakfast', 'street-food'],
  },
  {
    slug: 'street-food',
    name: 'Street Food Recipes',
    shortDesc: 'Tangy chaat bowls, crispy pani puri, skillet tacos, and bold market favourites.',
    intro:
      'Vibrant, high-contrast flavours inspired by bustling street stalls—bright chutneys, crunchy toppings, and freshly griddled bites made cleanly at home.',
    seoTitle: 'Street Food Recipes — Tangy Chaat, Pani Puri & Bold Bites',
    metaDescription:
      'Recreate vibrant street food classics at home with CRAVE & COOK step-by-step recipes.',
    image: '/src/assets/images/cat_burger_snacks_1797699373512.jpg',
    iconKey: 'sparkles',
    relatedSlugs: ['indian-sweets', 'international', 'budget-friendly'],
  },
  {
    slug: 'budget-friendly',
    name: 'Budget Recipes',
    shortDesc: 'Pantry-smart lentil curries, seasonal vegetable pastas, and thrifty oat bakes.',
    intro:
      'Great cooking never requires luxury ingredients. These recipes turn affordable staples—lentils, oats, rice, pasta, and seasonal vegetables—into memorable meals.',
    seoTitle: 'Budget Recipes — Wholesome Meals on a Smart Budget',
    metaDescription:
      'Save on groceries without sacrificing flavour using CRAVE & COOK budget recipes and cost calculators.',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    iconKey: 'wallet',
    relatedSlugs: ['lunch', 'dinner', 'pasta', 'street-food'],
  },
  {
    slug: 'cookies',
    name: 'Cookies Recipes',
    shortDesc: 'Crisp-edged oat cookies, almond biscotti, and spiced brown-butter rounds.',
    intro:
      'Small-batch cookie recipes tested for dependable spread, chewy centres, and crisp golden edges—easy to scale for gifting or tea breaks.',
    seoTitle: 'Cookies Recipes — Crisp, Chewy & Small-Batch Bakes',
    metaDescription:
      'Bake small-batch cookies on CRAVE & COOK with clear dough chilling times and scalable ingredient lists.',
    image: '/assets/aistudio/IMG_20261219_231743_063_4b4b56c7.jpg',
    trimBorder: true,
    iconKey: 'cookie',
    relatedSlugs: ['cakes-baking', 'brownies-bars', 'kids-friendly', 'indian-sweets'],
  },
  {
    slug: 'cakes-baking',
    name: 'Cake Recipes',
    shortDesc: 'Rich chocolate fudge, classic vanilla sponge, red velvet layers, and Black Forest cake.',
    intro:
      'Reliable celebration and teatime cakes crafted with metric weights, balanced moisture, and clear step-by-step frosting guidance.',
    seoTitle: 'Cake Recipes — Chocolate, Vanilla, Red Velvet & Black Forest Cakes',
    metaDescription:
      'Bake moist chocolate, vanilla, red velvet, and Black Forest cakes on CRAVE & COOK with exact measurements and scaling.',
    image: '/src/assets/images/cat_chocolate_cake_1797699375057.jpg',
    iconKey: 'cake',
    featuredOnHome: true,
    relatedSlugs: ['cupcakes-muffins', 'cheesecakes', 'brownies-bars', 'bread-baking'],
  },
  {
    slug: 'cupcakes-muffins',
    name: 'Cupcake & Muffin Recipes',
    shortDesc: 'Frosted chocolate and vanilla cupcakes, blueberry crumb muffins, and tender banana bakes.',
    intro:
      'Portioned joy in every paper liner—light, domed cupcakes topped with silky buttercream and wholesome breakfast muffins bursting with fresh fruit.',
    seoTitle: 'Cupcake & Muffin Recipes — Frosted Cupcakes & Bakery Muffins',
    metaDescription:
      'Bake fluffy chocolate cupcakes, vanilla cupcakes, blueberry muffins, and banana muffins on CRAVE & COOK.',
    image: '/assets/aistudio/IMG_20261220_002313_874_a6ac52f4.jpg',
    trimBorder: true,
    iconKey: 'cupcake',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'cookies', 'kids-friendly'],
  },
  {
    slug: 'brownies-bars',
    name: 'Brownie & Dessert Bar Recipes',
    shortDesc: 'Fudgy dark chocolate brownies, toasted walnut squares, lemon bars, and caramel layers.',
    intro:
      'Crisp crinkle tops, glossy ganache, tart citrus curds, and buttery shortbread bases baked cleanly in one square pan.',
    seoTitle: 'Brownie & Dessert Bar Recipes — Fudgy Brownies & Layered Bars',
    metaDescription:
      'Discover fudgy brownies, walnut brownies, lemon dessert bars, and chocolate caramel bars on CRAVE & COOK.',
    image: '/assets/aistudio/IMG_20261219_232306_014_2596b062.jpg',
    trimBorder: true,
    iconKey: 'cookie',
    relatedSlugs: ['cakes-baking', 'cookies', 'no-bake'],
  },
  {
    slug: 'cheesecakes',
    name: 'Cheesecake Recipes',
    shortDesc: 'Creamy New York baked, strawberry swirl, blueberry compote, and no-bake cheesecakes.',
    intro:
      'Velvety cream cheese fillings over crisp buttery biscuit crusts—covering slow-baked classics and quick chilled no-bake cheesecakes.',
    seoTitle: 'Cheesecake Recipes — New York, Strawberry, Blueberry & No-Bake',
    metaDescription:
      'Bake silky New York cheesecake, strawberry cheesecake, blueberry cheesecake, and easy no-bake cheesecake on CRAVE & COOK.',
    image: '/src/assets/images/cat_cheesecake_berry_1797699373687.jpg',
    iconKey: 'cake',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'no-bake'],
  },
  {
    slug: 'bread-baking',
    name: 'Bread & Baking Recipes',
    shortDesc: 'Homemade sandwich loaves, crisp garlic herb bread, flaky croissants, and cinnamon rolls.',
    intro:
      'Warm oven aromas start here—reliable yeast doughs, savoury herb flatbreads, laminated croissants, and gooey glazed breakfast rolls.',
    seoTitle: 'Bread & Baking Recipes — Homemade Bread, Garlic Bread, Croissants & Rolls',
    metaDescription:
      'Bake homemade bread, garlic bread, golden croissants, and soft cinnamon rolls on CRAVE & COOK with gram-precise steps.',
    image: '/src/assets/images/cat_bakery_bread_1797699374669.jpg',
    iconKey: 'croissant',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'breakfast', 'cookies', 'pizza'],
  },
  {
    slug: 'ice-cream-frozen',
    name: 'Ice Cream & Frozen Dessert Recipes',
    shortDesc: 'Creamy chocolate & vanilla ice cream, bright mango sorbet, and berry frozen yogurt.',
    intro:
      'Scoopable homemade treats chilled cleanly without fancy machines—rich cream bases, ripe mango sorbets, and tangy strawberry frozen yogurt.',
    seoTitle: 'Ice Cream & Frozen Dessert Recipes — Ice Cream, Sorbet & Frozen Yogurt',
    metaDescription:
      'Make chocolate ice cream, vanilla ice cream, mango sorbet, and strawberry frozen yogurt at home on CRAVE & COOK.',
    image: '/assets/aistudio/IMG_20261219_231859_880_8c743c7a.jpg',
    trimBorder: true,
    iconKey: 'ice-cream',
    featuredOnHome: true,
    relatedSlugs: ['cakes-baking', 'no-bake', 'kids-friendly', 'smoothies-juices'],
  },
  {
    slug: 'no-bake',
    name: 'No-Bake Recipes',
    shortDesc: 'Layered mango cups, fruit cream bowls, chocolate biscuit cake, and quick chilled treats.',
    intro:
      'Zero oven heat required—elegant layered cups, creamy chilled bites, and rich chocolate treats ready in minutes and set in the fridge.',
    seoTitle: 'No-Bake Recipes — Mango Cups, Biscuit Cake & Chilled Desserts',
    metaDescription:
      'Discover easy no-bake mango dessert cups, fruit cream cups, chocolate biscuit cake, and chilled treats on CRAVE & COOK.',
    image: '/assets/aistudio/IMG_20261219_232226_796_a1eff4c5.jpg',
    trimBorder: true,
    iconKey: 'snowflake',
    relatedSlugs: ['cakes-baking', 'cheesecakes', 'ice-cream-frozen', 'indian-sweets'],
  },
  {
    slug: 'smoothies-juices',
    name: 'Drinks, Coffee & Smoothie Recipes',
    shortDesc: 'Mango and blueberry smoothies, iced coffee, fresh citrus juices, and milkshakes.',
    intro:
      'Refreshing café-style beverages and blended smoothies crafted with ripe fruit, cold-brewed coffee, cocoa, and gentle spices.',
    seoTitle: 'Drinks, Coffee & Smoothie Recipes — Iced Coffee, Shakes & Juices',
    metaDescription:
      'Blend mango smoothies, blueberry smoothies, iced coffee, fresh juices, and chocolate milkshakes on CRAVE & COOK.',
    image: '/assets/aistudio/file_000000001ca882118a30d6c4ba3d3697_4e1f8941.png',
    trimBorder: true,
    iconKey: 'glass',
    featuredOnHome: true,
    relatedSlugs: ['breakfast', 'healthy', 'ice-cream-frozen'],
  },
];

export const HOME_FEATURED_CATEGORIES = CATEGORIES.filter((c) => c.featuredOnHome);
