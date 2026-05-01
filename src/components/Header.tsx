import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { BUSINESS, CTAS, NAV, LOGO } from "../data/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-rule">
      <div className="max-w-page mx-auto px-5 md:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${BUSINESS.name} — back to top`}
          className="flex items-center"
        >
          {/* Logo sits in a rounded frame whose background matches the
              logo JPG's built-in royal-blue so the image's solid rectangle
              reads as one intentional brand mark instead of a sticker. */}
          <span className="inline-flex items-center rounded-md bg-logoblue px-2 py-1 lg:px-2.5 lg:py-1.5 ring-1 ring-brand-dark/20 shadow-sm">
            <img
              src={LOGO.src}
              alt={LOGO.alt}
              width={LOGO.naturalWidth}
              height={LOGO.naturalHeight}
              className="h-8 lg:h-10 w-auto block"
            />
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm text-ink2 font-medium">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-brand transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <a
            href={CTAS.refillUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-accent hover:bg-accent-dark text-white text-sm font-semibold tracking-wide px-4 py-2 rounded-md transition-colors shadow-sm"
          >
            Refill online
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phone}`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-brand hover:bg-rule/40"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={CTAS.refillUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-3 py-2 rounded-md"
          >
            Refill
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-ink2 hover:bg-rule/40"
          >
            {open ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-rule bg-cream">
          <nav className="max-w-page mx-auto px-5 py-4 flex flex-col gap-1 text-ink">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BUSINESS.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
