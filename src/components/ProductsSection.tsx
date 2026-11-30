import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Plus, Check, Sparkles, MapPin, Globe, Leaf, Compass, MoreHorizontal, X, CreditCard, Box } from 'lucide-react';
import { Currency, Language, OriginCountry, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ARTISANS } from '../data/artisans';
import { formatPrice, TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface ProductsSectionProps {
  lang: Language;
  currency: Currency;
  onOpenProductModal: (product: Product) => void;
  selectedArtisanFilter: string | null;
  onClearArtisanFilter: () => void;
  selectedCountryFilter: OriginCountry | null;
  onSelectCountryFilter: (country: OriginCountry | null) => void;
  activeCategoryTab?: 'all' | 'mates' | 'yerba';
  onCategoryTabChange?: (tab: 'all' | 'mates' | 'yerba') => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  lang,
  currency,
  onOpenProductModal,
  selectedArtisanFilter,
  onClearArtisanFilter,
  selectedCountryFilter,
  onSelectCountryFilter,
  activeCategoryTab,
  onCategoryTabChange,
}) => {
  const [internalTab, setInternalTab] = useState<'all' | 'mates' | 'yerba'>('all');
  const [activeQuickCardId, setActiveQuickCardId] = useState<string | null>(null);
  const activeTab = activeCategoryTab !== undefined ? activeCategoryTab : internalTab;
  const setTab = onCategoryTabChange || setInternalTab;

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const artisanFilterObj = selectedArtisanFilter
    ? ARTISANS.find((a) => a.id === selectedArtisanFilter)
    : null;

  // Filter products by tab, country, and artisan
  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedArtisanFilter && p.artisanId !== selectedArtisanFilter) {
      return false;
    }
    if (selectedCountryFilter && p.originCountry !== selectedCountryFilter) {
      return false;
    }
    if (activeTab === 'mates') return p.category === 'mate';
    if (activeTab === 'yerba') return p.category === 'yerba';
    return true;
  });

  const countriesList: {
    code: OriginCountry;
    label: string;
    tagline: Record<Language, string>;
  }[] = [
    {
      code: 'UY',
      label: 'Uruguai',
      tagline: {
        ca: 'Pura Fulla PU1 sense pal & Mates Torpedo',
        es: 'Pura Hoja PU1 sin palo & Mates Torpedo',
        en: 'PU1 Pure Leaf unstemmed & Torpedo Mates',
        fr: 'Pure Feuille PU1 sans tige & Matés Torpille',
        pt: 'Pura Folha PU1 sem palito & Cuias Torpedo',
      },
    },
    {
      code: 'BR',
      label: 'Brasil (Brasuca)',
      tagline: {
        ca: 'Erva-Mate Chimarrão verda fresca & Cuias de Porongo',
        es: 'Erva-Mate Chimarrão verde fresca & Cuias de Porongo',
        en: 'Fresh Emerald Chimarrão Erva & Porongo Cuias',
        fr: 'Erva-Maté Chimarrão vert émeraude & Cuias Porongo',
        pt: 'Erva-Mate Chimarrão verde nova & Cuias Gaúchas',
      },
    },
    {
      code: 'PY',
      label: 'Paraguai',
      tagline: {
        ca: 'Bressol del Tereré amb aigua glaçada & menta silvestre',
        es: 'Cuna del Tereré con agua helada & menta silvestre',
        en: 'Guaraní Tereré ice-cold steep with wild herbs',
        fr: 'Berceau du Tereré glacé & menthe sauvage',
        pt: 'Berço do Tereré com água trincando de gelada e menta',
      },
    },
    {
      code: 'AR',
      label: 'Argentina',
      tagline: {
        ca: 'Mates Imperials en Alpaca & Secat Barbacuá a llenya',
        es: 'Mates Imperiales en Alpaca & Secado Barbacuá a leña',
        en: 'Imperial Alpaca Mates & 24h Barbacuá Smoke Drying',
        fr: 'Matés Impériaux Maillechort & Séchage Barbacuá',
        pt: 'Cuias Imperiais em Alpaca & Barbacuá Defumado a Lenha',
      },
    },
  ];

  const currentCountryObj = countriesList.find((c) => c.code === selectedCountryFilter);

  return (
    <section id="catalog" className="py-14 lg:py-22 bg-slate-50/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t('catalog.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t('catalog.subtitle')}
            </p>
          </div>

          {/* Interactive filter segmented buttons (Category) */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-lg shrink-0">
            <button
              onClick={() => setTab('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('filter.all')}
            </button>
            <button
              onClick={() => setTab('mates')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'mates'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('filter.mates')}
            </button>
            <button
              onClick={() => setTab('yerba')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'yerba'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('filter.yerba')}
            </button>
          </div>
        </div>

        {/* Secondary Country Filter Buttons (Change Page Flag Palette) */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60">
          <span className="text-xs text-slate-600 font-semibold mr-1 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 flag-accent-text" />
            <span>País d'origen:</span>
          </span>

          <button
            onClick={() => onSelectCountryFilter(null)}
            className={`px-3 py-1.5 text-xs rounded-lg cursor-pointer ${
              selectedCountryFilter === null
                ? 'flag-accent-btn font-semibold shadow-xs'
                : 'bg-white/90 text-slate-700 hover:bg-white border border-slate-200'
            }`}
          >
            Tots els Països
          </button>

          {countriesList.map((c) => (
            <button
              key={c.code}
              onClick={() => onSelectCountryFilter(c.code)}
              className={`px-3 py-1.5 text-xs rounded-lg cursor-pointer flex items-center gap-2 ${
                selectedCountryFilter === c.code
                  ? 'flag-accent-btn font-semibold shadow-xs'
                  : 'bg-white/90 text-slate-700 hover:bg-white border border-slate-200'
              }`}
            >
              <CountryFlag country={c.code} />
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Country Terroir Spotlight Banner */}
        {currentCountryObj && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-sky-50 via-white to-amber-50/50 border border-sky-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <CountryFlag country={currentCountryObj.code} className="w-9 h-6 rounded shadow-xs shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    Terroir de {currentCountryObj.label}
                  </h4>
                  <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                    Selecció Autèntica
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  {currentCountryObj.tagline[lang]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setTab('yerba')}
                className="px-3 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg cursor-pointer"
              >
                Només Yerba {currentCountryObj.label}
              </button>
              <button
                onClick={() => onSelectCountryFilter(null)}
                className="text-xs text-slate-400 hover:text-slate-700 underline cursor-pointer"
              >
                Veure tot
              </button>
            </div>
          </div>
        )}

        {/* Active Artisan Filter notification */}
        {artisanFilterObj && (
          <div className="p-3 bg-sky-50 border border-sky-200 rounded-lg flex items-center justify-between text-xs text-sky-900 animate-in fade-in">
            <span>
              Mostrant peces creades per: <strong>{artisanFilterObj.name}</strong> ({artisanFilterObj.location}, {artisanFilterObj.province})
            </span>
            <button
              onClick={onClearArtisanFilter}
              className="font-semibold text-sky-700 hover:text-sky-900 underline cursor-pointer"
            >
              Netejar filtre
            </button>
          </div>
        )}

        {/* Products 3-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const artisan = ARTISANS.find((a) => a.id === product.artisanId);
            const installment3 = product.priceEur / 3;

            return (
              <div
                key={product.id}
                className="group bg-white/95 rounded-xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Product Image Area */}
                <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Origin badge on top left */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-semibold text-slate-800 border border-slate-200/80 shadow-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-sky-600" />
                    <span>{product.originBadge[lang]}</span>
                  </div>

                  {/* Top right: Country flag SVG + 3-dots Quick Menu */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                    <span className="bg-white/95 backdrop-blur-xs px-1.5 py-1 rounded shadow-xs border border-slate-200 flex items-center justify-center">
                      <CountryFlag country={product.originCountry} className="w-5 h-3.5 rounded-[2px]" />
                    </span>

                    {/* 3 Puntitos Card Quick Action Button */}
                    <div className="relative">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveQuickCardId(activeQuickCardId === product.id ? null : product.id);
                        }}
                        aria-label="Opcions ràpides (3 puntets)"
                        className="p-1.5 rounded-lg bg-white/95 hover:bg-white text-slate-700 shadow-xs border border-slate-200 cursor-pointer flex items-center justify-center transition-all duration-200"
                      >
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </motion.button>

                      {/* Animated Popover on 3-Dots Click with smooth fluid ease */}
                      <AnimatePresence>
                        {activeQuickCardId === product.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: -4 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: -3 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute right-0 mt-2 w-56 bg-white/98 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 p-2 z-30 space-y-1 text-slate-800 text-left"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center justify-between pb-1.5 px-2 border-b border-slate-100">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Accions Ràpides
                              </span>
                              <button
                                onClick={() => setActiveQuickCardId(null)}
                                className="text-slate-400 hover:text-slate-700 p-0.5"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => {
                                setActiveQuickCardId(null);
                                onOpenProductModal(product);
                              }}
                              className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-sky-50 text-slate-700 hover:text-sky-800 flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-sky-600" />
                              <span>Personalitzar & Detalls</span>
                            </button>

                            <button
                              onClick={() => {
                                setActiveQuickCardId(null);
                                onOpenProductModal(product);
                              }}
                              className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Finançar en 3 quotes 0%</span>
                            </button>

                            {product.category === 'mate' && (
                              <button
                                onClick={() => {
                                  setActiveQuickCardId(null);
                                  const el = document.getElementById('custom-studio');
                                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-amber-50 text-slate-700 hover:text-amber-800 flex items-center gap-2 transition-colors cursor-pointer"
                              >
                                <Box className="w-3.5 h-3.5 text-amber-600" />
                                <span>Modelar en Visor 3D</span>
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Direct Customize Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <button
                      onClick={() => onOpenProductModal(product)}
                      className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white/95 backdrop-blur-md rounded-lg shadow-md hover:bg-white transition-all transform scale-95 group-hover:scale-100 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('card.viewDetail')}</span>
                    </button>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Metadata line without pill enclosures */}
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{product.category === 'mate' ? 'Mate Artesanal' : 'Yerba Mate Real'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <CountryFlag country={product.originCountry} className="w-4 h-3 rounded-[1px]" />
                        <span>
                          {product.originCountry === 'AR' && 'Argentina'}
                          {product.originCountry === 'UY' && 'Uruguai'}
                          {product.originCountry === 'BR' && 'Brasil'}
                          {product.originCountry === 'PY' && 'Paraguai'}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-slate-900 leading-snug group-hover:text-sky-700 transition-colors">
                      {product.name[lang]}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.shortDescription[lang]}
                    </p>
                  </div>

                  {/* Pricing and Installment Simulator preview */}
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-xl font-bold text-slate-900">
                          {formatPrice(product.priceEur, currency)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-500 block">
                          {t('card.fromInstallment')}
                        </span>
                        <span className="font-mono text-xs font-bold text-sky-700">
                          {formatPrice(installment3, currency)}/mes
                        </span>
                        <span className="text-[10px] text-emerald-600 block font-medium">
                          en 3 quotes (0% TAE)
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="w-full py-2 px-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors text-center cursor-pointer"
                      >
                        Personalitzar
                      </button>
                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="w-full py-2 px-2 text-xs font-semibold rounded-lg text-center cursor-pointer flag-accent-btn"
                      >
                        {t('card.quickAdd')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
