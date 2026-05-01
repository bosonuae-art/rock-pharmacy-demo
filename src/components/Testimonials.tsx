import { useEffect, useState } from "react";
import { Star, ArrowUpRight, Quote } from "lucide-react";
import {
  CTAS,
  TESTIMONIALS,
  TESTIMONIALS_HEADING,
} from "../data/content";

const ROTATE_MS = 6500;

/**
 * Auto-rotating Google review ticker.
 *
 * Autoplay pauses on hover, on keyboard focus inside the region, and
 * fully when the user prefers reduced motion. Live region announces
 * changes politely so screen-reader users notice rotation.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || TESTIMONIALS.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <section
      aria-label="What customers say about Rock Pharmacy"
      className="relative bg-cream border-b border-rule overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-gold/5 blur-3xl"
      />

      <div
        className="relative max-w-page mx-auto px-5 md:px-8 py-12 md:py-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {TESTIMONIALS_HEADING.eyebrow}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-display text-base text-ink leading-none">
              {TESTIMONIALS_HEADING.rating.stars.toFixed(1)}
            </span>
            <div
              className="inline-flex items-center gap-0.5 text-gold"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs text-ink2">
              · {TESTIMONIALS_HEADING.rating.count} Google reviews
            </span>
          </div>
        </div>

        <div
          aria-roledescription="carousel"
          aria-live="polite"
          className="relative mt-6 md:mt-8"
        >
          <Quote
            className="absolute -top-4 -left-1 w-10 h-10 text-gold/30"
            aria-hidden="true"
            strokeWidth={1.25}
          />
          {/* Each quote stacks in the same grid cell; we crossfade between
              them via opacity. Using grid + col/row=1 keeps the section
              height equal to the tallest current card so layout doesn't
              jump as the index changes. */}
          <div className="grid">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.attribution + t.quote.slice(0, 16)}
                aria-hidden={i === index ? undefined : true}
                className={`col-start-1 row-start-1 transition-opacity duration-700 ${
                  i === index
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <blockquote className="font-display text-xl md:text-3xl leading-snug text-ink max-w-4xl pl-10 md:pl-12">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 pl-10 md:pl-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span
                    className="inline-flex items-center gap-0.5 text-gold"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span className="font-semibold text-ink">
                    {t.attribution}
                  </span>
                  <span className="text-ink2">· {t.date} · via Google</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            role="tablist"
            aria-label="Choose a review"
            className="flex items-center gap-2"
          >
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Review by ${t.attribution}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-accent"
                    : "w-3 bg-rule hover:bg-ink2/50"
                }`}
              />
            ))}
          </div>
          <a
            href={CTAS.readReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent underline underline-offset-4 decoration-rule"
          >
            {TESTIMONIALS_HEADING.ctaLabel}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
