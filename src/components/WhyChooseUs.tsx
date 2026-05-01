import { WHY_US } from "../data/content";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-surface py-20 md:py-28 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Why Rock Pharmacy
          </p>
          <h2 className="mt-4 font-display font-medium text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.05]">
            What you get when you switch to us.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {WHY_US.map((item, i) => (
            <div key={item.title} className="relative pl-12 md:pl-14">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 font-display text-3xl text-accent/90 leading-none tabular-nums tracking-tight"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 top-10 h-px w-8 bg-accent/40"
              />
              <h3 className="font-display text-xl text-ink leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-ink2 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
