import React from 'react';
import { GameItem, Language } from '../locales/translations';
import { X, Star, Download, ShieldCheck, Globe, Smartphone, Check } from 'lucide-react';

interface GameModalProps {
  game: GameItem | null;
  onClose: () => void;
  lang: Language;
}

export const GameModal: React.FC<GameModalProps> = ({ game, onClose, lang }) => {
  if (!game) return null;

  const labels = {
    uz: {
      targetAge: "Mo'ljallangan yosh",
      downloads: "Yuklanishlar soni",
      rating: "Foydalanuvchi bahosi",
      localization: "Mahalliylashtirish holati",
      readyText: "O'zbek tili va to'lov tizimlariga to'liq tayyor",
      featuresTitle: "Asosiy xususiyatlar",
      platforms: "Platformalar",
      contactDev: "Ushbu o'yin bo'yicha bog'lanish",
      close: "Yopish",
    },
    tr: {
      targetAge: "Hedef Yaş Grubu",
      downloads: "İndirme Sayısı",
      rating: "Kullanıcı Puanı",
      localization: "Lokalizasyon Durumu",
      readyText: "Özbekçe dil ve ödeme sistemlerine tam uyumlu",
      featuresTitle: "Öne Çıkan Özellikler",
      platforms: "Platformlar",
      contactDev: "Bu Oyun İçin İletişime Geçin",
      close: "Kapat",
    },
    en: {
      targetAge: "Target Age",
      downloads: "Total Downloads",
      rating: "User Rating",
      localization: "Localization Status",
      readyText: "Fully adapted to Uzbek language & regional payments",
      featuresTitle: "Key Highlights",
      platforms: "Platforms",
      contactDev: "Inquire About This Game",
      close: "Close",
    },
  }[lang];

  const sampleHighlights = {
    uz: [
      "100% professional o'zbekcha ovozlashtirish va matn",
      "Payme va Click to'lovlariga to'liq integratsiya",
      "Maktab va ta'lim muassasalarida qo'llashga mos",
      "Offline va online rejimlar mavjudligi",
    ],
    tr: [
      "%100 profesyonel Özbekçe dublaj ve yerel metinler",
      "Payme ve Click yerel ödeme entegrasyonu",
      "Okul ve eğitim standartlarına tam pedagojik uyum",
      "Çevrimdışı ve çevrimiçi oynanış desteği",
    ],
    en: [
      "100% native Uzbek dubbing and localized UI texts",
      "Full integration with regional Payme & Click billing",
      "Pedagogically verified for school & family usage",
      "Seamless online and offline gameplay modes",
    ],
  }[lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click handler */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-[#14204A] border border-[#2BB3A6]/40 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 shadow-2xl p-6 sm:p-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#1C2B5E] text-[#AEB8D6] hover:text-[#F3F5F7] hover:bg-[#2BB3A6] hover:text-[#14204A] flex items-center justify-center transition-colors"
          aria-label={labels.close}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-6 pr-8">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${game.gradient} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
            <Star className="w-8 h-8 fill-white/20" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#2BB3A6]/15 text-[#2BB3A6] text-xs font-bold mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{game.badge}</span>
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F3F5F7]">
              {game.title}
            </h3>
            <span className="text-xs text-[#AEB8D6] font-medium">{game.category}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#AEB8D6] leading-relaxed mb-6 font-normal">
          {game.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-[#1C2B5E]/60 p-3.5 rounded-xl border border-[#1C2B5E]">
            <span className="block text-[11px] text-[#AEB8D6] uppercase tracking-wider">{labels.targetAge}</span>
            <span className="text-sm font-bold text-[#F3F5F7] mt-0.5 block">{game.age}</span>
          </div>

          <div className="bg-[#1C2B5E]/60 p-3.5 rounded-xl border border-[#1C2B5E]">
            <span className="block text-[11px] text-[#AEB8D6] uppercase tracking-wider">{labels.downloads}</span>
            <div className="flex items-center gap-1 text-sm font-bold text-[#2BB3A6] mt-0.5">
              <Download className="w-3.5 h-3.5" />
              <span>{game.metrics}</span>
            </div>
          </div>

          <div className="bg-[#1C2B5E]/60 p-3.5 rounded-xl border border-[#1C2B5E] col-span-2 sm:col-span-1">
            <span className="block text-[11px] text-[#AEB8D6] uppercase tracking-wider">{labels.rating}</span>
            <div className="flex items-center gap-1 text-sm font-bold text-amber-400 mt-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{game.rating} / 5.0</span>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-8">
          <h4 className="font-display font-bold text-sm text-[#F3F5F7] uppercase tracking-wider mb-3">
            {labels.featuresTitle}
          </h4>
          <div className="space-y-2">
            {sampleHighlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#AEB8D6]">
                <div className="w-4 h-4 rounded-full bg-[#2BB3A6]/20 text-[#2BB3A6] flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-[#1C2B5E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-[#AEB8D6]">
            <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-[#2BB3A6]" /> TR / UZ</span>
            <span className="flex items-center gap-1.5"><Smartphone className="w-4 h-4 text-[#2BB3A6]" /> iOS & Android</span>
          </div>

          <a
            href="#iletisim"
            onClick={onClose}
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-sm transition-colors"
          >
            {labels.contactDev}
          </a>
        </div>
      </div>
    </div>
  );
};
