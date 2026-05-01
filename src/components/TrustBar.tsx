import { TRUST_BAR } from "../data/content";

/**
 * On mobile we render the four highest-signal credentials only. The two
 * additional certifications ("Diabetic educator training", "IV-certified
 * (UT Austin)") still appear in the OwnerStory credentials grid further
 * down the page, so nothing is removed from the site as a whole — the
 * bar just stops being a 6-row wall above the testimonials.
 */
const MOBILE_HIDE_INDICES = new Set([4, 5]);

export function TrustBar() {
  return (
    <section
      aria-label="Credentials and trust signals"
      className="bg-brand text-cream"
    >
      <div className="max-w-page mx-auto px-5 md:px-8 py-4 md:py-6">
        <ul className="flex flex-wrap items-center justify-center md:justify-between gap-y-2 text-[13px] md:text-sm">
          {TRUST_BAR.map((item, i) => (
            <li
              key={item.label}
              className={`inline-flex items-center after:content-[''] after:mx-4 after:h-3 after:w-px after:bg-cream/30 last:after:hidden ${
                MOBILE_HIDE_INDICES.has(i) ? "hidden md:inline-flex" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`mr-2 h-1.5 w-1.5 rounded-full ${
                  i % 2 === 0 ? "bg-gold" : "bg-cream/60"
                }`}
              />
              <span className="text-cream/95 font-medium tracking-wide">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
