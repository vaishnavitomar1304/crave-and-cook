import type {CategoryItem} from './categories';
import {RECIPES, type Recipe} from './recipes';

export type SubcategoryParentSlug = 'breakfast' | 'lunch' | 'dinner' | 'low-carb';

export interface CategorySubcategory extends CategoryItem {
  parentSlug: SubcategoryParentSlug;
  matchRecipe: (recipe: Recipe) => boolean;
}

const isIndianRecipe = (r: Recipe): boolean =>
  r.cuisine.toLowerCase().includes('indian') || r.categories.includes('indian');

const isSouthIndianBreakfast = (r: Recipe): boolean => {
  const haystack = `${r.slug} ${r.title} ${(r.keywords ?? []).join(' ')}`.toLowerCase();
  return /south indian|idli|dosa|upma|vada|uttapam|pongal|appam|pesarattu|sambar/.test(haystack);
};

const isVegetarianRecipe = (r: Recipe): boolean =>
  r.dietary.includes('Vegetarian') ||
  r.dietary.includes('Vegan') ||
  r.categories.includes('vegetarian');

/**
 * 8 subcategories added under Breakfast, Lunch, Dinner, and Low Carb main categories
 * using the exact supplied circular images in sequence (Image 1 -> Image 8).
 */
export const CATEGORY_SUBCATEGORIES: CategorySubcategory[] = [
  // 1. BREAKFAST RECIPES (2 subcategories)
  {
    slug: 'indian-breakfast-recipes',
    parentSlug: 'breakfast',
    name: 'Indian Breakfast Recipes',
    shortDesc: 'Warm spiced upma, soft idli, crisp dosa, poha, parathas, and hearty morning staples.',
    intro:
      'Explore comforting Indian breakfast recipes built on fragrant tempering, wholesome grains, lentils, and fresh herbs for an energising start to the day.',
    seoTitle: 'Indian Breakfast Recipes — Upma, Poha, Paratha, Idli & Morning Classics',
    metaDescription:
      'Discover delicious Indian Breakfast Recipes on CRAVE & COOK including rava upma, idli, masala dosa, paneer sandwiches, and wholesome morning plates.',
    image: '/assets/aistudio/IMG-20261229-WA0035_133169dd.jpg',
    trimBorder: true,
    iconKey: 'coffee',
    relatedSlugs: ['south-indian-breakfast-recipes'],
    matchRecipe: (r) => r.categories.includes('breakfast') && isIndianRecipe(r),
  },
  {
    slug: 'south-indian-breakfast-recipes',
    parentSlug: 'breakfast',
    name: 'South Indian Breakfast Recipes',
    shortDesc: 'Crispy golden masala dosa, fluffy idlis, medu vada, sambar, and coconut chutneys.',
    intro:
      'Authentic South Indian morning favourites featuring crispy fermented crepes, pillowy steamed idlis, aromatic rava upma, tangy sambar, and fresh chutneys.',
    seoTitle: 'South Indian Breakfast Recipes — Dosa, Idli, Vada, Upma & Chutneys',
    metaDescription:
      'Cook classic South Indian Breakfast Recipes on CRAVE & COOK including crispy masala dosa, soft rava idli with coconut chutney, and savoury vegetable upma.',
    image: '/assets/aistudio/IMG-20261229-WA0036_1__d53c8dc8.jpg',
    trimBorder: true,
    iconKey: 'utensils',
    relatedSlugs: ['indian-breakfast-recipes'],
    matchRecipe: (r) => r.categories.includes('breakfast') && isSouthIndianBreakfast(r),
  },

  // 2. LUNCH RECIPES (2 subcategories)
  {
    slug: 'indian-lunch-recipes',
    parentSlug: 'lunch',
    name: 'Indian Lunch Recipes',
    shortDesc: 'Comforting dal tadka, spiced vegetable sabzi, steamed rice, soft rotis, chutneys, and classic Indian thalis.',
    intro:
      'Enjoy wholesome Indian lunch recipes built around fragrant tempered dals, seasonal sabzis, fluffy steamed rice, soft homemade rotis, and fresh chutneys for a balanced midday meal.',
    seoTitle: 'Indian Lunch Recipes — Dal, Sabzi, Roti, Rice & Wholesome Midday Thalis',
    metaDescription:
      'Discover comforting Indian Lunch Recipes on CRAVE & COOK including dal tadka, mixed vegetable sabzi, soft chapatis, fragrant rice bowls, and everyday home-style thalis.',
    image: '/assets/aistudio/subcategory-indian-lunch-recipes.jpg',
    trimBorder: true,
    iconKey: 'utensils',
    relatedSlugs: ['vegetarian-lunch-recipes'],
    matchRecipe: (r) => r.categories.includes('lunch') && isIndianRecipe(r),
  },
  {
    slug: 'vegetarian-lunch-recipes',
    parentSlug: 'lunch',
    name: 'Vegetarian Lunch Recipes',
    shortDesc: 'Hearty paneer curries, yellow dal, vegetable sabzi, cooling raita, crisp salads, and soft flatbreads.',
    intro:
      'Explore nourishing vegetarian lunch recipes packed with plant-forward flavours—creamy paneer gravies, spiced lentils, colourful seasonal vegetables, fresh salads, cooling raita, and warm rotis.',
    seoTitle: 'Vegetarian Lunch Recipes — Paneer Curries, Wholesome Dal, Salads & Midday Meals',
    metaDescription:
      'Cook flavourful Vegetarian Lunch Recipes on CRAVE & COOK featuring paneer curries, comforting dals, fresh salads, cooling raita, and balanced plant-forward midday plates.',
    image: '/assets/aistudio/subcategory-vegetarian-lunch-recipes.jpg',
    trimBorder: true,
    iconKey: 'leaf',
    relatedSlugs: ['indian-lunch-recipes'],
    matchRecipe: (r) => r.categories.includes('lunch') && isVegetarianRecipe(r),
  },

  // 3. DINNER RECIPES (2 subcategories)
  {
    slug: 'indian-dinner-recipes',
    parentSlug: 'dinner',
    name: 'Indian Dinner Recipes',
    shortDesc: 'Aromatic paneer curries, spiced pulao, slow-simmered dals, raita, and soft chapatis.',
    intro:
      'Comforting Indian dinner dishes crafted with layered whole spices, creamy gravies, fragrant rice bowls, and warm breads for cosy evening meals.',
    seoTitle: 'Indian Dinner Recipes — Curries, Pulao, Dal & Comforting Evening Meals',
    metaDescription:
      'Cook flavourful Indian Dinner Recipes on CRAVE & COOK from smoky tandoori paneer tikka and fragrant curries to comforting family suppers.',
    image: '/assets/aistudio/IMG-20261230-WA0000_8f448ff3.jpg',
    trimBorder: true,
    iconKey: 'chef-hat',
    relatedSlugs: ['vegetarian-dinner-recipes'],
    matchRecipe: (r) => r.categories.includes('dinner') && isIndianRecipe(r),
  },
  {
    slug: 'vegetarian-dinner-recipes',
    parentSlug: 'dinner',
    name: 'Vegetarian Dinner Recipes',
    shortDesc: 'Hearty vegetarian curries, fragrant rice bowls, crispy bhindi, parathas, and skillet tacos.',
    intro:
      'Satisfying vegetarian dinner recipes that celebrate bold textures, aromatic herbs, paneer, and wholesome vegetables for effortless weeknight or family dining.',
    seoTitle: 'Vegetarian Dinner Recipes — Hearty Plant-Forward Suppers & Curries',
    metaDescription:
      'Discover Vegetarian Dinner Recipes on CRAVE & COOK featuring paneer dishes, vegetable curries, crisp tacos, and balanced evening meals.',
    image: '/assets/aistudio/IMG-20261230-WA0001_fe450517.jpg',
    trimBorder: true,
    iconKey: 'leaf',
    relatedSlugs: ['indian-dinner-recipes'],
    matchRecipe: (r) => r.categories.includes('dinner') && isVegetarianRecipe(r),
  },

  // 4. LOW CARB RECIPES (2 subcategories)
  {
    slug: 'low-carb-recipes',
    parentSlug: 'low-carb',
    name: 'Low Carb Recipes',
    shortDesc: 'Fresh herb omelettes, avocado plates, roasted cauliflower bowls, and crisp greens.',
    intro:
      'Light, satisfying low-carb recipes centred on fibre-rich non-starchy vegetables, wholesome fats, leafy herbs, and balanced protein.',
    seoTitle: 'Low Carb Recipes — Light Vegetable Bowls, Omelettes & Balanced Plates',
    metaDescription:
      'Explore Low Carb Recipes on CRAVE & COOK featuring roasted cauliflower bowls, fresh greens, avocado plates, and transparent nutrition estimates.',
    image: '/assets/aistudio/IMG-20261230-WA0002_6342547f.jpg',
    trimBorder: true,
    iconKey: 'salad',
    relatedSlugs: ['indian-low-carb-recipes'],
    matchRecipe: (r) => r.categories.includes('low-carb'),
  },
  {
    slug: 'indian-low-carb-recipes',
    parentSlug: 'low-carb',
    name: 'Indian Low Carb Recipes',
    shortDesc: 'Spiced palak paneer, cauliflower rice pulao, herb tikkis, fresh raita, and light Indian plates.',
    intro:
      'Classic Indian flavours thoughtfully adapted for lower-carbohydrate eating—featuring leafy spinach curries, paneer, aromatic cauliflower rice, and cooling yogurt sides.',
    seoTitle: 'Indian Low Carb Recipes — Palak Paneer, Cauliflower Pulao & Light Indian Meals',
    metaDescription:
      'Discover Indian Low Carb Recipes on CRAVE & COOK combining bold Indian spices, paneer, greens, and smart low-carb everyday meal ideas.',
    image: '/assets/aistudio/IMG-20261230-WA0003_4257a196.jpg',
    trimBorder: true,
    iconKey: 'sparkles',
    relatedSlugs: ['low-carb-recipes'],
    matchRecipe: (r) => r.categories.includes('low-carb') && isIndianRecipe(r),
  },
];

export function getSubcategoriesByParent(parentSlug: string): CategorySubcategory[] {
  return CATEGORY_SUBCATEGORIES.filter((sub) => sub.parentSlug === parentSlug);
}

export function findCategorySubcategory(
  parentSlug: string,
  subSlug: string,
): CategorySubcategory | undefined {
  return CATEGORY_SUBCATEGORIES.find(
    (sub) => sub.parentSlug === parentSlug && sub.slug === subSlug,
  );
}

export function getSubcategoryRecipes(subcategory: CategorySubcategory): Recipe[] {
  return RECIPES.filter((recipe) => subcategory.matchRecipe(recipe));
}
