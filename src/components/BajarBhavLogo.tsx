import React from 'react';
import { Language } from './Navbar';

interface BajarBhavLogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
  language?: Language;
  lightMode?: boolean;
}

export const BajarBhavLogo: React.FC<BajarBhavLogoProps> = ({
  size = 44,
  className = '',
  showText = true,
  language = 'mr',
  lightMode = false,
}) => {
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Enhanced Shetkari Mitr Circular Logo */}
      <div
        className="relative shrink-0 flex items-center justify-center rounded-full bg-white p-0.5 shadow-lg shadow-emerald-950/40 ring-2 ring-amber-400/50 overflow-hidden group-hover:scale-105 transition-transform"
        style={{ width: size, height: size }}
      >
        <img
          src="/shetkari-mitr-logo.jpg"
          alt="Shetkari Mitr Logo"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div>
          <div className="flex items-center space-x-2">
            <span className={`font-black text-xl tracking-tight flex items-center ${lightMode ? 'text-stone-900' : 'text-white'}`}>
              {language === 'en' ? (
                <>
                  Shetkari<span className="text-amber-500 ml-1">Mitr</span>
                </>
              ) : (
                <>
                  शेतकरी<span className="text-amber-500 ml-1">मित्र</span>
                </>
              )}
            </span>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border tracking-wide ${lightMode ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-400/20 text-amber-300 border-amber-400/30'}`}>
              {tr('कृषी पोर्टल', 'Agri Portal', 'कृषि पोर्टल')}
            </span>
          </div>
          <p className={`text-[11px] font-semibold tracking-wide ${lightMode ? 'text-stone-600' : 'text-stone-300'}`}>
            {tr(
              'बाजारभाव, पीक माहिती व खरा नफा',
              'Mandi Bhav, Plant Info & Net Profit',
              'मंडी भाव, फसल जानकारी व मुनाफ़ा'
            )}
          </p>
        </div>
      )}
    </div>
  );
};
