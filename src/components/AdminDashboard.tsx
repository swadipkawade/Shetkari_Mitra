import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  CheckCircle2, 
  Award,
  Clock
} from 'lucide-react';
import { MARKETS_DATA, CROPS_DATA, DISTRICTS_DATA, CURRENT_PRICE_RECORDS } from '../data/mockAgmarknetData';

interface AdminDashboardProps {
  language: 'en' | 'mr';
}

interface CertificationInfo {
  certificateNo: string;
  authority: string;
  validUntil: string;
  status: 'Certified' | 'Pending';
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ language }) => {
  const isMarathi = language === 'mr';

  const [activeAdminTab, setActiveAdminTab] = useState<'markets' | 'crops' | 'prices' | 'certification'>('markets');
  const [markets, setMarkets] = useState(MARKETS_DATA);
  const [isAddMarketOpen, setIsAddMarketOpen] = useState(false);
  const [newMarketName, setNewMarketName] = useState('');
  const [newMarketDistrict, setNewMarketDistrict] = useState(101);
  const [newMarketLicenseNo, setNewMarketLicenseNo] = useState('');

  const [certifications, setCertifications] = useState<Record<number, CertificationInfo>>(() => {
    const initial: Record<number, CertificationInfo> = {};
    MARKETS_DATA.forEach((m, idx) => {
      initial[m.id] = {
        certificateNo: `MH-APMC-${202600 + m.id}`,
        authority: m.marketType === 'Private Mandi' ? 'MSAMB Private Mandi Board' : 'MSAMB / AGMARKNET',
        validUntil: '2027-12-31',
        status: idx % 5 === 4 ? 'Pending' : 'Certified',
      };
    });
    return initial;
  });

  const handleAddMarket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMarketName.trim()) return;

    const newId = markets.length + 100;
    const newMarket = {
      id: newId,
      name: newMarketName,
      marathiName: newMarketName,
      districtId: newMarketDistrict,
      address: 'Newly Registered Private APMC Yard',
      marketType: 'Private Mandi' as const,
      operatingDays: 'Mon to Sat',
      latitude: 19.0,
      longitude: 74.0,
      isActive: true,
    };

    setMarkets([newMarket, ...markets]);
    setCertifications((prev) => ({
      ...prev,
      [newId]: {
        certificateNo: newMarketLicenseNo.trim() || `PVT-APMC-${202600 + newId}`,
        authority: 'MSAMB Private Mandi License',
        validUntil: '2027-12-31',
        status: 'Pending',
      },
    }));
    setNewMarketName('');
    setNewMarketLicenseNo('');
    setIsAddMarketOpen(false);
  };

  const toggleCertification = (marketId: number) => {
    setCertifications((prev) => {
      const current = prev[marketId] || {
        certificateNo: `MH-APMC-${202600 + marketId}`,
        authority: 'MSAMB / AGMARKNET',
        validUntil: '2027-12-31',
        status: 'Pending' as const,
      };
      return {
        ...prev,
        [marketId]: {
          ...current,
          status: current.status === 'Certified' ? 'Pending' : 'Certified',
        },
      };
    });
  };

  const certifiedCount = markets.filter((m) => certifications[m.id]?.status === 'Certified').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                {isMarathi ? 'बाजार समिती प्रशासन व यार्ड व्यवस्थापन' : 'APMC Mandi Administration & Registry'}
              </h1>
              <p className="text-xs text-stone-500">
                {isMarathi
                  ? 'स्थानिक बाजार समित्या, खाजगी APMC, पिके आणि प्रमाणन व्यवस्थापन'
                  : 'Manage registered market yards, private APMCs, certifications, and official price reports.'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsAddMarketOpen(true)}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isMarathi ? 'खाजगी APMC जोडा' : 'Add Private APMC'}</span>
            </button>
          </div>
        </div>

        {/* Admin Navigation */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-stone-100">
          {[
            { id: 'markets', label: isMarathi ? 'APMC बाजार समित्या' : 'APMC Mandis', count: markets.length },
            { id: 'certification', label: isMarathi ? 'APMC प्रमाणन' : 'APMC Certification', count: certifiedCount },
            { id: 'crops', label: isMarathi ? 'नोंदणीकृत पिके' : 'Registered Crops', count: CROPS_DATA.length },
            { id: 'prices', label: isMarathi ? 'आजचे लिलाव अहवाल' : 'Today\'s Auction Reports', count: CURRENT_PRICE_RECORDS.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeAdminTab === tab.id
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-200 text-stone-800 font-bold">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Add Private APMC Modal */}
      {isAddMarketOpen && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-bold text-stone-900 mb-4">
              {isMarathi ? 'नवीन खाजगी बाजार समिती (Private APMC) नोंदणी' : 'Register New Private APMC'}
            </h3>
            <form onSubmit={handleAddMarket} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  {isMarathi ? 'खाजगी बाजार समितीचे नाव' : 'Private APMC Market Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isMarathi ? 'उदा. सह्याद्री खाजगी कृषी बाजार' : 'e.g. Sahyadri Private Agri Mandi'}
                  value={newMarketName}
                  onChange={(e) => setNewMarketName(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  {isMarathi ? 'जिल्हा' : 'District'}
                </label>
                <select
                  value={newMarketDistrict}
                  onChange={(e) => setNewMarketDistrict(Number(e.target.value))}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  {DISTRICTS_DATA.filter((d) => d.stateId === 1).map((d) => (
                    <option key={d.id} value={d.id}>
                      {isMarathi ? d.marathiName : d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  {isMarathi ? 'खाजगी APMC परवाना क्रमांक (ऐच्छिक)' : 'Private APMC License No. (Optional)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. PVT-MH-2026-108"
                  value={newMarketLicenseNo}
                  onChange={(e) => setNewMarketLicenseNo(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddMarketOpen(false)}
                  className="px-3 py-2 rounded-xl text-stone-600 bg-stone-100 hover:bg-stone-200 font-semibold cursor-pointer"
                >
                  {isMarathi ? 'रद्द करा' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-white bg-emerald-600 hover:bg-emerald-500 font-semibold cursor-pointer"
                >
                  {isMarathi ? 'नोंद जतन करा' : 'Save Private APMC'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Markets Table */}
      {activeAdminTab === 'markets' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-100 font-bold text-sm text-stone-900">
            {isMarathi ? 'नोंदणीकृत बाजार समिती यादी' : 'Registered APMC Mandi Master List'}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-[11px] text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 px-4">{isMarathi ? 'बाजार समिती' : 'Market Yard'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'जिल्हा' : 'District'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'यार्ड प्रकार' : 'Yard Type'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'कामकाजाचे दिवस' : 'Operating Schedule'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'स्थिती' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {markets.map((m) => {
                  const district = DISTRICTS_DATA.find((d) => d.id === m.districtId);
                  return (
                    <tr key={m.id} className="hover:bg-stone-50">
                      <td className="py-2.5 px-4 font-bold text-stone-900">
                        {isMarathi ? m.marathiName : m.name}
                      </td>
                      <td className="py-2.5 px-4 text-stone-600">
                        {isMarathi ? district?.marathiName : district?.name}
                      </td>
                      <td className="py-2.5 px-4 text-stone-600">{m.marketType}</td>
                      <td className="py-2.5 px-4 text-stone-500">{m.operatingDays}</td>
                      <td className="py-2.5 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {isMarathi ? 'सक्रिय' : 'Active'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* APMC Certification Tab */}
      {activeAdminTab === 'certification' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-100 flex items-center justify-between">
            <div className="flex items-center space-x-2 font-bold text-sm text-stone-900">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>
                {isMarathi
                  ? 'APMC व खाजगी बाजार समिती प्रमाणन स्थिती'
                  : 'APMC & Private Mandi Certification Registry'}
              </span>
            </div>
            <span className="text-xs text-stone-500">
              {isMarathi
                ? `प्रमाणित: ${certifiedCount} / ${markets.length}`
                : `Certified: ${certifiedCount} / ${markets.length}`}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-[11px] text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 px-4">{isMarathi ? 'बाजार समिती' : 'Market Yard'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'प्रकार' : 'Type'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'प्रमाणपत्र / परवाना क्र.' : 'Certificate / License No.'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'प्रमाणन संस्था' : 'Authority'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'स्थिती' : 'Status'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'कृती' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {markets.map((m) => {
                  const cert = certifications[m.id];
                  const isCertified = cert?.status === 'Certified';
                  return (
                    <tr key={m.id} className="hover:bg-stone-50">
                      <td className="py-2.5 px-4 font-bold text-stone-900">
                        {isMarathi ? m.marathiName : m.name}
                      </td>
                      <td className="py-2.5 px-4 text-stone-600">{m.marketType}</td>
                      <td className="py-2.5 px-4 font-mono text-stone-700">{cert?.certificateNo}</td>
                      <td className="py-2.5 px-4 text-stone-600">{cert?.authority}</td>
                      <td className="py-2.5 px-4">
                        {isCertified ? (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{isMarathi ? 'प्रमाणित' : 'Certified'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                            <Clock className="w-3 h-3" />
                            <span>{isMarathi ? 'प्रलंबित' : 'Pending'}</span>
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4">
                        <button
                          onClick={() => toggleCertification(m.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                            isCertified
                              ? 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          {isCertified
                            ? isMarathi ? 'प्रलंबित करा' : 'Mark Pending'
                            : isMarathi ? 'प्रमाणित करा' : 'Approve & Certify'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Crops Table */}
      {activeAdminTab === 'crops' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-100 font-bold text-sm text-stone-900">
            {isMarathi ? 'नोंदणीकृत शेतमाल व वाण' : 'Registered Commodities & Varieties'}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-[11px] text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 px-4">{isMarathi ? 'शेतमाल' : 'Commodity'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'वर्ग' : 'Category'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'वाण / व्हरायटी' : 'Varieties'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'प्रमाणित एकक' : 'Unit'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {CROPS_DATA.map((c) => (
                  <tr key={c.id} className="hover:bg-stone-50">
                    <td className="py-2.5 px-4 font-bold text-stone-900">
                      {isMarathi ? c.marathiName : c.name}
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-stone-100 text-stone-700">
                        {c.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-stone-600">{c.varieties.join(', ')}</td>
                    <td className="py-2.5 px-4 text-stone-800 font-semibold">{c.defaultUnit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Prices Table */}
      {activeAdminTab === 'prices' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-100 font-bold text-sm text-stone-900">
            {isMarathi ? 'आजचे प्रमाणित लिलाव दर अहवाल' : 'Today\'s Verified Auction Rate Reports'}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-[11px] text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 px-4">{isMarathi ? 'तारीख' : 'Date'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'शेतमाल' : 'Commodity'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'बाजार समिती' : 'APMC Mandi'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'सरासरी भाव' : 'Modal Price'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'किमान - कमाल' : 'Min - Max'}</th>
                  <th className="py-2.5 px-4">{isMarathi ? 'स्थिती' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {CURRENT_PRICE_RECORDS.slice(0, 10).map((p) => {
                  const crop = CROPS_DATA.find((c) => c.id === p.cropId);
                  const market = MARKETS_DATA.find((m) => m.id === p.marketId);
                  return (
                    <tr key={p.id} className="hover:bg-stone-50">
                      <td className="py-2.5 px-4 text-stone-600">{p.reportingDate}</td>
                      <td className="py-2.5 px-4 font-bold text-stone-900">
                        {isMarathi ? crop?.marathiName : crop?.name}
                      </td>
                      <td className="py-2.5 px-4 text-stone-700">
                        {isMarathi ? market?.marathiName : market?.name}
                      </td>
                      <td className="py-2.5 px-4 font-extrabold text-emerald-700 text-sm">
                        ₹{p.modalPrice}/Q
                      </td>
                      <td className="py-2.5 px-4 text-stone-600">
                        ₹{p.minPrice} - ₹{p.maxPrice}
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{isMarathi ? 'प्रमाणित' : 'Verified'}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
