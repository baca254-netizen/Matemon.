import React from 'react';
import { ArrowRight, Hammer } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface HeroProps {
  lang: Language;
  onExploreMates: () => void;
  onOpenCustomizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onExploreMates,
  onOpenCustomizer,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#FFFCF7]/15 pt-8 pb-12 lg:pt-14 lg:pb-16 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Atmospheric Editorial Panel Floating Over Argentine Patagonia Vista */}
          <div className="lg:col-span-7 bg-[#23201B]/72 backdrop-blur-md border border-[#FFFCF7]/20 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl space-y-5 text-[#FFFCF7]">
            {/* Prominent Larger Logo + Explicit Brand Slogan */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFFCF7] p-2 shadow-lg shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                  alt="Matemon.cat Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FFFCF7] block">
                  Matemon.cat
                </span>
                <p className="text-sm sm:text-base font-semibold text-[#AFD5AA] tracking-tight">
                  «Una pasión que no tiene fronteras»
                </p>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFCF7] tracking-tight leading-[1.1] [text-wrap:balance]">
              {t('hero.title')}
            </h1>

            <p className="text-sm sm:text-base text-[#FFFCF7]/85 leading-relaxed max-w-xl font-normal">
              {t('hero.description')}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onOpenCustomizer}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg shadow-md cursor-pointer whitespace-nowrap flag-accent-btn border border-[#FFFCF7]/20"
              >
                <Hammer className="w-4 h-4" />
                <span>{t('hero.cta.custom')}</span>
              </button>

              <button
                onClick={onExploreMates}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#2D2821] bg-[#AFD5AA] hover:bg-[#FFFCF7] rounded-lg shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>{t('hero.cta.mates')}</span>
                <ArrowRight className="w-4 h-4 text-[#2D2821]" />
              </button>
            </div>
          </div>

          {/* Right Framed Argentine Craft Highlight Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#23201B] border border-[#FFFCF7]/25 shadow-2xl">
              <img
                src="/src/assets/images/ronda_mate_tradicion_1796235266367.jpg"
                alt="Ronda de mate amb paisatge argentí al fons"
                referrerPolicy="no-referrer"
                className="w-full h-[240px] sm:h-[310px] lg:h-[360px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#23201B]/90 via-[#23201B]/45 to-transparent text-[#FFFCF7]">
                <p className="text-xs font-medium text-[#AFD5AA]">
                  Argentina · Uruguai · Brasil · Paraguai
                </p>
                <p className="font-display text-sm sm:text-base font-bold mt-0.5">
                  Orfebreria criolla i collites d’origen directe
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
