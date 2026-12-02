import React from 'react';
import {
  Home,
  Box,
  Sparkles,
  Leaf,
  Newspaper,
  Compass,
  ShieldCheck,
  CreditCard,
  Truck,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { AppView, Currency, Language } from '../types';
import { CURRENCY_RATES, TRANSLATIONS } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { BLOG_POSTS } from '../data/blog';

interface SidebarRailProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeView: AppView;
  onSelectView: (view: AppView, sectionAnchor?: string) => void;
}

export const SidebarRail: React.FC<SidebarRailProps> = ({
  lang,
  onSelectLang,
  currency,
  onSelectCurrency,
  cartCount,
  onOpenCart,
  activeView,
  onSelectView,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const languages: { code: Language; label: string }[] = [
    { code: 'ca', label: 'CA' },
    { code: 'es', label: 'ES' },
    { code: 'pt', label: 'PT' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
  ];

  const currencies: Currency[] = ['EUR', 'USD', 'ARS', 'GBP'];

  const homeLabel: Record<Language, string> = {
    ca: 'Inici & Portada',
    es: 'Inicio & Portada',
    pt: 'Início & Capa',
    en: 'Home Overview',
    fr: 'Accueil',
  };

  const navItems: {
    view: AppView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    meta?: string;
  }[] = [
    { view: 'home', label: homeLabel[lang], icon: Home },
    { view: 'catalog', label: t('nav.all'), icon: Box, meta: `${PRODUCTS.length}` },
    { view: 'studio', label: t('nav.customizer'), icon: Sparkles, meta: '3D' },
    { view: 'yerba', label: t('nav.yerba'), icon: Leaf },
    { view: 'blog', label: t('nav.blog'), icon: Newspaper, meta: `${BLOG_POSTS.length}` },
    { view: 'about', label: t('nav.about'), icon: Compass },
    { view: 'suppliers', label: t('nav.suppliers'), icon: ShieldCheck },
    { view: 'financing', label: t('nav.financing'), icon: CreditCard, meta: '0%' },
    { view: 'tracking', label: t('nav.tracking'), icon: Truck },
    { view: 'contact', label: t('nav.contactQuote'), icon: Phone },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 sticky top-0 h-screen bg-[#FFFCF7]/92 backdrop-blur-xl border-r border-[#5C5346]/20 z-30 shadow-xl">
      {/* Dynamic Flag Accent Ribbon */}
      <div className="h-2 w-full flag-ribbon shrink-0" />

      {/* Prominent Enlarged Brand Identity + Slogan */}
      <div className="px-5 py-5 border-b border-[#5C5346]/15 space-y-2.5">
        <button
          onClick={() => onSelectView('home', 'hero')}
          className="group w-full flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-sm p-1.5 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <img
              src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
              alt="Matemon.cat Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#2D2821] block leading-none">
              Matemon<span className="flag-accent-text font-semibold text-lg">.cat</span>
            </span>
            <span className="text-[11px] font-medium text-[#5C5346] block mt-1.5 leading-snug">
              «Una pasión que no tiene fronteras»
            </span>
          </div>
        </button>
      </div>

      {/* Scrollable Vertical Apartats Navigation + Country Mood */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        <nav className="space-y-1" aria-label="Seccions principals">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => onSelectView(item.view)}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-all ${
                  isActive
                    ? 'flag-accent-btn shadow-sm'
                    : 'text-[#5C5346] hover:text-[#2D2821] hover:bg-[#AFD5AA]/30'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.meta && (
                  <span
                    className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded tabular-nums shrink-0 ${
                      isActive ? 'bg-[#FFFCF7]/20 text-[#FFFCF7]' : 'bg-[#AFD5AA]/45 text-[#2D2821]'
                    }`}
                  >
                    {item.meta}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Compact Preferences & Primary Cart Action */}
      <div className="p-3.5 border-t border-[#5C5346]/15 bg-[#FFFCF7]/95 space-y-2.5 shrink-0">
        <div className="flex items-center justify-between gap-1">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => onSelectLang(l.code)}
              className={`flex-1 py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                lang === l.code
                  ? 'bg-[#5C5346] text-[#FFFCF7]'
                  : 'text-[#5C5346] hover:bg-[#AFD5AA]/30'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-1">
          {currencies.map((c) => (
            <button
              key={c}
              onClick={() => onSelectCurrency(c)}
              className={`flex-1 py-1 text-[10px] font-mono font-semibold rounded-md cursor-pointer ${
                currency === c
                  ? 'bg-[#AFD5AA] text-[#2D2821]'
                  : 'text-[#5C5346] hover:bg-[#AFD5AA]/25'
              }`}
            >
              {c} {CURRENCY_RATES[c].symbol}
            </button>
          ))}
        </div>

        <button
          onClick={onOpenCart}
          className="w-full py-2.5 px-3 rounded-xl flag-accent-btn text-xs font-semibold flex items-center justify-between cursor-pointer shadow-sm"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            <span>{t('nav.cart')}</span>
          </span>
          <span className="bg-[#FFFCF7]/20 text-[#FFFCF7] font-mono text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums">
            {cartCount}
          </span>
        </button>
      </div>
    </aside>
  );
};
