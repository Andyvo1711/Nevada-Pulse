import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { getAllCategories } from "@/lib/categories";
import { getAllLocations } from "@/lib/locations";

export default function Footer() {
  const categories = getAllCategories();
  const locations = getAllLocations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-night text-text-light">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-xl tracking-tight text-text-light">
              NEVADA <span className="text-violet">/</span> PULSE
            </Link>
            <p className="mt-3 max-w-xs font-sans text-sm text-text-muted">The Beat of the Silver State.</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Nevada Pulse on Twitter" className="text-text-muted transition hover:text-violet-bright">
                <Twitter size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Nevada Pulse on Instagram" className="text-text-muted transition hover:text-violet-bright">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Nevada Pulse on Facebook" className="text-text-muted transition hover:text-violet-bright">
                <Facebook size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              Sections
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/category/${category.slug}`} className="font-sans text-sm text-text-muted transition hover:text-text-light">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              Local
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/local/${location.slug}`} className="font-sans text-sm text-text-muted transition hover:text-text-light">
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-violet-bright">
              About
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/about" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Corrections
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="font-sans text-sm text-text-muted transition hover:text-text-light">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border-dark pt-6 font-sans text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Nevada Pulse. All rights reserved.</p>
          <p>Published in Nevada. Covering the whole state.</p>
        </div>
      </div>
    </footer>
  );
}
