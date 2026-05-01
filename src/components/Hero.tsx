import { Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { HERO, BUSINESS, CTAS, INSIDE_COUNTER_PHOTO } from "../data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-cream bg-hero-wash border-b border-rule overflow-hidden"
    >
      {/* Soft topo-style horizon ring — purely decorative, drawn in CSS so
          we don't introduce any image asset that could imply a real
          location/staff/patient context beyond the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 w-[36rem] h-[36rem] rounded-full border border-brand/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[28rem] h-[28rem] rounded-full border border-gold/15"
      />

      <div className="relative max-w-page mx-auto px-5 md:px-8 py-14 md:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {HERO.eyebrow}
          </p>
          <h1 className="mt-5 font-display font-medium text-[2.5rem] leading-[1.05] tracking-[-0.02em] text-ink lg:text-[4rem] lg:leading-[1.02] xl:text-[4.5rem] max-w-[15ch]">
            {HERO.headline}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-ink2 max-w-[34rem] leading-relaxed">
            {HERO.subhead}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={CTAS.refillUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold tracking-wide px-7 py-3.5 rounded-md transition-colors shadow-sm"
            >
              {HERO.primaryCta.label}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 bg-transparent text-brand font-semibold tracking-wide px-7 py-3.5 rounded-md border-2 border-brand/80 hover:bg-brand hover:text-cream transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {HERO.secondaryCta.label}
            </a>
          </div>

          <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink2">
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <dt className="sr-only">Address</dt>
              <dd>{HERO.addressLine}</dd>
            </div>
            <span aria-hidden="true" className="h-3 w-px bg-rule hidden sm:block" />
            <div className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <dt className="sr-only">Hours</dt>
              <dd>{HERO.hoursLine.publicCopy}</dd>
            </div>
          </dl>
        </div>

        {/* Photo column. Layered offset frame matches the OwnerStory
            treatment for visual continuity. The "Welcome to Rock
            Pharmacy" sign is visible in the source photo so the hero
            visually answers "who is this?" the moment the page loads. */}
        <div className="lg:col-span-5 relative">
          <div
            aria-hidden="true"
            className="absolute -top-3 -right-3 w-full h-full rounded-lg border border-brand/20 bg-brand/5"
          />
          <img
            src={INSIDE_COUNTER_PHOTO.src}
            alt={INSIDE_COUNTER_PHOTO.alt}
            width={INSIDE_COUNTER_PHOTO.naturalWidth}
            height={INSIDE_COUNTER_PHOTO.naturalHeight}
            className="relative w-full aspect-[4/3] lg:aspect-[5/4] object-cover rounded-lg border border-rule shadow-card"
            loading="eager"
          />
          <div className="absolute -bottom-4 -left-4 bg-surface border border-rule rounded-md shadow-card px-4 py-2.5">
            <p className="font-display text-xs uppercase tracking-[0.16em] text-accent">
              Inside
            </p>
            <p className="font-display text-base text-ink leading-tight">
              Rock Pharmacy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
