import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface PoliticsSectionProps {
  lead: Article;
  rest: Article[];
}

export default function PoliticsSection({ lead, rest }: PoliticsSectionProps) {
  return (
    <section className="bg-paper" aria-labelledby="politics-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-display text-4xl leading-none text-violet">§</span>
          <h2 id="politics-heading" className="font-display text-3xl text-text-dark sm:text-4xl">
            Politics
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Link href={`/article/${lead.slug}`} className="group block border-t-2 border-text-dark pt-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">
              {lead.location ?? "Carson City"}
            </p>
            <h3 className="mt-3 font-display text-3xl leading-tight text-text-dark transition group-hover:text-violet sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-text-dark/75">{lead.excerpt}</p>
            <p className="mt-5 font-sans text-xs text-text-dark/50">
              By {lead.author} · {formatDateShort(lead.date)}
            </p>
          </Link>

          <div className="border-t-2 border-border-light pt-6">
            <ul className="divide-y divide-border-light">
              {rest.map((article) => (
                <li key={article.slug}>
                  <Link href={`/article/${article.slug}`} className="group block py-5 first:pt-0">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet">
                      {article.location ?? "Nevada"}
                    </p>
                    <h4 className="mt-2 font-display text-lg leading-snug text-text-dark transition group-hover:text-violet">
                      {article.title}
                    </h4>
                    <p className="mt-1.5 font-sans text-xs text-text-dark/50">{formatDateShort(article.date)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
