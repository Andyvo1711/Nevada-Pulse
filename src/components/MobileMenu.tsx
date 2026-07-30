"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { getAllCategories } from "@/lib/categories";
import { getAllLocations } from "@/lib/locations";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const categories = getAllCategories();
  const locations = getAllLocations();

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center text-text-light"
      >
        <Menu size={22} aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] bg-night" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="flex items-center justify-between border-b border-border-dark px-5 py-4">
            <span className="font-display text-xl tracking-tight text-text-light">
              NEVADA <span className="text-violet">/</span> PULSE
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center text-text-light"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav className="max-h-[calc(100vh-73px)] overflow-y-auto px-5 py-6">
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-display text-2xl text-text-light"
                >
                  Home
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-display text-2xl text-text-light"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-violet-bright">
              Local
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/local/${location.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-sans text-sm text-text-light/80"
                  >
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
