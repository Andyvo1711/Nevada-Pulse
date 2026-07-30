export const CATEGORIES = [
  "nevada",
  "politics",
  "business",
  "technology",
  "travel",
  "entertainment",
  "beauty-wellness",
  "sports",
  "opinion",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "las-vegas",
  "reno",
  "carson-city",
  "henderson",
  "northern-nevada",
  "southern-nevada",
  "rural-nevada",
] as const;

export type Location = (typeof LOCATIONS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: Category;
  location?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
  hasValidDate: boolean;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: number;
  hasValidDate: boolean;
}
