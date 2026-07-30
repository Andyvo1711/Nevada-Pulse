import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/types/article";

interface ArchiveListProps {
  articles: Article[];
  emptyMessage?: string;
}

export default function ArchiveList({ articles, emptyMessage }: ArchiveListProps) {
  if (articles.length === 0) {
    return (
      <p className="border-t border-border-light py-10 font-sans text-sm text-text-dark/60">
        {emptyMessage ?? "No articles found."}
      </p>
    );
  }

  return (
    <div className="border-t border-border-light">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
