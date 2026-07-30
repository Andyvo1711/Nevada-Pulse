import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with the Nevada Pulse newsroom.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">Contact</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Get in Touch</h1>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl text-text-dark">Newsroom Tips</h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-text-dark/70">
              Have a story tip from anywhere in Nevada? Send it our way.
            </p>
            <a href="mailto:tips@nevadapulse.example" className="mt-3 inline-block font-sans text-sm text-violet underline">
              tips@nevadapulse.example
            </a>
          </div>
          <div>
            <h2 className="font-display text-xl text-text-dark">General Inquiries</h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-text-dark/70">
              Questions about advertising, partnerships, or the publication itself.
            </p>
            <a href="mailto:hello@nevadapulse.example" className="mt-3 inline-block font-sans text-sm text-violet underline">
              hello@nevadapulse.example
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border-light pt-6">
          <h2 className="font-display text-xl text-text-dark">Mailing Address</h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-text-dark/70">
            Nevada Pulse Newsroom
            <br />
            400 Capitol Way
            <br />
            Carson City, NV 89701
          </p>
        </div>
      </div>
    </div>
  );
}
