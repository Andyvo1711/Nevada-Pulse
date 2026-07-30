import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms governing use of the Nevada Pulse website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">Legal</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Terms of Use</h1>
        <div className="prose-article mt-8">
          <p>
            By accessing Nevada Pulse, you agree to use the site for lawful purposes and in a manner that does not
            infringe the rights of, or restrict or inhibit the use and enjoyment of this site by, any third party.
          </p>
          <h2>Content</h2>
          <p>
            All articles, images, and graphics on Nevada Pulse are the property of Nevada Pulse or its content
            licensors and are protected by copyright law. Content may not be reproduced without permission.
          </p>
          <h2>Corrections</h2>
          <p>
            Nevada Pulse strives for accuracy. If you believe a story contains an error, please review our{" "}
            <a href="/corrections">Corrections</a> page or contact the newsroom directly.
          </p>
          <h2>Limitation of Liability</h2>
          <p>
            Nevada Pulse provides content on an as-is basis and makes no warranties regarding the completeness or
            accuracy of any information published.
          </p>
        </div>
      </div>
    </div>
  );
}
