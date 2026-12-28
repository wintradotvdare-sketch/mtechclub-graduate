import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/site';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#050A14] py-20 md:py-24 border-b border-white/[0.08]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <p className="text-sm font-medium text-[#65E828] mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-display font-bold text-white text-[clamp(1.875rem,3vw,2.5rem)] leading-tight tracking-tight">
            Answers for students, parents, and schools.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left text-white hover:text-[#65E828] transition-colors cursor-pointer focus-ring min-h-[56px]"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#65E828]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 pr-8 text-sm sm:text-base text-slate-300 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
