import React from 'react';
import { TranslationContent } from '../locales/translations';
import { MapPin, Users2, Clock4, Building2 } from 'lucide-react';

interface AboutProps {
  content: TranslationContent['about'];
}

export const About: React.FC<AboutProps> = ({ content }) => {
  const statIcons = [Building2, Users2, Clock4];

  return (
    <section id="hakkimizda" className="py-24 md:py-32 bg-[#14204A] border-t border-[#1C2B5E]/60 relative">
      <div className="w-[min(1180px,100%-48px)] mx-auto">
        <div className="max-w-4xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2B5E] border border-[#2BB3A6]/40 text-[#2BB3A6] text-xs font-semibold tracking-wide uppercase mb-8">
            <MapPin className="w-3.5 h-3.5 text-[#2BB3A6]" />
            <span>{content.badge}</span>
          </div>

          {/* Core statement from original brand design */}
          <div className="space-y-4">
            <p className="font-display font-medium text-2xl sm:text-4xl md:text-5xl leading-tight text-[#F3F5F7]">
              {content.headline}
            </p>
            <p className="font-display font-bold text-2xl sm:text-4xl md:text-5xl leading-tight text-[#2BB3A6]">
              {content.subheadline}
            </p>
          </div>

          {/* Narrative paragraphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 text-[#AEB8D6] text-base md:text-lg leading-relaxed font-normal">
            <p>{content.description1}</p>
            <p>{content.description2}</p>
          </div>
        </div>

        {/* Operational Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-[#1C2B5E]">
          {content.stats.map((stat, idx) => {
            const Icon = statIcons[idx] || MapPin;
            return (
              <div
                key={idx}
                className="bg-[#1C2B5E]/30 p-6 rounded-2xl border border-[#1C2B5E] hover:border-[#2BB3A6]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#14204A] text-[#2BB3A6] flex items-center justify-center mb-4 border border-[#2BB3A6]/20">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display font-black text-2xl md:text-3xl text-[#F3F5F7]">
                  {stat.value}
                </div>
                <div className="font-bold text-sm text-[#2BB3A6] mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-[#AEB8D6] mt-1">
                  {stat.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
