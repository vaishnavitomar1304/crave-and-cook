/**
 * Permanently removed CRAVE & COOK URLs that must return HTTP 410 Gone
 * and never appear in XML sitemaps, internal links, or redirect silently to /.
 */

export const REMOVED_ARTICLE_PATHS: readonly string[] = [
  '/articles/15-easy-healthy-breakfast-ideas',
  '/articles/ultimate-guide-to-indian-spices',
  '/articles/20-quick-delicious-dinner-recipes',
  '/articles/how-to-plan-balanced-weekly-meal-plan',
];

export const REMOVED_GUIDE_PATHS: readonly string[] = [
  '/guides/food-storage-guides',
  '/guides/baking-guides',
  '/guides/kitchen-tips-tricks',
  '/guides/cooking-basics',
];

export const REMOVED_RECIPE_PATHS: readonly string[] = [
  '/recipes/sesame-ginger-crispy-tofu-noodles',
  '/recipes/blood-orange-pistachio-almond-tart',
  '/recipes/strawberry-fig-cardamom-oat-bowl',
  '/recipes/citrus-tahini-sweet-potato-harvest-bowl',
  '/recipes/spiced-chickpea-red-lentil-masala',
  '/recipes/roasted-garlic-basil-tagliatelle',
  '/recipes/classic-kanda-poha',
  '/recipes/creamy-mango-smoothie',
  '/recipes/crispy-aloo-paratha',
  '/recipes/soft-homemade-sandwich-bread',
  '/recipes/velvet-blueberry-smoothie',
  '/recipes/fluffy-vanilla-oat-pancakes',
  '/recipes/creamy-tomato-soup',
  '/recipes/classic-mushroom-soup',
  '/recipes/chicken-noodle-soup',
  '/recipes/grilled-chicken',
  '/recipes/creamy-paneer-butter-masala',
  '/recipes/garlic-butter-steak',
  '/recipes/grilled-ribeye-steak',
  '/recipes/beef-steak-roasted-vegetables',
  '/recipes/sparkling-virgin-mojito',
  '/recipes/sweet-corn-soup',
  '/recipes/pepper-steak',
  '/recipes/garlic-butter-shrimp',
  '/recipes/grilled-salmon',
  '/recipes/crispy-baked-chicken',
  '/recipes/garlic-butter-chicken',
  '/recipes/chicken-curry',
  '/recipes/fish-and-chips',
  '/recipes/lemon-butter-fish',
  '/recipes/berry-pink-chocolate-cupcakes',
  '/recipes/blue-lagoon-party-mocktail',
];

export const REMOVED_LEGACY_CATEGORY_PATHS: readonly string[] = [
  '/recipes/category/festive',
  '/categories/festive',
];

export const ALL_REMOVED_GONE_PATHS: readonly string[] = [
  ...REMOVED_ARTICLE_PATHS,
  ...REMOVED_GUIDE_PATHS,
  ...REMOVED_RECIPE_PATHS,
  ...REMOVED_LEGACY_CATEGORY_PATHS,
];

const REMOVED_SET = new Set(ALL_REMOVED_GONE_PATHS.map((p) => p.toLowerCase()));

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

export function isRemovedGonePath(pathname: string): boolean {
  return REMOVED_SET.has(normalizePathname(pathname));
}
