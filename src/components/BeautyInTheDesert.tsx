import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BeautyInTheDesertProps {
  featured: Article;
  supporting: Article[];
}

export default function BeautyInTheDesert({ featured, supporting }: BeautyInTheDesertProps) {
  return (
    <section className="bg-night" aria-labelledby="beauty-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-center gap-3">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-violet" />
          <h2 id="beauty-heading" className="font-display text-3xl text-text-light sm:text-4xl">
            Beauty in the Desert
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-14">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-night-soft">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>

          <div className="flex flex-col justify-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              {featured.location ?? "Nevada"}
            </p>
            <h3 className="mt-3">
              <Link
                href={`/article/${featured.slug}`}
                className="font-display text-2xl leading-tight text-text-light transition hover:text-violet-bright sm:text-3xl"
              >
                {featured.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-text-muted">{featured.excerpt}</p>

            <div className="mt-8 divide-y divide-border-dark border-t border-border-dark">
              {supporting.map((article) => (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-violet">
                      {article.location ?? "Nevada"}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg leading-snug text-text-light transition group-hover:text-violet-bright">
                      {article.title}
                    </h4>
                  </div>
                  <span className="shrink-0 font-sans text-xs text-text-muted">{formatDateShort(article.date)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
