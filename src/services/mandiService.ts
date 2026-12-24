export interface LiveMandiRecord {
  id: string;
  state: string;
  district: string;
  market: string;
  commodity: string;
  variety: string;
  grade: string;
  arrival_date: string;
  min_price: number;
  max_price: number;
  modal_price: number;
}

export interface MandiApiResponse {
  status: 'ok' | 'error';
  updatedAt?: string;
  count?: number;
  message?: string;
  records: Omit<LiveMandiRecord, 'id'>[];
}

const CACHE_KEY = 'shetkari_mitr_live_mandi_v1';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

interface CachedMandiPayload {
  timestamp: number;
  updatedAt: string;
  records: LiveMandiRecord[];
}

let inMemoryPayload: CachedMandiPayload | null = null;
let inFlightRequest: Promise<{ records: LiveMandiRecord[]; updatedAt: string }> | null = null;

const COMMODITY_MARATHI_MAP: Array<{ match: (s: string) => boolean; mr: string }> = [
  { match: (s) => s === 'onion' || (s.includes('onion') && !s.includes('green')), mr: 'कांदा' },
  { match: (s) => s.includes('onion green'), mr: 'कांदा पात' },
  { match: (s) => s.includes('soyabean') || s.includes('soybean'), mr: 'सोयाबीन' },
  { match: (s) => s.includes('cotton'), mr: 'कापूस' },
  { match: (s) => s.includes('tomato'), mr: 'टोमॅटो' },
  { match: (s) => s.includes('maize'), mr: 'मका' },
  { match: (s) => s.includes('wheat'), mr: 'गहू' },
  { match: (s) => s.includes('tur') || s.includes('arhar') || s.includes('red gram'), mr: 'तूर' },
  { match: (s) => s === 'potato' || (s.includes('potato') && !s.includes('sweet')), mr: 'बटाटा' },
  { match: (s) => s.includes('sweet potato'), mr: 'रताळे' },
  { match: (s) => s.includes('jowar') || s.includes('sorghum'), mr: 'ज्वारी' },
  { match: (s) => s.includes('bajra'), mr: 'बाजरी' },
  { match: (s) => s.includes('bengal gram') || s.includes('chana'), mr: 'हरभरा' },
  { match: (s) => s.includes('black gram') || /\burd\b/.test(s), mr: 'उडीद' },
  { match: (s) => s.includes('green gram') || s.includes('moong'), mr: 'मूग' },
  { match: (s) => s.includes('ground nut') || s.includes('groundnut'), mr: 'भुईमूग' },
  { match: (s) => s.includes('rice') || s.includes('paddy'), mr: 'तांदूळ' },
  { match: (s) => s.includes('gur') || s.includes('jaggery'), mr: 'गूळ' },
  { match: (s) => s.includes('brinjal'), mr: 'वांगी' },
  { match: (s) => s.includes('cabbage'), mr: 'कोबी' },
  { match: (s) => s.includes('cauliflower'), mr: 'फ्लॉवर' },
  { match: (s) => s.includes('bhindi') || s.includes('ladies finger'), mr: 'भेंडी' },
  { match: (s) => s.includes('green chilli'), mr: 'हिरवी मिरची' },
  { match: (s) => s.includes('garlic'), mr: 'लसूण' },
  { match: (s) => s.includes('ginger'), mr: 'आले' },
  { match: (s) => s.includes('coriander'), mr: 'कोथिंबीर' },
  { match: (s) => s.includes('methi'), mr: 'मेथी' },
  { match: (s) => s.includes('banana'), mr: 'केळी' },
  { match: (s) => s.includes('grapes'), mr: 'द्राक्षे' },
  { match: (s) => s.includes('pomegranate'), mr: 'डाळिंब' },
  { match: (s) => s.includes('papaya'), mr: 'पपई' },
  { match: (s) => s.includes('lemon') || s.includes('lime'), mr: 'लिंबू' },
  { match: (s) => s.includes('carrot'), mr: 'गाजर' },
  { match: (s) => s.includes('bottle gourd'), mr: 'दुधी भोपळा' },
  { match: (s) => s.includes('bitter gourd'), mr: 'कारले' },
  { match: (s) => s.includes('cucumber') || s.includes('cucumbar'), mr: 'काकडी' },
  { match: (s) => s.includes('drumstick'), mr: 'शेवगा' },
  { match: (s) => s.includes('spinach'), mr: 'पालक' },
];

export function getCommodityMarathiLabel(commodity: string): string {
  const lower = commodity.trim().toLowerCase();
  const found = COMMODITY_MARATHI_MAP.find((entry) => entry.match(lower));
  return found ? `${found.mr} (${commodity})` : commodity;
}

export function formatCommodityShortMarathi(commodity: string): string {
  const lower = commodity.trim().toLowerCase();
  const found = COMMODITY_MARATHI_MAP.find((entry) => entry.match(lower));
  return found ? found.mr : commodity;
}

function readCachedPayload(allowStale = false): CachedMandiPayload | null {
  const now = Date.now();
  if (inMemoryPayload && (allowStale || now - inMemoryPayload.timestamp < CACHE_TTL_MS)) {
    return inMemoryPayload;
  }

  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedMandiPayload;
    if (
      parsed &&
      Array.isArray(parsed.records) &&
      parsed.records.length > 0 &&
      (allowStale || now - parsed.timestamp < CACHE_TTL_MS)
    ) {
      inMemoryPayload = parsed;
      return parsed;
    }
  } catch {
    // ignore storage errors
  }

  return null;
}

function writeCachedPayload(payload: CachedMandiPayload): void {
  inMemoryPayload = payload;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchMandiRates(forceRefresh = false): Promise<{
  records: LiveMandiRecord[];
  updatedAt: string;
}> {
  if (!forceRefresh) {
    const cached = readCachedPayload(false);
    if (cached) {
      return { records: cached.records, updatedAt: cached.updatedAt };
    }
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch('/api/mandi', {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = (await response.json()) as MandiApiResponse;
      if (data.status !== 'ok' || !Array.isArray(data.records) || data.records.length === 0) {
        throw new Error(data.message || 'No records available');
      }

      const records: LiveMandiRecord[] = data.records.map((r, index) => ({
        ...r,
        id: `${r.commodity}-${r.market}-${r.district}-${r.variety}-${r.arrival_date}-${index}`,
      }));

      const updatedAt = data.updatedAt || new Date().toISOString();
      writeCachedPayload({
        timestamp: Date.now(),
        updatedAt,
        records,
      });

      return { records, updatedAt };
    } catch (err) {
      const stale = readCachedPayload(true);
      if (stale) {
        return { records: stale.records, updatedAt: stale.updatedAt };
      }
      throw err;
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}
