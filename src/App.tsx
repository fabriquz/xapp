import { useState, useEffect } from 'react';
import { Language, translations } from './locales/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('xapp_lang');
    if (saved === 'uz' || saved === 'tr' || saved === 'en') {
      return saved;
    }
    return 'tr';
  });

  useEffect(() => {
    localStorage.setItem('xapp_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const currentTranslation = translations[lang];

  return (
    <div className="min-h-screen bg-[#14204A] text-[#F3F5F7] selection:bg-[#2BB3A6] selection:text-[#14204A] flex flex-col justify-between">
      {/* Navigation */}
      <Navbar
        currentLang={lang}
        onLanguageChange={setLang}
        content={currentTranslation.nav}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero content={currentTranslation.hero} />

        {/* Process / What we do (Oyun transferi) */}
        <Process content={currentTranslation.process} />

        {/* Contact Section (Birlikte çalışalım) */}
        <ContactSection content={currentTranslation.contact} />
      </main>

      {/* Footer */}
      <Footer
        content={currentTranslation.footer}
        navContent={currentTranslation.nav}
      />
    </div>
  );
}

export default App;
