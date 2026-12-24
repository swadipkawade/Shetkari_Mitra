import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Leaf,
  ShieldAlert,
  Droplets,
  Bug,
  Search,
  Sprout,
  ChevronRight,
  X,
  Ruler,
  CheckCircle2,
  Sparkles,
  Share2,
} from 'lucide-react';
import { Language } from './Navbar';
import { LText, Plant24Info, PLANTS_24_DATA } from '../data/plants24Data';
import { FertilizerCalculator } from './FertilizerCalculator';

interface PlantGuideTabProps {
  language: Language;
}

type SeasonFilter = 'ALL' | 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';

const FALLBACK_PLANT_IMG =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=640&q=80';

const PLANT_IMAGES: Record<string, string> = {
  rice: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rice_Paddy_Field.jpg?width=640',
  maize: 'https://commons.wikimedia.org/wiki/Special:FilePath/Klip_kukuruza_uzgojen_u_Me%C4%91imurju_(Croatia).JPG?width=640',
  tomato: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=640&q=80',
  brinjal: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aubergine.jpg?width=640',
  okra: 'https://commons.wikimedia.org/wiki/Special:FilePath/Okra_(Abelmoschus_esculentus)_(4451110458).jpg?width=640',
  soybean: 'https://commons.wikimedia.org/wiki/Special:FilePath/Glycine_max_pod_ripe1_Carol_Rose_(10220464435).jpg?width=640',
  wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=640&q=80',
  onion: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=640&q=80',
  potato: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=640&q=80',
  cauliflower: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=640&q=80',
  carrot: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carrots.JPG?width=640',
  peas: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peas_in_pods_-_Studio.jpg?width=640',
  spinach: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spinach.JPG?width=640',
  garlic: 'https://commons.wikimedia.org/wiki/Special:FilePath/Garlic.jpg?width=640',
  watermelon: 'https://commons.wikimedia.org/wiki/Special:FilePath/Watermelon-1.JPG?width=640',
  cucumber: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cucumber.jpg?width=640',
  'bitter-gourd': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bitter_gourd_(Momordica_charantia).jpg?width=640',
  'bottle-gourd': 'https://commons.wikimedia.org/wiki/Special:FilePath/Lagenaria_siceraria_-_diversity_by_tonrulkens_-_001.jpg?width=640',
  'green-chilli': 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=640&q=80',
  pomegranate: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg?width=640',
  grapes: 'https://commons.wikimedia.org/wiki/Special:FilePath/Table_grapes_on_white.jpg?width=640',
  banana: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=640&q=80',
  mango: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mangifera_indica_(367639315).jpg?width=640',
  coriander: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coriander.jpg?width=640',
  cotton: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cotton_picking_in_India.jpg?width=640',
  sugarcane: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sugar_Cane_rows.jpg?width=640',
  turmeric: 'https://commons.wikimedia.org/wiki/Special:FilePath/Curcuma_longa_roots.jpg?width=640',
  ginger: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ginger.jpg?width=640',
  cabbage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cabbage.jpg?width=640',
  radish: 'https://commons.wikimedia.org/wiki/Special:FilePath/Radish.jpg?width=640',
  pumpkin: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pumpkin.jpg?width=640',
  'pigeon-pea': 'https://commons.wikimedia.org/wiki/Special:FilePath/Pigeon_pea_plant.jpg?width=640',
  chickpea: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chickpea.jpg?width=640',
  papaya: 'https://commons.wikimedia.org/wiki/Special:FilePath/Small_Papaya.jpg?width=640',
  guava: 'https://commons.wikimedia.org/wiki/Special:FilePath/Guava_fruit.jpg?width=640',
  orange: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oranges.jpg?width=640',
};

const PlantCardSkeleton: React.FC<{ delayMs?: number }> = ({ delayMs = 0 }) => (
  <div
    style={{ animationDelay: `${delayMs}ms` }}
    className="rounded-2xl bg-white/80 dark:bg-[#0e2518]/70 backdrop-blur-md border border-stone-200 dark:border-emerald-500/20 overflow-hidden flex flex-col justify-between animate-pulse"
  >
    <div className="h-40 w-full bg-stone-200 dark:bg-emerald-950/60" />
    <div className="p-5 space-y-3">
      <div className="h-5 w-3/4 rounded-lg bg-stone-200 dark:bg-white/15" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-12 rounded-xl bg-stone-100 dark:bg-white/5" />
        <div className="h-12 rounded-xl bg-stone-100 dark:bg-white/5" />
      </div>
      <div className="h-14 rounded-xl bg-amber-100/60 dark:bg-amber-500/10" />
      <div className="h-10 w-full rounded-xl bg-emerald-200/70 dark:bg-emerald-500/20" />
    </div>
  </div>
);

export const PlantGuideTab: React.FC<PlantGuideTabProps> = ({ language }) => {
  const [seasonFilter, setSeasonFilter] = useState<SeasonFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);
  const [selectedPlant, setSelectedPlant] = useState<Plant24Info | null>(null);
  const [activeStepNum, setActiveStepNum] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const tr = (mr: string, en: string, hi: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en;

  const loc = (obj: LText) => obj[language] || obj.en;

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  }, [seasonFilter]);

  useEffect(() => {
    if (!selectedPlant) return;
    setActiveStepNum(1);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlant(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPlant]);

  const seasonCounts = useMemo(() => {
    const counts: Record<SeasonFilter, number> = {
      ALL: PLANTS_24_DATA.length,
      Kharif: 0,
      Rabi: 0,
      Zaid: 0,
      Perennial: 0,
    };
    PLANTS_24_DATA.forEach((p) => {
      if (p.season in counts) counts[p.season as SeasonFilter] += 1;
    });
    return counts;
  }, []);

  const filteredPlants = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return PLANTS_24_DATA.filter((p) => {
      const seasonOk = seasonFilter === 'ALL' || p.season === seasonFilter;
      const searchOk =
        !q ||
        p.name.en.toLowerCase().includes(q) ||
        p.name.mr.toLowerCase().includes(q) ||
        p.name.hi.toLowerCase().includes(q) ||
        p.pestFocus.en.toLowerCase().includes(q) ||
        p.pestFocus.mr.toLowerCase().includes(q) ||
        p.pesticideSolution.en.toLowerCase().includes(q) ||
        p.pesticideSolution.mr.toLowerCase().includes(q);
      return seasonOk && searchOk;
    });
  }, [seasonFilter, deferredQuery]);

  const seasonTabs: { id: SeasonFilter; label: string }[] = [
    { id: 'ALL', label: tr('सर्व पिके', 'All Crops', 'सभी फसलें') },
    { id: 'Kharif', label: tr('खरीप (पावसाळा)', 'Kharif', 'खरीफ') },
    { id: 'Rabi', label: tr('रब्बी (हिवाळा)', 'Rabi', 'रबी') },
    { id: 'Zaid', label: tr('उन्हाळी (Zaid)', 'Zaid', 'जायद') },
    { id: 'Perennial', label: tr('बारमाही / फळबाग', 'Orchard', 'बागवानी') },
  ];

  const getPlantImg = (id: string) => PLANT_IMAGES[id] || FALLBACK_PLANT_IMG;

  return (
    <div className="space-y-6 pb-14 text-stone-900 dark:text-stone-100" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {/* Glassmorphic Header & Responsive Filter Bar */}
      <section className="motion-card-elevate relative overflow-hidden rounded-2xl bg-white/90 dark:bg-gradient-to-br dark:from-[#102c1c]/85 dark:via-[#0e2518]/80 dark:to-[#07150d]/85 backdrop-blur-xl border border-stone-200 dark:border-emerald-500/25 p-5 sm:p-6 shadow-xl">
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center space-x-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/40 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-300 mb-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{tr(`संपूर्ण ${PLANTS_24_DATA.length} पिकांचा ६-टप्पे डेटाबेस`, `${PLANTS_24_DATA.length}-Crop 6-Step Database`, `${PLANTS_24_DATA.length} फसलों का 6-चरणीय डेटाबेस`)}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                  {tr(
                    'पीक माहिती: हंगाम, ६-टप्पे लागवड व सल्ला',
                    'Plant Info: Seasons, 6-Step Cultivation & Guide',
                    'फसल जानकारी: मौसम, 6-चरणीय खेती व सलाह'
                  )}
                </h1>
                <p className="text-xs text-stone-600 dark:text-emerald-100/75 mt-1 max-w-2xl leading-relaxed">
                  {tr(
                    `खरीप, रब्बी, उन्हाळी आणि फळबागेतील ${PLANTS_24_DATA.length} पिकांची जमीन मशागत, लागवड अंतर, खते व रोग-कीड नियंत्रण मार्गदर्शन.`,
                    `Complete ${PLANTS_24_DATA.length}-crop cultivation reference from soil preparation and spacing to irrigation, pest/disease care, and harvesting.`,
                    `खरीफ, रबी, जायद और बागवानी की ${PLANTS_24_DATA.length} फसलों की मिट्टी तैयारी, दूरी, खाद और रोग-कीट नियंत्रण मार्गदर्शन।`
                  )}
                </p>
              </div>
            </div>

            {/* Live Match Counter Pill */}
            <div className="self-start md:self-center inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-[#07150d]/80 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold text-emerald-800 dark:text-emerald-200 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {filteredPlants.length} / {PLANTS_24_DATA.length} {tr('पिके उपलब्ध', 'Crops Ready', 'फसलें उपलब्ध')}
              </span>
            </div>
          </div>

          {/* Mobile-Friendly Horizontal Season Chips + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-4 border-t border-stone-200 dark:border-emerald-500/20">
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none snap-x">
              {seasonTabs.map((tab) => {
                const active = seasonFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSeasonFilter(tab.id)}
                    className={`snap-start shrink-0 inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-[#07150d] border-emerald-500 dark:border-emerald-300 shadow'
                        : 'bg-stone-100 dark:bg-[#07150d]/70 text-stone-700 dark:text-emerald-100/85 border-stone-200 dark:border-emerald-500/20 hover:bg-emerald-50 dark:hover:bg-emerald-900/40'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                        active
                          ? 'bg-black/15 text-white dark:text-[#07150d]'
                          : 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {seasonCounts[tab.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('पीक, थ्रिप्स, बुरशीनाशक शोधा...', 'Search 24 crops, thrips, fungicide...', '24 फसलें, थ्रिप्स, फफूंदनाशी खोजें...')}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-stone-50 dark:bg-[#07150d]/85 border border-stone-300 dark:border-emerald-500/30 text-xs text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-emerald-200/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-500 dark:text-emerald-300/80 hover:text-stone-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Land-Area Fertilizer & Seed Dosage Calculator */}
      <FertilizerCalculator language={language} />

      {/* Skeleton Loading State or Responsive 24-Plant Glassmorphic Grid with Real Photos */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <PlantCardSkeleton key={idx} delayMs={idx * 45} />
          ))}
        </div>
      ) : filteredPlants.length === 0 ? (
        <div className="rounded-2xl bg-white/85 dark:bg-[#0e2518]/75 backdrop-blur-md border border-stone-200 dark:border-emerald-500/25 p-10 text-center space-y-3">
          <Leaf className="w-8 h-8 text-emerald-600 dark:text-emerald-400/70 mx-auto" />
          <div className="text-sm font-bold text-stone-900 dark:text-white">
            {tr('जुळणारे पीक आढळले नाही.', 'No matching plants found.', 'कोई मेल खाने वाली फसल नहीं मिली।')}
          </div>
          <button
            type="button"
            onClick={() => {
              setSeasonFilter('ALL');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
          >
            {tr('सर्व पिके दाखवा', 'Reset Filters', 'फ़िल्टर रीसेट करें')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredPlants.map((plant, idx) => (
            <article
              key={plant.id}
              onClick={() => setSelectedPlant(plant)}
              style={{
                animationDelay: `${Math.min(idx, 8) * 45}ms`,
                transition:
                  'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), border-color 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="motion-card-elevate group relative h-[340px] rounded-2xl border border-[#E7E5E0] dark:border-[#26322D] hover:border-[#2D6A4F] dark:hover:border-emerald-400/70 hover:-translate-y-1 hover:shadow-xl overflow-hidden cursor-pointer bg-stone-900"
            >
              {/* Full-bleed Plant Image (Top 2/3 clearly visible) */}
              <img
                src={getPlantImg(plant.id)}
                alt={loc(plant.name)}
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== FALLBACK_PLANT_IMG) {
                    target.src = FALLBACK_PLANT_IMG;
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />

              {/* Top Corner Badges (minimal, keeps 2/3 image unobstructed) */}
              <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-400 text-stone-950 shadow-sm">
                  #{plant.number}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/55 text-white backdrop-blur-sm border border-white/15">
                  {plant.season} • {plant.duration}
                </span>
              </div>

              {/* Downward Linear Blur Backdrop over Bottom 1/3 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] backdrop-blur-md"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 38%, black 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 38%, black 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/90 via-black/65 to-transparent"
              />

              {/* Details Restricted to Bottom 1/3 */}
              <div className="absolute inset-x-0 bottom-0 h-[34%] z-10 px-4 pb-3.5 pt-2 flex flex-col justify-end gap-1.5 text-white">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold leading-tight line-clamp-1 group-hover:text-emerald-300 transition-colors">
                    {loc(plant.name)}
                  </h3>
                </div>

                <div className="flex items-center justify-between text-[11px] text-stone-200/90 gap-2">
                  <span className="inline-flex items-center space-x-1 truncate">
                    <Ruler className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{plant.spacing}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1 shrink-0 font-semibold text-emerald-300">
                    <Droplets className="w-3 h-3 text-sky-300 shrink-0" />
                    <span>{plant.yield}</span>
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-white/15 text-[11px]">
                  <span className="text-amber-300 font-medium truncate pr-2 flex items-center space-x-1">
                    <Bug className="w-3 h-3 shrink-0" />
                    <span className="truncate">{loc(plant.pestFocus)}</span>
                  </span>
                  <span className="inline-flex items-center space-x-0.5 font-semibold text-white group-hover:text-emerald-300 shrink-0">
                    <span>{tr('६-टप्पे पहा', '6-Step Guide', '6-चरण देखें')}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Responsive Glassmorphic Drawer (Portaled to document.body) */}
      {selectedPlant &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
            onClick={() => setSelectedPlant(null)}
          >
            <div
              className="motion-card-elevate bg-white dark:bg-[#0b1f14]/95 backdrop-blur-xl rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-stone-200 dark:border-emerald-500/30 text-stone-900 dark:text-stone-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Hero Photo Banner */}
              <div className="relative h-44 sm:h-52 w-full overflow-hidden">
                <img
                  src={getPlantImg(selectedPlant.id)}
                  alt={loc(selectedPlant.name)}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== FALLBACK_PLANT_IMG) {
                      target.src = FALLBACK_PLANT_IMG;
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
                <div className="w-12 h-1.5 rounded-full bg-white/40 absolute top-2.5 left-1/2 -translate-x-1/2 sm:hidden" />

                <div className="absolute top-3.5 right-3.5 flex items-center space-x-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `🌱 *${loc(selectedPlant.name)}* (${selectedPlant.season} • ${selectedPlant.duration})\n` +
                      `📏 ${tr('अंतर:', 'Spacing:', 'दूरी:')} ${selectedPlant.spacing} | 🌾 ${selectedPlant.yield}\n` +
                      `🛡️ ${loc(selectedPlant.pestFocus)}: ${loc(selectedPlant.pesticideSolution)}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={tr('WhatsApp वर शेअर करा', 'Share on WhatsApp', 'WhatsApp पर शेयर करें')}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold backdrop-blur-sm"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPlant(null)}
                    className="p-2 rounded-xl bg-black/50 hover:bg-black/75 text-white cursor-pointer backdrop-blur-sm"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-400 text-stone-950">
                      #{selectedPlant.number}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/90 text-white">
                      {selectedPlant.season}
                    </span>
                    <span className="text-xs text-emerald-200 font-semibold">{selectedPlant.duration}</span>
                  </div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-white drop-shadow">{loc(selectedPlant.name)}</h2>
                  <p className="text-xs text-stone-200 mt-0.5">
                    {selectedPlant.climate} • {selectedPlant.soilPh} • {tr('अंतर:', 'Spacing:', 'दूरी:')} {selectedPlant.spacing}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Highlighted Pest & Pesticide Box */}
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/30 text-xs space-y-1.5">
                  <div className="font-bold text-amber-900 dark:text-amber-300 flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>
                      {tr('मुख्य रोग / कीड व कीटकनाशक उपाय:', 'Key Pest / Disease & Pesticide:', 'प्रमुख रोग / कीट व कीटनाशक:')}{' '}
                      {loc(selectedPlant.pestFocus)}
                    </span>
                  </div>
                  <p className="text-stone-800 dark:text-stone-100 font-medium leading-relaxed">
                    {loc(selectedPlant.pesticideSolution)}
                  </p>
                </div>

                {/* Interactive 6-Step Stepper Pills */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                      {tr('६-टप्पे लागवड ते काढणी मार्गदर्शन', '6-Step Plantation-to-Harvesting Workflow', 'बुवाई से कटाई तक 6-चरणीय मार्गदर्शन')}
                    </h3>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {tr(`टप्पा ${activeStepNum} / ६`, `Step ${activeStepNum} / 6`, `चरण ${activeStepNum} / 6`)}
                    </span>
                  </div>

                  <div className="grid grid-cols-6 gap-1.5">
                    {selectedPlant.steps.map((s) => {
                      const isActive = s.step === activeStepNum;
                      return (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => setActiveStepNum(s.step)}
                          className={`py-2 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-[#07150d] border-emerald-400 shadow'
                              : 'bg-stone-100 dark:bg-[#07150d]/80 text-stone-700 dark:text-emerald-200 border-stone-200 dark:border-emerald-500/20 hover:border-emerald-400/50'
                          }`}
                        >
                          {s.step}
                        </button>
                      );
                    })}
                  </div>

                  {/* 6-Step Cards */}
                  <div className="space-y-2.5">
                    {selectedPlant.steps.map((s) => {
                      const isActive = s.step === activeStepNum;
                      return (
                        <div
                          key={s.step}
                          onClick={() => setActiveStepNum(s.step)}
                          className={`p-3.5 rounded-xl border flex items-start space-x-3 text-xs cursor-pointer transition-all ${
                            isActive
                              ? 'bg-emerald-50 dark:bg-[#123020] border-emerald-500 dark:border-emerald-400 shadow-md dark:shadow-[0_0_20px_rgba(34,197,94,0.2)]'
                              : 'bg-stone-50 dark:bg-[#07150d]/70 border-stone-200 dark:border-emerald-500/20 hover:border-emerald-400/50'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg font-extrabold flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'bg-amber-400 text-stone-950'
                                : 'bg-emerald-600 text-white'
                            }`}
                          >
                            {s.step}
                          </span>
                          <div>
                            <div className="font-bold text-stone-900 dark:text-white">{loc(s.stage)}</div>
                            <p className="text-stone-700 dark:text-stone-200/90 mt-0.5 leading-relaxed">{loc(s.guide)}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
