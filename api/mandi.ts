const DEFAULT_DATA_GOV_API_KEY =
  '579b464db66ec23bdd00000159ddd2c3a988470b5aa5c69f8e448614';
const RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const CACHE_TTL_SECONDS = 21600; // 6 hours

export interface MandiApiRecord {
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

interface CacheEntry {
  timestamp: number;
  records: MandiApiRecord[];
  updatedAt: string;
}

let memoryCache: CacheEntry | null = null;

const PRIORITY_COMMODITIES: Array<{ key: string; match: (name: string) => boolean }> = [
  { key: 'Onion', match: (n) => n === 'onion' || (n.includes('onion') && !n.includes('green')) },
  { key: 'Soyabean', match: (n) => n.includes('soyabean') || n.includes('soybean') },
  { key: 'Cotton', match: (n) => n.includes('cotton') },
  { key: 'Tomato', match: (n) => n.includes('tomato') },
  { key: 'Maize', match: (n) => n.includes('maize') },
  { key: 'Wheat', match: (n) => n.includes('wheat') },
  { key: 'Tur', match: (n) => n.includes('tur') || n.includes('arhar') || n.includes('red gram') },
  { key: 'Potato', match: (n) => n === 'potato' || (n.includes('potato') && !n.includes('sweet')) },
];

function getCommodityPriority(commodity: string): number {
  const normalized = commodity.trim().toLowerCase();
  const idx = PRIORITY_COMMODITIES.findIndex((p) => p.match(normalized));
  return idx === -1 ? PRIORITY_COMMODITIES.length : idx;
}

function getApiKey(): string {
  const env = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;
  return env?.DATA_GOV_API_KEY?.trim() || DEFAULT_DATA_GOV_API_KEY;
}

export default async function handler(
  req: { method?: string },
  res: {
    setHeader: (name: string, value: string) => void;
    status: (code: number) => { json: (body: unknown) => void };
  }
) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ status: 'error', message: 'Method not allowed', records: [] });
    return;
  }

  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=3600`
  );

  const now = Date.now();
  if (memoryCache && now - memoryCache.timestamp < CACHE_TTL_MS) {
    res.status(200).json({
      status: 'ok',
      cached: true,
      updatedAt: memoryCache.updatedAt,
      count: memoryCache.records.length,
      records: memoryCache.records,
    });
    return;
  }

  const apiKey = getApiKey();
  const url = `https://api.data.gov.in/resource/${RESOURCE_ID}?api-key=${encodeURIComponent(
    apiKey
  )}&format=json&limit=200&filters[state]=Maharashtra`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    if (!response.ok) {
      throw new Error(`Upstream API returned ${response.status}`);
    }

    const data = (await response.json()) as {
      status?: string;
      updated_date?: string;
      records?: Array<Record<string, unknown>>;
    };

    const rawRecords = Array.isArray(data.records) ? data.records : [];
    const normalized: MandiApiRecord[] = rawRecords
      .map((r) => ({
        state: String(r.state ?? 'Maharashtra').trim(),
        district: String(r.district ?? '').trim(),
        market: String(r.market ?? '').trim(),
        commodity: String(r.commodity ?? '').trim(),
        variety: String(r.variety ?? 'Other').trim(),
        grade: String(r.grade ?? '').trim(),
        arrival_date: String(r.arrival_date ?? '').trim(),
        min_price: Number(r.min_price) || 0,
        max_price: Number(r.max_price) || 0,
        modal_price: Number(r.modal_price) || 0,
      }))
      .filter((r) => r.commodity && r.market && r.modal_price > 0)
      .sort((a, b) => {
        const pa = getCommodityPriority(a.commodity);
        const pb = getCommodityPriority(b.commodity);
        if (pa !== pb) return pa - pb;
        return a.commodity.localeCompare(b.commodity) || a.district.localeCompare(b.district);
      });

    const updatedAt = data.updated_date || new Date().toISOString();

    if (normalized.length > 0) {
      memoryCache = {
        timestamp: now,
        records: normalized,
        updatedAt,
      };
    }

    res.status(200).json({
      status: 'ok',
      cached: false,
      updatedAt,
      count: normalized.length,
      records: normalized,
    });
  } catch {
    if (memoryCache && memoryCache.records.length > 0) {
      res.status(200).json({
        status: 'ok',
        cached: true,
        stale: true,
        updatedAt: memoryCache.updatedAt,
        count: memoryCache.records.length,
        records: memoryCache.records,
      });
      return;
    }

    res.status(502).json({
      status: 'error',
      message: 'Aajcha bajar bhav ajun update zala nahi, thodya velane try kara',
      records: [],
    });
  }
}
