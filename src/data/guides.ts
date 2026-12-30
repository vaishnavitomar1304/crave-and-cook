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
    relatedSlugs: ['meal-preparation'],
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
    relatedSlugs: ['advanced-cooking'],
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
    relatedSlugs: ['food-preparation', 'kitchen-organization'],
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
    relatedSlugs: ['cooking-techniques'],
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
    relatedSlugs: ['meal-preparation', 'kitchen-organization'],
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
    relatedSlugs: ['food-safety', 'kitchen-organization'],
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
    relatedSlugs: ['food-preparation', 'meal-preparation'],
  },
];
