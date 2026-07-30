import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Nevada Pulse handles reader information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">Legal</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Privacy Policy</h1>
        <div className="prose-article mt-8">
          <p>
            Nevada Pulse respects reader privacy. This policy explains, in plain terms, what information we
            collect and how it is used.
          </p>
          <h2>Newsletter Signups</h2>
          <p>
            If you subscribe to The Nevada Signal newsletter, we collect only the email address you provide. We do
            not sell or share subscriber email addresses with third parties.
          </p>
          <h2>Analytics</h2>
          <p>
            Nevada Pulse may use standard, privacy-conscious analytics to understand aggregate readership trends.
            We do not use this data to build individual reader profiles for advertising purposes.
          </p>
          <h2>Cookies</h2>
          <p>Nevada Pulse uses minimal, functional cookies necessary for the site to operate correctly.</p>
          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to our <a href="/contact">contact page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
