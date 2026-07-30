"use client";

import { useState } from "react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-night-soft" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-violet-bright">
            Newsletter
          </p>
          <h2 id="newsletter-heading" className="mt-3 font-display text-3xl text-text-light sm:text-4xl">
            The Nevada Signal
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-text-muted">
            A sharp morning briefing covering Nevada news, business, culture, travel, and community life.
          </p>

          {submitted ? (
            <p className="mt-8 font-sans text-sm text-violet-bright" role="status">
              You&rsquo;re on the list. Look for The Nevada Signal in your inbox soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border border-border-dark bg-night px-4 py-3 font-sans text-sm text-text-light placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 border border-violet bg-violet px-6 py-3 font-sans text-sm font-semibold text-text-light transition hover:bg-violet-bright hover:border-violet-bright"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-4 font-sans text-xs text-text-muted">
            No spam. Unsubscribe anytime. Read our{" "}
            <a href="/privacy" className="underline hover:text-text-light">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
