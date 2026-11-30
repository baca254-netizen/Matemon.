import React from 'react';
import { MapPin, Mail, Phone, GraduationCap, Heart } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { APP_UPDATED_AT, APP_VERSION } from '../version';

interface FooterProps {
  lang: Language;
  onNavigateSection: (sectionId: string) => void;
  onOpenTracking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigateSection, onOpenTracking }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  return (
    <footer id="site-footer" className="relative z-10 bg-slate-900/95 backdrop-blur-md text-slate-300 border-t border-slate-800">
      {/* Dynamic country flag accent ribbon */}
      <div className="h-1.5 w-full flag-ribbon" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Logo & About */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                alt="Matemon.cat Logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-contain shrink-0"
              />
              <span className="font-editorial text-2xl font-bold text-white tracking-tight">
                Matemon<span className="text-sky-400 font-sans font-semibold text-lg">.cat</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t('footer.about')}
            </p>
          </div>

          {/* Direct Invented Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footer.contactTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="font-mono">+34 934 812 490</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-mono">+34 612 849 320 (WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>hola@matemon.cat</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>contacto@matemon.cat</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Carrer de Balmes, 08007 Barcelona (.cat)</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Matemon
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigateSection('custom-studio')}
                  className="hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t('nav.customizer')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('catalog')}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t('nav.all')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('yerba-section')}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t('nav.yerba')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('suppliers-section')}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t('nav.suppliers')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('about-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('blog-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.blog')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('suggestions-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.suggestions')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('contact-quote-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.contactQuote')}
                </button>
              </li>
              {onOpenTracking && (
                <li>
                  <button
                    onClick={onOpenTracking}
                    className="hover:text-sky-400 cursor-pointer"
                  >
                    {t('nav.tracking')}
                  </button>
                </li>
              )}
              <li>
                <button
                  onClick={() => onNavigateSection('financing-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.financing')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('guide-section')}
                  className="hover:text-sky-400 cursor-pointer"
                >
                  {t('nav.guide')}
                </button>
              </li>
            </ul>
          </div>

          {/* Educational & Fictitious Environment Notice */}
          <div className="lg:col-span-3">
            <div className="p-4 rounded-xl bg-slate-800/80 border border-amber-400/30 space-y-2">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>{t('footer.eduTitle')}</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {t('footer.eduNotice')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <p>© {new Date().getFullYear()} Matemon.cat · {t('footer.rights')}</p>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <span className="font-mono text-[11px] text-slate-300 bg-slate-800/90 border border-slate-700/80 px-2.5 py-0.5 rounded-md">
              {APP_UPDATED_AT} · {APP_VERSION}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Catalunya (.cat)</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
