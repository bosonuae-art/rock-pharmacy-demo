import { GraduationCap, Briefcase, Award } from "lucide-react";
import { OWNER } from "../data/content";

/**
 * Credentials are factual claims pulled from Peter's existing public About
 * page. Keep the wording precise — Pharm.D. school, prior employer, and
 * named certifications. Do not embellish or add unverified credentials.
 */
const CREDENTIALS: ReadonlyArray<{
  icon: typeof GraduationCap;
  label: string;
  detail: string;
}> = [
  {
    icon: GraduationCap,
    label: "Doctor of Pharmacy",
    detail: "Texas Southern University",
  },
  {
    icon: Briefcase,
    label: "11 years at Walgreens",
    detail: "Including 3 years as pharmacy manager",
  },
  {
    icon: Award,
    label: "APhA-certified",
    detail: "Immunization & Medication Therapy Management",
  },
  {
    icon: Award,
    label: "IV-certified",
    detail: "UT Austin",
  },
  {
    icon: Award,
    label: "Diabetes-educator training",
    detail: "American Association of Diabetes Educators",
  },
];

export function OwnerStory() {
  return (
    <section
      id="owner"
      className="bg-cream py-20 md:py-28 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-10 md:gap-14 items-start">
        {/* Photo column with framing — small "Since 2001" stamp echoes the
            heritage-stamp pattern from the reference sweep without
            fabricating an opening date for the store. The 2001 number
            refers to Peter's pharmacist-registration year (verifiable on
            his current public bio). */}
        <div className="md:col-span-5">
          <div className="relative max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 w-full h-full rounded-lg border border-brand/20 bg-brand/5"
            />
            <img
              src={OWNER.photoSrc}
              alt={OWNER.photoAlt}
              width={400}
              height={400}
              className="relative aspect-square w-full rounded-lg object-cover border border-rule shadow-card"
            />
            <div className="absolute -bottom-4 -right-4 bg-brand text-cream px-4 py-3 rounded-md shadow-card">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-gold">
                Pharmacist
              </p>
              <p className="font-display text-2xl leading-none mt-1">
                Since 2001
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Meet your pharmacist
          </p>
          <h2 className="mt-4 font-display font-medium text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.05]">
            {OWNER.name}
          </h2>
          <p className="mt-2 text-ink2 font-medium">{OWNER.title}</p>

          <div className="mt-6 space-y-4 text-ink2 leading-relaxed">
            {OWNER.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-4">
            {CREDENTIALS.map((c) => {
              const Icon = c.icon;
              return (
                <li
                  key={c.label}
                  className="flex items-start gap-3 border-l-2 border-gold/70 pl-3.5 py-1"
                >
                  <Icon
                    className="w-4 h-4 text-brand mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink leading-tight">
                      {c.label}
                    </p>
                    <p className="text-xs text-ink2 mt-0.5">{c.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

    </section>
  );
}
