import React from 'react';
import { TranslationContent } from '../locales/translations';
import { Search, Languages, Rocket, Check, ArrowRight } from 'lucide-react';

interface ProcessProps {
  content: TranslationContent['process'];
}

export const Process: React.FC<ProcessProps> = ({ content }) => {
  const stepIcons = [Search, Languages, Rocket];

  return (
    <section id="nasil-calisir" className="bg-[#F3F5F7] text-[#14204A] py-24 md:py-32 relative overflow-hidden">
      {/* Decorative background grid lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14204A_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="w-[min(1180px,100%-48px)] mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#14204A]/10 text-[#14204A] text-xs font-bold uppercase tracking-wider mb-4">
            <span>{content.badge}</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[0.95] text-[#14204A]">
            {content.title}
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-[#3C4870] font-medium leading-relaxed max-w-2xl">
            {content.subtitle}
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 md:mt-20 pt-10 border-t-2 border-[#14204A]">
          {content.steps.map((item, index) => {
            const Icon = stepIcons[index] || Search;
            return (
              <div
                key={item.step}
                className="group relative bg-white/70 p-8 rounded-2xl border border-[#14204A]/10 hover:border-[#2BB3A6] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-2xl text-[#2BB3A6]">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#14204A] text-[#2BB3A6] flex items-center justify-center group-hover:bg-[#2BB3A6] group-hover:text-[#14204A] transition-colors duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-2xl tracking-tight text-[#14204A] mb-3 group-hover:text-[#2BB3A6] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-[#3C4870] leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="pt-4 border-t border-[#14204A]/10 space-y-2.5">
                  {item.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-2 text-xs font-semibold text-[#14204A]">
                      <div className="w-4 h-4 rounded-full bg-[#2BB3A6]/20 text-[#2BB3A6] flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card within Process */}
        <div className="mt-16 bg-[#14204A] text-[#F3F5F7] p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="font-display font-bold text-xl md:text-2xl text-[#F3F5F7]">
              O'yiningizni O'zbekiston bozoriga olib kirishga tayyormisiz?
            </h4>
            <p className="text-[#AEB8D6] text-sm md:text-base mt-2">
              Lokalizatsiyadan tortib to to'lov va marketinggacha bo'lgan barcha jarayonni biz o'z zimmamizga olamiz.
            </p>
          </div>
          <a
            href="#iletisim"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#2BB3A6] hover:bg-white text-[#14204A] font-bold text-sm px-6 py-3.5 rounded transition-colors"
          >
            <span>Hamkorlik arizasi</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
