import React from 'react';
import { TranslationContent } from '../locales/translations';
import { Layers, Globe2, CreditCard, TrendingUp, Sparkles } from 'lucide-react';

interface WhyUsProps {
  content: TranslationContent['whyUs'];
}

export const WhyUs: React.FC<WhyUsProps> = ({ content }) => {
  const icons = [Globe2, Layers, CreditCard, TrendingUp];

  return (
    <section id="neden-xapp" className="py-24 md:py-32 bg-[#10193E] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#3557C8]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-[min(1180px,100%-48px)] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2B5E] border border-[#2BB3A6]/40 text-[#2BB3A6] text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#2BB3A6]" />
            <span>{content.badge}</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#F3F5F7]">
            {content.title}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#AEB8D6]">
            {content.subtitle}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.features.map((item, index) => {
            const Icon = icons[index] || Globe2;
            return (
              <div
                key={index}
                className="bg-[#14204A]/80 border border-[#1C2B5E] hover:border-[#2BB3A6]/60 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative group"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-[#1C2B5E] text-[#2BB3A6] flex items-center justify-center flex-shrink-0 group-hover:bg-[#2BB3A6] group-hover:text-[#14204A] transition-colors duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="inline-block text-[11px] font-mono text-[#2BB3A6] uppercase tracking-wider mb-1 font-semibold">
                      {item.highlight}
                    </span>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-[#F3F5F7] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#AEB8D6] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
