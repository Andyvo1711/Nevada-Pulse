const SIGNAL_ITEMS = [
  "04:02 PM PT",
  "LAS VEGAS 104°",
  "RENO 91°",
  "TOP STORY: Nevada Is Reinventing What Growth Looks Like in the Desert",
];

export default function SignalBar() {
  return (
    <div className="border-b border-border-dark bg-night-soft text-text-light">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center gap-4 overflow-x-auto px-4 no-scrollbar sm:px-6 lg:px-8">
        <span className="flex shrink-0 items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-bright">
          <span
            aria-hidden="true"
            className="signal-dot h-1.5 w-1.5 rounded-full bg-violet-bright"
          />
          Live Signal
        </span>
        {SIGNAL_ITEMS.map((item) => (
          <span
            key={item}
            className="shrink-0 whitespace-nowrap border-l border-border-dark pl-4 font-sans text-[11px] text-text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
