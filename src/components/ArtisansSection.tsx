import React, { useState } from 'react';
import { MapPin, Hammer, Award, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { ARTISANS } from '../data/artisans';
import { TRANSLATIONS } from '../data/i18n';

interface ArtisansSectionProps {
  lang: Language;
  onFilterByArtisan: (artisanId: string) => void;
}

export const ArtisansSection: React.FC<ArtisansSectionProps> = ({ lang, onFilterByArtisan }) => {
  const [selectedArtisanId, setSelectedArtisanId] = useState<string>(ARTISANS[0].id);
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const currentArtisan = ARTISANS.find((a) => a.id === selectedArtisanId) || ARTISANS[0];

  return (
    <section id="artisans-section" className="py-14 lg:py-22 bg-white/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
            <Hammer className="w-4 h-4 shrink-0" />
            <span>{t('nav.artisans')}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t('artisans.sectionTitle')}
          </h2>
          <p className="text-base text-slate-600">
            {t('artisans.sectionSubtitle')}
          </p>
        </div>

        {/* Artisans Tab Selector (Tab Buttons) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ARTISANS.map((artisan) => {
            const isSelected = artisan.id === selectedArtisanId;
            return (
              <button
                key={artisan.id}
                onClick={() => setSelectedArtisanId(artisan.id)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-sky-500 bg-sky-50/60 ring-1 ring-sky-500 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {artisan.province}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 truncate">
                  {artisan.name}
                </h4>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {artisan.craftSpecialty}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Artisan Deep Dive Card */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/70 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Workshop image & documentary shot */}
            <div className="lg:col-span-5 relative aspect-4/3 lg:aspect-auto min-h-[340px]">
              <img
                src={currentArtisan.image}
                alt={currentArtisan.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent lg:hidden" />
              <div className="absolute bottom-4 left-4 right-4 text-white lg:hidden">
                <span className="text-xs uppercase tracking-wider text-sky-300 font-semibold block">
                  {currentArtisan.workshop}
                </span>
                <span className="text-lg font-bold">
                  {currentArtisan.name}
                </span>
              </div>
            </div>

            {/* Content & Provenance Details */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-1 rounded bg-sky-100 text-sky-800 text-xs font-semibold border border-sky-200">
                    {currentArtisan.badge[lang]}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    {currentArtisan.experienceYears} {t('artisans.experienceYears')}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-xs text-slate-600 font-medium">
                    {currentArtisan.location}, Província de {currentArtisan.province}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900">
                    {currentArtisan.name}
                  </h3>
                  <div className="text-sm font-medium text-slate-600 mt-1">
                    {currentArtisan.workshop}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {currentArtisan.story[lang]}
                </p>

                {/* Handcrafted techniques list */}
                <div className="pt-2 space-y-2">
                  <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider block">
                    {t('artisans.techniques')}:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {currentArtisan.techniques[lang].map((tech, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded bg-white border border-slate-200">
                        <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA to filter shop by this artisan */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Traçabilitat garantida i certificat d'origen inclòs amb la comanda.</span>
                </div>

                <button
                  onClick={() => onFilterByArtisan(currentArtisan.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg shadow-sm cursor-pointer whitespace-nowrap flag-accent-btn w-full sm:w-auto"
                >
                  <span>{t('artisans.viewCreations')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
