import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-night px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl text-violet">404</p>
        <h1 className="mt-4 font-display text-3xl text-text-light">Signal Lost</h1>
        <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or the story may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block border border-violet px-6 py-3 font-sans text-sm font-semibold text-text-light transition hover:bg-violet"
        >
          Back to Nevada Pulse
        </Link>
      </div>
    </div>
  );
}
