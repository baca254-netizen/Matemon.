import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Language, OriginCountry } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface TopAnnouncementProps {
  lang: Language;
  activeCountryTheme: OriginCountry | null;
}

export const TopAnnouncement: React.FC<TopAnnouncementProps> = ({ lang, activeCountryTheme }) => {
  const [visible, setVisible] = useState(true);
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  if (!visible) return null;

  return (
    <div className="flag-top-bar text-[#FFFCF7] text-xs py-2 px-4 transition-all duration-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 mx-auto overflow-hidden text-center truncate">
          {activeCountryTheme ? (
            <CountryFlag country={activeCountryTheme} className="w-5 h-3.5 rounded-[2px] shrink-0" />
          ) : (
            <span className="inline-flex items-center justify-center px-1.5 h-4 rounded-full bg-[#FFFCF7]/15 text-[#AFD5AA] text-[10px] font-bold shrink-0">
              .cat
            </span>
          )}
          <span className="truncate font-medium">
            {t('announcement.text')}
          </span>
        </div>
        <button
          onClick={() => setVisible(false)}
          aria-label="Tancar avís"
          className="text-white/75 hover:text-white p-0.5 rounded shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
