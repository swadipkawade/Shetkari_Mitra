import React from 'react';
import { Truck, TrendingDown, TrendingUp, Info, Calendar } from 'lucide-react';
import { HISTORICAL_ONION_LASALGAON } from '../data/mockAgmarknetData';

export interface ArrivalTrendsProps {
  language: 'en' | 'mr';
}

export const ArrivalTrends: React.FC<ArrivalTrendsProps> = ({ language }) => {
  const isMarathi = language === 'mr';

  const data = HISTORICAL_ONION_LASALGAON;
  const maxArrival = Math.max(...data.map((d) => d.arrivalTonnes));
  const maxPrice = Math.max(...data.map((d) => d.modalPrice));
  const minPrice = Math.min(...data.map((d) => d.modalPrice));

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-stone-900 tracking-tight">
              {isMarathi ? 'बाजारात किती माल आला? (आवक व भाव)' : 'Daily Mandi Arrivals & Price Effect'}
            </h1>
            <p className="text-xs text-stone-500">
              {isMarathi
                ? 'बाजारात गाड्या जास्त आल्या की भाव मऊ होतो; माल कमी आला की भाव वाढतो. लासलगाव बाजाराचा प्रत्यक्ष अनुभव पाहा.'
                : 'When arrival truck volume surges, auction prices soften. Track how supply inflow impacts the daily rate.'}
            </p>
          </div>
        </div>

        {/* Real Life Tip */}
        <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-200/80 flex items-center space-x-2.5 text-xs text-blue-950 font-medium">
          <Info className="w-4 h-4 text-blue-700 shrink-0" />
          <span>
            {isMarathi
              ? 'शेतकरी ध्यानात ठेवा: आवक म्हणजे बाजारात सकाळी लिलावासाठी आलेली वाहने (ट्रक, पिकअप व ट्रॅक्टर ट्रॉली).'
              : 'Remember: "Arrivals" represents the physical truck and tractor supply entering the market yard each morning.'}
          </span>
        </div>
      </div>

      {/* Main Graph & Trend Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Column */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <div>
              <h2 className="text-base font-extrabold text-stone-900">
                {isMarathi ? 'मागील दिवसांतील आवक (टन) आणि भाव (₹)' : 'Recent Daily Inflow (Tonnes) vs Rate (₹/Q)'}
              </h2>
              <span className="text-xs text-stone-500 font-medium">
                {isMarathi ? 'कांदा - लासलगाव APMC बाजार' : 'Onion - Lasalgaon Mandi Yard'}
              </span>
            </div>

            <div className="flex items-center space-x-3 text-xs">
              <span className="flex items-center space-x-1 text-blue-700 font-bold">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-sm inline-block"></span>
                <span>{isMarathi ? 'आवक (टन)' : 'Inflow (Tonnes)'}</span>
              </span>
              <span className="flex items-center space-x-1 text-emerald-800 font-bold">
                <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full inline-block"></span>
                <span>{isMarathi ? 'भाव (₹/क्विंटल)' : 'Rate (₹/Q)'}</span>
              </span>
            </div>
          </div>

          {/* Bar & Line Composite Visualization */}
          <div className="mt-6 space-y-3">
            {data.slice(-8).map((item) => {
              const arrivalPct = (item.arrivalTonnes / maxArrival) * 100;
              const pricePct = ((item.modalPrice - minPrice) / (maxPrice - minPrice || 1)) * 100;

              return (
                <div key={item.date} className="space-y-1">
                  <div className="flex justify-between text-xs text-stone-700 font-bold">
                    <span className="flex items-center space-x-1 text-stone-500 font-medium">
                      <Calendar className="w-3 h-3 text-stone-400" />
                      <span>{item.date}</span>
                    </span>
                    <div className="space-x-4">
                      <span className="text-blue-700">{item.arrivalTonnes} {isMarathi ? 'टन माल' : 'Tonnes'}</span>
                      <span className="text-emerald-800">₹{item.modalPrice} {isMarathi ? '/क्विंटल' : '/Quintal'}</span>
                    </div>
                  </div>

                  {/* Dual Bar Track */}
                  <div className="grid grid-cols-2 gap-2 h-4">
                    {/* Arrival Bar */}
                    <div className="w-full bg-stone-100 rounded overflow-hidden">
                      <div
                        className="h-full bg-blue-400 rounded transition-all duration-300"
                        style={{ width: `${arrivalPct}%` }}
                      ></div>
                    </div>
                    {/* Price Bar */}
                    <div className="w-full bg-stone-100 rounded overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded transition-all duration-300"
                        style={{ width: `${Math.max(15, pricePct)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real Life Tips Card */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
            <h3 className="font-extrabold text-stone-900 text-base mb-3 flex items-center space-x-2">
              <TrendingDown className="w-5 h-5 text-amber-600" />
              <span>{isMarathi ? 'बाजाराचा खरा अनुभव' : 'Real Mandi Experience'}</span>
            </h3>

            <div className="space-y-3 text-xs text-stone-700 leading-relaxed font-medium">
              <p>
                {isMarathi ? (
                  <>
                    १. <strong>जास्त गाड्या आल्या की भाव मऊ:</strong> लासलगाव बाजारात जेव्हा कांद्याची आवक ७२० टनांवरून १,४५० टनांवर गेली, तेव्हा जास्त माल आल्याने व्यापारी भाव ₹२,८४० वरून ₹२,५८० वर आणतात.
                  </>
                ) : (
                  <>
                    1. <strong>Heavy Supply Softens Bids:</strong> When daily arrivals jumped from 720 to 1,450 tonnes, abundant supply softened the modal auction price from ₹2,840 to ₹2,580/Q.
                  </>
                )}
              </p>
              <p>
                {isMarathi ? (
                  <>
                    २. <strong>खरीप (पोळ) कांदा हंगाम:</strong> ऑक्टोबर महिन्यामध्ये नवीन लाल कांदा बाजारात येण्यास सुरुवात झाल्यामुळे बाजारात गाड्यांची गर्दी वाढते.
                  </>
                ) : (
                  <>
                    2. <strong>Kharif Harvest Window:</strong> Mid-October marks the start of the fresh red Kharif onion inflow, naturally increasing daily truck counts.
                  </>
                )}
              </p>
              <p>
                {isMarathi ? (
                  <>
                    ३. <strong>शेतकऱ्याचा फायदा:</strong> तुमच्याकडे कांदा चाळ असेल तर बाजारात एकदम गर्दी असताना घाईघाईने माल विकू नका. आवक थोडी स्थिरावल्यावर चांगला भाव मिळतो.
                  </>
                ) : (
                  <>
                    3. <strong>Storage Advice:</strong> If you have ventilated on-farm storage (Kanda Chawl), avoiding peak glut days helps you capture better price recoveries.
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="bg-stone-900 text-stone-200 p-5 rounded-2xl border border-stone-800">
            <div className="text-xs text-stone-400 uppercase tracking-wider font-bold mb-1">
              {isMarathi ? 'आज बाजारात आलेली वाहने' : 'Vehicles Entered Yard Today'}
            </div>
            <div className="text-2xl font-black text-emerald-400">
              {isMarathi ? 'सुमारे ३६० वाहने' : '~360 Vehicles'}
            </div>
            <div className="text-xs text-stone-300 mt-1 font-medium">
              {isMarathi ? '१४,५०० क्विंटल कांदा लासलगाव यार्डात आला' : '14,500 Quintals onion unloaded at Lasalgaon'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Backward-compatible alias
export const ArrivalAnalysis = ArrivalTrends;

