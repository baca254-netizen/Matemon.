import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MoreHorizontal,
  X,
  Box,
  CreditCard,
  ShieldCheck,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Leaf,
  Bot,
  ShoppingBag,
  ArrowUp,
  Phone,
  Compass,
  Newspaper,
  Truck,
} from 'lucide-react';
import { AppView, Currency, Language, OriginCountry } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { BLOG_POSTS } from '../data/blog';
import { CountryFlag } from './CountryFlag';

interface QuickDotsMenuProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAssistant: () => void;
  activeView: AppView;
  onSelectView: (view: AppView, sectionAnchor?: string) => void;
  onFilterCountry: (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => void;
}

export const QuickDotsMenu: React.FC<QuickDotsMenuProps> = ({
  lang,
  onSelectLang,
  currency,
  onSelectCurrency,
  cartCount,
  onOpenCart,
  onOpenAssistant,
  activeView,
  onSelectView,
  onFilterCountry,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const toggleMateSound = () => {
    try {
      if (isSoundPlaying) {
        if (audioCtx) {
          audioCtx.close();
          setAudioCtx(null);
        }
        setIsSoundPlaying(false);
        return;
      }

      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();

      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 1.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, ctx.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();

      setAudioCtx(ctx);
      setIsSoundPlaying(true);
    } catch {
      setIsSoundPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtx) {
        audioCtx.close();
      }
    };
  }, [audioCtx]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleAction = (cb: () => void) => {
    setIsOpen(false);
    cb();
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'ca', label: 'CA' },
    { code: 'es', label: 'ES' },
    { code: 'pt', label: 'PT' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
  ];

  const currencies: Currency[] = ['EUR', 'USD', 'ARS', 'GBP'];

  const homeTitle: Record<Language, string> = {
    ca: 'Inici & Portada',
    es: 'Inicio & Portada',
    pt: 'Início & Capa',
    en: 'Home Overview',
    fr: 'Accueil',
  };

  const apartados: {
    view: AppView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    tag?: string;
    anchor?: string;
  }[] = [
    { view: 'home', label: homeTitle[lang], icon: Compass, anchor: 'hero' },
    { view: 'catalog', label: t('nav.all'), icon: Box, tag: `${PRODUCTS.length}` },
    { view: 'studio', label: t('nav.customizer'), icon: Sparkles, tag: '3D' },
    { view: 'yerba', label: `${t('nav.yerba')} & ${t('nav.guide')}`, icon: Leaf },
    { view: 'blog', label: t('nav.blog'), icon: Newspaper, tag: `${BLOG_POSTS.length}` },
    { view: 'about', label: `${t('nav.about')} & ${t('nav.artisans')}`, icon: Compass },
    { view: 'suppliers', label: t('nav.suppliers'), icon: ShieldCheck },
    { view: 'financing', label: t('nav.financing'), icon: CreditCard, tag: '0%' },
    { view: 'contact', label: `${t('nav.contactQuote')} & ${t('nav.suggestions')}`, icon: Phone },
    { view: 'tracking', label: t('nav.tracking'), icon: Truck },
  ];

  return (
    <div className="relative">
      {/* 3-Dots Unified Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t('dots.header')}
        aria-expanded={isOpen}
        title={t('dots.header')}
        className={`relative p-2 rounded-lg border cursor-pointer flex items-center justify-center ${
          isOpen
            ? 'bg-[#AFD5AA]/40 flag-accent-border text-[#2D2821] shadow-xs'
            : 'bg-[#FFFCF7] hover:bg-[#AFD5AA]/25 border-[#5C5346]/25 text-[#5C5346] shadow-xs'
        }`}
      >
        <MoreHorizontal className="w-5 h-5" />
      </motion.button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed inset-0 z-40 bg-[#2D2821]/25 backdrop-blur-[2px]"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-10 sm:right-0 mt-2.5 w-[calc(100vw-1.5rem)] max-w-sm sm:w-96 max-h-[82vh] overflow-y-auto bg-[#FFFCF7] rounded-2xl shadow-2xl border border-[#5C5346]/20 z-50 divide-y divide-[#5C5346]/10 text-[#2D2821]"
            >
              {/* Header with Enlarged Company Logo & Slogan */}
              <div className="px-4 py-3.5 bg-[#AFD5AA]/25 flex items-center justify-between sticky top-0 z-10 border-b border-[#5C5346]/15 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/15 p-1 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                      alt="Matemon"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold tracking-tight text-[#2D2821]">
                      {t('dots.header')}
                    </h3>
                    <span className="text-[11px] text-[#5C5346] block">
                      «Una pasión que no tiene fronteras»
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                  className="p-1.5 text-[#5C5346] hover:text-[#2D2821] rounded-md hover:bg-[#AFD5AA]/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-2.5 space-y-2.5">
                {/* 1. Distinct Store Apartats */}
                <div className="p-2 bg-white/80 rounded-xl space-y-1 border border-[#5C5346]/15">
                  <span className="text-[11px] font-semibold text-[#5C5346] block px-2 mb-1">
                    Apartats · {t('dots.navSection')}
                  </span>

                  {apartados.map((item) => {
                    const Icon = item.icon;
                    const isCurrent = activeView === item.view;
                    return (
                      <button
                        key={item.view}
                        onClick={() => handleAction(() => onSelectView(item.view, item.anchor))}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                          isCurrent
                            ? 'bg-[#AFD5AA]/45 text-[#2D2821] border border-[#5C5346]/20'
                            : 'hover:bg-[#AFD5AA]/20 text-[#5C5346] hover:text-[#2D2821]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon className="w-3.5 h-3.5 flag-accent-text shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.tag ? (
                          <span className="text-[10px] font-mono font-bold text-[#5C5346] bg-[#AFD5AA]/50 px-1.5 py-0.5 rounded shrink-0">
                            {item.tag}
                          </span>
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-[#5C5346]/60 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 2. Quick Country Yerba Filter Shortcuts (automatically tints colors to country) */}
                <div className="p-2.5 rounded-xl bg-white/80 border border-[#5C5346]/15 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D2821]">
                    <Leaf className="w-3.5 h-3.5 flag-accent-text" />
                    <span>{t('dots.yerbaTitle')}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    {[
                      { code: 'UY' as OriginCountry, label: 'Uruguay', desc: t('dots.uyDesc') },
                      { code: 'BR' as OriginCountry, label: 'Brasil', desc: t('dots.brDesc') },
                      { code: 'PY' as OriginCountry, label: 'Paraguay', desc: t('dots.pyDesc') },
                      { code: 'AR' as OriginCountry, label: 'Argentina', desc: t('dots.arDesc') },
                    ].map((c) => (
                      <button
                        key={c.code}
                        onClick={() => handleAction(() => onFilterCountry(c.code, 'yerba'))}
                        className="p-1.5 rounded-lg bg-[#FFFCF7] hover:bg-[#AFD5AA]/25 border border-[#5C5346]/20 text-left flex items-center gap-2 cursor-pointer"
                      >
                        <CountryFlag country={c.code} className="w-5 h-3.5 rounded-[2px]" />
                        <div className="truncate">
                          <span className="font-semibold block text-[11px] text-[#2D2821]">{c.label}</span>
                          <span className="text-[10px] text-[#5C5346] block truncate">{c.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Tools & AI Assistant */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-[#5C5346] block px-1">
                    {t('dots.toolsSection')}
                  </span>

                  <button
                    onClick={() => handleAction(onOpenAssistant)}
                    className="w-full text-left p-2 rounded-xl bg-[#AFD5AA]/30 hover:bg-[#AFD5AA]/50 border border-[#5C5346]/15 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg flag-accent-btn flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-[#2D2821] block">
                        {t('dots.aiLabel')}
                      </span>
                      <p className="text-[11px] text-[#5C5346] truncate">
                        {t('dots.aiDesc')}
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleAction(() => onSelectView('studio'))}
                    className="w-full text-left p-2 rounded-xl bg-white hover:bg-[#AFD5AA]/25 border border-[#5C5346]/15 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#AFD5AA] text-[#2D2821] flex items-center justify-center shrink-0">
                      <Box className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-[#2D2821] block">
                        {t('dots.studio3dLabel')}
                      </span>
                      <p className="text-[11px] text-[#5C5346] truncate">
                        {t('dots.studio3dDesc')}
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={toggleMateSound}
                    className={`w-full text-left p-2 rounded-xl border flex items-center gap-3 cursor-pointer ${
                      isSoundPlaying
                        ? 'bg-[#AFD5AA]/40 border-[#5C5346]/30'
                        : 'bg-white hover:bg-[#AFD5AA]/20 border-[#5C5346]/15'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSoundPlaying ? 'bg-[#5C5346] text-[#FFFCF7]' : 'bg-[#AFD5AA]/35 text-[#5C5346]'
                      }`}
                    >
                      {isSoundPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-[#2D2821] block">
                        {isSoundPlaying ? t('dots.soundStop') : t('dots.soundPlay')}
                      </span>
                      <p className="text-[11px] text-[#5C5346] truncate">
                        {t('dots.soundDesc')}
                      </p>
                    </div>
                  </button>
                </div>

                {/* 5. Quick Language & Currency Switchers */}
                <div className="p-2.5 rounded-xl bg-white/80 border border-[#5C5346]/15 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#5C5346]">
                      {t('dots.langLabel')}:
                    </span>
                    <div className="flex flex-wrap items-center gap-1 justify-end">
                      {languages.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => onSelectLang(l.code)}
                          className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                            lang === l.code
                              ? 'bg-[#5C5346] text-[#FFFCF7]'
                              : 'bg-[#FFFCF7] text-[#5C5346] border border-[#5C5346]/20 hover:bg-[#AFD5AA]/25'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#5C5346]">
                      {t('dots.currencyLabel')}:
                    </span>
                    <div className="flex items-center gap-1">
                      {currencies.map((c) => (
                        <button
                          key={c}
                          onClick={() => onSelectCurrency(c)}
                          className={`px-2 py-1 text-[11px] font-mono font-semibold rounded cursor-pointer ${
                            currency === c
                              ? 'flag-accent-btn'
                              : 'bg-[#FFFCF7] text-[#5C5346] border border-[#5C5346]/20 hover:bg-[#AFD5AA]/25'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Footer Bar */}
              <div className="p-2.5 bg-[#FFFCF7] flex items-center justify-between gap-2 sticky bottom-0 border-t border-[#5C5346]/15">
                <button
                  onClick={() => handleAction(onOpenCart)}
                  className="flex-1 py-2 px-3 rounded-lg flag-accent-btn text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{t('dots.openCart')} ({cartCount})</span>
                </button>
                <button
                  onClick={() => handleAction(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
                  className="py-2 px-3 rounded-lg bg-[#AFD5AA]/35 hover:bg-[#AFD5AA]/60 border border-[#5C5346]/20 text-[#2D2821] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>{t('dots.scrollTop')}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
