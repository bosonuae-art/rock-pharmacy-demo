import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  BUSINESS,
  CTAS,
  CONTACT,
  MAP_EMBED,
  STOREFRONT_PHOTO,
} from "../data/content";

/**
 * "Find us" / Contact section.
 *
 * The map iframe uses the SAME public `maps/embed?pb=...` URL that the
 * live rockpharmacytoday.com/contact page already publishes. No API key
 * is required for this embed format. The iframe sets Google cookies on
 * load — disclosed here so a future maintainer is aware.
 */
export function Contact() {
  return (
    <section
      id="contact"
      className="bg-cream py-20 md:py-28 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {CONTACT.eyebrow}
          </p>
          <h2 className="mt-4 font-display font-medium text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.05]">
            {CONTACT.headline}
          </h2>
          <p className="mt-4 text-ink2 text-lg leading-relaxed">
            {CONTACT.caption}
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <figure className="relative bg-surface border border-rule rounded-lg overflow-hidden shadow-card">
            <img
              src={STOREFRONT_PHOTO.src}
              alt={STOREFRONT_PHOTO.alt}
              width={STOREFRONT_PHOTO.naturalWidth}
              height={STOREFRONT_PHOTO.naturalHeight}
              className="w-full h-72 md:h-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/60 to-transparent text-cream px-5 py-4">
              <p className="font-display text-base">
                Look for the red sign on South Main.
              </p>
              <p className="text-xs text-cream/85 mt-1">
                In the strip with Boerne Urgent Care · free parking out front.
              </p>
            </figcaption>
          </figure>

          <div className="bg-surface border border-rule rounded-lg overflow-hidden shadow-card flex flex-col">
            <iframe
              src={MAP_EMBED.src}
              title={MAP_EMBED.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 md:flex-1 md:min-h-[20rem] border-0"
              allowFullScreen
            />
            <div className="bg-cream border-t border-rule px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {BUSINESS.name}
                </p>
                <p className="text-xs text-ink2">
                  {BUSINESS.address.line1}, {BUSINESS.address.city},{" "}
                  {BUSINESS.address.region} {BUSINESS.address.postalCode}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={CTAS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Directions
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
