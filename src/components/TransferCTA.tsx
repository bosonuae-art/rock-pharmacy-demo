import { Phone, ArrowRight } from "lucide-react";
import { TRANSFER } from "../data/content";

/**
 * Transfer is intentionally PHONE-ONLY.
 *
 * Do not add a transfer form, do not add fields for prescription numbers,
 * medication names, or insurance info. The compliant workflow is: patient
 * calls us, we (Rock Pharmacy) handle the transfer with their previous
 * pharmacy directly.
 */
export function TransferCTA() {
  return (
    <section
      aria-label="Transfer your prescriptions"
      className="relative bg-brand text-cream py-16 md:py-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full border border-cream/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[34rem] h-[34rem] rounded-full border border-gold/15"
      />

      <div className="relative max-w-page mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Already with another pharmacy?
          </p>
          <h2 className="mt-3 font-display font-medium text-3xl md:text-5xl tracking-[-0.02em] leading-[1.05] text-cream">
            {TRANSFER.headline}
          </h2>
          <p className="mt-4 text-cream/85 text-base md:text-lg leading-relaxed max-w-2xl">
            {TRANSFER.body}
          </p>
        </div>
        <div className="md:col-span-5 md:flex md:justify-end">
          <a
            href={TRANSFER.cta.href}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold tracking-wide px-7 py-3.5 rounded-md transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {TRANSFER.cta.label}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
