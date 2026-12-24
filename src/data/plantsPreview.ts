import type { LText } from './plants24Data';

export interface PlantPreviewItem {
  id: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
  duration: string;
  name: LText;
  pesticideSolution: LText;
  yield: string;
}

export const PLANTS_PREVIEW_6: PlantPreviewItem[] = [
  {
    id: 'rice',
    season: 'Kharif',
    duration: '110–145 days',
    name: { mr: 'भात / तांदूळ (Rice / Paddy)', en: 'Rice (Paddy)', hi: 'धान / चावल (Rice)' },
    pesticideSolution: {
      mr: 'निंबोळी अर्क ३% किंवा क्लोरँट्रानिलिप्रोल + ब्युटाक्लोर तणनाशक',
      en: 'Carbendazim seed treat, Butachlor (3 DAT), Neem oil 3% or Chlorantraniliprole',
      hi: 'कार्बेन्डाजिम बीज उपचार, ब्यूटाक्लोर, नीम तेल 3% या क्लोरेंट्रानिलिप्रोल',
    },
    yield: '4–6 tonnes/ha',
  },
  {
    id: 'maize',
    season: 'Kharif',
    duration: '85–110 days',
    name: { mr: 'मका (Sweet & Field Corn)', en: 'Maize (Sweet & Field Corn)', hi: 'मक्का (स्वीट व फील्ड कॉर्न)' },
    pesticideSolution: {
      mr: 'थायरम बीजप्रक्रिया + स्पिनेटोरम किंवा इमामेक्टिन बेंझोएट पोंग्यात फवारणी',
      en: 'Thiram seed treat + Spinetoram or Emamectin benzoate into whorl',
      hi: 'थायरम बीज उपचार + स्पिनेटोरम या इमामेक्टिन बेंजोएट का पोंगे में छिड़काव',
    },
    yield: '4–6 tonnes/ha',
  },
  {
    id: 'tomato',
    season: 'Kharif',
    duration: '110–130 days',
    name: { mr: 'टोमॅटो (Tomato)', en: 'Tomato', hi: 'टमाटर (Tomato)' },
    pesticideSolution: {
      mr: 'कॉपर ऑक्सिक्लोराईड (करपा) + स्पिनोसॅड (अळी) + कॅल्शियम-बोरॉन',
      en: 'Copper Oxychloride (blight), Spinosad (fruit borer), Calcium-Boron',
      hi: 'कॉपर ऑक्सीक्लोराइड (झुलसा), स्पिनोसैड (फल छेदक), कैल्शियम-बोरॉन',
    },
    yield: '25–40 tonnes/ha',
  },
  {
    id: 'brinjal',
    season: 'Kharif',
    duration: '120–150 days',
    name: { mr: 'वांगी (Brinjal / Eggplant)', en: 'Brinjal (Eggplant)', hi: 'बैंगन (Brinjal)' },
    pesticideSolution: {
      mr: 'कामगंध सापळे (१२/हे.) + निंबोळी अर्क ५ मिली/लि.',
      en: 'Pheromone traps (12/ha) + clip drooping shoots + Neem oil (5 ml/L)',
      hi: 'फेरोमोन ट्रैप (12/हे.) + सूखे तने काटें + नीम तेल (5 मिली/ली.)',
    },
    yield: '25–35 tonnes/ha',
  },
  {
    id: 'okra',
    season: 'Kharif',
    duration: '90–110 days',
    name: { mr: 'भेंडी (Okra / Lady’s Finger)', en: "Okra (Bhindi / Lady's Finger)", hi: 'भिंडी (Okra)' },
    pesticideSolution: {
      mr: 'पिवळे चिकट सापळे + निंबोळी आधारित फवारणी',
      en: 'Sticky traps + neem-based sprays + 40-day weed-free field',
      hi: 'चिपचिपे ट्रैप + नीम आधारित छिड़काव',
    },
    yield: '10–14 tonnes/ha',
  },
  {
    id: 'soybean',
    season: 'Kharif',
    duration: '90–110 days',
    name: { mr: 'सोयाबीन (Soybean)', en: 'Soybean', hi: 'सोयाबीन (Soybean)' },
    pesticideSolution: {
      mr: 'रायझोबियम + PSB बीजप्रक्रिया, क्लोरँट्रानिलिप्रोल किंवा NSKE ५%',
      en: 'Chlorantraniliprole or NSKE 5% spray + hand weeding at 20 & 40 DAS',
      hi: 'क्लोरेन्ट्रानिलिप्रोल या NSKE 5% छिड़काव',
    },
    yield: '2.0–2.8 tonnes/ha',
  },
];
