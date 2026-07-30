import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Learn about Nevada Pulse, a statewide digital news publication covering the entire Silver State.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet">About Us</p>
        <h1 className="mt-3 font-display text-4xl text-text-dark sm:text-5xl">Nevada Pulse</h1>
        <p className="mt-2 font-display text-xl italic text-text-dark/70">The Beat of the Silver State.</p>

        <div className="prose-article mt-8">
          <p>
            Nevada Pulse is a statewide digital news publication covering the people, places, and decisions
            shaping Nevada, from the neon corridors of Las Vegas to the open desert highways of the state&rsquo;s
            rural counties.
          </p>
          <p>
            We built Nevada Pulse around a simple idea: Nevada is bigger than its skylines. Our newsroom covers
            politics, business, technology, travel, entertainment, beauty and wellness, sports, and opinion with
            the same editorial standard, whether the story comes from Carson City, Reno, Henderson, or a town most
            of the state has never heard of.
          </p>
          <h2>Our Coverage Area</h2>
          <p>
            Nevada Pulse reports across Las Vegas, Reno, Carson City, Henderson, Northern Nevada, Southern Nevada,
            and Rural Nevada. We believe statewide journalism means treating every region as newsworthy, not just
            the largest metro areas.
          </p>
          <h2>Editorial Independence</h2>
          <p>
            Nevada Pulse is editorially independent. Our reporting and opinion sections are clearly separated, and
            our journalists are expected to disclose conflicts of interest and correct errors transparently. Read
            our full <a href="/editorial-standards">Editorial Standards</a> for more detail.
          </p>
        </div>
      </div>
    </div>
  );
}
