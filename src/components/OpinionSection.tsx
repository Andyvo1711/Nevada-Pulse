import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface OpinionSectionProps {
  articles: Article[];
}

export default function OpinionSection({ articles }: OpinionSectionProps) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <section className="bg-night" aria-labelledby="opinion-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 id="opinion-heading" className="mb-10 font-display text-3xl text-text-light sm:text-4xl">
          Opinion
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Link href={`/article/${lead.slug}`} className="group block">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
              Editorial
            </p>
            <h3 className="mt-4 font-display text-3xl italic leading-tight text-text-light transition group-hover:text-violet-bright sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-text-muted">{lead.excerpt}</p>
            <p className="mt-5 font-sans text-xs text-text-muted">
              {lead.author}
              {lead.authorRole ? `, ${lead.authorRole}` : ""} · {formatDateShort(lead.date)}
            </p>
          </Link>

          <div className="divide-y divide-border-dark border-t border-border-dark">
            {rest.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block py-5 first:pt-0">
                <h4 className="font-display text-xl italic leading-snug text-text-light transition group-hover:text-violet-bright">
                  {article.title}
                </h4>
                <p className="mt-2 font-sans text-xs text-text-muted">
                  {article.author}
                  {article.authorRole ? `, ${article.authorRole}` : ""} · {formatDateShort(article.date)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
