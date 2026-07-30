import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Corrections",
  description: "How Nevada Pulse handles corrections to published stories.",
  path: "/corrections",
});

export default function CorrectionsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">Newsroom</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Corrections</h1>
        <div className="prose-article mt-8">
          <p>
            Nevada Pulse corrects factual errors as quickly as possible once they are identified and verified.
          </p>
          <h2>Reporting an Error</h2>
          <p>
            If you believe a Nevada Pulse story contains a factual error, please contact the newsroom through our{" "}
            <a href="/contact">Contact page</a> with the article headline, URL, and a description of the issue.
          </p>
          <h2>Our Process</h2>
          <p>
            Corrections are reviewed by an editor, verified against original sources, and applied directly to the
            published article. Significant corrections are noted at the bottom of the corrected story.
          </p>
        </div>
      </div>
    </div>
  );
}
