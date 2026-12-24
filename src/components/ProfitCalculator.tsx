import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles,
  Info,
  Fuel,
  ArrowRight
} from 'lucide-react';
import { 
  CROPS_DATA, 
  DISTRICTS_DATA, 
  VEHICLES_DATA, 
  MARKETS_DATA,
  CURRENT_PRICE_RECORDS 
} from '../data/mockAgmarknetData';
import { calculateNetReturnsForCrop } from '../services/marketAnalytics';
import { VehicleOption } from '../types';

export interface ProfitCalculatorProps {
  language: 'en' | 'mr';
  selectedCropId: number;
  setSelectedCropId: (id: number) => void;
}

export const ProfitCalculator: React.FC<ProfitCalculatorProps> = ({
  language,
  selectedCropId,
  setSelectedCropId,
}) => {
  const isMarathi = language === 'mr';

  // State inputs
  const [quantity, setQuantity] = useState<number>(30); // 30 Quintals (3,000 kg)
  const [originDistrictId, setOriginDistrictId] = useState<number>(102); // Default Nashik
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('bolero-pickup');
  const [customOtherExpenses, setCustomOtherExpenses] = useState<number>(300); // Toll + misc

  const crop = CROPS_DATA.find((c) => c.id === selectedCropId) || CROPS_DATA[0];
  const originDistrict = DISTRICTS_DATA.find((d) => d.id === originDistrictId) || DISTRICTS_DATA[0];
  const vehicle = VEHICLES_DATA.find((v) => v.id === selectedVehicleId) || VEHICLES_DATA[0];

  // Perform calculation
  const calculations = useMemo(() => {
    return calculateNetReturnsForCrop(
      crop.id,
      quantity,
      originDistrictId,
      vehicle,
      customOtherExpenses
    );
  }, [crop.id, quantity, originDistrictId, vehicle, customOtherExpenses]);

  // Identify highest net return vs highest mandi price
  const winnerMarket = calculations.find((c) => c.isHighestNetReturn);
  const highestPriceMarket = calculations.find((c) => c.isHighestPrice);

  const hasDisparity = 
    winnerMarket && 
    highestPriceMarket && 
    winnerMarket.market.id !== highestPriceMarket.market.id;

  const profitAdvantage = 
    winnerMarket && highestPriceMarket 
      ? winnerMarket.netReturn - highestPriceMarket.netReturn 
      : 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-stone-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-400/20">
            <Calculator className="w-3.5 h-3.5" />
            <span>{isMarathi ? 'शेतकऱ्याचा खरा नफा कॅल्क्युलेटर' : 'True Take-Home Cash Calculator'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            {isMarathi 
              ? 'कोणत्या बाजारात नेल्यास सर्वात जास्त पैसे हातात राहतील?' 
              : 'Which Mandi Gives You the Most Cash in Hand?'}
          </h1>
          <p className="text-sm text-stone-200 leading-relaxed">
            {isMarathi
              ? 'खरा नफा = (बाजार भाव × माल) वजा गाडी भाडे, डिझेल आणि हमाली. दूरच्या बाजारात ₹५० जास्त भाव असला, तरी गाडी भाड्यात ₹३,००० गेले तर शेतकरी तोट्यात जातो. येथे तपासा कोणता बाजार योग्य आहे.'
              : 'Calculate your actual profit after subtracting vehicle fare, diesel, tolls, and market unloading fees. Find out which mandi truly maximizes your cash return.'}
          </p>
        </div>
      </div>

      {/* Input Form Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <h2 className="text-base font-extrabold text-stone-900 mb-4 flex items-center space-x-2">
          <Calculator className="w-5 h-5 text-emerald-600" />
          <span>{isMarathi ? 'तुमच्या शेतमालाचा हिशोब टाका' : 'Enter Your Produce & Vehicle Details'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Crop Selection */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? '१. कोणते पीक विकायचे?' : '1. Which Crop to Sell?'}
            </label>
            <select
              value={selectedCropId}
              onChange={(e) => setSelectedCropId(Number(e.target.value))}
              aria-label="Select Crop"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {CROPS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {isMarathi ? c.marathiName : c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity in Quintals */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? '२. किती माल आहे? (क्विंटल)' : '2. How Much Produce?'}
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="500"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full text-xs font-black bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <span className="absolute right-3 top-2.5 text-xs text-stone-500 font-bold">
                {isMarathi ? `क्विंटल (${quantity * 100} किलो)` : `Q (${quantity * 100} kg)`}
              </span>
            </div>
          </div>

          {/* Farmer Farm / District Origin */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? '३. तुमचे गाव / जिल्हा' : '3. Your Farm District'}
            </label>
            <select
              value={originDistrictId}
              onChange={(e) => setOriginDistrictId(Number(e.target.value))}
              aria-label="Select Farm District"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {DISTRICTS_DATA.filter((d) => d.stateId === 1).map((d) => (
                <option key={d.id} value={d.id}>
                  {isMarathi ? d.marathiName : d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Vehicle Type */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? '४. माल नेण्यासाठी वाहन' : '4. Transport Vehicle'}
            </label>
            <select
              value={selectedVehicleId}
              onChange={(e) => setSelectedVehicleId(e.target.value)}
              aria-label="Select Transport Vehicle"
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {VEHICLES_DATA.map((v) => (
                <option key={v.id} value={v.id}>
                  {isMarathi ? v.marathiName : v.name}
                </option>
              ))}
            </select>
          </div>

          {/* Other Expenses (Toll / Labor) */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? '५. टोल व इतर किरकोळ खर्च (₹)' : '5. Toll & Misc Expense (₹)'}
            </label>
            <input
              type="number"
              min="0"
              step="50"
              value={customOtherExpenses}
              onChange={(e) => setCustomOtherExpenses(Number(e.target.value))}
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Disparity Insight Alert (If highest price is NOT highest profit) */}
      {hasDisparity && winnerMarket && highestPriceMarket && (
        <div className="bg-emerald-50 border-2 border-emerald-600 rounded-2xl p-5 shadow-sm">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold text-lg">
              ₹
            </div>
            <div className="space-y-1">
              <div className="inline-block px-2 py-0.5 rounded text-[11px] font-extrabold bg-emerald-200 text-emerald-900 uppercase tracking-wide">
                {isMarathi ? 'शेतकऱ्यांसाठी फायद्याचा सल्ला' : 'High Value Recommendation'}
              </div>
              <h3 className="font-extrabold text-emerald-950 text-base">
                {isMarathi
                  ? `${winnerMarket.market.marathiName} येथे माल नेल्यास ₹${profitAdvantage.toLocaleString('en-IN')} जास्त नफा मिळेल!`
                  : `Selling at ${winnerMarket.market.name} yields ₹${profitAdvantage.toLocaleString('en-IN')} MORE Net Cash!`}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                {isMarathi ? (
                  <>
                    जरी <strong>{highestPriceMarket.market.marathiName}</strong> मध्ये ₹{highestPriceMarket.pricePerQuintal} असा जास्त भाव दिसत असला, तरी तेथे गाडी भाडे व डिझेलचे ₹{highestPriceMarket.transportCost.toLocaleString('en-IN')} खर्च होतात. 
                    याउलट <strong>{winnerMarket.market.marathiName}</strong> जवळ असल्याने गाडी भाडे फक्त ₹{winnerMarket.transportCost.toLocaleString('en-IN')} लागते. 
                    त्यामुळे सर्व खर्च वजा करून तुमच्या हातात <strong>₹{profitAdvantage.toLocaleString('en-IN')} अधिक रोकड</strong> उरेल!
                  </>
                ) : (
                  <>
                    Even though <strong>{highestPriceMarket.market.name}</strong> displays a higher mandi price (₹{highestPriceMarket.pricePerQuintal}/Q vs ₹{winnerMarket.pricePerQuintal}/Q), the long-distance truck fare (₹{highestPriceMarket.transportCost.toLocaleString('en-IN')}) cancels the benefit. 
                    Selling at <strong>{winnerMarket.market.name}</strong> actually saves you money and leaves <strong>₹{profitAdvantage.toLocaleString('en-IN')} MORE cash</strong> in your pocket!
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {calculations.map((calc, idx) => {
          const isWinner = calc.isHighestNetReturn;
          const isHighestPrice = calc.isHighestPrice;

          return (
            <div
              key={calc.market.id}
              className={`rounded-2xl border transition-all duration-200 p-5 relative flex flex-col justify-between ${
                isWinner
                  ? 'bg-gradient-to-b from-emerald-50 to-white border-2 border-emerald-600 shadow-lg'
                  : 'bg-white border-stone-200 hover:border-stone-300'
              }`}
            >
              {/* Badges */}
              <div className="flex items-center justify-between mb-3">
                {isWinner ? (
                  <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isMarathi ? '१. येथेच विका! (सर्वात जास्त नफा)' : 'Winner: Best Profit Mandi'}</span>
                  </span>
                ) : isHighestPrice ? (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isMarathi ? 'भाव मोठा, पण गाडी भाडे जास्त!' : 'High Price, High Fare!'}</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md">
                    क्रमांक #{idx + 1}
                  </span>
                )}

                <span className="text-[11px] font-bold text-stone-500">
                  {calc.distanceKm} किमी {isMarathi ? 'अंतर' : 'distance'}
                </span>
              </div>

              {/* Mandi Title */}
              <div className="mb-4">
                <h3 className="font-extrabold text-stone-900 text-base leading-snug">
                  {isMarathi ? calc.market.marathiName : calc.market.name}
                </h3>
                <div className="flex items-center space-x-1 text-xs text-stone-500 mt-0.5">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  <span>{calc.market.address}</span>
                </div>
              </div>

              {/* Net Cash Big Highlight */}
              <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200 mb-4">
                <div className="text-[11px] font-extrabold text-stone-600 uppercase tracking-wider">
                  {isMarathi ? 'खिशात उरणारा खरा नफा (रोकड):' : 'True Cash in Your Pocket:'}
                </div>
                <div className={`text-2xl font-black mt-0.5 ${isWinner ? 'text-emerald-700' : 'text-stone-900'}`}>
                  ₹{calc.netReturn.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-stone-600 mt-1 flex items-center justify-between font-bold">
                  <span>{isMarathi ? '१ किलोमागे हातात पडणारा भाव:' : 'Effective Rate per 1 kg:'}</span>
                  <span className="text-emerald-800">₹{calc.netPricePerKg} / किलो</span>
                </div>
              </div>

              {/* Patti Breakdown in Simple Farmer Terms */}
              <div className="space-y-2 text-xs border-t border-stone-100 pt-3">
                <div className="flex justify-between text-stone-700 font-semibold">
                  <span>{isMarathi ? 'बाजारातील लिलाव भाव:' : 'Mandi Auction Rate:'}</span>
                  <span className="text-stone-900 font-bold">₹{calc.pricePerQuintal} /क्विंटल</span>
                </div>

                <div className="flex justify-between text-stone-700 font-semibold">
                  <span>{isMarathi ? 'एकूण पट्टी (Gross विक्री):' : 'Gross Sale Bill:'}</span>
                  <span className="text-stone-900 font-bold">₹{calc.grossRevenue.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-red-600 font-semibold">
                  <span>(-) {isMarathi ? 'गाडी भाडे व डिझेल:' : 'Truck Fare & Fuel:'}</span>
                  <span>-₹{calc.transportCost.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-stone-500">
                  <span>(-) {isMarathi ? 'हमाली, तोलाई व सेस (१.०५%):' : 'APMC Cess & Unloading:'}</span>
                  <span>-₹{(calc.mandiCessCost + calc.loadingUnloadingCost).toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between font-extrabold text-stone-800 pt-1.5 border-t border-stone-200">
                  <span>{isMarathi ? 'एकूण वजा खर्च:' : 'Total Expenses Deducted:'}</span>
                  <span className="text-red-700">-₹{calc.totalExpenses.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Freshness Badge */}
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                <span>{isMarathi ? 'तारीख' : 'Date'}: {calc.reportingDate}</span>
                <span className="text-emerald-700 font-bold">{isMarathi ? 'आजचा ताजा भाव' : 'Today\'s Rate'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Friendly Farmer Note */}
      <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
        <div className="flex items-center space-x-1.5 font-extrabold text-emerald-900">
          <Info className="w-4 h-4 text-emerald-700" />
          <span>{isMarathi ? 'शेतकरी मित्रांसाठी सूचना' : 'Practical Tip for Farmers'}</span>
        </div>
        <p>
          {isMarathi
            ? 'बाजारात प्रत्यक्ष पोहोचल्यावर शेतमालाचा रंग, साईझ (ग्रेड) आणि ओलाव्यानुसार व्यापारी बोली लावतात. चांगला ग्रेडिंग केलेला शेतमाल नेहमी सरासरीपेक्षा जास्त भाव मिळवून देतो.'
            : 'Final auction clearing bids depend on grading, size, and produce moisture. Properly graded and sorted produce consistently fetches above-average prices.'}
        </p>
      </div>
    </div>
  );
};

// Backward-compatible alias
export const BestMarketRecommendation = ProfitCalculator;

