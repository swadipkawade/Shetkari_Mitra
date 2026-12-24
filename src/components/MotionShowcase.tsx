import React, { useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Sun,
  Moon,
  Languages,
  CheckCircle2,
  Sprout,
  TrendingUp,
  Truck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { Language, NavTab } from './Navbar';

interface MotionShowcaseProps {
  language: Language;
  onNavigate?: (tab: NavTab) => void;
}

interface LText {
  mr: string;
  en: string;
  hi: string;
}

interface KharifCropTimeline {
  id: string;
  name: LText;
  englishName: string;
  seasonTag: LText;
  steps: { day: LText; title: LText; detail: LText }[];
}

const KHARIF_CROPS: KharifCropTimeline[] = [
  {
    id: 'rice',
    name: { mr: 'भात (तांदूळ)', en: 'Rice (Paddy)', hi: 'धान (चावल)' },
    englishName: 'Rice',
    seasonTag: { mr: 'खरीप • १२०–१३५ दिवस', en: 'Kharif • 120–135 Days', hi: 'खरीफ • 120–135 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–२०', en: 'Step 1 • Day 1–20', hi: 'चरण 1 • दिन 1–20' },
        title: { mr: 'रोपवाटिका व बीजप्रक्रिया', en: 'Nursery & Seed Treatment', hi: 'नर्सरी व बीज उपचार' },
        detail: { mr: 'गादी वाफ्यावर पेरणी व अझोटोबॅक्टर प्रक्रिया', en: 'Raised-bed nursery sowing with Azotobacter treatment', hi: 'उठी क्यारी में बुवाई व एजोटोबैक्टर उपचार' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस २१–३०', en: 'Step 2 • Day 21–30', hi: 'चरण 2 • दिन 21–30' },
        title: { mr: 'चिखलणी व पुनर्लागवड', en: 'Puddling & Transplanting', hi: 'मथाई व रोपाई' },
        detail: { mr: '२०×१५ सेमी अंतरावर २–३ रोपांची लागवड', en: 'Transplant 2–3 seedlings per hill at 20×15 cm spacing', hi: '20×15 सेमी दूरी पर 2–3 पौधों की रोपाई' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस ३१–५५', en: 'Step 3 • Day 31–55', hi: 'चरण 3 • दिन 31–55' },
        title: { mr: 'फुटवे व पहिला हप्ता', en: 'Tillering & First Split', hi: 'कल्ले व पहली खुराक' },
        detail: { mr: 'नियंत्रित पाणी पातळी (२–३ सेमी) व नत्र खत', en: 'Maintain 2–3 cm water level and apply nitrogen split', hi: '2–3 सेमी पानी स्तर व नाइट्रोजन की खुराक' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ५६–८०', en: 'Step 4 • Day 56–80', hi: 'चरण 4 • दिन 56–80' },
        title: { mr: 'पीक संरक्षण व तण नियंत्रण', en: 'Crop & Weed Protection', hi: 'फसल सुरक्षा व निराई' },
        detail: { mr: 'खोडातील अळी व करपा रोगासाठी प्रतिबंधात्मक फवारणी', en: 'Preventive spray for stem borer and leaf blast', hi: 'तना छेदक व झुलसा रोग से बचाव का छिड़काव' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ८१–१०५', en: 'Step 5 • Day 81–105', hi: 'चरण 5 • दिन 81–105' },
        title: { mr: 'ओंब्या येणे व दाणे भरणे', en: 'Panicle & Grain Filling', hi: 'बाली व दाना भराव' },
        detail: { mr: 'पोटॅश मात्रा व शेतात ओलावा टिकवणे', en: 'Potash supplement and steady field moisture', hi: 'पोटाश की मात्रा व खेत में नमी बनाए रखना' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ११०–१३०', en: 'Step 6 • Day 110–130', hi: 'चरण 6 • दिन 110–130' },
        title: { mr: 'कापणी व मळणी', en: 'Harvest & Threshing', hi: 'कटाई व गहाई' },
        detail: { mr: '८०% दाणे पिवळे झाल्यावर कापणी व वाळवणी', en: 'Harvest at 80% golden grain stage and sun-dry', hi: '80% दाने सुनहरे होने पर कटाई व सुखाई' },
      },
    ],
  },
  {
    id: 'corn',
    name: { mr: 'मका', en: 'Corn (Maize)', hi: 'मक्का' },
    englishName: 'Corn',
    seasonTag: { mr: 'खरीप • ९५–११० दिवस', en: 'Kharif • 95–110 Days', hi: 'खरीफ • 95–110 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–५', en: 'Step 1 • Day 1–5', hi: 'चरण 1 • दिन 1–5' },
        title: { mr: 'मशागत व टोकण पेरणी', en: 'Tillage & Dibbling', hi: 'जुताई व बुवाई' },
        detail: { mr: '६०×२० सेमी अंतरावर सरी-वरंब्यावर पेरणी', en: 'Ridge-furrow sowing at 60×20 cm spacing', hi: '60×20 सेमी दूरी पर मेड़-नाली बुवाई' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस १२–२५', en: 'Step 2 • Day 12–25', hi: 'चरण 2 • दिन 12–25' },
        title: { mr: 'विरळणी व कोळपणी', en: 'Thinning & Interculture', hi: 'छंटाई व निराई' },
        detail: { mr: 'रोपांची संख्या मर्यादित करून तणमुक्त शेत', en: 'Maintain optimal plant stand and keep weed-free', hi: 'पौध संख्या संतुलित कर खरपतवार मुक्त खेत' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस २६–४५', en: 'Step 3 • Day 26–45', hi: 'चरण 3 • दिन 26–45' },
        title: { mr: 'गुडघ्याएवढी वाढ व नत्र', en: 'Knee-High Growth & N', hi: 'घुटने तक बढ़वार व नाइट्रोजन' },
        detail: { mr: 'मातीची भर लावणे व युरियाचा दुसरा हप्ता', en: 'Earthing up and second urea top-dressing', hi: 'मिट्टी चढ़ाना व यूरिया की दूसरी खुराक' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ४६–६५', en: 'Step 4 • Day 46–65', hi: 'चरण 4 • दिन 46–65' },
        title: { mr: 'लष्करी अळी नियंत्रण', en: 'Fall Armyworm Control', hi: 'फॉल आर्मीवर्म नियंत्रण' },
        detail: { mr: 'फेरोमोन सापळे व जैविक कीड नियंत्रण', en: 'Pheromone traps and biological pest control', hi: 'फेरोमोन ट्रैप व जैविक कीट नियंत्रण' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ६६–८५', en: 'Step 5 • Day 66–85', hi: 'चरण 5 • दिन 66–85' },
        title: { mr: 'तुरा व कणसांत दाणे भरणे', en: 'Tasseling & Cob Filling', hi: 'मंजरी व भुट्टा भराव' },
        detail: { mr: 'फुलोऱ्यात पाण्याचा ताण पडू न देणे', en: 'Avoid moisture stress during silking & cob fill', hi: 'फूल आने पर पानी की कमी न होने दें' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ९५–११०', en: 'Step 6 • Day 95–110', hi: 'चरण 6 • दिन 95–110' },
        title: { mr: 'कणसे काढणी व प्रतवारी', en: 'Cob Harvest & Grading', hi: 'कटाई व ग्रेडिंग' },
        detail: { mr: 'ओलावा १४% खाली आणून बाजारपेठेत विक्री', en: 'Dry below 14% moisture before market sale', hi: '14% से कम नमी पर मंडी में बिक्री' },
      },
    ],
  },
  {
    id: 'tomato',
    name: { mr: 'टोमॅटो', en: 'Tomato', hi: 'टमाटर' },
    englishName: 'Tomato',
    seasonTag: { mr: 'खरीप • ७०–९० दिवस', en: 'Kharif • 70–90 Days', hi: 'खरीफ • 70–90 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–२५', en: 'Step 1 • Day 1–25', hi: 'चरण 1 • दिन 1–25' },
        title: { mr: 'प्रो-ट्रे रोपनिर्मिती', en: 'Pro-Tray Nursery', hi: 'प्रो-ट्रे नर्सरी' },
        detail: { mr: 'कोकोपीट ट्रे मध्ये निरोगी संकरित रोपे तयार करणे', en: 'Raise healthy hybrid seedlings in cocopeat trays', hi: 'कोकोपीट ट्रे में स्वस्थ संकर पौध तैयार करना' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस २६–३५', en: 'Step 2 • Day 26–35', hi: 'चरण 2 • दिन 26–35' },
        title: { mr: 'मल्चिंग व ठिबक लागवड', en: 'Mulching & Drip', hi: 'मल्चिंग व ड्रिप रोपाई' },
        detail: { mr: 'बेडवर मल्चिंग पेपर टाकून रोपांची पुनर्लागवड', en: 'Transplant on raised beds with mulch & drip', hi: 'बेड पर मल्चिंग पेपर लगाकर पौधों की रोपाई' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस ३६–५०', en: 'Step 3 • Day 36–50', hi: 'चरण 3 • दिन 36–50' },
        title: { mr: 'बांबू व तार आधार (स्टेकिंग)', en: 'Bamboo & Wire Staking', hi: 'बांस व तार का सहारा' },
        detail: { mr: 'वेलींना तारेचा आधार व खालची पानं काढणे', en: 'Provide trellis support and prune lower leaves', hi: 'पौधों को तार का सहारा व निचली पत्तियां हटाना' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ५१–६५', en: 'Step 4 • Day 51–65', hi: 'चरण 4 • दिन 51–65' },
        title: { mr: 'फुलोरा व फळधारणा', en: 'Flowering & Fruit Set', hi: 'फूल व फल लगना' },
        detail: { mr: 'कॅल्शियम-बोरॉन व सूक्ष्म अन्नद्रव्यांची फवारणी', en: 'Foliar spray of Calcium-Boron and micronutrients', hi: 'कैल्शियम-बोरॉन व सूक्ष्म पोषक तत्वों का छिड़काव' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ६६–७५', en: 'Step 5 • Day 66–75', hi: 'चरण 5 • दिन 66–75' },
        title: { mr: 'रसशोषक कीड व करपा संरक्षण', en: 'Pest & Blight Care', hi: 'कीट व झुलसा सुरक्षा' },
        detail: { mr: 'पिवळे चिकट सापळे व वेळेवर बुरशीनाशक', en: 'Yellow sticky traps and timely fungicide', hi: 'पीले चिपचिपे ट्रैप व समय पर फफूंदनाशी' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ७५–९०', en: 'Step 6 • Day 75–90', hi: 'चरण 6 • दिन 75–90' },
        title: { mr: 'क्रेट पॅकिंग व APMC विक्री', en: 'Crate Packing & Sale', hi: 'क्रेट पैकिंग व मंडी बिक्री' },
        detail: { mr: 'लाल-केशरी रंगावर तोडणी व गुलटेकडी/पिंपळगाव रवानगी', en: 'Pick at breaker-red stage and dispatch to APMC', hi: 'लाल-नारंगी अवस्था में तुड़ाई व मंडी भेजना' },
      },
    ],
  },
  {
    id: 'brinjal',
    name: { mr: 'वांगी', en: 'Brinjal', hi: 'बैंगन' },
    englishName: 'Brinjal',
    seasonTag: { mr: 'खरीप • ८५–११० दिवस', en: 'Kharif • 85–110 Days', hi: 'खरीफ • 85–110 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–२८', en: 'Step 1 • Day 1–28', hi: 'चरण 1 • दिन 1–28' },
        title: { mr: 'निरोगी रोपवाटिका', en: 'Healthy Nursery', hi: 'स्वस्थ नर्सरी' },
        detail: { mr: 'बीजप्रक्रिया करून गादी वाफ्यावर रोपे तयार करणे', en: 'Seed treatment and raised-bed nursery', hi: 'बीज उपचार कर उठी क्यारी में पौध तैयार करना' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस २९–३८', en: 'Step 2 • Day 29–38', hi: 'चरण 2 • दिन 29–38' },
        title: { mr: 'सरी-वरंबा लागवड', en: 'Ridge-Furrow Planting', hi: 'मेड़-नाली रोपाई' },
        detail: { mr: '९०×६० सेमी अंतरावर ठिबक सिंचनासह लागवड', en: 'Plant at 90×60 cm spacing with drip irrigation', hi: '90×60 सेमी दूरी पर ड्रिप सिंचाई के साथ रोपाई' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस ३९–५५', en: 'Step 3 • Day 39–55', hi: 'चरण 3 • दिन 39–55' },
        title: { mr: 'शेंडा व फांद्या व्यवस्थापन', en: 'Canopy & Nutrition', hi: 'शाखा व पोषण प्रबंधन' },
        detail: { mr: 'संतुलित नत्र-स्फुरद-पालाश विद्राव्य खते', en: 'Balanced water-soluble NPK fertigation', hi: 'संतुलित घुलनशील NPK उर्वरक' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ५६–७५', en: 'Step 4 • Day 56–75', hi: 'चरण 4 • दिन 56–75' },
        title: { mr: 'शेंडे व फळ पोखरणारी अळी', en: 'Shoot & Fruit Borer', hi: 'तना व फल छेदक' },
        detail: { mr: 'ग्रस्त शेंडे काढून प्रकाश/कामगंध सापळे वापरणे', en: 'Clip infested shoots and install pheromone traps', hi: 'प्रभावित टहनियां हटाएं व फेरोमोन ट्रैप लगाएं' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ७६–९०', en: 'Step 5 • Day 76–90', hi: 'चरण 5 • दिन 76–90' },
        title: { mr: 'पहिली बहार फळवाढ', en: 'First Flush Fruit Size', hi: 'पहली फसल फल विकास' },
        detail: { mr: 'सकाळच्या वेळी हलके सिंचन व तकाकी राखणे', en: 'Light morning irrigation for glossy fruit finish', hi: 'सुबह हल्की सिंचाई से फल की चमक बनाए रखना' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ९१–११०', en: 'Step 6 • Day 91–110', hi: 'चरण 6 • दिन 91–110' },
        title: { mr: 'आकारानुसार तोडणी व विक्री', en: 'Graded Picking & Sale', hi: 'ग्रेडिंग तुड़ाई व बिक्री' },
        detail: { mr: 'चमकदार वांग्यांची प्रतवारी करून बाजारपेठेत पाठवणे', en: 'Grade glossy tender brinjals for mandi dispatch', hi: 'चमकदार बैंगन की छंटाई कर मंडी भेजना' },
      },
    ],
  },
  {
    id: 'okra',
    name: { mr: 'भेंडी', en: 'Okra', hi: 'भिंडी' },
    englishName: 'Okra',
    seasonTag: { mr: 'खरीप • ५५–७५ दिवस', en: 'Kharif • 55–75 Days', hi: 'खरीफ • 55–75 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–४', en: 'Step 1 • Day 1–4', hi: 'चरण 1 • दिन 1–4' },
        title: { mr: 'बियाणे भिजवणी व टोकण', en: 'Seed Soaking & Sowing', hi: 'बीज भिगोना व बुवाई' },
        detail: { mr: '२४ तास पाण्यात भिजवून ४५×१५ सेमी अंतरावर पेरणी', en: 'Soak 24 hrs and sow at 45×15 cm spacing', hi: '24 घंटे भिगोकर 45×15 सेमी दूरी पर बुवाई' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस १०–२०', en: 'Step 2 • Day 10–20', hi: 'चरण 2 • दिन 10–20' },
        title: { mr: 'खुरपणी व विरळणी', en: 'Weeding & Thinning', hi: 'निराई व छंटाई' },
        detail: { mr: 'मजबूत एक रोप ठेवून तण नियंत्रण करणे', en: 'Retain one vigorous plant per hill and weed', hi: 'एक मजबूत पौधा रखकर खरपतवार नियंत्रण' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस २१–३५', en: 'Step 3 • Day 21–35', hi: 'चरण 3 • दिन 21–35' },
        title: { mr: 'शाखीय वाढ व खत', en: 'Vegetative Boost', hi: 'वानस्पतिक बढ़वार व खाद' },
        detail: { mr: 'माती परीक्षणाप्रमाणे नत्राचा पहिला डोस', en: 'First nitrogen top-dressing per soil test', hi: 'मिट्टी जांच के अनुसार नाइट्रोजन की पहली खुराक' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ३६–४८', en: 'Step 4 • Day 36–48', hi: 'चरण 4 • दिन 36–48' },
        title: { mr: 'पिवळा केवडा (YVMV) बचाव', en: 'YVMV Whitefly Guard', hi: 'पीला मोजेक बचाव' },
        detail: { mr: 'पांढऱ्या माशीचे नियंत्रण व रोगट झाडे काढणे', en: 'Control whiteflies and rogue infected plants', hi: 'सफेद मक्खी नियंत्रण व रोगग्रस्त पौधे हटाना' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ४९–५८', en: 'Step 5 • Day 49–58', hi: 'चरण 5 • दिन 49–58' },
        title: { mr: 'फुलोरा व कोवळ्या शेंगा', en: 'Pod Initiation', hi: 'फूल व कोमल फलियां' },
        detail: { mr: 'पोटॅश व सूक्ष्म अन्नद्रव्यांचा फवारा', en: 'Potash and micronutrient foliar spray', hi: 'पोटाश व सूक्ष्म पोषक तत्वों का छिड़काव' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ५९–७५', en: 'Step 6 • Day 59–75', hi: 'चरण 6 • दिन 59–75' },
        title: { mr: 'दर २ दिवसांनी तोडणी', en: 'Alternate-Day Picking', hi: 'हर 2 दिन में तुड़ाई' },
        detail: { mr: 'कोवळी, गडद हिरवी भेंडी सकाळी तोडून विक्री', en: 'Harvest tender dark-green pods in morning', hi: 'कोमल गहरी हरी भिंडी सुबह तोड़कर बिक्री' },
      },
    ],
  },
  {
    id: 'soybean',
    name: { mr: 'सोयाबीन', en: 'Soybean', hi: 'सोयाबीन' },
    englishName: 'Soybean',
    seasonTag: { mr: 'खरीप • ९०–१०५ दिवस', en: 'Kharif • 90–105 Days', hi: 'खरीफ • 90–105 दिन' },
    steps: [
      {
        day: { mr: 'टप्पा १ • दिवस १–५', en: 'Step 1 • Day 1–5', hi: 'चरण 1 • दिन 1–5' },
        title: { mr: 'रुंद वरंबा सरी (BBF) पेरणी', en: 'BBF Sowing & Culture', hi: 'बीबीएफ बुवाई' },
        detail: { mr: 'रायझोबियम व पीएसबी जिवाणू संवर्धक बीजप्रक्रिया', en: 'Rhizobium + PSB bio-culture seed treatment', hi: 'राइजोबियम व पीएसबी जीवाणु बीज उपचार' },
      },
      {
        day: { mr: 'टप्पा २ • दिवस १२–२५', en: 'Step 2 • Day 12–25', hi: 'चरण 2 • दिन 12–25' },
        title: { mr: 'उगवण व तण व्यवस्थापन', en: 'Emergence & Weeding', hi: 'अंकुरण व निराई' },
        detail: { mr: 'पेरणीपूर्व/उगवणपश्चात तणनाशक व कोळपणी', en: 'Pre/post-emergence weed control and hoeing', hi: 'बुवाई बाद खरपतवार नियंत्रण व गुड़ाई' },
      },
      {
        day: { mr: 'टप्पा ३ • दिवस २६–४५', en: 'Step 3 • Day 26–45', hi: 'चरण 3 • दिन 26–45' },
        title: { mr: 'फुलोरा अवस्था संरक्षण', en: 'Flowering Pest Care', hi: 'फूल अवस्था सुरक्षा' },
        detail: { mr: 'पाने खाणारी व चक्री भुंगा अळीवर नियंत्रण', en: 'Manage leaf-eating caterpillars and girdle beetle', hi: 'पत्ती खाने वाली इल्ली व चक्र भृंग नियंत्रण' },
      },
      {
        day: { mr: 'टप्पा ४ • दिवस ४६–६५', en: 'Step 4 • Day 46–65', hi: 'चरण 4 • दिन 46–65' },
        title: { mr: 'शेंगा भरणे व ओलावा', en: 'Pod Filling Moisture', hi: 'फली भराव व नमी' },
        detail: { mr: 'पाण्याचा ताण असल्यास संरक्षित तुषार सिंचन', en: 'Protective sprinkler irrigation during dry spells', hi: 'सूखे की स्थिति में स्प्रिंकलर सिंचाई' },
      },
      {
        day: { mr: 'टप्पा ५ • दिवस ६६–८५', en: 'Step 5 • Day 66–85', hi: 'चरण 5 • दिन 66–85' },
        title: { mr: 'पिवळ्या शेंगा व पक्वता', en: 'Pod Maturity', hi: 'फलियों का पकना' },
        detail: { mr: 'पिवळ्या पानांची गळ व दाणे घट्ट होणे', en: 'Leaf yellowing and firm bean maturation', hi: 'पीली पत्तियां झड़ना व दाने सख्त होना' },
      },
      {
        day: { mr: 'टप्पा ६ • दिवस ९०–१०५', en: 'Step 6 • Day 90–105', hi: 'चरण 6 • दिन 90–105' },
        title: { mr: 'कापणी, मळणी व साठवण', en: 'Harvest & Threshing', hi: 'कटाई, गहाई व भंडारण' },
        detail: { mr: 'कमी वेगाच्या थ्रेशरने मळणी करून राहुरी/नागपूर विक्री', en: 'Low-RPM threshing and APMC market dispatch', hi: 'कम गति थ्रेशर से गहाई कर मंडी में बिक्री' },
      },
    ],
  },
];

interface AuctionCardData {
  id: 'lasalgaon' | 'pune';
  mandiName: LText;
  sackLabel: LText;
  crateTag: LText;
  grossRate: number;
  quantityQtl: number;
  transportFee: number;
  hamaliFee: number;
  marketCess: number;
}

const AUCTION_CARDS: AuctionCardData[] = [
  {
    id: 'lasalgaon',
    mandiName: { mr: 'लासलगाव APMC (नाशिक)', en: 'Lasalgaon APMC (Nashik)', hi: 'लासलगांव एपीएमसी (नाशिक)' },
    sackLabel: { mr: 'उन्हाळी कांदा • ग्रेड-A गोणी', en: 'Summer Onion • Grade-A Sack', hi: 'गर्मी का प्याज • ग्रेड-A बोरी' },
    crateTag: { mr: '३५ किमी अंतर', en: '35 km away', hi: '35 किमी दूरी' },
    grossRate: 2580,
    quantityQtl: 30,
    transportFee: 1320,
    hamaliFee: 450,
    marketCess: 813,
  },
  {
    id: 'pune',
    mandiName: { mr: 'पुणे APMC (गुलटेकडी)', en: 'Pune APMC (Gultekdi)', hi: 'पुणे एपीएमसी (गुलटेकडी)' },
    sackLabel: { mr: 'उन्हाळी कांदा • ग्रेड-A गोणी', en: 'Summer Onion • Grade-A Sack', hi: 'गर्मी का प्याज • ग्रेड-A बोरी' },
    crateTag: { mr: '१२० किमी अंतर', en: '120 km away', hi: '120 किमी दूरी' },
    grossRate: 2650,
    quantityQtl: 30,
    transportFee: 4680,
    hamaliFee: 450,
    marketCess: 835,
  },
];

export const MotionShowcase: React.FC<MotionShowcaseProps> = ({ language, onNavigate }) => {
  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;
  const loc = (t: LText) => t[language] || t.en;

  const [replayKey, setReplayKey] = useState(0);
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [previewDark, setPreviewDark] = useState(true);

  const [kpiMandis, setKpiMandis] = useState(0);
  const [kpiCrops, setKpiCrops] = useState(0);
  const [kpiRates, setKpiRates] = useState(0);

  const [lasalgaonRate, setLasalgaonRate] = useState(0);
  const [puneRate, setPuneRate] = useState(0);

  const [showNetDeductions, setShowNetDeductions] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<'lasalgaon' | 'pune' | null>(null);
  const [rippleKey, setRippleKey] = useState(0);

  const [timelineExpanded, setTimelineExpanded] = useState(false);
  const [selectedCropId, setSelectedCropId] = useState<string>('rice');

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const duration = 480;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3.2);

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = easeOut(progress);

      setKpiMandis(Math.round(15 * eased));
      setKpiCrops(Math.round(10 * eased));
      setKpiRates(Math.round(22 * eased));
      setLasalgaonRate(Math.round(2580 * eased));
      setPuneRate(Math.round(2650 * eased));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const t1 = window.setTimeout(() => setStage(2), 600);
    const t2 = window.setTimeout(() => {
      setShowNetDeductions(true);
      setHoveredCard('lasalgaon');
      setRippleKey((k) => k + 1);
    }, 1500);
    const t3 = window.setTimeout(() => {
      setStage(3);
      setTimelineExpanded(true);
    }, 2400);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [replayKey]);

  const handleCardHover = (id: 'lasalgaon' | 'pune') => {
    setHoveredCard(id);
    setShowNetDeductions(true);
    setRippleKey((k) => k + 1);
  };

  const handleReplay = () => {
    setStage(1);
    setShowNetDeductions(false);
    setHoveredCard(null);
    setTimelineExpanded(false);
    setKpiMandis(0);
    setKpiCrops(0);
    setKpiRates(0);
    setLasalgaonRate(0);
    setPuneRate(0);
    setReplayKey((k) => k + 1);
  };

  const activeCrop = KHARIF_CROPS.find((c) => c.id === selectedCropId) || KHARIF_CROPS[0];

  const cardCalculations = AUCTION_CARDS.map((card) => {
    const grossTotal = card.grossRate * card.quantityQtl;
    const totalDeduct = card.transportFee + card.hamaliFee + card.marketCess;
    const netTotal = grossTotal - totalDeduct;
    return { ...card, grossTotal, totalDeduct, netTotal };
  });

  const bestNetTotal = Math.max(...cardCalculations.map((c) => c.netTotal));

  return (
    <section
      aria-label="Shetkari Mitr Editorial Motion Showcase"
      className="relative rounded-2xl overflow-hidden border border-emerald-500/25 shadow-2xl"
      style={{
        backgroundColor: previewDark ? '#0b1f14' : '#0f291b',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(16, 185, 129, 0.28), transparent 42%), radial-gradient(circle at 86% 24%, rgba(245, 158, 11, 0.16), transparent 36%)',
        }}
      />

      <div className="relative z-10 p-4 sm:p-6 space-y-5 text-stone-100">
        {/* Top Editorial Control Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {tr(
                'शेतकरी मित्र • थेट ६०fps मोशन-ग्राफिक्स अनुभव',
                'Shetkari Mitr • 60fps Editorial Motion Preview',
                'शेतकरी मित्र • लाइव 60fps मोशन-ग्राफिक्स अनुभव'
              )}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="hidden sm:flex items-center space-x-1 bg-black/25 border border-emerald-500/20 rounded-lg p-0.5">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setStage(s);
                    if (s >= 2) setShowNetDeductions(true);
                    if (s === 3) setTimelineExpanded(true);
                  }}
                  className={`px-2 py-1 rounded-md text-[10px] font-bold transition-colors ${
                    stage === s
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-200/70 hover:text-white'
                  }`}
                >
                  {s === 1
                    ? tr('१. KPI', '1. KPI', '1. KPI')
                    : s === 2
                    ? tr('२. नफा तुलना', '2. Profit Diff', '2. मुनाफ़ा तुलना')
                    : tr('३. ६-टप्पे', '3. 6-Steps', '3. 6-चरण')}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 border border-emerald-500/30 text-emerald-100 font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{tr('पुन्हा पहा', 'Replay', 'फिर देखें')}</span>
            </button>
          </div>
        </div>

        {/* SCENE 1: Header Lock + KPI Count-Up */}
        <div
          key={`hdr-${replayKey}`}
          className="motion-header-lock rounded-xl bg-[#07150d]/95 border border-emerald-500/25 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-lg"
        >
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-600/20 border border-amber-400/50 flex items-center justify-center">
              <Sprout className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-white">
                {language === 'en' ? (
                  <>
                    Shetkari <span className="text-amber-400">Mitr</span>
                  </>
                ) : (
                  <>
                    शेतकरी <span className="text-amber-400">मित्र</span>
                  </>
                )}
              </div>
              <div className="text-[10px] text-emerald-300/80 font-medium">
                {tr(
                  'अधिकृत APMC बाजारभाव व नफा',
                  'Official APMC Rates & Net Profit',
                  'आधिकारिक एपीएमसी भाव व शुद्ध मुनाफ़ा'
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/30 text-[11px] font-semibold text-emerald-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {tr(
                  'शुक्रवार, २३ ऑक्टोबर २०२६',
                  'Friday, 23 Oct 2026',
                  'शुक्रवार, 23 अक्टूबर 2026'
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPreviewDark((d) => !d)}
              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-stone-200"
            >
              {previewDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-emerald-300" />
              )}
              <span>{previewDark ? tr('गडद', 'Dark', 'डार्क') : tr('प्रकाश', 'Light', 'लाइट')}</span>
            </button>

            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-600/90 text-[11px] font-bold text-white">
              <Languages className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'मराठी' : language === 'hi' ? 'हिन्दी' : 'English'}</span>
            </span>
          </div>
        </div>

        {/* KPI Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/[0.04] border border-emerald-500/20 px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-emerald-200/75 font-medium">
                {tr('सक्रिय बाजार समित्या', 'Active APMC Mandis', 'सक्रिय एपीएमसी मंडियां')}
              </div>
              <div className="text-2xl font-black text-white tabular-nums mt-0.5">{kpiMandis}</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              APMC
            </span>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-emerald-500/20 px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-emerald-200/75 font-medium">
                {tr('नोंदणीकृत पिके', 'Registered Crops', 'पंजीकृत फसलें')}
              </div>
              <div className="text-2xl font-black text-amber-400 tabular-nums mt-0.5">{kpiCrops}</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {tr('खरीप + रब्बी', 'Kharif + Rabi', 'खरीफ + रबी')}
            </span>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-emerald-500/20 px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-emerald-200/75 font-medium">
                {tr('आजच्या भाव नोंदी', "Today's Price Records", 'आज के भाव रिकॉर्ड')}
              </div>
              <div className="text-2xl font-black text-emerald-400 tabular-nums mt-0.5">{kpiRates}</div>
            </div>
            <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{tr('थेट', 'Live', 'लाइव')}</span>
            </span>
          </div>
        </div>

        {/* SCENE 2: Harvest Crates -> Market-Price Cards + Hover Ripple Deduction */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-200">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>
                {tr(
                  'कांदा लिलाव तुलना (३० क्विंटल) • कार्डवर होव्हर करून खरा निव्वळ नफा पहा',
                  'Onion Auction Comparison (30 Qtl) • Hover a card to inspect true net profit',
                  'प्याज नीलामी तुलना (30 क्विंटल) • शुद्ध मुनाफ़ा देखने के लिए कार्ड पर होवर करें'
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowNetDeductions((v) => !v);
                setRippleKey((k) => k + 1);
              }}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-emerald-500/25 text-emerald-300"
            >
              {showNetDeductions
                ? tr('खर्च वजावट लपवा', 'Hide Deductions', 'कटौती छिपाएं')
                : tr('खर्च वजावट दाखवा', 'Show Deductions', 'कटौती दिखाएं')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cardCalculations.map((card, idx) => {
              const isBest = showNetDeductions && card.netTotal === bestNetTotal;
              const isHovered = hoveredCard === card.id;
              const displayRate = card.id === 'lasalgaon' ? lasalgaonRate : puneRate;

              return (
                <div
                  key={`${card.id}-${replayKey}`}
                  onMouseEnter={() => handleCardHover(card.id)}
                  onClick={() => handleCardHover(card.id)}
                  style={{
                    animationDelay: `${140 + idx * 110}ms`,
                    transition:
                      'border-color 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`motion-card-elevate relative overflow-hidden rounded-xl p-4 cursor-pointer border ${
                    isBest
                      ? 'bg-[#102b1c] border-emerald-400 shadow-[0_0_26px_rgba(16,185,129,0.28)]'
                      : 'bg-[#0e2518] border-emerald-500/25 hover:border-amber-400/50'
                  }`}
                >
                  {isHovered && (
                    <span
                      key={`ripple-${card.id}-${rippleKey}`}
                      className="motion-hover-ripple absolute top-6 right-6 w-24 h-24 rounded-full bg-emerald-400/20"
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
                          <path
                            d="M8 22L24 14L40 22V36L24 44L8 36V22Z"
                            fill="rgba(245, 158, 11, 0.14)"
                            stroke="#fbbf24"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path d="M8 22L24 30L40 22" stroke="#fbbf24" strokeWidth="1.4" />
                          <path d="M24 30V44" stroke="#fbbf24" strokeWidth="1.4" />
                          <ellipse cx="24" cy="18" rx="7" ry="5.5" fill="rgba(16, 185, 129, 0.25)" stroke="#34d399" strokeWidth="1.5" />
                          <path d="M21 12.5C22.5 10 25.5 10 27 12.5" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>

                      <div>
                        <h3 className="text-sm font-extrabold text-white">{loc(card.mandiName)}</h3>
                        <p className="text-[11px] text-emerald-200/80 mt-0.5">
                          {loc(card.sackLabel)} • <span className="text-amber-300 font-semibold">{loc(card.crateTag)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xl font-black text-white tabular-nums tracking-tight">
                        ₹{displayRate.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] font-semibold text-emerald-300/85">/Qtl</div>
                    </div>
                  </div>

                  <div
                    className="relative z-10 mt-3 pt-3 border-t border-emerald-500/20 grid grid-cols-3 gap-2 text-[11px]"
                    style={{
                      opacity: showNetDeductions ? 1 : 0.35,
                      transition: 'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <div>
                      <div className="text-stone-400 text-[10px]">{tr('वाहतूक', 'Transport', 'परिवहन')}</div>
                      <div className="font-bold text-amber-300 tabular-nums">-₹{card.transportFee.toLocaleString('en-IN')}</div>
                    </div>
                    <div>
                      <div className="text-stone-400 text-[10px]">{tr('हमाली + बाजार फी', 'Hamali + Cess', 'हमाली + शुल्क')}</div>
                      <div className="font-bold text-amber-300 tabular-nums">
                        -₹{(card.hamaliFee + card.marketCess).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-stone-400 text-[10px]">{tr('खरा निव्वळ नफा', 'True Net Profit', 'शुद्ध मुनाफ़ा')}</div>
                      <div className={`font-black tabular-nums ${isBest ? 'text-emerald-300' : 'text-white'}`}>
                        ₹{card.netTotal.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[10px] min-h-[20px]">
                    <span className="text-emerald-200/70">
                      {tr('एकूण लिलाव:', 'Gross Sale:', 'कुल नीलामी:')} ₹{card.grossTotal.toLocaleString('en-IN')}
                    </span>
                    {isBest ? (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 font-extrabold">
                        <TrendingUp className="w-3 h-3" />
                        <span>
                          {tr('सर्वोच्च निव्वळ नफा', 'Highest Net Profit', 'सर्वाधिक शुद्ध मुनाफ़ा')} (+₹
                          {(bestNetTotal - cardCalculations[1].netTotal).toLocaleString('en-IN')})
                        </span>
                      </span>
                    ) : (
                      <span className="text-stone-400">
                        {tr('जास्त वाहतूक खर्च', 'Higher Freight Cost', 'अधिक परिवहन खर्च')}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SCENE 3: 6-Step Kharif Cultivation Timeline */}
        <div className="rounded-xl bg-[#07150d]/90 border border-emerald-500/25 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <svg key={`leaf-${selectedCropId}-${replayKey}`} viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none">
                <path
                  d="M18 32V12M18 22C11 22 7 16 7 9C14 9 18 14 18 22ZM18 17C24 17 29 12 29 6C23 6 18 10 18 17Z"
                  stroke="#34d399"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="motion-botanical-stroke"
                />
              </svg>
              <div>
                <h3 className="text-sm font-extrabold text-white">
                  {tr('खरीप पीक लागवड मार्गदर्शक', 'Kharif Cultivation Guide', 'खरीफ फसल खेती गाइड')} • {loc(activeCrop.name)}
                </h3>
                <p className="text-[11px] text-emerald-300/80">{loc(activeCrop.seasonTag)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setTimelineExpanded((v) => !v)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs shadow"
              >
                <span>{tr('६-टप्पे पहा', 'View 6-Steps', '6-चरण देखें')}</span>
                <ChevronDown
                  className="w-3.5 h-3.5"
                  style={{
                    transform: timelineExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('plants')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 text-xs font-semibold border border-emerald-500/30"
                >
                  {tr('सर्व २४ पिके →', 'All 24 Crops →', 'सभी 24 फसलें →')}
                </button>
              )}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateRows: timelineExpanded ? '1fr' : '0fr',
              opacity: timelineExpanded ? 1 : 0,
              transition:
                'grid-template-rows 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="overflow-hidden">
              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {KHARIF_CROPS.map((crop) => {
                    const selected = crop.id === selectedCropId;
                    return (
                      <button
                        key={crop.id}
                        type="button"
                        onClick={() => setSelectedCropId(crop.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                          selected
                            ? 'bg-emerald-600 text-white border-emerald-400'
                            : 'bg-white/5 text-emerald-200/80 border-emerald-500/20 hover:bg-white/10'
                        }`}
                      >
                        {loc(crop.name)}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeCrop.steps.map((step, i) => (
                    <div
                      key={`${activeCrop.id}-${i}`}
                      style={{ animationDelay: `${i * 55}ms` }}
                      className="motion-card-elevate rounded-lg bg-[#0e2518] border border-emerald-500/20 p-3 space-y-1"
                    >
                      <div className="text-[10px] font-bold text-amber-400">{loc(step.day)}</div>
                      <div className="text-xs font-extrabold text-white">{loc(step.title)}</div>
                      <div className="text-[11px] text-stone-300 leading-relaxed">{loc(step.detail)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
