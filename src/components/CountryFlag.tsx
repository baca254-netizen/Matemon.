import React from 'react';
import { OriginCountry } from '../types';

interface CountryFlagProps {
  country: OriginCountry;
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  country,
  className = 'w-5 h-3.5 rounded-[2px] shadow-2xs shrink-0',
}) => {
  switch (country) {
    case 'AR':
      return (
        <svg
          viewBox="0 0 36 24"
          className={`${className} border border-slate-200/70`}
          role="img"
          aria-label="Argentina"
        >
          <rect width="36" height="8" y="0" fill="#74ACDF" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#74ACDF" />
          <circle cx="18" cy="12" r="2.7" fill="#F6B40E" />
          <circle cx="18" cy="12" r="1.4" fill="#FDE047" />
        </svg>
      );

    case 'UY':
      return (
        <svg
          viewBox="0 0 36 24"
          className={`${className} border border-slate-200/70`}
          role="img"
          aria-label="Uruguay"
        >
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect width="36" height="2.66" y="2.66" fill="#0038A8" />
          <rect width="36" height="2.66" y="8" fill="#0038A8" />
          <rect width="36" height="2.66" y="13.33" fill="#0038A8" />
          <rect width="36" height="2.66" y="18.66" fill="#0038A8" />
          <rect width="14" height="13.33" x="0" y="0" fill="#FFFFFF" />
          <circle cx="7" cy="6.66" r="3.2" fill="#FCD116" />
          <circle cx="7" cy="6.66" r="1.8" fill="#F59E0B" />
        </svg>
      );

    case 'BR':
      return (
        <svg
          viewBox="0 0 36 24"
          className={`${className} border border-slate-200/70`}
          role="img"
          aria-label="Brasil"
        >
          <rect width="36" height="24" fill="#009B3A" />
          <polygon points="18,3 33,12 18,21 3,12" fill="#FEDF00" />
          <circle cx="18" cy="12" r="5" fill="#002776" />
          <path
            d="M 13.2 11.2 Q 18 9.8 22.8 12.6"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      );

    case 'PY':
      return (
        <svg
          viewBox="0 0 36 24"
          className={`${className} border border-slate-200/70`}
          role="img"
          aria-label="Paraguay"
        >
          <rect width="36" height="8" y="0" fill="#D52B1E" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#0038A8" />
          <circle cx="18" cy="12" r="2.6" fill="none" stroke="#16A34A" strokeWidth="1" />
          <circle cx="18" cy="12" r="1.2" fill="#FACC15" />
        </svg>
      );
  }
};
