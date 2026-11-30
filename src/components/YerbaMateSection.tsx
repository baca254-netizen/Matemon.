import React, { useState } from 'react';
import { Leaf, Flame, Sparkles, HeartPulse, Check, ArrowRight, Filter } from 'lucide-react';
import { Currency, Language, OriginCountry, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { formatPrice, TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface YerbaMateSectionProps {
  lang: Language;
  currency: Currency;
  onOpenProductModal: (product: Product) => void;
  selectedCountry?: OriginCountry | 'all';
  onSelectCountry?: (country: OriginCountry | 'all') => void;
}

export const YerbaMateSection: React.FC<YerbaMateSectionProps> = ({
  lang,
  currency,
  onOpenProductModal,
  selectedCountry: externalCountry,
  onSelectCountry,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;
  const [internalCountry, setInternalCountry] = useState<OriginCountry | 'all'>('all');
  const selectedCountry = externalCountry !== undefined ? externalCountry : internalCountry;
  const setSelectedCountry = onSelectCountry || setInternalCountry;

  const allYerbaProducts = PRODUCTS.filter((p) => p.category === 'yerba');
  const yerbaProducts = allYerbaProducts.filter((p) => {
    if (selectedCountry === 'all') return true;
    return p.originCountry === selectedCountry;
  });

  const guideCards = [
    {
      icon: Leaf,
      title: 'Orgànica amb Pal · 18m',
      desc: t('yerba.organicDesc'),
      bg: 'bg-emerald-50/70 border-emerald-200/80 text-emerald-900',
    },
    {
      icon: Flame,
      title: 'Secat Barbacuá · 24h',
      desc: t('yerba.barbacuaDesc'),
      bg: 'bg-amber-50/70 border-amber-200/80 text-amber-900',
    },
    {
      icon: Sparkles,
      title: 'Despalada PU1 · Pura Fulla',
      desc: t('yerba.despaladaDesc'),
      bg: 'bg-sky-50/70 border-sky-200/80 text-sky-900',
    },
  ];

  return (
    <section id="yerba-section" className="py-14 lg:py-20 bg-white/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t('yerba.sectionTitle')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t('yerba.sectionSubtitle')}
            </p>
          </div>
        </div>

        {/* Concise Variety Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {guideCards.map((g, idx) => {
            const Icon = g.icon;
            return (
              <div
                key={idx}
                className={`p-5 rounded-xl border ${g.bg} space-y-2 shadow-xs`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold">{g.title}</h3>
                </div>
                <p className="text-xs leading-relaxed opacity-90">{g.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Yerba Products Grid with Country Filtering */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-base font-bold text-slate-900">
              {t('nav.yerba')}
            </h3>

            {/* Country Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl border border-slate-200">
              {[
                { code: 'all', label: t('filter.all') },
                { code: 'UY', label: 'Uruguai PU1' },
                { code: 'BR', label: 'Brasil Chimarrão' },
                { code: 'PY', label: 'Paraguai Tereré' },
                { code: 'AR', label: 'Argentina Barbacuá' },
              ].map((c) => (
                <button
                  key={c.code}
                  onClick={() => setSelectedCountry(c.code as OriginCountry | 'all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer flex items-center gap-1.5 ${
                    selectedCountry === c.code
                      ? 'flag-accent-btn shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  {c.code === 'all' ? (
                    <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <CountryFlag country={c.code as OriginCountry} className="w-4 h-3 rounded-[2px]" />
                  )}
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {yerbaProducts.map((product) => {
              const installment = product.priceEur / 3;
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
                >
                  <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-800 border border-slate-200/80 shadow-xs flex items-center gap-1">
                      <Leaf className="w-3 h-3 text-emerald-600" />
                      <span>{product.originBadge[lang]}</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-1.5 py-1 rounded border border-slate-200/80 shadow-xs">
                      <CountryFlag country={product.originCountry} className="w-5 h-3.5 rounded-[2px]" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>Collita Agroecològica</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.weightGrams}g</span>
                      </div>

                      <h4 className="font-editorial text-lg font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
                        {product.name[lang]}
                      </h4>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.shortDescription[lang]}
                      </p>

                      {product.tastingNotes && (
                        <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                          <span>Intensitat: {product.tastingNotes.intensity}/5</span>
                          <span>·</span>
                          <span>Curat: {product.tastingNotes.agingMonths}m</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-xl font-bold text-slate-900 block">
                          {formatPrice(product.priceEur, currency)}
                        </span>
                        <span className="text-[10px] text-slate-500">IVA inclòs</span>
                      </div>

                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="px-4 py-2 text-xs font-semibold rounded-lg shadow-xs cursor-pointer whitespace-nowrap flag-accent-btn"
                      >
                        Personalitzar & Afegir
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
