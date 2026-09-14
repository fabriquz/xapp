import React from 'react';
import { TranslationContent } from '../locales/translations';
import { Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  content: TranslationContent['footer'];
  navContent: TranslationContent['nav'];
}

export const Footer: React.FC<FooterProps> = ({ content, navContent }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B122B] text-[#AEB8D6] pt-14 pb-12 border-t border-[#1C2B5E]/50">
      <div className="w-[min(1180px,100%-48px)] mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1C2B5E]/60 items-center justify-between">
          {/* Brand info */}
          <div className="md:col-span-6 space-y-3">
            <a
              href="#"
              className="font-display font-black text-3xl tracking-tight text-[#F3F5F7] flex items-center gap-1.5 focus:outline-none"
            >
              <span className="text-[#2BB3A6]">x</span>
              <span>app</span>
            </a>
            <p className="text-sm md:text-base text-[#AEB8D6] max-w-sm">
              {content.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-6 text-sm font-medium">
            <a href="#nasil-calisir" className="hover:text-[#2BB3A6] transition-colors">
              {navContent.process}
            </a>
            <a href="#iletisim" className="hover:text-[#2BB3A6] transition-colors">
              {navContent.contact}
            </a>
            <a href="mailto:bekirtamer@gmail.com" className="text-[#2BB3A6] hover:text-[#F3F5F7] transition-colors">
              bekirtamer@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span>© 2026 {content.rights}</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#AEB8D6] flex items-center gap-1.5">
              {content.bridgeText} <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[#1C2B5E] hover:bg-[#2BB3A6] text-[#F3F5F7] hover:text-[#14204A] transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
