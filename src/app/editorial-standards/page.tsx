import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Editorial Standards",
  description: "The editorial standards guiding Nevada Pulse's reporting.",
  path: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">Newsroom</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Editorial Standards</h1>
        <div className="prose-article mt-8">
          <p>
            Nevada Pulse is committed to accurate, fair, and independent journalism covering the entire state of
            Nevada.
          </p>
          <h2>Accuracy</h2>
          <p>
            Reporters verify information with multiple sources where possible and clearly label sample or
            illustrative data used for demonstration purposes.
          </p>
          <h2>Fairness</h2>
          <p>
            Subjects of critical reporting are given a meaningful opportunity to respond before publication.
          </p>
          <h2>Separation of News and Opinion</h2>
          <p>
            Our Opinion section is clearly labeled and separate from news reporting. Opinion pieces reflect the
            views of their authors, not the Nevada Pulse newsroom.
          </p>
          <h2>Corrections</h2>
          <p>
            When we get something wrong, we correct it transparently. See our <a href="/corrections">Corrections</a>{" "}
            page for our process.
          </p>
        </div>
      </div>
    </div>
  );
}
