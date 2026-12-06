import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/lib/content/service-guides";

/**
 * FAQ list with native <details> so it works without JavaScript. Answers are
 * always in the HTML (Google and AI tools read them even when collapsed);
 * the page adds matching FAQPage structured data.
 */
export function ServiceFaq({ faqs, id }: { faqs: Faq[]; id: string }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-20 sm:mt-28">
      <SectionHeading eyebrow="Questions" size="md">
        <span id={`${id}-heading`}>Frequently asked questions</span>
      </SectionHeading>
      <div className="mt-10 divide-y-2 divide-line rounded-3xl border-2 border-ink bg-paper">
        {faqs.map((faq, i) => (
          <details key={faq.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 sm:px-7 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight sm:text-xl">{faq.q}</h3>
              <span
                aria-hidden="true"
                className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl px-5 pb-6 leading-relaxed text-muted sm:px-7">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
