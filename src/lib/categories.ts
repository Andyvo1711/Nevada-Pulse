import { CATEGORIES, type Category } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface CategoryMeta {
  slug: Category;
  label: string;
  description: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  nevada: {
    slug: "nevada",
    label: "Nevada",
    description:
      "Statewide reporting on the people, places, and decisions shaping Nevada — from the capitol to the smallest rural county.",
  },
  politics: {
    slug: "politics",
    label: "Politics",
    description:
      "Legislative coverage, policy analysis, and government accountability reporting from Carson City and beyond.",
  },
  business: {
    slug: "business",
    label: "Business",
    description:
      "Nevada's economy in motion — hospitality, real estate, mining, logistics, and the small businesses that anchor every community.",
  },
  technology: {
    slug: "technology",
    label: "Technology",
    description:
      "Data centers, automation, startup funding, and the technology reshaping how Nevada works and grows.",
  },
  travel: {
    slug: "travel",
    label: "Travel",
    description:
      "An editorial journal of Nevada beyond the lights — desert drives, mountain trails, lakes, and small-town discoveries.",
  },
  entertainment: {
    slug: "entertainment",
    label: "Entertainment",
    description:
      "Arts, music, dining, film, and the creators building Nevada's cultural life in every corner of the state.",
  },
  "beauty-wellness": {
    slug: "beauty-wellness",
    label: "Beauty & Wellness",
    description:
      "Consumer-focused reporting on Nevada's beauty and wellness businesses — service quality, transparency, and self-care.",
  },
  sports: {
    slug: "sports",
    label: "Sports",
    description:
      "Professional, college, high school, and community athletics from across the Silver State.",
  },
  opinion: {
    slug: "opinion",
    label: "Opinion",
    description:
      "Editorials, analysis, and guest essays on the issues defining Nevada's future.",
  },
};

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES.map((slug) => CATEGORY_META[slug]);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeCategorySlug(value: unknown): Category | null {
  const normalized = normalizeSlug(value);
  return isCategory(normalized) ? normalized : null;
}

export function getCategoryMeta(slug: unknown): CategoryMeta | null {
  const category = normalizeCategorySlug(slug);
  return category ? CATEGORY_META[category] : null;
}
