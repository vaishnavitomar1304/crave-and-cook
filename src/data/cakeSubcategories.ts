import type {CategoryItem} from './categories';
import {RECIPES, type Recipe} from './recipes';

export type CakeSubcategoryGroup =
  | 'all'
  | 'classic'
  | 'flavoured'
  | 'occasion'
  | 'dietary-method';

export interface CakeSubcategory extends CategoryItem {
  parentSlug: 'cakes-baking';
  group: Exclude<CakeSubcategoryGroup, 'all'>;
  recipeSlugs: string[];
  hasBakedBorder: boolean;
}

export const CAKE_SUBCATEGORY_GROUPS: {id: CakeSubcategoryGroup; label: string}[] = [
  {id: 'all', label: 'All 18'},
  {id: 'classic', label: 'Classics'},
  {id: 'flavoured', label: 'Flavours & Fruit'},
  {id: 'occasion', label: 'Occasions & Loaves'},
  {id: 'dietary-method', label: 'Dietary & Methods'},
];

/**
 * Exact 18 Cake Recipe subcategories in the user-specified numerical sequence (1–18),
 * mapped 1-to-1 to the sequential attached images WA0013–WA0030.
 */
export const CAKE_SUBCATEGORIES: CakeSubcategory[] = [
  {
    slug: 'chocolate-cakes',
    parentSlug: 'cakes-baking',
    name: 'Chocolate Cakes',
    shortDesc: 'Rich cocoa sponges, silky ganache drips, chocolate curls, and deep fudgy layers.',
    intro:
      'Indulgent chocolate cakes from velvety dark fudge layers to classic chocolate cherry sponges and chilled biscuit cakes.',
    seoTitle: 'Chocolate Cakes — Rich Fudge, Ganache & Cocoa Cake Recipes',
    metaDescription:
      'Explore rich Chocolate Cake recipes on CRAVE & COOK including dark chocolate fudge cake, Black Forest cherry cake, and chilled chocolate biscuit cake.',
    image: '/assets/aistudio/IMG-20261222-WA0013_f6beb753.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'classic',
    recipeSlugs: [
      'rich-dark-chocolate-fudge-cake',
      'classic-black-forest-cake',
      'no-bake-chocolate-biscuit-cake',
    ],
    relatedSlugs: ['red-velvet-cakes', 'oreo-and-cookies-cakes', 'birthday-cakes', 'no-bake-cakes'],
  },
  {
    slug: 'red-velvet-cakes',
    parentSlug: 'cakes-baking',
    name: 'Red Velvet Cakes',
    shortDesc: 'Crimson cocoa layers paired with tangy whipped cream cheese frosting.',
    intro:
      'Classic red velvet baking with a tender cocoa-scented crumb, bright crimson hue, and smooth cream cheese swirls.',
    seoTitle: 'Red Velvet Cakes — Velvety Cocoa Layer Cakes & Cream Cheese Frosting',
    metaDescription:
      'Bake classic Red Velvet Cakes on CRAVE & COOK with balanced cocoa flavour, velvety crumb texture, and tangy cream cheese frosting.',
    image: '/assets/aistudio/IMG-20261222-WA0014_20151849.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'classic',
    recipeSlugs: ['velvety-red-velvet-cake'],
    relatedSlugs: ['chocolate-cakes', 'vanilla-and-sponge-cakes', 'birthday-cakes', 'european-and-classic-cakes'],
  },
  {
    slug: 'carrot-cakes',
    parentSlug: 'cakes-baking',
    name: 'Carrot Cakes',
    shortDesc: 'Warm spiced carrot sponges studded with walnuts and creamy frosting.',
    intro:
      'Moist, warmly spiced carrot cakes layered with crunchy toasted walnuts and velvety cream cheese frosting. New recipes coming soon.',
    seoTitle: 'Carrot Cakes — Spiced Walnut Carrot Cake Recipes',
    metaDescription:
      'Browse the Carrot Cakes subcategory on CRAVE & COOK for moist spiced carrot cakes topped with walnuts and cream cheese frosting.',
    image: '/assets/aistudio/IMG-20261222-WA0015_c19c7f2a.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'classic',
    recipeSlugs: [],
    relatedSlugs: ['pound-and-bundt-cakes', 'easy-homemade-cakes', 'holiday-and-christmas-cakes', 'gluten-free-cakes'],
  },
  {
    slug: 'vanilla-and-sponge-cakes',
    parentSlug: 'cakes-baking',
    name: 'Vanilla and Sponge Cakes',
    shortDesc: 'Airy golden sponges, pure vanilla aroma, whipped cream, and berry finishes.',
    intro:
      'Light, reliable vanilla and sponge cakes built for effortless layering, fresh cream fillings, and simple everyday baking.',
    seoTitle: 'Vanilla and Sponge Cakes — Classic Golden Sponge Recipes',
    metaDescription:
      'Bake tender Vanilla and Sponge Cakes on CRAVE & COOK featuring airy golden crumb, pure vanilla cream, and step-by-step guidance.',
    image: '/assets/aistudio/IMG-20261222-WA0016_61afb2ae.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'classic',
    recipeSlugs: ['classic-vanilla-celebration-cake'],
    relatedSlugs: ['birthday-cakes', 'fruit-cakes', 'lemon-and-citrus-cakes', 'easy-homemade-cakes'],
  },
  {
    slug: 'lemon-and-citrus-cakes',
    parentSlug: 'cakes-baking',
    name: 'Lemon and Citrus Cakes',
    shortDesc: 'Bright lemon zest, sunny citrus sponges, and silky tangy buttercream.',
    intro:
      'Refreshing citrus-infused cakes scented with fresh lemon and lime zest for lively, lightly sweet teatime slices. New recipes coming soon.',
    seoTitle: 'Lemon and Citrus Cakes — Zesty Lemon Cake Recipes',
    metaDescription:
      'Discover the Lemon and Citrus Cakes subcategory on CRAVE & COOK for bright lemon sponges, citrus glazes, and refreshing cakes.',
    image: '/assets/aistudio/IMG-20261222-WA0017_16251f78.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'citrus',
    group: 'flavoured',
    recipeSlugs: [],
    relatedSlugs: ['fruit-cakes', 'vanilla-and-sponge-cakes', 'pound-and-bundt-cakes', 'vegan-cakes'],
  },
  {
    slug: 'fruit-cakes',
    parentSlug: 'cakes-baking',
    name: 'Fruit Cakes',
    shortDesc: 'Fresh fruit-topped cream cakes and jewel-bright seasonal orchard bakes.',
    intro:
      'Colourful fruit cakes layered with fresh berries, tropical fruits, whipped cream, and chopped nuts. New recipes coming soon.',
    seoTitle: 'Fruit Cakes — Fresh Fruit Cream Cakes & Seasonal Bakes',
    metaDescription:
      'Browse the Fruit Cakes collection on CRAVE & COOK celebrating vibrant fresh fruit layer cakes, berry fillings, and seasonal flavours.',
    image: '/assets/aistudio/IMG-20261222-WA0018_fcc8f670.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'flavoured',
    recipeSlugs: [],
    relatedSlugs: ['lemon-and-citrus-cakes', 'vanilla-and-sponge-cakes', 'holiday-and-christmas-cakes', 'gluten-free-cakes'],
  },
  {
    slug: 'oreo-and-cookies-cakes',
    parentSlug: 'cakes-baking',
    name: 'Oreo and Cookies Cakes',
    shortDesc: 'Cookies-and-cream frosting, chocolate cookie layers, and playful ganache drips.',
    intro:
      'Rich chocolate biscuit and cookies-and-cream celebration cakes piled with crushed Oreos and glossy chocolate drizzle. New recipes coming soon.',
    seoTitle: 'Oreo and Cookies Cakes — Cookies & Cream Cake Recipes',
    metaDescription:
      'Explore the Oreo and Cookies Cakes subcategory on CRAVE & COOK for cookies-and-cream layer cakes and chocolate cookie treats.',
    image: '/assets/aistudio/IMG-20261222-WA0019_b80f2881.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cookie',
    group: 'flavoured',
    recipeSlugs: [],
    relatedSlugs: ['chocolate-cakes', 'no-bake-cakes', 'birthday-cakes', 'trending-flavour-cakes'],
  },
  {
    slug: 'coffee-and-tiramisu-cakes',
    parentSlug: 'cakes-baking',
    name: 'Coffee and Tiramisu Cakes',
    shortDesc: 'Espresso-soaked layers, mascarpone cream, and cocoa-dusted coffee bakes.',
    intro:
      'Aromatic coffee and tiramisu cakes uniting bold espresso notes with light cream layers and dark cocoa dusting. New recipes coming soon.',
    seoTitle: 'Coffee and Tiramisu Cakes — Espresso & Mascarpone Cake Recipes',
    metaDescription:
      'Explore Coffee and Tiramisu Cakes on CRAVE & COOK featuring espresso-soaked sponges, creamy mascarpone frosting, and cocoa finishes.',
    image: '/assets/aistudio/IMG-20261222-WA0020_ac5438a3.jpg',
    trimBorder: false,
    hasBakedBorder: false,
    iconKey: 'coffee',
    group: 'flavoured',
    recipeSlugs: [],
    relatedSlugs: ['european-and-classic-cakes', 'chocolate-cakes', 'no-bake-cakes', 'trending-flavour-cakes'],
  },
  {
    slug: 'european-and-classic-cakes',
    parentSlug: 'cakes-baking',
    name: 'European and Classic Cakes',
    shortDesc: 'Timeless Black Forest, hazelnut mirror-glaze tortes, and patisserie favourites.',
    intro:
      'Enduring European bakery traditions and classic layer cakes crafted with balanced cream, chocolate shavings, and heritage sponges.',
    seoTitle: 'European and Classic Cakes — Black Forest & Traditional Tortes',
    metaDescription:
      'Bake European and Classic Cakes on CRAVE & COOK including traditional Black Forest cherry cake and timeless golden sponge cake.',
    image: '/assets/aistudio/IMG-20261222-WA0021_5e792478.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'classic',
    recipeSlugs: ['classic-black-forest-cake', 'classic-vanilla-celebration-cake'],
    relatedSlugs: ['chocolate-cakes', 'coffee-and-tiramisu-cakes', 'vanilla-and-sponge-cakes', 'trending-flavour-cakes'],
  },
  {
    slug: 'trending-flavour-cakes',
    parentSlug: 'cakes-baking',
    name: 'Trending Flavour Cakes',
    shortDesc: 'Modern pistachio-rose, floral infusions, and bakery-inspired flavour pairings.',
    intro:
      'Contemporary cake flavour profiles featuring roasted pistachios, delicate rose petals, and bold modern frosting blends. New recipes coming soon.',
    seoTitle: 'Trending Flavour Cakes — Modern Pistachio & Bakery Cake Ideas',
    metaDescription:
      'Discover Trending Flavour Cakes on CRAVE & COOK highlighting modern pairings like pistachio rose and creative bakery layer cakes.',
    image: '/assets/aistudio/IMG-20261222-WA0022_73bbcab0.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'sparkles',
    group: 'flavoured',
    recipeSlugs: [],
    relatedSlugs: ['oreo-and-cookies-cakes', 'coffee-and-tiramisu-cakes', 'vegan-cakes', 'gluten-free-cakes'],
  },
  {
    slug: 'birthday-cakes',
    parentSlug: 'cakes-baking',
    name: 'Birthday Cakes',
    shortDesc: 'Show-stopping layered celebration cakes made for candles, slicing, and sharing.',
    intro:
      'Festive birthday cakes with sturdy golden or chocolate sponges, glossy ganache drips, and joyful piped frosting.',
    seoTitle: 'Birthday Cakes — Layered Celebration Cake Recipes',
    metaDescription:
      'Find celebration-ready Birthday Cake recipes on CRAVE & COOK including classic vanilla sponge cake and rich dark chocolate fudge cake.',
    image: '/assets/aistudio/IMG-20261222-WA0023_6fc1a530.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'party',
    group: 'occasion',
    recipeSlugs: ['classic-vanilla-celebration-cake', 'rich-dark-chocolate-fudge-cake'],
    relatedSlugs: ['chocolate-cakes', 'vanilla-and-sponge-cakes', 'red-velvet-cakes', 'holiday-and-christmas-cakes'],
  },
  {
    slug: 'holiday-and-christmas-cakes',
    parentSlug: 'cakes-baking',
    name: 'Holiday & Christmas Cakes',
    shortDesc: 'Seasonal celebration bakes decorated with winter motifs, berries, and warm spice.',
    intro:
      'Special-occasion holiday and Christmas cakes crafted to anchor cosy winter gatherings and joyful festive tables. New recipes coming soon.',
    seoTitle: 'Holiday & Christmas Cakes — Seasonal Celebration Cake Ideas',
    metaDescription:
      'Browse the Holiday & Christmas Cakes subcategory on CRAVE & COOK for winter celebration bakes and decorative festive cakes.',
    image: '/assets/aistudio/IMG-20261222-WA0024_868175b9.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'sparkles',
    group: 'occasion',
    recipeSlugs: [],
    relatedSlugs: ['birthday-cakes', 'fruit-cakes', 'carrot-cakes', 'pound-and-bundt-cakes'],
  },
  {
    slug: 'pound-and-bundt-cakes',
    parentSlug: 'cakes-baking',
    name: 'Pound and Bundt Cakes',
    shortDesc: 'Golden glazed loaf cakes and fluted bundt cakes made for teatime slicing.',
    intro:
      'Tender, buttery pound loaves and elegant fluted bundt cakes drizzled with simple citrus or vanilla glazes. New recipes coming soon.',
    seoTitle: 'Pound and Bundt Cakes — Glazed Loaf & Fluted Cake Recipes',
    metaDescription:
      'Explore the Pound and Bundt Cakes subcategory on CRAVE & COOK for buttery loaf cakes, lemon drizzle glazes, and classic bundt bakes.',
    image: '/assets/aistudio/IMG-20261222-WA0025_8fd4ee5e.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'cake',
    group: 'occasion',
    recipeSlugs: [],
    relatedSlugs: ['easy-homemade-cakes', 'lemon-and-citrus-cakes', 'carrot-cakes', 'air-fryer-cakes'],
  },
  {
    slug: 'no-bake-cakes',
    parentSlug: 'cakes-baking',
    name: 'No Bake Cakes',
    shortDesc: 'Oven-free chilled biscuit cakes, creamy ganache sets, and crisp cookie bases.',
    intro:
      'Effortless cakes that set beautifully in the refrigerator without turning on the oven—ideal for warm days and fast prep.',
    seoTitle: 'No Bake Cakes — Easy Chilled Oven-Free Cake Recipes',
    metaDescription:
      'Make easy No Bake Cakes on CRAVE & COOK including chilled chocolate biscuit cake with crisp tea biscuits and silky ganache.',
    image: '/assets/aistudio/IMG-20261222-WA0026_9ed36c74.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'snowflake',
    group: 'dietary-method',
    recipeSlugs: ['no-bake-chocolate-biscuit-cake'],
    relatedSlugs: ['chocolate-cakes', 'oreo-and-cookies-cakes', 'coffee-and-tiramisu-cakes', 'air-fryer-cakes'],
  },
  {
    slug: 'vegan-cakes',
    parentSlug: 'cakes-baking',
    name: 'Vegan Cakes',
    shortDesc: 'Plant-based sponges and almond-glazed bakes made with dairy-free ingredients.',
    intro:
      'Soft, flavourful cakes crafted without eggs or dairy using wholesome plant-based binders, citrus zest, and nuts. New recipes coming soon.',
    seoTitle: 'Vegan Cakes — Egg-Free & Dairy-Free Cake Recipes',
    metaDescription:
      'Explore the Vegan Cakes subcategory on CRAVE & COOK for plant-based cakes and egg-free, dairy-free baking inspiration.',
    image: '/assets/aistudio/IMG-20261222-WA0027_c9d803b7.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'sprout',
    group: 'dietary-method',
    recipeSlugs: [],
    relatedSlugs: ['gluten-free-cakes', 'lemon-and-citrus-cakes', 'fruit-cakes', 'trending-flavour-cakes'],
  },
  {
    slug: 'air-fryer-cakes',
    parentSlug: 'cakes-baking',
    name: 'Air Fryer Cakes',
    shortDesc: 'Compact golden cakes baked quickly in small tins inside your air fryer.',
    intro:
      'Fast, small-batch sponge and tea cakes baked evenly with circulating hot air and golden almond-studded tops. New recipes coming soon.',
    seoTitle: 'Air Fryer Cakes — Fast Small-Batch Air Fryer Cake Recipes',
    metaDescription:
      'Browse the Air Fryer Cakes subcategory on CRAVE & COOK for quick, evenly baked small-batch cakes made in an air fryer.',
    image: '/assets/aistudio/IMG-20261222-WA0028_37e82fcc.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'zap',
    group: 'dietary-method',
    recipeSlugs: [],
    relatedSlugs: ['easy-homemade-cakes', 'no-bake-cakes', 'pound-and-bundt-cakes', 'vanilla-and-sponge-cakes'],
  },
  {
    slug: 'easy-homemade-cakes',
    parentSlug: 'cakes-baking',
    name: 'Easy Homemade Cakes',
    shortDesc: 'Simple everyday marble loaves and pantry-friendly cakes for any baker.',
    intro:
      'Approachable homemade cakes using everyday pantry staples, minimal equipment, and straightforward mixing steps. New recipes coming soon.',
    seoTitle: 'Easy Homemade Cakes — Simple Everyday Cake Recipes',
    metaDescription:
      'Explore Easy Homemade Cakes on CRAVE & COOK featuring approachable pantry-friendly cakes, marble loaves, and simple baking steps.',
    image: '/assets/aistudio/IMG-20261222-WA0029_b0495368.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'chef-hat',
    group: 'occasion',
    recipeSlugs: [],
    relatedSlugs: ['vanilla-and-sponge-cakes', 'pound-and-bundt-cakes', 'air-fryer-cakes', 'carrot-cakes'],
  },
  {
    slug: 'gluten-free-cakes',
    parentSlug: 'cakes-baking',
    name: 'Gluten Free Cakes',
    shortDesc: 'Tender nut-flour and wheat-free cakes crowned with berries and pistachio cream.',
    intro:
      'Delicate, naturally moist cakes designed without wheat flour, showcasing ground nuts, fresh fruit, and vibrant frosting. New recipes coming soon.',
    seoTitle: 'Gluten Free Cakes — Wheat-Free & Nut-Flour Cake Recipes',
    metaDescription:
      'Discover the Gluten Free Cakes subcategory on CRAVE & COOK for moist wheat-free, pistachio, and berry cake recipes.',
    image: '/assets/aistudio/IMG-20261222-WA0030_39dcf538.jpg',
    trimBorder: true,
    hasBakedBorder: true,
    iconKey: 'wheat-off',
    group: 'dietary-method',
    recipeSlugs: [],
    relatedSlugs: ['vegan-cakes', 'trending-flavour-cakes', 'carrot-cakes', 'fruit-cakes'],
  },
];

export function getCakeSubcategoryRecipes(subcategory: CakeSubcategory): Recipe[] {
  const slugSet = new Set(subcategory.recipeSlugs);
  return RECIPES.filter((recipe) => slugSet.has(recipe.slug));
}
