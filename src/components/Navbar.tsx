import React, { useEffect, useRef, useState } from 'react';
import { 
  TrendingUp, 
  Search, 
  Truck, 
  CheckCircle2, 
  Building, 
  Languages,
  Sprout,
  Leaf,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { BajarBhavLogo } from './BajarBhavLogo';

export type Language = 'en' | 'mr' | 'hi';

export type NavTab = 
  | 'dashboard' 
  | 'search' 
  | 'forecast' 
  | 'arrivals' 
  | 'plants'
  | 'sync' 
  | 'admin'
  | '404'
  | '503';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string; sub: string }[] = [
  { code: 'mr', label: 'मराठी', sub: 'Marathi (Default)' },
  { code: 'en', label: 'English', sub: 'English' },
  { code: 'hi', label: 'हिन्दी', sub: 'Hindi' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  theme,
  onToggleTheme,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const locale = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  const formattedDateTime = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  const navItems = [
    {
      id: 'dashboard' as NavTab,
      label: tr('मुख्य पान', 'Home', 'होम'),
      icon: Sprout,
    },
    {
      id: 'search' as NavTab,
      label: tr('आजचे बाजारभाव', "Today's Mandi Bhav", 'आज के मंडी भाव'),
      icon: Search,
    },
    {
      id: 'plants' as NavTab,
      label: tr('पीक माहिती', 'Plant Info', 'फसल जानकारी'),
      icon: Leaf,
      badge: tr('३६ पिके', '36 Crops', '36 फसलें'),
    },
    {
      id: 'forecast' as NavTab,
      label: tr('भाव वाढणार की कमी होणार?', 'Will Prices Rise or Fall?', 'भाव बढ़ेंगे या घटेंगे?'),
      icon: TrendingUp,
    },
    {
      id: 'arrivals' as NavTab,
      label: tr('बाजारात किती माल आला?', 'Daily Mandi Arrivals', 'दैनिक मंडी आवक'),
      icon: Truck,
    },
    {
      id: 'sync' as NavTab,
      label: tr('आजचे ताजे अपडेट', 'Fresh Updates', 'ताज़ा अपडेट'),
      icon: CheckCircle2,
    },
    {
      id: 'admin' as NavTab,
      label: tr('बाजार समित्यांची यादी', 'APMC Directory', 'मंडी प्रशासन'),
      icon: Building,
    },
  ];

  const activeLangOption = LANGUAGE_OPTIONS.find((o) => o.code === language) || LANGUAGE_OPTIONS[0];

  const isLight = theme === 'light';

  return (
    <header
      className={`motion-header-lock sticky top-0 z-50 backdrop-blur-md border-b shadow-sm transition-colors duration-200 ${
        isLight
          ? 'bg-[#FFFFFF]/92 border-[#E7E5E0] text-stone-900'
          : 'bg-[#0F1412]/92 border-[#26322D] text-stone-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            className="cursor-pointer group"
            onClick={() => setActiveTab('dashboard')}
          >
            <BajarBhavLogo size={42} language={language} lightMode={isLight} />
          </div>

          {/* Date & Language Dropdown */}
          <div className="flex items-center space-x-3">
            <div
              className={`hidden sm:flex items-center space-x-2 px-3 py-1 border rounded-lg text-xs ${
                isLight
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-medium'
                  : 'bg-stone-800 border-stone-700 text-stone-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{formattedDateTime}</span>
            </div>

            {/* Theme Toggle (Dark / Light) */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-stone-100 hover:bg-stone-200 border-stone-300 text-stone-800'
                  : 'bg-stone-800 hover:bg-stone-700 border-stone-700 text-stone-200'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-emerald-700" />
              )}
              <span className="hidden md:inline">
                {theme === 'dark' ? tr('प्रकाश', 'Light', 'लाइट') : tr('गडद', 'Dark', 'डार्क')}
              </span>
            </button>

            {/* Language Selector Dropdown */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 border border-emerald-600 text-white transition-colors cursor-pointer"
                title="Select Language / भाषा निवडा / भाषा चुनें"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{activeLangOption.label}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  className="absolute right-0 mt-2 w-48 bg-white text-stone-900 rounded-xl shadow-xl border border-stone-200 p-1.5 z-50"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const isSelected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'hover:bg-stone-100 text-stone-800'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-emerald-100' : 'text-stone-500'}`}>
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav
          className={`flex space-x-1 overflow-x-auto py-2.5 scrollbar-none border-t ${
            isLight ? 'border-stone-200' : 'border-emerald-500/20'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                    : isLight
                    ? 'text-stone-700 hover:text-emerald-900 hover:bg-emerald-50'
                    : 'text-stone-300 hover:text-white hover:bg-stone-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full uppercase tracking-wider font-bold ${
                      isActive
                        ? 'bg-emerald-800 text-emerald-100'
                        : isLight
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
