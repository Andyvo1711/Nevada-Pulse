import type { Metadata } from "next";
import { Bodoni_Moda, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import SignalBar from "@/components/SignalBar";
import Footer from "@/components/Footer";
import { buildMetadata, getSiteUrl, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/metadata";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...buildMetadata({
  title: "Nevada Pulse",
  description:
    "Nevada Pulse is a statewide digital news publication covering politics, business, technology, travel, entertainment, beauty and wellness, sports, and opinion across Nevada.",
  path: "/",
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <html lang="en">
      <body className={`${bodoniModa.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-violet focus:px-4 focus:py-2 focus:text-text-light"
        >
          Skip to content
        </a>
        <Header />
        <SignalBar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
