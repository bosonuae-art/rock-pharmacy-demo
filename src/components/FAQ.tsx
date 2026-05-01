import { FAQ as FAQ_ITEMS } from "../data/content";

export function FAQ() {
  return (
    <section
      id="faq"
      className="bg-surface py-20 md:py-28 border-b border-rule"
    >
      <div className="max-w-page mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-10 lg:gap-16">
        <div className="md:col-span-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Common questions
          </p>
          <h2 className="mt-4 font-display font-medium text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.05]">
            Frequently asked.
          </h2>
          <p className="mt-4 text-ink2 leading-relaxed">
            For anything medical — symptoms, dosages, interactions — please call
            us or speak directly with your provider.
          </p>
        </div>

        <div className="md:col-span-8">
          <dl className="border-t border-rule">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group border-b border-rule">
                <summary className="cursor-pointer list-none flex justify-between items-start gap-4 py-5 text-base md:text-lg font-display font-medium text-ink hover:text-accent transition-colors">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="text-accent text-2xl leading-none mt-0.5 group-open:rotate-45 transition-transform flex-shrink-0"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-ink2 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
