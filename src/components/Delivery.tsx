import { Truck, Phone, ArrowRight } from "lucide-react";
import { DELIVERY } from "../data/content";

export function Delivery() {
  return (
    <section
      aria-label="Local delivery"
      className="bg-surface py-16 md:py-20 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-3 flex md:justify-center">
          <div className="w-20 h-20 rounded-lg bg-brand/8 text-brand grid place-items-center ring-1 ring-brand/15">
            <Truck className="w-8 h-8" aria-hidden="true" strokeWidth={1.5} />
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Boerne &amp; surrounding area
          </p>
          <h2 className="mt-2 font-display font-medium text-2xl md:text-4xl text-ink tracking-[-0.02em] leading-[1.05]">
            {DELIVERY.headline}
          </h2>
          <p className="mt-4 text-ink2 leading-relaxed">{DELIVERY.body}</p>
          <p className="mt-2 text-sm text-ink2/80 italic">
            {DELIVERY.noteOnRadius.publicCopy}
          </p>
        </div>
        <div className="md:col-span-2 md:flex md:justify-end">
          <a
            href={DELIVERY.cta.href}
            className="inline-flex items-center gap-2 text-brand font-semibold hover:text-accent group"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {DELIVERY.cta.label}
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
