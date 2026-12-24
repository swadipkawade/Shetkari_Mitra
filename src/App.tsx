/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar, NavTab, Language } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { 
  PhoneCall, 
  Clock, 
  MapPin, 
  CheckCircle2,
  Code2,
  Mail
} from 'lucide-react';
import { BajarBhavLogo } from './components/BajarBhavLogo';

const AgriScrollScene = lazy(() => import('./components/AgriScrollScene'));
const MarketSearch = lazy(() =>
  import('./components/MarketSearch').then((m) => ({ default: m.MarketSearch }))
);
const PriceForecast = lazy(() =>
  import('./components/PriceForecast').then((m) => ({ default: m.PriceForecast }))
);
const ArrivalTrends = lazy(() =>
  import('./components/ArrivalTrends').then((m) => ({ default: m.ArrivalTrends }))
);
const DailyBulletin = lazy(() =>
  import('./components/DailyBulletin').then((m) => ({ default: m.DailyBulletin }))
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const PlantGuideTab = lazy(() =>
  import('./components/PlantGuideTab').then((m) => ({ default: m.PlantGuideTab }))
);
const ErrorPages = lazy(() =>
  import('./components/ErrorPages').then((m) => ({ default: m.ErrorPages }))
);

const ROUTE_TO_TAB: Record<string, NavTab> = {
  '/': 'dashboard',
  '/home': 'dashboard',
  '/mandi-bhav': 'search',
  '/plant-info': 'plants',
  '/price-forecast': 'forecast',
  '/arrivals': 'arrivals',
  '/daily-updates': 'sync',
  '/apmc-admin': 'admin',
};

const TAB_TO_ROUTE: Partial<Record<NavTab, string>> = {
  dashboard: '/',
  search: '/mandi-bhav',
  plants: '/plant-info',
  forecast: '/price-forecast',
  arrivals: '/arrivals',
  sync: '/daily-updates',
  admin: '/apmc-admin',
};

function resolveTabFromPath(pathname: string): NavTab {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '').toLowerCase() : '/';
  return ROUTE_TO_TAB[normalized] ?? '404';
}

export default function App() {
  const [activeTab, setActiveTabState] = useState<NavTab>(() =>
    resolveTabFromPath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const setActiveTab = (tab: NavTab) => {
    setActiveTabState(tab);
    const targetRoute = TAB_TO_ROUTE[tab];
    if (targetRoute && typeof window !== 'undefined' && window.location.pathname !== targetRoute) {
      window.history.pushState({ tab }, '', targetRoute);
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setActiveTabState(resolveTabFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bajarbhav_language') as Language | null;
      if (saved === 'en' || saved === 'mr' || saved === 'hi') return saved;
    } catch {
      // ignore
    }
    return 'mr'; // Marathi (Default)
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('shetkarimitr_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch {
      // ignore
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('shetkarimitr_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);
  const [initialMarketIdForSearch, setInitialMarketIdForSearch] = useState<number | undefined>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem('bajarbhav_language', language);
    } catch {
      // ignore
    }
  }, [language]);

  const legacyLang: 'en' | 'mr' = language === 'mr' ? 'mr' : 'en';
  const isDevanagari = language === 'mr' || language === 'hi';
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  const handleSelectMarketForSearch = (marketId: number) => {
    setInitialMarketIdForSearch(marketId);
    setActiveTab('search');
  };

  const [showBgScene, setShowBgScene] = useState(false);

  useEffect(() => {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let cancelled = false;
    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(
        () => {
          if (!cancelled) setShowBgScene(true);
        },
        { timeout: 1500 }
      );
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(() => {
      if (!cancelled) setShowBgScene(true);
    }, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen relative ${isDark ? 'bg-[#0F1412] text-stone-100' : 'bg-[#F8F7F4] text-stone-900'} flex flex-col font-sans animate-fade-in ${isDevanagari ? 'font-marathi' : ''}`}>
      {/* Deferred 3D Scroll-Driven Agriculture Background */}
      {showBgScene && (
        <Suspense fallback={null}>
          <AgriScrollScene theme={theme} />
        </Suspense>
      )}

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      {/* Main Content Area with Page Load Animation */}
      <main key={activeTab} className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 animate-page-enter dark-scope">
        {activeTab === 'dashboard' && (
          <HomeDashboard
            setActiveTab={setActiveTab}
            language={language}
            onSelectMarketForSearch={handleSelectMarketForSearch}
          />
        )}

        <Suspense
          fallback={
            <div className="py-12 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
            </div>
          }
        >
          {activeTab === 'search' && (
            <MarketSearch
              language={legacyLang}
              initialMarketId={initialMarketIdForSearch}
            />
          )}

          {activeTab === 'plants' && (
            <PlantGuideTab language={language} />
          )}

          {activeTab === 'forecast' && (
            <PriceForecast language={legacyLang} />
          )}

          {activeTab === 'arrivals' && (
            <ArrivalTrends language={legacyLang} />
          )}

          {activeTab === 'sync' && (
            <DailyBulletin language={legacyLang} />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard language={legacyLang} />
          )}

          {(activeTab === '404' || activeTab === '503') && (
            <ErrorPages
              code={activeTab === '503' ? 503 : 404}
              language={language}
              onGoHome={() => setActiveTab('dashboard')}
              onGoPlants={() => setActiveTab('plants')}
              onRetry={() => setActiveTab('dashboard')}
            />
          )}
        </Suspense>
      </main>

      {/* Production Farmer-Focused Footer */}
      <footer className="relative z-10 bg-stone-900 text-stone-300 border-t border-emerald-500/20 text-xs py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-stone-800">
            {/* Column 1: Brand & Mandi Assistance */}
            <div className="space-y-3">
              <BajarBhavLogo size={36} language={language} />
              <p className="text-xs text-stone-400 leading-relaxed">
                {tr(
                  'शेतकऱ्यांना योग्य बाजारपेठ निवडून कमाल निव्वळ नफा मिळवून देणारी कृषी भाव गुप्तवार्ता प्रणाली. फळे, भाजीपाला व कडधान्यांचे अधिकृत दैनिक लिलाव दर.',
                  'Empowering farmers with transparent APMC wholesale market intelligence, freight-adjusted net return comparisons, and supply arrival trends.',
                  'किसानों को सही मंडी चुनकर अधिकतम शुद्ध मुनाफ़ा दिलाने वाली कृषि भाव प्रणाली। फल, सब्ज़ियों और दलहन के दैनिक नीलामी भाव।'
                )}
              </p>
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs pt-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {tr(
                    'अधिकृत कृषी बाजार समिती लिलाव नोंदी',
                    'Official APMC Mandi Auction Records',
                    'आधिकारिक एपीएमसी मंडी नीलामी रिकॉर्ड'
                  )}
                </span>
              </div>
            </div>

            {/* Column 2: Farmer Quick Access */}
            <div className="space-y-2">
              <div className="font-bold text-white text-xs uppercase tracking-wider mb-2">
                {tr('शेतकरी उपयुक्त सेवा', 'Farmer Mandi Services', 'किसान उपयोगी सेवाएं')}
              </div>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => setActiveTab('plants')} className="hover:text-emerald-400 cursor-pointer flex items-center space-x-1.5">
                    <span className="text-emerald-500">•</span>
                    <span>{tr('पीक माहिती व दैनिक वेळापत्रक', 'Plant Info & Daily Schedule', 'फसल जानकारी व दैनिक समय')}</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('search')} className="hover:text-emerald-400 cursor-pointer flex items-center space-x-1.5">
                    <span className="text-emerald-500">•</span>
                    <span>{tr('जिल्हा व बाजार समितीनुसार भाव शोध', 'Mandi Spot Price Search', 'जिला व मंडी भाव खोज')}</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('forecast')} className="hover:text-emerald-400 cursor-pointer flex items-center space-x-1.5">
                    <span className="text-emerald-500">•</span>
                    <span>{tr('आगामी आठवड्याचा भाव कल अंदाज', '7-Day Price Trend Forecast', '7-दिन भाव अनुमान')}</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('arrivals')} className="hover:text-emerald-400 cursor-pointer flex items-center space-x-1.5">
                    <span className="text-emerald-500">•</span>
                    <span>{tr('बाजारात किती माल आला? (आवक)', 'Daily Mandi Arrivals', 'दैनिक मंडी आवक')}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Helplines & Market Yard Hours */}
            <div className="space-y-3">
              <div className="font-bold text-white text-xs uppercase tracking-wider">
                {tr('शेतकरी मदत व संपर्क', 'Farmer Support & Hours', 'किसान सहायता व समय')}
              </div>
              <div className="p-3 bg-stone-800/90 rounded-xl border border-stone-700/80 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-stone-200">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <strong>{tr('किसान कॉल सेंटर:', 'Kisan Call Centre:', 'किसान कॉल सेंटर:')}</strong> 1800-180-1551
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-stone-300">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{tr('मुख्य लिलाव वेळ: सकाळी ६:०० ते दुपारी २:००', 'Auction Hours: 06:00 AM - 02:00 PM', 'नीलामी समय: सुबह 6:00 - दोपहर 2:00')}</span>
                </div>
                <div className="flex items-center space-x-2 text-stone-300">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{tr('महाराष्ट्र व भारतभरातील प्रमुख APMC मंड्या', 'Major APMC Mandis across Maharashtra & India', 'महाराष्ट्र व भारत की प्रमुख एपीएमसी मंडियां')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-2">
            <div>
              {tr(
                '© २०२६ शेतकरी मित्र (Shetkari Mitr). भारतीय शेतकरी व कृषी उत्पन्न बाजार समित्यांसाठी समर्पित.',
                '© 2026 Shetkari Mitr. Dedicated to Indian Farmers and APMC Wholesale Markets.',
                '© 2026 शेतकरी मित्र (Shetkari Mitr)। भारतीय किसानों और एपीएमसी मंडियों को समर्पित।'
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-stone-400">
              <span>
                {tr(
                  'अधिकृत AGMARKNET व MSAMB प्रमाणित दैनिक लिलाव अहवाल',
                  'Verified Daily Wholesale Auction Feeds',
                  'प्रमाणित दैनिक थोक नीलामी फ़ीड'
                )}
              </span>
              <a
                href="mailto:swadipkawade0@gmail.com"
                aria-label="Developer Contact: swadipkawade0@gmail.com"
                title="Developer Contact: swadipkawade0@gmail.com"
                className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-stone-800 hover:bg-emerald-900/70 border border-stone-700 hover:border-emerald-500/60 text-stone-200 hover:text-emerald-300 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <Mail className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="font-medium">swadipkawade0@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
