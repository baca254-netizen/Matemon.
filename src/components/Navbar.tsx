import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { AppView, Currency, Language, OriginCountry } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { QuickDotsMenu } from './QuickDotsMenu';

interface NavbarProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeView: AppView;
  onSelectView: (view: AppView, sectionAnchor?: string) => void;
  onFilterCountry: (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => void;
  onOpenAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onSelectLang,
  currency,
  onSelectCurrency,
  cartCount,
  onOpenCart,
  activeView,
  onSelectView,
  onFilterCountry,
  onOpenAssistant,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  return (
    <header className="lg:hidden sticky top-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#5C5346]/15 transition-all duration-300">
      <div className="h-2 w-full flag-ribbon border-b border-black/5" />

      <div className="px-3 sm:px-6 flex items-center justify-between gap-3 h-16">
        {/* Enlarged Visible Company Logo & Brand Wordmark */}
        <button
          onClick={() => onSelectView('home', 'hero')}
          className="group text-left flex items-center gap-2.5 cursor-pointer focus:outline-none whitespace-nowrap shrink-0"
        >
          <div className="w-11 h-11 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-xs p-1 flex items-center justify-center shrink-0">
            <img
              src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
              alt="Matemon.cat Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className="font-display text-xl font-extrabold tracking-tight text-[#2D2821] block leading-none">
              Matemon<span className="flag-accent-text font-semibold text-base">.cat</span>
            </span>
            <span className="text-[10px] font-medium text-[#5C5346] block mt-0.5 truncate max-w-[165px]">
              Una pasión que no tiene fronteras
            </span>
          </div>
        </button>

        {/* Right Controls: Unified 3-Dots Menu & Cart */}
        <div className="flex items-center gap-2 shrink-0">
          <QuickDotsMenu
            lang={lang}
            onSelectLang={onSelectLang}
            currency={currency}
            onSelectCurrency={onSelectCurrency}
            cartCount={cartCount}
            onOpenCart={onOpenCart}
            onOpenAssistant={onOpenAssistant}
            activeView={activeView}
            onSelectView={onSelectView}
            onFilterCountry={onFilterCountry}
          />

          <button
            onClick={onOpenCart}
            aria-label={t('nav.cart')}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg shadow-sm cursor-pointer whitespace-nowrap shrink-0 flag-accent-btn"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="font-mono text-[11px] font-bold tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
