import React, { useState, useEffect } from 'react';
import { Language, TranslationContent } from '../locales/translations';
import { Globe, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  content: TranslationContent['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, onLanguageChange, content }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'uz', label: "O'zbekcha", flag: '🇺🇿' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  const currentLanguageObj = languages.find((l) => l.code === currentLang) || languages[0];

  const navLinks = [
    { href: '#nasil-calisir', label: content.process },
    { href: '#iletisim', label: content.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#14204A]/90 backdrop-blur-md border-b border-[#1C2B5E] py-3 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="w-[min(1180px,100%-48px)] mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="font-display font-black text-2xl md:text-3xl tracking-tight text-[#F3F5F7] group flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2BB3A6]"
          aria-label="xapp home"
        >
          <span className="text-[#2BB3A6] transition-transform duration-300 group-hover:scale-110 inline-block">
            x
          </span>
          <span>app</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#AEB8D6]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F3F5F7] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#2BB3A6] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action: Language Switcher & CTA */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#1C2B5E]/80 hover:bg-[#1C2B5E] text-xs font-semibold text-[#F3F5F7] border border-[#2BB3A6]/30 transition-colors"
              aria-label="Select language"
            >
              <Globe className="w-3.5 h-3.5 text-[#2BB3A6]" />
              <span>{currentLanguageObj.flag}</span>
              <span className="uppercase">{currentLanguageObj.code}</span>
            </button>

            {langMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setLangMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-36 bg-[#1C2B5E] border border-[#2BB3A6]/40 rounded shadow-xl py-1 z-20 overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                        currentLang === lang.code
                          ? 'bg-[#2BB3A6] text-[#14204A] font-bold'
                          : 'text-[#F3F5F7] hover:bg-[#14204A]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Direct CTA */}
          <a
            href="#iletisim"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-xs md:text-sm px-4 py-2 rounded transition-all transform hover:-translate-y-0.5 shadow-md shadow-[#2BB3A6]/10"
          >
            <span>{content.ctaButton}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#F3F5F7] hover:text-[#2BB3A6] focus:outline-none md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#14204A] border-b border-[#1C2B5E] px-6 py-6 animate-fadeIn">
          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#AEB8D6] hover:text-[#2BB3A6] transition-colors py-2 border-b border-[#1C2B5E]/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#iletisim"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-sm py-3 rounded transition-colors"
          >
            {content.ctaButton}
          </a>
        </div>
      )}
    </header>
  );
};
