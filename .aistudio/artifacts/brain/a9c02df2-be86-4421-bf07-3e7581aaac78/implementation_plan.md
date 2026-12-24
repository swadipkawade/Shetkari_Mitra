# Simplify React Component Filenames & Component Guide

Simplify the React UI component filenames to short, self-explanatory names and provide a plain-language component guide so that developers and students can immediately identify what each file does.

## User Review & Critical Decisions

> [!IMPORTANT]
> Based on your selections, we are focusing strictly on the **React user interface components** (leaving Django backend files untouched) and implementing **both** simplified component filenames and a clear file guide.

- **Confirmed Decision 1**: Simplify React component filenames from long/technical names to clean, intuitive names:
  - `BestMarketRecommendation.tsx` $\rightarrow$ `ProfitCalculator.tsx` (खरा नफा व गाडी भाडे कॅल्क्युलेटर)
  - `DataImportInspector.tsx` $\rightarrow$ `DailyBulletin.tsx` (आजचे अधिकृत APMC बाजार बुलेटिन)
  - `PricePrediction.tsx` $\rightarrow$ `PriceForecast.tsx` (७ दिवसांचा बाजारभाव अंदाज)
  - `ArrivalAnalysis.tsx` $\rightarrow$ `ArrivalTrends.tsx` (बाजार आवक व दरांची तुलना)
- **Confirmed Decision 2**: Create a beginner-friendly `src/components/README.md` guide documenting each component's purpose, key props, user interactions, and visual layout.
- **Confirmed Decision 3**: Keep the Django backend files (`bajar_bhav/`, `markets/`, `manage.py`, `db.sqlite3`) in their standard Django structure as requested.

---

## 1. Overview & Core Concept

- **What It Does**: Renames overly long or technical React component files into straightforward, self-evident names and adds an easy-to-read component guide.
- **Target Audience**: Students, junior developers, and reviewers who want to inspect and understand the frontend codebase without having to decipher complex naming.
- **Key Value**: Zero guessing. Anyone opening `src/components/` instantly knows which file powers the profit calculator, which file forecasts prices, and which file renders the daily mandi bulletin.

---

## 2. User Experience & Component Mapping

The changes preserve 100% of the UI design, bilingual Marathi/English labels, and responsive layout, with improved developer ergonomics.

| Current File Name | New Simplified Name | Real-Life Purpose (सुलभ उद्देश) |
| :--- | :--- | :--- |
| `BestMarketRecommendation.tsx` | `ProfitCalculator.tsx` | Freight & net profit calculator (गाडी भाडे वजा करून खरा नफा) |
| `DataImportInspector.tsx` | `DailyBulletin.tsx` | Official daily APMC market price bulletin (दैनिक बाजार भाव पत्रक) |
| `PricePrediction.tsx` | `PriceForecast.tsx` | 7-day price forecast and confidence bands (भाव अंदाज) |
| `ArrivalAnalysis.tsx` | `ArrivalTrends.tsx` | Mandi crop arrivals vs price trends (आवक व दरांचा कल) |
| `MarketSearch.tsx` | `MarketSearch.tsx` | Cascading State $\rightarrow$ District $\rightarrow$ Taluka $\rightarrow$ Mandi search |
| `HomeDashboard.tsx` | `HomeDashboard.tsx` | Main overview cards, quick actions & top prices |
| `Navbar.tsx` | `Navbar.tsx` | Top navigation bar with language & tab switcher |
| `BajarBhavLogo.tsx` | `BajarBhavLogo.tsx` | Custom brand emblem with "शेतकरी मित्र" badge |
| `AdminDashboard.tsx` | `AdminDashboard.tsx` | Market coordinator & data management console |

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Rename via File Operations & Update Imports**
  - *Chosen Approach*: Move files using the `move` tool and update imports in `src/App.tsx` and related components.
  - *Why*: Eliminates stale duplicates, avoids orphaned files, and keeps the repository clean.
- **Decision 2: Comprehensive `src/components/README.md` Guide**
  - *Chosen Approach*: Add a markdown guide inside `src/components/` explaining each component's role, Marathi translation, and code connection.
  - *Why*: Provides instant in-editor documentation for anyone opening the directory.

---

## 4. Technical Architecture & File Flow

```
┌─────────────────────────────────────────────────────────────┐
│                       src/App.tsx                           │
│       (Main Shell, Language State & Tab Controller)         │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
       ┌───────┴────────┐             ┌───────┴───────────────┐
       │   Navbar.tsx   │             │   HomeDashboard.tsx   │
       │ (Tab Switcher) │             │ (Farmer Overview)     │
       └────────────────┘             └───────────────────────┘
               │
    ┌──────────┴───────────────┬───────────────────────────────┐
    │                          │                               │
┌───▼──────────────────┐ ┌─────▼────────────────┐  ┌───────────▼────────────┐
│ ProfitCalculator.tsx │ │  PriceForecast.tsx   │  │   ArrivalTrends.tsx    │
│ (Net Return & Freight│ │ (7-Day ML Price      │  │ (Mandi Supply Volumes  │
│  APMC Calculator)    │ │  Forecasting Engine) │  │  & Price Elasticity)   │
└──────────────────────┘ └──────────────────────┘  └────────────────────────┘
    │                          │                               │
┌───▼──────────────────┐ ┌─────▼────────────────┐  ┌───────────▼────────────┐
│   MarketSearch.tsx   │ │  DailyBulletin.tsx   │  │   AdminDashboard.tsx   │
│ (State/District/Mandi│ │ (AGMARKNET Official  │  │ (Mandi Coordinator     │
│  Dependent Select)   │ │  Daily Price Sheet)  │  │  Data Management)      │
└──────────────────────┘ └──────────────────────┘  └────────────────────────┘
```

### Execution Steps Once Approved:
1. Move `BestMarketRecommendation.tsx` $\rightarrow$ `ProfitCalculator.tsx`
2. Move `DataImportInspector.tsx` $\rightarrow$ `DailyBulletin.tsx`
3. Move `PricePrediction.tsx` $\rightarrow$ `PriceForecast.tsx`
4. Move `ArrivalAnalysis.tsx` $\rightarrow$ `ArrivalTrends.tsx`
5. Update import declarations in `src/App.tsx` and `src/components/HomeDashboard.tsx`
6. Create `src/components/README.md` with the component guide
7. Run `compile_applet` and `lint_applet` to verify compilation
