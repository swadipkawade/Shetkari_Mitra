# Shetkari Mitr (शेतकरी मित्र) — Design System (`DESIGN.md`)

## 1. Design Critique (Before → After)
- **Previous Issues:** Over-saturated neon-emerald + amber glow borders (`#0a1612` / `#22c55e` / `#eab308`) and an embedded demo-playback widget gave an artificial "AI-generated" look, while heavy `font-black` weights reduced Devanagari legibility.
- **Editorial Direction:** Grounded, trustworthy agricultural market intelligence—clean hairline borders (`1px`), generous whitespace, calm botanical tones, and crisp `tabular-nums` alignment for rupee rates and quintal volumes.

## 2. Typography
- **Latin UI & Numbers:** `Inter` (`400`, `500`, `600`, `700`, `800`) with `font-variant-numeric: tabular-nums` on all prices and KPIs.
- **Devanagari (Marathi & Hindi):** `Noto Sans Devanagari` (`400`, `500`, `600`, `700`) paired with `Inter` for clean line-height (`1.55–1.65`) and high readability.

## 3. Color Palette
### Light Mode (Editorial Alabaster)
- **Canvas:** `#F8F7F4` (Warm Alabaster)
- **Surface / Cards:** `#FFFFFF` with `1px solid #E7E5E0` border
- **Primary Accent:** `#1B4332` (Deep Botanical Forest) / `#2D6A4F`
- **Secondary Accent:** `#B45309` (Restrained Harvest Ochre)
- **Text:** `#1C1917` (Primary Charcoal), `#57534E` (Secondary Slate)

### Dark Mode (Obsidian Slate)
- **Canvas:** `#0F1412` (Obsidian Slate)
- **Surface / Cards:** `#161D1A` with `1px solid #26322D` border
- **Primary Accent:** `#34D399` (Muted Sage) / `#1B4332`
- **Secondary Accent:** `#D97706` (Warm Amber)
- **Text:** `#F5F5F4` (Warm Off-White), `#A8A29E` (Muted Stone)

## 4. Navigation & Core Features
- **Pages:** Home, Today's Mandi Bhav (with Watchlist, Unit Converter `₹/Q | ₹/kg | ₹/40kg`, CSV Export), Plant Info (24 Crops + 6-Step Guide), Price Forecast, Daily Arrivals, Fresh Updates, APMC Directory.
- *Removed:* `Where to Sell? (Profit Calculator)` page (`/profit-calculator`).
