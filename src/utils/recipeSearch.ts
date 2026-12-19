import {RECIPES, type Recipe} from '../data/recipes';

export type RecipeSortOption = 'relevance' | 'newest' | 'cookTime' | 'alphabetical';
export type PrepTimeFilter = 'all' | '10' | '20' | '30' | 'over30';
export type DifficultyFilter = 'all' | 'Easy' | 'Medium' | 'Refined';
export type DietaryFilter = 'all' | 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'High Protein';

export interface CategoryQuickFilter {
  id: string;
  label: string;
  match: (recipe: Recipe) => boolean;
}

/**
 * Normalizes user queries and searchable text for tolerant matching:
 * - lowercases, strips accents/diacritics, removes punctuation, collapses extra spaces
 */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Common culinary spelling normalizations and regional synonyms
 * (maps variant -> canonical group token).
 */
const SPELLING_SYNONYMS: Record<string, string[]> = {
  paneer: ['panir', 'cottage cheese', 'indian cheese'],
  potato: ['potatoes', 'aloo', 'alu', 'spud'],
  sweetpotato: ['sweet potato', 'sweet potatoes', 'shakarkandi'],
  yogurt: ['yoghurt', 'curd', 'dahi'],
  chilli: ['chili', 'chilies', 'chillies', 'chile', 'pepper'],
  coriander: ['cilantro', 'dhania'],
  chickpea: ['chickpeas', 'chana', 'chole', 'garbanzo'],
  lentil: ['lentils', 'dal', 'dahl', 'daal'],
  paratha: ['parantha', 'parotta', 'flatbread'],
  pancake: ['pancakes', 'flapjack', 'griddle cake'],
  oats: ['oat', 'oatmeal', 'porridge'],
  smoothie: ['smoothies', 'smoothy', 'shake'],
  milkshake: ['milkshakes', 'shake', 'shakes'],
  juice: ['juices', 'fresh juice', 'cooler'],
  dessert: ['desserts', 'desert', 'sweet', 'sweets'],
  cookie: ['cookies', 'biscuit', 'biscuits'],
  brownie: ['brownies', 'fudge brownie'],
  cake: ['cakes', 'gateau', 'sponge'],
  icecream: ['ice cream', 'gelato', 'frozen dessert'],
  cheesecake: ['cheese cake'],
  pudding: ['puddings', 'mousse', 'custard'],
  panipuri: ['pani puri', 'golgappa', 'gol gappa', 'puchka', 'phuchka'],
  gulabjamun: ['gulab jamun', 'jamun', 'mithai'],
  cauliflower: ['gobhi', 'gobi'],
  semolina: ['rava', 'suji', 'sooji'],
  flattenedrice: ['poha', 'pohe', 'aval', 'chivda'],
  sandwich: ['sandwiches', 'toastie', 'grilled cheese'],
  flavour: ['flavor'],
  fibre: ['fiber'],
  colour: ['color'],
  savoury: ['savory'],
  caramelised: ['caramelized'],
  italian: ['pasta', 'tagliatelle', 'parmesan', 'basil'],
  vegan: ['plant based', 'dairy free'],
  vegetarian: ['veg', 'veggie'],
  glutenfree: ['gluten free', 'gf'],
  highprotein: ['high protein', 'protein rich', 'protein'],
  healthy: ['nutritious', 'wholesome', 'wellness', 'light'],
  shrimp: ['prawn', 'prawns', 'scampi'],
  soup: ['broth', 'bisque', 'chowder', 'stew'],
  steak: ['ribeye', 'sirloin', 'strip steak', 'beef steak'],
  groundbeef: ['ground beef', 'minced beef', 'beef mince', 'keema'],
  seafood: ['fish', 'salmon', 'cod', 'shrimp', 'prawn', 'prawns'],
  chicken: ['poultry', 'roast chicken', 'baked chicken', 'grilled chicken'],
  meatball: ['meatballs', 'kofta'],
};

const VARIANT_TO_CANONICAL: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const [canonical, variants] of Object.entries(SPELLING_SYNONYMS)) {
    const allTerms = [canonical, ...variants].map(normalizeText).filter(Boolean);
    for (const term of allTerms) {
      const existing = map.get(term) ?? [];
      for (const candidate of allTerms) {
        if (!existing.includes(candidate)) {
          existing.push(candidate);
        }
      }
      map.set(term, existing);
    }
  }
  return map;
})();

function getExpandedTerms(token: string): string[] {
  const terms = new Set<string>([token]);
  const direct = VARIANT_TO_CANONICAL.get(token);
  if (direct) {
    direct.forEach((t) => terms.add(t));
  }
  // Check singular/plural light stem
  if (token.length > 3 && token.endsWith('s')) {
    const singular = token.slice(0, -1);
    terms.add(singular);
    VARIANT_TO_CANONICAL.get(singular)?.forEach((t) => terms.add(t));
  }
  if (token.length > 4 && token.endsWith('es')) {
    const singularEs = token.slice(0, -2);
    terms.add(singularEs);
    VARIANT_TO_CANONICAL.get(singularEs)?.forEach((t) => terms.add(t));
  }
  return Array.from(terms);
}

interface IndexedRecipe {
  recipe: Recipe;
  titleNorm: string;
  slugNorm: string;
  keywordsNorm: string;
  foodTypeNorm: string;
  cuisineNorm: string;
  dietaryNorm: string;
  categoriesNorm: string;
  ingredientsNorm: string;
  summaryNorm: string;
  allNorm: string;
  allCompact: string;
}

const RECIPE_INDEX: IndexedRecipe[] = (() => {
  const seen = new Set<string>();
  const indexed: IndexedRecipe[] = [];

  for (const recipe of RECIPES) {
    if (seen.has(recipe.slug)) continue;
    seen.add(recipe.slug);

    const titleNorm = normalizeText(recipe.title);
    const slugNorm = normalizeText(recipe.slug.replace(/-/g, ' '));
    const keywordsNorm = normalizeText((recipe.keywords ?? []).join(' '));
    const foodTypeNorm = normalizeText(recipe.foodType ?? '');
    const cuisineNorm = normalizeText(recipe.cuisine);
    const dietaryNorm = normalizeText(recipe.dietary.join(' '));
    const categoriesNorm = normalizeText(recipe.categories.join(' ').replace(/-/g, ' '));
    const ingredientsNorm = normalizeText(
      recipe.ingredients.map((i) => `${i.item} ${i.note ?? ''}`).join(' '),
    );
    const summaryNorm = normalizeText(`${recipe.summary} ${recipe.intro}`);
    const allNorm = [
      titleNorm,
      slugNorm,
      keywordsNorm,
      foodTypeNorm,
      cuisineNorm,
      dietaryNorm,
      categoriesNorm,
      ingredientsNorm,
      summaryNorm,
    ].join(' ');

    indexed.push({
      recipe,
      titleNorm,
      slugNorm,
      keywordsNorm,
      foodTypeNorm,
      cuisineNorm,
      dietaryNorm,
      categoriesNorm,
      ingredientsNorm,
      summaryNorm,
      allNorm,
      allCompact: allNorm.replace(/\s+/g, ''),
    });
  }

  return indexed;
})();

function matchesToken(entry: IndexedRecipe, token: string): {matched: boolean; score: number} {
  const variants = getExpandedTerms(token);
  let bestScore = 0;

  for (const variant of variants) {
    const isExactQuery = variant === token;
    const multiplier = isExactQuery ? 1 : 0.72;

    if (entry.titleNorm === variant) {
      bestScore = Math.max(bestScore, 120 * multiplier);
    } else if (entry.titleNorm.startsWith(variant)) {
      bestScore = Math.max(bestScore, 95 * multiplier);
    } else if (entry.titleNorm.split(' ').some((w) => w.startsWith(variant))) {
      bestScore = Math.max(bestScore, 80 * multiplier);
    } else if (entry.titleNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 65 * multiplier);
    } else if (entry.keywordsNorm.includes(variant) || entry.foodTypeNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 52 * multiplier);
    } else if (entry.cuisineNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 46 * multiplier);
    } else if (entry.dietaryNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 44 * multiplier);
    } else if (entry.ingredientsNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 38 * multiplier);
    } else if (entry.categoriesNorm.includes(variant) || entry.slugNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 30 * multiplier);
    } else if (entry.summaryNorm.includes(variant)) {
      bestScore = Math.max(bestScore, 22 * multiplier);
    } else if (variant.length >= 4 && entry.allCompact.includes(variant.replace(/\s+/g, ''))) {
      bestScore = Math.max(bestScore, 18 * multiplier);
    }
  }

  return {matched: bestScore > 0, score: bestScore};
}

function recipeMatchesKeywords(recipe: Recipe, needles: string[]): boolean {
  const haystack = normalizeText(
    [
      recipe.title,
      recipe.foodType ?? '',
      recipe.cuisine,
      ...(recipe.keywords ?? []),
      ...recipe.dietary,
      ...recipe.categories.map((c) => c.replace(/-/g, ' ')),
    ].join(' '),
  );
  return needles.some((needle) => haystack.includes(normalizeText(needle)));
}

/**
 * Independent quick-filter presets tailored per recipe category.
 */
export function getCategoryQuickFilters(categorySlug: string): CategoryQuickFilter[] {
  const presets: Record<string, CategoryQuickFilter[]> = {
    breakfast: [
      {
        id: 'quick-breakfast',
        label: 'Quick Breakfast',
        match: (r) => r.prepMinutes + r.cookMinutes <= 22,
      },
      {
        id: 'healthy-breakfast',
        label: 'Healthy Breakfast',
        match: (r) => r.categories.includes('healthy') || recipeMatchesKeywords(r, ['healthy breakfast', 'oats', 'idli', 'upma', 'poha', 'wellness']),
      },
      {
        id: 'indian-breakfast',
        label: 'Indian Breakfast',
        match: (r) => r.cuisine.toLowerCase().includes('indian') || r.categories.includes('indian'),
      },
      {
        id: 'high-protein-breakfast',
        label: 'High Protein Breakfast',
        match: (r) => r.dietary.includes('High Protein') || r.nutrition.proteinG >= 12 || r.categories.includes('high-protein'),
      },
    ],
    lunch: [
      {
        id: 'indian-lunch',
        label: 'Indian Lunch',
        match: (r) => r.cuisine.toLowerCase().includes('indian') || r.categories.includes('indian'),
      },
      {
        id: 'healthy-lunch',
        label: 'Healthy Lunch',
        match: (r) => r.categories.includes('healthy') || r.categories.includes('salads-bowls'),
      },
      {
        id: 'quick-lunch',
        label: 'Quick Lunch',
        match: (r) => r.prepMinutes + r.cookMinutes <= 25,
      },
      {
        id: 'vegetarian-lunch',
        label: 'Vegetarian Lunch',
        match: (r) => r.dietary.includes('Vegetarian'),
      },
    ],
    dinner: [
      {
        id: 'quick-dinner',
        label: 'Quick Dinner',
        match: (r) => r.prepMinutes + r.cookMinutes <= 30,
      },
      {
        id: 'healthy-dinner',
        label: 'Healthy Dinner',
        match: (r) => r.categories.includes('healthy') || r.nutrition.calories <= 420,
      },
      {
        id: 'family-dinner',
        label: 'Family Dinner',
        match: (r) => r.servings >= 3,
      },
      {
        id: 'high-protein-dinner',
        label: 'High Protein Dinner',
        match: (r) => r.dietary.includes('High Protein') || r.nutrition.proteinG >= 16,
      },
    ],
    desserts: [
      {
        id: 'cakes',
        label: 'Cakes',
        match: (r) => recipeMatchesKeywords(r, ['cake', 'tart', 'cheesecake', 'brownie']),
      },
      {
        id: 'cookies',
        label: 'Cookies',
        match: (r) => r.categories.includes('cookies') || recipeMatchesKeywords(r, ['cookie']),
      },
      {
        id: 'ice-cream',
        label: 'Ice Cream',
        match: (r) => recipeMatchesKeywords(r, ['ice cream', 'frozen dessert']),
      },
      {
        id: 'indian-sweets',
        label: 'Indian Sweets',
        match: (r) => r.cuisine.toLowerCase().includes('indian') || recipeMatchesKeywords(r, ['gulab jamun', 'indian sweet', 'mithai']),
      },
      {
        id: 'chocolate-desserts',
        label: 'Chocolate Desserts',
        match: (r) => recipeMatchesKeywords(r, ['chocolate', 'cocoa', 'brownie', 'fudge']),
      },
    ],
    snacks: [
      {
        id: 'indian-snacks',
        label: 'Indian Snacks',
        match: (r) => r.cuisine.toLowerCase().includes('indian') || r.categories.includes('indian'),
      },
      {
        id: 'healthy-snacks',
        label: 'Healthy Snacks',
        match: (r) => r.categories.includes('healthy') || r.dietary.includes('High Protein') || r.nutrition.calories <= 220,
      },
      {
        id: 'quick-snacks',
        label: 'Quick Snacks',
        match: (r) => r.prepMinutes + r.cookMinutes <= 25,
      },
      {
        id: 'baked-snacks',
        label: 'Baked Snacks',
        match: (r) => r.categories.includes('cakes-baking') || recipeMatchesKeywords(r, ['roasted', 'baked', 'cookies', 'brownies']),
      },
    ],
    'smoothies-juices': [
      {
        id: 'smoothies',
        label: 'Smoothies',
        match: (r) => recipeMatchesKeywords(r, ['smoothie', 'green smoothie']),
      },
      {
        id: 'juices',
        label: 'Juices',
        match: (r) => recipeMatchesKeywords(r, ['juice', 'fresh juice']),
      },
      {
        id: 'milkshakes',
        label: 'Milkshakes',
        match: (r) => recipeMatchesKeywords(r, ['milkshake', 'shake']),
      },
      {
        id: 'coffee',
        label: 'Iced Coffee',
        match: (r) => recipeMatchesKeywords(r, ['coffee', 'espresso', 'latte']),
      },
    ],
    'cakes-baking': [
      {
        id: 'chocolate-cake',
        label: 'Chocolate',
        match: (r) => recipeMatchesKeywords(r, ['chocolate', 'cocoa', 'black forest']),
      },
      {
        id: 'vanilla-cake',
        label: 'Vanilla & Fruit',
        match: (r) => recipeMatchesKeywords(r, ['vanilla', 'orange', 'cherry', 'berry']),
      },
      {
        id: 'festive-cake',
        label: 'Celebration Cakes',
        match: (r) => r.categories.includes('festive'),
      },
      {
        id: 'easy-cake',
        label: 'Easy Bakes',
        match: (r) => r.difficulty === 'Easy',
      },
    ],
    'cupcakes-muffins': [
      {
        id: 'cupcakes',
        label: 'Cupcakes',
        match: (r) => recipeMatchesKeywords(r, ['cupcake']),
      },
      {
        id: 'muffins',
        label: 'Muffins',
        match: (r) => recipeMatchesKeywords(r, ['muffin']),
      },
      {
        id: 'berry-bake',
        label: 'Berry & Fruit',
        match: (r) => recipeMatchesKeywords(r, ['berry', 'blueberry', 'banana']),
      },
    ],
    'brownies-bars': [
      {
        id: 'brownies',
        label: 'Brownies',
        match: (r) => recipeMatchesKeywords(r, ['brownie']),
      },
      {
        id: 'bars',
        label: 'Dessert Bars',
        match: (r) => recipeMatchesKeywords(r, ['bar', 'lemon bar', 'caramel bar']),
      },
      {
        id: 'chocolate-bars',
        label: 'Chocolate',
        match: (r) => recipeMatchesKeywords(r, ['chocolate', 'fudge', 'cocoa']),
      },
    ],
    cheesecakes: [
      {
        id: 'no-bake-cc',
        label: 'No-Bake',
        match: (r) => r.categories.includes('no-bake') || recipeMatchesKeywords(r, ['no-bake', 'no bake']),
      },
      {
        id: 'berry-cc',
        label: 'Berry',
        match: (r) => recipeMatchesKeywords(r, ['strawberry', 'blueberry', 'berry']),
      },
      {
        id: 'baked-cc',
        label: 'Baked',
        match: (r) => r.cookMinutes > 0,
      },
    ],
    'bread-baking': [
      {
        id: 'savory-bread',
        label: 'Savoury Breads',
        match: (r) => recipeMatchesKeywords(r, ['garlic', 'sandwich', 'loaf', 'bread']),
      },
      {
        id: 'sweet-pastry',
        label: 'Pastries & Rolls',
        match: (r) => recipeMatchesKeywords(r, ['croissant', 'cinnamon roll', 'pastry']),
      },
    ],
    'ice-cream-frozen': [
      {
        id: 'ice-cream',
        label: 'Ice Cream',
        match: (r) => recipeMatchesKeywords(r, ['ice cream']),
      },
      {
        id: 'sorbet',
        label: 'Sorbet & Yogurt',
        match: (r) => recipeMatchesKeywords(r, ['sorbet', 'frozen yogurt']),
      },
      {
        id: 'no-churn',
        label: 'No-Churn',
        match: (r) => r.cookMinutes === 0,
      },
    ],
    'no-bake': [
      {
        id: 'cups',
        label: 'Dessert Cups',
        match: (r) => recipeMatchesKeywords(r, ['cup', 'layered', 'parfait']),
      },
      {
        id: 'chocolate-nb',
        label: 'Chocolate',
        match: (r) => recipeMatchesKeywords(r, ['chocolate', 'biscuit']),
      },
      {
        id: 'quick-nb',
        label: 'Under 20 Mins',
        match: (r) => r.prepMinutes <= 20,
      },
    ],
    smoothies: [
      {
        id: 'fruit-smoothies',
        label: 'Fruit Smoothies',
        match: (r) => recipeMatchesKeywords(r, ['mango', 'blueberry', 'strawberry']),
      },
      {
        id: 'green-smoothies',
        label: 'Green & Wellness',
        match: (r) => recipeMatchesKeywords(r, ['spinach', 'green', 'wellness']),
      },
    ],
    'mocktails-party-drinks': [
      {
        id: 'citrus-mocktail',
        label: 'Citrus & Mint',
        match: (r) => recipeMatchesKeywords(r, ['mojito', 'lime', 'lemon', 'lagoon']),
      },
      {
        id: 'berry-mocktail',
        label: 'Berry & Tropical',
        match: (r) => recipeMatchesKeywords(r, ['strawberry', 'tropical', 'sunrise', 'mango']),
      },
      {
        id: 'quick-drink',
        label: 'Ready in 5 Mins',
        match: (r) => r.prepMinutes <= 5,
      },
    ],
    soup: [
      {
        id: 'creamy-soup',
        label: 'Creamy Soups',
        match: (r) => recipeMatchesKeywords(r, ['tomato soup', 'mushroom soup', 'creamy']),
      },
      {
        id: 'broth-soup',
        label: 'Noodle & Broth',
        match: (r) => recipeMatchesKeywords(r, ['noodle', 'corn', 'broth', 'chicken']),
      },
      {
        id: 'veg-soup',
        label: 'Vegetarian',
        match: (r) => r.dietary.includes('Vegetarian'),
      },
    ],
    'steak-beef-dinner': [
      {
        id: 'butter-steak',
        label: 'Garlic Butter',
        match: (r) => recipeMatchesKeywords(r, ['garlic butter', 'herb butter']),
      },
      {
        id: 'grilled-steak',
        label: 'Grilled & Ribeye',
        match: (r) => recipeMatchesKeywords(r, ['ribeye', 'grilled']),
      },
      {
        id: 'quick-steak',
        label: 'Under 25 Mins',
        match: (r) => r.prepMinutes + r.cookMinutes <= 25,
      },
    ],
    seafood: [
      {
        id: 'shrimp-prawns',
        label: 'Shrimp & Prawns',
        match: (r) => recipeMatchesKeywords(r, ['shrimp', 'prawn']),
      },
      {
        id: 'fish-fillets',
        label: 'Salmon & Fish',
        match: (r) => recipeMatchesKeywords(r, ['salmon', 'fish', 'cod', 'lemon butter']),
      },
      {
        id: 'quick-seafood',
        label: 'Under 20 Mins',
        match: (r) => r.prepMinutes + r.cookMinutes <= 20,
      },
    ],
    chicken: [
      {
        id: 'baked-grilled-chicken',
        label: 'Baked & Grilled',
        match: (r) => recipeMatchesKeywords(r, ['baked', 'grilled', 'roast']),
      },
      {
        id: 'curry-skillet-chicken',
        label: 'Curry & Skillet',
        match: (r) => recipeMatchesKeywords(r, ['curry', 'garlic butter', 'skillet']),
      },
      {
        id: 'soup-chicken',
        label: 'Chicken Soup',
        match: (r) => r.categories.includes('soup'),
      },
    ],
    'ground-beef': [
      {
        id: 'meatballs',
        label: 'Meatballs',
        match: (r) => recipeMatchesKeywords(r, ['meatball']),
      },
      {
        id: 'tacos',
        label: 'Tacos',
        match: (r) => recipeMatchesKeywords(r, ['taco']),
      },
      {
        id: 'one-pan-beef',
        label: 'Skillet & Baked',
        match: (r) => recipeMatchesKeywords(r, ['skillet', 'stuffed pepper', 'baked']),
      },
    ],
  };

  if (presets[categorySlug]) {
    return presets[categorySlug];
  }

  return [
    {
      id: 'quick-30',
      label: 'Under 30 Mins',
      match: (r) => r.prepMinutes + r.cookMinutes <= 30,
    },
    {
      id: 'vegan',
      label: 'Vegan',
      match: (r) => r.dietary.includes('Vegan'),
    },
    {
      id: 'gluten-free',
      label: 'Gluten-Free',
      match: (r) => r.dietary.includes('Gluten-Free'),
    },
    {
      id: 'high-protein',
      label: 'High Protein',
      match: (r) => r.dietary.includes('High Protein') || r.nutrition.proteinG >= 15,
    },
  ];
}

export interface SearchRecipesOptions {
  query?: string;
  categorySlug?: string | null;
  quickFilterId?: string | null;
  prepTime?: PrepTimeFilter;
  dietary?: DietaryFilter;
  difficulty?: DifficultyFilter;
  sortBy?: RecipeSortOption;
}

export function searchRecipes({
  query = '',
  categorySlug = null,
  quickFilterId = null,
  prepTime = 'all',
  dietary = 'all',
  difficulty = 'all',
  sortBy = 'relevance',
}: SearchRecipesOptions): Recipe[] {
  const normQuery = normalizeText(query);
  const tokens = normQuery ? normQuery.split(' ').filter(Boolean) : [];
  const quickFilters = categorySlug ? getCategoryQuickFilters(categorySlug) : [];
  const activeQuickFilter = quickFilterId
    ? quickFilters.find((f) => f.id === quickFilterId)
    : undefined;

  const scored: Array<{recipe: Recipe; score: number}> = [];

  for (const entry of RECIPE_INDEX) {
    const {recipe} = entry;

    if (categorySlug && !recipe.categories.includes(categorySlug)) {
      continue;
    }

    if (activeQuickFilter && !activeQuickFilter.match(recipe)) {
      continue;
    }

    if (prepTime !== 'all') {
      if (prepTime === 'over30') {
        if (recipe.prepMinutes <= 30) continue;
      } else {
        const limit = Number(prepTime);
        if (recipe.prepMinutes > limit) continue;
      }
    }

    if (dietary !== 'all' && !recipe.dietary.includes(dietary)) {
      continue;
    }

    if (difficulty !== 'all' && recipe.difficulty !== difficulty) {
      continue;
    }

    if (tokens.length === 0) {
      scored.push({recipe, score: 0});
      continue;
    }

    // Check full phrase bonus first
    let totalScore = 0;
    if (entry.titleNorm.includes(normQuery)) {
      totalScore += 55;
    }

    let allMatched = true;
    for (const token of tokens) {
      const result = matchesToken(entry, token);
      if (!result.matched) {
        allMatched = false;
        break;
      }
      totalScore += result.score;
    }

    if (!allMatched) {
      // Allow compact phrase match (e.g. "panipuri" matching "pani puri" or "icecream" matching "ice cream")
      const compactQuery = normQuery.replace(/\s+/g, '');
      const compactSynonyms = getExpandedTerms(compactQuery);
      const matchedCompact = compactSynonyms.some(
        (syn) => syn.length >= 4 && entry.allCompact.includes(syn.replace(/\s+/g, '')),
      );
      if (!matchedCompact) continue;
      totalScore = 30;
    }

    scored.push({recipe, score: totalScore});
  }

  scored.sort((a, b) => {
    if (sortBy === 'newest') {
      return b.recipe.publishedAt.localeCompare(a.recipe.publishedAt);
    }
    if (sortBy === 'cookTime') {
      return (
        a.recipe.prepMinutes +
        a.recipe.cookMinutes -
        (b.recipe.prepMinutes + b.recipe.cookMinutes)
      );
    }
    if (sortBy === 'alphabetical') {
      return a.recipe.title.localeCompare(b.recipe.title);
    }
    // Relevance: highest score first, then newest
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.recipe.publishedAt.localeCompare(a.recipe.publishedAt);
  });

  return scored.map((item) => item.recipe);
}

export function getRecipeSuggestions(
  query: string,
  options?: {categorySlug?: string | null; limit?: number},
): Recipe[] {
  const norm = normalizeText(query);
  if (!norm) return [];
  const limit = options?.limit ?? 6;
  return searchRecipes({
    query: norm,
    categorySlug: options?.categorySlug ?? null,
    sortBy: 'relevance',
  }).slice(0, limit);
}

export function getRelatedRecipeSuggestions(
  categorySlug?: string | null,
  excludeSlugs: string[] = [],
  limit = 3,
): Recipe[] {
  const exclude = new Set(excludeSlugs);
  const inCategory = categorySlug
    ? RECIPES.filter((r) => r.categories.includes(categorySlug) && !exclude.has(r.slug))
    : [];
  const source = inCategory.length > 0
    ? inCategory
    : RECIPES.filter((r) => !exclude.has(r.slug) && r.trending);
  const fallback = source.length > 0 ? source : RECIPES.filter((r) => !exclude.has(r.slug));
  return fallback.slice(0, limit);
}
