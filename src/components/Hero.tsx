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
      className="relative overflow-hidden border-b border-slate-200/70 bg-white/45 backdrop-blur-[3px] pt-10 pb-14 lg:pt-20 lg:pb-24 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean, concise headline + 1-sentence subtitle + 2 CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <h1 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.12] [text-wrap:balance]">
              {t('hero.title')}
            </h1>

            <p className="text-sm sm:text-lg text-slate-700 leading-relaxed max-w-xl font-medium">
              {t('hero.description')}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onOpenCustomizer}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Hammer className="w-4 h-4 text-slate-950" />
                <span>{t('hero.cta.custom')}</span>
              </button>

              <button
                onClick={onExploreMates}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg shadow-sm cursor-pointer whitespace-nowrap flag-accent-btn"
              >
                <span>{t('hero.cta.mates')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Hero Showcase Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-white/80 shadow-2xl">
              <img
                src="/src/assets/images/hero_mate_argentino_1793815551419.jpg"
                alt="Matemon Imperial Silver Mate"
                referrerPolicy="no-referrer"
                className="w-full h-[260px] sm:h-[380px] lg:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
