import Link from "next/link";
import { getCategoryMeta } from "@/lib/categories";
import type { Article } from "@/types/article";

const TIMES = ["16:02", "15:38", "14:56", "14:20", "13:47", "13:05", "12:31", "11:58", "11:12", "10:40"];

interface PulseFeedProps {
  articles: Article[];
}

export default function PulseFeed({ articles }: PulseFeedProps) {
  return (
    <section className="border-b border-border-dark bg-night" aria-labelledby="pulse-feed-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="pulse-feed-heading" className="flex items-center gap-2 font-display text-2xl text-text-light">
            <span aria-hidden="true" className="signal-dot h-2 w-2 rounded-full bg-violet-bright" />
            Pulse Feed
          </h2>
          <span className="font-sans text-xs uppercase tracking-[0.14em] text-text-muted">Latest Across Nevada</span>
        </div>
        <ul className="divide-y divide-border-dark border-y border-border-dark">
          {articles.map((article, index) => {
            const meta = getCategoryMeta(article.category);
            return (
              <li key={article.slug}>
                <Link
                  href={`/article/${article.slug}`}
                  className="group flex flex-col gap-1.5 py-3 font-sans transition hover:bg-night-soft sm:flex-row sm:items-center sm:gap-4 sm:py-3.5"
                >
                  <span className="w-16 shrink-0 text-xs tabular-nums text-text-muted">{TIMES[index % TIMES.length]}</span>
                  <span className="w-32 shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-violet-bright">
                    {meta?.label ?? "Nevada"}
                  </span>
                  <span className="flex-1 text-sm text-text-light/90 transition group-hover:text-text-light">
                    {article.title}
                  </span>
                  {index < 2 ? (
                    <span className="w-fit shrink-0 border border-violet/50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-violet-bright">
                      New
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
