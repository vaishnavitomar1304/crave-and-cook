import {BrowserRouter, Navigate, Route, Routes, useParams} from 'react-router-dom';
import {ThemeProvider} from './context/ThemeContext';
import {FavouritesProvider} from './context/FavouritesContext';
import {RecipeRatingProvider} from './context/RecipeRatingContext';
import {Layout} from './components/Layout';
import {HomePage} from './pages/HomePage';
import {RecipesPage} from './pages/RecipesPage';
import {CategoriesPage} from './pages/CategoriesPage';
import {CategoryDetailPage} from './pages/CategoryDetailPage';
import {CategorySubcategoryPage} from './pages/CategorySubcategoryPage';
import {CakeSubcategoryPage} from './pages/CakeSubcategoryPage';
import {EgglessChocolateCakePage} from './pages/EgglessChocolateCakePage';
import {GermanChocolateCakePage} from './pages/GermanChocolateCakePage';
import {ChocolateFudgeCakePage} from './pages/ChocolateFudgeCakePage';
import {TripleChocolateCakePage} from './pages/TripleChocolateCakePage';
import {ChocolateLavaCakePage} from './pages/ChocolateLavaCakePage';
import {ChocolateGanacheCakePage} from './pages/ChocolateGanacheCakePage';
import {RedVelvetCakePage} from './pages/RedVelvetCakePage';
import {RedVelvetCheesecakePage} from './pages/RedVelvetCheesecakePage';
import {EgglessRedVelvetCakePage} from './pages/EgglessRedVelvetCakePage';
import {CarrotCakePage} from './pages/CarrotCakePage';
import {MoistCarrotCakePage} from './pages/MoistCarrotCakePage';
import {EgglessCarrotCakePage} from './pages/EgglessCarrotCakePage';
import {VanillaSpongeCakePage} from './pages/VanillaSpongeCakePage';
import {MoistVanillaCakePage} from './pages/MoistVanillaCakePage';
import {VictoriaSpongeCakePage} from './pages/VictoriaSpongeCakePage';
import {MarbleCakePage} from './pages/MarbleCakePage';
import {EgglessVanillaCakePage} from './pages/EgglessVanillaCakePage';
import {EgglessSpongeCakePage} from './pages/EgglessSpongeCakePage';
import {EgglessMarbleCakePage} from './pages/EgglessMarbleCakePage';
import {LemonDrizzleCakePage} from './pages/LemonDrizzleCakePage';
import {LemonPoundCakePage} from './pages/LemonPoundCakePage';
import {LemonBlueberryCakePage} from './pages/LemonBlueberryCakePage';
import {EasyEgglessLemonCakePage} from './pages/EasyEgglessLemonCakePage';
import {FreshStrawberryCakePage} from './pages/FreshStrawberryCakePage';
import {OrangeFruitCakePage} from './pages/OrangeFruitCakePage';
import {EasyBlueberryCakePage} from './pages/EasyBlueberryCakePage';
import {EasyAppleCakePage} from './pages/EasyAppleCakePage';
import {EasyPineappleUpsideDownCakePage} from './pages/EasyPineappleUpsideDownCakePage';
import {WhiteChocolateRaspberryCakePage} from './pages/WhiteChocolateRaspberryCakePage';
import {ChocolateRaspberryCakePage} from './pages/ChocolateRaspberryCakePage';
import {EgglessAppleCakePage} from './pages/EgglessAppleCakePage';
import {EggFreeRaspberryCakePage} from './pages/EggFreeRaspberryCakePage';
import {EgglessPineappleCreamCakePage} from './pages/EgglessPineappleCreamCakePage';
import {HomemadeEgglessFruitCakePage} from './pages/HomemadeEgglessFruitCakePage';
import {EgglessStrawberryShortcakePage} from './pages/EgglessStrawberryShortcakePage';
import {EgglessOrangeCakePage} from './pages/EgglessOrangeCakePage';
import {EgglessLemonBlueberryCakePage} from './pages/EgglessLemonBlueberryCakePage';
import {ThreeIngredientOreoCakePage} from './pages/ThreeIngredientOreoCakePage';
import {EasyThreeIngredientChocolateCakePage} from './pages/EasyThreeIngredientChocolateCakePage';
import {ChocolateCookiesButterCakePage} from './pages/ChocolateCookiesButterCakePage';
import {BiscoffCakePage} from './pages/BiscoffCakePage';
import {KandaPohaPage} from './pages/KandaPohaPage';
import {BatataPohaPage} from './pages/BatataPohaPage';
import {IndoriPohaPage} from './pages/IndoriPohaPage';
import {CloudSoftIdliPage} from './pages/CloudSoftIdliPage';
import {KanchipuramIdliPage} from './pages/KanchipuramIdliPage';
import {PunjabiRajmaMasalaPage} from './pages/PunjabiRajmaMasalaPage';
import {PunjabiChholeMasalaPage} from './pages/PunjabiChholeMasalaPage';
import {DalTadkaPage} from './pages/DalTadkaPage';
import {VegetableLasagnaPage} from './pages/VegetableLasagnaPage';
import {EggplantParmesanPage} from './pages/EggplantParmesanPage';
import {RecipeDetailPage} from './pages/RecipeDetailPage';
import {EGGLESS_CAKE_PATH} from './data/egglessChocolateCakeArticle';
import {GERMAN_CAKE_PATH} from './data/germanChocolateCakeArticle';
import {FUDGE_CAKE_PATH} from './data/chocolateFudgeCakeArticle';
import {TRIPLE_CAKE_PATH} from './data/tripleChocolateCakeArticle';
import {LAVA_CAKE_PATH} from './data/chocolateLavaCakeArticle';
import {GANACHE_CAKE_PATH} from './data/chocolateGanacheCakeArticle';
import {RED_VELVET_PATH} from './data/redVelvetCakeArticle';
import {RV_CHEESECAKE_PATH} from './data/redVelvetCheesecakeArticle';
import {EGGLESS_RV_PATH} from './data/egglessRedVelvetCakeArticle';
import {CARROT_CAKE_PATH} from './data/carrotCakeArticle';
import {MOIST_CARROT_CAKE_PATH} from './data/moistCarrotCakeArticle';
import {EGGLESS_CARROT_PATH} from './data/egglessCarrotCakeArticle';
import {VANILLA_SPONGE_PATH} from './data/vanillaSpongeCakeArticle';
import {MOIST_VANILLA_PATH} from './data/moistVanillaCakeArticle';
import {VICTORIA_SPONGE_PATH} from './data/victoriaSpongeCakeArticle';
import {MARBLE_CAKE_PATH} from './data/marbleCakeArticle';
import {EGGLESS_VANILLA_PATH} from './data/egglessVanillaCakeArticle';
import {EGGLESS_SPONGE_PATH} from './data/egglessSpongeCakeArticle';
import {EGGLESS_MARBLE_PATH} from './data/egglessMarbleCakeArticle';
import {LEMON_DRIZZLE_PATH} from './data/lemonDrizzleCakeArticle';
import {LEMON_POUND_PATH} from './data/lemonPoundCakeArticle';
import {LEMON_BLUEBERRY_PATH} from './data/lemonBlueberryCakeArticle';
import {EGGLESS_LEMON_PATH} from './data/easyEgglessLemonCakeArticle';
import {FRESH_STRAWBERRY_PATH} from './data/freshStrawberryCakeArticle';
import {ORANGE_FRUIT_PATH} from './data/orangeFruitCakeArticle';
import {EASY_BLUEBERRY_PATH} from './data/easyBlueberryCakeArticle';
import {EASY_APPLE_PATH} from './data/easyAppleCakeArticle';
import {EASY_PINEAPPLE_PATH} from './data/easyPineappleUpsideDownCakeArticle';
import {WHITE_CHOC_RASPBERRY_PATH} from './data/whiteChocolateRaspberryCakeArticle';
import {CHOC_RASPBERRY_PATH} from './data/chocolateRaspberryCakeArticle';
import {EGGLESS_APPLE_PATH} from './data/egglessAppleCakeArticle';
import {EGG_FREE_RASPBERRY_PATH} from './data/eggFreeRaspberryCakeArticle';
import {EGGLESS_PINEAPPLE_CREAM_PATH} from './data/egglessPineappleCreamCakeArticle';
import {HOMEMADE_EGGLESS_FRUIT_PATH} from './data/homemadeEgglessFruitCakeArticle';
import {EGGLESS_STRAWBERRY_SHORTCAKE_PATH} from './data/egglessStrawberryShortcakeArticle';
import {EGGLESS_ORANGE_CAKE_PATH} from './data/egglessOrangeCakeArticle';
import {EGGLESS_LEMON_BLUEBERRY_PATH} from './data/egglessLemonBlueberryCakeArticle';
import {THREE_ING_OREO_PATH} from './data/threeIngredientOreoCakeArticle';
import {EASY_3ING_CHOC_PATH} from './data/easyThreeIngredientChocolateCakeArticle';
import {CHOC_COOKIES_BUTTER_CAKE_PATH} from './data/chocolateCookiesButterCakeArticle';
import {BISCOFF_CAKE_PATH} from './data/biscoffCakeArticle';
import {KANDA_POHA_PATH} from './data/kandaPohaArticle';
import {BATATA_POHA_PATH} from './data/batataPohaArticle';
import {INDORI_POHA_PATH} from './data/indoriPohaArticle';
import {CLOUD_SOFT_IDLI_PATH} from './data/cloudSoftIdliArticle';
import {KANCHIPURAM_IDLI_PATH} from './data/kanchipuramIdliArticle';
import {PUNJABI_RAJMA_PATH} from './data/punjabiRajmaMasalaArticle';
import {PUNJABI_CHHOLE_PATH} from './data/punjabiChholeMasalaArticle';
import {DAL_TADKA_PATH} from './data/dalTadkaArticle';
import {VEGETABLE_LASAGNA_PATH} from './data/vegetableLasagnaArticle';
import {EGGPLANT_PARMESAN_PATH} from './data/eggplantParmesanArticle';
import {ArticlesPage} from './pages/ArticlesPage';
import {ArticleDetailPage} from './pages/ArticleDetailPage';
import {GuidesPage} from './pages/GuidesPage';
import {GuideDetailPage} from './pages/GuideDetailPage';
import {KnowledgePage} from './pages/KnowledgePage';
import {KnowledgeDetailPage} from './pages/KnowledgeDetailPage';
import {CalculatorsPage} from './pages/CalculatorsPage';
import {CalculatorDetailPage} from './pages/CalculatorDetailPage';
import {MealPlannerPage} from './pages/MealPlannerPage';
import {SearchPage} from './pages/SearchPage';
import {FavouritesPage} from './pages/FavouritesPage';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {DisclaimerPage, PrivacyPolicyPage, TermsPage} from './pages/LegalPages';
import {CATEGORIES} from './data/categories';
import {RECIPES} from './data/recipes';
import {CakeBilingualArticle} from './components/CakeBilingualArticle';
import {GonePage} from './pages/GonePage';
import {AdminReviewsPage} from './pages/AdminReviewsPage';
import {ALL_REMOVED_GONE_PATHS, isRemovedGonePath} from './data/removedUrls';

/**
 * Supports both /recipes/:categorySlug (e.g. /recipes/indian)
 * and /recipes/:recipeSlug (e.g. /recipes/classic-masala-chai).
 */
function RecipeOrCategoryResolver() {
  const {slug = ''} = useParams();
  if (isRemovedGonePath(`/recipes/${slug}`)) {
    return <GonePage />;
  }
  const isCategory = CATEGORIES.some((c) => c.slug === slug);
  if (isCategory) {
    return <CategoryDetailPage overrideSlug={slug} />;
  }
  const isRecipe = RECIPES.some((r) => r.slug === slug);
  if (isRecipe) {
    return <RecipeDetailPage overrideSlug={slug} />;
  }
  // Handle friendly alias /recipes/healthy-breakfast
  if (slug === 'healthy-breakfast') {
    return <CategoryDetailPage overrideSlug="breakfast" />;
  }
  return <RecipeDetailPage overrideSlug={slug} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <FavouritesProvider>
        <RecipeRatingProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake" element={<Navigate to={EGGLESS_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/german-chocolate-cake" element={<Navigate to={GERMAN_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/best-chocolate-fudge-cake" element={<Navigate to={FUDGE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/triple-chocolate-cake-recipe" element={<Navigate to={TRIPLE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/easy-homemade-chocolate-lava-cake" element={<Navigate to={LAVA_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/easy-chocolate-ganache-cake" element={<Navigate to={GANACHE_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/chocolate-cakes/easy-chocolate-ganache-cake" element={<Navigate to={GANACHE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/red-velvet-cakes/homemade-red-velvet-cake" element={<Navigate to={RED_VELVET_PATH} replace />} />
              <Route path="/recipes/cakes/red-velvet-cakes/homemade-red-velvet-cake" element={<Navigate to={RED_VELVET_PATH} replace />} />
              <Route path="/recipes/cheesecake-recipes/easy-red-velvet-cheesecake" element={<Navigate to={RV_CHEESECAKE_PATH} replace />} />
              <Route path="/recipes/category/cheesecakes/easy-red-velvet-cheesecake" element={<Navigate to={RV_CHEESECAKE_PATH} replace />} />
              <Route path="/categories/cheesecakes/easy-red-velvet-cheesecake" element={<Navigate to={RV_CHEESECAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/red-velvet-cakes/easy-red-velvet-cheesecake" element={<Navigate to={RV_CHEESECAKE_PATH} replace />} />
              <Route path="/recipes/cakes/red-velvet-cakes/easy-red-velvet-cheesecake" element={<Navigate to={RV_CHEESECAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/red-velvet-cakes/eggless-red-velvet-cake" element={<Navigate to={EGGLESS_RV_PATH} replace />} />
              <Route path="/recipes/cakes/red-velvet-cakes/eggless-red-velvet-cake" element={<Navigate to={EGGLESS_RV_PATH} replace />} />
              <Route path="/categories/cakes-baking/carrot-cakes/best-homemade-carrot-cake" element={<Navigate to={CARROT_CAKE_PATH} replace />} />
              <Route path="/recipes/cakes/carrot-cakes/best-homemade-carrot-cake" element={<Navigate to={CARROT_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/carrot-cakes/best-moist-carrot-cake" element={<Navigate to={MOIST_CARROT_CAKE_PATH} replace />} />
              <Route path="/recipes/cakes/carrot-cakes/best-moist-carrot-cake" element={<Navigate to={MOIST_CARROT_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/carrot-cakes/easy-eggless-carrot-cake" element={<Navigate to={EGGLESS_CARROT_PATH} replace />} />
              <Route path="/recipes/cakes/carrot-cakes/easy-eggless-carrot-cake" element={<Navigate to={EGGLESS_CARROT_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/best-vanilla-sponge-cake-recipe" element={<Navigate to={VANILLA_SPONGE_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/best-vanilla-sponge-cake-recipe" element={<Navigate to={VANILLA_SPONGE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/best-vanilla-sponge-cake-recipe" element={<Navigate to={VANILLA_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/best-vanilla-sponge-cake-recipe" element={<Navigate to={VANILLA_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/moist-vanilla-cake-recipe" element={<Navigate to={MOIST_VANILLA_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/moist-vanilla-cake-recipe" element={<Navigate to={MOIST_VANILLA_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/moist-vanilla-cake-recipe" element={<Navigate to={MOIST_VANILLA_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/moist-vanilla-cake-recipe" element={<Navigate to={MOIST_VANILLA_PATH} replace />} />
              <Route path="/recipes/cake-recipes/vanilla-cakes/victoria-sponge-cake-recipe" element={<Navigate to={VICTORIA_SPONGE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/victoria-sponge-cake-recipe" element={<Navigate to={VICTORIA_SPONGE_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/victoria-sponge-cake-recipe" element={<Navigate to={VICTORIA_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/victoria-sponge-cake-recipe" element={<Navigate to={VICTORIA_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/victoria-sponge-cake-recipe" element={<Navigate to={VICTORIA_SPONGE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/vanilla-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/easy-homemade-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/easy-homemade-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/marble-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/marble-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/cakes/marble-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/marble-cakes/marble-cake-recipe" element={<Navigate to={MARBLE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/eggless-vanilla-cake-recipe" element={<Navigate to={EGGLESS_VANILLA_PATH} replace />} />
              <Route path="/recipes/cake-recipes/vanilla-cakes/eggless-vanilla-cake-recipe" element={<Navigate to={EGGLESS_VANILLA_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/eggless-vanilla-cake-recipe" element={<Navigate to={EGGLESS_VANILLA_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/eggless-vanilla-cake-recipe" element={<Navigate to={EGGLESS_VANILLA_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/eggless-vanilla-cake-recipe" element={<Navigate to={EGGLESS_VANILLA_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/eggless-sponge-cake-recipe" element={<Navigate to={EGGLESS_SPONGE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/vanilla-cakes/eggless-sponge-cake-recipe" element={<Navigate to={EGGLESS_SPONGE_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/eggless-sponge-cake-recipe" element={<Navigate to={EGGLESS_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/eggless-sponge-cake-recipe" element={<Navigate to={EGGLESS_SPONGE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/eggless-sponge-cake-recipe" element={<Navigate to={EGGLESS_SPONGE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/vanilla-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/vanilla-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/recipes/cakes/vanilla-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-and-sponge-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/vanilla-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/easy-homemade-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/easy-homemade-cakes/super-easy-eggless-marble-cake" element={<Navigate to={EGGLESS_MARBLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/lemon-citrus-cakes/easy-lemon-drizzle-cake" element={<Navigate to={LEMON_DRIZZLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-citrus-cakes/easy-lemon-drizzle-cake" element={<Navigate to={LEMON_DRIZZLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-and-citrus-cakes/easy-lemon-drizzle-cake" element={<Navigate to={LEMON_DRIZZLE_PATH} replace />} />
              <Route path="/recipes/cakes/lemon-and-citrus-cakes/easy-lemon-drizzle-cake" element={<Navigate to={LEMON_DRIZZLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/lemon-and-citrus-cakes/easy-lemon-drizzle-cake" element={<Navigate to={LEMON_DRIZZLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/lemon-citrus-cakes/easy-lemon-pound-cake-recipe" element={<Navigate to={LEMON_POUND_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-citrus-cakes/easy-lemon-pound-cake-recipe" element={<Navigate to={LEMON_POUND_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe" element={<Navigate to={LEMON_POUND_PATH} replace />} />
              <Route path="/recipes/cakes/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe" element={<Navigate to={LEMON_POUND_PATH} replace />} />
              <Route path="/categories/cakes-baking/lemon-and-citrus-cakes/easy-lemon-pound-cake-recipe" element={<Navigate to={LEMON_POUND_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/lemon-citrus-cakes/lemon-blueberry-cake-recipe" element={<Navigate to={LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-citrus-cakes/lemon-blueberry-cake-recipe" element={<Navigate to={LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe" element={<Navigate to={LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe" element={<Navigate to={LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/lemon-and-citrus-cakes/lemon-blueberry-cake-recipe" element={<Navigate to={LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/lemon-citrus-cakes/easy-eggless-lemon-cake" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-citrus-cakes/easy-eggless-lemon-cake" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/recipes/cake-recipes/lemon-and-citrus-cakes/easy-eggless-lemon-cake" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/recipes/cakes/lemon-and-citrus-cakes/easy-eggless-lemon-cake" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/categories/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/lemon-and-citrus-cakes/easy-eggless-lemon-cake-recipe" element={<Navigate to={EGGLESS_LEMON_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/fresh-strawberry-cake" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruity-cakes/fresh-strawberry-cake" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/fresh-strawberry-cake" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/fresh-strawberry-cake" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/fresh-strawberry-cake" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/fresh-strawberry-cake-recipe" element={<Navigate to={FRESH_STRAWBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/orange-fruit-cake" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/orange-fruit-cake" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruity-cakes/orange-fruit-cake" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/orange-fruit-cake" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/orange-fruit-cake" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/orange-fruit-cake-recipe" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/orange-cake-recipe" element={<Navigate to={ORANGE_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/easy-blueberry-cake" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/easy-blueberry-cake" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruity-cakes/easy-blueberry-cake" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/easy-blueberry-cake" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/easy-blueberry-cake" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/easy-blueberry-cake-recipe" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/blueberry-cake-recipe" element={<Navigate to={EASY_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/easy-apple-cake" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/easy-apple-cake" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/easy-apple-cake" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/easy-apple-cake" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/easy-apple-cake-recipe" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/apple-cake-recipe" element={<Navigate to={EASY_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/easy-pineapple-upside-down-cake" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/easy-pineapple-upside-down-cake" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/easy-pineapple-upside-down-cake" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/easy-pineapple-upside-down-cake" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/pineapple-upside-down-cake" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/easy-pineapple-upside-down-cake-recipe" element={<Navigate to={EASY_PINEAPPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/white-chocolate-raspberry-cake" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/white-chocolate-raspberry-cake" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/white-chocolate-raspberry-cake" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/white-chocolate-raspberry-cake" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/white-chocolate-raspberry-cake-recipe" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/raspberry-white-chocolate-cake" element={<Navigate to={WHITE_CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/chocolate-raspberry-cake" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/chocolate-raspberry-cake" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/chocolate-raspberry-cake" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/chocolate-raspberry-cake" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/chocolate-raspberry-cake-recipe" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/raspberry-chocolate-cake" element={<Navigate to={CHOC_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/eggless-apple-cake" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/eggless-apple-cake" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/eggless-apple-cake" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/eggless-apple-cake" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/easy-eggless-apple-cake" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-apple-cake-recipe" element={<Navigate to={EGGLESS_APPLE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/egg-free-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/egg-free-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/egg-free-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/egg-free-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/homemade-egg-free-raspberry-cake" element={<Navigate to={EGG_FREE_RASPBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/eggless-pineapple-cream-cake" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/eggless-pineapple-cream-cake" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/eggless-pineapple-cream-cake" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cake" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-pineapple-cream-cake-recipe" element={<Navigate to={EGGLESS_PINEAPPLE_CREAM_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/homemade-eggless-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/homemade-eggless-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/homemade-eggless-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/homemade-eggless-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-dry-fruit-cake" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/homemade-eggless-fruit-cake-recipe" element={<Navigate to={HOMEMADE_EGGLESS_FRUIT_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/easy-eggless-strawberry-shortcake" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/easy-eggless-strawberry-shortcake" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/easy-eggless-strawberry-shortcake" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/easy-eggless-strawberry-shortcake" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-strawberry-shortcake" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-strawberry-shortcake-recipe" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/strawberry-shortcake-without-eggs" element={<Navigate to={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/eggless-orange-cake" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/eggless-orange-cake" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/eggless-orange-cake" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/eggless-orange-cake" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-orange-cake-recipe" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/orange-cake-without-eggs" element={<Navigate to={EGGLESS_ORANGE_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruity-cakes/eggless-lemon-blueberry-cake" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cake-recipes/fruit-cakes/eggless-lemon-blueberry-cake" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/cakes/fruit-cakes/eggless-lemon-blueberry-cake" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/categories/cakes-baking/fruit-cakes/eggless-lemon-blueberry-cake" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/eggless-lemon-blueberry-cake-recipe" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/fruit-cakes/lemon-blueberry-cake-without-eggs" element={<Navigate to={EGGLESS_LEMON_BLUEBERRY_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/oreo-cookies-cakes/3-ingredient-oreo-cake" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/recipes/cake-recipes/oreo-and-cookies-cakes/3-ingredient-oreo-cake" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/recipes/cakes/oreo-and-cookies-cakes/3-ingredient-oreo-cake" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/categories/cakes-baking/oreo-and-cookies-cakes/3-ingredient-oreo-cake" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/oreo-and-cookies-cakes/3-ingredient-oreo-cake-recipe" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/oreo-and-cookies-cakes/no-bake-oreo-cake" element={<Navigate to={THREE_ING_OREO_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/chocolate-cakes/3-ingredient-chocolate-cake" element={<Navigate to={EASY_3ING_CHOC_PATH} replace />} />
              <Route path="/recipes/cake-recipes/chocolate-cakes/easy-3-ingredient-chocolate-cake" element={<Navigate to={EASY_3ING_CHOC_PATH} replace />} />
              <Route path="/categories/cakes-baking/chocolate-cakes/easy-3-ingredient-chocolate-cake" element={<Navigate to={EASY_3ING_CHOC_PATH} replace />} />
              <Route path="/recipes/3-ingredient-chocolate-cake" element={<Navigate to={EASY_3ING_CHOC_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/oreo-cookies-cakes/chocolate-cookies-butter-cake" element={<Navigate to={CHOC_COOKIES_BUTTER_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/oreo-and-cookies-cakes/chocolate-cookies-butter-cake" element={<Navigate to={CHOC_COOKIES_BUTTER_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/oreo-and-cookies-cakes/chocolate-cookies-butter-cake" element={<Navigate to={CHOC_COOKIES_BUTTER_CAKE_PATH} replace />} />
              <Route path="/recipes/chocolate-cookies-butter-cake" element={<Navigate to={CHOC_COOKIES_BUTTER_CAKE_PATH} replace />} />
              <Route path="/recipes/category/cakes-baking/oreo-cookies-cakes/biscoff-cake-recipe" element={<Navigate to={BISCOFF_CAKE_PATH} replace />} />
              <Route path="/recipes/cake-recipes/oreo-and-cookies-cakes/biscoff-cake-recipe" element={<Navigate to={BISCOFF_CAKE_PATH} replace />} />
              <Route path="/categories/cakes-baking/oreo-and-cookies-cakes/biscoff-cake-recipe" element={<Navigate to={BISCOFF_CAKE_PATH} replace />} />
              <Route path="/recipes/biscoff-cake-recipe" element={<Navigate to={BISCOFF_CAKE_PATH} replace />} />
              <Route path="/recipes/lotus-biscoff-cake" element={<Navigate to={BISCOFF_CAKE_PATH} replace />} />
              <Route path="/categories/breakfast/indian-breakfast-recipes/street-style-kanda-poha" element={<Navigate to={KANDA_POHA_PATH} replace />} />
              <Route path="/recipes/street-style-kanda-poha" element={<Navigate to={KANDA_POHA_PATH} replace />} />
              <Route path="/categories/breakfast/indian-breakfast-recipes/easy-batata-poha-recipe" element={<Navigate to={BATATA_POHA_PATH} replace />} />
              <Route path="/recipes/easy-batata-poha-recipe" element={<Navigate to={BATATA_POHA_PATH} replace />} />
              <Route path="/recipes/batata-poha-recipe" element={<Navigate to={BATATA_POHA_PATH} replace />} />
              <Route path="/recipes/category/breakfast-recipes/indian-breakfast-recipes/indori-poha-recipe" element={<Navigate to={INDORI_POHA_PATH} replace />} />
              <Route path="/categories/breakfast/indian-breakfast-recipes/indori-poha-recipe" element={<Navigate to={INDORI_POHA_PATH} replace />} />
              <Route path="/categories/breakfast-recipes/indian-breakfast-recipes/indori-poha-recipe" element={<Navigate to={INDORI_POHA_PATH} replace />} />
              <Route path="/recipes/indori-poha-recipe" element={<Navigate to={INDORI_POHA_PATH} replace />} />
              <Route path="/recipes/category/breakfast-recipes" element={<Navigate to="/recipes/category/breakfast" replace />} />
              <Route path="/recipes/category/breakfast-recipes/indian-breakfast-recipes" element={<Navigate to="/recipes/category/breakfast/indian-breakfast-recipes" replace />} />
              <Route path="/recipes/category/breakfast/south-indian-breakfast-recipes/cloud-soft-plain-idli-without-soda-and-eno" element={<Navigate to={CLOUD_SOFT_IDLI_PATH} replace />} />
              <Route path="/categories/breakfast/south-indian-breakfast-recipes/cloud-soft-plain-idli-without-soda-and-eno" element={<Navigate to={CLOUD_SOFT_IDLI_PATH} replace />} />
              <Route path="/recipes/cloud-soft-plain-idli-without-soda-and-eno" element={<Navigate to={CLOUD_SOFT_IDLI_PATH} replace />} />
              <Route path="/categories/breakfast/south-indian-breakfast-recipes/no-soda-no-eno-soft-fluffy-plain-idli" element={<Navigate to={CLOUD_SOFT_IDLI_PATH} replace />} />
              <Route path="/recipes/no-soda-no-eno-soft-fluffy-plain-idli" element={<Navigate to={CLOUD_SOFT_IDLI_PATH} replace />} />
              <Route path="/categories/breakfast/south-indian-breakfast-recipes/best-kanchipuram-idli-recipe" element={<Navigate to={KANCHIPURAM_IDLI_PATH} replace />} />
              <Route path="/recipes/best-kanchipuram-idli-recipe" element={<Navigate to={KANCHIPURAM_IDLI_PATH} replace />} />
              <Route path="/recipes/kanchipuram-idli-recipe" element={<Navigate to={KANCHIPURAM_IDLI_PATH} replace />} />
              <Route path="/categories/lunch/indian-lunch-recipes/punjabi-rajma-masala-dhaba-style" element={<Navigate to={PUNJABI_RAJMA_PATH} replace />} />
              <Route path="/recipes/punjabi-rajma-masala-dhaba-style" element={<Navigate to={PUNJABI_RAJMA_PATH} replace />} />
              <Route path="/recipes/category/lunch-recipes/indian-lunch-recipes/punjabi-chhole-masala-recipe" element={<Navigate to={PUNJABI_CHHOLE_PATH} replace />} />
              <Route path="/categories/lunch/indian-lunch-recipes/punjabi-chhole-masala-recipe" element={<Navigate to={PUNJABI_CHHOLE_PATH} replace />} />
              <Route path="/categories/lunch-recipes/indian-lunch-recipes/punjabi-chhole-masala-recipe" element={<Navigate to={PUNJABI_CHHOLE_PATH} replace />} />
              <Route path="/recipes/punjabi-chhole-masala-recipe" element={<Navigate to={PUNJABI_CHHOLE_PATH} replace />} />
              <Route path="/recipes/category/lunch-recipes/indian-lunch-recipes/dal-tadka-recipe" element={<Navigate to={DAL_TADKA_PATH} replace />} />
              <Route path="/categories/lunch/indian-lunch-recipes/dal-tadka-recipe" element={<Navigate to={DAL_TADKA_PATH} replace />} />
              <Route path="/categories/lunch-recipes/indian-lunch-recipes/dal-tadka-recipe" element={<Navigate to={DAL_TADKA_PATH} replace />} />
              <Route path="/recipes/dal-tadka-recipe" element={<Navigate to={DAL_TADKA_PATH} replace />} />
              <Route path="/recipes/punjabi-dal-tadka" element={<Navigate to={DAL_TADKA_PATH} replace />} />
              <Route path="/categories/lunch/vegetarian-lunch-recipes/easy-vegetable-lasagna-recipe" element={<Navigate to={VEGETABLE_LASAGNA_PATH} replace />} />
              <Route path="/recipes/easy-vegetable-lasagna-recipe" element={<Navigate to={VEGETABLE_LASAGNA_PATH} replace />} />
              <Route path="/recipes/vegetable-lasagna-recipe" element={<Navigate to={VEGETABLE_LASAGNA_PATH} replace />} />
              <Route path="/recipes/category/lunch-recipes/vegetarian-lunch-recipes/best-eggplant-parmesan-recipe" element={<Navigate to={EGGPLANT_PARMESAN_PATH} replace />} />
              <Route path="/categories/lunch/vegetarian-lunch-recipes/best-eggplant-parmesan-recipe" element={<Navigate to={EGGPLANT_PARMESAN_PATH} replace />} />
              <Route path="/categories/lunch-recipes/vegetarian-lunch-recipes/best-eggplant-parmesan-recipe" element={<Navigate to={EGGPLANT_PARMESAN_PATH} replace />} />
              <Route path="/recipes/best-eggplant-parmesan-recipe" element={<Navigate to={EGGPLANT_PARMESAN_PATH} replace />} />
              <Route path="/recipes/eggplant-parmesan-recipe" element={<Navigate to={EGGPLANT_PARMESAN_PATH} replace />} />
              <Route path="/recipes/category/lunch-recipes" element={<Navigate to="/recipes/category/lunch" replace />} />
              <Route path="/recipes/category/lunch-recipes/indian-lunch-recipes" element={<Navigate to="/recipes/category/lunch/indian-lunch-recipes" replace />} />
              <Route path="/recipes/category/lunch-recipes/vegetarian-lunch-recipes" element={<Navigate to="/recipes/category/lunch/vegetarian-lunch-recipes" replace />} />
              <Route path="/categories/lunch-recipes" element={<Navigate to="/recipes/category/lunch" replace />} />
              <Route path="/categories/lunch-recipes/indian-lunch-recipes" element={<Navigate to="/recipes/category/lunch/indian-lunch-recipes" replace />} />
              <Route path="/categories/lunch-recipes/vegetarian-lunch-recipes" element={<Navigate to="/recipes/category/lunch/vegetarian-lunch-recipes" replace />} />
              <Route path="/categories/cakes-baking/:subSlug" element={<CakeSubcategoryPage />} />
              <Route path="/categories/:parentSlug/:subSlug" element={<CategorySubcategoryPage />} />
              <Route path="/categories/:slug" element={<CategoryDetailPage />} />
              {ALL_REMOVED_GONE_PATHS.map((gonePath) => (
                <Route key={gonePath} path={gonePath} element={<GonePage />} />
              ))}
              <Route path={EGGLESS_CAKE_PATH} element={<CakeBilingualArticle><EgglessChocolateCakePage /></CakeBilingualArticle>} />
              <Route path={GERMAN_CAKE_PATH} element={<CakeBilingualArticle><GermanChocolateCakePage /></CakeBilingualArticle>} />
              <Route path={FUDGE_CAKE_PATH} element={<CakeBilingualArticle><ChocolateFudgeCakePage /></CakeBilingualArticle>} />
              <Route path={TRIPLE_CAKE_PATH} element={<CakeBilingualArticle><TripleChocolateCakePage /></CakeBilingualArticle>} />
              <Route path={LAVA_CAKE_PATH} element={<CakeBilingualArticle><ChocolateLavaCakePage /></CakeBilingualArticle>} />
              <Route path={GANACHE_CAKE_PATH} element={<CakeBilingualArticle><ChocolateGanacheCakePage /></CakeBilingualArticle>} />
              <Route path={RED_VELVET_PATH} element={<CakeBilingualArticle><RedVelvetCakePage /></CakeBilingualArticle>} />
              <Route path={RV_CHEESECAKE_PATH} element={<CakeBilingualArticle><RedVelvetCheesecakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_RV_PATH} element={<CakeBilingualArticle><EgglessRedVelvetCakePage /></CakeBilingualArticle>} />
              <Route path={CARROT_CAKE_PATH} element={<CakeBilingualArticle><CarrotCakePage /></CakeBilingualArticle>} />
              <Route path={MOIST_CARROT_CAKE_PATH} element={<CakeBilingualArticle><MoistCarrotCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_CARROT_PATH} element={<CakeBilingualArticle><EgglessCarrotCakePage /></CakeBilingualArticle>} />
              <Route path={VANILLA_SPONGE_PATH} element={<CakeBilingualArticle><VanillaSpongeCakePage /></CakeBilingualArticle>} />
              <Route path={MOIST_VANILLA_PATH} element={<CakeBilingualArticle><MoistVanillaCakePage /></CakeBilingualArticle>} />
              <Route path={VICTORIA_SPONGE_PATH} element={<CakeBilingualArticle><VictoriaSpongeCakePage /></CakeBilingualArticle>} />
              <Route path={MARBLE_CAKE_PATH} element={<CakeBilingualArticle><MarbleCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_VANILLA_PATH} element={<CakeBilingualArticle><EgglessVanillaCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_SPONGE_PATH} element={<CakeBilingualArticle><EgglessSpongeCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_MARBLE_PATH} element={<CakeBilingualArticle><EgglessMarbleCakePage /></CakeBilingualArticle>} />
              <Route path={LEMON_DRIZZLE_PATH} element={<CakeBilingualArticle><LemonDrizzleCakePage /></CakeBilingualArticle>} />
              <Route path={LEMON_POUND_PATH} element={<CakeBilingualArticle><LemonPoundCakePage /></CakeBilingualArticle>} />
              <Route path={LEMON_BLUEBERRY_PATH} element={<CakeBilingualArticle><LemonBlueberryCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_LEMON_PATH} element={<CakeBilingualArticle><EasyEgglessLemonCakePage /></CakeBilingualArticle>} />
              <Route path={FRESH_STRAWBERRY_PATH} element={<CakeBilingualArticle><FreshStrawberryCakePage /></CakeBilingualArticle>} />
              <Route path={ORANGE_FRUIT_PATH} element={<CakeBilingualArticle><OrangeFruitCakePage /></CakeBilingualArticle>} />
              <Route path={EASY_BLUEBERRY_PATH} element={<CakeBilingualArticle><EasyBlueberryCakePage /></CakeBilingualArticle>} />
              <Route path={EASY_APPLE_PATH} element={<CakeBilingualArticle><EasyAppleCakePage /></CakeBilingualArticle>} />
              <Route path={EASY_PINEAPPLE_PATH} element={<CakeBilingualArticle><EasyPineappleUpsideDownCakePage /></CakeBilingualArticle>} />
              <Route path={WHITE_CHOC_RASPBERRY_PATH} element={<CakeBilingualArticle><WhiteChocolateRaspberryCakePage /></CakeBilingualArticle>} />
              <Route path={CHOC_RASPBERRY_PATH} element={<CakeBilingualArticle><ChocolateRaspberryCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_APPLE_PATH} element={<CakeBilingualArticle><EgglessAppleCakePage /></CakeBilingualArticle>} />
              <Route path={EGG_FREE_RASPBERRY_PATH} element={<CakeBilingualArticle><EggFreeRaspberryCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_PINEAPPLE_CREAM_PATH} element={<CakeBilingualArticle><EgglessPineappleCreamCakePage /></CakeBilingualArticle>} />
              <Route path={HOMEMADE_EGGLESS_FRUIT_PATH} element={<CakeBilingualArticle><HomemadeEgglessFruitCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_STRAWBERRY_SHORTCAKE_PATH} element={<CakeBilingualArticle><EgglessStrawberryShortcakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_ORANGE_CAKE_PATH} element={<CakeBilingualArticle><EgglessOrangeCakePage /></CakeBilingualArticle>} />
              <Route path={EGGLESS_LEMON_BLUEBERRY_PATH} element={<CakeBilingualArticle><EgglessLemonBlueberryCakePage /></CakeBilingualArticle>} />
              <Route path={THREE_ING_OREO_PATH} element={<CakeBilingualArticle><ThreeIngredientOreoCakePage /></CakeBilingualArticle>} />
              <Route path={EASY_3ING_CHOC_PATH} element={<EasyThreeIngredientChocolateCakePage />} />
              <Route path={CHOC_COOKIES_BUTTER_CAKE_PATH} element={<ChocolateCookiesButterCakePage />} />
              <Route path={BISCOFF_CAKE_PATH} element={<BiscoffCakePage />} />
              <Route path={KANDA_POHA_PATH} element={<KandaPohaPage />} />
              <Route path={BATATA_POHA_PATH} element={<BatataPohaPage />} />
              <Route path={INDORI_POHA_PATH} element={<IndoriPohaPage />} />
              <Route path={CLOUD_SOFT_IDLI_PATH} element={<CloudSoftIdliPage />} />
              <Route path={KANCHIPURAM_IDLI_PATH} element={<KanchipuramIdliPage />} />
              <Route path={PUNJABI_RAJMA_PATH} element={<PunjabiRajmaMasalaPage />} />
              <Route path={PUNJABI_CHHOLE_PATH} element={<PunjabiChholeMasalaPage />} />
              <Route path={DAL_TADKA_PATH} element={<DalTadkaPage />} />
              <Route path={VEGETABLE_LASAGNA_PATH} element={<VegetableLasagnaPage />} />
              <Route path={EGGPLANT_PARMESAN_PATH} element={<EggplantParmesanPage />} />
              <Route path="/recipes/category/cakes-baking/:subSlug" element={<CakeSubcategoryPage />} />
              <Route path="/recipes/category/:parentSlug/:subSlug" element={<CategorySubcategoryPage />} />
              <Route path="/recipes/category/:slug" element={<CategoryDetailPage />} />
              <Route path="/recipes/:slug" element={<RecipeOrCategoryResolver />} />

              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailPage />} />

              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />

              <Route path="/knowledge" element={<KnowledgePage />} />
              <Route path="/knowledge/:slug" element={<KnowledgeDetailPage />} />

              <Route path="/calculators" element={<CalculatorsPage />} />
              <Route path="/calculators/:slug" element={<CalculatorDetailPage />} />

              <Route path="/meal-planner" element={<MealPlannerPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/favourites" element={<FavouritesPage />} />

              <Route path="/about-us" element={<AboutPage />} />
              <Route path="/about" element={<Navigate to="/about-us" replace />} />
              <Route path="/contact" element={<ContactPage />} />

              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />

              <Route path="/admin/reviews" element={<AdminReviewsPage />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
        </RecipeRatingProvider>
      </FavouritesProvider>
    </ThemeProvider>
  );
}
