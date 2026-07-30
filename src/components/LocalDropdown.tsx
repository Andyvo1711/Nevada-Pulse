import Link from "next/link";
import { getAllLocations } from "@/lib/locations";

export default function LocalDropdown() {
  const locations = getAllLocations();

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 font-sans text-sm text-text-light/85 transition hover:text-text-light [&::-webkit-details-marker]:hidden">
        Local
        <span aria-hidden="true" className="text-[10px] transition group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="absolute left-0 top-full z-50 mt-3 w-56 border border-border-dark bg-night-soft py-2 shadow-xl">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/local/${location.slug}`}
            className="block px-4 py-2 font-sans text-sm text-text-light/80 transition hover:bg-night hover:text-violet-bright"
          >
            {location.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
