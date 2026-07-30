import { getCategoryMeta } from "@/lib/categories";

interface KickerProps {
  category?: string;
  location?: string;
  className?: string;
  dark?: boolean;
}

export default function Kicker({ category, location, className, dark }: KickerProps) {
  const meta = getCategoryMeta(category);
  if (!meta) return null;

  const toneClass = dark ? "text-violet-bright" : "text-violet";

  return (
    <p
      className={`flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.16em] uppercase ${toneClass} ${className ?? ""}`}
    >
      <span>{meta.label}</span>
      {location ? (
        <>
          <span aria-hidden="true" className="opacity-60">
            /
          </span>
          <span className="text-text-muted">{location}</span>
        </>
      ) : null}
    </p>
  );
}
