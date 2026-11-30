import React from 'react';
import { ArrowRight, Compass, Globe2, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface AboutSectionProps {
  lang: Language;
  onNavigateSection: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang, onNavigateSection }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const stats = [
    { value: t('about.stat1Value'), label: t('about.stat1Label'), icon: Globe2 },
    { value: t('about.stat2Value'), label: t('about.stat2Label'), icon: ShieldCheck },
    { value: t('about.stat3Value'), label: t('about.stat3Label'), icon: Compass },
  ];

  return (
    <section
      id="about-section"
      className="py-14 lg:py-22 bg-white/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Story Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-900/5">
              <img
                src="/src/assets/images/artesano_mate_taller_1793815554132.jpg"
                alt="Taller artesà Matemon.cat"
                referrerPolicy="no-referrer"
                className="w-full h-[280px] sm:h-[360px] object-cover"
              />
              <div className="p-4 bg-white/92 backdrop-blur-md border-t border-slate-200/80 flex items-center gap-3">
                <img
                  src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                  alt="Matemon.cat"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 block">
                    Matemon.cat Atelier Internacional
                  </span>
                  <span className="text-[11px] text-slate-600 block truncate">
                    Barcelona (.cat) · Buenos Aires · Montevideo · Curitiba · Asunción
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
                <Compass className="w-4 h-4 shrink-0" />
                <span>{t('about.badge')}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                {t('about.title')}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                {t('about.subtitle')}
              </p>
            </div>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>

            {/* Clean Metrics Strip (Responsive Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {stats.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/90 border border-slate-200/90 shadow-2xs flex items-center sm:block gap-3"
                  >
                    <Icon className="w-4 h-4 flag-accent-text shrink-0 sm:mb-1.5" />
                    <div>
                      <span className="font-mono text-lg font-bold text-slate-900 block">
                        {st.value}
                      </span>
                      <span className="text-xs text-slate-600 block">{st.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <button
                onClick={() => onNavigateSection('artisans-section')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-lg shadow-sm cursor-pointer flag-accent-btn w-full sm:w-auto"
              >
                <span>{t('about.ctaExplore')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
