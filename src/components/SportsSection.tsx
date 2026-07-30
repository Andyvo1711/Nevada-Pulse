import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface SportsSectionProps {
  featured: Article;
  rest: Article[];
}

const SAMPLE_SCORES = [
  { home: "Las Vegas", away: "Reno", score: "24–17", status: "Final" },
  { home: "Henderson", away: "Carson City", score: "3–1", status: "Final" },
  { home: "Southern Nevada", away: "Northern Nevada", score: "7:00 PM", status: "Upcoming" },
];

export default function SportsSection({ featured, rest }: SportsSectionProps) {
  return (
    <section className="bg-paper" aria-labelledby="sports-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-center gap-3">
          <span aria-hidden="true" className="h-6 w-[3px] bg-violet" />
          <h2 id="sports-heading" className="font-display text-3xl text-text-dark sm:text-4xl">
            Sports
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          <Link href={`/article/${featured.slug}`} className="group block lg:col-span-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-border-light">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet">
              {featured.location ?? "Nevada"}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-text-dark transition group-hover:text-violet sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-text-dark/70">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-8">
            <div className="border border-border-light p-5">
              <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet">
                Sample Scoreboard
              </p>
              <ul className="divide-y divide-border-light">
                {SAMPLE_SCORES.map((game) => (
                  <li key={`${game.home}-${game.away}`} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-text-dark/80">
                      {game.home} vs {game.away}
                    </span>
                    <span className="font-semibold text-text-dark">{game.score}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-sans text-[11px] text-text-dark/50">
                Sample schedule data for demonstration purposes only.
              </p>
            </div>

            <ul className="divide-y divide-border-light border-t border-border-light">
              {rest.map((article) => (
                <li key={article.slug}>
                  <Link href={`/article/${article.slug}`} className="group block py-4">
                    <h4 className="font-display text-lg leading-snug text-text-dark transition group-hover:text-violet">
                      {article.title}
                    </h4>
                    <span className="mt-1 block font-sans text-xs text-text-dark/50">
                      {formatDateShort(article.date)}
                    </span>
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
