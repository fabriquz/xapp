import React, { useState } from 'react';
import { TranslationContent } from '../locales/translations';
import { HelpCircle, ChevronDown } from 'lucide-react';

interface FaqProps {
  content: TranslationContent['faq'];
}

export const FaqSection: React.FC<FaqProps> = ({ content }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="sss" className="py-24 md:py-32 bg-[#10193E] relative border-t border-[#1C2B5E]/60">
      <div className="w-[min(1180px,100%-48px)] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2B5E] border border-[#2BB3A6]/40 text-[#2BB3A6] text-xs font-semibold tracking-wide uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#2BB3A6]" />
            <span>{content.badge}</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-[#F3F5F7]">
            {content.title}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#AEB8D6]">
            {content.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {content.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#1C2B5E]/60 border-[#2BB3A6]/60 shadow-lg'
                    : 'bg-[#14204A]/60 border-[#1C2B5E] hover:border-[#AEB8D6]/40'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base md:text-lg text-[#F3F5F7]">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-[#2BB3A6] text-[#14204A]'
                        : 'bg-[#1C2B5E] text-[#AEB8D6]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm md:text-base text-[#AEB8D6] leading-relaxed border-t border-[#1C2B5E]/40 pt-4">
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
};
