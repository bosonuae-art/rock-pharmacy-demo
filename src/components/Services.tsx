import {
  Pill,
  ArrowRightLeft,
  Truck,
  FlaskConical,
  Syringe,
  ClipboardCheck,
  Activity,
  Leaf,
  ShoppingBag,
  Bandage,
  MessageCircle,
  Accessibility,
} from "lucide-react";
import { SERVICES } from "../data/content";

const ICONS: Record<string, typeof Pill> = {
  Pill,
  ArrowRightLeft,
  Truck,
  FlaskConical,
  Syringe,
  ClipboardCheck,
  Activity,
  Leaf,
  ShoppingBag,
  Bandage,
  Wheelchair: Accessibility,
  MessageCircle,
};

export function Services() {
  return (
    <section
      id="services"
      className="bg-cream py-20 md:py-28 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            What we do
          </p>
          <h2 className="mt-4 font-display font-medium text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.05]">
            Services for your whole family.
          </h2>
          <p className="mt-4 text-ink2 text-lg leading-relaxed">
            From routine refills to one-on-one consultations — all under one roof,
            from a real pharmacist who knows you.
          </p>
        </div>

        <ul className="mt-12 grid min-[380px]:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Pill;
            return (
              <li
                key={service.title}
                className="group relative bg-surface border border-rule rounded-lg p-6 hover:border-brand/30 hover:shadow-card transition-all"
              >
                {/* Tiny editorial number + serif title pairing turns each
                    card from a generic feature box into a numbered entry,
                    like a small printed catalogue. */}
                <div className="flex items-start justify-between gap-3">
                  <span className="w-11 h-11 rounded-md bg-brand/8 text-brand grid place-items-center group-hover:bg-brand group-hover:text-cream transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-xs font-semibold text-gold tabular-nums tracking-widest pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg text-ink leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-ink2 leading-relaxed">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
