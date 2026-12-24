import React, { useMemo, useState } from 'react';
import { Calculator, Sprout, Share2, ChevronDown, RotateCcw } from 'lucide-react';
import { Language } from './Navbar';
import { PLANTS_24_DATA } from '../data/plants24Data';

interface FertilizerCalculatorProps {
  language: Language;
  initialCropId?: string;
}

type LandUnit = 'acre' | 'guntha' | 'hectare';

interface CropDosageSpec {
  seedKgPerHa: number;
  seedUnitNote?: { mr: string; en: string; hi: string };
  fymTonnesPerHa: number;
  ureaKgPerHa: number;
  dapKgPerHa: number;
  mopKgPerHa: number;
  splitNote: { mr: string; en: string; hi: string };
}

// Agronomic baseline per Hectare (1 Ha = 2.471 Acre = 98.84 Guntha)
const CROP_DOSAGE_SPECS: Record<string, CropDosageSpec> = {
  rice: {
    seedKgPerHa: 35,
    fymTonnesPerHa: 10,
    ureaKgPerHa: 195,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'लागवडीवेळी अर्धे नत्र + पूर्ण DAP व MOP; उरलेले युरिया २१ व ४५ दिवसांनी.',
      en: 'Apply full DAP & MOP + 50% Urea at transplanting; remaining Urea at 21 & 45 DAT.',
      hi: 'रोपाई पर पूरा DAP व MOP + 50% यूरिया; शेष यूरिया 21 व 45 दिन पर दें।',
    },
  },
  maize: {
    seedKgPerHa: 20,
    fymTonnesPerHa: 10,
    ureaKgPerHa: 210,
    dapKgPerHa: 130,
    mopKgPerHa: 70,
    splitNote: {
      mr: 'पेरणीवेळी पूर्ण DAP व MOP + १/३ युरिया; उरलेले ३० व ५० दिवसांनी.',
      en: 'Full DAP & MOP + 1/3 Urea basal; remaining Urea at 30 & 50 DAS.',
      hi: 'बुवाई पर पूरा DAP व MOP + 1/3 यूरिया; शेष 30 व 50 दिन पर दें।',
    },
  },
  tomato: {
    seedKgPerHa: 0.25,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 240,
    dapKgPerHa: 215,
    mopKgPerHa: 165,
    splitNote: {
      mr: 'गादी वाफ्यात पूर्ण शेणखत व DAP; युरिया व पोटॅश ३-४ हप्त्यांत ठिबकमधून.',
      en: 'FYM & DAP in raised beds; split Urea & MOP in 3–4 drip/soil doses.',
      hi: 'बेड में गोबर खाद व DAP; यूरिया व पोटाश 3-4 किस्तों में ड्रिप से दें।',
    },
  },
  brinjal: {
    seedKgPerHa: 0.4,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 220,
    dapKgPerHa: 175,
    mopKgPerHa: 125,
    splitNote: {
      mr: 'रोप लागवडीवेळी निम्मे नत्र + पूर्ण DAP/MOP; उर्वरित युरिया ३० व ६० दिवसांनी.',
      en: '50% Urea + full DAP/MOP at transplanting; remaining Urea at 30 & 60 DAT.',
      hi: 'रोपाई पर 50% यूरिया + पूरा DAP/MOP; शेष यूरिया 30 व 60 दिन पर।',
    },
  },
  okra: {
    seedKgPerHa: 10,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 175,
    dapKgPerHa: 130,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'पेरणीवेळी पूर्ण DAP/MOP + अर्धे युरिया; उरलेले ३० दिवसांनी.',
      en: 'Full DAP/MOP + 50% Urea at sowing; balance Urea at 30 DAS.',
      hi: 'बुवाई पर पूरा DAP/MOP + 50% यूरिया; शेष 30 दिन पर दें।',
    },
  },
  soybean: {
    seedKgPerHa: 75,
    fymTonnesPerHa: 8,
    ureaKgPerHa: 35,
    dapKgPerHa: 130,
    mopKgPerHa: 50,
    splitNote: {
      mr: 'रायझोबियम बीजप्रक्रियेसह संपूर्ण खत पेरणीवेळी एकाच वेळी द्या.',
      en: 'Apply entire basal dose at sowing along with Rhizobium seed inoculation.',
      hi: 'राइजोबियम बीज उपचार के साथ पूरी खाद बुवाई के समय एक साथ दें।',
    },
  },
  wheat: {
    seedKgPerHa: 100,
    fymTonnesPerHa: 10,
    ureaKgPerHa: 215,
    dapKgPerHa: 130,
    mopKgPerHa: 65,
    splitNote: {
      mr: 'पेरणीवेळी पूर्ण DAP/MOP + अर्धे युरिया; उरलेले २१ दिवसांनी (CRI अवस्था).',
      en: 'Full DAP/MOP + 50% Urea at sowing; remaining Urea at 21 DAS (CRI stage).',
      hi: 'बुवाई पर पूरा DAP/MOP + 50% यूरिया; शेष 21 दिन पर (CRI अवस्था)।',
    },
  },
  onion: {
    seedKgPerHa: 8,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 175,
    dapKgPerHa: 110,
    mopKgPerHa: 130,
    splitNote: {
      mr: 'पुनर्लागवडीवेळी पूर्ण DAP/MOP + अर्धे युरिया; उरलेले ३० व ४५ दिवसांनी (सल्फरसह).',
      en: 'Full DAP/MOP + 50% Urea at transplanting; balance Urea at 30 & 45 DAT.',
      hi: 'रोपाई पर पूरा DAP/MOP + 50% यूरिया; शेष 30 व 45 दिन पर दें।',
    },
  },
  potato: {
    seedKgPerHa: 2000,
    seedUnitNote: { mr: 'बेणे बटाटे', en: 'seed tubers', hi: 'बीज आलू' },
    fymTonnesPerHa: 20,
    ureaKgPerHa: 240,
    dapKgPerHa: 175,
    mopKgPerHa: 170,
    splitNote: {
      mr: 'लागवडीवेळी पूर्ण DAP/MOP + अर्धे युरिया; ३० दिवसांनी भर लावताना उरलेले युरिया.',
      en: 'Full DAP/MOP + 50% Urea at planting; remaining Urea during earthing-up at 30 DAP.',
      hi: 'बुवाई पर पूरा DAP/MOP + 50% यूरिया; 30 दिन पर मिट्टी चढ़ाते समय शेष यूरिया।',
    },
  },
  cauliflower: {
    seedKgPerHa: 0.45,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 220,
    dapKgPerHa: 175,
    mopKgPerHa: 130,
    splitNote: {
      mr: 'लागवडीवेळी पूर्ण DAP/MOP + बोरॉन; युरिया २५ व ४५ दिवसांनी द्या.',
      en: 'Full DAP/MOP + Boron at transplanting; top-dress Urea at 25 & 45 DAT.',
      hi: 'रोपाई पर पूरा DAP/MOP + बोरॉन; यूरिया 25 व 45 दिन पर दें।',
    },
  },
  carrot: {
    seedKgPerHa: 5,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 130,
    dapKgPerHa: 110,
    mopKgPerHa: 100,
    splitNote: {
      mr: 'ताजे शेणखत टाळा (मुळे दुभंगतात); कुजलेले खत व संपूर्ण बेसल डोस पेरणीपूर्वी द्या.',
      en: 'Use well-rotted FYM only (avoid fresh manure); apply NPK basal before sowing.',
      hi: 'केवल सड़ी गोबर खाद उपयोग करें; बुवाई से पहले बेसल खुराक दें।',
    },
  },
  peas: {
    seedKgPerHa: 75,
    fymTonnesPerHa: 10,
    ureaKgPerHa: 45,
    dapKgPerHa: 130,
    mopKgPerHa: 65,
    splitNote: {
      mr: 'पेरणीवेळी संपूर्ण खत एकदाच द्या; अतिरिक्त नत्र टाळा.',
      en: 'Apply full dose at sowing; avoid excess nitrogen.',
      hi: 'बुवाई के समय पूरी खुराक एक साथ दें; अधिक नाइट्रोजन न दें।',
    },
  },
  spinach: {
    seedKgPerHa: 25,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 140,
    dapKgPerHa: 85,
    mopKgPerHa: 50,
    splitNote: {
      mr: 'पेरणीवेळी DAP/MOP; प्रत्येक कापणीनंतर युरियाचा हलका हप्ता द्या.',
      en: 'DAP/MOP at sowing; light Urea top-dress after each leaf cutting.',
      hi: 'बुवाई पर DAP/MOP; हर कटाई के बाद यूरिया की हल्की खुराक दें।',
    },
  },
  garlic: {
    seedKgPerHa: 500,
    seedUnitNote: { mr: 'लसूण पाकळ्या', en: 'cloves', hi: 'लहसुन कलियां' },
    fymTonnesPerHa: 20,
    ureaKgPerHa: 175,
    dapKgPerHa: 110,
    mopKgPerHa: 100,
    splitNote: {
      mr: 'लागवडीवेळी पूर्ण DAP/MOP + अर्धे युरिया; ३० व ४५ दिवसांनी उरलेले युरिया.',
      en: 'Full DAP/MOP + 50% Urea at planting; remaining Urea at 30 & 45 DAP.',
      hi: 'रोपाई पर पूरा DAP/MOP + 50% यूरिया; शेष 30 व 45 दिन पर दें।',
    },
  },
  watermelon: {
    seedKgPerHa: 2.5,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 175,
    dapKgPerHa: 110,
    mopKgPerHa: 100,
    splitNote: {
      mr: 'बेडमध्ये शेणखत + DAP; फळधारणेवेळी पालाश व कॅल्शियम नायट्रेट द्या.',
      en: 'FYM + DAP in beds; boost Potash & Calcium Nitrate at fruit set.',
      hi: 'बेड में गोबर खाद + DAP; फल बनते समय पोटाश व कैल्शियम नाइट्रेट दें।',
    },
  },
  cucumber: {
    seedKgPerHa: 2.5,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 160,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'लागवडीवेळी बेसल डोस व वेली पसरताना युरियाचे दोन हप्ते द्या.',
      en: 'Basal dose at sowing + 2 Urea splits during vine growth & flowering.',
      hi: 'बुवाई पर बेसल खुराक + बेल बढ़ने व फूल आने पर यूरिया की 2 किस्तें।',
    },
  },
  'bitter-gourd': {
    seedKgPerHa: 4,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 175,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'मल्चिंग व मांडव पद्धतीत दर १५ दिवसांनी विद्राव्य खते द्या.',
      en: 'Apply water-soluble NPK every 15 days under trellis/drip system.',
      hi: 'मचान व ड्रिप पद्धति में हर 15 दिन पर घुलनशील NPK दें।',
    },
  },
  'bottle-gourd': {
    seedKgPerHa: 4,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 175,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'लागवडीवेळी शेणखत + DAP; फुलोऱ्यापूर्वी युरिया व फळवाढीसाठी पोटॅश.',
      en: 'FYM + DAP at planting; Urea before flowering and Potash for fruit sizing.',
      hi: 'रोपाई पर गोबर खाद + DAP; फूल से पहले यूरिया व फल वृद्धि के लिए पोटाश।',
    },
  },
  'green-chilli': {
    seedKgPerHa: 0.75,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 220,
    dapKgPerHa: 130,
    mopKgPerHa: 100,
    splitNote: {
      mr: '३०, ६० व ९० दिवसांनी युरिया व पालाशचे समान हप्ते द्या.',
      en: 'Split Urea and Potash evenly at 30, 60, and 90 DAT.',
      hi: '30, 60 व 90 दिन पर यूरिया व पोटाश की बराबर किस्तें दें।',
    },
  },
  pomegranate: {
    seedKgPerHa: 740,
    seedUnitNote: { mr: 'कलमे/रोपे', en: 'saplings', hi: 'पौधे/कलमें' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 320,
    dapKgPerHa: 215,
    mopKgPerHa: 250,
    splitNote: {
      mr: 'बहार धरताना प्रत्येक झाडास शेणखत + NPK विभागून ठिबकमधून द्या.',
      en: 'Divide FYM & NPK per tree across bahar initiation and fruit filling.',
      hi: 'बहार लेते समय प्रति पौधा गोबर खाद व NPK को किस्तों में दें।',
    },
  },
  grapes: {
    seedKgPerHa: 1650,
    seedUnitNote: { mr: 'कलमे/रोपे', en: 'grafted vines', hi: 'ग्राफ्टेड बेलें' },
    fymTonnesPerHa: 30,
    ureaKgPerHa: 350,
    dapKgPerHa: 260,
    mopKgPerHa: 330,
    splitNote: {
      mr: 'एप्रिल व ऑक्टोबर छाटणीनंतर विभागून खत व सूक्ष्म अन्नद्रव्ये द्या.',
      en: 'Split nutrients across April foundation & October fruit pruning.',
      hi: 'अप्रैल व अक्टूबर छंटाई के बाद विभाजित खुराक व सूक्ष्म पोषक तत्व दें।',
    },
  },
  banana: {
    seedKgPerHa: 3080,
    seedUnitNote: { mr: 'टिश्यू कल्चर रोपे', en: 'tissue-culture plants', hi: 'टिश्यू कल्चर पौधे' },
    fymTonnesPerHa: 30,
    ureaKgPerHa: 430,
    dapKgPerHa: 220,
    mopKgPerHa: 500,
    splitNote: {
      mr: 'केळीला पालाश (MOP) जास्त लागतो; १ ते ७ महिन्यांत दरमहा खते द्या.',
      en: 'Banana needs high Potash (MOP); apply monthly from month 1 to 7.',
      hi: 'केले को पोटाश (MOP) अधिक चाहिए; 1 से 7 माह तक मासिक खुराक दें।',
    },
  },
  mango: {
    seedKgPerHa: 100,
    seedUnitNote: { mr: 'कलमे (१०×१० मी)', en: 'grafted trees', hi: 'कलमी पौधे' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 220,
    dapKgPerHa: 175,
    mopKgPerHa: 170,
    splitNote: {
      mr: 'जून व सप्टेंबरमध्ये झाडाच्या घेरानुसार शेणखत व NPK द्या.',
      en: 'Apply FYM & NPK in June and September in canopy drip ring.',
      hi: 'जून व सितंबर में पेड़ के घेरे में गोबर खाद व NPK दें।',
    },
  },
  coriander: {
    seedKgPerHa: 18,
    fymTonnesPerHa: 12,
    ureaKgPerHa: 85,
    dapKgPerHa: 65,
    mopKgPerHa: 35,
    splitNote: {
      mr: 'धने भरडून पेरा; पेरणीवेळी DAP आणि २० दिवसांनी हलके युरिया.',
      en: 'Split coriander seeds before sowing; DAP basal & light Urea at 20 DAS.',
      hi: 'बीज तोड़कर बुवाई करें; बुवाई पर DAP व 20 दिन पर हल्का यूरिया।',
    },
  },
  cotton: {
    seedKgPerHa: 2.5,
    fymTonnesPerHa: 10,
    ureaKgPerHa: 215,
    dapKgPerHa: 130,
    mopKgPerHa: 100,
    splitNote: {
      mr: 'पेरणीवेळी DAP/MOP; युरिया ३०, ६० व ९० दिवसांनी विभागून द्या.',
      en: 'DAP/MOP basal; split Urea at 30, 60, and 90 DAS.',
      hi: 'बुवाई पर DAP/MOP; यूरिया 30, 60 व 90 दिन पर दें।',
    },
  },
  sugarcane: {
    seedKgPerHa: 7500,
    seedUnitNote: { mr: 'बेणे कांड्या (kg)', en: 'seed cane', hi: 'गन्ना बीज' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 540,
    dapKgPerHa: 250,
    mopKgPerHa: 190,
    splitNote: {
      mr: 'लागणीवेळी पूर्ण DAP/MOP; नत्र ४ हप्त्यांत (६, १२, १६ व २० आठवडे).',
      en: 'Full DAP/MOP basal; split Urea in 4 doses up to earthing-up.',
      hi: 'रोपाई पर पूरा DAP/MOP; यूरिया 4 किस्तों में मिट्टी चढ़ाने तक दें।',
    },
  },
  turmeric: {
    seedKgPerHa: 2500,
    seedUnitNote: { mr: 'मातृकंद बेणे', en: 'seed rhizomes', hi: 'बीज कंद' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 340,
    dapKgPerHa: 215,
    mopKgPerHa: 165,
    splitNote: {
      mr: 'गादी वाफ्यात शेणखत + DAP; युरिया व पोटॅश ४५ व ९० दिवसांनी.',
      en: 'FYM + DAP in raised beds; top-dress Urea & MOP at 45 & 90 DAP.',
      hi: 'बेड में गोबर खाद + DAP; यूरिया व पोटाश 45 व 90 दिन पर दें।',
    },
  },
  ginger: {
    seedKgPerHa: 1800,
    seedUnitNote: { mr: 'बेणे कंद', en: 'seed rhizomes', hi: 'बीज कंद' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 200,
    dapKgPerHa: 160,
    mopKgPerHa: 165,
    splitNote: {
      mr: 'लागणीवेळी DAP; ४५ व ९० दिवसांनी भर लावताना युरिया व पोटॅश.',
      en: 'DAP basal; apply Urea & MOP during earthing-up at 45 & 90 DAP.',
      hi: 'बुवाई पर DAP; 45 व 90 दिन पर मिट्टी चढ़ाते समय यूरिया व पोटाश।',
    },
  },
  cabbage: {
    seedKgPerHa: 0.45,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 260,
    dapKgPerHa: 160,
    mopKgPerHa: 125,
    splitNote: {
      mr: 'रोप लागवडीवेळी DAP/MOP + बोरॅक्स; युरिया २५ व ४५ दिवसांनी.',
      en: 'DAP/MOP + Borax at transplanting; split Urea at 25 & 45 DAT.',
      hi: 'रोपाई पर DAP/MOP + बोरेक्स; यूरिया 25 व 45 दिन पर दें।',
    },
  },
  radish: {
    seedKgPerHa: 8,
    fymTonnesPerHa: 15,
    ureaKgPerHa: 90,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'पेरणीवेळी पूर्ण DAP/MOP + अर्धे युरिया; २० दिवसांनी उरलेले युरिया.',
      en: 'Full DAP/MOP + 50% Urea at sowing; balance Urea at 20 DAS.',
      hi: 'बुवाई पर पूरा DAP/MOP + 50% यूरिया; शेष 20 दिन पर दें।',
    },
  },
  pumpkin: {
    seedKgPerHa: 4,
    fymTonnesPerHa: 20,
    ureaKgPerHa: 130,
    dapKgPerHa: 110,
    mopKgPerHa: 85,
    splitNote: {
      mr: 'आळ्यात शेणखत + DAP; वेल पसरताना युरिया व फळवाढीसाठी पोटॅश.',
      en: 'FYM + DAP in pits; Urea at vining and MOP at fruiting.',
      hi: 'थाले में गोबर खाद + DAP; बेल बढ़ने पर यूरिया व फल पर पोटाश।',
    },
  },
  'pigeon-pea': {
    seedKgPerHa: 15,
    fymTonnesPerHa: 5,
    ureaKgPerHa: 20,
    dapKgPerHa: 110,
    mopKgPerHa: 0,
    splitNote: {
      mr: 'पेरणीवेळी संपूर्ण DAP एकाच वेळी द्या; रायझोबियम बीजप्रक्रिया करा.',
      en: 'Apply full DAP basal at sowing along with Rhizobium culture.',
      hi: 'बुवाई के समय पूरा DAP एक साथ दें व राइजोबियम उपचार करें।',
    },
  },
  chickpea: {
    seedKgPerHa: 75,
    fymTonnesPerHa: 5,
    ureaKgPerHa: 20,
    dapKgPerHa: 110,
    mopKgPerHa: 50,
    splitNote: {
      mr: 'पेरणीवेळी बेसल डोस + फुलोऱ्यात २% युरियाची फवारणी.',
      en: 'Apply basal dose at sowing + 2% Urea foliar at flowering.',
      hi: 'बुवाई पर बेसल खुराक + फूल आने पर 2% यूरिया छिड़काव।',
    },
  },
  papaya: {
    seedKgPerHa: 0.4,
    fymTonnesPerHa: 25,
    ureaKgPerHa: 350,
    dapKgPerHa: 220,
    mopKgPerHa: 300,
    splitNote: {
      mr: 'प्रत्येक दोन महिन्यांनी विभागून ठिबकमधून युरिया, पालाश व बोरॉन द्या.',
      en: 'Apply Urea, Potash & Boron in 6 bi-monthly splits via drip.',
      hi: 'हर 2 माह में ड्रिप से यूरिया, पोटाश व बोरॉन की 6 किस्तें दें।',
    },
  },
  guava: {
    seedKgPerHa: 280,
    seedUnitNote: { mr: 'कलमे', en: 'grafts', hi: 'कलमें' },
    fymTonnesPerHa: 20,
    ureaKgPerHa: 220,
    dapKgPerHa: 160,
    mopKgPerHa: 170,
    splitNote: {
      mr: 'मृग बहार व हिवाळी बहारसाठी जून व सप्टेंबरमध्ये विभागून खते द्या.',
      en: 'Split nutrients in June and September around tree drip ring.',
      hi: 'जून व सितंबर में पेड़ के घेरे में विभाजित खाद दें।',
    },
  },
  orange: {
    seedKgPerHa: 280,
    seedUnitNote: { mr: 'कलमे', en: 'budded trees', hi: 'कलमी पौधे' },
    fymTonnesPerHa: 25,
    ureaKgPerHa: 300,
    dapKgPerHa: 150,
    mopKgPerHa: 170,
    splitNote: {
      mr: 'बहार धरताना व फळवाढीच्या काळात झिंक-बोरॉनसह NPK द्या.',
      en: 'Apply NPK with Zinc & Boron at bahar initiation and fruit growth.',
      hi: 'बहार व फल वृद्धि के समय जिंक-बोरॉन के साथ NPK दें।',
    },
  },
};

export const FertilizerCalculator: React.FC<FertilizerCalculatorProps> = ({
  language,
  initialCropId = 'onion',
}) => {
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  const [expanded, setExpanded] = useState(true);
  const [selectedCropId, setSelectedCropId] = useState(initialCropId);
  const [landArea, setLandArea] = useState<string>('1');
  const [landUnit, setLandUnit] = useState<LandUnit>('acre');

  const selectedPlant = useMemo(
    () => PLANTS_24_DATA.find((p) => p.id === selectedCropId) || PLANTS_24_DATA[0],
    [selectedCropId]
  );

  const areaInHectares = useMemo(() => {
    const val = parseFloat(landArea);
    if (!Number.isFinite(val) || val <= 0) return 0;
    if (landUnit === 'hectare') return val;
    if (landUnit === 'acre') return val / 2.471;
    return val / 98.84; // guntha
  }, [landArea, landUnit]);

  const result = useMemo(() => {
    const spec = CROP_DOSAGE_SPECS[selectedCropId] || CROP_DOSAGE_SPECS.onion;
    const seedQty = spec.seedKgPerHa * areaInHectares;
    const fymTonnes = spec.fymTonnesPerHa * areaInHectares;
    const ureaKg = Math.round(spec.ureaKgPerHa * areaInHectares);
    const dapKg = Math.round(spec.dapKgPerHa * areaInHectares);
    const mopKg = Math.round(spec.mopKgPerHa * areaInHectares);

    return {
      spec,
      seedDisplay:
        spec.seedKgPerHa >= 100 && spec.seedUnitNote
          ? `${Math.round(seedQty).toLocaleString('en-IN')}`
          : seedQty < 1
          ? `${Math.round(seedQty * 1000)} g`
          : `${seedQty.toFixed(1)} kg`,
      seedUnitLabel: spec.seedUnitNote ? spec.seedUnitNote[language] || spec.seedUnitNote.en : '',
      fymTonnes: fymTonnes.toFixed(1),
      ureaKg,
      ureaBags: (ureaKg / 45).toFixed(1),
      dapKg,
      dapBags: (dapKg / 50).toFixed(1),
      mopKg,
      mopBags: (mopKg / 50).toFixed(1),
    };
  }, [selectedCropId, areaInHectares, language]);

  const unitName =
    landUnit === 'acre'
      ? tr('एकर', 'Acre', 'एकड़')
      : landUnit === 'guntha'
      ? tr('गुंठा', 'Guntha', 'गुंठा')
      : tr('हेक्टर', 'Hectare', 'हेक्टेयर');

  const cropName = selectedPlant.name[language] || selectedPlant.name.en;

  const whatsappText = encodeURIComponent(
    `🌱 *${tr('शेतकरी मित्र खत व बियाणे प्रमाण', 'Shetkari Mitr Seed & Fertilizer Plan', 'शेतकरी मित्र खाद व बीज मात्रा')}*\n` +
      `${tr('पीक:', 'Crop:', 'फसल:')} ${cropName}\n` +
      `${tr('क्षेत्र:', 'Land Area:', 'क्षेत्रफल:')} ${landArea || 0} ${unitName}\n` +
      `• ${tr('बियाणे:', 'Seed:', 'बीज:')} ${result.seedDisplay} ${result.seedUnitLabel}\n` +
      `• ${tr('शेणखत:', 'FYM:', 'गोबर खाद:')} ${result.fymTonnes} ${tr('टन', 'Tonnes', 'टन')}\n` +
      `• ${tr('युरिया (Urea):', 'Urea:', 'यूरिया:')} ${result.ureaKg} kg (${result.ureaBags} ${tr('बॅग', 'bags', 'बैग')})\n` +
      `• DAP: ${result.dapKg} kg (${result.dapBags} ${tr('बॅग', 'bags', 'बैग')})\n` +
      `• ${tr('पोटॅश (MOP):', 'Potash (MOP):', 'पोटाश (MOP):')} ${result.mopKg} kg (${result.mopBags} ${tr('बॅग', 'bags', 'बैग')})`
  );

  return (
    <section
      id="fertilizer-calculator"
      className="rounded-2xl bg-white/95 dark:bg-[#161D1A]/95 backdrop-blur-md border border-[#E7E5E0] dark:border-[#26322D] shadow-sm p-5 sm:p-6"
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-[#1B4332] dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
              {tr(
                'एकराप्रमाणे खत व बियाणे प्रमाण कॅल्क्युलेटर',
                'Land-Area Fertilizer & Seed Dosage Calculator',
                'क्षेत्रफल अनुसार खाद व बीज मात्रा कैलकुलेटर'
              )}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {tr(
                'पीक आणि तुमची जमीन (एकर / गुंठा / हेक्टर) निवडा आणि अचूक बियाणे व खताची गोणी संख्या पहा.',
                'Select a crop and enter your land area (Acre / Guntha / Hectare) for exact seed & fertilizer bags.',
                'फसल और जमीन (एकड़ / गुंठा / हेक्टेयर) चुनें और सटीक बीज व खाद के बैग देखें।'
              )}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D] text-xs font-semibold text-stone-700 dark:text-stone-200 cursor-pointer"
        >
          <span>{expanded ? tr('लपवा', 'Collapse', 'छोटा करें') : tr('उघडा', 'Open Calculator', 'खोलें')}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {expanded && (
        <div className="mt-5 pt-5 border-t border-[#E7E5E0] dark:border-[#26322D] space-y-5">
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                {tr('१. पीक निवडा', '1. Select Crop', '1. फसल चुनें')}
              </label>
              <select
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D] text-xs font-semibold text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
              >
                {PLANTS_24_DATA.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{p.number} — {p.name[language] || p.name.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                {tr('२. जमिनीचे क्षेत्रफळ', '2. Land Area', '2. भूमि क्षेत्रफल')}
              </label>
              <input
                type="number"
                min="0.1"
                step="0.5"
                value={landArea}
                onChange={(e) => setLandArea(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D] text-xs font-bold text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                {tr('३. एकक निवडा', '3. Area Unit', '3. क्षेत्र इकाई')}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  { id: 'acre', label: tr('एकर', 'Acre', 'एकड़') },
                  { id: 'guntha', label: tr('गुंठा', 'Guntha', 'गुंठा') },
                  { id: 'hectare', label: tr('हेक्टर', 'Hectare', 'हेक्टेयर') },
                ] as const).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setLandUnit(u.id)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      landUnit === u.id
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-[#F8F7F4] dark:bg-[#0F1412] text-stone-700 dark:text-stone-300 border-[#E7E5E0] dark:border-[#26322D]'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculated Dosage Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D]">
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {tr('बियाणे / रोपे', 'Seed / Plants', 'बीज / पौधे')}
              </div>
              <div className="text-lg font-bold text-[#1B4332] dark:text-emerald-400 mt-1">
                {result.seedDisplay}
              </div>
              {result.seedUnitLabel && (
                <div className="text-[10px] text-stone-500 dark:text-stone-400">{result.seedUnitLabel}</div>
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D]">
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {tr('शेणखत (FYM)', 'Organic FYM', 'गोबर खाद')}
              </div>
              <div className="text-lg font-bold text-stone-900 dark:text-white mt-1">
                {result.fymTonnes} <span className="text-xs font-medium">{tr('टन', 't', 'टन')}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D]">
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {tr('युरिया (45kg बॅग)', 'Urea (45kg bag)', 'यूरिया (45kg बैग)')}
              </div>
              <div className="text-lg font-bold text-stone-900 dark:text-white mt-1">
                {result.ureaKg} <span className="text-xs font-medium">kg</span>
              </div>
              <div className="text-[10px] font-semibold text-[#1B4332] dark:text-emerald-400">
                ≈ {result.ureaBags} {tr('बॅग', 'bags', 'बैग')}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D]">
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {tr('डी.ए.पी. (50kg बॅग)', 'DAP (50kg bag)', 'डीएपी (50kg बैग)')}
              </div>
              <div className="text-lg font-bold text-stone-900 dark:text-white mt-1">
                {result.dapKg} <span className="text-xs font-medium">kg</span>
              </div>
              <div className="text-[10px] font-semibold text-[#1B4332] dark:text-emerald-400">
                ≈ {result.dapBags} {tr('बॅग', 'bags', 'बैग')}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D] col-span-2 sm:col-span-1">
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {tr('पोटॅश MOP (50kg)', 'Potash MOP (50kg)', 'पोटाश MOP (50kg)')}
              </div>
              <div className="text-lg font-bold text-stone-900 dark:text-white mt-1">
                {result.mopKg} <span className="text-xs font-medium">kg</span>
              </div>
              <div className="text-[10px] font-semibold text-[#1B4332] dark:text-emerald-400">
                ≈ {result.mopBags} {tr('बॅग', 'bags', 'बैग')}
              </div>
            </div>
          </div>

          {/* Split Application Advice + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/40 text-xs">
            <div className="flex items-start space-x-2 text-stone-700 dark:text-stone-200">
              <Sprout className="w-4 h-4 text-[#1B4332] dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{result.spec.splitNote[language] || result.spec.splitNote.en}</span>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLandArea('1');
                  setLandUnit('acre');
                }}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0F1412] border border-[#E7E5E0] dark:border-[#26322D] text-stone-700 dark:text-stone-200 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tr('१ एकर', '1 Acre', '1 एकड़')}</span>
              </button>

              <a
                href={`https://wa.me/?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
