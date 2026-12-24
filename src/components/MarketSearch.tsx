import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  MapPin,
  Calendar,
  AlertCircle,
  RotateCcw,
  Star,
  Download,
  Share2,
  Loader2,
} from 'lucide-react';
import {
  fetchMandiRates,
  getCommodityMarathiLabel,
  LiveMandiRecord,
} from '../services/mandiService';

interface MarketSearchProps {
  language: 'en' | 'mr';
  initialMarketId?: number;
}

export const MarketSearch: React.FC<MarketSearchProps> = ({
  language,
}) => {
  const isMarathi = language === 'mr';

  const [records, setRecords] = useState<LiveMandiRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [selectedCommodity, setSelectedCommodity] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [unit, setUnit] = useState<'quintal' | 'kg' | 'mann'>('quintal');
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('shetkari_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setHasError(false);

    fetchMandiRates()
      .then(({ records: liveRecords }) => {
        if (!active) return;
        setRecords(liveRecords);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setRecords([]);
        setHasError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('shetkari_watchlist', JSON.stringify(watchlist));
    } catch {
      // ignore
    }
  }, [watchlist]);

  const toggleWatchlist = (recordId: string) => {
    setWatchlist((prev) =>
      prev.includes(recordId) ? prev.filter((id) => id !== recordId) : [...prev, recordId]
    );
  };

  // Unique districts sorted alphabetically
  const availableDistricts = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.district) set.add(r.district);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  // Unique commodities preserving priority order from API
  const availableCommodities = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    records.forEach((r) => {
      if (r.commodity && !seen.has(r.commodity)) {
        seen.add(r.commodity);
        list.push(r.commodity);
      }
    });
    return list;
  }, [records]);

  const handleResetFilters = () => {
    setSelectedDistrict('');
    setSelectedCommodity('');
    setSearchTerm('');
    setWatchlistOnly(false);
  };

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      if (watchlistOnly && !watchlist.includes(record.id)) {
        return false;
      }

      if (selectedDistrict && record.district !== selectedDistrict) {
        return false;
      }

      if (selectedCommodity && record.commodity !== selectedCommodity) {
        return false;
      }

      if (searchTerm.trim()) {
        const query = searchTerm.trim().toLowerCase();
        const marathiCommodity = getCommodityMarathiLabel(record.commodity).toLowerCase();
        const matchesCommodity =
          record.commodity.toLowerCase().includes(query) ||
          marathiCommodity.includes(query);
        const matchesDistrict = record.district.toLowerCase().includes(query);
        const matchesMarket = record.market.toLowerCase().includes(query);
        const matchesVariety = record.variety.toLowerCase().includes(query);
        if (!matchesCommodity && !matchesDistrict && !matchesMarket && !matchesVariety) {
          return false;
        }
      }

      return true;
    });
  }, [records, selectedDistrict, selectedCommodity, searchTerm, watchlistOnly, watchlist]);

  const formatUnitVal = (quintalRate: number) => {
    if (unit === 'kg') return `₹${(quintalRate / 100).toFixed(1)}`;
    if (unit === 'mann') return `₹${Math.round(quintalRate * 0.4).toLocaleString('en-IN')}`;
    return `₹${quintalRate.toLocaleString('en-IN')}`;
  };

  const unitSuffix = unit === 'kg' ? '/kg' : unit === 'mann' ? '/40kg' : ' Rs/Quintal';

  const handleExportCsv = () => {
    const header = [
      'Pik (Commodity)',
      'Variety',
      'Mandi (Market)',
      'Jilha (District)',
      'Kami Bhav (Min Rs/Quintal)',
      'Jast Bhav (Max Rs/Quintal)',
      'Sarasari Bhav (Modal Rs/Quintal)',
      'Tarikh (Date)',
    ];
    const rows = filteredRecords.map((r) =>
      [
        `"${r.commodity}"`,
        `"${r.variety}"`,
        `"${r.market}"`,
        `"${r.district}"`,
        r.min_price,
        r.max_price,
        r.modal_price,
        `"${r.arrival_date}"`,
      ].join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shetkari-mitr-mandi-rates.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-[#161D1A] rounded-2xl border border-stone-200 dark:border-[#26322D] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white tracking-tight">
              {isMarathi ? 'आजचे बाजारभाव शोधा (महाराष्ट्र)' : "Find Today's Mandi Bhav (Maharashtra)"}
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              {isMarathi
                ? 'अधिकृत Agmarknet (data.gov.in) वरून थेट महाराष्ट्र बाजार समित्यांचे दर'
                : 'Live Maharashtra APMC auction rates from official Agmarknet (data.gov.in)'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWatchlistOnly((w) => !w)}
              className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                watchlistOnly
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                  : 'bg-stone-50 dark:bg-[#0F1412] hover:bg-stone-100 dark:hover:bg-stone-800 border-stone-200 dark:border-[#26322D] text-stone-700 dark:text-stone-200'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${watchlistOnly ? 'fill-amber-500 text-amber-500' : 'text-stone-400'}`} />
              <span>{isMarathi ? `जतन केलेले (${watchlist.length})` : `Watchlist (${watchlist.length})`}</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredRecords.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] disabled:opacity-40 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'CSV डाउनलोड' : 'Export CSV'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetFilters}
              className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'रीसेट' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Filter Controls: Pik & Jilha + Search */}
        <div className="mt-6 pt-6 border-t border-stone-100 dark:border-[#26322D] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* 1. Pik (Commodity) Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
              १. {isMarathi ? 'पीक (Pik)' : 'Pik (Commodity)'}
            </label>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              aria-label="Select Pik"
              className="w-full text-xs font-semibold bg-stone-50 dark:bg-[#0F1412] border border-stone-300 dark:border-[#26322D] rounded-xl px-3 py-2.5 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="">{isMarathi ? '-- सर्व पिके --' : '-- All Pik --'}</option>
              {availableCommodities.map((commodity) => (
                <option key={commodity} value={commodity}>
                  {getCommodityMarathiLabel(commodity)}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Jilha (District) Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
              २. {isMarathi ? 'जिल्हा (Jilha)' : 'Jilha (District)'}
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              aria-label="Select Jilha"
              className="w-full text-xs font-semibold bg-stone-50 dark:bg-[#0F1412] border border-stone-300 dark:border-[#26322D] rounded-xl px-3 py-2.5 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="">{isMarathi ? '-- सर्व जिल्हे --' : '-- All Jilha --'}</option>
              {availableDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Search by Pik or Jilha or Mandi */}
          <div className="sm:col-span-2 lg:col-span-1">
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
              ३. {isMarathi ? 'पीक किंवा जिल्हा शोधा' : 'Search Pik / Jilha'}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  isMarathi
                    ? 'उदा. Onion, कांदा, Nashik, Pune...'
                    : 'e.g. Onion, Soyabean, Nashik, Pune...'
                }
                className="w-full text-xs pl-10 pr-4 py-2.5 bg-stone-50 dark:bg-[#0F1412] border border-stone-300 dark:border-[#26322D] rounded-xl text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Quick Pik Chips for Mobile & Desktop */}
        {availableCommodities.length > 0 && (
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCommodity('')}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCommodity === ''
                  ? 'bg-[#1B4332] text-white border-[#1B4332]'
                  : 'bg-stone-50 dark:bg-[#0F1412] text-stone-700 dark:text-stone-300 border-stone-200 dark:border-[#26322D] hover:border-emerald-500'
              }`}
            >
              {isMarathi ? 'सर्व पिके' : 'All'}
            </button>
            {availableCommodities.slice(0, 8).map((commodity) => (
              <button
                key={commodity}
                type="button"
                onClick={() =>
                  setSelectedCommodity((prev) => (prev === commodity ? '' : commodity))
                }
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedCommodity === commodity
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-stone-50 dark:bg-[#0F1412] text-stone-700 dark:text-stone-300 border-stone-200 dark:border-[#26322D] hover:border-emerald-500'
                }`}
              >
                {getCommodityMarathiLabel(commodity)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="bg-white dark:bg-[#161D1A] rounded-2xl border border-stone-200 dark:border-[#26322D] overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-stone-100 dark:border-[#26322D] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-stone-900 dark:text-white text-base">
              {isMarathi ? 'ताजे बाजार भाव (Bajar Bhav)' : 'Live Mandi Price List'}
            </span>
            {!loading && !hasError && (
              <span className="text-xs bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full">
                {filteredRecords.length} {isMarathi ? 'नोंदी' : 'Records'}
              </span>
            )}
          </div>

          <div className="inline-flex rounded-lg bg-stone-100 dark:bg-[#0F1412] p-0.5 border border-stone-200 dark:border-[#26322D] text-xs font-medium">
            {([
              { id: 'quintal', label: isMarathi ? 'क्विंटल' : 'Quintal' },
              { id: 'kg', label: isMarathi ? 'किलो' : 'Per kg' },
              { id: 'mann', label: isMarathi ? '४० किलो' : '40 kg' },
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
        </div>

        {loading ? (
          <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-8 h-8 text-[#1B4332] dark:text-emerald-400 animate-spin" />
            <p className="text-sm font-semibold text-stone-700 dark:text-stone-200">
              Bajar bhav load hot ahe...
            </p>
          </div>
        ) : hasError || records.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800 dark:text-stone-100 mb-1">
              Aajcha bajar bhav ajun update zala nahi, thodya velane try kara
            </h3>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800 dark:text-stone-100 mb-1">
              Aajcha bajar bhav ajun update zala nahi, thodya velane try kara
            </h3>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-xs font-bold bg-[#1B4332] text-white rounded-xl hover:bg-[#2D6A4F] cursor-pointer"
            >
              {isMarathi ? 'सर्व बाजारभाव पाहा' : 'Show All Markets'}
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-stone-100 dark:divide-[#26322D]">
              {filteredRecords.map((record) => (
                <div key={record.id} className="p-4 space-y-3">
                  {/* Row 1: Pik + Tarikh */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-stone-900 dark:text-white leading-snug">
                        {getCommodityMarathiLabel(record.commodity)}
                      </div>
                      {record.variety && record.variety !== 'Other' && (
                        <div className="text-[11px] text-stone-500 dark:text-stone-400">
                          {record.variety}
                        </div>
                      )}
                    </div>
                    <span className="shrink-0 inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-stone-100 dark:bg-[#0F1412] border border-stone-200 dark:border-[#26322D] text-[11px] font-medium text-stone-600 dark:text-stone-300">
                      <Calendar className="w-3 h-3 text-stone-400" />
                      <span>{record.arrival_date}</span>
                    </span>
                  </div>

                  {/* Row 2: Mandi & Jilha */}
                  <div className="text-xs text-stone-700 dark:text-stone-300 space-y-0.5">
                    <div className="font-semibold text-stone-900 dark:text-stone-100">
                      Mandi: {record.market}
                    </div>
                    <div className="text-stone-500 dark:text-stone-400 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>Jilha: {record.district}</span>
                    </div>
                  </div>

                  {/* Row 3: Highlighted Sarasari Bhav + Kami/Jast Bhav */}
                  <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 p-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                        Sarasari Bhav (सरासरी भाव)
                      </div>
                      <div className="text-lg font-black text-[#1B4332] dark:text-emerald-300 tabular-nums">
                        {formatUnitVal(record.modal_price)}
                        <span className="text-xs font-semibold ml-1">{unitSuffix}</span>
                      </div>
                    </div>
                    <div className="text-right text-xs space-y-0.5 tabular-nums">
                      <div className="text-stone-600 dark:text-stone-300">
                        <span className="text-stone-500 dark:text-stone-400">Kami: </span>
                        <span className="font-bold">{formatUnitVal(record.min_price)}</span>
                      </div>
                      <div className="text-stone-600 dark:text-stone-300">
                        <span className="text-stone-500 dark:text-stone-400">Jast: </span>
                        <span className="font-bold">{formatUnitVal(record.max_price)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Actions */}
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => toggleWatchlist(record.id)}
                      className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg font-semibold text-xs border transition-colors cursor-pointer ${
                        watchlist.includes(record.id)
                          ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 text-amber-800 dark:text-amber-300'
                          : 'bg-stone-50 dark:bg-[#0F1412] border-stone-200 dark:border-[#26322D] text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${watchlist.includes(record.id) ? 'fill-amber-500 text-amber-500' : 'text-stone-400'}`} />
                      <span>{watchlist.includes(record.id) ? (isMarathi ? 'जतन केले' : 'Saved') : (isMarathi ? 'जतन' : 'Save')}</span>
                    </button>

                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `🌾 *शेतकरी मित्र बाजारभाव*\nPik: ${getCommodityMarathiLabel(record.commodity)}\nMandi: ${record.market}\nJilha: ${record.district}\nKami Bhav: ₹${record.min_price} Rs/Quintal\nJast Bhav: ₹${record.max_price} Rs/Quintal\nSarasari Bhav: ₹${record.modal_price} Rs/Quintal\nTarikh: ${record.arrival_date}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 dark:bg-[#0F1412] text-[11px] font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-[#26322D]">
                    <th className="py-3 px-4">Pik</th>
                    <th className="py-3 px-4">Mandi &amp; Jilha</th>
                    <th className="py-3 px-4 text-right">Kami Bhav</th>
                    <th className="py-3 px-4 text-right">Jast Bhav</th>
                    <th className="py-3 px-4 text-right text-emerald-900 dark:text-emerald-400">Sarasari Bhav</th>
                    <th className="py-3 px-4">Tarikh</th>
                    <th className="py-3 px-4 text-center">{isMarathi ? 'कृती' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-[#26322D] text-xs">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-stone-50 dark:hover:bg-[#0F1412]/60 transition-colors">
                      {/* Pik */}
                      <td className="py-3 px-4">
                        <div className="font-extrabold text-stone-900 dark:text-white">
                          {getCommodityMarathiLabel(record.commodity)}
                        </div>
                        {record.variety && record.variety !== 'Other' && (
                          <div className="text-[11px] text-stone-500 dark:text-stone-400">{record.variety}</div>
                        )}
                      </td>

                      {/* Mandi & Jilha */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-stone-900 dark:text-stone-100">
                          {record.market}
                        </div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-stone-400" />
                          <span>{record.district}</span>
                        </div>
                      </td>

                      {/* Kami Bhav */}
                      <td className="py-3 px-4 text-right font-semibold text-stone-600 dark:text-stone-300 tabular-nums">
                        {formatUnitVal(record.min_price)} {unitSuffix}
                      </td>

                      {/* Jast Bhav */}
                      <td className="py-3 px-4 text-right font-semibold text-stone-600 dark:text-stone-300 tabular-nums">
                        {formatUnitVal(record.max_price)} {unitSuffix}
                      </td>

                      {/* Sarasari Bhav (Highlighted) */}
                      <td className="py-3 px-4 text-right tabular-nums">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/70 font-bold text-sm text-[#1B4332] dark:text-emerald-300">
                          {formatUnitVal(record.modal_price)} {unitSuffix}
                        </span>
                      </td>

                      {/* Tarikh */}
                      <td className="py-3 px-4 text-stone-600 dark:text-stone-300 font-medium">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-stone-400" />
                          <span>{record.arrival_date}</span>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex items-center space-x-1.5">
                          <button
                            type="button"
                            onClick={() => toggleWatchlist(record.id)}
                            className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg font-semibold text-xs border transition-colors cursor-pointer ${
                              watchlist.includes(record.id)
                                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 text-amber-800 dark:text-amber-300'
                                : 'bg-stone-50 dark:bg-[#0F1412] hover:bg-stone-100 border-stone-200 dark:border-[#26322D] text-stone-700 dark:text-stone-300'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${watchlist.includes(record.id) ? 'fill-amber-500 text-amber-500' : 'text-stone-400'}`} />
                            <span>{watchlist.includes(record.id) ? (isMarathi ? 'जतन केले' : 'Saved') : (isMarathi ? 'जतन' : 'Save')}</span>
                          </button>

                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              `🌾 *शेतकरी मित्र बाजारभाव*\nPik: ${getCommodityMarathiLabel(record.commodity)}\nMandi: ${record.market}\nJilha: ${record.district}\nKami Bhav: ₹${record.min_price} Rs/Quintal\nJast Bhav: ₹${record.max_price} Rs/Quintal\nSarasari Bhav: ₹${record.modal_price} Rs/Quintal\nTarikh: ${record.arrival_date}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={isMarathi ? 'WhatsApp वर शेअर करा' : 'Share on WhatsApp'}
                            className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span className="hidden xl:inline">WhatsApp</span>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
