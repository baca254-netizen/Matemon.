import React, { useState } from 'react';
import { ShoppingBag, Globe, Coins, Sparkles, Truck } from 'lucide-react';
import { Currency, Language, OriginCountry } from '../types';
import { CURRENCY_RATES, TRANSLATIONS } from '../data/i18n';
import { QuickDotsMenu } from './QuickDotsMenu';

interface NavbarProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: (sectionId: string) => void;
  onFilterCountry: (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => void;
  onOpenAssistant: () => void;
  activeCountryTheme: OriginCountry | null;
  onSelectFlagTheme: (country: OriginCountry | null) => void;
  onOpenTracking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onSelectLang,
  currency,
  onSelectCurrency,
  cartCount,
  onOpenCart,
  onNavigateSection,
  onFilterCountry,
  onOpenAssistant,
  activeCountryTheme,
  onSelectFlagTheme,
  onOpenTracking,
}) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currDropdownOpen, setCurrDropdownOpen] = useState(false);

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ca', label: 'Català', flag: 'CA' },
    { code: 'es', label: 'Castellano', flag: 'ES' },
    { code: 'pt', label: 'Português', flag: 'PT' },
    { code: 'en', label: 'English', flag: 'EN' },
    { code: 'fr', label: 'Français', flag: 'FR' },
  ];

  const currencies: Currency[] = ['EUR', 'USD', 'ARS', 'GBP'];

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200/80 transition-all duration-300">
      {/* Dynamic Flag Accent Top Ribbon */}
      <div className="h-2 w-full flag-ribbon border-b border-black/5" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 h-16">
          {/* Zone 1: Company Logo + Brand Wordmark */}
          <div className="flex items-center shrink-0 min-w-0">
            <button
              onClick={() => handleNavClick('hero')}
              className="group text-left flex items-center gap-2 sm:gap-2.5 cursor-pointer focus:outline-none whitespace-nowrap shrink-0"
            >
              <img
                src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                alt="Matemon.cat Logo"
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
                Matemon<span className="flag-accent-text font-sans font-semibold text-base sm:text-lg">.cat</span>
              </span>
            </button>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links (5 core routes) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-700">
            <button
              onClick={() => handleNavClick('custom-studio')}
              className="hover:text-amber-600 text-amber-700 font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-amber-500 cursor-pointer flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{t('nav.customizer')}</span>
            </button>
            <button
              onClick={() => handleNavClick('catalog')}
              className="hover:opacity-80 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-current flag-accent-text cursor-pointer"
            >
              {t('nav.all')}
            </button>
            <button
              onClick={() => handleNavClick('yerba-section')}
              className="hover:text-slate-950 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-slate-400 cursor-pointer"
            >
              {t('nav.yerba')}
            </button>
            <button
              onClick={() => handleNavClick('about-section')}
              className="hover:text-slate-950 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-slate-400 cursor-pointer"
            >
              {t('nav.about')}
            </button>
            <button
              onClick={() => handleNavClick('blog-section')}
              className="hover:text-slate-950 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-slate-400 cursor-pointer"
            >
              {t('nav.blog')}
            </button>
            <button
              onClick={onOpenTracking}
              className="hover:opacity-80 flag-accent-text font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-current cursor-pointer flex items-center gap-1"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>{t('nav.tracking')}</span>
            </button>
          </nav>

          {/* Zone 3: Language, Currency, 3-Dots Unified Menu & Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLangDropdownOpen(!langDropdownOpen);
                  setCurrDropdownOpen(false);
                }}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md cursor-pointer whitespace-nowrap"
                title={t('dots.langLabel')}
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span className="uppercase">{lang}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        onSelectLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-sky-50 cursor-pointer ${
                        lang === l.code ? 'font-semibold bg-slate-50 flag-accent-text' : 'text-slate-700'
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{l.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Selector Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => {
                  setCurrDropdownOpen(!currDropdownOpen);
                  setLangDropdownOpen(false);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md cursor-pointer whitespace-nowrap"
                title={t('dots.currencyLabel')}
              >
                <Coins className="w-3.5 h-3.5 text-slate-500" />
                <span>{currency}</span>
              </button>

              {currDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
                  {currencies.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        onSelectCurrency(c);
                        setCurrDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-sky-50 cursor-pointer ${
                        currency === c ? 'font-semibold bg-slate-50 flag-accent-text' : 'text-slate-700'
                      }`}
                    >
                      <span>{c}</span>
                      <span className="text-slate-400 font-mono">{CURRENCY_RATES[c].symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Unified 3-Dots Menu */}
            <QuickDotsMenu
              lang={lang}
              onSelectLang={onSelectLang}
              currency={currency}
              onSelectCurrency={onSelectCurrency}
              cartCount={cartCount}
              onOpenCart={onOpenCart}
              onOpenAssistant={onOpenAssistant}
              onNavigateSection={onNavigateSection}
              onFilterCountry={onFilterCountry}
              activeCountryTheme={activeCountryTheme}
              onSelectFlagTheme={onSelectFlagTheme}
              onOpenTracking={onOpenTracking}
            />

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              aria-label={t('nav.cart')}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 flag-accent-text" />
              <span className="hidden sm:inline">{t('nav.cart')}</span>
              <span className="flag-accent-btn font-mono text-[11px] font-bold px-1.5 py-0.2 rounded-full min-w-5 text-center tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
