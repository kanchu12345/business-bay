# Business Bay Sri Lanka — Multi-Page UI/UX Architecture & Design Specifications

**Project:** Business Bay Sri Lanka — 4-Page Website (`index.html`, `services.html`, `about.html`, `contact.html`)  
**Benchmark Architecture:** `https://toolhub.ae/` (Clean Multi-Page Structure & Navigation Parity)  
**Target Viewports:** Android Compact (`360×800`), Android Standard (`412×915`), Desktop (`1440×900`)  
**Brand Contact & Localization:** `074 113 4881` (`tel:+94741134881`) · `https://wa.me/94741134881` · `info@businessbay.lk` · `Colombo, Western Province, Kandy, Galle` · Currency: `LKR` (`Rs.`)

---

## 1. Strict Color Palette & Token Enforcement

All 4 HTML pages and shared stylesheet (`css/styles.css`) must strictly use Business Bay's Midnight Navy / Royal Cobalt / Metallic Silver / White system defined in [design-tokens.md](file:///H:/web%20developments/repair/content/design-tokens.md). **No off-brand reds, oranges, or ToolHub palette remnants are permitted.**

| Token | Hex / Value | Role Across All 4 Pages |
| :--- | :--- | :--- |
| `--bb-navy-deep` | `#06142B` | Top utility bar, hero/sub-page banner scrim base, 4-pillar dark surface, flip-box back, mobile drawer, 4-column footer, primary headings (`H1`–`H3` on light) |
| `--bb-navy` | `#002048` | Elevated dark cards ("Who We Are" card, Contact dispatch card, active FAQ header, featured AMC card header, KPI band) |
| `--bb-cobalt` | `#004A99` | Primary CTA buttons (`Book Now`, `Get a Quote`, `Submit`), active nav indicator, geometric photo frame accent, active category filter pill, Call FAB |
| `--bb-cobalt-hover` | `#003875` | Hover/active state for Royal Cobalt buttons and links |
| `--bb-sky` | `#56B4F9` | Eyebrow labels, icons on dark surfaces, focus rings (`0 0 0 3px rgba(86, 180, 249, 0.55)`), active mobile nav left bar, `INFINITE` highlight |
| `--bb-silver` | `#B8C2CC` | Subtle dark-mode borders, pattern dot-grid, secondary muted text on dark, pagination dots |
| `--bb-ice` | `#F4F7FA` | Alternating light section backgrounds (Service grid, AMC tiers, Why Choose Us, Closed FAQ header) |
| `--bb-white` | `#FFFFFF` | Sticky navbar surface, primary light page canvas, card backgrounds, text/headings on dark |
| `--bb-text-body` | `#334155` | Primary body copy on `#FFFFFF` / `#F4F7FA` (`9.8:1` contrast) |
| `--bb-whatsapp` | `#25D366` | Floating WhatsApp FAB & explicit WhatsApp action buttons (`#1EBE57` hover) |

---

## 2. Shared Global Shell (Identical Across All 4 Pages)

Every page (`index.html`, `services.html`, `about.html`, `contact.html`) shares the exact same header, mobile drawer, 4-column footer + `Crafted by INFINITE` pill badge, and floating WhatsApp/Call FABs.

### 2.1 Top Utility Bar (`.top-bar`)
- **Surface:** `#06142B` Midnight Navy, `min-height: 40px`, `border-bottom: 1px solid rgba(184, 194, 204, 0.24)`.
- **Desktop (`1440×900`):** Single horizontal row inside `.container`:
  - **Left:** Pin icon (`#56B4F9`) + `Colombo · Western Province · Kandy · Galle` (`#E2E8F0`, `13px`).
  - **Right:**
    - `info@businessbay.lk` (`mailto:info@businessbay.lk`)
    - `074 113 4881` (`tel:+94741134881`, `font-weight: 600`)
    - 3 compact social icon links (Facebook, Instagram, WhatsApp) with `min-width: 32px; min-height: 32px` on desktop (`44×44px` on touch devices or hidden inside mobile drawer if cramped at `360px` to keep the top bar clean).
- **Mobile (`360×800` & `412×915`):**
  - Clean centered/flex-wrap layout (`padding: 6px 0`).
  - Keep `074 113 4881` (`tel:+94741134881`) and `info@businessbay.lk` prominently tappable (`min-height: 44px` touch target via padding). Secondary location text (`Colombo · Western Province · Kandy · Galle`) can wrap cleanly onto row 1 or hide below `480px` if needed so `360px` never wraps awkwardly into 3+ tall lines.

### 2.2 Sticky Primary Navbar (`.site-header`)
Matches `toolhub.ae`'s clean white header bar (`logo left`, `Home | About Us | Services | Contact Us` right + CTA):
- **Surface & Geometry:** `#FFFFFF` background, `min-height: 76px` desktop (`68px` mobile), `position: sticky; top: 0; z-index: 100; border-bottom: 1px solid #DCE3EB;`. On scroll (`> 16px`), add `.is-scrolled` (`box-shadow: 0 6px 24px rgba(6, 20, 43, 0.08)`).
- **Left Slot (`.brand-logo`):**
  - `<a href="index.html" aria-label="Business Bay Sri Lanka — Home">`
  - `<img src="assets/logo-navbar.png" alt="Business Bay Sri Lanka" width="190" height="48">`
  - Sizing: `max-height: 48px; width: auto;` on `1440×900`; `max-height: 38px; width: auto;` on `360×800` and `412×915`.
- **Center/Right Desktop Nav (`>= 1024px`, `.primary-nav`):**
  - Clean 4-item primary menu (matching `toolhub.ae` header parity):
    1. `Home` → `index.html`
    2. `About Us` → `about.html`
    3. `Services` → `services.html` (with hover/keyboard dropdown menu `.nav-dropdown` containing all 12 service anchor links `services.html#<slug>` + `Annual Maintenance (AMC)` → `services.html#amc`, `2-column` `#FFFFFF` panel with `#DCE3EB` border and `#06142B` links hovering to `#004A99` on `#F4F7FA`)
    4. `Contact Us` → `contact.html`
  - **Right Action CTA (`.header-cta`):**
    - `<a href="contact.html" class="btn btn-primary btn-sm">Book Now</a>` (`#004A99` bg, `#FFFFFF` text, `min-height: 44px`, `padding: 10px 22px`, `border-radius: 6px`, `font-weight: 700`).
- **Active Page State (`aria-current="page"` + `.is-active`):**
  - Only the current page's link receives `aria-current="page"` and `.primary-nav__link--active`.
  - **Visual Spec:** Text color `#004A99`, `font-weight: 700`, with a crisp bottom indicator bar (`position: relative;` `::after` `height: 3px; width: 100%; background: #004A99; border-radius: 9999px; bottom: -6px; left: 0;`).

| HTML File | Link with `aria-current="page"` | Nav Active Label |
| :--- | :--- | :--- |
| `index.html` | `<a href="index.html" aria-current="page">` | `Home` |
| `about.html` | `<a href="about.html" aria-current="page">` | `About Us` |
| `services.html` | `<a href="services.html" aria-current="page">` | `Services` |
| `contact.html` | `<a href="contact.html" aria-current="page">` | `Contact Us` |

### 2.3 Mobile Navigation Drawer (`< 1024px` — `360×800` & `412×915`)
- **Toggle Button (`.mobile-toggle`):** `44×44px` minimum tap target, `#06142B` 3-line hamburger icon, `border: 1px solid #DCE3EB; border-radius: 6px; background: #FFFFFF;`.
- **Drawer Surface (`.mobile-drawer`):**
  - Slide-in from right (`transform: translateX(100%)` → `translateX(0)` over `320ms cubic-bezier(0.22, 1, 0.36, 1)`), `width: min(320px, 88vw)`, `height: 100dvh`, `background: #06142B`, `z-index: 200`, paired with `.mobile-drawer-backdrop` (`rgba(6, 20, 43, 0.65)`).
- **Drawer Structure:**
  - **Header:** `BUSINESS BAY SRI LANKA` label (`#56B4F9`, `12px`, uppercase, `letter-spacing: 0.1em`) + `44×44px` close button (`×`, `#FFFFFF`).
  - **Primary Links (`min-height: 48px` each, `padding: 0 20px`, `border-bottom: 1px solid rgba(184, 194, 204, 0.14)`):**
    - `Home` (`index.html`)
    - `About Us` (`about.html`)
    - `Services` accordion button (`aria-expanded="false"`, toggles `.mobile-drawer__sublist` with all 12 `services.html#<slug>` links + `View All Services` + `AMC Plans`)
    - `Contact Us` (`contact.html`)
  - **Active Drawer State (`aria-current="page"`):** `background: rgba(0, 74, 153, 0.45); border-left: 4px solid #56B4F9; color: #FFFFFF; font-weight: 700;`.
  - **Pinned Drawer Footer Actions (`padding: 16px 20px`, `gap: 10px`):**
    - `Book Now` (`contact.html`, `#004A99`, `min-height: 48px`)
    - `Call 074 113 4881` (`tel:+94741134881`, outlined `#56B4F9`, `min-height: 48px`)
    - `WhatsApp Us` (`https://wa.me/94741134881`, `#25D366`, `min-height: 48px`)
- **Accessibility:** Focus trap inside open drawer, `Escape` closes drawer and restores focus to `#mobileMenuToggle`, `overflow: hidden` applied to `body` while open.

### 2.4 Shared 4-Column Footer + `Crafted by INFINITE` Pill Badge
- **Surface:** `#06142B` Midnight Navy (`padding: 72px 0 28px` desktop, `48px 0 24px` mobile), subtle decorative top border `1px solid rgba(184, 194, 204, 0.24)`.
- **Grid Breakpoints:**
  - `1440×900` (Desktop): `grid-template-columns: 1.25fr 0.85fr 1fr 1.15fr; gap: 36px;`
  - `768px–1023px` (Tablet): `grid-template-columns: repeat(2, 1fr); gap: 32px;`
  - `360×800` & `412×915` (Mobile): `grid-template-columns: 1fr; gap: 28px;`
- **Exact 4 Columns:**
  1. **Brand Column:** `assets/logo-footer.png` (`max-height: 46px; width: auto`), 2-line Sri Lanka value proposition (`#B8C2CC`), regional badge (`Colombo · Western Province · Kandy · Galle`).
  2. **Company Column (`H4`, `#FFFFFF`):**
     - `Home` → `index.html`
     - `About Us` → `about.html`
     - `All Services` → `services.html`
     - `AMC Packages` → `services.html#amc`
     - `FAQs` → `contact.html#faq`
     - `Contact Us` → `contact.html`
  3. **Services Column (`H4`, `#FFFFFF`):**
     - `AC Service & Repair` → `services.html#ac-service`
     - `Plumbing & Pump Repair` → `services.html#plumbing`
     - `Electrical & Solar Backup` → `services.html#electrical`
     - `Handyman & Carpentry` → `services.html#handyman`
     - `Water Heaters & Geysers` → `services.html#water-heaters`
     - `Water Tank Cleaning` → `services.html#water-tanks`
     - `Data Cabling & CCTV` → `services.html#data-cabling`
     - `View All 12 Trades →` → `services.html` (`#56B4F9`)
  4. **Head Office & Dispatch Column (`H4`, `#FFFFFF`):**
     - Colombo HQ Address (Colombo 03, Western Province, Sri Lanka)
     - `074 113 4881` (`tel:+94741134881`)
     - `info@businessbay.lk` (`mailto:info@businessbay.lk`)
     - `WhatsApp Dispatch` (`https://wa.me/94741134881`)
     - Service Hours: `Mon–Sun · 7:30 AM – 8:00 PM (24/7 Emergency AMC)`
- **Footer Links Tap Target:** Every footer `<a>` uses `display: inline-flex; align-items: center; min-height: 36px; padding: 4px 0;` on desktop and `min-height: 44px;` on mobile (`< 768px`).
- **Bottom Bar (`.footer-bottom`):**
  - `border-top: 1px solid rgba(184, 194, 204, 0.18); margin-top: 44px; padding-top: 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;`
  - Mobile (`360×800` & `412×915`): `flex-direction: column; align-items: flex-start; gap: 16px;` (zero squished badges).
  - **Left:** `Copyright © 2026 Business Bay Sri Lanka. All rights reserved.` (`#B8C2CC`, `14px`).
  - **Right:**
    - 3 Social Icon Buttons (`44×44px` circular/rounded `#002048` buttons, `#B8C2CC` icon → `#56B4F9` on hover).
    - **Exact `Crafted by INFINITE` Pill Badge:**
      - Link: `href="https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge"` `target="_blank" rel="noopener noreferrer"`
      - Styling: `display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 8px 16px; border-radius: 9999px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(184, 194, 204, 0.35); color: #E2E8F0; font-size: 0.8125rem; font-weight: 500; transition: all 0.2s ease;`
      - `INFINITE` span: `font-weight: 700; color: #56B4F9; letter-spacing: 0.06em;`
      - Hover: `background: rgba(0, 74, 153, 0.45); border-color: #56B4F9; transform: translateY(-1px);`

### 2.5 Floating Call & WhatsApp FABs (`.fab-stack`)
- **Positioning:** `position: fixed; bottom: calc(16px + env(safe-area-inset-bottom)); right: 16px; z-index: 999; display: flex; flex-direction: column; gap: 12px;` (`right: 14px` at `360px` viewport).
- **Call FAB (`.fab-btn--call`):**
  - `width: 52px; height: 52px; border-radius: 9999px; background: #004A99; color: #FFFFFF; border: 2px solid rgba(255, 255, 255, 0.22); box-shadow: 0 10px 25px rgba(6, 20, 43, 0.28);`
  - Links to `tel:+94741134881`, `aria-label="Call Business Bay 074 113 4881"`. Hover: `#003875`.
- **WhatsApp FAB (`.fab-btn--whatsapp`):**
  - `width: 52px; height: 52px; border-radius: 9999px; background: #25D366; color: #FFFFFF; border: 2px solid rgba(255, 255, 255, 0.25); box-shadow: 0 10px 25px rgba(6, 20, 43, 0.28);`
  - Entry animation: `scale(0)` → `scale(1)` over `0.4s cubic-bezier(0.25, 1, 0.5, 1)` (respecting `prefers-reduced-motion`). No distracting steady-state pulse.
  - Links to `https://wa.me/94741134881` (with contextual `?text=` per page), `aria-label="Chat on WhatsApp"`.

---

## 3. Page-by-Page Section Architecture (Strict Separation of Concerns)

> [!IMPORTANT]
> **Do NOT dump all content onto `index.html`.** Each of the 4 pages has a distinct role matching `https://toolhub.ae/`'s clean multi-page structure. Dense pricing tables, full 12-service technical checklists, the 8 AC flip-boxes, full team/regional coverage cards, the testimonials carousel, FAQ accordion, and the full booking form live on their dedicated sub-pages.

### 3.1 `index.html` — Home (Clean Conversion Landing Hub)
**Goal:** High-impact first impression, trust establishment, and clean routing into `services.html`, `about.html`, and `contact.html`.

1. **Section 1: Full-Bleed Hero Banner (`.hero`)**
   - **Media:** `assets/images/branded/hero.jpg` (`object-fit: cover; object-position: center 20%;`)
   - **Overlay:** `linear-gradient(135deg, rgba(6, 20, 43, 0.90) 0%, rgba(0, 32, 72, 0.78) 55%, rgba(0, 74, 153, 0.52) 100%)`
   - **Padding:** `7em 0 10em` desktop (`1440×900`) for `-7em` overlap clearance; `3.5em 0 4.5em` tablet; `3rem 0 3.25rem` mobile (`360×800`, `412×915`).
   - **Content (`fadeInLeft`, `max-width: 660px`):**
     - Eyebrow pill (`#56B4F9` on `rgba(86, 180, 249, 0.14)`): `COLOMBO · WESTERN PROVINCE · KANDY · GALLE`
     - `H1` (`#FFFFFF`, `clamp(2rem, 1.5rem + 2.2vw, 3.375rem)`): Main value proposition
     - Subtitle (`#E2E8F0`, `max-width: 540px`): Concise Sri Lanka home & commercial maintenance summary
     - CTA Row (`display: flex; flex-wrap: wrap; gap: 12px;` — full-width stacked or comfortable wrap on `360px`):
       - Primary: `Book Now` → `contact.html` (`#004A99` bg, `#FFFFFF` text, `min-height: 48px`)
       - Secondary: `Explore Services` → `services.html` (`1px solid #B8C2CC` ghost button, `#FFFFFF` text, `min-height: 48px`)

2. **Section 2: Overlapping `-7em` 4-Pillar Highlight Strip (`.pillars-section`)**
   - **Desktop (`1440×900`):** `margin-top: -7em; position: relative; z-index: 10; grid-template-columns: repeat(4, 1fr); gap: 20px;`
   - **Tablet (`768px–1023px`):** `margin-top: -3.5em; grid-template-columns: repeat(2, 1fr); gap: 16px;`
   - **Mobile (`360×800` & `412×915`):** `margin-top: 24px; grid-template-columns: 1fr; gap: 14px;`
   - **Cards (`4`):** `On-Time Service`, `Affordable LKR Pricing`, `Quality 100%`, `Transparent Billing`.
   - **Card Surface:** `linear-gradient(160deg, rgba(0, 32, 72, 0.97) 0%, rgba(6, 20, 43, 0.99) 100%)`, `border: 1px solid rgba(184, 194, 204, 0.25)`, `3px solid #56B4F9` top hover accent, `42×42px` `#56B4F9` SVG icon, `#FFFFFF` `H3`, `#E2E8F0` description.

3. **Section 3: Pattern-Framed "Who We Are" Preview Split (`.who-we-are`)**
   - **Surface:** `#FFFFFF`, `padding: 80px 0` desktop (`52px 0` mobile).
   - **Left Column (`48%` desktop):** `assets/images/branded/who-we-are.jpg` (`object-fit: cover; object-position: center 20%;`) inside Cobalt/Silver dot-grid offset frame (`padding: 3em 0 0 3em` desktop, `16px 0 0 16px` mobile).
   - **Right Column (`52%` desktop):** `#002048` Brand Navy card (`border-left: 4px solid #56B4F9`, `margin-top: 4em; margin-left: -3em;` desktop; `margin: 0;` mobile) with `#56B4F9` eyebrow, `#FFFFFF` `H2`, 2 concise paragraphs, and `About Business Bay →` (`about.html`, `#004A99`, `min-height: 44px`).

4. **Section 4: Comprehensive Solutions CTA Strip (`.cta-strip`)**
   - **Surface:** `linear-gradient(135deg, #06142B 0%, #004A99 100%)`, `padding: 44px 0`.
   - **Layout:** `50/50` horizontal split (`flex-direction: column; text-align: center;` below `768px`). Left `#FFFFFF` `H2`; Right `#FFFFFF` button (`#06142B` text, `min-height: 48px`) → `services.html`.

5. **Section 5: 12-Service Overview Grid (`.services-preview`)**
   - **Surface:** `#F4F7FA` Ice Surface (`padding: 80px 0` desktop, `52px 0` mobile).
   - **Header:** Centered `#004A99` eyebrow + `#06142B` `H2` + concise intro + `View Full Catalog & LKR Rates →` link (`services.html`).
   - **Grid (`4×3` parity):** `repeat(4, 1fr)` desktop (`>= 1024px`), `repeat(2, 1fr)` tablet (`768px–1023px`), `1fr` mobile (`360×800`, `412×915`), `gap: 24px` desktop / `18px` mobile.
   - **12 Concise Cards:** Top photo (`aspect-ratio: 16 / 10`, `object-fit: cover; object-position: center 20%`), `#06142B` `H3` trade title, short 2-line summary (no pricing tables or scope bullets on Home), and `Explore & Book` button (`#004A99`, `min-height: 44px`) linking directly to `services.html#<slug>`.

6. **Section 6: Annual Maintenance Contracts (AMC) Preview Split (`.amc-preview`)**
   - **Surface:** `#FFFFFF`, `padding: 80px 0` desktop (`52px 0` mobile).
   - **Layout:** 2-column split (`50/50` desktop, stacked mobile). Left: `#004A99` eyebrow + `#06142B` `H2` (*"Reliable Care, Year-Round Peace of Mind"*). Right: summary paragraph highlighting Residential & Commercial AMC value + dual action (`Compare AMC Plans` → `services.html#amc`, `Request Custom Quote` → `contact.html?plan=amc`).

7. **Section 7: Excellence in Every Detail Banner (`.excellence-banner`)**
   - **Surface:** Full-width banner backed by `assets/images/branded/excellence.jpg` (`object-fit: cover; object-position: center 20%;`) with `#06142B` overlay at `0.84` opacity (`rgba(6, 20, 43, 0.84)`) ensuring `> 12:1` contrast for `#FFFFFF` `H2` and `#E2E8F0` copy. Centered `max-width: 720px`, `padding: 88px 16px` desktop (`56px 16px` mobile), + `Get Started Today` button → `contact.html`.

---

### 3.2 `services.html` — Complete Services Catalog, AC Flip-Boxes & AMC Tiers
**Goal:** Detailed trade breakdowns with transparent `LKR` starting prices, scope checklists, the 8 interactive AC service flip-boxes, and AMC tier comparison.

1. **Section 1: Sub-Page Hero Banner + Breadcrumb (`.subpage-hero`)**
   - **Background:** `assets/images/branded/services-banner.jpg` (or verified branded banner) with `#06142B` → `#002048` `0.86` gradient overlay.
   - **Height & Padding:** `padding: 56px 0` desktop, `40px 0` mobile (compact, keeping category jump bar visible near the fold).
   - **Content:** Breadcrumb (`Home / Services`, `14px`, `#B8C2CC` with `#56B4F9` active item), `H1` (`#FFFFFF`), 1-sentence subtitle (`#E2E8F0`).

2. **Section 2: Category Filter & Anchor Jump Bar (`.service-filter-bar`)**
   - **Surface:** `#FFFFFF` band (`border-bottom: 1px solid #DCE3EB`), sticky below header or clean top-of-catalog bar (`padding: 14px 0`).
   - **Filter Pills (`min-height: 44px`, `border-radius: 9999px`):**
     - `All Services (12)` · `Cooling & HVAC` · `MEP & Power` · `Civil & Interior` · `AMC Plans`
   - **States:** Default `#F4F7FA` bg / `#06142B` text / `1px solid #DCE3EB`; Active `#004A99` bg / `#FFFFFF` text.
   - **Mobile (`360×800`, `412×915`):** `display: flex; overflow-x: auto; flex-wrap: nowrap; gap: 8px; -webkit-overflow-scrolling: touch;` (contained within `.container` so page body has zero horizontal overflow).

3. **Section 3: Detailed 12-Service Catalog (`.services-catalog`)**
   - **Surface:** `#F4F7FA` Ice Surface (`padding: 64px 0`).
   - **Layout:** `grid-template-columns: repeat(2, 1fr); gap: 24px;` on `1440×900`; `1fr` single column on `< 1024px` (`360×800`, `412×915`). Each card has an explicit anchor ID (`#ac-service`, `#handyman`, `#plumbing`, `#carpentry`, `#electrical`, `#masonry`, `#pest-control`, `#repairs`, `#water-heaters`, `#water-tanks`, `#solar-power`, `#data-cabling`) with `scroll-margin-top: 132px` so deep links never hide behind the sticky header.
   - **Detailed Card Anatomy (`#FFFFFF`, `border: 1px solid #DCE3EB`, `border-radius: 12px`):**
     - **Top Photo:** `aspect-ratio: 16 / 9`, `object-fit: cover; object-position: center 20%;`
     - **LKR Price Pill:** Positioned cleanly at top of body (`background: rgba(0, 74, 153, 0.08); color: #004A99; font-weight: 700; font-size: 0.875rem; padding: 4px 12px; border-radius: 9999px;`, e.g., `From LKR 3,500`)
     - **Title (`H2`/`H3`, `#06142B`):** Trade name
     - **Description (`#334155`):** 2-sentence technical scope overview
     - **Scope Checklist (3–4 bullets):** `#004A99` check icons + concise inclusions
     - **Action Footer (`display: flex; gap: 10px; flex-wrap: wrap;`):**
       - Primary: `Book Service` → `contact.html?service=<slug>` (`#004A99`, `min-height: 44px`, `flex: 1`)
       - Secondary: `WhatsApp` → `https://wa.me/94741134881?text=...` (outlined `#004A99` or `#25D366`, `min-height: 44px`)

4. **Section 4: Dedicated AC Specialization Showcase + 8 Interactive Flip-Boxes (`.ac-showcase` & `.flip-section`)**
   - **Surface:** `#FFFFFF` Pure White (`padding: 72px 0`).
   - **Top Split (`50/50`):** Left `#004A99` eyebrow + `#06142B` `H2` + copy + `Call 074 113 4881` CTA; Right `assets/images/branded/svc-ac.jpg` (`aspect-ratio: 16 / 10`, `rounded-md`).
   - **8 `push-left` Interactive Flip-Box Cards:**
     - **Grid (`toolhub.ae` `3×2 + 2×1` parity):** Row 1 (`6` cards): `repeat(3, 1fr)` desktop, `repeat(2, 1fr)` tablet, `1fr` mobile. Row 2 (`2` cards): `repeat(2, 1fr)` desktop & tablet, `1fr` mobile.
     - **Dimensions:** `height: 360px` desktop, `320px` mobile; `overflow: hidden; border-radius: 12px;`.
     - **Front (`.flip-front`):** Full-bleed photo (`object-fit: cover; object-position: center 20%`) + bottom navy gradient `linear-gradient(180deg, rgba(6,20,43,0.12) 0%, rgba(6,20,43,0.90) 100%)`, `#56B4F9` icon, `#FFFFFF` `H3`, `#B8C2CC` micro-cue (`Hover for details` / `Tap for details`).
     - **Back (`.flip-back`):** `linear-gradient(155deg, #002048 0%, #06142B 100%)`, `border: 1px solid #004A99`, `#56B4F9` `H3`, `#E2E8F0` description, `2px solid #56B4F9` outlined CTA → `contact.html?service=<ac-slug>` (`min-height: 44px`).
     - **Touch & Keyboard Behavior:** `@media (hover: hover) and (pointer: fine)` triggers hover push-left; touchscreens & `Enter`/`Space` toggle `.is-flipped` and `aria-expanded="true"` cleanly without sticky hover states.

5. **Section 5: Residential & Commercial AMC Comparison Tiers (`#amc`, `.amc-tiers`)**
   - **Surface:** `#F4F7FA` Ice Surface (`padding: 72px 0`, `scroll-margin-top: 96px`).
   - **Grid:** `repeat(3, 1fr)` desktop (`gap: 24px`), `1fr` stacked on `< 1024px`.
   - **3 Tiers (All prices in `LKR`):**
     1. **Residential Essential** (`#FFFFFF` card, `#DCE3EB` border) — Annual preventive checkups, priority weekday dispatch.
     2. **Residential Plus (Most Popular)** (`#FFFFFF` card, `2px solid #004A99` border, `#002048` top header band with `#56B4F9` badge) — Multi-visit AC + plumbing + electrical coverage, emergency priority.
     3. **Commercial & Office SLA** (`#FFFFFF` card, `#DCE3EB` border) — Custom monthly/quarterly facility SLA for Colombo & islandwide offices.
   - **Card CTA:** `Select Plan` (`min-height: 48px`, `width: 100%`) → `contact.html?plan=<tier-slug>`.

6. **Section 6: 4-Step Service Workflow & Bottom CTA Band (`.process-strip`)**
   - **Surface:** `#06142B` Midnight Navy (`padding: 64px 0`).
   - **4 Steps (`repeat(4, 1fr)` desktop / `repeat(2, 1fr)` tablet / `1fr` mobile):** `01. Book Online or Call` → `02. Transparent LKR Quote` → `03. Certified Execution` → `04. Quality Sign-Off`. Number badges in `#004A99` with `#56B4F9` numerals.

---

### 3.3 `about.html` — Brand Authority, Sri Lankan Team & Regional Coverage
**Goal:** Establish deep local credibility, showcase vetted Sri Lankan technicians, detail coverage across Sri Lanka, and display verified customer testimonials.

1. **Section 1: Sub-Page Hero Banner + Breadcrumb (`.subpage-hero`)**
   - **Background:** `assets/images/branded/about-banner.jpg` (or branded team banner) + `#06142B` `0.86` gradient scrim.
   - **Content:** Breadcrumb (`Home / About Us`), `H1`, 1-sentence trust summary.

2. **Section 2: Brand Story & Mission Split + 4 Brand Pillars (`.about-story`)**
   - **Surface:** `#FFFFFF` (`padding: 72px 0` desktop, `52px 0` mobile).
   - **Top Split (`50/50`):** Left pattern-framed `assets/images/branded/who-we-are.jpg` (`object-fit: cover; object-position: center 20%;`); Right story narrative (`H2`, 2–3 paragraphs detailing Business Bay Sri Lanka's commitment to skilled local technicians, safety, and transparent LKR billing).
   - **Aim / Vision / Mission / Promise Cards (`2×2` desktop/tablet, `1fr` mobile, `gap: 20px`):** Matching `toolhub.ae/about-us/` 4-block structure on `#F4F7FA` cards with `3px solid #004A99` top border and `#06142B` headings.

3. **Section 3: Key Metrics / SLA KPI Strip (`.kpi-strip`)**
   - **Surface:** `#002048` Brand Navy (`padding: 56px 0`).
   - **Grid:** `repeat(4, 1fr)` desktop, `repeat(2, 1fr)` tablet & `412×915` (`1fr` or `2×2` at `360×800` with `gap: 16px`).
   - **4 Stat Blocks:** Large `#56B4F9` bold numeral (`clamp(2rem, 3vw, 2.75rem)`) + `#FFFFFF` label (`2,400+ Completed Jobs`, `98% On-Time Dispatch`, `4 Core Sri Lanka Regions`, `100% Upfront LKR Quotes`).

4. **Section 4: 6-Point Quality & Vetting Standards (`.why-choose-section`)**
   - **Surface:** `#F4F7FA` Ice Surface (`padding: 72px 0`).
   - **Header:** Centered `#004A99` eyebrow + `#06142B` `H2` (*"Why Homeowners & Businesses Choose Business Bay"*).
   - **Grid:** `2-column` checklist (`1-column` below `768px`, `gap: 18px 32px`), `#FFFFFF` bordered items with `#004A99` check badge (`28×28px`, `#56B4F9` / `#FFFFFF` icon), `#06142B` bold title, `#334155` short explanation.

5. **Section 5: Sri Lankan Coverage Zones (`.coverage-section`)**
   - **Surface:** `#FFFFFF` (`padding: 72px 0`).
   - **Grid:** `repeat(4, 1fr)` desktop, `repeat(2, 1fr)` tablet, `1fr` mobile (`gap: 20px`).
   - **4 Regional Cards:**
     1. **Colombo (01–15 & Suburbs)** — Same-day emergency & scheduled dispatch
     2. **Western Province** — Dehiwala, Nugegoda, Battaramulla, Negombo, Gampaha, Kalutara
     3. **Kandy** — Central hill-country residential, hospitality & commercial teams
     4. **Galle** — Southern coastal villas, resorts & commercial facilities
   - Each card uses `#F4F7FA` surface, `1px solid #DCE3EB`, `#004A99` location pin badge, and `Book in <Region>` link → `contact.html?area=<region>`.

6. **Section 6: Client Testimonials Carousel + Bottom CTA (`.testimonials-section`)**
   - **Surface:** `#F4F7FA` (`padding: 72px 0`).
   - **Layout (`50/50` desktop, stacked mobile):** Left: `#004A99` eyebrow + `#06142B` `H2` (*"Trusted Across Sri Lanka"*) + rating summary (`4.9 / 5.0`). Right: Accessible carousel card (`#FFFFFF`, `border-left: 4px solid #004A99`, `box-shadow: var(--shadow-card)`), `44×44px` prev/next arrow buttons (`aria-label`), `#B8C2CC` / `#004A99` pagination dots (`44×44px` hit target wrapper or clean spaced indicators).
   - **Bottom CTA:** `#06142B` → `#004A99` gradient strip linking to `services.html` and `contact.html`.

---

### 3.4 `contact.html` — Direct Dispatch, Booking Form & Localized FAQs
**Goal:** Frictionless lead capture, immediate phone/WhatsApp dispatch, URL-parameter service/plan prefill, and answers to common Sri Lankan pricing/service questions.

1. **Section 1: Sub-Page Hero Banner + Breadcrumb (`.subpage-hero`)**
   - **Background:** `assets/images/branded/contact-banner.jpg` (or branded technician banner) + `#06142B` `0.86` gradient overlay.
   - **Content:** Breadcrumb (`Home / Contact Us`), `H1`, 1-sentence emergency & quote dispatch message.

2. **Section 2: 2-Column Direct Channels & Booking Form Split (`.contact-split`)**
   - **Surface:** `#F4F7FA` Ice Surface (`padding: 64px 0`).
   - **Grid:** `grid-template-columns: 0.9fr 1.1fr; gap: 32px; align-items: start;` on `1440×900`; `1fr` stacked (`gap: 24px`) on `< 1024px`.
   - **Left Column — Direct Sri Lanka Dispatch Card (`#002048` Brand Navy, `padding: 36px 28px`, `border-radius: 12px`, `border-top: 4px solid #56B4F9`):**
     - `H2` (`#FFFFFF`): Direct Contact Channels
     - Interactive Channel Rows (`min-height: 52px`, `#FFFFFF` / `#E2E8F0` text, `#56B4F9` icons):
       - Call Dispatch: `074 113 4881` (`tel:+94741134881`)
       - WhatsApp Quick Chat: `https://wa.me/94741134881`
       - Email: `info@businessbay.lk` (`mailto:info@businessbay.lk`)
       - Colombo HQ & Dispatch Hours
     - Coverage Pill List: `Colombo`, `Western Province`, `Kandy`, `Galle`.
   - **Right Column — Quote & Booking Form Card (`#FFFFFF`, `border: 1px solid #DCE3EB`, `border-radius: 12px`, `padding: 36px 28px` desktop / `24px 18px` mobile):**
     - `H2` (`#06142B`): Request a Quote or Book a Technician
     - **Form Grid (`2-column` desktop, `1-column` mobile `< 768px`, `gap: 16px`):**
       - `Full Name *` (`min-height: 48px`)
       - `Phone / WhatsApp *` (`tel`, placeholder `074 113 4881`, `min-height: 48px`)
       - `Email Address` (`email`, `min-height: 48px`)
       - `Service Area *` (`<select>`: `Colombo`, `Western Province`, `Kandy`, `Galle`, `Other Area in Sri Lanka` — auto-prefilled from `?area=`)
       - `Required Service / AMC Plan *` (`<select>`, full width — auto-prefilled via JS from `?service=<slug>` or `?plan=<tier>`)
       - `Urgency / Preferred Date` (`Emergency Today`, `Within 24–48 Hours`, `Scheduled / AMC Inquiry`)
       - `Job Details / Address Notes` (`<textarea>`, `min-height: 110px`, full width)
       - Hidden honeypot input (`aria-hidden="true"`, `tabindex="-1"`, CSS visually hidden)
     - **Input & Focus Specs:** `border: 1px solid #B8C2CC; border-radius: 6px; padding: 12px 14px; font-size: 16px;` (`16px` prevents iOS/Android auto-zoom!). Focus state: `border-color: #004A99; box-shadow: 0 0 0 3px rgba(86, 180, 249, 0.55);`.
     - **Form Actions (`display: flex; flex-wrap: wrap; gap: 12px;`):**
       - Primary Submit (`#004A99`, `#FFFFFF`, `min-height: 48px`, `flex: 1`): `Submit Booking Request` (routes to `info@businessbay.lk` handler with accessible status banner).
       - Secondary Action (`#25D366`, `#FFFFFF`, `min-height: 48px`): `Send via WhatsApp` (builds pre-filled `https://wa.me/94741134881?text=...` summary).

3. **Section 3: Service Coverage Quick Reference Band (`.contact-regions`)**
   - **Surface:** `#FFFFFF` (`padding: 48px 0`, `border-top: 1px solid #DCE3EB`).
   - **Layout:** `repeat(4, 1fr)` desktop, `repeat(2, 1fr)` tablet/standard mobile (`412×915`), `1fr` or `2×2` compact cards on `360×800` displaying dispatch readiness for `Colombo`, `Western Province`, `Kandy`, and `Galle`.

4. **Section 4: Localized FAQ Accordion (`#faq`, `.faq-section`)**
   - **Surface:** `#FFFFFF` (`padding: 72px 0`, `scroll-margin-top: 96px`).
   - **Container:** Centered `max-width: 880px`.
   - **Accordion Items (`8–10` Sri Lanka FAQs covering `LKR` pricing, warranty, AC servicing frequency, waterproofing, and AMC coverage):**
     - Closed Header: `#F4F7FA` bg, `1px solid #DCE3EB`, `#06142B` question text, `min-height: 52px`, `padding: 16px 20px`, `+` icon (`#004A99`).
     - Open/Active Header (`aria-expanded="true"`): `#002048` Brand Navy bg, `#FFFFFF` text, `#56B4F9` `-` icon.
     - Body Panel: Smooth `grid-template-rows: 0fr` → `1fr` CSS transition (`300ms ease`), `#FFFFFF` bg, `#334155` answer text.

---

## 4. Natural Photo Framing, Aspect Ratio & Asset Rules

To guarantee photorealistic Sri Lankan staff imagery without cropping heads, distorting proportions, or clipping embroidered polo chest logos:

1. **Zero Stretching (`object-fit: cover`):**
   - Every editorial and service photo **must** use `width: 100%; height: 100%; object-fit: cover; display: block;`. Never set unequal arbitrary `width` and `height` without `object-fit: cover`.
2. **Portrait & Uniform-Safe Focal Point (`object-position: center 20%`):**
   - Apply `object-position: center 20%;` (horizontal center, 20% from top) on all technician/team photos (`hero.jpg`, `who-we-are.jpg`, `excellence.jpg`, all 12 `svc-*.jpg` cards, and the 8 AC flip-box front photos).
   - **Why `center 20%`:** Preserves full heads/faces above center while keeping the small embroidered left-chest Business Bay polo logo naturally visible inside landscape `16:10` / `16:9` containers on both desktop and mobile.
3. **Locked Aspect-Ratio Containers (Zero CLS):**
   - **12 Service Overview Cards (`index.html`) & Detailed Cards (`services.html`):** Wrapper `.card-media` enforces `aspect-ratio: 16 / 10;` on Home and `aspect-ratio: 16 / 9;` on Services, with `overflow: hidden;`.
   - **"Who We Are" Framed Photo (`index.html` & `about.html`):** Desktop `height: 550px; width: 100%;`; Tablet (`768px–1023px`) `height: 400px;`; Mobile (`360px–767px`) `height: auto; aspect-ratio: 4 / 3; max-height: 320px;`.
   - **Sub-Page Hero Banners (`services.html`, `about.html`, `contact.html`):** Background `<img>` or CSS background layer set to `object-fit: cover; object-position: center 25%;` inside `min-height: 240px` desktop / `190px` mobile.
   - **AC Showcase Photo (`services.html`):** `aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden;`.
   - **8 AC Flip-Boxes (`services.html`):** Container fixed `height: 360px` (`>= 1024px`) / `320px` (`< 768px`), `.flip-front img` `width: 100%; height: 100%; object-fit: cover; object-position: center 20%;`.
4. **Loading Strategy & Explicit Attributes:**
   - Include explicit intrinsic `width` and `height` HTML attributes on all `<img>` tags.
   - Above-the-fold Hero / Sub-page Hero images + Navbar logo: `loading="eager"` and `fetchpriority="high"`.
   - All below-the-fold images: `loading="lazy" decoding="async"`.

---

## 5. Responsive Matrix & `overflow-x: clip` Verification (`360×800`, `412×915`, `1440×900`)

### 5.1 Overflow & Sticky Header Safety (`overflow-x: clip`)
- Apply `overflow-x: clip;` on `html`, `body`, and every section that contains horizontal reveal animations (`fadeInLeft`, `fadeInRight`) or negative-margin overlaps:
  - `.hero`, `.subpage-hero`, `.pillars-section`, `.who-we-are`, `.cta-strip`, `.services-preview`, `.services-catalog`, `.flip-section`, `.amc-preview`, `.amc-tiers`, `.about-story`, `.kpi-strip`, `.coverage-section`, `.testimonials-section`, `.contact-split`, `.site-footer`.
- **Never** use `overflow-x: hidden` on `html` or `body` because it breaks `position: sticky` on `.site-header`. `overflow-x: clip` prevents off-screen animation scrollbars while keeping sticky navigation fully functional across Android Chrome and Desktop browsers.

### 5.2 Cross-Viewport Breakpoint Matrix

| Component / Rule | `360×800` (Android Compact) | `412×915` (Android Standard) | `1440×900` (Desktop) |
| :--- | :--- | :--- | :--- |
| **Container Gutter** | `16px` (`max-width: 100%`) | `16px` (`max-width: 100%`) | `24px` (`max-width: 1188px`) |
| **Top Utility Bar** | Compact centered row (`tel:` & `mailto:` `>= 44px` height) | Single/2-row clean bar (`>= 44px` tap links) | Right-aligned info + left regions (`40px` height) |
| **Navbar & Drawer** | Logo (`38px` h) + `44×44px` hamburger → `#06142B` drawer | Logo (`38px` h) + `44×44px` hamburger → `#06142B` drawer | Logo (`48px` h) + 4 links (`aria-current="page"`) + CTA |
| **Hero & 4 Pillars** | Hero `3rem 0 3.25rem`, `1fr` pillars (`margin-top: 24px`) | Hero `3rem 0 3.5rem`, `1fr` pillars (`margin-top: 24px`) | Hero `7em 0 10em`, `4-col` pillars (`margin-top: -7em`) |
| **Who We Are Split** | `1fr` stack, `4/3` photo (`16px` frame), `0` overlap | `1fr` stack, `4/3` photo (`16px` frame), `0` overlap | `48% / 52%` split, `550px` photo, `-3em` Navy card overlap |
| **Home 12-Service Grid** | `1fr` (`gap: 18px`), full-width `Book` CTA (`44px+`) | `1fr` (`gap: 18px`), full-width `Book` CTA (`44px+`) | `4×3` (`repeat(4, 1fr)`, `gap: 24px`) |
| **Services Filter Bar** | Horizontal scroll pill rail inside `.container` | Horizontal scroll pill rail inside `.container` | Centered wrap/row pill bar |
| **Services Detail Cards** | `1fr` stack, full-width dual CTAs (`>= 44px`) | `1fr` stack, full-width dual CTAs (`>= 44px`) | `2-col` (`repeat(2, 1fr)`, `gap: 24px`) |
| **8 AC Flip-Boxes** | `1fr` (`320px` h), tap-toggle `.is-flipped` | `1fr` (`320px` h), tap-toggle `.is-flipped` | `3×2 + 2×1` (`360px` h), hover & keyboard `push-left` |
| **AMC Tiers / KPI / Coverage** | `1fr` stack (`gap: 16px`) | `1fr` stack (`2×2` KPI acceptable if spacious) | `3-col` AMC / `4-col` KPI & Coverage |
| **Contact Split & Form** | `1fr` stack, `16px` inputs (no zoom), `48px` submit | `1fr` stack, `16px` inputs (no zoom), `48px` submit | `0.9fr / 1.1fr` split, `2-col` form fields |
| **Footer & INFINITE Badge** | `1fr` stack, `44px` links, stacked bottom bar + pill | `1fr` stack, `44px` links, stacked bottom bar + pill | `4-col` grid + inline bottom bar + `Crafted by INFINITE` pill |
| **Floating FABs** | `52×52px` Call + WhatsApp (`right: 14px; bottom: 16px`) | `52×52px` Call + WhatsApp (`right: 16px; bottom: 16px`) | `52×52px` Call + WhatsApp (`right: 16px; bottom: 16px`) |
| **Horizontal Overflow** | `scrollWidth <= 360` (`overflow-x: clip`) | `scrollWidth <= 412` (`overflow-x: clip`) | `scrollWidth <= 1440` (`overflow-x: clip`) |

---

## 6. Acceptance Checklist for Downstream Phases

- **Copywriter:** Deliver localized Sri Lankan copy per page matching these exact slots (`LKR` rates, `074 113 4881`, `info@businessbay.lk`, `Colombo`, `Western Province`, `Kandy`, `Galle`) without bloating `index.html` cards beyond 2 lines.
- **Frontend Dev:** Build `index.html`, `services.html`, `about.html`, and `contact.html` with identical header/drawer/footer/FAB shells, accurate `aria-current="page"`, `object-position: center 20%` on all human/uniform photos, `overflow-x: clip`, and `Crafted by INFINITE` pill badge (`https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge`) on all 4 pages.
- **QA Tester:** Verify `4 pages × 3 viewports (360×800, 412×915, 1440×900)` = 12 matrix checks with zero horizontal overflow, zero broken links/anchors, and verified touch/hover flip-box + form prefill behavior.
