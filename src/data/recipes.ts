import {ADDITIONAL_RECIPES} from './additionalRecipes';
import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {BATATA_POHA_CATALOG_RECIPE} from './batataPohaArticle';
import {CLOUD_SOFT_IDLI_CATALOG_RECIPE} from './cloudSoftIdliArticle';
import {EGGPLANT_PARMESAN_CATALOG_RECIPE} from './eggplantParmesanArticle';
import {INDORI_POHA_CATALOG_RECIPE} from './indoriPohaArticle';
import {KANCHIPURAM_IDLI_CATALOG_RECIPE} from './kanchipuramIdliArticle';
import {KANDA_POHA_CATALOG_RECIPE} from './kandaPohaArticle';
import {PUNJABI_CHHOLE_CATALOG_RECIPE} from './punjabiChholeMasalaArticle';
import {DAL_TADKA_CATALOG_RECIPE} from './dalTadkaArticle';
import {PUNJABI_RAJMA_CATALOG_RECIPE} from './punjabiRajmaMasalaArticle';
import {SAVORY_DINNER_RECIPES} from './savoryDinnerRecipes';
import {VEGETABLE_LASAGNA_CATALOG_RECIPE} from './vegetableLasagnaArticle';

export interface RecipeIngredient {
  amount: number;
  unit: string;
  item: string;
  note?: string;
}

export interface RecipeFaq {
  question: string;
  answer: string;
}

export interface RecipeNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fibreG: number;
}

export interface Recipe {
  slug: string;
  customPath?: string;
  title: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  author: string;
  publishedAt: string;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Refined';
  cuisine: string;
  foodType?: string;
  keywords?: string[];
  dietary: string[];
  categories: string[];
  ingredients: RecipeIngredient[];
  instructions: string[];
  cookingTips: string[];
  substitutions: string[];
  storage: string;
  servingSuggestions: string;
  nutrition: RecipeNutrition;
  faqs: RecipeFaq[];
  trending?: boolean;
}

const CORE_RECIPES: Recipe[] = [
  DAL_TADKA_CATALOG_RECIPE,
  INDORI_POHA_CATALOG_RECIPE,
  EGGPLANT_PARMESAN_CATALOG_RECIPE,
  PUNJABI_CHHOLE_CATALOG_RECIPE,
  KANCHIPURAM_IDLI_CATALOG_RECIPE,
  BATATA_POHA_CATALOG_RECIPE,
  VEGETABLE_LASAGNA_CATALOG_RECIPE,
  PUNJABI_RAJMA_CATALOG_RECIPE,
  CLOUD_SOFT_IDLI_CATALOG_RECIPE,
  KANDA_POHA_CATALOG_RECIPE,
];

export const RECIPES: Recipe[] = [
  ...CORE_RECIPES,
  ...ADDITIONAL_RECIPES,
  ...BAKERY_AND_DRINK_RECIPES,
  ...SAVORY_DINNER_RECIPES,
];
