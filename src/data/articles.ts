export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleIdeaItem {
  number: number;
  title: string;
  cookTime: string;
  nutritionEstimate: string;
  ingredients: string[];
  prep: string;
  tipOrAlternative?: string;
}

export interface SpiceProfile {
  name: string;
  hindiName: string;
  flavourProfile: string;
  uses: string;
  pairings: string;
}

export interface WeeklyPlanRow {
  day: string;
  breakfast: string;
  lunch: string;
  snack: string;
  dinner: string;
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  introduction: string[];
  practicalTips: string[];
  faqs: ArticleFaq[];
  // Optional structured payloads per article
  ideas?: ArticleIdeaItem[];
  spices?: SpiceProfile[];
  spiceBlends?: {name: string; composition: string; bestFor: string}[];
  buyingAndStorage?: {title: string; detail: string}[];
  weeklyGuideSections?: {heading: string; paragraphs: string[]}[];
  sampleWeek?: WeeklyPlanRow[];
}

export const ARTICLES: Article[] = [
  {
    slug: '15-easy-healthy-breakfast-ideas',
    title: '15 Easy and Healthy Breakfast Ideas to Start Your Day',
    subtitle: 'Practical, flavour-forward morning meals built from everyday pantry staples—no complicated prep required.',
    category: 'Breakfast & Nutrition',
    publishedAt: '2026-12-15',
    readTime: '11 min read',
    author: 'Vaishnavi Tomar',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    imageAlt: 'Wholesome morning oat and fruit bowl on cream linen table',
    seoTitle: '15 Easy and Healthy Breakfast Ideas to Start Your Day',
    metaDescription:
      'Explore 15 quick, nutritious breakfast ideas with ingredients, preparation steps, cooking times, and estimated nutrition on CRAVE & COOK.',
    introduction: [
      'A calm, sustaining breakfast sets the rhythm for your entire morning. Too often, busy schedules push people toward either skipping the first meal altogether or reaching for quick pastries that leave energy crashing an hour later.',
      'The secret to a reliable weekday breakfast is pairing slow-digesting complex carbohydrates or fibre with protein and a small portion of healthy fat. Below are 15 straightforward ideas—spanning warm Indian classics, quick bowls, savoury plates, and five-minute blends—that rely on accessible ingredients.',
    ],
    ideas: [
      {
        number: 1,
        title: 'Cardamom Berry & Yogurt Rolled Oats',
        cookTime: '7 mins',
        nutritionEstimate: '~340 kcal · 13g protein · 50g carbs · 9g fat (estimate)',
        ingredients: ['45g rolled oats', '200ml milk or plant milk', '1/4 tsp cardamom', '2 tbsp Greek yogurt', 'fresh berries', '6 toasted almonds'],
        prep: 'Simmer oats, milk, and cardamom for 5–6 minutes until creamy. Spoon yogurt into the centre and top with berries and toasted almonds.',
      },
      {
        number: 2,
        title: 'Vegetable Besan (Chickpea Flour) Chilla',
        cookTime: '12 mins',
        nutritionEstimate: '~290 kcal · 14g protein · 34g carbs · 10g fat (estimate)',
        ingredients: ['80g besan (chickpea flour)', '120ml water', 'finely chopped onion, tomato & coriander', '1/4 tsp turmeric', '1/2 tsp cumin seeds', '1 tsp oil'],
        prep: 'Whisk besan, water, spices, and salt into a pourable batter, fold in vegetables, and pan-cook on a lightly oiled skillet for 2–3 minutes per side.',
      },
      {
        number: 3,
        title: 'Lemon-Dill Avocado & Egg Toast',
        cookTime: '6 mins',
        nutritionEstimate: '~360 kcal · 15g protein · 28g carbs · 21g fat (estimate)',
        ingredients: ['2 slices whole-grain sourdough', '1/2 ripe avocado', '2 eggs (boiled or poached)', 'lemon juice', 'chilli flakes', 'sea salt'],
        prep: 'Toast sourdough until crisp. Mash avocado with lemon juice and salt, spread on toast, and top with warm poached or sliced boiled eggs.',
      },
      {
        number: 4,
        title: 'Spiced Poha with Peanuts & Curry Leaves',
        cookTime: '12 mins',
        nutritionEstimate: '~310 kcal · 7g protein · 52g carbs · 8g fat (estimate)',
        ingredients: ['80g flattened thick rice (poha)', '1 tbsp roasted peanuts', '1/2 tsp mustard seeds', '8 curry leaves', '1/4 tsp turmeric', '1 small onion', 'lemon wedge'],
        prep: 'Rinse poha briefly and drain. Temper mustard seeds, curry leaves, onion, and turmeric in oil, toss in softened poha for 3 minutes, and finish with peanuts and lemon.',
      },
      {
        number: 5,
        title: 'Overnight Chia & Mango Yogurt Parfait',
        cookTime: '5 mins prep (overnight chill)',
        nutritionEstimate: '~320 kcal · 12g protein · 40g carbs · 12g fat (estimate)',
        ingredients: ['2 tbsp chia seeds', '150ml milk or soy milk', '3 tbsp plain yogurt', '1/2 diced mango', '1 tsp pumpkin seeds'],
        prep: 'Stir chia seeds into milk and chill overnight. Layer thick pudding with yogurt, fresh mango cubes, and pumpkin seeds in the morning.',
      },
      {
        number: 6,
        title: 'Spinach, Mushroom & Herb Omelette',
        cookTime: '8 mins',
        nutritionEstimate: '~275 kcal · 18g protein · 5g carbs · 20g fat (estimate)',
        ingredients: ['2–3 eggs', '50g sliced mushrooms', '1 handful baby spinach', '1 tsp olive oil', 'black pepper', '1 slice toast'],
        prep: 'Sauté mushrooms until golden, wilt spinach, pour whisked seasoned eggs over top, and fold gently once just set.',
      },
      {
        number: 7,
        title: 'Warm Moong Dal & Ginger Porridge',
        cookTime: '15 mins',
        nutritionEstimate: '~280 kcal · 15g protein · 44g carbs · 4g fat (estimate)',
        ingredients: ['60g split yellow moong dal', '350ml water', '1/2 tsp grated ginger', '1/4 tsp turmeric', '1/2 tsp roasted cumin powder', '1 tsp ghee'],
        prep: 'Simmer rinsed moong dal with water, ginger, and turmeric until soft and creamy; finish with roasted cumin and ghee.',
      },
      {
        number: 8,
        title: 'Peanut Butter, Banana & Cinnamon Rye Toast',
        cookTime: '4 mins',
        nutritionEstimate: '~350 kcal · 12g protein · 46g carbs · 14g fat (estimate)',
        ingredients: ['2 slices dense rye or seeded toast', '1.5 tbsp unsweetened peanut butter', '1 small sliced banana', 'pinch of cinnamon', '1 tsp flaxseeds'],
        prep: 'Spread peanut butter over warm toast, layer banana coins, and dust with cinnamon and ground flaxseeds.',
      },
      {
        number: 9,
        title: 'Cottage Cheese (Paneer) Bhurji Wrap',
        cookTime: '12 mins',
        nutritionEstimate: '~380 kcal · 20g protein · 32g carbs · 18g fat (estimate)',
        ingredients: ['100g crumbled paneer', '1 small tomato & onion', '1/4 tsp turmeric', '1/2 tsp cumin', '1 whole-wheat roti or tortilla'],
        prep: 'Sauté onion, tomato, and spices for 4 minutes, toss in crumbled paneer for 3 minutes, and roll inside a warm whole-wheat flatbread.',
      },
      {
        number: 10,
        title: 'Citrus Ginger & Strawberry Oat Smoothie',
        cookTime: '4 mins',
        nutritionEstimate: '~225 kcal · 9g protein · 35g carbs · 5g fat (estimate)',
        ingredients: ['150g strawberries', '200ml orange juice or milk', '100g plain yogurt', '15g oats', '1 tsp grated ginger'],
        prep: 'Blend all ingredients until smooth and pour into a chilled glass.',
      },
      {
        number: 11,
        title: 'Steamed Vegetable Rava (Semolina) Upma',
        cookTime: '14 mins',
        nutritionEstimate: '~320 kcal · 8g protein · 54g carbs · 8g fat (estimate)',
        ingredients: ['75g roasted semolina (sooji)', '200ml hot water', 'diced carrots & green peas', 'mustard seeds', 'curry leaves', '1.5 tsp oil'],
        prep: 'Temper mustard seeds and curry leaves, sauté vegetables, stir in roasted semolina, pour hot water slowly, and steam covered 3 minutes.',
      },
      {
        number: 12,
        title: 'Baked Egg & Tomato Skillet (Shakshuka-Style)',
        cookTime: '15 mins',
        nutritionEstimate: '~310 kcal · 16g protein · 16g carbs · 19g fat (estimate)',
        ingredients: ['200g crushed tomatoes', '1 clove minced garlic', '1/2 tsp cumin & paprika', '2 eggs', 'fresh parsley'],
        prep: 'Simmer seasoned tomatoes for 6 minutes until thickened, crack two eggs into shallow wells, cover, and cook 4–5 minutes until whites set.',
      },
      {
        number: 13,
        title: 'Warm Apple Cinnamon Millet Porridge',
        cookTime: '16 mins',
        nutritionEstimate: '~310 kcal · 8g protein · 55g carbs · 6g fat (estimate)',
        ingredients: ['60g rinsed millet or quinoa', '300ml water or milk', '1/2 diced apple', '1/2 tsp cinnamon', '1 tbsp chopped walnuts'],
        prep: 'Simmer millet with diced apple and cinnamon until tender and fluffy, then scatter walnuts on top.',
      },
      {
        number: 14,
        title: 'Savoury Yogurt & Cucumber Herb Bowl',
        cookTime: '5 mins',
        nutritionEstimate: '~250 kcal · 16g protein · 18g carbs · 12g fat (estimate)',
        ingredients: ['180g thick Greek yogurt', '1/2 diced cucumber', '1 tbsp olive oil', 'fresh mint & dill', '1 slice crusty toast'],
        prep: 'Swirl yogurt in a bowl, top with cucumber, chopped herbs, olive oil, and flaky salt; scoop with warm toast.',
      },
      {
        number: 15,
        title: 'Tofu & Turmeric Vegetable Scramble',
        cookTime: '10 mins',
        nutritionEstimate: '~270 kcal · 19g protein · 12g carbs · 15g fat (estimate)',
        ingredients: ['150g firm tofu crumbled', '1/4 tsp turmeric', '1/2 diced bell pepper', 'handful spinach', '1 tbsp nutritional yeast', '1 tsp olive oil'],
        prep: 'Sauté bell pepper in olive oil for 3 minutes, add crumbled tofu, turmeric, and nutritional yeast for 4 minutes, then fold in spinach until wilted.',
      },
    ],
    practicalTips: [
      'Wash and chop sturdy breakfast vegetables (onions, bell peppers, greens) the evening before so morning cooking takes under 10 minutes.',
      'Keep pre-toasted nuts and seeds in a small glass jar on the counter to add instant crunch, healthy fats, and protein to oats or yogurt.',
      'Balance sweet breakfasts with a source of protein (Greek yogurt, milk, soy milk, nuts, or seeds) for longer satiety.',
    ],
    faqs: [
      {
        question: 'Are nutrition numbers exact for these breakfast ideas?',
        answer: 'No—values are practical estimates based on standard serving sizes. Exact calories and macros vary by ingredient brand, oil quantities, and portion sizes.',
      },
      {
        question: 'Which options work best when I only have 5 minutes?',
        answer: 'Overnight Chia & Mango Parfait, Citrus Ginger Smoothie, Savoury Yogurt Bowl, and Peanut Butter Banana Toast require five minutes or less in the morning.',
      },
    ],
  },
  {
    slug: 'ultimate-guide-to-indian-spices',
    title: 'The Ultimate Guide to Indian Spices: Uses, Flavours and Cooking Tips',
    subtitle: 'Understand aroma, heat, tempering techniques, and thoughtful pairings to cook Indian dishes with confidence.',
    category: 'Culinary Knowledge',
    publishedAt: '2026-12-14',
    readTime: '13 min read',
    author: 'Vaishnavi Tomar',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    imageAlt: 'Indian chickpea masala surrounded by whole star anise, cardamom pods, cinnamon, and ground spices',
    seoTitle: 'The Ultimate Guide to Indian Spices: Uses, Flavours & Tips',
    metaDescription:
      'Master essential Indian spices, flavour profiles, tadka tempering vs slow roasting, classic spice blends, storage, and buying tips.',
    introduction: [
      'Indian cooking is often misunderstood as uniformly fiery, when in reality its soul lies in layered warmth, floral fragrance, gentle earthiness, and bright acidity. Chilli heat is only one note in a vast orchestra.',
      'Knowing whether a spice belongs in hot oil at the start of cooking (tadka/tempering), slow-simmered with tomatoes, or dusted softly at the finish transforms everyday lentils, vegetables, and rice.',
    ],
    spices: [
      {
        name: 'Cumin Seeds',
        hindiName: 'Jeera',
        flavourProfile: 'Warm, earthy, nutty, and slightly smoky.',
        uses: 'Sizzled whole in hot oil or ghee at the very start of dals, curries, and jeera rice; dry-roasted and ground for raita and chaat.',
        pairings: 'Coriander, turmeric, garlic, tomatoes, potatoes.',
      },
      {
        name: 'Coriander Seeds',
        hindiName: 'Dhaniya',
        flavourProfile: 'Citrusy, floral, mild, and gently sweet.',
        uses: 'Ground coriander adds body and fragrant brightness to vegetable sabzis and curry bases without overpowering heat.',
        pairings: 'Cumin, fennel, ginger, lemon, chickpeas.',
      },
      {
        name: 'Turmeric',
        hindiName: 'Haldi',
        flavourProfile: 'Peppery, warm, slightly bitter, golden pigment.',
        uses: 'Added early with sautéed onions or boiling lentils for colour and gentle earthy warmth; never scorch in dry super-hot oil.',
        pairings: 'Black pepper, ginger, coconut milk, lentils, cauliflower.',
      },
      {
        name: 'Green Cardamom',
        hindiName: 'Elaichi',
        flavourProfile: 'Eucalyptus-bright, floral, sweet, and aromatic.',
        uses: 'Lightly bruised pods infuse biryanis, kormas, masala chai, and cardamom desserts like kheer or almond tarts.',
        pairings: 'Saffron, cinnamon, rose water, pistachios, milk.',
      },
      {
        name: 'Black Mustard Seeds',
        hindiName: 'Rai / Sarson',
        flavourProfile: 'Sharp, nutty, pungent pop when toasted in hot oil.',
        uses: 'Essential for South and West Indian tempering (poha, sambar, coconut chutneys) alongside curry leaves.',
        pairings: 'Curry leaves, hing (asafoetida), coconut, tamarind.',
      },
      {
        name: 'Kashmiri Red Chilli Powder',
        hindiName: 'Kashmiri Mirch',
        flavourProfile: 'Vibrant ruby colour with gentle fruity warmth rather than extreme heat.',
        uses: 'Gives rich red colour to gravies, paneer marinades, and lentil tadkas without making dishes overly spicy.',
        pairings: 'Yogurt, ginger, garlic, garam masala, tomatoes.',
      },
      {
        name: 'Cinnamon & Cassia Bark',
        hindiName: 'Dalchini',
        flavourProfile: 'Sweet, woody, warming.',
        uses: 'Simmered whole in pilafs, chana masala, and slow braises; ground into garam masala and chai blends.',
        pairings: 'Cloves, bay leaf, star anise, cardamom, tomatoes.',
      },
      {
        name: 'Fennel Seeds',
        hindiName: 'Saunf',
        flavourProfile: 'Sweet anise-like freshness with cooling finish.',
        uses: 'Used in Kashmiri curries, spiced flatbreads, pickles, and roasted as a post-meal digestive.',
        pairings: 'Ginger, dry mango powder (amchur), potatoes, green peas.',
      },
      {
        name: 'Fenugreek Leaves (Dried)',
        hindiName: 'Kasuri Methi',
        flavourProfile: 'Bittersweet, maple-like savoury aroma.',
        uses: 'Crushed between palms and scattered over tomato-cream curries, paneer dishes, or parathas during the last 2 minutes.',
        pairings: 'Tomatoes, butter/cream, paneer, potatoes, garlic.',
      },
      {
        name: 'Asafoetida',
        hindiName: 'Hing',
        flavourProfile: 'Pungent raw, transforming in hot oil into deep savoury onion-garlic umami.',
        uses: 'A tiny pinch dropped into warm oil before lentils or potato dishes aids flavour depth—especially prized in no-onion/no-garlic cooking.',
        pairings: 'Cumin, mustard seeds, turmeric, lentils, cabbage.',
      },
    ],
    spiceBlends: [
      {
        name: 'Garam Masala',
        composition: 'Toasted cardamom, cinnamon, cloves, black pepper, cumin, coriander, and bay leaf.',
        bestFor: 'Stirred in during the final minutes of cooking curries and dals to preserve volatile sweet aromatics.',
      },
      {
        name: 'Chaat Masala',
        composition: 'Dry mango powder (amchur), black salt (kala namak), roasted cumin, ginger, and black pepper.',
        bestFor: 'Sprinkled raw over fresh fruit, roasted chickpeas, salads, and crispy street snacks for tangy sparkle.',
      },
      {
        name: 'Panch Phoran (Bengali Five-Spice)',
        composition: 'Equal parts whole cumin, fennel, fenugreek, nigella (kalonji), and mustard seeds.',
        bestFor: 'Bloomed whole in hot mustard or neutral oil for pumpkin, potatoes, and stir-fried greens.',
      },
    ],
    buyingAndStorage: [
      {
        title: 'Buy Whole Whenever Possible',
        detail: 'Whole spices retain aromatic oils for 12–24 months, whereas pre-ground spices fade within 4–6 months. A small coffee grinder or mortar and pestle lets you grind small batches fresh.',
      },
      {
        title: 'Store Away from Steam & Sunlight',
        detail: 'Avoid keeping spice jars directly above a boiling stove. Store in airtight glass or tin containers inside a cool, dark cabinet.',
      },
      {
        title: 'Master the Two-Stage Tempering Rule',
        detail: 'Whole spices go into shimmering oil first to bloom; ground spices go in over lower heat with onions or tomatoes so they never scorch bitter.',
      },
    ],
    practicalTips: [
      'Always keep your nose active: whole cumin should smell nutty and pop gently within 15–25 seconds—if it turns black, discard and start fresh.',
      'Toast whole spices dry on low heat for 2–3 minutes before grinding to awaken latent essential oils.',
    ],
    faqs: [
      {
        question: 'Can I make Indian dishes mild without losing flavour?',
        answer: 'Yes—skip green chillies and hot cayenne, and lean on aromatic whole spices like cardamom, cinnamon, cumin, coriander, and Kashmiri chilli.',
      },
      {
        question: 'When do I add garam masala?',
        answer: 'Add it near the very end of simmering or as a finishing garnish so heat does not cook off its delicate top notes.',
      },
    ],
  },
  {
    slug: 'how-to-plan-balanced-weekly-meal-plan',
    title: 'How to Plan a Balanced Weekly Meal Plan',
    subtitle: 'A calm, sustainable framework for planning breakfasts, lunches, dinners, and smart grocery lists without food waste.',
    category: 'Meal Planning & Strategy',
    publishedAt: '2026-12-13',
    readTime: '10 min read',
    author: 'Vaishnavi Tomar',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Balanced meal-prep grain and vegetable bowl with avocado and tahini',
    seoTitle: 'How to Plan a Balanced Weekly Meal Plan — Practical Guide',
    metaDescription:
      'Learn how to build a balanced weekly meal plan covering breakfast, lunch, dinner, grocery shopping, budget strategy, and a sample 7-day plan.',
    introduction: [
      'Meal planning often fails because people design an overly ambitious menu of 21 brand-new recipes in a single week. By Wednesday evening, fatigue sets in and ingredients wilt untouched in the fridge.',
      'An effective weekly plan is not rigid perfection—it is a gentle architecture built around overlapping ingredients, two reliable batch staples, and room for quick ten-minute assembly meals.',
    ],
    weeklyGuideSections: [
      {
        heading: '1. Meal Planning Basics: The 3+2+2 Rule',
        paragraphs: [
          'Instead of cooking seven completely distinct dinners, pick three core mains that yield leftover lunches, two ultra-quick 15-minute assembly nights (like noodles or tacos), and two flexible "clean-out-the-fridge" or eating-out slots.',
          'Check your fridge, freezer, and dry pantry before writing a single item on your shopping list. Building two meals around ingredients you already own immediately cuts grocery bills.',
        ],
      },
      {
        heading: '2. Structuring Breakfast, Lunch & Dinner',
        paragraphs: [
          'Breakfast works best on rotation: choose two weekday anchors (for example, cardamom oats on Mon/Wed/Fri and besan chilla or eggs on Tue/Thu) so mornings feel effortless.',
          'Lunches thrive on planned leftovers or modular grain bowls—cook one pot of quinoa or brown rice and roast one tray of vegetables on Sunday so weekday bowls assemble in three minutes.',
          'Dinners carry the widest variety: balance heavier comfort nights (pasta or creamy curry) with lighter crisp salads or broth-based soups.',
        ],
      },
      {
        heading: '3. Smart Grocery Shopping & Budget Control',
        paragraphs: [
          'Group your grocery list by store section (Fresh Produce, Pantry Grains & Legumes, Dairy/Proteins, Spices & Oils) to prevent impulse detours.',
          'Anchor your protein budget with high-value staples: dried or canned lentils, chickpeas, black beans, rolled oats, seasonal vegetables, eggs, and yogurt cost far less per serving than pre-packaged convenience meals.',
        ],
      },
    ],
    sampleWeek: [
      {
        day: 'Monday',
        breakfast: 'Cardamom Strawberry Oat Bowl',
        lunch: 'Citrus Tahini & Sweet Potato Harvest Bowl',
        snack: 'Roasted Masala Chickpeas',
        dinner: 'Spiced Chickpea & Red Lentil Masala with Rice',
      },
      {
        day: 'Tuesday',
        breakfast: 'Vegetable Besan Chilla & Mint Chutney',
        lunch: 'Leftover Chickpea Masala Wrap',
        snack: 'Apple Slices with Peanut Butter',
        dinner: 'Roasted Garlic & Basil Tagliatelle + Greens',
      },
      {
        day: 'Wednesday',
        breakfast: 'Citrus Ginger Smoothie & Seeded Toast',
        lunch: 'Herb-Roasted Cauliflower Quinoa Salad',
        snack: 'Spiced Oat Almond Cookie + Tea',
        dinner: 'Sesame Ginger Crispy Tofu Noodles',
      },
      {
        day: 'Thursday',
        breakfast: 'Lemon Avocado & Poached Egg Toast',
        lunch: 'Leftover Sesame Noodle Bowl (Cold or Warm)',
        snack: 'Yogurt Cucumber Herb Dip & Crackers',
        dinner: 'Charred Corn & Black Bean Lime Tacos',
      },
      {
        day: 'Friday',
        breakfast: 'Overnight Chia & Berry Parfait',
        lunch: 'Black Bean & Corn Burrito Bowl',
        snack: 'Roasted Nuts & Citrus Segments',
        dinner: 'Vegetable Minestrone Soup & Garlic Bread',
      },
      {
        day: 'Saturday',
        breakfast: 'Spiced Poha with Peanuts & Lemon',
        lunch: 'Warm Caprese & Chickpea Salad',
        snack: 'Fresh Fruit & Herbal Infusion',
        dinner: 'Paneer or Tofu Skillet with Roasted Veg',
      },
      {
        day: 'Sunday',
        breakfast: 'Fig & Yogurt Oat Bowl',
        lunch: 'Leftover Harvest Grain Plate',
        snack: 'Blood Orange Pistachio Almond Tart',
        dinner: 'Fridge-Clear Vegetable Stir-Fry & Jasmine Rice',
      },
    ],
    practicalTips: [
      'Use the CRAVE & COOK Smart Meal Planner to map this template and automatically compile your consolidated grocery checklist.',
      'Shop for hardy produce (carrots, sweet potatoes, cabbage, citrus) to use late in the week, and delicate leafy greens (arugula, spinach, herbs) for Monday through Wednesday.',
    ],
    faqs: [
      {
        question: 'How long does weekly meal planning take once you get used to it?',
        answer: 'Once you keep a running list of 10–12 favourite household meals, planning the week and writing a grocery list takes about 15 minutes.',
      },
      {
        question: 'Can a vegetarian weekly plan provide enough protein?',
        answer: 'Yes—combining lentils, chickpeas, black beans, soy/tofu, yogurt, paneer, nuts, seeds, and whole grains across meals comfortably builds balanced daily protein.',
      },
    ],
  },
  {
    slug: '20-quick-delicious-dinner-recipes',
    title: '20 Quick and Delicious Dinner Recipes for Busy Days',
    subtitle: 'Weeknight-friendly suppers that move from pantry to plate in 15 to 30 minutes with minimal washing up.',
    category: 'Weeknight Cooking',
    publishedAt: '2026-12-12',
    readTime: '14 min read',
    author: 'Vaishnavi Tomar',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    imageAlt: 'Quick artisanal garlic basil pasta prepared for a weeknight dinner',
    seoTitle: '20 Quick and Delicious Dinner Recipes for Busy Days',
    metaDescription:
      'Discover 20 fast, delicious weeknight dinner ideas with ingredients, cooking times, prep instructions, and healthy swaps on CRAVE & COOK.',
    introduction: [
      'After a long day of classes or work, the gap between wanting a warm homemade meal and ordering takeout often comes down to thirty minutes and a sink full of pans.',
      'Every dinner idea below is designed around quick-cooking bases—pasta, flatbreads, red lentils, eggs, tofu, noodles, and crisp vegetables—so dinner hits the table fast without sacrificing real flavour.',
    ],
    ideas: [
      {
        number: 1,
        title: 'Roasted Garlic & Basil Tagliatelle',
        cookTime: '22 mins',
        nutritionEstimate: '~540 kcal (estimate)',
        ingredients: ['tagliatelle', 'olive oil', 'garlic cloves', 'parmesan', 'basil', 'lemon zest'],
        prep: 'Slow-warm sliced garlic in olive oil while pasta boils, then toss pasta with starchy cooking water, parmesan, and basil.',
        tipOrAlternative: 'Healthy swap: stir 2 handfuls of baby spinach into the hot pasta for extra iron and greens.',
      },
      {
        number: 2,
        title: '15-Minute Tomato Chickpea Skillet',
        cookTime: '15 mins',
        nutritionEstimate: '~380 kcal (estimate)',
        ingredients: ['canned chickpeas', 'crushed tomatoes', 'garlic', 'smoked paprika', 'spinach', 'crusty bread'],
        prep: 'Simmer garlic and smoked paprika in olive oil, add tomatoes and chickpeas for 8 minutes, wilt in spinach, and scoop with warm toast.',
        tipOrAlternative: 'Top with crumbled feta or a spoon of plain yogurt.',
      },
      {
        number: 3,
        title: 'Sesame Ginger Crispy Noodle Stir-Fry',
        cookTime: '20 mins',
        nutritionEstimate: '~440 kcal (estimate)',
        ingredients: ['noodles', 'tofu', 'ginger', 'soy sauce', 'rice vinegar', 'bok choy', 'sesame oil'],
        prep: 'Crisp tofu cubes in a skillet, wilt greens with ginger and garlic, and toss with boiled noodles and soy-sesame glaze.',
        tipOrAlternative: 'Use soba or rice noodles for higher fibre or gluten-free dining.',
      },
      {
        number: 4,
        title: 'Charred Corn & Black Bean Lime Tacos',
        cookTime: '18 mins',
        nutritionEstimate: '~390 kcal (estimate)',
        ingredients: ['black beans', 'sweet corn', 'cumin', 'corn tortillas', 'avocado', 'lime'],
        prep: 'Blister corn in a dry hot skillet, warm through with cumin-spiced black beans, and tuck into warm tortillas with avocado and lime.',
        tipOrAlternative: 'Serve over shredded lettuce for a lighter taco salad.',
      },
      {
        number: 5,
        title: 'Quick Spinach & Paneer (or Tofu) Bhurji',
        cookTime: '18 mins',
        nutritionEstimate: '~360 kcal (estimate)',
        ingredients: ['crumbled paneer or firm tofu', 'onion', 'tomato', 'turmeric', 'garam masala', 'baby spinach'],
        prep: 'Sauté onion, tomato, and spices; toss in crumbled paneer and chopped spinach for 4 minutes. Serve with whole-wheat chapati or toast.',
        tipOrAlternative: 'Swap paneer for extra-firm tofu for a lighter plant-based supper.',
      },
      {
        number: 6,
        title: 'Lemon Herb White Bean & Arugula Pasta',
        cookTime: '18 mins',
        nutritionEstimate: '~460 kcal (estimate)',
        ingredients: ['penne or fusilli', 'cannellini beans', 'garlic', 'lemon juice & zest', 'olive oil', 'arugula'],
        prep: 'Toss hot drained pasta with warmed garlic, white beans, olive oil, lemon, and fresh peppery arugula until slightly wilted.',
        tipOrAlternative: 'Use whole-wheat or chickpea pasta to boost fibre and protein.',
      },
      {
        number: 7,
        title: '15-Minute Egg Fried Rice with Peas',
        cookTime: '15 mins',
        nutritionEstimate: '~430 kcal (estimate)',
        ingredients: ['day-old cooked rice', '2 eggs', 'green peas', 'spring onions', 'soy sauce', 'garlic'],
        prep: 'Scramble eggs softly in a hot wok, push aside, toss chilled rice with peas and garlic over high heat, and season with soy sauce.',
        tipOrAlternative: 'Swap half the rice for finely riced cauliflower.',
      },
      {
        number: 8,
        title: 'Mediterranean Chickpea Flatbread Pizza',
        cookTime: '16 mins',
        nutritionEstimate: '~410 kcal (estimate)',
        ingredients: ['whole-wheat pita or flatbread', 'tomato passata', 'olives', 'bell peppers', 'mozzarella or hummus'],
        prep: 'Spread tomato sauce on flatbread, scatter diced vegetables and cheese, and bake at 220°C for 9–10 minutes until crisp.',
        tipOrAlternative: 'Top straight from the oven with fresh oregano and arugula.',
      },
      {
        number: 9,
        title: 'Coconut Red Lentil 25-Minute Soup',
        cookTime: '25 mins',
        nutritionEstimate: '~350 kcal (estimate)',
        ingredients: ['split red lentils', 'light coconut milk', 'vegetable broth', 'ginger', 'curry powder', 'lime'],
        prep: 'Simmer rinsed red lentils with broth, ginger, and curry powder for 16 minutes; swirl in coconut milk and fresh lime juice.',
        tipOrAlternative: 'Use water plus a squeeze of lemon if keeping calories extra light.',
      },
      {
        number: 10,
        title: 'Garlic Butter Mushroom & Pea Risotto-Style Orzo',
        cookTime: '20 mins',
        nutritionEstimate: '~450 kcal (estimate)',
        ingredients: ['orzo pasta', 'sliced mushrooms', 'frozen peas', 'vegetable stock', 'thyme', 'parmesan'],
        prep: 'Sauté mushrooms with thyme, toast dry orzo 1 minute, add warm stock gradually for 10 minutes until creamy, and stir in peas.',
        tipOrAlternative: 'Orzo delivers risotto creaminess in half the time.',
      },
      {
        number: 11,
        title: 'Crispy Pita Fattoush with Halloumi or Chickpeas',
        cookTime: '15 mins',
        nutritionEstimate: '~380 kcal (estimate)',
        ingredients: ['romaine lettuce', 'cucumber', 'cherry tomatoes', 'sumac', 'olive oil', 'lemon', 'toasted pita'],
        prep: 'Pan-sear halloumi slices or warm chickpeas; toss crisp vegetables with lemon-sumac dressing and broken toasted pita chips.',
        tipOrAlternative: 'Use spiced roasted chickpeas for a dairy-free crunch.',
      },
      {
        number: 12,
        title: '20-Minute Tadka Dal with Jeera Rice',
        cookTime: '22 mins',
        nutritionEstimate: '~440 kcal (estimate)',
        ingredients: ['yellow moong or red masoor dal', 'turmeric', 'cumin', 'garlic', 'ghee or oil', 'basmati rice'],
        prep: 'Boil quick-cooking dal with turmeric while rice steams; finish dal with sizzling garlic-cumin tadka.',
        tipOrAlternative: 'Serve with sliced cucumber and tomato salad.',
      },
      {
        number: 13,
        title: 'Pesto Zucchini & Cherry Tomato Gnocchi',
        cookTime: '14 mins',
        nutritionEstimate: '~470 kcal (estimate)',
        ingredients: ['shelf-stable gnocchi', 'cherry tomatoes', 'zucchini ribbons', 'basil pesto'],
        prep: 'Pan-sear gnocchi in 1 tbsp olive oil until blistered, toss with halved cherry tomatoes and zucchini for 4 minutes, and remove from heat to stir in pesto.',
        tipOrAlternative: 'Pan-searing gnocchi skips boiling a second pot.',
      },
      {
        number: 14,
        title: 'Peanut Sesame Cucumber Cold Noodle Salad',
        cookTime: '12 mins',
        nutritionEstimate: '~410 kcal (estimate)',
        ingredients: ['soba or wheat noodles', 'peanut butter', 'soy sauce', 'lime', 'shredded cucumber & carrot', 'edamame'],
        prep: 'Boil and rinse noodles cold, then toss with whisked peanut-lime dressing, crisp shredded vegetables, and shelled edamame.',
        tipOrAlternative: 'Zero stove time needed beyond boiling noodles.',
      },
      {
        number: 15,
        title: '20-Minute Spiced Black Bean & Sweet Potato Hash',
        cookTime: '22 mins',
        nutritionEstimate: '~390 kcal (estimate)',
        ingredients: ['small-diced sweet potato', 'black beans', 'cumin', 'bell pepper', 'cilantro', 'lime'],
        prep: 'Cut sweet potatoes into tiny 1 cm dice so they pan-roast tender in 12 minutes; toss in black beans, bell pepper, and spices.',
        tipOrAlternative: 'Top with a fried egg or sliced avocado.',
      },
      {
        number: 16,
        title: 'Broccoli & Cheddar (or Nutritional Yeast) Baked Potatoes',
        cookTime: '15 mins (microwave + crisp)',
        nutritionEstimate: '~370 kcal (estimate)',
        ingredients: ['baking potatoes', 'steamed broccoli florets', 'plain yogurt', 'sharp cheddar', 'chives'],
        prep: 'Prick and microwave potatoes until tender (8–10 mins), split open, top with steamed broccoli, yogurt, and melted cheese.',
        tipOrAlternative: 'Roasting crisp skins in a 220°C air fryer for the final 4 minutes gives oven-baked texture.',
      },
      {
        number: 17,
        title: 'Miso Ginger Greens & Rice Bowl',
        cookTime: '18 mins',
        nutritionEstimate: '~380 kcal (estimate)',
        ingredients: ['steamed rice', 'white miso paste', 'grated ginger', 'green beans & mushrooms', 'soft-boiled egg or tofu'],
        prep: 'Sauté mushrooms and green beans, whisk miso with warm water and ginger, and spoon over rice with warm tofu or egg.',
        tipOrAlternative: 'Use brown jasmine rice or quinoa for extra fibre.',
      },
      {
        number: 18,
        title: 'Warm Lentil, Roasted Beet & Goat Cheese Salad',
        cookTime: '12 mins (using cooked lentils)',
        nutritionEstimate: '~360 kcal (estimate)',
        ingredients: ['cooked brown or green lentils', 'pre-cooked beets', 'mixed greens', 'walnuts', 'balsamic vinaigrette'],
        prep: 'Warm lentils gently in balsamic vinaigrette, toss over greens with sliced beets, walnuts, and crumbled goat cheese or feta.',
        tipOrAlternative: 'Keep cooked Puy lentils on hand for instant high-fibre dinners.',
      },
      {
        number: 19,
        title: 'Quick Paneer Tikka or Veggie Quesadillas',
        cookTime: '14 mins',
        nutritionEstimate: '~430 kcal (estimate)',
        ingredients: ['flour or corn tortillas', 'spiced peppers & onions', 'grated cheese', 'black beans', 'salsa'],
        prep: 'Fill folded tortillas with spiced peppers, black beans, and cheese; toast in a dry skillet 2 minutes per side until crisp and melted.',
        tipOrAlternative: 'Serve with fresh lime yogurt dip.',
      },
      {
        number: 20,
        title: '15-Minute Garlic Spinach Tortellini Soup',
        cookTime: '15 mins',
        nutritionEstimate: '~395 kcal (estimate)',
        ingredients: ['fresh cheese tortellini', 'vegetable broth', 'crushed tomatoes or herbs', 'baby spinach', 'garlic'],
        prep: 'Simmer garlic in broth, drop in fresh tortellini for 4–5 minutes until tender, wilt in baby spinach, and finish with black pepper.',
        tipOrAlternative: 'Add white beans for extra heartiness.',
      },
    ],
    practicalTips: [
      'Dice dense vegetables smaller on weeknights—1 cm cubes cook in under half the time of large chunks.',
      'Keep a well-stocked trio of quick aromatics (garlic, ginger, spring onions) plus two canned legumes (chickpeas, black beans) for effortless 15-minute meals.',
    ],
    faqs: [
      {
        question: 'How do I make 20-minute dinners taste slow-cooked?',
        answer: 'Use high-impact flavour builders: garlic oil, toasted whole cumin, tomato paste, soy sauce, miso, lemon zest, and fresh herbs at the end.',
      },
    ],
  },
];
