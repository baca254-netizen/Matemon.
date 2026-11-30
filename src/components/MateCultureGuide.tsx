import React from 'react';
import { BookOpen, Droplets, Compass, Thermometer, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface MateCultureGuideProps {
  lang: Language;
}

export const MateCultureGuide: React.FC<MateCultureGuideProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const steps = [
    {
      icon: Droplets,
      step: '1',
      title: t('guide.step1.title'),
      desc: t('guide.step1.desc'),
    },
    {
      icon: Compass,
      step: '2',
      title: t('guide.step2.title'),
      desc: t('guide.step2.desc'),
    },
    {
      icon: Sparkles,
      step: '3',
      title: t('guide.step3.title'),
      desc: t('guide.step3.desc'),
    },
    {
      icon: Thermometer,
      step: '4',
      title: t('guide.step4.title'),
      desc: t('guide.step4.desc'),
    },
  ];

  return (
    <section id="guide-section" className="py-14 lg:py-22 bg-slate-50/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Guia Mestra de Tradició</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t('guide.title')}
          </h2>
          <p className="text-base text-slate-600">
            Un mate de carabassa autèntica millora amb cada ús. Segueix aquests quatre passos per aprendre l'art de cebar com a la Pampa i a la vora del Riu de la Plata.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4 hover:border-sky-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    PAS 0{s.step}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">{s.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
