import Link from "next/link";
import { getAllCategories } from "@/lib/categories";
import LocalDropdown from "@/components/LocalDropdown";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";

export default function Header() {
  const categories = getAllCategories();

  return (
    <header className="sticky top-0 z-50 border-b border-border-dark bg-night/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-text-light sm:text-xl"
            aria-label="Nevada Pulse home"
          >
            NEVADA <span className="text-violet">/</span> PULSE
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="border-b-2 border-transparent py-1 font-sans text-sm text-text-light/85 transition hover:border-violet hover:text-text-light"
            >
              {category.label}
            </Link>
          ))}
          <LocalDropdown />
        </nav>

        <div className="flex items-center gap-2">
          <SearchModal />
        </div>
      </div>
    </header>
  );
}
