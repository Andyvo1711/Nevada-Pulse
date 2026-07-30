import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import Kicker from "@/components/Kicker";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface DoubleExposureHeroProps {
  headline: string;
  cityStory: Article;
  desertStory: Article;
}

function HeroColumn({ article }: { article: Article }) {
  return (
    <div className="flex flex-col">
      <Link
        href={`/article/${article.slug}`}
        className="group relative block aspect-[4/3] w-full overflow-hidden bg-night-soft sm:aspect-[16/11]"
      >
        <SafeImage
          src={article.image}
          alt={article.title}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
      </Link>
      <div className="mt-4">
        <Kicker category={article.category} location={article.location} />
        <h3 className="mt-2 font-display text-xl leading-tight text-text-light sm:text-2xl">
          <Link href={`/article/${article.slug}`} className="transition hover:text-violet-bright">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted">{article.excerpt}</p>
        <div className="mt-3 flex items-center justify-between font-sans text-xs text-text-muted">
          <span>
            By {article.author} · {formatDateShort(article.date)}
          </span>
          <Link
            href={`/article/${article.slug}`}
            className="flex items-center gap-1 font-semibold text-violet-bright transition hover:text-violet"
          >
            Read Full Story
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DoubleExposureHero({ headline, cityStory, desertStory }: DoubleExposureHeroProps) {
  return (
    <section className="border-b border-border-dark bg-night" aria-label="Featured stories">
      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-14 lg:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <HeroColumn article={cityStory} />
          <HeroColumn article={desertStory} />
        </div>
        <div className="mt-10 max-w-4xl border-t border-border-dark pt-8 lg:mt-14 lg:pt-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
            The Big Picture
          </p>
          <h1 className="mt-3 font-display text-3xl leading-[1.08] text-text-light sm:text-4xl lg:text-5xl">
            {headline}
          </h1>
        </div>
      </div>
    </section>
  );
}
