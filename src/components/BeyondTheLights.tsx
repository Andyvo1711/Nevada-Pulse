import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BeyondTheLightsProps {
  featured: Article;
  supporting: Article[];
}

export default function BeyondTheLights({ featured, supporting }: BeyondTheLightsProps) {
  return (
    <section className="bg-paper" aria-labelledby="beyond-the-lights-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link href={`/article/${featured.slug}`} className="group block">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-border-light">
            <SafeImage
              src={featured.image}
              alt={featured.title}
              fill
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
            <span className="absolute left-6 top-6 font-display text-6xl leading-none text-text-light/25 sm:text-8xl">
              01
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <p
                id="beyond-the-lights-heading"
                className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-violet-bright"
              >
                Beyond the Lights
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-text-light sm:text-5xl">
                {featured.title}
              </h2>
            </div>
          </div>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-sans text-base leading-relaxed text-text-dark/75">{featured.excerpt}</p>
            <Link
              href={`/article/${featured.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-violet transition hover:text-violet-bright"
            >
              Explore the Guide
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-border-light pt-6 sm:grid-cols-3 sm:border-t-0 sm:pt-0">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet">
                  {article.location ?? "Nevada"}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug text-text-dark transition group-hover:text-violet">
                  {article.title}
                </h3>
                <span className="mt-2 block font-sans text-xs text-text-dark/50">
                  {formatDateShort(article.date)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
