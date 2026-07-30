import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import Kicker from "@/components/Kicker";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BusinessTechnologyProps {
  bizFeature: Article;
  techFeature: Article;
  supporting: Article[];
}

const ECONOMY_PANEL = [
  { label: "Employment", value: "+2.1%", note: "year over year" },
  { label: "Housing", value: "5.4 mo", note: "supply, statewide" },
  { label: "Tourism", value: "+3.8%", note: "visitor volume" },
  { label: "Small Business", value: "+640", note: "new filings, Q2" },
  { label: "Energy", value: "18%", note: "renewable share" },
];

export default function BusinessTechnology({ bizFeature, techFeature, supporting }: BusinessTechnologyProps) {
  return (
    <section className="bg-night" aria-labelledby="business-tech-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 border-b border-border-dark pb-6">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
            The Ledger
          </p>
          <h2 id="business-tech-heading" className="mt-2 font-display text-3xl text-text-light sm:text-4xl">
            Business &amp; Technology
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          <Link href={`/article/${bizFeature.slug}`} className="group block lg:col-span-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-night-soft">
              <SafeImage
                src={bizFeature.image}
                alt={bizFeature.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <Kicker category={bizFeature.category} location={bizFeature.location} className="mt-4" />
            <h3 className="mt-2 font-display text-2xl leading-tight text-text-light transition group-hover:text-violet-bright sm:text-3xl">
              {bizFeature.title}
            </h3>
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-text-muted">{bizFeature.excerpt}</p>
          </Link>

          <div className="border border-border-dark p-5">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
              Nevada Economy — Sample Panel
            </p>
            <dl className="mt-4 divide-y divide-border-dark">
              {ECONOMY_PANEL.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2.5">
                  <div>
                    <dt className="font-sans text-sm text-text-light/85">{item.label}</dt>
                    <dd className="font-sans text-[11px] text-text-muted">{item.note}</dd>
                  </div>
                  <dd className="font-display text-xl text-violet-bright">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-sans text-[11px] leading-relaxed text-text-muted">
              Sample interface data for demonstration purposes only. Not connected to a live economic data source.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 border-t border-border-dark pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <Link href={`/article/${techFeature.slug}`} className="group block">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              Technology
            </p>
            <h4 className="mt-2 font-display text-lg leading-snug text-text-light transition group-hover:text-violet-bright">
              {techFeature.title}
            </h4>
            <p className="mt-1.5 font-sans text-xs text-text-muted">{formatDateShort(techFeature.date)}</p>
          </Link>
          {supporting.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
                {article.location ?? "Nevada"}
              </p>
              <h4 className="mt-2 font-display text-lg leading-snug text-text-light transition group-hover:text-violet-bright">
                {article.title}
              </h4>
              <p className="mt-1.5 font-sans text-xs text-text-muted">{formatDateShort(article.date)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
