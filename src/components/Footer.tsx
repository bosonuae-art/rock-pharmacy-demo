import { Phone, Printer, MapPin, ExternalLink } from "lucide-react";
import { BUSINESS, CTAS, FOOTER, FOOTER_HOURS } from "../data/content";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-cream">
      <div className="max-w-page mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-2xl md:text-3xl text-cream">
              Rock Pharmacy
            </p>
            <p className="mt-2 text-cream/70 text-sm italic font-display">
              Your wellness is our vocation.
            </p>
            <p className="mt-5 text-cream/85 text-sm leading-relaxed">
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
              {BUSINESS.address.postalCode}
            </p>
            <a
              href={CTAS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-cream/90 hover:text-gold underline underline-offset-4 decoration-cream/30"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Get directions
            </a>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-base font-semibold text-gold uppercase tracking-[0.18em]">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-cream"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Printer className="w-4 h-4" aria-hidden="true" />
                Fax {BUSINESS.fax}
              </li>
              <li>
                <a
                  href={CTAS.refillUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cream"
                >
                  Refill online
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-semibold text-gold uppercase tracking-[0.18em]">
              Hours
            </h2>
            <p className="mt-4 text-sm text-cream/85 leading-relaxed">
              {FOOTER_HOURS.publicCopy}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 text-xs text-cream/65 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p>
            &copy; {FOOTER.copyrightYear} Rock Pharmacy. {FOOTER.tagline}
          </p>
          <p className="text-cream/55">{FOOTER.accessibilityStatement}</p>
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-cream/60">
          {FOOTER.demoDisclaimer}
        </p>
      </div>
    </footer>
  );
}
