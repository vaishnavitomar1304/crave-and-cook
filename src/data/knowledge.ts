export interface KnowledgeProfile {
  name: string;
  originOrType: string;
  flavourAndNutrition: string;
  culinaryUses: string;
  storageTip: string;
}

export interface KnowledgeTopic {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  keyTakeaways: string[];
  profiles: KnowledgeProfile[];
  relatedGuideSlug: string;
  relatedRecipeSlugs: string[];
}

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    slug: 'fruits',
    title: 'Fruits',
    tagline: 'Natural sweetness, bright acidity, pectin structure, and seasonal selection.',
    overview:
      'Fruits bring far more than sweetness to the kitchen—citrus juice sharpens rich sauces, figs and berries add texture to breakfasts and tarts, and natural fruit pectins thicken jams without artificial stabilisers.',
    keyTakeaways: [
      'Zest citrus fruits before juicing them so essential aromatic oils are never lost.',
      'Store stone fruits and avocados at room temperature to ripen, then refrigerate once yielding to gentle pressure.',
      'Pair tart fruits with warm spices like cardamom, cinnamon, and black pepper to deepen flavour.',
    ],
    profiles: [
      {
        name: 'Blood & Navel Oranges',
        originOrType: 'Winter Citrus',
        flavourAndNutrition: 'Sweet-tart juice, rich vitamin C, fragrant peel oils.',
        culinaryUses: 'Tarts, salad dressings, grain bowls, morning smoothies, zest infusions.',
        storageTip: 'Keep cool on the counter for 5 days or refrigerate up to 2 weeks.',
      },
      {
        name: 'Strawberries & Berries',
        originOrType: 'Soft Summer Fruit',
        flavourAndNutrition: 'Bright berry sweetness, dietary fibre, vitamin C.',
        culinaryUses: 'Oat bowls, yogurt parfaits, compotes, shortcakes, salads.',
        storageTip: 'Wash right before eating rather than before storing to prevent moisture spoilage.',
      },
      {
        name: 'Fresh Figs',
        originOrType: 'Delicate Stone-Like Syconium',
        flavourAndNutrition: 'Honeyed pulp, subtle crunch from seeds, potassium and fibre.',
        culinaryUses: 'Porridge bowls, cheese boards, tarts, roasted vegetable salads.',
        storageTip: 'Refrigerate in a single layer and enjoy within 2–3 days.',
      },
    ],
    relatedGuideSlug: 'food-storage-guides',
    relatedRecipeSlugs: ['strawberry-fig-cardamom-oat-bowl', 'blood-orange-pistachio-almond-tart'],
  },
  {
    slug: 'vegetables',
    title: 'Vegetables',
    tagline: 'Roasting caramelisation, crisp raw crunch, and everyday nutrient density.',
    overview:
      'Mastering vegetables means understanding moisture and heat: roasting brassicas and roots at high temperatures turns starches sweet, while delicate leafy greens thrive on brief residual heat or raw citrus dressings.',
    keyTakeaways: [
      'Dry washed greens thoroughly before dressing so oil clings cleanly instead of sliding off.',
      'Avoid crowding roasting trays—steam softens vegetables instead of browning them.',
      'Save sturdy stems (broccoli stalks, coriander stems) for soups and flavour bases.',
    ],
    profiles: [
      {
        name: 'Sweet Potatoes',
        originOrType: 'Root Vegetable',
        flavourAndNutrition: 'Naturally sweet, rich in beta-carotene and fibre.',
        culinaryUses: 'Roasted cubes in bowls, spiced soups, breakfast hashes.',
        storageTip: 'Store in a cool, dark, dry pantry—never refrigerate raw sweet potatoes.',
      },
      {
        name: 'Cauliflower',
        originOrType: 'Cruciferous Brassica',
        flavourAndNutrition: 'Mild nutty sweetness when roasted; vitamin C and fibre.',
        culinaryUses: 'High-heat roasted florets, aloo gobi curries, creamy soups.',
        storageTip: 'Wrap loosely in the crisper drawer and use within 5–7 days.',
      },
      {
        name: 'Baby Arugula & Spinach',
        originOrType: 'Tender Leafy Greens',
        flavourAndNutrition: 'Peppery (arugula) or mild earthy (spinach); folate and vitamins.',
        culinaryUses: 'Bowl bases, wilted into hot pasta, smoothies, omelettes.',
        storageTip: 'Store with a dry paper towel inside a vented container to absorb excess condensation.',
      },
    ],
    relatedGuideSlug: 'cooking-techniques',
    relatedRecipeSlugs: ['citrus-tahini-sweet-potato-harvest-bowl', 'herb-roasted-cauliflower-lemon-bowl'],
  },
  {
    slug: 'grains',
    title: 'Grains',
    tagline: 'Hydration ratios, rinsing methods, and global staple textures.',
    overview:
      'Whole and refined grains anchor daily eating across cultures—from aromatic aged basmati and crisp arborio to nutty quinoa and comforting rolled oats.',
    keyTakeaways: [
      'Rinse basmati rice until water runs mostly clear to remove excess surface starch for separate, fluffy grains.',
      'Always let steamed grains rest covered for 5 minutes off the heat before fluffing with a fork.',
      'Rolled, steel-cut, and instant oats share the same whole grain nutrition but require different liquid ratios and cooking times.',
    ],
    profiles: [
      {
        name: 'Quinoa',
        originOrType: 'Pseudocereal Seed',
        flavourAndNutrition: 'Nutty flavour, complete plant amino-acid profile, iron and fibre.',
        culinaryUses: 'Warm harvest bowls, cold herb salads, breakfast porridge.',
        storageTip: 'Keep dry in airtight jars; rinse well right before simmering.',
      },
      {
        name: 'Rolled Oats',
        originOrType: 'Whole Grain Oat',
        flavourAndNutrition: 'Creamy texture, soluble beta-glucan fibre.',
        culinaryUses: 'Stovetop porridge, overnight oats, cookies, granola, smoothies.',
        storageTip: 'Store in a cool airtight container up to 12 months.',
      },
      {
        name: 'Basmati Rice',
        originOrType: 'Long-Grain Aromatic Rice',
        flavourAndNutrition: 'Floral popcorn-like aroma, light fluffy elongation.',
        culinaryUses: 'Paired with dals, curries, biryanis, and pilafs.',
        storageTip: 'Airtight container away from moisture; aged basmati absorbs slightly more water.',
      },
    ],
    relatedGuideSlug: 'cooking-basics',
    relatedRecipeSlugs: ['citrus-tahini-sweet-potato-harvest-bowl', 'strawberry-fig-cardamom-oat-bowl'],
  },
  {
    slug: 'pulses',
    title: 'Pulses',
    tagline: 'Lentils, chickpeas, and beans—affordable plant protein and velvety body.',
    overview:
      'Pulses (dried edible seeds of legumes including lentils, chickpeas, and beans) are nutritional powerhouses and budget champions across Indian, Mediterranean, and Latin American kitchens.',
    keyTakeaways: [
      'Split red lentils (masoor) and yellow split moong cook in 15–20 minutes with zero soaking.',
      'Soak dried chickpeas overnight with plenty of water for creamy centres and shorter boiling time.',
      'Add acidic ingredients like tomatoes or lemon after dried beans soften so skins do not toughen prematurely.',
    ],
    profiles: [
      {
        name: 'Split Red Lentils (Masoor Dal)',
        originOrType: 'Split Hulled Lentil',
        flavourAndNutrition: 'Mild earthy flavour, plant protein, folate, iron.',
        culinaryUses: 'Velvety soups, everyday Indian dals, thickeners for curries.',
        storageTip: 'Dry airtight jar up to 1 year.',
      },
      {
        name: 'Chickpeas (Garbanzo / Chana)',
        originOrType: 'Whole Pulse',
        flavourAndNutrition: 'Buttery, nutty, high fibre and plant protein.',
        culinaryUses: 'Chana masala, roasted crispy snacks, hummus, salads.',
        storageTip: 'Store dried beans cool and dry; refrigerate cooked chickpeas up to 4 days.',
      },
      {
        name: 'Black Beans',
        originOrType: 'Whole Legume',
        flavourAndNutrition: 'Rich velvety texture, antioxidants, fibre, protein.',
        culinaryUses: 'Tacos, burritos, skillet hashes, soups.',
        storageTip: 'Rinse canned black beans before adding to dishes to reduce excess sodium.',
      },
    ],
    relatedGuideSlug: 'meal-preparation',
    relatedRecipeSlugs: ['spiced-chickpea-red-lentil-masala', 'charred-corn-black-bean-lime-tacos'],
  },
  {
    slug: 'herbs',
    title: 'Herbs',
    tagline: 'Tender finishing leaves vs woody aromatics—timing makes all the difference.',
    overview:
      'Fresh herbs transform flat dishes into vibrant plates. Dividing herbs into tender (basil, coriander, mint, parsley, dill) and woody (rosemary, thyme, sage) clarifies when each goes into the pan.',
    keyTakeaways: [
      'Add tender leafy herbs at the end off heat so delicate aromatic oils remain bright.',
      'Simmer woody herbs like thyme or rosemary early so flavours infuse stocks and sauces.',
      'Keep coriander and parsley crisp upright in a glass with 2 cm of water loosely tented in the fridge.',
    ],
    profiles: [
      {
        name: 'Sweet Basil',
        originOrType: 'Tender Mediterranean Herb',
        flavourAndNutrition: 'Sweet peppery anise aroma.',
        culinaryUses: 'Torn over finished pasta, pizza, caprese salads, pesto.',
        storageTip: 'Keep stems in water at cool room temperature rather than freezing cold fridge shelves.',
      },
      {
        name: 'Fresh Coriander (Cilantro)',
        originOrType: 'Tender Herb',
        flavourAndNutrition: 'Bright, citrusy, herbaceous.',
        culinaryUses: 'Indian curries, chutneys, Mexican salsas, noodle garnishes.',
        storageTip: 'Use finely chopped tender stems in cooking bases and reserve leaves for garnish.',
      },
      {
        name: 'Fresh Mint',
        originOrType: 'Cooling Aromatic Herb',
        flavourAndNutrition: 'Crisp menthol freshness.',
        culinaryUses: 'Fruit bowls, raita, green chutneys, iced citrus drinks.',
        storageTip: 'Wrap gently in a damp towel inside an airtight box in the refrigerator.',
      },
    ],
    relatedGuideSlug: 'food-preparation',
    relatedRecipeSlugs: ['roasted-garlic-basil-tagliatelle', 'spiced-chickpea-red-lentil-masala'],
  },
  {
    slug: 'spices',
    title: 'Spices',
    tagline: 'Blooming whole seeds, dry roasting, and balanced seasoning architecture.',
    overview:
      'Unlike leafy herbs, spices derive from dried seeds, barks, roots, berries, and flower buds. Understanding fat-soluble aromatics helps unlock maximum fragrance with minimal bitterness.',
    keyTakeaways: [
      'Whole spices release aroma best when bloomed gently in warm oil or dry-toasted before grinding.',
      'Ground spices scorch rapidly—always lower burner heat or add alongside onions/liquid.',
      'Date your spice jars when opened and refresh ground spices every 6–9 months.',
    ],
    profiles: [
      {
        name: 'Cumin & Coriander',
        originOrType: 'Warm Seed Duo',
        flavourAndNutrition: 'Earthy warmth paired with citrusy lift.',
        culinaryUses: 'Curries, tacos, roasted vegetables, spice rubs.',
        storageTip: 'Keep in opaque or shaded airtight jars.',
      },
      {
        name: 'Green Cardamom & Cinnamon',
        originOrType: 'Sweet Aromatic Spices',
        flavourAndNutrition: 'Floral and woody sweetness without added sugar.',
        culinaryUses: 'Oatmeal, chai, tarts, rice pilafs.',
        storageTip: 'Buy whole pods and peel seeds right before crushing for baking.',
      },
      {
        name: 'Smoked Paprika',
        originOrType: 'Dried Smoked Pepper',
        flavourAndNutrition: 'Deep ruby colour and campfire warmth.',
        culinaryUses: 'Roasted potatoes, chickpeas, black bean tacos, dressings.',
        storageTip: 'Store cool and away from bright light to preserve colour.',
      },
    ],
    relatedGuideSlug: 'kitchen-tips-tricks',
    relatedRecipeSlugs: ['spiced-chickpea-red-lentil-masala', 'crispy-spiced-masala-chickpea-snack'],
  },
  {
    slug: 'nuts-and-seeds',
    title: 'Nuts and Seeds',
    tagline: 'Toasting for crunch, creamy nut/seed emulsions, and wholesome fats.',
    overview:
      'Nuts and seeds supply concentrated texture, savoury richness, plant protein, and unsaturated fats—from crispy toasted pumpkin seeds over salads to silky tahini dressings and almond frangipane.',
    keyTakeaways: [
      'Dry-toast nuts and seeds in a wide skillet for 2–4 minutes on medium-low heat—watch closely because residual pan heat keeps cooking them.',
      'Store high-oil nuts (walnuts, pecans, flaked almonds) in the fridge or freezer to prevent rancidity.',
      'Seed pastes like tahini turn airy and silky when whisked gradually with cold water and lemon.',
    ],
    profiles: [
      {
        name: 'Almonds & Almond Flour',
        originOrType: 'Tree Nut',
        flavourAndNutrition: 'Sweet delicate crunch; vitamin E, monounsaturated fats.',
        culinaryUses: 'Frangipane tarts, porridge toppings, biscotti.',
        storageTip: 'Refrigerate almond flour to maintain sweet freshness.',
      },
      {
        name: 'Sesame Seeds & Tahini',
        originOrType: 'Oilseed',
        flavourAndNutrition: 'Toasty, slightly bitter-nutty depth; calcium and healthy fats.',
        culinaryUses: 'Harvest bowl dressings, hummus, crispy noodle garnish.',
        storageTip: 'Stir separated oil back into natural tahini before measuring.',
      },
      {
        name: 'Pumpkin & Chia Seeds',
        originOrType: 'Nutrient-Dense Seeds',
        flavourAndNutrition: 'Pumpkin seeds offer crisp magnesium crunch; chia forms soluble-fibre gel.',
        culinaryUses: 'Salad toppers, overnight parfaits, smoothies, seeded breads.',
        storageTip: 'Sealed glass jars in a cool pantry.',
      },
    ],
    relatedGuideSlug: 'baking-guides',
    relatedRecipeSlugs: ['blood-orange-pistachio-almond-tart', 'citrus-tahini-sweet-potato-harvest-bowl'],
  },
  {
    slug: 'dairy-products',
    title: 'Dairy Products',
    tagline: 'Cultured tang, gentle melting, browned butter depth, and paneer textures.',
    overview:
      'Dairy brings creaminess, lactic brightness, and savoury umami across global cooking—from aged parmesan in pasta emulsions to fresh paneer curds and cultured yogurt marinades.',
    keyTakeaways: [
      'Grate aged cheeses finely off the block rather than buying pre-shredded bags coated in anti-caking starch.',
      'Temper yogurt gently off direct high boil so curries stay smooth instead of splitting.',
      'Browning butter over medium heat caramelises milk solids for instant nutty richness in baking.',
    ],
    profiles: [
      {
        name: 'Plain & Greek Yogurt',
        originOrType: 'Cultured Dairy',
        flavourAndNutrition: 'Tangy, creamy; protein, calcium, live cultures.',
        culinaryUses: 'Breakfast bowls, smoothies, raitas, dressings, tenderising marinades.',
        storageTip: 'Keep refrigerated at or below 4°C; use clean spoons to extend freshness.',
      },
      {
        name: 'Paneer',
        originOrType: 'Fresh Acid-Set Curd Cheese',
        flavourAndNutrition: 'Mild milky flavour; holds shape without melting.',
        culinaryUses: 'Bhurji scrambles, tikka skewers, spinach curries.',
        storageTip: 'Soak cubed paneer in warm salted water for 10 minutes before cooking for extra softness.',
      },
      {
        name: 'Unsalted Butter',
        originOrType: 'Churned Cream Fat',
        flavourAndNutrition: 'Clean dairy sweetness and controlled salt in baking.',
        culinaryUses: 'Pastry crusts, browned-butter cookies, finishing sauces.',
        storageTip: 'Keep wrapped well away from strong-smelling fridge foods; freezes cleanly.',
      },
    ],
    relatedGuideSlug: 'ingredient-substitutions',
    relatedRecipeSlugs: ['spiced-oat-almond-crunch-cookies', 'roasted-garlic-basil-tagliatelle'],
  },
  {
    slug: 'plant-based-ingredients',
    title: 'Plant-Based Ingredients',
    tagline: 'Building umami, creaminess, and crisp structure from 100% botanical sources.',
    overview:
      'Plant-based cooking thrives on smart culinary chemistry—pressing tofu for crisp crusts, blending cashews or tahini for velvety sauces, and using miso, mushrooms, and nutritional yeast for savoury depth.',
    keyTakeaways: [
      'Press firm tofu wrapped in a clean towel for 15 minutes before searing for maximum browning.',
      'Combine miso, soy sauce, nutritional yeast, and roasted garlic to build deep umami without dairy or meat.',
      'Plant milks with higher protein/fat (soy or oat) behave most reliably in baking and creamy sauces.',
    ],
    profiles: [
      {
        name: 'Firm Tofu',
        originOrType: 'Soy Curd',
        flavourAndNutrition: 'Neutral sponge for marinades; complete plant protein.',
        culinaryUses: 'Crispy noodle bowls, turmeric breakfast scrambles, curries.',
        storageTip: 'Once opened, submerge unused tofu in fresh water in a sealed container and change water daily.',
      },
      {
        name: 'Nutritional Yeast',
        originOrType: 'Deactivated Savoury Yeast',
        flavourAndNutrition: 'Nutty, cheesy umami; B-vitamins.',
        culinaryUses: 'Dairy-free pasta sauces, tofu scrambles, roasted chickpeas.',
        storageTip: 'Keep sealed in a cool dry pantry.',
      },
      {
        name: 'White Miso Paste',
        originOrType: 'Fermented Soybean Paste',
        flavourAndNutrition: 'Mild sweet-salty savoury depth.',
        culinaryUses: 'Glazes, dressings, broths (stir in off the boil to preserve delicacy).',
        storageTip: 'Refrigerate covered; keeps for many months.',
      },
    ],
    relatedGuideSlug: 'healthy-eating-guides',
    relatedRecipeSlugs: ['sesame-ginger-crispy-tofu-noodles', 'citrus-tahini-sweet-potato-harvest-bowl'],
  },
  {
    slug: 'cooking-oils',
    title: 'Cooking Oils',
    tagline: 'Smoke points, flavour pairing, cold-pressed dressings, and safe storage.',
    overview:
      'Choosing the right cooking fat matches heat intensity and desired flavour—fruity extra-virgin olive oil shines in dressings and gentle garlic infusions, while refined neutral oils handle high-heat stir-frying cleanly.',
    keyTakeaways: [
      'Match oil smoke point to cooking method rather than using one bottle for every task.',
      'Toasted sesame oil is a potent finishing condiment, not a high-heat frying oil.',
      'Store oils in dark bottles away from stove heat to protect delicate fatty acids from oxidation.',
    ],
    profiles: [
      {
        name: 'Extra-Virgin Olive Oil',
        originOrType: 'Cold-Pressed Fruit Oil',
        flavourAndNutrition: 'Peppery, grassy aroma; monounsaturated fats and polyphenols.',
        culinaryUses: 'Salad dressings, pasta emulsions, roasting vegetables up to 200°C.',
        storageTip: 'Cool dark cupboard, use within 6–12 months of opening.',
      },
      {
        name: 'Toasted Sesame Oil',
        originOrType: 'Finishing Aromatic Oil',
        flavourAndNutrition: 'Intensely nutty roasted aroma.',
        culinaryUses: 'Drizzled over noodles, stir-fries, and dumpling dips at the end.',
        storageTip: 'Keep capped tightly in a cool cabinet or refrigerator.',
      },
      {
        name: 'Neutral High-Heat Oils (Sunflower / Canola / Avocado)',
        originOrType: 'Refined Cooking Oils',
        flavourAndNutrition: 'Clean, unobtrusive flavour; higher smoke points.',
        culinaryUses: 'Wok searing, crispy tofu, baking cakes with neutral crumb.',
        storageTip: 'Avoid reusing overheated oil.',
      },
    ],
    relatedGuideSlug: 'cooking-basics',
    relatedRecipeSlugs: ['roasted-garlic-basil-tagliatelle', 'sesame-ginger-crispy-tofu-noodles'],
  },
  {
    slug: 'food-nutrition',
    title: 'Food Nutrition',
    tagline: 'Macronutrients, fibre balance, hydration, and evidence-minded home cooking.',
    overview:
      'Understanding nutrition does not require obsessing over spreadsheets—seeing how complex carbohydrates, proteins, healthy fats, and dietary fibre work together helps you build satisfying plates intuitively.',
    keyTakeaways: [
      'Pairing carbohydrates with protein, fibre, and healthy fat slows digestion for steady energy.',
      'Colourful variety across vegetables, fruits, pulses, and spices naturally broadens micronutrient intake.',
      'All calculated nutrition figures are practical estimates rather than clinical laboratory measurements.',
    ],
    profiles: [
      {
        name: 'Balanced Macronutrients',
        originOrType: 'Protein · Carbs · Fats',
        flavourAndNutrition: 'Protein supports satiety and tissue maintenance; carbs fuel activity; fats carry flavour and fat-soluble vitamins.',
        culinaryUses: 'Aim to include all three elements in main meals—for example, quinoa + chickpeas + tahini.',
        storageTip: 'Use CRAVE & COOK macro and calorie calculators as educational planning guides.',
      },
      {
        name: 'Dietary Fibre & Hydration',
        originOrType: 'Whole-Plant Structure',
        flavourAndNutrition: 'Found in pulses, oats, fruits, vegetables, and seeds; supports digestive comfort and fullness.',
        culinaryUses: 'Leave edible peels on washed sweet potatoes or apples and include legumes regularly.',
        storageTip: 'Increase fibre gradually alongside adequate daily water intake.',
      },
    ],
    relatedGuideSlug: 'nutrition-guides',
    relatedRecipeSlugs: ['citrus-tahini-sweet-potato-harvest-bowl', 'spiced-chickpea-red-lentil-masala'],
  },
  {
    slug: 'international-cuisine',
    title: 'International Cuisine',
    tagline: 'How regional flavour foundations connect kitchens across continents.',
    overview:
      'Exploring global cuisines reveals shared culinary logic: nearly every tradition builds dishes from a signature aromatic base—mirepoix in France, sofrito in Spain and Latin America, onion-ginger-garlic in India, and scallion-ginger-garlic in East Asia.',
    keyTakeaways: [
      'Stocking a few regional pantry anchors (soy sauce, tahini, cumin, olive oil, rice vinegar) lets you cook globally without waste.',
      'Acidity (lemon, lime, vinegar, tamarind, yogurt) is the universal brightener that lifts rich dishes across all cuisines.',
      'Respect traditional techniques while adapting thoughtfully to local seasonal produce.',
    ],
    profiles: [
      {
        name: 'Indian Subcontinent',
        originOrType: 'Aromatic Base: Onion, Ginger, Garlic & Whole Spices',
        flavourAndNutrition: 'Layered spice tempering, slow-simmered lentils, bright chutneys.',
        culinaryUses: 'Dals, chana masala, poha, spiced flatbreads.',
        storageTip: 'Keep core whole spices (cumin, coriander, cardamom, turmeric) well-sealed.',
      },
      {
        name: 'Italian & Mediterranean',
        originOrType: 'Aromatic Base: Olive Oil, Garlic, Herbs & Citrus',
        flavourAndNutrition: 'Ingredient clarity, starchy pasta emulsions, crisp salads.',
        culinaryUses: 'Tagliatelle, roasted vegetable bowls, almond citrus tarts.',
        storageTip: 'Invest in fresh fragrant olive oil and real whole herbs.',
      },
      {
        name: 'East Asian & Mexican Staples',
        originOrType: 'High-Contrast Umami & Bright Acid Bases',
        flavourAndNutrition: 'Ginger-scallion-soy umami in wok cooking; cumin-lime-chilli freshness in tacos.',
        culinaryUses: '15-minute crispy noodle bowls, charred corn black bean tacos.',
        storageTip: 'Soy sauce, rice vinegar, sesame oil, and dried cumin keep excellently for months.',
      },
    ],
    relatedGuideSlug: 'advanced-cooking',
    relatedRecipeSlugs: ['roasted-garlic-basil-tagliatelle', 'sesame-ginger-crispy-tofu-noodles'],
  },
];
