import type { FaqItem } from "@/lib/concerns";
import { ChevronDownIcon } from "./Icons";

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
}

export function FaqAccordion({
  items,
  title = "Frequently asked questions",
}: FaqAccordionProps) {
  return (
    <section className="space-y-6">
      <h2>{title}</h2>
      <div className="divide-y divide-gold/45 border-y border-gold/45">
        {items.map((item) => (
          <details key={item.question} className="sow-faq group py-5">
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-[1.125rem] font-semibold text-forest">
              <span>{item.question}</span>
              <ChevronDownIcon className="sow-faq-chevron h-5 w-5 shrink-0 text-forest transition-transform duration-200" />
            </summary>
            <p className="prose-measure mt-3 text-[1rem] leading-relaxed text-slate">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
