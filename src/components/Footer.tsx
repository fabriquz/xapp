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
    <footer className="bg-[#0B122B] text-[#AEB8D6] pt-16 pb-12 border-t border-[#1C2B5E]/50">
      <div className="w-[min(1180px,100%-48px)] mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1C2B5E]/60">
          {/* Brand info */}
          <div className="md:col-span-6 space-y-4">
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
            <div className="flex items-center gap-2 text-xs text-[#2BB3A6] font-mono pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#2BB3A6] animate-pulse" />
              <span>{content.locationNote}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-[#F3F5F7] uppercase tracking-wider">
              {content.navigationTitle}
            </h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <a href="#nasil-calisir" className="hover:text-[#2BB3A6] transition-colors">
                  {navContent.process}
                </a>
              </li>
              <li>
                <a href="#oyunlar" className="hover:text-[#2BB3A6] transition-colors">
                  {navContent.showcase}
                </a>
              </li>
              <li>
                <a href="#neden-xapp" className="hover:text-[#2BB3A6] transition-colors">
                  {navContent.whyUs}
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-[#2BB3A6] transition-colors">
                  {navContent.about}
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-[#2BB3A6] transition-colors">
                  {navContent.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-[#F3F5F7] uppercase tracking-wider">
              {content.legalTitle}
            </h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <a href="#" className="hover:text-[#2BB3A6] transition-colors">
                  {content.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#2BB3A6] transition-colors">
                  {content.terms}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#2BB3A6] transition-colors">
                  {content.cookiePolicy}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span>© 2026 {content.rights}</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#AEB8D6] flex items-center gap-1">
              Türkiye <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" /> Özbekistan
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
