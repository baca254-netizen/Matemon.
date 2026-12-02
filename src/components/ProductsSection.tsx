import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, MapPin, Globe, MoreHorizontal, X, CreditCard, Box } from 'lucide-react';
import { Currency, Language, OriginCountry, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ARTISANS } from '../data/artisans';
import { formatPrice, TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface ProductsSectionProps {
  lang: Language;
  currency: Currency;
  onOpenProductModal: (product: Product) => void;
  onOpenStudio?: () => void;
  selectedArtisanFilter: string | null;
  onClearArtisanFilter: () => void;
  selectedCountryFilter: OriginCountry | null;
  onSelectCountryFilter: (country: OriginCountry | null) => void;
  activeCategoryTab?: 'all' | 'mates' | 'yerba' | 'accessories';
  onCategoryTabChange?: (tab: 'all' | 'mates' | 'yerba' | 'accessories') => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  lang,
  currency,
  onOpenProductModal,
  onOpenStudio,
  selectedArtisanFilter,
  onClearArtisanFilter,
  selectedCountryFilter,
  onSelectCountryFilter,
  activeCategoryTab,
  onCategoryTabChange,
}) => {
  const [internalTab, setInternalTab] = useState<'all' | 'mates' | 'yerba' | 'accessories'>('all');
  const [activeQuickCardId, setActiveQuickCardId] = useState<string | null>(null);

  const activeTab = activeCategoryTab !== undefined ? activeCategoryTab : internalTab;
  const setTab = onCategoryTabChange || setInternalTab;

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const artisanFilterObj = selectedArtisanFilter
    ? ARTISANS.find((a) => a.id === selectedArtisanFilter)
    : null;

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedArtisanFilter && p.artisanId !== selectedArtisanFilter) {
      return false;
    }
    if (selectedCountryFilter && p.originCountry !== selectedCountryFilter) {
      return false;
    }
    if (activeTab === 'mates') return p.category === 'mate';
    if (activeTab === 'yerba') return p.category === 'yerba';
    if (activeTab === 'accessories') return p.category === 'accessory';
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
        ca: 'Pura Fulla PU1, Termos & Mates Torpedo',
        es: 'Pura Hoja PU1, Termos & Mates Torpedo',
        en: 'PU1 Pure Leaf, Thermos & Torpedo Mates',
        fr: 'Pure Feuille PU1, Thermos & Matés Torpille',
        pt: 'Pura Folha PU1, Térmicas & Cuias Torpedo',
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
        ca: 'Bressol del Tereré amb aigua glaçada & Guampas artesanals',
        es: 'Cuna del Tereré con agua helada & Guampas artesanales',
        en: 'Guaraní Tereré ice-cold steep & Handcrafted Guampas',
        fr: 'Berceau du Tereré glacé & Guampas artisanales',
        pt: 'Berço do Tereré com água trincando de gelada & Guampas',
      },
    },
    {
      code: 'AR',
      label: 'Argentina',
      tagline: {
        ca: 'Mates Imperials, Cuir Cru a Tiento, Algarrobo & Barbacuá',
        es: 'Mates Imperiales, Cuero Crudo a Tiento, Algarrobo & Barbacuá',
        en: 'Imperial Alpaca, Rawhide Tiento, Algarrobo & Barbacuá',
        fr: 'Matés Impériaux, Cuir Cru Tiento, Algarrobo & Barbacuá',
        pt: 'Cuias Imperiais, Couro Cru Tiento, Algarrobo & Barbacuá',
      },
    },
  ];

  const currentCountryObj = countriesList.find((c) => c.code === selectedCountryFilter);

  const accessoriesLabel: Record<Language, string> = {
    ca: 'Bombilles & Termos',
    es: 'Bombillas & Termos',
    en: 'Bombillas & Thermos',
    fr: 'Bombillas & Thermos',
    pt: 'Bombas & Térmicas',
  };

  return (
    <section
      id="catalog"
      className="py-10 lg:py-14 bg-[#FFFCF7]/84 backdrop-blur-md border-b border-[#5C5346]/15 transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-semibold text-[#5C5346] block">
              {filteredProducts.length} peces disponibles · Artesania certificada
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2D2821] tracking-tight [text-wrap:balance]">
              {t('catalog.title')}
            </h2>
            <p className="text-sm text-[#5C5346]">
              {t('catalog.subtitle')}
            </p>
          </div>

          {/* Interactive filter segmented buttons (Category) */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#AFD5AA]/25 border border-[#5C5346]/15 rounded-lg shrink-0">
            <button
              onClick={() => setTab('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              {t('filter.all')}
            </button>
            <button
              onClick={() => setTab('mates')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'mates'
                  ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              {t('filter.mates')}
            </button>
            <button
              onClick={() => setTab('yerba')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'yerba'
                  ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              {t('filter.yerba')}
            </button>
            <button
              onClick={() => setTab('accessories')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'accessories'
                  ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              {accessoriesLabel[lang]}
            </button>
          </div>
        </div>

        {/* Secondary Country Filter Buttons (Change Page Flag Palette) */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#5C5346]/15">
          <span className="text-xs text-[#5C5346] font-semibold mr-1 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 flag-accent-text" />
            <span>País d'origen:</span>
          </span>

          <button
            onClick={() => onSelectCountryFilter(null)}
            className={`px-3 py-1.5 text-xs rounded-lg cursor-pointer ${
              selectedCountryFilter === null
                ? 'flag-accent-btn font-semibold shadow-xs'
                : 'bg-[#FFFCF7] text-[#5C5346] hover:bg-[#AFD5AA]/25 border border-[#5C5346]/20'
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
                  : 'bg-[#FFFCF7] text-[#5C5346] hover:bg-[#AFD5AA]/25 border border-[#5C5346]/20'
              }`}
            >
              <CountryFlag country={c.code} />
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Country Terroir Spotlight Banner */}
        {currentCountryObj && (
          <div className="p-3.5 rounded-xl bg-[#AFD5AA]/25 border border-[#5C5346]/20 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CountryFlag country={currentCountryObj.code} className="w-9 h-6 rounded shadow-xs shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-[#2D2821]">
                    Terroir de {currentCountryObj.label}
                  </h4>
                  <span className="text-[10px] font-bold text-[#2D2821] bg-[#AFD5AA]/60 px-2 py-0.5 rounded">
                    Selecció Autèntica
                  </span>
                </div>
                <p className="text-xs text-[#5C5346] mt-0.5">
                  {currentCountryObj.tagline[lang]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setTab('yerba')}
                className="px-3 py-1 text-xs font-semibold text-[#2D2821] bg-[#FFFCF7] hover:bg-[#AFD5AA]/50 border border-[#5C5346]/20 rounded-lg cursor-pointer"
              >
                Només Yerba {currentCountryObj.label}
              </button>
              <button
                onClick={() => onSelectCountryFilter(null)}
                className="text-xs text-[#5C5346] hover:text-[#2D2821] underline cursor-pointer"
              >
                Veure tot
              </button>
            </div>
          </div>
        )}

        {/* Active Artisan Filter notification */}
        {artisanFilterObj && (
          <div className="p-3 bg-[#AFD5AA]/30 border border-[#5C5346]/20 rounded-lg flex items-center justify-between text-xs text-[#2D2821]">
            <span>
              Mostrant peces creades per: <strong>{artisanFilterObj.name}</strong> ({artisanFilterObj.location}, {artisanFilterObj.province})
            </span>
            <button
              onClick={onClearArtisanFilter}
              className="font-semibold flag-accent-text hover:opacity-80 underline cursor-pointer"
            >
              Netejar filtre
            </button>
          </div>
        )}

        {/* Products 3-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const installment3 = product.priceEur / 3;

            return (
              <div
                key={product.id}
                className="group bg-[#FFFCF7] rounded-xl border border-[#5C5346]/15 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Product Image Area */}
                <div className="relative aspect-4/3 bg-[#F4F1EA] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Origin badge on top left */}
                  <div className="absolute top-3 left-3 bg-[#FFFCF7]/95 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-semibold text-[#2D2821] border border-[#5C5346]/15 shadow-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3 flag-accent-text" />
                    <span>{product.originBadge[lang]}</span>
                  </div>

                  {/* Top right: Country flag SVG + 3-dots Quick Menu */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                    <span className="bg-[#FFFCF7]/95 backdrop-blur-xs px-1.5 py-1 rounded shadow-xs border border-[#5C5346]/15 flex items-center justify-center">
                      <CountryFlag country={product.originCountry} className="w-5 h-3.5 rounded-[2px]" />
                    </span>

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
                        className="p-1.5 rounded-lg bg-[#FFFCF7]/95 hover:bg-[#FFFCF7] text-[#5C5346] shadow-xs border border-[#5C5346]/20 cursor-pointer flex items-center justify-center transition-all duration-200"
                      >
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </motion.button>

                      <AnimatePresence>
                        {activeQuickCardId === product.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: -4 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: -3 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute right-0 mt-2 w-56 bg-[#FFFCF7] rounded-xl shadow-xl border border-[#5C5346]/20 p-2 z-30 space-y-1 text-[#2D2821] text-left"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center justify-between pb-1.5 px-2 border-b border-[#5C5346]/15">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C5346]">
                                Accions Ràpides
                              </span>
                              <button
                                onClick={() => setActiveQuickCardId(null)}
                                className="text-[#5C5346] hover:text-[#2D2821] p-0.5 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => {
                                setActiveQuickCardId(null);
                                onOpenProductModal(product);
                              }}
                              className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-[#AFD5AA]/30 text-[#2D2821] flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 flag-accent-text" />
                              <span>Personalitzar & Detalls</span>
                            </button>

                            <button
                              onClick={() => {
                                setActiveQuickCardId(null);
                                onOpenProductModal(product);
                              }}
                              className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-[#AFD5AA]/30 text-[#2D2821] flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <CreditCard className="w-3.5 h-3.5 flag-accent-text" />
                              <span>Finançar en 3 quotes 0%</span>
                            </button>

                            {product.category === 'mate' && (
                              <button
                                onClick={() => {
                                  setActiveQuickCardId(null);
                                  if (onOpenStudio) {
                                    onOpenStudio();
                                  } else {
                                    const el = document.getElementById('custom-studio');
                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                  }
                                }}
                                className="w-full px-2 py-1.5 text-xs rounded-lg hover:bg-[#AFD5AA]/30 text-[#2D2821] flex items-center gap-2 transition-colors cursor-pointer"
                              >
                                <Box className="w-3.5 h-3.5 flag-accent-text" />
                                <span>Modelar en Visor 3D</span>
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Direct Customize Hover Overlay */}
                  <div className="absolute inset-0 bg-[#2D2821]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <button
                      onClick={() => onOpenProductModal(product)}
                      className="px-4 py-2 text-xs font-semibold text-[#2D2821] bg-[#FFFCF7]/95 backdrop-blur-md rounded-lg shadow-md hover:bg-[#FFFCF7] transition-all transform scale-95 group-hover:scale-100 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('card.viewDetail')}</span>
                    </button>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#5C5346]">
                      <span>
                        {product.category === 'mate'
                          ? 'Mate Artesanal'
                          : product.category === 'yerba'
                          ? 'Yerba Mate Real'
                          : 'Accessori de Taller'}
                      </span>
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

                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[#2D2821] leading-snug group-hover:opacity-85 transition-opacity">
                      {product.name[lang]}
                    </h3>

                    <p className="text-xs text-[#5C5346] line-clamp-2 leading-relaxed">
                      {product.shortDescription[lang]}
                    </p>
                  </div>

                  {/* Pricing and Installment Simulator preview */}
                  <div className="pt-3 border-t border-[#5C5346]/10 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-lg sm:text-xl font-bold text-[#2D2821] tabular-nums">
                          {formatPrice(product.priceEur, currency)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-[#5C5346] block">
                          {t('card.fromInstallment')}
                        </span>
                        <span className="font-mono text-xs font-bold flag-accent-text tabular-nums">
                          {formatPrice(installment3, currency)}/mes
                        </span>
                        <span className="text-[10px] text-[#5C5346] block font-medium">
                          en 3 quotes (0% TAE)
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="w-full py-2 px-2 text-xs font-semibold text-[#2D2821] bg-[#AFD5AA]/35 hover:bg-[#AFD5AA]/60 border border-[#5C5346]/15 rounded-lg transition-colors text-center cursor-pointer"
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
