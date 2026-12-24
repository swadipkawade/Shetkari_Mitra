import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Calendar, 
  AlertCircle, 
  RotateCcw,
  Star,
  Download,
  Share2
} from 'lucide-react';
import { 
  STATES_DATA, 
  DISTRICTS_DATA, 
  TALUKAS_DATA, 
  MARKETS_DATA, 
  CROPS_DATA, 
  CURRENT_PRICE_RECORDS 
} from '../data/mockAgmarknetData';

interface MarketSearchProps {
  language: 'en' | 'mr';
  initialMarketId?: number;
}

export const MarketSearch: React.FC<MarketSearchProps> = ({
  language,
  initialMarketId,
}) => {
  const isMarathi = language === 'mr';

  // Location filter state
  const [selectedStateId, setSelectedStateId] = useState<number>(1); // Default Maharashtra
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(102); // Default Nashik
  const [selectedTalukaId, setSelectedTalukaId] = useState<number | ''>(''); // Optional
  const [selectedMarketId, setSelectedMarketId] = useState<number | ''>(initialMarketId || '');
  const [selectedCropId, setSelectedCropId] = useState<number | ''>('');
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

  // Dependent cascading data
  const availableDistricts = useMemo(() => {
    return DISTRICTS_DATA.filter((d) => d.stateId === selectedStateId);
  }, [selectedStateId]);

  const availableTalukas = useMemo(() => {
    if (!selectedDistrictId) return [];
    return TALUKAS_DATA.filter((t) => t.districtId === selectedDistrictId);
  }, [selectedDistrictId]);

  const availableMarkets = useMemo(() => {
    let markets = MARKETS_DATA;
    if (selectedDistrictId) {
      markets = markets.filter((m) => m.districtId === selectedDistrictId);
    }
    if (selectedTalukaId) {
      markets = markets.filter((m) => m.talukaId === selectedTalukaId);
    }
    return markets;
  }, [selectedDistrictId, selectedTalukaId]);

  // Handlers for cascades
  const handleStateChange = (stateId: number) => {
    setSelectedStateId(stateId);
    const districts = DISTRICTS_DATA.filter((d) => d.stateId === stateId);
    const firstDistrict = districts.length > 0 ? districts[0].id : 0;
    setSelectedDistrictId(firstDistrict);
    setSelectedTalukaId('');
    setSelectedMarketId('');
  };

  const handleDistrictChange = (districtId: number) => {
    setSelectedDistrictId(districtId);
    setSelectedTalukaId('');
    setSelectedMarketId('');
  };

  const handleResetFilters = () => {
    setSelectedStateId(1);
    setSelectedDistrictId(101);
    setSelectedTalukaId('');
    setSelectedMarketId('');
    setSelectedCropId('');
    setSearchTerm('');
  };

  // Filtered price records
  const filteredRecords = useMemo(() => {
    return CURRENT_PRICE_RECORDS.filter((record) => {
      const market = MARKETS_DATA.find((m) => m.id === record.marketId);
      const crop = CROPS_DATA.find((c) => c.id === record.cropId);
      if (!market || !crop) return false;

      // Watchlist filter
      if (watchlistOnly && !watchlist.includes(record.id)) {
        return false;
      }

      // Filter by market
      if (selectedMarketId && record.marketId !== selectedMarketId) {
        return false;
      } else if (!selectedMarketId && selectedDistrictId && market.districtId !== selectedDistrictId) {
        return false;
      }

      // Filter by crop
      if (selectedCropId && record.cropId !== selectedCropId) {
        return false;
      }

      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesCrop = crop.name.toLowerCase().includes(query) || crop.marathiName.toLowerCase().includes(query);
        const matchesMarket = market.name.toLowerCase().includes(query) || market.marathiName.toLowerCase().includes(query);
        const matchesVariety = record.variety.toLowerCase().includes(query);
        if (!matchesCrop && !matchesMarket && !matchesVariety) return false;
      }

      return true;
    });
  }, [selectedDistrictId, selectedMarketId, selectedCropId, searchTerm, watchlistOnly, watchlist]);

  const formatUnitVal = (quintalRate: number) => {
    if (unit === 'kg') return `₹${(quintalRate / 100).toFixed(1)}`;
    if (unit === 'mann') return `₹${Math.round(quintalRate * 0.4).toLocaleString('en-IN')}`;
    return `₹${quintalRate.toLocaleString('en-IN')}`;
  };

  const unitSuffix = unit === 'kg' ? '/kg' : unit === 'mann' ? '/40kg' : '/Q';

  const handleExportCsv = () => {
    const header = ['Crop', 'Variety', 'Market', 'District', 'Min(Rs/Q)', 'Max(Rs/Q)', 'Modal(Rs/Q)', 'Arrival(Q)', 'Date'];
    const rows = filteredRecords.map((r) => {
      const m = MARKETS_DATA.find((mk) => mk.id === r.marketId);
      const c = CROPS_DATA.find((cr) => cr.id === r.cropId);
      const d = DISTRICTS_DATA.find((dt) => dt.id === m?.districtId);
      return [
        `"${c?.name || ''}"`,
        `"${r.variety}"`,
        `"${m?.name || ''}"`,
        `"${d?.name || ''}"`,
        r.minPrice,
        r.maxPrice,
        r.modalPrice,
        r.arrivalQuantityQuintals,
        r.reportingDate,
      ].join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shetkari-mitr-mandi-rates.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-stone-900 tracking-tight">
              {isMarathi ? 'आजचे बाजारभाव शोधा' : 'Find Today\'s Mandi Bhav'}
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              {isMarathi
                ? 'जिल्हा आणि बाजार समिती निवडून आजचे ताजे लिलाव भाव तपासा (क्विंटल व किलोमध्ये)'
                : 'Select your district and APMC market to check today\'s actual auction rates.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWatchlistOnly((w) => !w)}
              className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                watchlistOnly
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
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
              onClick={handleResetFilters}
              className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'रीसेट' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Real Life Filter Controls */}
        <div className="mt-6 pt-6 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* 1. State Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              १. {isMarathi ? 'राज्य' : 'State'}
            </label>
            <select
              value={selectedStateId}
              onChange={(e) => handleStateChange(Number(e.target.value))}
              aria-label="Select State"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {STATES_DATA.map((s) => (
                <option key={s.id} value={s.id}>
                  {isMarathi ? s.marathiName : s.name}
                </option>
              ))}
            </select>
          </div>

          {/* 2. District Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              २. {isMarathi ? 'जिल्हा' : 'District'}
            </label>
            <select
              value={selectedDistrictId}
              onChange={(e) => handleDistrictChange(Number(e.target.value))}
              aria-label="Select District"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {availableDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {isMarathi ? d.marathiName : d.name}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Taluka Selector (Optional) */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              ३. {isMarathi ? 'तालुका (ऐच्छिक)' : 'Taluka (Optional)'}
            </label>
            <select
              value={selectedTalukaId}
              onChange={(e) => setSelectedTalukaId(e.target.value ? Number(e.target.value) : '')}
              aria-label="Select Taluka"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="">
                {availableTalukas.length > 0 
                  ? (isMarathi ? '-- सर्व तालुके --' : '-- All Talukas --') 
                  : (isMarathi ? '-- थेट बाजार समिती निवडा --' : '-- Direct APMC --')}
              </option>
              {availableTalukas.map((t) => (
                <option key={t.id} value={t.id}>
                  {isMarathi ? t.marathiName : t.name}
                </option>
              ))}
            </select>
          </div>

          {/* 4. APMC Market Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              ४. {isMarathi ? 'बाजार समिती' : 'APMC Mandi'}
            </label>
            <select
              value={selectedMarketId}
              onChange={(e) => setSelectedMarketId(e.target.value ? Number(e.target.value) : '')}
              aria-label="Select APMC Mandi"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="">{isMarathi ? '-- जिल्ह्यातील सर्व बाजार --' : '-- All Mandis in District --'}</option>
              {availableMarkets.map((m) => (
                <option key={m.id} value={m.id}>
                  {isMarathi ? m.marathiName : m.name}
                </option>
              ))}
            </select>
          </div>

          {/* 5. Crop Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              ५. {isMarathi ? 'शेतमाल' : 'Crop'}
            </label>
            <select
              value={selectedCropId}
              onChange={(e) => setSelectedCropId(e.target.value ? Number(e.target.value) : '')}
              aria-label="Select Crop"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="">{isMarathi ? '-- सर्व पिके --' : '-- All Crops --'}</option>
              {CROPS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {isMarathi ? c.marathiName : c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Search */}
        <div className="mt-4 relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              isMarathi
                ? 'कांदा, टोमॅटो, बटाटा किंवा बाजाराचे नाव लिहा (उदा. लासलगाव, पुणे)...'
                : 'Type crop or mandi name (e.g. Onion, Tomato, Lasalgaon, Pune)...'
            }
            className="w-full text-xs pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-stone-900 text-base">
              {isMarathi ? 'उपलब्ध बाजार भाव' : 'Live Mandi Price List'}
            </span>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
              {filteredRecords.length} {isMarathi ? 'बाजार' : 'Mandis'}
            </span>
          </div>

          <div className="inline-flex rounded-lg bg-stone-100 p-0.5 border border-stone-200 text-xs font-medium">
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
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800 mb-1">
              {isMarathi ? 'या निवडीसाठी आजचा लिलाव भाव उपलब्ध नाही' : 'No Price Recorded for Selected Filter'}
            </h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto mb-4">
              {isMarathi
                ? 'काही बाजार समित्यांमध्ये काही वारी लिलाव नसतो. कृपया दुसरा शेजारील बाजार किंवा तालुका निवडून पाहा.'
                : 'Some markets do not hold auctions every day. Please check a neighboring APMC mandi.'}
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 text-xs font-bold bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 cursor-pointer"
            >
              {isMarathi ? 'सर्व बाजारभाव पाहा' : 'Show All Markets'}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 text-[11px] font-bold text-stone-700 uppercase tracking-wider border-b border-stone-200">
                  <th className="py-3 px-4">{isMarathi ? 'शेतमाल व वाण' : 'Commodity & Variety'}</th>
                  <th className="py-3 px-4">{isMarathi ? 'बाजार समिती व जिल्हा' : 'APMC Mandi & District'}</th>
                  <th className="py-3 px-4 text-right">{isMarathi ? 'कमी दर (Min)' : 'Min Rate'}</th>
                  <th className="py-3 px-4 text-right">{isMarathi ? 'जास्त दर (Max)' : 'Max Rate'}</th>
                  <th className="py-3 px-4 text-right text-emerald-900">{isMarathi ? 'सरासरी भाव (जास्त विकला)' : 'Most Common Rate'}</th>
                  <th className="py-3 px-4 text-right">{isMarathi ? 'आज आलेला माल' : 'Arrivals (Q)'}</th>
                  <th className="py-3 px-4">{isMarathi ? 'तारीख' : 'Date'}</th>
                  <th className="py-3 px-4 text-center">{isMarathi ? 'खरा नफा काढा' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs">
                {filteredRecords.map((record) => {
                  const crop = CROPS_DATA.find((c) => c.id === record.cropId)!;
                  const market = MARKETS_DATA.find((m) => m.id === record.marketId)!;
                  const district = DISTRICTS_DATA.find((d) => d.id === market.districtId)!;

                  return (
                    <tr key={record.id} className="hover:bg-stone-50 transition-colors">
                      {/* Crop */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2.5">
                          <img
                            src={crop.imageUrl}
                            alt={crop.name}
                            className="w-9 h-9 rounded-xl object-cover border border-stone-200 shrink-0"
                          />
                          <div>
                            <div className="font-extrabold text-stone-900">
                              {isMarathi ? crop.marathiName : crop.name}
                            </div>
                            <div className="text-[11px] text-stone-500">{record.variety}</div>
                          </div>
                        </div>
                      </td>

                      {/* Market */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-stone-900">
                          {isMarathi ? market.marathiName : market.name}
                        </div>
                        <div className="text-[11px] text-stone-500 flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-stone-400" />
                          <span>{isMarathi ? district.marathiName : district.name}</span>
                        </div>
                      </td>

                      {/* Min Price */}
                      <td className="py-3 px-4 text-right font-semibold text-stone-600 tabular-nums">
                        {formatUnitVal(record.minPrice)}
                      </td>

                      {/* Max Price */}
                      <td className="py-3 px-4 text-right font-semibold text-stone-600 tabular-nums">
                        {formatUnitVal(record.maxPrice)}
                      </td>

                      {/* Modal Price */}
                      <td className="py-3 px-4 text-right tabular-nums">
                        <div className="font-bold text-sm text-[#1B4332]">
                          {formatUnitVal(record.modalPrice)} {unitSuffix}
                        </div>
                        <div className="text-[11px] text-stone-500 font-medium">
                          (₹{(record.modalPrice / 100).toFixed(1)} / {isMarathi ? 'किलो' : 'kg'})
                        </div>
                      </td>

                      {/* Arrivals */}
                      <td className="py-3 px-4 text-right font-bold text-stone-800">
                        {record.arrivalQuantityQuintals.toLocaleString('en-IN')} {isMarathi ? 'क्विंटल' : 'Q'}
                      </td>

                      {/* Date */}
                      <td className="py-3 px-4 text-stone-600 font-medium">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-stone-400" />
                          <span>{record.reportingDate}</span>
                        </div>
                      </td>

                      {/* Action: Save to Watchlist + WhatsApp Share */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex items-center space-x-1.5">
                          <button
                            type="button"
                            onClick={() => toggleWatchlist(record.id)}
                            className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg font-semibold text-xs border transition-colors cursor-pointer ${
                              watchlist.includes(record.id)
                                ? 'bg-amber-50 border-amber-300 text-amber-800'
                                : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${watchlist.includes(record.id) ? 'fill-amber-500 text-amber-500' : 'text-stone-400'}`} />
                            <span>{watchlist.includes(record.id) ? (isMarathi ? 'जतन केले' : 'Saved') : (isMarathi ? 'जतन' : 'Save')}</span>
                          </button>

                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              isMarathi
                                ? `🌾 *शेतकरी मित्र बाजारभाव*\nपीक: ${crop.marathiName} (${record.variety})\nबाजार: ${market.marathiName}\nसरासरी दर: ₹${record.modalPrice}/क्विंटल (₹${(record.modalPrice / 100).toFixed(1)}/किलो)\nदिनांक: ${record.reportingDate}`
                                : `🌾 *Shetkari Mitr Mandi Rate*\nCrop: ${crop.name} (${record.variety})\nMarket: ${market.name}\nModal Price: ₹${record.modalPrice}/Qtl (₹${(record.modalPrice / 100).toFixed(1)}/kg)\nDate: ${record.reportingDate}`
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
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
