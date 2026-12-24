export interface State {
  id: number;
  name: string;
  code: string;
  marathiName: string;
}

export interface District {
  id: number;
  stateId: number;
  name: string;
  marathiName: string;
}

export interface Taluka {
  id: number;
  districtId: number;
  name: string;
  marathiName: string;
}

export interface Market {
  id: number;
  name: string;
  marathiName: string;
  districtId: number;
  talukaId?: number; // Optional as per problem 3
  address: string;
  marketType: 'APMC Principal Yard' | 'Sub-Market Yard' | 'Private Mandi';
  operatingDays: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
}

export interface Crop {
  id: number;
  name: string;
  marathiName: string;
  category: 'Vegetables' | 'Fruits' | 'Cereals' | 'Pulses' | 'Oilseeds' | 'Commercial';
  defaultUnit: '₹/Quintal' | '₹/Kg';
  varieties: string[];
  imageUrl?: string;
}

export interface MarketPriceRecord {
  id: string;
  marketId: number;
  cropId: number;
  variety: string;
  reportingDate: string; // YYYY-MM-DD
  minPrice: number; // in ₹/Quintal
  maxPrice: number; // in ₹/Quintal
  modalPrice: number; // in ₹/Quintal (most common transaction price)
  unit: string;
  source: 'AGMARKNET (DMI)' | 'MSAMB (Maharashtra State Ag Mkt Board)' | 'e-NAM' | 'Trader Reported';
  sourceRecordId?: string;
  isLatest: boolean;
  arrivalQuantityQuintals: number;
}

export interface MarketArrivalRecord {
  id: string;
  marketId: number;
  cropId: number;
  reportingDate: string;
  arrivalQuantity: number;
  unit: 'Quintals' | 'Metric Tonnes';
  source: string;
}

export interface VehicleOption {
  id: string;
  name: string;
  marathiName: string;
  capacityKg: number;
  fuelMileageKm: number;
  baseFarePerKm: number; // ₹ per km
}

export interface NetReturnCalculation {
  market: Market;
  distanceKm: number;
  pricePerQuintal: number;
  quantityQuintals: number;
  grossRevenue: number;
  transportCost: number;
  loadingUnloadingCost: number;
  mandiCessCost: number;
  totalExpenses: number;
  netReturn: number;
  netPricePerKg: number;
  isHighestPrice: boolean;
  isHighestNetReturn: boolean;
  reportingDate: string;
  freshnessStatus: 'Today' | 'Yesterday' | '2-3 Days Ago' | 'Stale';
}

export interface MLForecastDay {
  date: string;
  predictedPrice: number;
  lowerConfidenceBound: number;
  upperConfidenceBound: number;
  baselinePrice: number;
  isHistorical: boolean;
  actualPrice?: number;
}

export interface MLModelMetrics {
  modelName: string;
  mae: number; // Mean Absolute Error
  rmse: number; // Root Mean Squared Error
  mape: number; // Mean Absolute Percentage Error
  featuresUsed: string[];
  trainingDataPoints: number;
  testPeriod: string;
  disclaimer: string;
}

export interface DataSourceStatus {
  id: number;
  sourceName: string;
  sourceType: 'Govt API' | 'Official Scraper' | 'State Mandi Board';
  apiEndpoint: string;
  lastSuccessfulUpdate: string;
  recordsIngestedToday: number;
  status: 'Operational' | 'Delayed' | 'Maintenance';
  latencyMs: number;
}
