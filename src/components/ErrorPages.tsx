import React from 'react';
import { Sprout, CloudOff, Home, RefreshCw, Leaf, Tractor } from 'lucide-react';
import { Language } from './Navbar';

interface ErrorPageProps {
  code: 404 | 503;
  language: Language;
  onGoHome: () => void;
  onGoPlants: () => void;
  onRetry?: () => void;
}

export const ErrorPages: React.FC<ErrorPageProps> = ({
  code,
  language,
  onGoHome,
  onGoPlants,
  onRetry,
}) => {
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  if (code === 404) {
    return (
      <div className="py-12 px-4 flex items-center justify-center animate-page-enter">
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 max-w-lg w-full text-center shadow-lg space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Sprout className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800">
              404 • {tr('रस्ता चुकला', 'Field Path Not Found', 'रास्ता नहीं मिला')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              {tr('ही शेती वाट सापडली नाही!', 'Oops! This Farm Route Was Not Found', 'यह कृषि पृष्ठ उपलब्ध नहीं है!')}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {tr(
                'तुम्ही शोधत असलेले पान शेतात हलवले असावे किंवा अस्तित्वात नाही. मुख्य पानावर किंवा पीक माहितीवर परत जा.',
                'The agricultural page you are looking for may have been harvested or moved. Return to the home dashboard or explore 24 crop guides.',
                'आप जो पृष्ठ खोज रहे हैं वह हटाया जा चुका है या उपलब्ध नहीं है। होम पेज या फसल जानकारी पर वापस जाएं।'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onGoHome}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>{tr('मुख्य पानावर जा', 'Back to Home', 'होम पर जाएं')}</span>
            </button>
            <button
              onClick={onGoPlants}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              <Leaf className="w-4 h-4 text-emerald-400" />
              <span>{tr('पीक माहिती पहा', 'View Plant Info', 'फसल जानकारी देखें')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 flex items-center justify-center animate-page-enter">
      <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 max-w-lg w-full text-center shadow-lg space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto relative">
          <Tractor className="w-8 h-8" />
          <CloudOff className="w-4 h-4 text-rose-600 absolute -top-1 -right-1" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">
            503 • {tr('बाजार समिती सर्व्हर देखभाल', 'APMC Feed Maintenance', 'मंडी सर्वर रखरखाव')}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            {tr('तात्पुरती कृषी सेवा बंद आहे', 'Mandi Service Temporarily Unavailable', 'कृषि सेवा अस्थायी रूप से अनुपलब्ध है')}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {tr(
              'AGMARKNET व MSAMB लिलाव आकडेवारी अद्ययावत करण्याचे काम सुरू आहे. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
              'Our APMC auction feed is currently syncing fresh mandi prices and weather records. Please retry in a moment.',
              'AGMARKNET और MSAMB मंडी भाव डेटा अपडेट किया जा रहा है। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onRetry || onGoHome}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{tr('पुन्हा प्रयत्न करा', 'Retry Connection', 'पुनः प्रयास करें')}</span>
          </button>
          <button
            onClick={onGoHome}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>{tr('मुख्य पान', 'Home', 'होम')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
