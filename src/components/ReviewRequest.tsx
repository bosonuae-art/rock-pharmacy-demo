import { Star, ExternalLink } from "lucide-react";
import { REVIEW_REQUEST } from "../data/content";

/**
 * FTC + HIPAA reminder for whoever maintains this section:
 * - No incentivized review asks (no "$5 off if you review").
 * - No review-gating ("Leave a 5-star review" — must accept all reviews).
 * - No reference to specific patient interactions in any reply (HIPAA risk).
 * The review URL is currently a Google Maps search fallback and must be
 * replaced with the real GBP review URL once the CID is owner-confirmed.
 */
export function ReviewRequest() {
  return (
    <section
      aria-label="Leave a review"
      className="bg-cream py-16 md:py-20 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="ornament max-w-xl mx-auto" aria-hidden="true">
          <span className="font-display text-xl">·</span>
        </div>
        <div className="mt-6 text-center">
          <div
            className="inline-flex items-center gap-1 text-gold"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>
          <h2 className="mt-5 font-display font-medium text-2xl md:text-4xl text-ink tracking-[-0.02em] leading-[1.05] max-w-2xl mx-auto">
            {REVIEW_REQUEST.headline}
          </h2>
          <p className="mt-4 text-ink2 leading-relaxed max-w-xl mx-auto">
            {REVIEW_REQUEST.body}
          </p>
          <a
            href={REVIEW_REQUEST.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-cream font-semibold tracking-wide px-6 py-3 rounded-md transition-colors shadow-sm"
          >
            {REVIEW_REQUEST.cta.label}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
