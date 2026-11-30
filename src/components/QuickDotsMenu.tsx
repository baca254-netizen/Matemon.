import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MoreHorizontal,
  X,
  Box,
  CreditCard,
  ShieldCheck,
  BookOpen,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Leaf,
  Bot,
  ShoppingBag,
  ArrowUp,
  Phone,
  Hammer,
  Compass,
  Newspaper,
  MessageSquarePlus,
  Flag,
  RotateCcw,
  Truck,
} from 'lucide-react';
import { Currency, Language, OriginCountry } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface QuickDotsMenuProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAssistant: () => void;
  onNavigateSection: (sectionId: string) => void;
  onFilterCountry: (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => void;
  activeCountryTheme: OriginCountry | null;
  onSelectFlagTheme: (country: OriginCountry | null) => void;
  onOpenTracking: () => void;
}

export const QuickDotsMenu: React.FC<QuickDotsMenuProps> = ({
  lang,
  onSelectLang,
  currency,
  onSelectCurrency,
  cartCount,
  onOpenCart,
  onOpenAssistant,
  onNavigateSection,
  onFilterCountry,
  activeCountryTheme,
  onSelectFlagTheme,
  onOpenTracking,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  // Web Audio API ambient mate pouring sound generator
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

  const flagThemes: { code: OriginCountry; label: string }[] = [
    { code: 'AR', label: 'Argentina' },
    { code: 'UY', label: 'Uruguay' },
    { code: 'BR', label: 'Brasil' },
    { code: 'PY', label: 'Paraguay' },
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
            ? 'bg-sky-50 flag-accent-border text-slate-900 shadow-xs ring-1 ring-sky-300/60'
            : 'bg-white hover:bg-slate-100/90 border-slate-200 text-slate-700 shadow-xs hover:border-slate-300'
        }`}
      >
        <MoreHorizontal className="w-5 h-5 text-slate-800" />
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
              className="fixed inset-0 z-40 bg-slate-900/15 backdrop-blur-[2px]"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-12 sm:right-0 mt-2.5 w-[calc(100vw-1.5rem)] max-w-sm sm:w-96 max-h-[82vh] overflow-y-auto bg-white/98 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/90 z-50 divide-y divide-slate-100 text-slate-800"
            >
              {/* Header with Company Logo */}
              <div className="px-4 py-3 bg-gradient-to-r from-sky-50 via-white to-amber-50 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                    alt="Matemon"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 object-contain shrink-0"
                  />
                  <div>
                    <h3 className="text-xs font-bold tracking-wide text-slate-900">
                      {t('dots.header')}
                    </h3>
                    <span className="text-[11px] text-slate-500 block">
                      {t('dots.subheader')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-200/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-2.5 space-y-2.5">
                {/* 1. Primary Store Navigation */}
                <div className="p-2 bg-slate-50/90 rounded-xl space-y-1 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 block px-2 mb-1">
                    {t('dots.navSection')}
                  </span>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('custom-studio'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-amber-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{t('nav.customizer')}</span>
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-amber-700">3D</span>
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('catalog'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Box className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('nav.all')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('yerba-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-emerald-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t('nav.yerba')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('about-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Compass className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('nav.about')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('blog-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Newspaper className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('nav.blog')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('suppliers-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-slate-900 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-600" />
                      <span>{t('nav.suppliers')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('artisans-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Hammer className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('nav.artisans')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('financing-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-800 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <CreditCard className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('nav.financing')}</span>
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-emerald-700">0%</span>
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('guide-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-amber-800 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t('nav.guide')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('suggestions-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquarePlus className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('nav.suggestions')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(onOpenTracking)}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('nav.tracking')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleAction(() => onNavigateSection('contact-quote-section'))}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white text-xs font-semibold text-slate-800 hover:text-sky-700 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('nav.contactQuote')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                {/* 2. Country Flag Theme Palette Switcher */}
                <div className="p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <Flag className="w-3.5 h-3.5 flag-accent-text" />
                      <span>{t('theme.dotsTitle')}</span>
                    </span>
                    {activeCountryTheme && (
                      <button
                        onClick={() => onSelectFlagTheme(null)}
                        className="text-[11px] font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t('theme.resetBtn')}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    {flagThemes.map((ft) => (
                      <button
                        key={ft.code}
                        onClick={() => onSelectFlagTheme(ft.code)}
                        className={`p-2 rounded-lg border text-left flex items-center gap-2 cursor-pointer ${
                          activeCountryTheme === ft.code
                            ? 'flag-accent-btn border-transparent shadow-xs font-bold'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <CountryFlag country={ft.code} className="w-5 h-3.5 rounded-[2px]" />
                        <span className="truncate text-[11px]">{ft.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Quick Country Yerba Filter Shortcuts */}
                <div className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t('dots.yerbaTitle')}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    <button
                      onClick={() => handleAction(() => onFilterCountry('UY', 'yerba'))}
                      className="p-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <CountryFlag country="UY" className="w-5 h-3.5 rounded-[2px]" />
                      <div className="truncate">
                        <span className="font-semibold block text-[11px] text-slate-800">Uruguay</span>
                        <span className="text-[10px] text-slate-500 block truncate">{t('dots.uyDesc')}</span>
                      </div>
                    </button>

                    <button
                      onClick={() => handleAction(() => onFilterCountry('BR', 'yerba'))}
                      className="p-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <CountryFlag country="BR" className="w-5 h-3.5 rounded-[2px]" />
                      <div className="truncate">
                        <span className="font-semibold block text-[11px] text-slate-800">Brasil</span>
                        <span className="text-[10px] text-slate-500 block truncate">{t('dots.brDesc')}</span>
                      </div>
                    </button>

                    <button
                      onClick={() => handleAction(() => onFilterCountry('PY', 'yerba'))}
                      className="p-1.5 rounded-lg bg-white hover:bg-rose-50 border border-slate-200 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <CountryFlag country="PY" className="w-5 h-3.5 rounded-[2px]" />
                      <div className="truncate">
                        <span className="font-semibold block text-[11px] text-slate-800">Paraguay</span>
                        <span className="text-[10px] text-slate-500 block truncate">{t('dots.pyDesc')}</span>
                      </div>
                    </button>

                    <button
                      onClick={() => handleAction(() => onFilterCountry('AR', 'yerba'))}
                      className="p-1.5 rounded-lg bg-white hover:bg-sky-50 border border-slate-200 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <CountryFlag country="AR" className="w-5 h-3.5 rounded-[2px]" />
                      <div className="truncate">
                        <span className="font-semibold block text-[11px] text-slate-800">Argentina</span>
                        <span className="text-[10px] text-slate-500 block truncate">{t('dots.arDesc')}</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* 4. Tools & AI Assistant */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-500 block px-1">
                    {t('dots.toolsSection')}
                  </span>

                  {/* Launch AI Assistant */}
                  <button
                    onClick={() => handleAction(onOpenAssistant)}
                    className="w-full text-left p-2 rounded-xl bg-sky-50/70 hover:bg-sky-100/80 border border-sky-200/70 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg flag-accent-btn flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-900 block">
                        {t('dots.aiLabel')}
                      </span>
                      <p className="text-[11px] text-slate-600 truncate">
                        {t('dots.aiDesc')}
                      </p>
                    </div>
                  </button>

                  {/* Launch 3D Designer */}
                  <button
                    onClick={() => handleAction(() => onNavigateSection('custom-studio'))}
                    className="w-full text-left p-2 rounded-xl bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200/70 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                      <Box className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-900 block">
                        {t('dots.studio3dLabel')}
                      </span>
                      <p className="text-[11px] text-slate-600 truncate">
                        {t('dots.studio3dDesc')}
                      </p>
                    </div>
                  </button>

                  {/* Ambient Sound Toggle */}
                  <button
                    onClick={toggleMateSound}
                    className={`w-full text-left p-2 rounded-xl border flex items-center gap-3 cursor-pointer ${
                      isSoundPlaying
                        ? 'bg-amber-100/80 border-amber-300'
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSoundPlaying ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isSoundPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-900 block">
                        {isSoundPlaying ? t('dots.soundStop') : t('dots.soundPlay')}
                      </span>
                      <p className="text-[11px] text-slate-500 truncate">
                        {t('dots.soundDesc')}
                      </p>
                    </div>
                  </button>
                </div>

                {/* 5. Quick Language & Currency Switchers */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600">
                      {t('dots.langLabel')}:
                    </span>
                    <div className="flex flex-wrap items-center gap-1 justify-end">
                      {languages.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => onSelectLang(l.code)}
                          className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                            lang === l.code
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600">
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
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Footer Bar: Open Cart & Scroll to Top */}
              <div className="p-2.5 bg-slate-50 flex items-center justify-between gap-2 sticky bottom-0 border-t border-slate-100">
                <button
                  onClick={() => handleAction(onOpenCart)}
                  className="flex-1 py-2 px-3 rounded-lg flag-accent-btn text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{t('dots.openCart')} ({cartCount})</span>
                </button>
                <button
                  onClick={() => handleAction(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
                  className="py-2 px-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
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
