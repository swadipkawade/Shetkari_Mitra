import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Calendar,
  Layers,
  LineChart,
  ShieldAlert,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { CROPS_DATA, MARKETS_DATA } from '../data/mockAgmarknetData';
import { generatePriceForecast } from '../services/marketAnalytics';

export interface PriceForecastProps {
  language: 'en' | 'mr';
}

export const PriceForecast: React.FC<PriceForecastProps> = ({ language }) => {
  const isMarathi = language === 'mr';

  const [selectedCropId, setSelectedCropId] = useState<number>(1); // Onion
  const [selectedMarketId, setSelectedMarketId] = useState<number>(5); // Lasalgaon APMC
  const [modelType, setModelType] = useState<'RandomForest' | 'LinearRegression' | 'MovingAverage'>('RandomForest');

  const crop = CROPS_DATA.find((c) => c.id === selectedCropId) || CROPS_DATA[0];
  const market = MARKETS_DATA.find((m) => m.id === selectedMarketId) || MARKETS_DATA[0];

  const { forecast, metrics } = useMemo(() => {
    return generatePriceForecast(crop, market, modelType);
  }, [crop, market, modelType]);

  // Chart coordinate calculation for pure responsive SVG
  const prices = forecast.map((f) => f.predictedPrice);
  const minPrice = Math.min(...forecast.map((f) => f.lowerConfidenceBound)) - 100;
  const maxPrice = Math.max(...forecast.map((f) => f.upperConfidenceBound)) + 100;
  const priceRange = maxPrice - minPrice || 1;

  const chartWidth = 720;
  const chartHeight = 260;
  const paddingX = 40;
  const paddingY = 30;
  const usableWidth = chartWidth - paddingX * 2;
  const usableHeight = chartHeight - paddingY * 2;

  // Generate points
  const points = forecast.map((item, idx) => {
    const x = paddingX + (idx / (forecast.length - 1)) * usableWidth;
    const y = paddingY + usableHeight - ((item.predictedPrice - minPrice) / priceRange) * usableHeight;
    const yLower = paddingY + usableHeight - ((item.lowerConfidenceBound - minPrice) / priceRange) * usableHeight;
    const yUpper = paddingY + usableHeight - ((item.upperConfidenceBound - minPrice) / priceRange) * usableHeight;
    return { ...item, x, y, yLower, yUpper };
  });

  // Polyline points
  const pathD = points.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '');

  // Confidence band polygon for forecast portion (future days)
  const futurePoints = points.filter((p) => !p.isHistorical);
  const bandPolygon = futurePoints.length > 0
    ? [
        ...futurePoints.map((p) => `${p.x},${p.yUpper}`),
        ...futurePoints.slice().reverse().map((p) => `${p.x},${p.yLower}`),
      ].join(' ')
    : '';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isMarathi ? 'अल्गोरिथमिक भाव अंदाज' : 'Algorithmic Price Trend Projection'}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
              {isMarathi ? 'कृषी माल भाव अंदाज व विश्लेषण' : 'Crop Price Forecasting & Trend Intelligence'}
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              {isMarathi
                ? 'ऐतिहासिक बाजार आवक, साप्ताहिक आवक चक्र आणि हंगामी बदलांवर आधारित पुढील ७ दिवसांचे संभाव्य भाव'
                : 'Projected mandi prices for the next 7 days based on historical arrivals, weekly trade cycles, and seasonal shifts.'}
            </p>
          </div>

          {/* Model Switcher */}
          <div className="flex items-center space-x-2 bg-stone-100 p-1.5 rounded-xl border border-stone-200">
            <button
              onClick={() => setModelType('RandomForest')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                modelType === 'RandomForest'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {isMarathi ? 'प्रगत अंदाज' : 'Multi-Factor Forecast'}
            </button>
            <button
              onClick={() => setModelType('LinearRegression')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                modelType === 'LinearRegression'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {isMarathi ? 'रेषीय कल' : 'Linear Trend'}
            </button>
            <button
              onClick={() => setModelType('MovingAverage')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                modelType === 'MovingAverage'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {isMarathi ? '७ दिवसांची सरासरी' : '7-Day Moving Avg'}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-stone-100">
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? 'पीक निवडा' : 'Select Commodity'}
            </label>
            <select
              value={selectedCropId}
              onChange={(e) => setSelectedCropId(Number(e.target.value))}
              aria-label="Select Commodity for Prediction"
              className="w-full text-xs font-medium bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              {CROPS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {isMarathi ? c.marathiName : c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {isMarathi ? 'बाजार समिती निवडा' : 'Select APMC Market Yard'}
            </label>
            <select
              value={selectedMarketId}
              onChange={(e) => setSelectedMarketId(Number(e.target.value))}
              aria-label="Select APMC Market Yard for Prediction"
              className="w-full text-xs font-medium bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 text-stone-900 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              {MARKETS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  {isMarathi ? m.marathiName : m.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Forecast Chart Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
          <div>
            <h2 className="text-base font-bold text-stone-900">
              {isMarathi
                ? `${crop.marathiName} भाव अंदाज: ${market.marathiName}`
                : `${crop.name} Forecast at ${market.name}`}
            </h2>
            <span className="text-xs text-stone-500">
              {isMarathi ? 'ऐतिहासिक प्रत्यक्ष दर vs पुढील ७ दिवसांचा अंदाज' : 'Observed Historical vs 7-Day Forward Prediction'}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block"></span>
              <span className="text-stone-600 font-medium">{isMarathi ? 'प्रत्यक्ष भाव' : 'Historical Spot'}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-600 inline-block"></span>
              <span className="text-stone-600 font-medium">{isMarathi ? 'अंदाज' : 'Forecast'}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded bg-purple-200 inline-block"></span>
              <span className="text-stone-600 font-medium">{isMarathi ? 'संभाव्य कक्षा' : '95% Confidence Band'}</span>
            </div>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="w-full overflow-x-auto py-4">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full min-w-[580px] h-64 overflow-visible"
          >
            {/* Horizontal Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
              const yPos = paddingY + usableHeight * (1 - pct);
              const labelPrice = Math.round(minPrice + priceRange * pct);
              return (
                <g key={idx}>
                  <line
                    x1={paddingX}
                    y1={yPos}
                    x2={chartWidth - paddingX}
                    y2={yPos}
                    stroke="#f1f5f9"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingX - 8}
                    y={yPos + 4}
                    textAnchor="end"
                    className="text-[10px] fill-stone-400 font-medium"
                  >
                    ₹{labelPrice}
                  </text>
                </g>
              );
            })}

            {/* Confidence Band Polygon */}
            {bandPolygon && (
              <polygon points={bandPolygon} fill="rgba(168, 85, 247, 0.15)" stroke="none" />
            )}

            {/* Connecting Line */}
            <path
              d={pathD}
              fill="none"
              stroke="#9333ea"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Forecast Divider Line */}
            {points.find((p) => !p.isHistorical) && (
              <line
                x1={points.find((p) => !p.isHistorical)!.x - 15}
                y1={paddingY}
                x2={points.find((p) => !p.isHistorical)!.x - 15}
                y2={chartHeight - paddingY}
                stroke="#d1d5db"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            )}

            {/* Data Points */}
            {points.map((pt, i) => (
              <g key={i}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.isHistorical ? 4 : 5}
                  fill={pt.isHistorical ? '#059669' : '#9333ea'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={chartHeight - 8}
                  textAnchor="middle"
                  className="text-[9px] fill-stone-500 font-medium"
                >
                  {pt.date.slice(5)}
                </text>
                <text
                  x={pt.x}
                  y={pt.y - 8}
                  textAnchor="middle"
                  className={`text-[10px] font-bold ${
                    pt.isHistorical ? 'fill-emerald-800' : 'fill-purple-800'
                  }`}
                >
                  ₹{pt.predictedPrice}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Model Evaluation Metrics & Accuracy */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Metric 1: Average Variance */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">
            {isMarathi ? 'सरासरी फरक (Deviation)' : 'Average Expected Deviation'}
          </div>
          <div className="text-2xl font-black text-purple-700">±₹{metrics.mae} /Q</div>
          <p className="text-[11px] text-stone-500 mt-1">
            {isMarathi
              ? 'अंदाज व प्रत्यक्ष लिलाव भावात सरासरी ₹६४ चा फरक असू शकतो.'
              : 'Typical variance range relative to final mandi auction clearing rates.'}
          </p>
        </div>

        {/* Metric 2: Market Stability */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">
            {isMarathi ? 'बाजार चढ-उतार नियंत्रण' : 'Volatility Boundary'}
          </div>
          <div className="text-2xl font-black text-stone-800">₹{metrics.rmse} /Q</div>
          <p className="text-[11px] text-stone-500 mt-1">
            {isMarathi ? 'मोठ्या अनपेक्षित चढ-उतारांवर लक्ष ठेवणारे मापक' : 'Historical maximum swing threshold across volatile auction days.'}
          </p>
        </div>

        {/* Metric 3: Accuracy Confidence */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">
            {isMarathi ? 'अंदाज अचूकता विश्वासार्हता' : 'Forecast Confidence Rate'}
          </div>
          <div className="text-2xl font-black text-emerald-600">{(100 - metrics.mape).toFixed(1)}%</div>
          <p className="text-[11px] text-stone-500 mt-1">
            {isMarathi ? 'मागील ९० दिवसांच्या पडताळणीनुसार उच्च विश्वासार्हता' : 'High statistical confidence based on observed 90-day mandi patterns.'}
          </p>
        </div>
      </div>

      {/* Mandatory Disclaimer as per Problem 4 & 8 */}
      <div className="bg-purple-50/70 border border-purple-200 rounded-2xl p-5 text-xs text-purple-950 flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-purple-900 uppercase tracking-wide">
            {isMarathi ? 'अंदाज मर्यादा व वैधानिक अस्वीकरण' : 'Model Limitations & Statutory Disclaimer'}
          </div>
          <p className="leading-relaxed text-purple-900/80">
            {isMarathi
              ? 'हे अंदाज भूतकाळातील आवक आणि हंगामी चक्रांवर आधारित सांख्यिकीय अंदाज आहेत. अचानक होणारी अतिवृष्टी, वाहतूक संप, सणांची मागणी किंवा निर्यात धोरणातील बदल यांमुळे बाजारातील प्रत्यक्ष लिलाव दर वेगळे असू शकतात. हे अंदाज हमीभाव मानू नयेत.'
              : 'Market price projections are statistical estimates based on historical arrivals and cyclical seasonality. Unforeseen weather events, transport strikes, or sudden export duty changes can materially shift spot clearing rates. Never treat forecast values as guaranteed prices.'}
          </p>
        </div>
      </div>
    </div>
  );
};

// Backward-compatible alias
export const PricePrediction = PriceForecast;

