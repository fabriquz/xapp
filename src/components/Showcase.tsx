import React, { useState } from 'react';
import { TranslationContent, GameItem } from '../locales/translations';
import { Star, Download, Sparkles, Compass, BrainCircuit, Trophy, ArrowRight, ShieldCheck } from 'lucide-react';

interface ShowcaseProps {
  content: TranslationContent['showcase'];
  onSelectGame: (game: GameItem) => void;
}

export const Showcase: React.FC<ShowcaseProps> = ({ content, onSelectGame }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    Compass,
    BrainCircuit,
    Sparkles,
    Trophy,
  };

  const filteredGames = activeCategory === 'all'
    ? content.games
    : content.games.filter((g) => g.categoryKey === activeCategory);

  const categories = [
    { key: 'all', label: content.categories.all },
    { key: 'edutainment', label: content.categories.edutainment },
    { key: 'logic', label: content.categories.logic },
    { key: 'kids', label: content.categories.kids },
    { key: 'quiz', label: content.categories.quiz },
  ];

  return (
    <section id="oyunlar" className="py-24 md:py-32 bg-[#14204A] relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#2BB3A6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-[min(1180px,100%-48px)] mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2B5E] border border-[#2BB3A6]/40 text-[#2BB3A6] text-xs font-semibold tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#2BB3A6]" />
              <span>{content.badge}</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#F3F5F7]">
              {content.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#AEB8D6] max-w-xl">
              {content.subtitle}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat.key
                    ? 'bg-[#2BB3A6] text-[#14204A] shadow-lg shadow-[#2BB3A6]/20'
                    : 'bg-[#1C2B5E]/80 text-[#AEB8D6] hover:text-[#F3F5F7] hover:bg-[#1C2B5E] border border-[#1C2B5E]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGames.map((game) => {
            const IconComponent = iconMap[game.iconName] || Sparkles;
            return (
              <div
                key={game.id}
                className="group relative bg-[#1C2B5E]/40 border border-[#1C2B5E] hover:border-[#2BB3A6] rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between backdrop-blur-sm"
              >
                {/* Top Badge & Age */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#2BB3A6]/10 text-[#2BB3A6] text-xs font-bold border border-[#2BB3A6]/30">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {game.badge}
                    </span>
                    <span className="text-xs font-mono bg-[#14204A] px-2.5 py-1 rounded text-[#AEB8D6] border border-[#1C2B5E]">
                      {game.age}
                    </span>
                  </div>

                  {/* Header: Icon & Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${game.gradient} flex items-center justify-center text-white shadow-lg flex-shrink-0 group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-[#F3F5F7] group-hover:text-[#2BB3A6] transition-colors">
                        {game.title}
                      </h3>
                      <span className="text-xs font-medium text-[#2BB3A6]">
                        {game.category}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm md:text-base text-[#AEB8D6] leading-relaxed mb-6 font-normal">
                    {game.description}
                  </p>
                </div>

                {/* Footer info: Rating, Downloads & CTA */}
                <div className="pt-4 border-t border-[#1C2B5E] flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs font-medium text-[#AEB8D6]">
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold text-[#F3F5F7]">{game.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3.5 h-3.5 text-[#2BB3A6]" />
                      <span>{game.metrics}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectGame(game)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2BB3A6] hover:text-[#F3F5F7] group-hover:translate-x-1 transition-all"
                  >
                    <span>{content.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
