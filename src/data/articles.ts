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

export const ARTICLES: Article[] = [];
