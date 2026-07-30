import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface CitiesAfterDarkProps {
  articles: Article[];
}

export default function CitiesAfterDark({ articles }: CitiesAfterDarkProps) {
  return (
    <section className="bg-night" aria-labelledby="cities-after-dark-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border-dark pb-6">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
              Urban Nevada
            </p>
            <h2 id="cities-after-dark-heading" className="mt-2 font-display text-3xl text-text-light sm:text-4xl">
              Cities After Dark
            </h2>
          </div>
          <p className="max-w-sm font-sans text-sm text-text-muted">
            Local government, development, and neighborhood life from Nevada&rsquo;s largest cities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-night-soft">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
                {article.location}
              </p>
              <h3 className="mt-1.5 font-display text-lg leading-snug text-text-light transition group-hover:text-violet-bright">
                {article.title}
              </h3>
              <span className="mt-1.5 block font-sans text-xs text-text-muted">{formatDateShort(article.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
