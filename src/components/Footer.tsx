import React from 'react';
import { MapPin, Mail, Phone, GraduationCap, Heart } from 'lucide-react';
import { AppView, Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { APP_UPDATED_AT, APP_VERSION } from '../version';

interface FooterProps {
  lang: Language;
  onSelectView: (view: AppView, sectionAnchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onSelectView }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  return (
    <footer id="site-footer" className="relative z-10 bg-[#5C5346] text-[#FFFCF7]/85 border-t border-[#4B4339]">
      {/* Dynamic country flag accent ribbon */}
      <div className="h-1.5 w-full flag-ribbon" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Logo, Slogan & About */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FFFCF7] p-1.5 shadow-sm flex items-center justify-center shrink-0">
                <img
                  src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                  alt="Matemon.cat Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display text-2xl font-extrabold text-[#FFFCF7] tracking-tight block leading-none">
                  Matemon<span className="text-[#AFD5AA] font-sans font-semibold text-lg">.cat</span>
                </span>
                <span className="text-[11px] font-medium text-[#AFD5AA] block mt-1">
                  «Una pasión que no tiene fronteras»
                </span>
              </div>
            </div>

            <p className="text-xs text-[#FFFCF7]/75 leading-relaxed max-w-sm">
              {t('footer.about')}
            </p>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFFCF7]">
              {t('footer.contactTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-[#FFFCF7]/80">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#AFD5AA] shrink-0" />
                <span className="font-mono">+34 934 812 490</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#AFD5AA] shrink-0" />
                <span className="font-mono">+34 612 849 320 (WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#AFD5AA] shrink-0" />
                <span>hola@matemon.cat</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#AFD5AA] shrink-0" />
                <span>contacto@matemon.cat</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#AFD5AA] shrink-0" />
                <span>Carrer de Balmes, 08007 Barcelona (.cat)</span>
              </li>
            </ul>
          </div>

          {/* Quick Links across Apartats */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFFCF7]">
              Apartats
            </h4>
            <ul className="space-y-1.5 text-xs text-[#FFFCF7]/80">
              <li>
                <button
                  onClick={() => onSelectView('studio')}
                  className="hover:text-[#AFD5AA] transition-colors cursor-pointer"
                >
                  {t('nav.customizer')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('catalog')}
                  className="hover:text-[#AFD5AA] transition-colors cursor-pointer"
                >
                  {t('nav.all')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('yerba')}
                  className="hover:text-[#AFD5AA] transition-colors cursor-pointer"
                >
                  {t('nav.yerba')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('about')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('blog')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.blog')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('suppliers')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.suppliers')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('financing')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.financing')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('contact')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.contactQuote')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectView('tracking')}
                  className="hover:text-[#AFD5AA] cursor-pointer"
                >
                  {t('nav.tracking')}
                </button>
              </li>
            </ul>
          </div>

          {/* Educational & Fictitious Environment Notice */}
          <div className="lg:col-span-3">
            <div className="p-4 rounded-xl bg-[#4B4339]/80 border border-[#AFD5AA]/30 space-y-2">
              <div className="flex items-center gap-2 text-[#AFD5AA] text-xs font-bold">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>{t('footer.eduTitle')}</span>
              </div>
              <p className="text-[11px] text-[#FFFCF7]/80 leading-relaxed">
                {t('footer.eduNotice')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Version Bar */}
        <div className="pt-5 border-t border-[#FFFCF7]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFCF7]/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <p>© {new Date().getFullYear()} Matemon.cat · {t('footer.rights')}</p>
            <span className="text-[#FFFCF7]/40 hidden sm:inline">·</span>
            <span className="font-mono text-[11px] text-[#2D2821] bg-[#AFD5AA] px-2.5 py-0.5 rounded-md font-semibold">
              {APP_UPDATED_AT} · {APP_VERSION}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[#FFFCF7]/80">
            <span>Catalunya (.cat)</span>
            <Heart className="w-3.5 h-3.5 text-[#AFD5AA] fill-[#AFD5AA] inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
