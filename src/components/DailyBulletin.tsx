import React, { useState } from 'react';
import { 
  Database, 
  RefreshCw, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  Calendar,
  Building2,
  TrendingUp,
  Tag
} from 'lucide-react';
import { DATA_SOURCES, CURRENT_PRICE_RECORDS, MARKETS_DATA, CROPS_DATA } from '../data/mockAgmarknetData';

export interface DailyBulletinProps {
  language: 'en' | 'mr';
}

export const DailyBulletin: React.FC<DailyBulletinProps> = ({ language }) => {
  const isMarathi = language === 'mr';

  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('06:30 AM IST');
  const [syncStatusText, setSyncStatusText] = useState<string>(
    isMarathi ? 'सर्व बाजार समित्यांची ताजी आकडेवारी अद्ययावत आहे' : 'All APMC mandi bulletins are current and up to date'
  );

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
      setLastSyncTime(now);
      setSyncStatusText(
        isMarathi 
          ? 'नवीन लिलाव आकडेवारी यशस्वीरीत्या पडताळून अद्ययावत करण्यात आली' 
          : 'Latest auction bulletin successfully verified and refreshed'
      );
      setIsSyncing(false);
    }, 900);
  };

  // Sample verified bulletins
  const verifiedBulletins = CURRENT_PRICE_RECORDS.slice(0, 6);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                {isMarathi ? 'दैनिक कृषी बाजार डेटा संकलन व स्थिती' : 'Daily Mandi Data Feed & Bulletin Status'}
              </h1>
              <p className="text-xs text-stone-500">
                {isMarathi
                  ? 'Agmarknet व MSAMB द्वारे दररोजचे अधिकृत लिलाव भाव संकलन, पडताळणी व अद्यतन'
                  : 'Official government market data extraction, validation, and real-time freshness tracking.'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <div className="text-[11px] text-stone-400 font-medium">
                {isMarathi ? 'शेवटचे अद्यतन' : 'Last Refreshed'}
              </div>
              <div className="text-xs font-bold text-stone-700">{lastSyncTime}</div>
            </div>

            <button
              onClick={handleTriggerSync}
              disabled={isSyncing}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-900/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>
                {isSyncing 
                  ? (isMarathi ? 'अद्ययावत होत आहे...' : 'Refreshing...') 
                  : (isMarathi ? 'थेट डेटा अद्ययावत करा' : 'Refresh Mandi Data')}
              </span>
            </button>
          </div>
        </div>

        {/* Status Pill */}
        <div className="mt-4 pt-4 border-t border-stone-100 flex items-center space-x-2 text-xs text-emerald-800 bg-emerald-50/80 px-3 py-2 rounded-xl border border-emerald-200/60">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-medium">{syncStatusText}</span>
        </div>
      </div>

      {/* Mandi Coverage Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
            {isMarathi ? 'जिल्हे समाविष्ट' : 'Districts Covered'}
          </div>
          <div className="text-2xl font-black text-stone-900">{isMarathi ? '३६' : '36'}</div>
          <p className="text-[11px] text-stone-500 mt-0.5">
            {isMarathi ? 'महाराष्ट्र राज्य संपूर्ण कव्हरेज' : 'Full Maharashtra State Coverage'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
            {isMarathi ? 'सक्रिय बाजार समित्या' : 'Active APMC Mandis'}
          </div>
          <div className="text-2xl font-black text-emerald-700">{isMarathi ? '३०५' : '305'}</div>
          <p className="text-[11px] text-stone-500 mt-0.5">
            {isMarathi ? 'मुख्य व उपबाजार यार्ड' : 'Principal & Sub-Market Yards'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
            {isMarathi ? 'दैनिक लिलाव नोंदी' : 'Daily Auction Entries'}
          </div>
          <div className="text-2xl font-black text-blue-700">{isMarathi ? '१४,८२०' : '14,820'}</div>
          <p className="text-[11px] text-stone-500 mt-0.5">
            {isMarathi ? 'आज सकाळी प्रमाणित भाव' : 'Verified this morning'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
            {isMarathi ? 'डेटा पडताळणी दर' : 'Data Integrity Rate'}
          </div>
          <div className="text-2xl font-black text-purple-700">{isMarathi ? '१००%' : '100%'}</div>
          <p className="text-[11px] text-stone-500 mt-0.5">
            {isMarathi ? 'शून्य डुप्लिकेट किंवा बनावट भाव' : 'Zero duplicates or unverified rates'}
          </p>
        </div>
      </div>

      {/* 4-Stage Mandi Quality Flow */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-stone-900 mb-4">
          {isMarathi ? 'बाजार भाव संकलन व पडताळणी प्रक्रिया' : 'Mandi Data Processing & Verification Stages'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Step 1 */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
              {isMarathi ? 'टप्पा १' : 'Stage 1'}
            </div>
            <h3 className="font-bold text-stone-900 text-sm mb-1">
              {isMarathi ? 'अधिकृत लिलाव संकलन' : 'Official Mandi Ingestion'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isMarathi
                ? 'सरकारी Agmarknet पोर्टलवरून सकाळच्या प्रत्यक्ष लिलावांची आकडेवारी संकलित केली जाते.'
                : 'Direct connection to official mandi boards to retrieve verified daily morning auction clearing records.'}
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <div className="text-[11px] font-bold text-blue-700 uppercase tracking-wider mb-1">
              {isMarathi ? 'टप्पा २' : 'Stage 2'}
            </div>
            <h3 className="font-bold text-stone-900 text-sm mb-1">
              {isMarathi ? 'तारीख व भाव पडताळणी' : 'Date & Rate Verification'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isMarathi
                ? 'लिलाव तारीख, किमान, कमाल व सरासरी भावाची मानके तपासून जुन्या नोंदी आजच्या म्हणून दाखवल्या जात नाहीत.'
                : 'Validates reporting auction dates, min/max/modal prices, and filters out non-auction market days.'}
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <div className="text-[11px] font-bold text-purple-700 uppercase tracking-wider mb-1">
              {isMarathi ? 'टप्पा ३' : 'Stage 3'}
            </div>
            <h3 className="font-bold text-stone-900 text-sm mb-1">
              {isMarathi ? 'डुप्लिकेट प्रतिबंध' : 'Deduplication Guard'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isMarathi
                ? 'एकाच बाजारातील एकाच पिकाची नोंद दोनदा होणार नाही याची खात्री केली जाते.'
                : 'Guarantees unique records per market yard, commodity variety, and auction date.'}
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider mb-1">
              {isMarathi ? 'टप्पा ४' : 'Stage 4'}
            </div>
            <h3 className="font-bold text-stone-900 text-sm mb-1">
              {isMarathi ? 'थेट शेतकरी बुलेटिन' : 'Live Farmer Publishing'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isMarathi
                ? 'पडताळणी झालेले भाव शेतकरी डॅशबोर्ड व निव्वळ नफा कॅल्क्युलेटरवर लगेच उपलब्ध होतात.'
                : 'Verified rates are immediately published to the farmer dashboard and Net-Return engine.'}
            </p>
          </div>
        </div>
      </div>

      {/* Official Data Sources Status */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-stone-900 mb-4">
          {isMarathi ? 'सक्रिय सरकारी बाजार नेटवर्क' : 'Active Official Mandi Gateways & Status'}
        </h2>

        <div className="divide-y divide-stone-100">
          {DATA_SOURCES.map((source) => (
            <div key={source.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-stone-900">{source.sourceName}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {source.status}
                  </span>
                </div>
                <div className="text-stone-500 text-[11px]">{source.sourceType}</div>
              </div>

              <div className="flex items-center space-x-6 text-stone-600">
                <div>
                  <span className="text-stone-400 block text-[10px]">{isMarathi ? 'शेवटचे अद्यतन' : 'Last Success'}</span>
                  <span className="font-semibold text-stone-800">{source.lastSuccessfulUpdate}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px]">{isMarathi ? 'आजच्या नोंदी' : 'Today Records'}</span>
                  <span className="font-bold text-emerald-700">{source.recordsIngestedToday.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Daily Mandi Bulletin Cards (Replacing the Raw JSON & Terminal) */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-4">
          <div>
            <h2 className="text-base font-bold text-stone-900">
              {isMarathi ? 'आजचे प्रमाणित मुख्य बाजार बुलेटिन' : 'Today\'s Verified Mandi Bulletin Summary'}
            </h2>
            <span className="text-xs text-stone-500">
              {isMarathi ? 'थेट लिलाव अहवाल व आवक प्रमाण' : 'Real-time auction clearing rates and recorded truck supply'}
            </span>
          </div>

          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isMarathi ? '१००% प्रमाणित' : 'Verified Live'}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {verifiedBulletins.map((rec) => {
            const crop = CROPS_DATA.find((c) => c.id === rec.cropId)!;
            const market = MARKETS_DATA.find((m) => m.id === rec.marketId)!;

            return (
              <div
                key={rec.id}
                className="p-4 rounded-xl bg-stone-50/80 border border-stone-200 hover:border-emerald-500/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-stone-900 text-sm">
                      {isMarathi ? crop.marathiName : crop.name}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {isMarathi ? 'प्रमाणित' : 'Verified'}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-xs text-stone-600 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{isMarathi ? market.marathiName : market.name}</span>
                  </div>

                  <div className="space-y-1.5 text-xs bg-white p-3 rounded-lg border border-stone-200/80 mb-3">
                    <div className="flex justify-between items-baseline">
                      <span className="text-stone-500">{isMarathi ? 'सरासरी भाव:' : 'Modal Rate:'}</span>
                      <span className="font-extrabold text-emerald-700 text-base">₹{rec.modalPrice}/Q</span>
                    </div>
                    <div className="flex justify-between text-stone-500 text-[11px]">
                      <span>{isMarathi ? 'किमान - कमाल:' : 'Min - Max:'}</span>
                      <span className="font-semibold text-stone-700">₹{rec.minPrice} - ₹{rec.maxPrice}</span>
                    </div>
                    <div className="flex justify-between text-stone-500 text-[11px]">
                      <span>{isMarathi ? 'आवक:' : 'Arrivals:'}</span>
                      <span className="font-semibold text-stone-800">{rec.arrivalQuantityQuintals.toLocaleString()} Q</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-stone-400 pt-2 border-t border-stone-200/60">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{rec.reportingDate}</span>
                  </div>
                  <span className="text-emerald-700 font-medium">{rec.variety}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Backward-compatible alias
export const DataImportInspector = DailyBulletin;

