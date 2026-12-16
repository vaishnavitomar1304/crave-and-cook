export interface GuideSection {
  id: string;
  heading: string;
  body: string[];
}

export interface CookingGuide {
  slug: string;
  title: string;
  subcategory: string;
  readTime: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  sections: GuideSection[];
  steps: string[];
  tips: string[];
  faqs: {question: string; answer: string}[];
  relatedSlugs: string[];
}

export const COOKING_GUIDES: CookingGuide[] = [
  {
    slug: 'cooking-basics',
    title: 'Essential Cooking Basics: Heat, Salt & Knife Confidence',
    subcategory: 'Cooking Basics',
    readTime: '8 min guide',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    imageAlt: 'Editorial kitchen table with pasta, fresh herbs, citrus, and vegetables',
    seoTitle: 'Cooking Basics — Heat Control, Seasoning & Knife Foundations',
    metaDescription:
      'Learn essential cooking basics on CRAVE & COOK: pan preheating, layered seasoning, and safe everyday knife technique.',
    intro:
      'Great home cooking rests on three quiet habits rather than expensive gadgets: preheating pans properly, seasoning in layers as ingredients enter the pot, and cutting food into uniform sizes so everything finishes cooking together.',
    sections: [
      {
        id: 'heat-control',
        heading: 'Understanding Pan Heat & Preheating',
        body: [
          'Always warm a dry pan for 60–90 seconds before adding cooking oil, then let the oil shimmer gently before adding onions or vegetables. Cold pans cause sticking and soggy absorption.',
          'Listen to your skillet: a calm, steady sizzle means moisture is evaporating properly for browning; violent smoking means the burner is too high.',
        ],
      },
      {
        id: 'seasoning-layers',
        heading: 'Seasoning in Layers vs Salting at the End',
        body: [
          'Adding a small pinch of salt when sautéing onions draws out moisture so they caramelise faster. Adding final salt after sauces reduce prevents overly salty bowls.',
          'Remember that acidity (lemon juice, lime, vinegar, yogurt) wakes up flat flavours just as effectively as extra salt.',
        ],
      },
    ],
    steps: [
      'Read the entire recipe twice and measure ingredients before turning on the stove (mise en place).',
      'Curl fingertips inward like a gentle claw when holding produce to guide your chef knife safely.',
      'Preheat the pan over medium heat, add oil, wait until fluid and shimmering, then add aromatics.',
      'Taste the dish 2 minutes before serving and adjust salt, pepper, or citrus brightness.',
    ],
    tips: [
      'A damp folded towel under your cutting board keeps it rock-steady on smooth countertops.',
      'Keep a small bowl beside your cutting board for peels and stems so your workspace stays uncluttered.',
    ],
    faqs: [
      {
        question: 'Why does food stick to stainless steel pans?',
        answer: 'Either the pan was not warm enough before adding oil, or you tried flipping ingredients before a natural seared crust released from the metal.',
      },
    ],
    relatedSlugs: ['beginner-cooking', 'food-preparation', 'cooking-techniques'],
  },
  {
    slug: 'kitchen-tips-tricks',
    title: 'Smart Kitchen Tips & Tricks for Faster Everyday Cooking',
    subcategory: 'Kitchen Tips & Tricks',
    readTime: '6 min guide',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    imageAlt: 'Artisanal pasta tossed with olive oil, garlic, and fresh basil',
    seoTitle: 'Kitchen Tips & Tricks — Time-Saving Everyday Culinary Habits',
    metaDescription:
      'Practical kitchen tips and tricks on CRAVE & COOK to save pasta water, zest citrus cleanly, and revive wilted herbs.',
    intro:
      'Small adjustments save remarkable amounts of time and rescue dishes right before serving. Here are dependable everyday techniques tested in home kitchens.',
    sections: [
      {
        id: 'sauce-rescuers',
        heading: 'The Magic of Starchy Pasta Water & Citrus Zest',
        body: [
          'Before draining pasta, always scoop out half a mug of cloudy cooking water. Its dissolved starch emulsifies olive oil and grated cheese into glossy sauces.',
          'Grating citrus zest directly over finished soups, roasted vegetables, or oats delivers intense aroma without watering down texture.',
        ],
      },
      {
        id: 'cleanup-speed',
        heading: 'Clean-As-You-Go Workflow',
        body: [
          'Fill your sink or a large mixing bowl with warm soapy water at the start—rinse knives and measuring cups during the 5 minutes onions simmer.',
        ],
      },
    ],
    steps: [
      'Keep a dedicated mug next to your colander so you never forget to save pasta water.',
      'Warm whole spices dry for 30 seconds in a skillet before crushing for brighter aroma.',
      'Roll firm lemons or limes under your palm on the counter before slicing to extract more juice.',
    ],
    tips: [
      'Store ginger root in the freezer—it grates effortlessly straight from frozen with zero fibrous strings.',
    ],
    faqs: [
      {
        question: 'How do I fix a soup that tastes slightly flat?',
        answer: 'Try adding 1/2 tsp lemon juice or vinegar before reaching for more salt—acidity lifts muted flavours immediately.',
      },
    ],
    relatedSlugs: ['cooking-basics', 'kitchen-organization', 'food-storage-guides'],
  },
  {
    slug: 'baking-guides',
    title: 'Precision Baking Guide: Ratios, Oven Heat & Tender Crumb',
    subcategory: 'Baking Guides',
    readTime: '9 min guide',
    image: '/src/assets/images/recipe_artisan_tart_1797411767281.jpg',
    imageAlt: 'Baked blood orange and pistachio almond tart on stoneware plate',
    seoTitle: 'Baking Guides — Weight Measurements, Oven Temperatures & Crust Tips',
    metaDescription:
      'Master accurate baking with gram weights, cold vs room-temperature butter science, and oven temperature guidance on CRAVE & COOK.',
    intro:
      'Cooking invites improvisation, while baking rewards gentle accuracy. Understanding why recipes specify grams, room-temperature eggs, or chilled pastry lets you bake consistently in any home oven.',
    sections: [
      {
        id: 'weight-vs-volume',
        heading: 'Why Gram Weights Beat Measuring Cups',
        body: [
          'Scooping flour straight from a bag packs up to 25% more flour into a cup, creating dense, dry cakes. Measuring by weight (grams) or spooning-and-levelling guarantees consistent hydration.',
        ],
      },
      {
        id: 'temperature-cues',
        heading: 'Cold Butter for Flakiness, Soft Butter for Creaming',
        body: [
          'Tart shells and flaky biscuits rely on cold pea-sized butter pockets that release steam in a hot oven. Pound cakes and frangipane rely on cool-soft butter (18–20°C) whipped with sugar to trap fine air bubbles.',
        ],
      },
    ],
    steps: [
      'Preheat your oven at least 15 minutes before trays go inside.',
      'Position racks in the centre of the oven unless a tart recipe asks for the lower-middle rack.',
      'Use the CRAVE & COOK Grams to Cups and Oven Temperature Converters before mixing.',
    ],
    tips: [
      'Never open the oven door during the first 60% of cake baking time—sudden cool air can collapse delicate batters.',
    ],
    faqs: [
      {
        question: 'How do I convert fan (convection) oven temperatures?',
        answer: 'Generally reduce conventional recipe temperature by about 15–20°C (25°F) when using a fan-assisted setting, and check a few minutes early.',
      },
    ],
    relatedSlugs: ['ingredient-substitutions', 'cooking-basics', 'kitchen-equipment-guides'],
  },
  {
    slug: 'food-storage-guides',
    title: 'Food Storage Guide: Keeping Produce, Herbs & Pantry Staples Fresh',
    subcategory: 'Food Storage Guides',
    readTime: '7 min guide',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Fresh colourful produce, herbs, and roasted vegetables',
    seoTitle: 'Food Storage Guides — Extend Freshness & Reduce Kitchen Waste',
    metaDescription:
      'Learn how to store leafy greens, fresh herbs, citrus, grains, and cooked leftovers safely to reduce food waste.',
    intro:
      'Proper storage stretches your grocery budget and preserves crunch, colour, and nutrition. Small changes in moisture control and fridge placement double the lifespan of produce.',
    sections: [
      {
        id: 'moisture-balance',
        heading: 'Managing Moisture & Ethylene Gas',
        body: [
          'Keep washed greens dry with a breathable paper towel inside a vented box. Keep ethylene producers (apples, bananas, tomatoes) separate from ethylene-sensitive greens and broccoli.',
        ],
      },
      {
        id: 'pantry-vs-fridge',
        heading: 'What Stays Out vs What Goes Cold',
        body: [
          'Potatoes, sweet potatoes, whole onions, garlic, and uncut winter squash prefer cool, dark, ventilated cupboards—refrigeration turns potato starches sugary and alters texture.',
        ],
      },
    ],
    steps: [
      'Trim fresh coriander or parsley stems and stand upright in a glass with 2 cm water in the refrigerator.',
      'Cool cooked leftovers before sealing in shallow containers and refrigerate within 2 hours.',
      'Label freezer bags or tubs with dish name and date.',
    ],
    tips: ['Freeze leftover tomato paste or minced ginger in 1-tablespoon portions on parchment paper.'],
    faqs: [{question: 'How long do cooked grains keep in the fridge?', answer: 'Cooked rice, quinoa, and pasta typically keep safely for 3 to 4 days when cooled promptly and refrigerated at or below 4°C.'}],
    relatedSlugs: ['food-safety', 'meal-preparation', 'kitchen-organization'],
  },
  {
    slug: 'ingredient-substitutions',
    title: 'Smart Ingredient Substitutions When Your Pantry Runs Short',
    subcategory: 'Ingredient Substitutions',
    readTime: '7 min guide',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    imageAlt: 'Pantry spices, lentils, and wholesome ingredients',
    seoTitle: 'Ingredient Substitutions — Reliable Swaps for Baking & Cooking',
    metaDescription:
      'Reliable culinary substitutions for dairy, eggs, flours, acids, herbs, and spices without sacrificing texture or flavour.',
    intro:
      'Running out of buttermilk, fresh lemon, or a specific spice mid-recipe rarely requires a trip to the store when you understand the culinary role each ingredient plays.',
    sections: [
      {
        id: 'dairy-acid-swaps',
        heading: 'Dairy, Buttermilk & Acid Swaps',
        body: [
          'Need 240 ml buttermilk? Stir 1 tbsp lemon juice or white vinegar into 240 ml milk (or soy milk) and rest 5 minutes.',
          'Plain yogurt thinned with a splash of milk stands in seamlessly for sour cream or heavy cream in warm curries.',
        ],
      },
      {
        id: 'egg-baking-swaps',
        heading: 'Simple Egg & Herb Swaps',
        body: [
          'In quick breads and muffins, 1 tbsp ground flaxseed whisked with 3 tbsp warm water (rested 5 minutes) mimics 1 binding egg.',
          'Dried herbs are roughly three times more concentrated than fresh: swap 1 tbsp fresh chopped herbs for 1 tsp dried.',
        ],
      },
    ],
    steps: [
      'Identify the ingredient’s role first: structure, moisture, fat, acid, or aroma.',
      'Substitute moisture-for-moisture and acid-for-acid rather than random quantities.',
      'Taste and adjust seasoning after substituting salted vs unsalted ingredients.',
    ],
    tips: ['Lime juice, apple cider vinegar, or tamarind pulp can stand in for lemon juice in savoury cooking.'],
    faqs: [{question: 'Can I swap baking powder for baking soda directly?', answer: 'Not 1:1—baking soda is roughly 3–4× stronger and needs an acidic ingredient (yogurt, lemon, brown sugar) to activate.'}],
    relatedSlugs: ['baking-guides', 'cooking-basics', 'healthy-eating-guides'],
  },
  {
    slug: 'healthy-eating-guides',
    title: 'Healthy Eating Guide: Building Satisfying, Balanced Plates',
    subcategory: 'Healthy Eating Guides',
    readTime: '8 min guide',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Balanced harvest bowl with vegetables, quinoa, avocado, and seeds',
    seoTitle: 'Healthy Eating Guides — Balanced Plate Architecture & Practical Habits',
    metaDescription:
      'Build nourishing everyday plates with CRAVE & COOK: balancing fibre, protein, whole grains, and healthy fats without strict dieting.',
    intro:
      'Sustainable healthy eating feels inviting rather than restrictive. When meals include vibrant produce, satisfying protein, whole-food carbohydrates, and flavourful fats, fullness happens naturally.',
    sections: [
      {
        id: 'balanced-plate',
        heading: 'The Half-Quarter-Quarter Visual Plate',
        body: [
          'Aim roughly for half your plate in colourful vegetables or greens, one quarter in protein-rich foods (lentils, chickpeas, tofu, paneer, eggs, fish), and one quarter in whole grains or starchy roots, accented with olive oil, nuts, or tahini.',
        ],
      },
    ],
    steps: [
      'Include a visible vegetable or fruit at every meal without forcing bland steamed platters—roast, sear, or dress brightly.',
      'Pair sweet fruit snacks with nuts, seeds, or yogurt to steady afternoon energy.',
      'Stay hydrated across the day using water, herbal infusions, and hydrating foods.',
    ],
    tips: ['Season healthy bowls boldly with spices, herbs, and citrus so nourishing food is genuinely delicious.'],
    faqs: [{question: 'Are all fats unhealthy?', answer: 'No—unsaturated fats from olive oil, avocado, nuts, and seeds support fullness and absorb fat-soluble vitamins A, D, E, and K.'}],
    relatedSlugs: ['nutrition-guides', 'meal-preparation', 'cooking-basics'],
  },
  {
    slug: 'nutrition-guides',
    title: 'Practical Food Nutrition Guide: Macros, Fibre & Micronutrients',
    subcategory: 'Nutrition Guides',
    readTime: '9 min guide',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    imageAlt: 'Nutrient-rich breakfast oat bowl with berries, figs, yogurt, and almonds',
    seoTitle: 'Nutrition Guides — Understanding Protein, Carbs, Fats & Estimates',
    metaDescription:
      'Clear, non-clinical overview of macronutrients, dietary fibre, and how to use CRAVE & COOK nutrition calculators responsibly.',
    intro:
      'Understanding basic nutrition empowers better grocery choices without falling for diet fads. Here is how macronutrients and micronutrients contribute to everyday cooking.',
    sections: [
      {
        id: 'macros-overview',
        heading: 'Carbohydrates, Proteins & Fats Explained',
        body: [
          'Carbohydrates (~4 kcal/g) fuel movement and brain activity; proteins (~4 kcal/g) maintain tissue and promote fullness; fats (~9 kcal/g) provide concentrated energy and carry fat-soluble vitamins.',
        ],
      },
      {
        id: 'estimates-note',
        heading: 'Why Home Nutrition Figures Are Always Estimates',
        body: [
          'Soil variation, ripeness, cooking oil absorption, and exact portion weights mean recipe nutrition labels are practical reference estimates—never diagnostic clinical metrics.',
        ],
      },
    ],
    steps: [
      'Use our Calorie, Protein, Macro, and Hydration calculators as general educational benchmarks.',
      'Focus on weekly dietary variety rather than stressing over a single meal.',
      'Consult a registered dietitian or healthcare clinician for personal medical nutrition guidance.',
    ],
    tips: ['Combining legumes and whole grains across your day easily covers essential amino acids in plant-forward diets.'],
    faqs: [{question: 'Does cooking change food nutrition?', answer: 'Gentle steaming or sautéing preserves water-soluble vitamins like vitamin C, while cooking tomatoes actually increases lycopene availability.'}],
    relatedSlugs: ['healthy-eating-guides', 'food-safety', 'cooking-basics'],
  },
  {
    slug: 'kitchen-equipment-guides',
    title: 'Essential Kitchen Equipment: Buy Less, Cook Better',
    subcategory: 'Kitchen Equipment Guides',
    readTime: '7 min guide',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    imageAlt: 'Well-prepared kitchen meal with stoneware bowls and simple cutlery',
    seoTitle: 'Kitchen Equipment Guides — Essential Knives, Pans & Measuring Tools',
    metaDescription:
      'Learn which few versatile kitchen tools actually matter for daily home cooking and baking.',
    intro:
      'You do not need a drawer overflowing with single-use gadgets. Ten thoughtful essentials handle almost every recipe on CRAVE & COOK.',
    sections: [
      {
        id: 'core-tools',
        heading: 'The Core Seven Tools Worth Investing In',
        body: [
          'A sharp 20 cm chef knife, sturdy wooden or composite cutting board, heavy-bottomed 26 cm skillet, 4-litre saucepan/Dutch oven, rimmed sheet pan, digital kitchen scale, and microplane zester handle 90% of culinary tasks.',
        ],
      },
    ],
    steps: [
      'Keep your chef knife sharp—a dull blade slips easily and slows prep.',
      'Choose heavy-bottomed pans that hold steady heat without hot spots.',
      'Use a digital scale for baking accuracy and effortless recipe scaling.',
    ],
    tips: ['Avoid storing non-stick skillets stacked bare against metal cookware to protect coatings.'],
    faqs: [{question: 'Do I need a stand mixer to start baking?', answer: 'Not at all—a balloon whisk, silicone spatula, and wooden spoon handle tarts, cookies, quick breads, and muffins effortlessly.'}],
    relatedSlugs: ['baking-guides', 'kitchen-organization', 'beginner-cooking'],
  },
  {
    slug: 'food-preparation',
    title: 'Food Preparation & Mise en Place Mastery',
    subcategory: 'Food Preparation',
    readTime: '6 min guide',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Fresh diced vegetables, herbs, and prepared bowl components',
    seoTitle: 'Food Preparation — Mise en Place & Efficient Prep Workflows',
    metaDescription:
      'Master mise en place, uniform vegetable chopping, and stress-free prep sequencing before turning on the stove.',
    intro:
      'Calm cooks rarely scramble while pans smoke—because every garlic clove is minced and every spice measured before the burner clicks on.',
    sections: [
      {
        id: 'prep-order',
        heading: 'Sequencing Your Chopping Board',
        body: [
          'Chop clean dry items first (herbs, nuts, vegetables), then aromatics (onions, garlic), and handle messy or wet items last so you wash your board only once.',
        ],
      },
    ],
    steps: [
      'Group ingredients by when they enter the pan (e.g., aromatics in one small bowl, finishing garnishes in another).',
      'Wash leafy greens in cold water and spin or pat completely dry.',
      'Cut dense vegetables to uniform thickness so pieces cook evenly.',
    ],
    tips: ['Keep a compost or scrap bowl right beside your board during prep.'],
    faqs: [{question: 'What does mise en place mean?', answer: 'A classic French culinary phrase meaning "everything in its place"—preparing and organising ingredients before cooking begins.'}],
    relatedSlugs: ['cooking-basics', 'meal-preparation', 'kitchen-tips-tricks'],
  },
  {
    slug: 'cooking-techniques',
    title: 'Core Cooking Techniques: Sautéing, Roasting, Emulsifying & Tempering',
    subcategory: 'Cooking Techniques',
    readTime: '9 min guide',
    image: '/src/assets/images/recipe_truffle_pasta_1797411767425.jpg',
    imageAlt: 'Silky emulsified pasta sauce with fresh herbs and roasted garlic',
    seoTitle: 'Cooking Techniques — Sautéing, Roasting, Tadka & Sauce Emulsions',
    metaDescription:
      'Understand core heat techniques—dry roasting, high-heat searing, pasta sauce emulsification, and Indian tadka tempering.',
    intro:
      'Recipes tell you what to do; techniques explain why it works so you can cook confidently even without a recipe in front of you.',
    sections: [
      {
        id: 'tadka-emulsion',
        heading: 'Tempering (Tadka) & Pasta Emulsions',
        body: [
          'Tempering blooms fat-soluble aromatics in warm oil or ghee for 20–30 seconds so spices permeate the entire dish.',
          'Emulsifying suspends oil and cheese droplets inside starchy water through brisk tossing off direct heat, creating creamy texture without heavy cream.',
        ],
      },
    ],
    steps: [
      'Roast vegetables at 200–220°C in a single spaced layer for crisp caramelised edges.',
      'Simmer soups and dals gently at small bubbles—rapid boiling toughens beans and clouds broths.',
      'Deglaze browned pan bits with water, stock, or citrus juice to capture deep savoury flavour.',
    ],
    tips: ['Pat moist foods dry before searing so energy browns the surface instead of steaming it.'],
    faqs: [{question: 'What is the difference between simmering and boiling?', answer: 'Boiling has vigorous rolling bubbles (~100°C); simmering has gentle sporadic bubbles (~85–95°C) ideal for dals, sauces, and delicate textures.'}],
    relatedSlugs: ['advanced-cooking', 'cooking-basics', 'baking-guides'],
  },
  {
    slug: 'beginner-cooking',
    title: 'Beginner Cooking Roadmap: Your First 10 Confident Meals',
    subcategory: 'Beginner Cooking',
    readTime: '8 min guide',
    image: '/src/assets/images/recipe_citrus_breakfast_1797411768308.jpg',
    imageAlt: 'Approachable morning oat bowl and simple home breakfast',
    seoTitle: 'Beginner Cooking Guide — Confidence for Students & First-Time Cooks',
    metaDescription:
      'Start cooking from scratch with zero overwhelm: beginner pantry staples, simple dishes, and forgiving kitchen habits.',
    intro:
      'Everyone starts somewhere. Focusing on five foundational dishes—stovetop oats, simple lentil curry, garlic pasta, roasted vegetables, and crispy tofu noodles—builds skills that transfer to hundreds of recipes.',
    sections: [
      {
        id: 'forgiving-recipes',
        heading: 'Start with Forgiving, High-Reward Dishes',
        body: [
          'Soups, dals, grain bowls, and sheet-pan meals are endlessly forgiving: a minute extra or slightly uneven chopping rarely ruins dinner.',
        ],
      },
    ],
    steps: [
      'Stock five essentials: olive/neutral oil, salt, cumin, garlic, and one grain (rice or pasta).',
      'Cook one familiar recipe twice in a row until the steps feel natural.',
      'Use timers generously so you never have to guess doneness.',
    ],
    tips: ['Mistakes happen to experienced cooks too—taste early so adjustments stay small.'],
    faqs: [{question: 'What is the easiest cuisine to start learning?', answer: 'Simple pasta dishes, grain bowls, and split red lentil (masoor) dals are fast, affordable, and very forgiving.'}],
    relatedSlugs: ['cooking-basics', 'food-preparation', 'kitchen-equipment-guides'],
  },
  {
    slug: 'advanced-cooking',
    title: 'Advanced Cooking: Flavour Architecture, Texture Contrast & Plating',
    subcategory: 'Advanced Cooking',
    readTime: '9 min guide',
    image: '/src/assets/images/recipe_spiced_masala_1797411765767.jpg',
    imageAlt: 'Complex layered Indian masala plated with toasted whole spices and flatbread',
    seoTitle: 'Advanced Cooking — Balancing Salt, Fat, Acid, Heat & Texture',
    metaDescription:
      'Refine your home cooking with layered flavour timing, contrasting textures, resting rituals, and editorial plating.',
    intro:
      'Once you master basic timings, advancing your cooking means thinking like a conductor: balancing rich against bright, soft against crisp, and warm spices against cool fresh herbs.',
    sections: [
      {
        id: 'five-dimensions',
        heading: 'Designing Plates Around Contrast',
        body: [
          'Every memorable dish pairs creamy or tender elements (simmered lentils, silky pasta, roasted squash) with crisp contrast (toasted nuts, blistered chickpeas, crunchy seeds) and fresh brightness (citrus zest, herbs, pickled shallots).',
        ],
      },
    ],
    steps: [
      'Layer aromatics at multiple stages: bloom whole spices early, slow-caramelise onions mid-cook, and finish with fresh herbs and zest off heat.',
      'Warm serving plates before plating pasta or curries so food stays hot at the table.',
      'Garnish purposefully—every garnish should add flavour or crunch.',
    ],
    tips: ['Keep a jar of toasted seeds and quick pickled red onions in your fridge to elevate any weeknight plate in seconds.'],
    faqs: [{question: 'How do restaurant dishes taste brighter?', answer: 'Often through finishing touches added right before plating: flaky salt, fresh citrus zest, good olive oil, and freshly torn herbs.'}],
    relatedSlugs: ['cooking-techniques', 'baking-guides', 'kitchen-tips-tricks'],
  },
  {
    slug: 'food-safety',
    title: 'Everyday Food Safety: Clean Prep, Safe Cooling & Temperature Habits',
    subcategory: 'Food Safety',
    readTime: '7 min guide',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Fresh washed greens, vegetables, and safely stored ingredients',
    seoTitle: 'Food Safety Guide — Cross-Contamination Prevention & Safe Storage',
    metaDescription:
      'Essential food safety practices for home cooks: washing produce, safe cooling, reheating leftovers, and kitchen hygiene.',
    intro:
      'Clean habits keep food safe and delicious. Preventing cross-contamination and cooling cooked foods promptly are straightforward routines every kitchen benefits from.',
    sections: [
      {
        id: 'hygiene-basics',
        heading: 'Boards, Hands & Refrigerator Temperatures',
        body: [
          'Wash hands with soap and warm water before prep and after handling raw proteins or unwashed soil-covered produce.',
          'Keep separate cutting boards for fresh fruit/herbs and raw proteins, and keep refrigerators set at 4°C (40°F) or colder.',
        ],
      },
    ],
    steps: [
      'Rinse all fresh fruits and vegetables under cool running water—even items you plan to peel.',
      'Refrigerate cooked grains, beans, and sauces within 2 hours of cooking.',
      'Reheat leftovers thoroughly until steaming hot throughout before serving.',
    ],
    tips: ['Divide large pots of hot curry or soup into shallow containers so they cool rapidly in the refrigerator.'],
    faqs: [{question: 'Should I wash mushrooms or wipe them?', answer: 'A quick rinse right before cooking followed by patting dry works fine—avoid soaking mushrooms in water.'}],
    relatedSlugs: ['food-storage-guides', 'meal-preparation', 'kitchen-organization'],
  },
  {
    slug: 'meal-preparation',
    title: 'Smart Meal Preparation: Component Batching Without Monotony',
    subcategory: 'Meal Preparation',
    readTime: '8 min guide',
    image: '/src/assets/images/recipe_harvest_bowl_1797411768348.jpg',
    imageAlt: 'Component meal prep grain and roasted vegetable bowl',
    seoTitle: 'Meal Preparation Guide — Modular Prep & Batch Cooking Strategies',
    metaDescription:
      'Prep grains, roasted vegetables, legumes, and bright sauces ahead so weekday meals stay varied and crisp.',
    intro:
      'Instead of eating five identical boxed lunches all week, component meal prep lets you cook three versatile building blocks on Sunday and remix them into distinct meals Monday through Thursday.',
    sections: [
      {
        id: 'modular-prep',
        heading: 'The 4-Component Modular Formula',
        body: [
          'Prep 1 whole grain (quinoa or basmati rice), 1 tray of roasted vegetables, 1 protein/legume (spiced chickpeas or lentil dal), and 2 bold sauces (lemon-tahini and green herb chutney). Mix and match all week.',
        ],
      },
    ],
    steps: [
      'Plan your week in the CRAVE & COOK Meal Planner before prepping.',
      'Store sauces and dressings separately from leafy greens until lunchtime.',
      'Batch-cook dry beans or lentils once and freeze half for next week.',
    ],
    tips: ['Keep crunchy toppings (seeds, nuts, roasted chickpeas) in dry jars at room temperature to sprinkle fresh each day.'],
    faqs: [{question: 'Which days are best for meal prepping?', answer: 'Sunday for Monday–Wednesday meals, plus a quick 20-minute Wednesday evening refresh if needed.'}],
    relatedSlugs: ['food-storage-guides', 'healthy-eating-guides', 'kitchen-organization'],
  },
  {
    slug: 'kitchen-organization',
    title: 'Kitchen Organization: Calm Counters, Pantry Zones & Zero Duplicate Buys',
    subcategory: 'Kitchen Organization',
    readTime: '6 min guide',
    image: '/src/assets/images/hero_editorial_table_1797411767401.jpg',
    imageAlt: 'Calm organised culinary table and pantry essentials',
    seoTitle: 'Kitchen Organization — Pantry Zones, Spice Storage & Clear Counters',
    metaDescription:
      'Organise your kitchen by cooking zones, keep spices visible, and reduce forgotten pantry ingredients.',
    intro:
      'An organised kitchen makes cooking feel inviting even on a busy Tuesday evening. Grouping tools and dry goods by workflow eliminates frantic drawer searching.',
    sections: [
      {
        id: 'workflow-zones',
        heading: 'Arrange by Prep, Stove & Baking Zones',
        body: [
          'Keep knives, boards, and mixing bowls near your primary counter; keep cooking oils, salt, spatula, and everyday spices within arm’s reach of the stove (stored inside a cool cupboard away from direct steam).',
        ],
      },
    ],
    steps: [
      'Group pantry staples in clear bins: Grains & Pasta, Pulses & Beans, Baking, and Breakfast.',
      'Place older jars at the front ("first in, first out") before unpacking new groceries.',
      'Keep countertops clear except for your everyday essentials so prep space stays generous.',
    ],
    tips: ['Label glass spice lids with a permanent marker or masking tape if storing in a deep drawer.'],
    faqs: [{question: 'How often should I audit my pantry?', answer: 'A quick 5-minute check once a month before meal planning prevents duplicate spice or lentil purchases.'}],
    relatedSlugs: ['food-storage-guides', 'food-preparation', 'kitchen-equipment-guides'],
  },
];
