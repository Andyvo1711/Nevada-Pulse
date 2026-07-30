import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import Kicker from "@/components/Kicker";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/article/${article.slug}`}
      className="group grid grid-cols-[120px_1fr] items-start gap-4 border-b border-border-light py-6 first:pt-0 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-6"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-border-light">
        <SafeImage
          src={article.image}
          alt={article.title}
          fill
          sizes="180px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div>
        <Kicker category={article.category} location={article.location} />
        <h3 className="mt-1.5 font-display text-xl leading-snug text-text-dark transition group-hover:text-violet sm:text-2xl">
          {article.title}
        </h3>
        <p className="mt-1.5 hidden font-sans text-sm leading-relaxed text-text-dark/70 sm:block">
          {article.excerpt}
        </p>
        <p className="mt-2 font-sans text-xs text-text-dark/50">
          {article.author} · {formatDateShort(article.date)} · {article.readingTime} min read
        </p>
      </div>
    </Link>
  );
}
