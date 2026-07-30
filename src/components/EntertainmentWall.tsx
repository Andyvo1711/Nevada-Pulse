import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface EntertainmentWallProps {
  lead: Article;
  landscape: Article[];
  recommendations: Article[];
}

export default function EntertainmentWall({ lead, landscape, recommendations }: EntertainmentWallProps) {
  return (
    <section className="bg-night-soft" aria-labelledby="entertainment-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-center gap-3">
          <span aria-hidden="true" className="h-6 w-[3px] bg-violet" />
          <h2 id="entertainment-heading" className="font-display text-3xl text-text-light sm:text-4xl">
            Entertainment
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          <Link href={`/article/${lead.slug}`} className="group block lg:row-span-2">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-night">
              <SafeImage
                src={lead.image}
                alt={lead.title}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              {lead.location ?? "Nevada"}
            </p>
            <h3 className="mt-1.5 font-display text-2xl leading-tight text-text-light transition group-hover:text-violet-bright">
              {lead.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted">{lead.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-8 lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {landscape.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-night">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
                    {article.location ?? "Nevada"}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg leading-snug text-text-light transition group-hover:text-violet-bright">
                    {article.title}
                  </h3>
                </Link>
              ))}
            </div>

            <div className="border border-border-dark p-5">
              <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
                Worth Your Weekend
              </p>
              <ul className="divide-y divide-border-dark">
                {recommendations.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/article/${article.slug}`}
                      className="group flex items-center justify-between gap-4 py-3 first:pt-0"
                    >
                      <span className="font-sans text-sm text-text-light/85 transition group-hover:text-violet-bright">
                        {article.title}
                      </span>
                      <span className="shrink-0 font-sans text-xs text-text-muted">{formatDateShort(article.date)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
