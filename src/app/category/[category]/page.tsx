import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories, getCategoryMeta } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { paginate, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { formatDateShort } from "@/lib/dates";
import SafeImage from "@/components/SafeImage";
import ArchiveList from "@/components/ArchiveList";
import Pagination from "@/components/Pagination";
import type { Category } from "@/types/article";
import type { Article } from "@/types/article";

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

interface PageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return buildMetadata({ title: "Category Not Found", description: "This category could not be found.", path: `/category/${category}` });

  return buildMetadata({
    title: meta.label,
    description: meta.description,
    path: `/category/${meta.slug}`,
  });
}

function CategoryHero({ category, featured }: { category: Category; featured: Article }) {
  if (category === "nevada") {
    return (
      <div className="bg-sand py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-text-dark sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-text-dark/75">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "entertainment") {
    return (
      <div className="bg-night-soft py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 sm:grid-cols-[minmax(0,0.6fr)_1fr]">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="40vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">{featured.location ?? "Nevada"}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-text-light sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-text-muted">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "travel") {
    return (
      <Link href={`/article/${featured.slug}`} className="group relative block aspect-[21/9] w-full overflow-hidden bg-night">
        <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-violet-bright">Travel Journal</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-text-light sm:text-5xl">{featured.title}</h2>
        </div>
      </Link>
    );
  }

  if (category === "beauty-wellness") {
    return (
      <div className="bg-night py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.6fr)_1fr]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="40vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">{featured.location ?? "Nevada"}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-text-light sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-text-muted">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "politics" || category === "opinion") {
    return (
      <div className="bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-violet">Featured</p>
          <h2 className="mt-4">
            <Link href={`/article/${featured.slug}`} className="font-display text-3xl italic leading-tight text-text-dark transition hover:text-violet sm:text-5xl">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-text-dark/70">{featured.excerpt}</p>
          <p className="mt-4 font-sans text-xs text-text-dark/50">
            By {featured.author} · {formatDateShort(featured.date)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-night py-12 lg:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-6 sm:grid-cols-[280px_1fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <SafeImage src={featured.image} alt={featured.title} fill sizes="280px" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">{featured.location ?? "Nevada"}</p>
            <h2 className="mt-2 font-display text-2xl leading-tight text-text-light sm:text-3xl">{featured.title}</h2>
            <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-text-muted">{featured.excerpt}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category: categorySlug } = await params;
  const { page } = await searchParams;
  const meta = getCategoryMeta(categorySlug);
  if (!meta) notFound();

  const articles = getArticlesByCategory(meta.slug);
  const [featured, ...rest] = articles;
  const result = paginate(rest, page, DEFAULT_PAGE_SIZE);

  return (
    <div>
      <div className="border-b border-border-dark bg-night">
        <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">Section</p>
          <h1 className="mt-2 font-display text-4xl text-text-light sm:text-5xl">{meta.label}</h1>
          <p className="mt-3 max-w-2xl pb-8 font-sans text-sm leading-relaxed text-text-muted">{meta.description}</p>
        </div>
      </div>

      {featured ? <CategoryHero category={meta.slug} featured={featured} /> : null}

      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <ArchiveList articles={result.items} emptyMessage="More stories from this section are on the way." />
        <Pagination result={result} basePath={`/category/${meta.slug}`} />
      </div>
    </div>
  );
}
