import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/data/seoMeta';

interface FaqAccordionSectionProps {
  heading?: string;
  faqs: FaqItem[];
  className?: string;
}

export function FaqAccordionSection({
  heading = 'Frequently Asked Questions',
  faqs,
  className = 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10',
}: FaqAccordionSectionProps) {
  if (!faqs.length) return null;

  return (
    <section className={className}>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-5">{heading}</h2>
      <div className="space-y-3">
        {faqs.map((item, idx) => (
          <details
            key={item.q}
            open={idx === 0}
            className="group bg-white border border-slate-200 rounded-xl p-4"
          >
            <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center list-none">
              <span>{item.q}</span>
              <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform shrink-0 ml-2" />
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
