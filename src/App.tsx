import { useState, useEffect } from 'react';
import { Language, translations, GameItem } from './locales/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Showcase } from './components/Showcase';
import { WhyUs } from './components/WhyUs';
import { About } from './components/About';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GameModal } from './components/GameModal';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('xapp_lang');
    if (saved === 'uz' || saved === 'tr' || saved === 'en') {
      return saved;
    }
    return 'tr';
  });

  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);

  useEffect(() => {
    localStorage.setItem('xapp_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const currentTranslation = translations[lang];

  return (
    <div className="min-h-screen bg-[#14204A] text-[#F3F5F7] selection:bg-[#2BB3A6] selection:text-[#14204A]">
      {/* Navigation */}
      <Navbar
        currentLang={lang}
        onLanguageChange={setLang}
        content={currentTranslation.nav}
      />

      <main>
        {/* Hero Section */}
        <Hero content={currentTranslation.hero} />

        {/* Process / How It Works */}
        <Process content={currentTranslation.process} />

        {/* Showcase / Featured Games */}
        <Showcase
          content={currentTranslation.showcase}
          onSelectGame={setSelectedGame}
        />

        {/* Why Choose Us */}
        <WhyUs content={currentTranslation.whyUs} />

        {/* About Company */}
        <About content={currentTranslation.about} />

        {/* FAQ Section */}
        <FaqSection content={currentTranslation.faq} />

        {/* Contact & Game Submission Form */}
        <ContactSection content={currentTranslation.contact} />
      </main>

      {/* Footer */}
      <Footer
        content={currentTranslation.footer}
        navContent={currentTranslation.nav}
      />

      {/* Interactive Game Detail Modal */}
      <GameModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
        lang={lang}
      />
    </div>
  );
}

export default App;
