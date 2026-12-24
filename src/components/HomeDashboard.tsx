import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  TrendingUp,
  Search,
  Truck,
  ArrowRight,
  MapPin,
  Sprout,
  CheckCircle2,
  Building,
  Leaf,
  Share2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Language, NavTab } from './Navbar';
import {
  fetchMandiRates,
  getCommodityMarathiLabel,
  LiveMandiRecord,
} from '../services/mandiService';
import { PLANTS_24_DATA } from '../data/plants24Data';

interface HomeDashboardProps {
  setActiveTab: (tab: NavTab) => void;
  language: Language;
  onSelectMarketForSearch: (marketId: number) => void;
}

type PriceUnit = 'quintal' | 'kg' | 'mann';

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  setActiveTab,
  language,
}) => {
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  const [liveRecords, setLiveRecords] = useState<LiveMandiRecord[]>([]);
  const [mandiLoading, setMandiLoading] = useState(true);
  const [mandiError, setMandiError] = useState(false);
  const [unit, setUnit] = useState<PriceUnit>('quintal');
  const [counts, setCounts] = useState({ mandis: 0, crops: 0, rates: 0 });
  const rafRef = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetchMandiRates()
      .then(({ records }) => {
        if (!active) return;
        setLiveRecords(records);
        setMandiLoading(false);
        setMandiError(false);
      })
      .catch(() => {
        if (!active) return;
        setLiveRecords([]);
        setMandiLoading(false);
        setMandiError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const uniqueMarkets = new Set(liveRecords.map((r) => r.market)).size;
    const uniqueCrops = new Set(liveRecords.map((r) => r.commodity)).size;
    const totalRates = liveRecords.length;

    if (totalRates === 0) {
      setCounts({ mandis: 0, crops: 0, rates: 0 });
      return;
    }

    const start = performance.now();
    const duration = 420;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const e = easeOut(p);
      setCounts({
        mandis: Math.round(uniqueMarkets * e),
        crops: Math.round(uniqueCrops * e),
        rates: Math.round(totalRates * e),
      });
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [liveRecords]);

  const topRecords = React.useMemo(() => {
    const vegetableKeywords = [
      'onion',
      'tomato',
      'potato',
      'brinjal',
      'cabbage',
      'cauliflower',
      'bhindi',
      'ladies finger',
      'green chilli',
      'chilly',
      'garlic',
      'ginger',
      'coriander',
      'carrot',
      'bottle gourd',
      'bitter gourd',
      'cucumber',
      'cucumbar',
      'drumstick',
      'methi',
      'spinach',
      'peas',
      'raddish',
      'beans',
      'guar',
    ];

    const seenCommodities = new Set<string>();
    const distinctVegetableRecords: LiveMandiRecord[] = [];
    const distinctOtherRecords: LiveMandiRecord[] = [];

    for (const rec of liveRecords) {
      const key = rec.commodity.trim().toLowerCase();
      if (seenCommodities.has(key)) continue;
      seenCommodities.add(key);

      const isVegetable = vegetableKeywords.some((kw) => key.includes(kw));
      if (isVegetable) {
        distinctVegetableRecords.push(rec);
      } else {
        distinctOtherRecords.push(rec);
      }
    }

    return [...distinctVegetableRecords, ...distinctOtherRecords].slice(0, 15);
  }, [liveRecords]);

  const formatRate = (modalQuintal: number) => {
    if (unit === 'kg') return `₹${(modalQuintal / 100).toFixed(1)}`;
    if (unit === 'mann') return `₹${Math.round(modalQuintal * 0.4).toLocaleString('en-IN')}`;
    return `₹${modalQuintal.toLocaleString('en-IN')}`;
  };

  const unitLabel =
    unit === 'kg'
      ? tr('/किलो', '/kg', '/किग्रा')
      : unit === 'mann'
      ? tr('/४० किलो', '/40kg', '/40 किग्रा')
      : tr('/क्विंटल', '/Qtl', '/क्विंटल');

  return (
    <div ref={rootRef} className="space-y-8 pb-12 text-stone-900 dark:text-stone-100" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {/* Refined Editorial Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-[#1B4332] dark:bg-[#161D1A] text-white p-6 sm:p-9 shadow-sm border border-[#2D6A4F]/40 dark:border-[#26322D]">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-emerald-100">
            <Sprout className="w-3.5 h-3.5 text-emerald-300" />
            <span>
              {tr(
                'महाराष्ट्र व भारतभरातील अधिकृत APMC बाजारभाव',
                'Official APMC Mandi Rates across Maharashtra & India',
                'महाराष्ट्र व भारत की आधिकारिक एपीएमसी मंडी दरें'
              )}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-snug text-white">
            {tr(
              'आजचे अचूक बाजारभाव, आवक आणि पीक लागवड मार्गदर्शन',
              'Accurate Daily Mandi Rates, Arrivals & Crop Guidance',
              'आज के सटीक मंडी भाव, आवक और फसल मार्गदर्शन'
            )}
          </h1>

          <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
            {tr(
              'जिल्हानिहाय कृषी उत्पन्न बाजार समित्यांचे ताजे लिलाव दर, ७ दिवसांचा भाव कल आणि २४ पिकांची संपूर्ण ६-टप्पे लागवड माहिती एकाच ठिकाणी.',
              'Track verified APMC wholesale auction prices, 7-day price trends, daily arrivals, and complete 6-step cultivation guides for 24 crops.',
              'जिलेवार एपीएमसी मंडियों के ताज़ा नीलामी भाव, 7-दिन का भाव रुझान और 24 फसलों की 6-चरणीय खेती जानकारी एक ही स्थान पर।'
            )}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setActiveTab('search')}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-[#1B4332] hover:bg-stone-100 font-semibold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{tr('आजचे बाजारभाव पहा', "Today's Mandi Bhav", 'आज के मंडी भाव देखें')}</span>
            </button>

            <button
              onClick={() => setActiveTab('plants')}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#2D6A4F] hover:bg-[#367c5d] text-white border border-white/15 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Leaf className="w-4 h-4" />
              <span>{tr('पीक माहिती (३६ पिके)', 'Plant Info (36 Crops)', 'फसल जानकारी (36 फसलें)')}</span>
            </button>

            <button
              onClick={() => setActiveTab('forecast')}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="w-4 h-4 text-amber-300" />
              <span>{tr('भाव अंदाज', 'Price Forecast', 'भाव अनुमान')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Clean KPI Summary Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl p-4 sm:p-5 bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm">
          <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {tr('सक्रिय बाजार समित्या', 'Active APMC Mandis', 'सक्रिय एपीएमसी मंडियां')}
          </div>
          <div className="text-2xl font-bold text-stone-900 dark:text-white tabular-nums mt-1">{counts.mandis}</div>
        </div>

        <div className="rounded-xl p-4 sm:p-5 bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm">
          <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {tr('नोंदणीकृत पिके', 'Tracked Crops', 'पंजीकृत फसलें')}
          </div>
          <div className="text-2xl font-bold text-[#1B4332] dark:text-emerald-400 tabular-nums mt-1">{counts.crops}</div>
        </div>

        <div className="rounded-xl p-4 sm:p-5 bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm">
          <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {tr('आजच्या भाव नोंदी', 'Daily Rate Records', 'आज के भाव रिकॉर्ड')}
          </div>
          <div className="text-2xl font-bold text-stone-900 dark:text-white tabular-nums mt-1">{counts.rates}</div>
        </div>

        <div className="rounded-xl p-4 sm:p-5 bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm">
          <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {tr('डेटा स्रोत', 'Verified Feeds', 'प्रमाणित डेटा स्रोत')}
          </div>
          <div className="text-sm font-semibold text-[#1B4332] dark:text-emerald-400 mt-2 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>AGMARKNET • MSAMB</span>
          </div>
        </div>
      </section>

      {/* Highlighted Rates with 1-Click Price Unit Converter */}
      <section className="gsap-reveal-section rounded-2xl bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-[#1B4332] dark:text-emerald-400" />
              <span>{tr('आजचे प्रमुख बाजारभाव', 'Today’s Highlighted Mandi Rates', 'आज के प्रमुख मंडी भाव')}</span>
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              {tr('क्विंटल, किलो किंवा ४० किलो (मण) नुसार दर तपासा', 'Switch units between Quintal, kg, or 40kg Mann', 'क्विंटल, किलो या 40 किग्रा के अनुसार भाव देखें')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Unit Switcher */}
            <div className="inline-flex rounded-lg bg-[#F8F7F4] dark:bg-[#0F1412] p-0.5 border border-[#E7E5E0] dark:border-[#26322D] text-xs font-medium">
              {([
                { id: 'quintal', label: tr('क्विंटल', 'Quintal', 'क्विंटल') },
                { id: 'kg', label: tr('किलो', 'Per kg', 'किलो') },
                { id: 'mann', label: tr('४० किलो', '40 kg', '40 किग्रा') },
              ] as const).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnit(u.id)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    unit === u.id
                      ? 'bg-[#1B4332] text-white font-semibold'
                      : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('search')}
              className="text-xs font-semibold text-[#1B4332] dark:text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer ml-1"
            >
              <span>{tr('सर्व पहा', 'View All', 'सभी देखें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {mandiLoading ? (
          <div className="py-10 text-center flex flex-col items-center justify-center space-y-2.5">
            <Loader2 className="w-7 h-7 text-[#1B4332] dark:text-emerald-400 animate-spin" />
            <p className="text-sm font-semibold text-stone-700 dark:text-stone-200">
              Bajar bhav load hot ahe...
            </p>
          </div>
        ) : mandiError || topRecords.length === 0 ? (
          <div className="py-10 text-center flex flex-col items-center justify-center space-y-2">
            <AlertCircle className="w-8 h-8 text-amber-500" />
            <p className="text-sm font-semibold text-stone-700 dark:text-stone-200">
              Aajcha bajar bhav ajun update zala nahi, thodya velane try kara
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] bg-[#F8F7F4]/70 dark:bg-[#0F1412]/70 hover:border-[#2D6A4F] dark:hover:border-emerald-500/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-white">
                      {isMarathi(language) ? getCommodityMarathiLabel(rec.commodity) : rec.commodity}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#1B4332] dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                      {rec.arrival_date}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab('search')}
                    className="mt-1.5 text-xs text-stone-600 dark:text-stone-400 hover:text-[#1B4332] dark:hover:text-emerald-400 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#2D6A4F] dark:text-emerald-400" />
                    <span className="line-clamp-1">{rec.market}, {rec.district}</span>
                  </button>
                  <div className="mt-1 text-[11px] text-stone-500 dark:text-stone-400 flex items-center space-x-3">
                    <span>Kami: {formatRate(rec.min_price)}</span>
                    <span>Jast: {formatRate(rec.max_price)}</span>
                  </div>
                </div>

                <div className="flex items-end justify-between pt-2.5 border-t border-[#E7E5E0] dark:border-[#26322D]">
                  <div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400">
                      {tr('सरासरी भाव (Sarasari Bhav)', 'Modal Price', 'मॉडल भाव')}
                    </div>
                    <div className="text-lg font-bold text-[#1B4332] dark:text-emerald-400 tabular-nums">
                      {formatRate(rec.modal_price)}
                      <span className="text-[11px] font-normal text-stone-500 dark:text-stone-400 ml-1">{unitLabel}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `🌾 *शेतकरी मित्र बाजारभाव*\nPik: ${getCommodityMarathiLabel(rec.commodity)}\nMandi: ${rec.market}\nJilha: ${rec.district}\nSarasari Bhav: ${formatRate(rec.modal_price)} ${unitLabel}\nTarikh: ${rec.arrival_date}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={tr('WhatsApp वर शेअर करा', 'Share on WhatsApp', 'WhatsApp पर शेयर करें')}
                      className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => setActiveTab('search')}
                      className="px-3 py-1.5 rounded-lg bg-stone-900 dark:bg-stone-800 hover:bg-[#1B4332] text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      {tr('बाजार तपासा', 'View Mandi', 'मंडी देखें')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Plant Info Section Preview */}
      <section className="gsap-reveal-section rounded-2xl bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm border border-[#E7E5E0] dark:border-[#26322D] shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-[#1B4332] dark:text-emerald-400" />
            <span>
              {tr(
                'पीक माहिती: हंगाम, ६-टप्पे लागवड व सल्ला',
                'Plant Info: Seasons, 6-Step Cultivation & Guide',
                'फसल जानकारी: मौसम, 6-चरणीय खेती व सलाह'
              )}
            </span>
          </h2>
          <button
            onClick={() => setActiveTab('plants')}
            className="text-xs font-semibold text-[#1B4332] dark:text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
          >
            <span>{tr('सर्व ३६ पिके पहा', 'View All 36 Crops', 'सभी 36 फसलें देखें')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLANTS_24_DATA.slice(0, 6).map((plant) => (
            <div
              key={plant.id}
              onClick={() => setActiveTab('plants')}
              className="p-4 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] bg-[#F8F7F4]/70 dark:bg-[#0F1412]/70 hover:border-[#2D6A4F] dark:hover:border-emerald-500/50 flex flex-col justify-between gap-2.5 cursor-pointer transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-[#1B4332] dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                    {plant.season}
                  </span>
                  <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">{plant.duration}</span>
                </div>
                <div className="text-sm font-bold text-stone-900 dark:text-white">
                  {plant.name[language] || plant.name.en}
                </div>
                <p className="text-[11px] text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                  {plant.pesticideSolution[language] || plant.pesticideSolution.en}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E7E5E0] dark:border-[#26322D] text-[11px]">
                <span className="font-medium text-[#1B4332] dark:text-emerald-400">{plant.yield}</span>
                <span className="font-semibold text-stone-800 dark:text-stone-200 flex items-center space-x-1">
                  <span>{tr('६-टप्पे पहा', '6-Step Guide', '6-चरण देखें')}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="gsap-reveal-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => setActiveTab('plants')}
          className="text-left bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm p-5 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] hover:border-[#2D6A4F] shadow-sm cursor-pointer space-y-2 transition-colors"
        >
          <Leaf className="w-5 h-5 text-[#1B4332] dark:text-emerald-400" />
          <div className="font-bold text-stone-900 dark:text-white text-sm">
            {tr('पीक माहिती (३६ पिके)', 'Plant Info (36 Crops)', 'फसल जानकारी (36 फसलें)')}
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {tr(
              'हंगामानुसार ३६ पिकांची ६-टप्पे लागवड, खते व रोग-कीड नियंत्रण माहिती.',
              '6-step cultivation guides, seasons, and pest care for 36 crops.',
              'मौसम के अनुसार 36 फसलों की 6-चरणीय खेती और कीट नियंत्रण जानकारी।'
            )}
          </p>
        </button>

        <button
          onClick={() => setActiveTab('forecast')}
          className="text-left bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm p-5 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] hover:border-[#2D6A4F] shadow-sm cursor-pointer space-y-2 transition-colors"
        >
          <TrendingUp className="w-5 h-5 text-[#1B4332] dark:text-emerald-400" />
          <div className="font-bold text-stone-900 dark:text-white text-sm">
            {tr('भाव वाढणार की कमी होणार?', '7-Day Price Forecast', 'भाव बढ़ेंगे या घटेंगे?')}
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {tr(
              'ऐतिहासिक आकडेवारीवरून आगामी आठवड्याचा भाव अंदाज पहा.',
              'View 7-day price trend predictions with confidence intervals.',
              'पिछले आंकड़ों के आधार पर अगले 7 दिनों का भाव अनुमान देखें।'
            )}
          </p>
        </button>

        <button
          onClick={() => setActiveTab('arrivals')}
          className="text-left bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm p-5 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] hover:border-[#B45309] shadow-sm cursor-pointer space-y-2 transition-colors"
        >
          <Truck className="w-5 h-5 text-[#B45309] dark:text-amber-400" />
          <div className="font-bold text-stone-900 dark:text-white text-sm">
            {tr('बाजारात किती माल आला?', 'Daily Mandi Arrivals', 'दैनिक मंडी आवक')}
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {tr(
              'प्रमुख बाजार समित्यांमधील आवक आणि पुरवठा कल तपासा.',
              'Track daily produce inflow and supply volume across major APMCs.',
              'प्रमुख एपीएमसी मंडियों में दैनिक आवक और आपूर्ति रुझान देखें।'
            )}
          </p>
        </button>

        <button
          onClick={() => setActiveTab('admin')}
          className="text-left bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-sm p-5 rounded-xl border border-[#E7E5E0] dark:border-[#26322D] hover:border-[#2D6A4F] shadow-sm cursor-pointer space-y-2 transition-colors"
        >
          <Building className="w-5 h-5 text-[#1B4332] dark:text-emerald-400" />
          <div className="font-bold text-stone-900 dark:text-white text-sm">
            {tr('बाजार समित्यांची यादी', 'APMC Directory', 'मंडी प्रशासन')}
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {tr(
              'जिल्हानिहाय बाजार समित्यांचे पत्ते व कामकाजाचे दिवस पहा.',
              'Browse APMC market yards, operating days, and feed status.',
              'जिलेवार मंडी पते, कार्य दिवस और फ़ीड स्थिति देखें।'
            )}
          </p>
        </button>
      </section>
    </div>
  );
};

function isMarathi(lang: Language) {
  return lang === 'mr';
}
