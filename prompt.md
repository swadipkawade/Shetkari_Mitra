# Prompt & Change Log — Shetkari Mitr (शेतकरी मित्र)

This file records every user prompt from the beginning of the session and the exact changes implemented in `C:\Users\hp\Downloads\2006`.

---

## 1. Initial Web Check & Server Startup
- **User Prompt:** `check on web` → `Start the Django server (manage.py runserver) and open it in the browser` → `desnt open`
- **What Changed:**
  - Diagnosed that the initial `manage.py runserver` command stalled in Django's `StatReloader`.
  - Restarted cleanly with `python -u manage.py runserver --noreload 127.0.0.1:8000` and verified `200 OK`.

---

## 2. Make Existing `localhost:3000` Project Primary & Remove `8005` Redirects
- **User Prompt:**
  - `Make my existing website running on localhost:3000 the PRIMARY website.`
  - `IMPORTANT: Preserve my existing PORT 3000 website... Stop using the old PORT 8005 server. Remove Django backend dependencies only if they are no longer needed. Before deleting anything, inspect both projects and create a backup.`
- **What Changed:**
  - Audited `src/` and verified all SPA navigation (`setActiveTab`) and assets stay inside `localhost:3000`.
  - Pinned `server.port: 3000`, `host: '0.0.0.0'`, and `strictPort: true` in `vite.config.ts`.
  - Stopped the old `0.0.0.0:8005` server process (`PID 10696`).
  - Created a backup of `bajar_bhav/`, `markets/`, `templates/`, `manage.py`, and `db.sqlite3` before removing unused Django server files, preserving `src/`, `dist/`, `package.json`, and `db.sqlite3`.

---

## 3. Convert Server Framework to Python (Django) on Port 3000
- **User Prompt:** `convert the codeing langunge to python and its framwork dont change any other` → `update changes and save`
- **What Changed:**
  - Restored `manage.py`, `bajar_bhav/`, `markets/`, and `templates/` from backup.
  - Updated `manage.py` so `python manage.py runserver` defaults to `127.0.0.1:3000` (replacing `8005`).
  - Added `frontend_app_view` in `markets/views.py` and updated `bajar_bhav/urls.py` to serve the built React app (`dist/index.html`, `/assets/*`, `/shetkari-mitr-logo.jpg`) alongside `/admin/` and `/api/*` directly on `http://127.0.0.1:3000/`.

---

## 4. 60fps 2D/2.5D Editorial Motion Graphics on `#0b1f14` Canvas (Whole Home Page)
- **User Prompt:**
  - `create a crisp, 60fps 2D/2.5D modern editorial motion-graphics animation for the Marathi agricultural web portal Shetkari Mitr (शेतकरी मित्र) on a dark forest-green (#0b1f14) canvas with emerald and amber accents...`
  - `make that changes on hole home page`
- **What Changed:**
  - Created `src/components/MotionShowcase.tsx` with:
    - Locking dark-mode header, Marathi date pill (`शुक्रवार, २३ ऑक्टोबर २०२६`), and theme/language indicators.
    - `requestAnimationFrame` KPI count-up (`15`, `10`, `22`).
    - 2.5D APMC onion crate cards (`लासलगाव APMC` `₹2,580 /Qtl`, `पुणे APMC` `₹2,650 /Qtl`) with hover ripple deducting transport, hamali, and market fees to highlight the highest net-profit mandi with an emerald glow.
    - Expandable `६-टप्पे पहा` 6-step Kharif cultivation timeline for Rice, Corn, Tomato, Brinjal, Okra, and Soybean with botanical SVG line-art motion.
  - Added GPU-composited `cubic-bezier(0.22, 1, 0.36, 1)` keyframes (`headerLockIn`, `cardElevateIn`, `botanicalDraw`, `rippleExpand`) in `src/index.css`.
  - Updated `src/App.tsx`, `src/components/Navbar.tsx`, and `src/components/HomeDashboard.tsx` to unify the entire home page.

---

## 5. Full-Page 3D Scroll Animation (Three.js + GSAP ScrollTrigger + Lenis)
- **User Prompt:** `Role: Act as a Senior Creative Frontend Developer specializing in Three.js, React Three Fiber (R3F), GSAP ScrollTrigger, and Lenis smooth scrolling...`
- **What Changed:**
  - Installed `gsap` and `lenis` (`package.json`).
  - Created lazy-loaded `src/components/AgriScrollScene.tsx` with fixed background canvas (`position: fixed; inset: 0; pointer-events: none; z-index: 0;`), `Lenis` smooth scrolling synced with `GSAP ScrollTrigger` (`scrub: 1.5`), instanced terraced soil, glowing seed → sprouting leaves → swaying crop stalk with golden grain head → isometric crop field pull-back, desktop mouse parallax, `< 768px` mobile optimization, and `prefers-reduced-motion` fallback.
  - Integrated `AgriScrollScene` into `src/App.tsx` and added GSAP ScrollTrigger stagger reveals + glassmorphic hover cards in `src/components/HomeDashboard.tsx`.

---

## 6. Plant Info Page Redesign, Skeleton Loading, Portal Modal Fix, Real Crop Photos & Light/Dark Theme
- **User Prompts:**
  - `it the plant info page the page layot is wrong implement skeleton loading implement glassmorphisam implement mobile and desktop view UIUX implementation...`
  - `still the page info card open doest not work propely the page goes very downword`
  - `the info card should be show the plant real image for the card and the dark mode button is not working the navbars color should be change is dark and light mode`
  - `take real images of plant or vegitable for specific type or spcific info type like if i choose only tomato it should show only real and only tomato images do this for all type and the bg animation is only for dark mode do it for light mode aslo`
- **What Changed:**
  - Redesigned `src/components/PlantGuideTab.tsx` with glassmorphic cards, `PlantCardSkeleton` shimmer loading, horizontal mobile season chips, `useDeferredValue` search, and an interactive 6-step stepper modal.
  - Fixed the downward-offset modal bug by portaling the detail modal/drawer to `document.body` (`createPortal`) with body scroll lock and changing `.animate-page-enter` in `src/index.css` from `both` to `backwards`.
  - Verified and mapped all 24 crop-specific real photographs (`200 OK`, `image/jpeg`) in `PLANT_IMAGES` with `onError` fallback.
  - Updated `src/components/Navbar.tsx`, `src/components/BajarBhavLogo.tsx`, `src/App.tsx`, `src/components/HomeDashboard.tsx`, and `src/components/AgriScrollScene.tsx` so Light/Dark mode toggles the Navbar, 3D background animation, and all cards cleanly.

---

## 7. Complete Language Switching Fix & `prompt.md`
- **User Prompt:** `at some places if i change language it still have recent langugae fix it and make a prompt.md that will contain the all prompt form begininig of that will include what prompt change what like this`
- **What Changed:**
  - Updated `src/App.tsx` to pass the full `language` (`'mr' | 'en' | 'hi'`) to `HomeDashboard` instead of collapsing Hindi to English.
  - Replaced hardcoded Marathi strings in `src/components/MotionShowcase.tsx` and `src/components/HomeDashboard.tsx` with `tr(mr, en, hi)` and localized `LText` objects so all titles, KPIs, auction cards, deductions, and Kharif timelines switch cleanly across Marathi, English, and Hindi.
  - Created `prompt.md` documenting the full prompt and change history.
