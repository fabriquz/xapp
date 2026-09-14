import React from 'react';
import { TranslationContent } from '../locales/translations';
import { Sparkles, ArrowRight, Activity, Zap, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  content: TranslationContent['hero'];
}

export const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2BB3A6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#3557C8]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-[min(1180px,100%-48px)] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2B5E]/80 border border-[#2BB3A6]/40 text-[#2BB3A6] text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#2BB3A6] animate-pulse" />
              <span>{content.badge}</span>
            </div>

            {/* Main Headline with responsive font-display */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-[#F3F5F7]">
              {content.titleLine1}
              <span className="block text-[#AEB8D6] mt-2 sm:mt-3">{content.titleLine2}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-[#AEB8D6] max-w-2xl font-normal leading-relaxed">
              {content.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#iletisim"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#2BB3A6] hover:bg-[#F3F5F7] text-[#14204A] font-bold text-base px-8 py-4 rounded transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-[#2BB3A6]/20"
              >
                <span>{content.ctaContact}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#nasil-calisir"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded border border-[#AEB8D6]/40 hover:border-[#F3F5F7] text-[#F3F5F7] hover:bg-[#1C2B5E]/40 font-semibold text-base transition-colors"
              >
                <span>{content.ctaExplore}</span>
              </a>
            </div>

            {/* Micro Trust Indicators */}
            <div className="mt-10 pt-6 border-t border-[#1C2B5E]/60 flex flex-wrap items-center gap-6 text-xs text-[#AEB8D6]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2BB3A6]" />
                <span>To'liq huquqiy va monetizatsiya tayyorgarligi</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#2BB3A6]" />
                <span>Tezkor integratsiya & ASO</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Animated SVG Mark */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-square bg-[#1C2B5E]/40 rounded-2xl border border-[#2BB3A6]/20 p-6 md:p-8 backdrop-blur-md shadow-2xl flex flex-col justify-between group hover:border-[#2BB3A6]/50 transition-all duration-500">
              {/* Top status indicator */}
              <div className="flex items-center justify-between text-xs text-[#AEB8D6] mb-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2BB3A6] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2BB3A6]"></span>
                  </span>
                  <span className="font-mono uppercase tracking-wider">{content.transferLabel}</span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[11px] text-[#2BB3A6] bg-[#14204A] px-2 py-0.5 rounded border border-[#2BB3A6]/20">
                  <Activity className="w-3 h-3 animate-pulse" />
                  <span>LIVE FLOW</span>
                </div>
              </div>

              {/* The Canonical xapp Visual Mark with SVG Animated Route */}
              <div className="relative my-auto w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="Turkey to Uzbekistan transfer animation"
                >
                  <defs>
                    <linearGradient id="turquoiseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2BB3A6" />
                      <stop offset="100%" stopColor="#43D3C5" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Base geometric line */}
                  <line
                    className="stroke-dash-b"
                    x1="345"
                    y1="55"
                    x2="55"
                    y2="345"
                    fill="none"
                    stroke="#1C2B5E"
                    strokeWidth="54"
                    strokeLinecap="round"
                  />

                  {/* Active Transfer Track */}
                  <path
                    id="route-path"
                    className="stroke-dash-a"
                    d="M55 55 L345 345"
                    fill="none"
                    stroke="url(#turquoiseGradient)"
                    strokeWidth="54"
                    strokeLinecap="round"
                  />

                  {/* Inner Track Accent */}
                  <line
                    x1="55"
                    y1="55"
                    x2="345"
                    y2="345"
                    fill="none"
                    stroke="#14204A"
                    strokeWidth="10"
                    strokeDasharray="12 12"
                    opacity="0.6"
                  />

                  {/* Pulsing Traveler Particle */}
                  <circle
                    className="traveller-appear"
                    r="12"
                    fill="#F3F5F7"
                    filter="url(#glow)"
                  >
                    <animateMotion
                      dur="3s"
                      begin="1.7s"
                      repeatCount="indefinite"
                      path="M55 55 L345 345"
                    />
                  </circle>

                  {/* Location Text: Origin / World */}
                  <g className="transition-transform group-hover:scale-105 duration-300">
                    <rect x="18" y="10" width="120" height="32" rx="6" fill="#14204A" stroke="#2BB3A6" strokeWidth="1.5" opacity="0.9" />
                    <circle cx="34" cy="26" r="4" fill="#2BB3A6" />
                    <text
                      x="48"
                      y="31"
                      fill="#F3F5F7"
                      fontFamily="Unbounded, sans-serif"
                      fontWeight="700"
                      fontSize="13"
                    >
                      {content.originName}
                    </text>
                  </g>

                  {/* Location Text: Destination / Uzbekistan */}
                  <g className="transition-transform group-hover:scale-105 duration-300">
                    <rect x="238" y="358" width="144" height="32" rx="6" fill="#14204A" stroke="#2BB3A6" strokeWidth="1.5" opacity="0.9" />
                    <circle cx="254" cy="374" r="4" fill="#2BB3A6" />
                    <text
                      x="268"
                      y="379"
                      fill="#F3F5F7"
                      fontFamily="Unbounded, sans-serif"
                      fontWeight="700"
                      fontSize="13"
                    >
                      {content.destinationName}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Bottom Card Summary */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#1C2B5E]/80 text-center">
                <div className="bg-[#14204A]/70 p-2.5 rounded border border-[#1C2B5E]">
                  <span className="block text-[11px] text-[#AEB8D6]">{content.turkeyTag}</span>
                  <span className="font-bold text-xs text-[#2BB3A6] mt-0.5 block">{content.originHub}</span>
                </div>
                <div className="bg-[#14204A]/70 p-2.5 rounded border border-[#1C2B5E]">
                  <span className="block text-[11px] text-[#AEB8D6]">{content.uzbekistanTag}</span>
                  <span className="font-bold text-xs text-[#2BB3A6] mt-0.5 block">{content.uzbekistanHub}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Stats Strip */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#1C2B5E]/30 p-6 md:p-8 rounded-2xl border border-[#1C2B5E]/70 backdrop-blur-sm">
          <div className="flex flex-col border-b md:border-b-0 md:border-r border-[#1C2B5E]/80 pb-4 md:pb-0 md:pr-6">
            <span className="font-display font-black text-3xl md:text-4xl text-[#2BB3A6]">
              {content.stats.marketReach.value}
            </span>
            <span className="text-sm text-[#AEB8D6] mt-1 font-medium">
              {content.stats.marketReach.label}
            </span>
          </div>

          <div className="flex flex-col border-b md:border-b-0 md:border-r border-[#1C2B5E]/80 pb-4 md:pb-0 md:px-6">
            <span className="font-display font-black text-3xl md:text-4xl text-[#F3F5F7]">
              {content.stats.localization.value}
            </span>
            <span className="text-sm text-[#AEB8D6] mt-1 font-medium">
              {content.stats.localization.label}
            </span>
          </div>

          <div className="flex flex-col md:pl-6">
            <span className="font-display font-black text-3xl md:text-4xl text-[#2BB3A6]">
              {content.stats.speed.value}
            </span>
            <span className="text-sm text-[#AEB8D6] mt-1 font-medium">
              {content.stats.speed.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
