import { State, District, Taluka, Market, Crop, MarketPriceRecord, VehicleOption, DataSourceStatus } from '../types';

export const STATES_DATA: State[] = [
  { id: 1, name: 'Maharashtra', code: 'MH', marathiName: 'महाराष्ट्र' },
  { id: 2, name: 'Madhya Pradesh', code: 'MP', marathiName: 'मध्य प्रदेश' },
  { id: 3, name: 'Gujarat', code: 'GJ', marathiName: 'गुजरात' },
  { id: 4, name: 'Karnataka', code: 'KA', marathiName: 'कर्नाटक' },
];

export const DISTRICTS_DATA: District[] = [
  // Maharashtra Districts
  { id: 101, stateId: 1, name: 'Pune', marathiName: 'पुणे' },
  { id: 102, stateId: 1, name: 'Nashik', marathiName: 'नाशिक' },
  { id: 103, stateId: 1, name: 'Ahmednagar', marathiName: 'अहमदनगर (अहिल्यानगर)' },
  { id: 104, stateId: 1, name: 'Kolhapur', marathiName: 'कोल्हापूर' },
  { id: 105, stateId: 1, name: 'Solapur', marathiName: 'सोलापूर' },
  { id: 106, stateId: 1, name: 'Nagpur', marathiName: 'नागपूर' },
  { id: 107, stateId: 1, name: 'Jalgaon', marathiName: 'जळगाव' },
  { id: 108, stateId: 1, name: 'Satara', marathiName: 'सातारा' },

  // Madhya Pradesh Districts
  { id: 201, stateId: 2, name: 'Indore', marathiName: 'इंदूर' },
  { id: 202, stateId: 2, name: 'Ujjain', marathiName: 'उज्जैन' },

  // Gujarat Districts
  { id: 301, stateId: 3, name: 'Surat', marathiName: 'सुरत' },
  { id: 302, stateId: 3, name: 'Rajkot', marathiName: 'राजकोट' },

  // Karnataka Districts
  { id: 401, stateId: 4, name: 'Kolar', marathiName: 'कोलार' },
  { id: 402, stateId: 4, name: 'Belagavi', marathiName: 'बेळगाव' },
];

export const TALUKAS_DATA: Taluka[] = [
  // Pune Talukas
  { id: 1001, districtId: 101, name: 'Haveli', marathiName: 'हवेली' },
  { id: 1002, districtId: 101, name: 'Baramati', marathiName: 'बारामती' },
  { id: 1003, districtId: 101, name: 'Khed (Rajgurunagar)', marathiName: 'खेड' },
  { id: 1004, districtId: 101, name: 'Junnar', marathiName: 'जुन्नर' },
  { id: 1005, districtId: 101, name: 'Shirur', marathiName: 'शिरूर' },
  { id: 1006, districtId: 101, name: 'Daund', marathiName: 'दौंड' },

  // Nashik Talukas
  { id: 1011, districtId: 102, name: 'Niphad', marathiName: 'निफाड' },
  { id: 1012, districtId: 102, name: 'Nashik', marathiName: 'नाशिक' },
  { id: 1013, districtId: 102, name: 'Yeola', marathiName: 'येवला' },
  { id: 1014, districtId: 102, name: 'Sinnar', marathiName: 'सिन्नर' },
  { id: 1015, districtId: 102, name: 'Dindori', marathiName: 'दिंडोरी' },
  { id: 1016, districtId: 102, name: 'Chandwad', marathiName: 'चांदवड' },

  // Ahmednagar Talukas
  { id: 1021, districtId: 103, name: 'Sangamner', marathiName: 'संगमनेर' },
  { id: 1022, districtId: 103, name: 'Rahuri', marathiName: 'राहुरी' },
  { id: 1023, districtId: 103, name: 'Kopargaon', marathiName: 'कोपरगाव' },
  { id: 1024, districtId: 103, name: 'Shrirampur', marathiName: 'श्रीरामपूर' },

  // Kolhapur Talukas
  { id: 1031, districtId: 104, name: 'Karveer', marathiName: 'करवीर' },
  { id: 1032, districtId: 104, name: 'Shirol', marathiName: 'शिरोळ' },

  // Solapur Talukas
  { id: 1041, districtId: 105, name: 'Solapur North', marathiName: 'सोलापूर उत्तर' },
  { id: 1042, districtId: 105, name: 'Pandharpur', marathiName: 'पंढरपूर' },
  { id: 1043, districtId: 105, name: 'Barshi', marathiName: 'बार्शी' },

  // Nagpur Talukas
  { id: 1051, districtId: 106, name: 'Nagpur Rural', marathiName: 'नागपूर ग्रामीण' },
  { id: 1052, districtId: 106, name: 'Kalmeshwar', marathiName: 'कळमेश्वर' },

  // Jalgaon Talukas
  { id: 1061, districtId: 107, name: 'Raver', marathiName: 'रावेर' },
  { id: 1062, districtId: 107, name: 'Jalgaon', marathiName: 'जळगाव' },
  { id: 1063, districtId: 107, name: 'Chalisgaon', marathiName: 'चाळीसगाव' },
];

export const MARKETS_DATA: Market[] = [
  // Pune District Markets
  {
    id: 1,
    name: 'Pune APMC (Gultekdi)',
    marathiName: 'पुणे कृषी उत्पन्न बाजार समिती (गुलटेकडी)',
    districtId: 101,
    talukaId: 1001,
    address: 'Market Yard, Gultekdi, Pune - 411037',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Open Daily (Morning Auctions)',
    latitude: 18.4967,
    longitude: 73.8643,
    isActive: true,
  },
  {
    id: 2,
    name: 'Baramati APMC',
    marathiName: 'बारामती कृ.उ.बा.स.',
    districtId: 101,
    talukaId: 1002,
    address: 'MIDC Road, Baramati, Pune - 413102',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon, Wed, Fri, Sun',
    latitude: 18.1519,
    longitude: 74.5770,
    isActive: true,
  },
  {
    id: 3,
    name: 'Junnar (Alephata Sub-Market)',
    marathiName: 'जुन्नर (आळेफाटा उपबाजार)',
    districtId: 101,
    talukaId: 1004,
    address: 'Alephata Junction, Junnar, Pune - 412411',
    marketType: 'Sub-Market Yard',
    operatingDays: 'Tue, Thu, Sat, Sun',
    latitude: 19.1864,
    longitude: 74.1166,
    isActive: true,
  },
  {
    id: 4,
    name: 'Khed (Chakan Sub-Market)',
    marathiName: 'खेड (चाकण उपबाजार)',
    districtId: 101,
    talukaId: 1003,
    address: 'Pune-Nashik Highway, Chakan, Khed, Pune',
    marketType: 'Sub-Market Yard',
    operatingDays: 'Mon, Thu, Sat',
    latitude: 18.7610,
    longitude: 73.8587,
    isActive: true,
  },

  // Nashik District Markets
  {
    id: 5,
    name: 'Lasalgaon APMC',
    marathiName: 'लासलगाव कृ.उ.बा.स. (आशियातील सर्वात मोठी कांदा बाजारपेठ)',
    districtId: 102,
    talukaId: 1011,
    address: 'Railway Station Road, Lasalgaon, Niphad, Nashik - 422306',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat (Special Onion & Grain Bidding)',
    latitude: 20.1464,
    longitude: 74.2289,
    isActive: true,
  },
  {
    id: 6,
    name: 'Pimpalgaon Baswant APMC',
    marathiName: 'पिंपळगाव बसवंत कृ.उ.बा.स. (टोमॅटो हब)',
    districtId: 102,
    talukaId: 1011,
    address: 'National Highway 3, Pimpalgaon Baswant, Niphad, Nashik - 422209',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Open Daily (Massive Tomato & Grape Trade)',
    latitude: 20.1706,
    longitude: 73.9877,
    isActive: true,
  },
  {
    id: 7,
    name: 'Nashik APMC (Panchavati)',
    marathiName: 'नाशिक कृ.उ.बा.स. (पंचवटी)',
    districtId: 102,
    talukaId: 1012,
    address: 'Dindori Road, Panchavati, Nashik - 422003',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sun',
    latitude: 20.0210,
    longitude: 73.8055,
    isActive: true,
  },
  {
    id: 8,
    name: 'Yeola APMC',
    marathiName: 'येवला कृ.उ.बा.स.',
    districtId: 102,
    talukaId: 1013,
    address: 'Near Old Bus Stand, Yeola, Nashik - 423401',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon, Wed, Fri',
    latitude: 20.0435,
    longitude: 74.4891,
    isActive: true,
  },

  // Ahmednagar District Markets
  {
    id: 9,
    name: 'Sangamner APMC',
    marathiName: 'संगमनेर कृ.उ.बा.स.',
    districtId: 103,
    talukaId: 1021,
    address: 'Pune-Nashik Highway, Sangamner, Ahmednagar - 422605',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Open Daily',
    latitude: 19.5772,
    longitude: 74.2144,
    isActive: true,
  },
  {
    id: 10,
    name: 'Rahuri APMC',
    marathiName: 'राहुरी कृ.उ.बा.स. (महात्मा फुले कृषी विद्यापीठ परिसर)',
    districtId: 103,
    talukaId: 1022,
    address: 'State Highway 10, Rahuri, Ahmednagar - 413705',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Tue, Fri, Sun',
    latitude: 19.3875,
    longitude: 74.6521,
    isActive: true,
  },

  // Kolhapur District Market
  {
    id: 11,
    name: 'Kolhapur (Shahu Market Yard)',
    marathiName: 'कोल्हापूर शाहू मार्केट यार्ड (गूळ व भाजीपाला)',
    districtId: 104,
    talukaId: 1031,
    address: 'Rajarampuri, Shahu Market Yard, Kolhapur - 416008',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Open Daily (Famous for Jaggery & Veg)',
    latitude: 16.6974,
    longitude: 74.2468,
    isActive: true,
  },

  // Solapur District Market
  {
    id: 12,
    name: 'Solapur APMC',
    marathiName: 'सोलापूर कृ.उ.बा.स. (कांदा व डाळिंब प्रमुख केंद्र)',
    districtId: 105,
    talukaId: 1041,
    address: 'Siddheshwar Mandir Road, Solapur - 413002',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 17.6599,
    longitude: 75.9064,
    isActive: true,
  },

  // Nagpur District Market
  {
    id: 13,
    name: 'Nagpur (Kalamna Market Yard)',
    marathiName: 'नागपूर कळमना मार्केट (संत्रा व मिरची बाजार)',
    districtId: 106,
    talukaId: 1051,
    address: 'Kalamna Market Yard, Bhandara Road, Nagpur - 440035',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Open Daily (Central India Hub)',
    latitude: 21.1682,
    longitude: 79.1396,
    isActive: true,
  },

  // Jalgaon District Market
  {
    id: 14,
    name: 'Raver APMC (Banana Hub)',
    marathiName: 'रावेर कृ.उ.बा.स. (केळी व्यापार केंद्र)',
    districtId: 107,
    talukaId: 1061,
    address: 'Station Road, Raver, Jalgaon - 425508',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 21.2462,
    longitude: 76.0305,
    isActive: true,
  },

  // Example without Taluka as per Problem 3 requirement
  {
    id: 15,
    name: 'Vidarbha Regional Agmarknet Terminal',
    marathiName: 'विदर्भ प्रादेशिक कृषी टर्मिनल (विना-तालुका नोंदणी)',
    districtId: 106,
    // talukaId is omitted to test handling of unassigned taluka
    address: 'Ring Road, Nagpur Hub',
    marketType: 'Sub-Market Yard',
    operatingDays: 'Mon to Fri',
    latitude: 21.1458,
    longitude: 79.0882,
    isActive: true,
  },
  {
    id: 16,
    name: 'Satara APMC (Market Yard)',
    marathiName: 'सातारा कृषी उत्पन्न बाजार समिती',
    districtId: 108,
    address: 'Market Yard, Satara - 415001',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 17.6805,
    longitude: 74.0183,
    isActive: true,
  },
  {
    id: 17,
    name: 'Indore Choithram Mandi',
    marathiName: 'इंदूर चोईथराम मंडी',
    districtId: 201,
    address: 'AB Road, Indore, MP - 452014',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 22.6889,
    longitude: 75.8442,
    isActive: true,
  },
  {
    id: 18,
    name: 'Ujjain Krishi Upaj Mandi',
    marathiName: 'उज्जैन कृषी उपज मंडी',
    districtId: 202,
    address: 'Agar Road, Ujjain, MP - 456006',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 23.1765,
    longitude: 75.7885,
    isActive: true,
  },
  {
    id: 19,
    name: 'Surat APMC (Sardar Market)',
    marathiName: 'सुरत सरदार मार्केट APMC',
    districtId: 301,
    address: 'Sahara Darwaja, Surat, GJ - 395003',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 21.1959,
    longitude: 72.8482,
    isActive: true,
  },
  {
    id: 20,
    name: 'Rajkot Bedi Marketing Yard',
    marathiName: 'राजकोट बेडी मार्केट यार्ड',
    districtId: 302,
    address: 'Bedi Yard, Rajkot, GJ - 360003',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 22.3324,
    longitude: 70.8229,
    isActive: true,
  },
  {
    id: 21,
    name: 'Kolar APMC (Tomato Hub)',
    marathiName: 'कोलार APMC (टोमॅटो केंद्र)',
    districtId: 401,
    address: 'NH-75, Kolar, KA - 563101',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 13.1362,
    longitude: 78.1291,
    isActive: true,
  },
  {
    id: 22,
    name: 'Belagavi APMC (Kakti)',
    marathiName: 'बेळगाव काकती APMC',
    districtId: 402,
    address: 'NH-4, Kakti, Belagavi, KA - 591113',
    marketType: 'APMC Principal Yard',
    operatingDays: 'Mon to Sat',
    latitude: 15.9087,
    longitude: 74.5089,
    isActive: true,
  },
];

export const CROPS_DATA: Crop[] = [
  {
    id: 1,
    name: 'Onion',
    marathiName: 'कांदा',
    category: 'Vegetables',
    defaultUnit: '₹/Quintal',
    varieties: ['Red Onion (लाल कांदा)', 'Garva (उन्हाळी गावरान)', 'White (पांढरा)', 'Pol (खरीप पोळ)'],
    imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Tomato',
    marathiName: 'टोमॅटो',
    category: 'Vegetables',
    defaultUnit: '₹/Quintal',
    varieties: ['Hybrid (हायब्रिड)', 'Desi / Local (देशी)', 'Himsona', 'Abhinav'],
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    name: 'Soybean',
    marathiName: 'सोयाबीन',
    category: 'Oilseeds',
    defaultUnit: '₹/Quintal',
    varieties: ['Yellow (पिवळे JS-335)', 'Local Variety', 'Grade A Cleaned'],
    imageUrl: 'https://images.unsplash.com/photo-1599818817757-013e3db83451?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 4,
    name: 'Potato',
    marathiName: 'बटाटा',
    category: 'Vegetables',
    defaultUnit: '₹/Quintal',
    varieties: ['Jyoti', 'Pukhraj', 'Chipsona', 'Local Farm Fresh'],
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 5,
    name: 'Green Chilli',
    marathiName: 'हिरवी मिरची',
    category: 'Vegetables',
    defaultUnit: '₹/Quintal',
    varieties: ['G-4 (तीखी)', 'Jwalamukhi', 'Lavangi', 'Bullet Chilli'],
    imageUrl: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 6,
    name: 'Pomegranate',
    marathiName: 'डाळिंब',
    category: 'Fruits',
    defaultUnit: '₹/Quintal',
    varieties: ['Bhagwa (भगवा)', 'Arakta (आरक्ता)', 'Ganesh'],
    imageUrl: 'https://images.unsplash.com/photo-1541344999736-83eca872f241?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 7,
    name: 'Cotton',
    marathiName: 'कापूस',
    category: 'Commercial',
    defaultUnit: '₹/Quintal',
    varieties: ['Medium Staple', 'Long Staple (H-4 / BT)', 'Super Clean'],
    imageUrl: 'https://images.unsplash.com/photo-1594897030560-ab41cbb1c2c3?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 8,
    name: 'Wheat',
    marathiName: 'गहू',
    category: 'Cereals',
    defaultUnit: '₹/Quintal',
    varieties: ['Lokwan (लोकवान)', 'Sharbati (शरबती)', 'Tukdi (तुकडी)'],
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 9,
    name: 'Banana',
    marathiName: 'केळी',
    category: 'Fruits',
    defaultUnit: '₹/Quintal',
    varieties: ['Grand Naine (जी-९)', 'Robusta', 'Basrai'],
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 10,
    name: 'Cauliflower',
    marathiName: 'फ्लॉवर',
    category: 'Vegetables',
    defaultUnit: '₹/Quintal',
    varieties: ['Snowball', 'White Diamond', 'Local Desi'],
    imageUrl: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=300&q=80',
  },
];

export const VEHICLES_DATA: VehicleOption[] = [
  {
    id: 'tata-ace',
    name: 'Tata Ace (Chhota Hathi)',
    marathiName: 'छोटा हत्ती (Tata Ace)',
    capacityKg: 1000, // 10 Quintals
    fuelMileageKm: 14,
    baseFarePerKm: 22,
  },
  {
    id: 'bolero-pickup',
    name: 'Mahindra Bolero Maxi-Truck / Pickup',
    marathiName: 'महिंद्रा बोलेरो पिकअप (२ टन)',
    capacityKg: 2000, // 20 Quintals
    fuelMileageKm: 10,
    baseFarePerKm: 28,
  },
  {
    id: 'eicher-14ft',
    name: 'Eicher 14-ft Truck (6 Wheeler)',
    marathiName: 'आयशर १४ फूट ट्रक (६ ते ७ टन)',
    capacityKg: 6500, // 65 Quintals
    fuelMileageKm: 6.5,
    baseFarePerKm: 45,
  },
  {
    id: 'tractor-trolley',
    name: 'Farmer Tractor Trolley (Local Haul)',
    marathiName: 'शेतकरी ट्रॅक्टर ट्रॉली (४ टन)',
    capacityKg: 4000, // 40 Quintals
    fuelMileageKm: 5,
    baseFarePerKm: 32,
  },
];

export const DATA_SOURCES: DataSourceStatus[] = [
  {
    id: 1,
    sourceName: 'AGMARKNET (DMI) - Ministry of Agriculture & Farmers Welfare',
    sourceType: 'Govt API',
    apiEndpoint: 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070',
    lastSuccessfulUpdate: 'Today, 06:30 AM IST',
    recordsIngestedToday: 14820,
    status: 'Operational',
    latencyMs: 340,
  },
  {
    id: 2,
    sourceName: 'MSAMB (Maharashtra State Agricultural Marketing Board)',
    sourceType: 'State Mandi Board',
    apiEndpoint: 'https://www.msamb.com/ApmcMarket/DailyArrivalPrice',
    lastSuccessfulUpdate: 'Today, 07:15 AM IST',
    recordsIngestedToday: 3450,
    status: 'Operational',
    latencyMs: 410,
  },
  {
    id: 3,
    sourceName: 'National Agriculture Market (e-NAM) Gateway',
    sourceType: 'Govt API',
    apiEndpoint: 'https://enam.gov.in/web/dashboard/trade-data',
    lastSuccessfulUpdate: 'Today, 05:45 AM IST',
    recordsIngestedToday: 8910,
    status: 'Operational',
    latencyMs: 520,
  },
];

const TODAY_ISO = new Date().toISOString().slice(0, 10);

// Location-accurate wholesale APMC rates aligned with Agmarknet / MSAMB ranges
export const CURRENT_PRICE_RECORDS: MarketPriceRecord[] = [
  // Onion records across APMCs (Lasalgaon benchmark ~₹1,950/Q, Pune ~₹2,250/Q)
  {
    id: 'pr-1-1',
    marketId: 5, // Lasalgaon
    cropId: 1,   // Onion
    variety: 'Garva (उन्हाळी गावरान)',
    reportingDate: TODAY_ISO,
    minPrice: 1450,
    maxPrice: 2380,
    modalPrice: 1960,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-LSG-01',
    isLatest: true,
    arrivalQuantityQuintals: 14500,
  },
  {
    id: 'pr-1-2',
    marketId: 6, // Pimpalgaon Baswant
    cropId: 1,   // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1400,
    maxPrice: 2320,
    modalPrice: 1920,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-PMP-01',
    isLatest: true,
    arrivalQuantityQuintals: 9200,
  },
  {
    id: 'pr-1-3',
    marketId: 1, // Pune APMC Gultekdi
    cropId: 1,   // Onion
    variety: 'Garva (उन्हाळी गावरान)',
    reportingDate: TODAY_ISO,
    minPrice: 1700,
    maxPrice: 2680,
    modalPrice: 2250,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-03',
    isLatest: true,
    arrivalQuantityQuintals: 18400,
  },
  {
    id: 'pr-1-4',
    marketId: 7, // Nashik Panchavati
    cropId: 1,   // Onion
    variety: 'Pol (खरीप पोळ)',
    reportingDate: TODAY_ISO,
    minPrice: 1380,
    maxPrice: 2240,
    modalPrice: 1860,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-NSK-02',
    isLatest: true,
    arrivalQuantityQuintals: 7800,
  },
  {
    id: 'pr-1-8',
    marketId: 8, // Yeola APMC
    cropId: 1,   // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1320,
    maxPrice: 2180,
    modalPrice: 1820,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-YEO-01',
    isLatest: true,
    arrivalQuantityQuintals: 6400,
  },
  {
    id: 'pr-1-5',
    marketId: 2, // Baramati APMC
    cropId: 1,   // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1550,
    maxPrice: 2450,
    modalPrice: 2040,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-BRM-01',
    isLatest: true,
    arrivalQuantityQuintals: 3200,
  },
  {
    id: 'pr-1-6',
    marketId: 9, // Sangamner APMC
    cropId: 1,   // Onion
    variety: 'Garva (उन्हाळी गावरान)',
    reportingDate: TODAY_ISO,
    minPrice: 1420,
    maxPrice: 2290,
    modalPrice: 1910,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-SNG-01',
    isLatest: true,
    arrivalQuantityQuintals: 4100,
  },
  {
    id: 'pr-1-7',
    marketId: 12, // Solapur APMC
    cropId: 1,    // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1300,
    maxPrice: 2200,
    modalPrice: 1790,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-SLP-01',
    isLatest: true,
    arrivalQuantityQuintals: 16500,
  },
  {
    id: 'pr-1-9',
    marketId: 11, // Kolhapur
    cropId: 1,    // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1600,
    maxPrice: 2550,
    modalPrice: 2140,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-KOP-01',
    isLatest: true,
    arrivalQuantityQuintals: 4600,
  },
  {
    id: 'pr-1-10',
    marketId: 17, // Indore
    cropId: 1,    // Onion
    variety: 'Red Onion (लाल कांदा)',
    reportingDate: TODAY_ISO,
    minPrice: 1250,
    maxPrice: 2100,
    modalPrice: 1740,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MP-IND-01',
    isLatest: true,
    arrivalQuantityQuintals: 19200,
  },

  // Tomato records across APMCs (Modal ₹1,000–₹1,280/Q)
  {
    id: 'pr-2-1',
    marketId: 6, // Pimpalgaon Baswant (Tomato Capital)
    cropId: 2,   // Tomato
    variety: 'Hybrid (हायब्रिड)',
    reportingDate: TODAY_ISO,
    minPrice: 700,
    maxPrice: 1420,
    modalPrice: 1050,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-PMP-02',
    isLatest: true,
    arrivalQuantityQuintals: 28400,
  },
  {
    id: 'pr-2-2',
    marketId: 1, // Pune Gultekdi
    cropId: 2,   // Tomato
    variety: 'Hybrid (हायब्रिड)',
    reportingDate: TODAY_ISO,
    minPrice: 850,
    maxPrice: 1600,
    modalPrice: 1250,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-04',
    isLatest: true,
    arrivalQuantityQuintals: 11200,
  },
  {
    id: 'pr-2-3',
    marketId: 3, // Junnar Alephata
    cropId: 2,   // Tomato
    variety: 'Himsona',
    reportingDate: TODAY_ISO,
    minPrice: 750,
    maxPrice: 1480,
    modalPrice: 1120,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-JUN-01',
    isLatest: true,
    arrivalQuantityQuintals: 16200,
  },
  {
    id: 'pr-2-4',
    marketId: 9, // Sangamner
    cropId: 2,   // Tomato
    variety: 'Hybrid (हायब्रिड)',
    reportingDate: TODAY_ISO,
    minPrice: 720,
    maxPrice: 1450,
    modalPrice: 1080,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-SNG-02',
    isLatest: true,
    arrivalQuantityQuintals: 5800,
  },
  {
    id: 'pr-2-5',
    marketId: 21, // Kolar (KA)
    cropId: 2,    // Tomato
    variety: 'Hybrid (हायब्रिड)',
    reportingDate: TODAY_ISO,
    minPrice: 800,
    maxPrice: 1520,
    modalPrice: 1180,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-KA-KOL-01',
    isLatest: true,
    arrivalQuantityQuintals: 31500,
  },

  // Soybean records (₹4,300–₹4,750/Q)
  {
    id: 'pr-3-1',
    marketId: 10, // Rahuri
    cropId: 3,    // Soybean
    variety: 'Yellow (पिवळे JS-335)',
    reportingDate: TODAY_ISO,
    minPrice: 4150,
    maxPrice: 4720,
    modalPrice: 4520,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-RAH-01',
    isLatest: true,
    arrivalQuantityQuintals: 3400,
  },
  {
    id: 'pr-3-2',
    marketId: 13, // Nagpur Kalamna
    cropId: 3,    // Soybean
    variety: 'Grade A Cleaned',
    reportingDate: TODAY_ISO,
    minPrice: 4250,
    maxPrice: 4820,
    modalPrice: 4610,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-NAG-01',
    isLatest: true,
    arrivalQuantityQuintals: 8700,
  },
  {
    id: 'pr-3-3',
    marketId: 1, // Pune
    cropId: 3,   // Soybean
    variety: 'Yellow (पिवळे JS-335)',
    reportingDate: TODAY_ISO,
    minPrice: 4200,
    maxPrice: 4780,
    modalPrice: 4560,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-05',
    isLatest: true,
    arrivalQuantityQuintals: 1950,
  },
  {
    id: 'pr-3-4',
    marketId: 17, // Indore
    cropId: 3,    // Soybean
    variety: 'Yellow (पिवळे JS-335)',
    reportingDate: TODAY_ISO,
    minPrice: 4300,
    maxPrice: 4880,
    modalPrice: 4650,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MP-IND-02',
    isLatest: true,
    arrivalQuantityQuintals: 14600,
  },
  {
    id: 'pr-3-5',
    marketId: 18, // Ujjain
    cropId: 3,    // Soybean
    variety: 'Yellow (पिवळे JS-335)',
    reportingDate: TODAY_ISO,
    minPrice: 4220,
    maxPrice: 4810,
    modalPrice: 4580,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MP-UJJ-01',
    isLatest: true,
    arrivalQuantityQuintals: 11200,
  },

  // Pomegranate records (₹8,500–₹13,500/Q)
  {
    id: 'pr-6-1',
    marketId: 12, // Solapur (Bhagwa capital)
    cropId: 6,    // Pomegranate
    variety: 'Bhagwa (भगवा)',
    reportingDate: TODAY_ISO,
    minPrice: 6800,
    maxPrice: 13800,
    modalPrice: 10800,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-SLP-03',
    isLatest: true,
    arrivalQuantityQuintals: 2900,
  },
  {
    id: 'pr-6-2',
    marketId: 1, // Pune
    cropId: 6,   // Pomegranate
    variety: 'Bhagwa (भगवा)',
    reportingDate: TODAY_ISO,
    minPrice: 7500,
    maxPrice: 14800,
    modalPrice: 11900,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-07',
    isLatest: true,
    arrivalQuantityQuintals: 1420,
  },

  // Banana records (₹1,550–₹2,250/Q)
  {
    id: 'pr-9-1',
    marketId: 14, // Raver Jalgaon
    cropId: 9,    // Banana
    variety: 'Grand Naine (जी-९)',
    reportingDate: TODAY_ISO,
    minPrice: 1250,
    maxPrice: 1980,
    modalPrice: 1650,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-RAV-01',
    isLatest: true,
    arrivalQuantityQuintals: 19200,
  },
  {
    id: 'pr-9-2',
    marketId: 1, // Pune
    cropId: 9,   // Banana
    variety: 'Grand Naine (जी-९)',
    reportingDate: TODAY_ISO,
    minPrice: 1550,
    maxPrice: 2450,
    modalPrice: 2080,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-08',
    isLatest: true,
    arrivalQuantityQuintals: 3800,
  },
  {
    id: 'pr-9-3',
    marketId: 19, // Surat (GJ)
    cropId: 9,    // Banana
    variety: 'Grand Naine (जी-९)',
    reportingDate: TODAY_ISO,
    minPrice: 1400,
    maxPrice: 2200,
    modalPrice: 1840,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-GJ-SUR-01',
    isLatest: true,
    arrivalQuantityQuintals: 6400,
  },

  // Green Chilli
  {
    id: 'pr-5-1',
    marketId: 13, // Nagpur Kalamna
    cropId: 5,    // Green Chilli
    variety: 'G-4 (तीखी)',
    reportingDate: TODAY_ISO,
    minPrice: 2950,
    maxPrice: 4250,
    modalPrice: 3650,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-NAG-04',
    isLatest: true,
    arrivalQuantityQuintals: 1850,
  },
  {
    id: 'pr-5-2',
    marketId: 1, // Pune
    cropId: 5,   // Green Chilli
    variety: 'G-4 (तीखी)',
    reportingDate: TODAY_ISO,
    minPrice: 3300,
    maxPrice: 4700,
    modalPrice: 4100,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-09',
    isLatest: true,
    arrivalQuantityQuintals: 1100,
  },
  {
    id: 'pr-5-3',
    marketId: 11, // Kolhapur
    cropId: 5,    // Green Chilli
    variety: 'Lavangi',
    reportingDate: TODAY_ISO,
    minPrice: 3100,
    maxPrice: 4400,
    modalPrice: 3820,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-KOP-02',
    isLatest: true,
    arrivalQuantityQuintals: 940,
  },

  // Potato records
  {
    id: 'pr-4-1',
    marketId: 1, // Pune
    cropId: 4,   // Potato
    variety: 'Jyoti',
    reportingDate: TODAY_ISO,
    minPrice: 1450,
    maxPrice: 2150,
    modalPrice: 1840,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-PUN-10',
    isLatest: true,
    arrivalQuantityQuintals: 14200,
  },
  {
    id: 'pr-4-2',
    marketId: 4, // Chakan
    cropId: 4,   // Potato
    variety: 'Pukhraj',
    reportingDate: TODAY_ISO,
    minPrice: 1400,
    maxPrice: 2050,
    modalPrice: 1760,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-CHK-01',
    isLatest: true,
    arrivalQuantityQuintals: 6200,
  },
  {
    id: 'pr-4-3',
    marketId: 16, // Satara
    cropId: 4,    // Potato
    variety: 'Jyoti',
    reportingDate: TODAY_ISO,
    minPrice: 1380,
    maxPrice: 1980,
    modalPrice: 1710,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-SAT-01',
    isLatest: true,
    arrivalQuantityQuintals: 4800,
  },

  // Cotton records (₹6,900–₹7,500/Q)
  {
    id: 'pr-7-1',
    marketId: 13, // Nagpur Kalamna
    cropId: 7,    // Cotton
    variety: 'Long Staple (H-4 / BT)',
    reportingDate: TODAY_ISO,
    minPrice: 6950,
    maxPrice: 7650,
    modalPrice: 7380,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-NAG-05',
    isLatest: true,
    arrivalQuantityQuintals: 5400,
  },
  {
    id: 'pr-7-2',
    marketId: 14, // Jalgaon
    cropId: 7,    // Cotton
    variety: 'Medium Staple',
    reportingDate: TODAY_ISO,
    minPrice: 6800,
    maxPrice: 7500,
    modalPrice: 7250,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-JAL-02',
    isLatest: true,
    arrivalQuantityQuintals: 4200,
  },
  {
    id: 'pr-7-3',
    marketId: 20, // Rajkot (GJ)
    cropId: 7,    // Cotton
    variety: 'Long Staple (H-4 / BT)',
    reportingDate: TODAY_ISO,
    minPrice: 7050,
    maxPrice: 7780,
    modalPrice: 7450,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-GJ-RAJ-01',
    isLatest: true,
    arrivalQuantityQuintals: 9800,
  },

  // Wheat records (₹2,750–₹3,400/Q)
  {
    id: 'pr-8-1',
    marketId: 1, // Pune
    cropId: 8,   // Wheat
    variety: 'Sharbati (शरबती)',
    reportingDate: TODAY_ISO,
    minPrice: 2850,
    maxPrice: 3650,
    modalPrice: 3220,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-11',
    isLatest: true,
    arrivalQuantityQuintals: 3100,
  },
  {
    id: 'pr-8-2',
    marketId: 11, // Kolhapur
    cropId: 8,    // Wheat
    variety: 'Lokwan (लोकवान)',
    reportingDate: TODAY_ISO,
    minPrice: 2650,
    maxPrice: 3180,
    modalPrice: 2940,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-MH-KOP-03',
    isLatest: true,
    arrivalQuantityQuintals: 2700,
  },
  {
    id: 'pr-8-3',
    marketId: 22, // Belagavi (KA)
    cropId: 8,    // Wheat
    variety: 'Lokwan (लोकवान)',
    reportingDate: TODAY_ISO,
    minPrice: 2600,
    maxPrice: 3120,
    modalPrice: 2880,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-KA-BEL-01',
    isLatest: true,
    arrivalQuantityQuintals: 3500,
  },

  // Cauliflower records (₹1,450–₹1,950/Q)
  {
    id: 'pr-10-1',
    marketId: 1, // Pune
    cropId: 10,  // Cauliflower
    variety: 'Snowball',
    reportingDate: TODAY_ISO,
    minPrice: 1400,
    maxPrice: 2250,
    modalPrice: 1850,
    unit: '₹/Quintal',
    source: 'MSAMB (Maharashtra State Ag Mkt Board)',
    sourceRecordId: 'MS-MH-PUN-12',
    isLatest: true,
    arrivalQuantityQuintals: 2400,
  },
  {
    id: 'pr-10-2',
    marketId: 19, // Surat
    cropId: 10,   // Cauliflower
    variety: 'White Diamond',
    reportingDate: TODAY_ISO,
    minPrice: 1300,
    maxPrice: 2050,
    modalPrice: 1680,
    unit: '₹/Quintal',
    source: 'AGMARKNET (DMI)',
    sourceRecordId: 'AG-GJ-SUR-02',
    isLatest: true,
    arrivalQuantityQuintals: 3200,
  },
];

// Historical 30-day series for Onion at Lasalgaon APMC (showing price and arrivals)
export const HISTORICAL_ONION_LASALGAON = [
  { date: '2026-09-24', modalPrice: 2840, arrivalTonnes: 720 },
  { date: '2026-09-26', modalPrice: 2810, arrivalTonnes: 760 },
  { date: '2026-09-28', modalPrice: 2790, arrivalTonnes: 810 },
  { date: '2026-09-30', modalPrice: 2740, arrivalTonnes: 890 },
  { date: '2026-10-02', modalPrice: 2710, arrivalTonnes: 920 },
  { date: '2026-10-04', modalPrice: 2680, arrivalTonnes: 1040 },
  { date: '2026-10-06', modalPrice: 2650, arrivalTonnes: 1150 },
  { date: '2026-10-08', modalPrice: 2610, arrivalTonnes: 1210 },
  { date: '2026-10-10', modalPrice: 2580, arrivalTonnes: 1340 },
  { date: '2026-10-12', modalPrice: 2550, arrivalTonnes: 1400 },
  { date: '2026-10-14', modalPrice: 2530, arrivalTonnes: 1450 },
  { date: '2026-10-16', modalPrice: 2510, arrivalTonnes: 1490 },
  { date: '2026-10-18', modalPrice: 2540, arrivalTonnes: 1380 },
  { date: '2026-10-20', modalPrice: 2560, arrivalTonnes: 1410 },
  { date: '2026-10-22', modalPrice: 2570, arrivalTonnes: 1430 },
  { date: '2026-10-23', modalPrice: 2580, arrivalTonnes: 1450 },
];
