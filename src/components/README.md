# Bajar Bhav (बाजार भाव) • Frontend Component Guide

This folder contains the React UI components for the **Bajar Bhav** agricultural price intelligence system. Each file is named simply and corresponds directly to a feature used by farmers.

---

## 📁 Quick Component Reference

| File Name | सुलभ नाव (Marathi) | Real-Life Purpose |
| :--- | :--- | :--- |
| `BajarBhavLogo.tsx` | ब्रँड लोगो व चिन्ह | Golden wheat logo with **"शेतकरी मित्र"** badge |
| `Navbar.tsx` | मुख्य नेव्हिगेशन पट्टी | Top bar with tab selector and मराठी / English switch |
| `HomeDashboard.tsx` | मुख्य पान (डॅशबोर्ड) | Highlights, quick cards, and today's top mandi prices |
| `MarketSearch.tsx` | बाजारभाव शोध | Cascading dropdowns: राज्य $\rightarrow$ जिल्हा $\rightarrow$ तालुका $\rightarrow$ बाजार समिती $\rightarrow$ पीक |
| `ProfitCalculator.tsx` | खरा नफा कॅल्क्युलेटर | Deducts truck freight & mandi cess to find maximum in-pocket profit |
| `PriceForecast.tsx` | ७ दिवसांचा भाव अंदाज | Predicts future mandi prices with confidence bands |
| `ArrivalTrends.tsx` | आवक व दरांचा कल | Compares daily produce arrival tonnes against auction prices |
| `DailyBulletin.tsx` | दैनिक APMC बुलेटिन | Official daily APMC auction sheet and verification |
| `AdminDashboard.tsx` | बाजार व्यवस्थापक पॅनेल | Market coordinator view for managing commodities and yards |

---

## 🔍 Detailed Component Descriptions

### 1. `BajarBhavLogo.tsx`
- **What it does**: Renders the SVG emblem representing Bajar Bhav.
- **Visual elements**: Golden wheat sheaves, rising trend arrow, ₹ rupee coin, and the green "शेतकरी मित्र" (Shetkari Mitra) badge.
- **Props**: `size` (`'sm' | 'md' | 'lg'`), `showBadge` (boolean).

### 2. `Navbar.tsx`
- **What it does**: Controls top-level navigation between tabs (`dashboard`, `search`, `recommendation`, `forecast`, `arrivals`, `sync`, `admin`).
- **Features**: Active tab indicator and language switcher button (मराठी / English).

### 3. `HomeDashboard.tsx`
- **What it does**: The welcoming home screen for farmers.
- **Features**:
  - Highlights top commodities (Onion at Lasalgaon, Tomato at Pimpalgaon, Soybean at Rahuri, Pomegranate at Solapur).
  - Quick action buttons to open the profit calculator or search specific mandis.
  - Explanatory tip cards written in simple farmer-friendly language.

### 4. `MarketSearch.tsx`
- **What it does**: Allows searching and filtering APMC prices step by step.
- **Workflow**:
  1. Select State (e.g., Maharashtra)
  2. Select District (e.g., Nashik, Pune, Solapur)
  3. Select Taluka (e.g., Niphad, Haveli, Malegaon)
  4. Select APMC Mandi (e.g., Lasalgaon APMC)
  5. Select Crop (e.g., Onion / कांदा)
- **Output**: Displays Minimum, Maximum, and Modal (सरासरी) price per quintal and per kg.

### 5. `ProfitCalculator.tsx`
- **What it does**: Calculates real in-hand net return (**"खिशात उरणारा खरा नफा"**).
- **Formula**:
  $$\text{Net Return} = (\text{Quantity} \times \text{Modal Price}) - \text{Vehicle Freight} - \text{APMC Cess (1\%)} - \text{Hamali / Tula}$$
- **Inputs**:
  - Produce quantity in Quintals (१ क्विंटल = १०० किलो).
  - Farmer's origin district.
  - Vehicle choice (Pickup, Eicher truck, Mini-truck, or Tractor).
- **Result**: Ranks all nearby APMCs by net profit and highlights the best choice.

### 6. `PriceForecast.tsx`
- **What it does**: Answers the common farmer question: *"Will prices rise or fall in the next 7 days?"*
- **Features**:
  - Day-by-day projected price chart.
  - 95% Confidence Interval (किमान ते कमाल संभाव्य भाव).
  - Trend direction badge (वाढणार / घसरणार / स्थिर).

### 7. `ArrivalTrends.tsx`
- **What it does**: Displays the economic relationship between supply volume (arrivals) and auction price.
- **Insight**: When market arrivals surge, modal prices often dip; when arrivals slow down, prices firm up.

### 8. `DailyBulletin.tsx`
- **What it does**: Displays the official daily morning APMC price sheet verified with AGMARKNET standards.
- **Features**: Filter by district or crop, view reporting dates, and export or verify auction records.

### 9. `AdminDashboard.tsx`
- **What it does**: For agricultural officers, APMC market secretaries, and system coordinators to review coverage, data sync, and market yards.

---

## 💡 How They Connect to the App

In `src/App.tsx`, the application manages:
- `language`: `'mr'` (Marathi, default) or `'en'` (English).
- `activeTab`: Current screen rendered inside `<main>`.

When a farmer clicks an action on `HomeDashboard` (e.g., "नफा मोजा"), it updates `activeTab` to `'recommendation'` and renders `ProfitCalculator.tsx`.
