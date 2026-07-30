import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface NevadaNowProps {
  featured: Article;
  supporting: Article[];
}

export default function NevadaNow({ featured, supporting }: NevadaNowProps) {
  return (
    <section className="bg-sand" aria-labelledby="nevada-now-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-center gap-3">
          <span aria-hidden="true" className="h-2 w-2 bg-violet" />
          <h2 id="nevada-now-heading" className="font-display text-3xl text-text-dark sm:text-4xl">
            Nevada Now
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-border-light">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">
              {featured.location ?? "Statewide"}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-text-dark transition group-hover:text-violet">
              {featured.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-text-dark/70">{featured.excerpt}</p>
          </Link>

          <div className="divide-y divide-border-light border-t border-border-light">
            {supporting.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group flex flex-col gap-2 py-5 first:pt-0"
              >
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet">
                  {article.location ?? "Statewide"}
                </p>
                <h3 className="font-display text-xl leading-snug text-text-dark transition group-hover:text-violet">
                  {article.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-text-dark/70">{article.excerpt}</p>
                <span className="font-sans text-xs text-text-dark/50">{formatDateShort(article.date)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
