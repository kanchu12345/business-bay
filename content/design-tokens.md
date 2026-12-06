# Business Bay Sri Lanka — UI/UX Design System & Component Specs

**Project:** Business Bay Sri Lanka Website Rebuild  
**Reference Architecture:** `toolhub.ae` (100% structural & interactive parity)  
**Target Viewports:** Desktop (`1440×900`), Android Standard (`412×915`), Android Compact (`360×800`)  
**Brand Guardrails:** `074 113 4881` (`tel:+94741134881`), `https://wa.me/94741134881`, `info@businessbay.lk`, Colombo / Western Province / Kandy / Galle, `LKR` (`Rs.`)

---

## 1. Color System (CSS Custom Properties)

Every surface, border, text state, and interactive control maps strictly to Business Bay's Navy / Cobalt / Silver / White palette with WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text/UI) contrast verified.

```css
:root {
  /* Core Brand Palette */
  --bb-navy-deep: #06142B;     /* Midnight Navy — primary dark sections, footer, flip-box back, primary headings */
  --bb-navy: #002048;          /* Brand Navy — elevated dark cards, navbar sticky, Who We Are card */
  --bb-cobalt: #004A99;        /* Royal Cobalt — primary CTAs, active borders, geometric frames, badges */
  --bb-cobalt-hover: #003875;  /* Deep Cobalt — CTA hover/active state */
  --bb-sky: #56B4F9;           /* Accent Sky — icons on dark, eyebrows, focus rings, INFINITE highlight */
  --bb-silver: #B8C2CC;        /* Metallic Silver — subtle borders, secondary text on dark, pattern dots */
  --bb-ice: #F4F7FA;           /* Ice Surface — alternating light section backgrounds (AMC, FAQ, Testimonials) */
  --bb-white: #FFFFFF;         /* Pure White — primary light background, card surfaces, text on dark */

  /* Semantic Text & Surface Tokens */
  --bb-text-primary: #06142B;  /* Headings & strong body on light (#FFFFFF / #F4F7FA) — 17.4:1 contrast */
  --bb-text-body: #334155;     /* Body copy on light surfaces — 9.8:1 contrast */
  --bb-text-muted: #526071;    /* Captions/meta on light surfaces — 6.1:1 contrast */
  --bb-text-on-dark: #E2E8F0;  /* Body copy on #06142B / #002048 — 13.5:1 contrast */
  --bb-border-light: #DCE3EB;  /* Card & accordion borders on light */
  --bb-border-dark: rgba(184, 194, 204, 0.24); /* Glass & card borders on navy */

  /* Functional / Channel Tokens */
  --bb-whatsapp: #25D366;      /* Floating WhatsApp FAB & WhatsApp CTA option */
  --bb-whatsapp-hover: #1EBE57;
  --bb-focus-ring: 0 0 0 3px rgba(86, 180, 249, 0.55);
}
```

### Contrast Verification Matrix

| Foreground | Background | Ratio | Usage |
| :--- | :--- | :--- | :--- |
| `#FFFFFF` | `#06142B` (Midnight Navy) | `17.4:1` | Hero H1, Footer headings, Flip-box back title |
| `#E2E8F0` | `#002048` (Brand Navy) | `11.8:1` | 4-Pillar card body, Who We Are card body |
| `#56B4F9` | `#06142B` (Midnight Navy) | `7.9:1` | Eyebrows, pillar icons, `INFINITE` badge accent |
| `#FFFFFF` | `#004A99` (Royal Cobalt) | `8.6:1` | Primary CTA buttons (`Book Now`, `Contact Us`) |
| `#06142B` | `#F4F7FA` (Ice Surface) | `16.2:1` | Section H2s, FAQ titles, AMC headings |
| `#334155` | `#FFFFFF` (Pure White) | `9.8:1` | 12-card service descriptions, body paragraphs |

---

## 2. Typography, Spacing, Elevation & Motion Tokens

```css
:root {
  /* Font Families */
  --font-heading: 'Plus Jakarta Sans', 'Poppins', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', 'Roboto', system-ui, -apple-system, sans-serif;

  /* Fluid Type Scale (360px -> 1440px) */
  --text-h1: clamp(2rem, 1.5rem + 2.2vw, 3.375rem);      /* 32px -> 54px */
  --text-h2: clamp(1.625rem, 1.3rem + 1.4vw, 2.5rem);    /* 26px -> 40px */
  --text-h3: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem); /* 18px -> 22px */
  --text-h4: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);    /* 16px -> 18px */
  --text-eyebrow: 0.8125rem;                             /* 13px uppercase, letter-spacing: 0.12em */
  --text-body: clamp(0.9375rem, 0.9rem + 0.2vw, 1rem);   /* 15px -> 16px */
  --text-sm: 0.875rem;                                   /* 14px */

  /* Container & Spacing */
  --container-max: 1140px;
  --gutter-desktop: 24px;
  --gutter-mobile: 16px;
  --section-py-desktop: 80px;
  --section-py-mobile: 52px;

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;

  /* Elevation Shadows */
  --shadow-card: 0 4px 16px rgba(6, 20, 43, 0.06);
  --shadow-card-hover: 0 16px 32px rgba(6, 20, 43, 0.14);
  --shadow-pillar: 0 24px 48px rgba(6, 20, 43, 0.28);
  --shadow-floating: 0 10px 25px rgba(6, 20, 43, 0.25);

  /* Z-Index Layers */
  --z-base: 1;
  --z-overlap: 10;       /* 4-pillar strip & Who We Are overlapping card */
  --z-header: 100;       /* Sticky navbar */
  --z-dropdown: 150;     /* Services 12-item dropdown */
  --z-drawer: 200;       /* Mobile navigation drawer */
  --z-modal: 300;        /* Quote / Booking modal */
  --z-fab: 999;          /* Floating WhatsApp & Scroll-to-Top */

  /* Motion & Easing */
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 200ms;
  --dur-base: 350ms;
  --dur-reveal: 600ms;
}
```

### Scroll-Reveal Animation Mapping (ToolHub Parity)
All scroll animations use `IntersectionObserver` (`threshold: 0.12`, `once: true`) animating **only** `transform` and `opacity` (GPU-composited):
- `fadeInLeft` -> `translate3d(-32px, 0, 0)` to `translate3d(0, 0, 0)` (`600ms var(--ease-out-expo)`)
- `fadeInRight` -> `translate3d(32px, 0, 0)` to `translate3d(0, 0, 0)` (`600ms var(--ease-out-expo)`)
- `fadeInDown` -> `translate3d(0, -28px, 0)` to `translate3d(0, 0, 0)` (4-pillar cards, staggered `0ms`, `80ms`, `160ms`, `240ms`)
- `fadeInUp` -> `translate3d(0, 28px, 0)` to `translate3d(0, 0, 0)` (CTA strip, flip-box rows)
- `zoomIn` -> `scale(0.94)` to `scale(1)` (Excellence banner)
- Staggered 12-card grid: `50ms`, `100ms`, `150ms`, `200ms` per column.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` forces `animation: none; transition: none; opacity: 1; transform: none;`.

---

## 3. Header, Top Bar & Hero Banner

### 3.1 Top Utility Bar & Sticky Navigation
- **Top Utility Bar:** Full-width `#06142B` strip (`min-height: 40px`, `border-bottom: 1px solid var(--bb-border-dark)`). Right-aligned on desktop, centered flex-wrap on mobile (`360px`–`767px`).
  - Items: Service Areas (`Colombo, Western Province, Kandy & Galle`), Email (`info@businessbay.lk`), Phone (`074 113 4881` -> `tel:+94741134881`).
  - Tap target on mobile: `min-height: 44px` for `tel:` and `mailto:` links.
- **Main Navbar:** `#FFFFFF` surface (or `#FFFFFF` with `box-shadow: 0 4px 20px rgba(6,20,43,0.08)` when scrolled), `min-height: 76px`.
  - **Left:** `assets/logo-navbar.png` (`max-height: 48px` desktop, `38px` mobile, `width: auto`).
  - **Right (Desktop `>= 1024px`):** Horizontal menu (`Home`, `About Us`, `Services` with 12-item `#FFFFFF` dropdown panel, `AMC`, `Contact Us`) + `Book Now` `#004A99` pill/rounded button (`min-height: 44px`).
  - **Mobile (`< 1024px`):** `44×44px` hamburger toggle opening a `#06142B` slide-in drawer with `48px` tall nav rows, expandable `Services` accordion, and `Call 074 113 4881` + `WhatsApp Us` buttons.

### 3.2 Hero Banner
- **Background Image:** `assets/images/hero-srilanka.jpg` (`object-fit: cover`, `object-position: center`).
- **Gradient Overlay:** `linear-gradient(135deg, rgba(6, 20, 43, 0.90) 0%, rgba(0, 32, 72, 0.78) 55%, rgba(0, 74, 153, 0.55) 100%)`.
- **Padding:** `padding: 7em 0 10em` on desktop (`>= 1024px`) to accommodate the `-7em` 4-pillar overlap; `padding: 3.5em 0 4.5em` on tablet; `padding: 3rem 0 3.5rem` on Android (`360px`–`767px`).
- **Content (`fadeInLeft`, max-width `680px`):**
  - Eyebrow pill: `rgba(86, 180, 249, 0.14)` bg, `1px solid rgba(86, 180, 249, 0.4)`, `#56B4F9` text.
  - `H1`: `#FFFFFF`, `var(--text-h1)`, `font-weight: 800`, `line-height: 1.12`.
  - Subtitle: `#E2E8F0`, `clamp(1rem, 1.2vw, 1.1875rem)`, `max-width: 560px`.
  - Primary CTA: `#004A99` bg, `#FFFFFF` text, `min-height: 48px`, `padding: 14px 28px`, `border-radius: var(--radius-sm)`, hover `#003875` + `translateY(-2px)`. Secondary CTA: `1px solid #B8C2CC` ghost button (`Call 074 113 4881`).

---

## 4. Core Section Specifications (ToolHub Parity)

### 4.1 Overlapping `-7em` 4-Pillar Highlight Strip
- **Positioning:**
  - **Desktop (`>= 1024px`):** `margin-top: -7em; position: relative; z-index: var(--z-overlap);`. 4 equal columns (`grid-template-columns: repeat(4, 1fr)`, `gap: 20px`).
  - **Tablet (`768px–1023px`):** `margin-top: -4em; grid-template-columns: repeat(2, 1fr); gap: 16px;`.
  - **Android (`360px–767px`):** `margin-top: 0` (or clean `-24px` overlap if hero bottom padding is `4.5rem`), `grid-template-columns: 1fr; gap: 14px;`. Zero negative horizontal margins.
- **Card Styling (Deep Navy/Cobalt Glass & Solid Hybrid):**
  - Background: `linear-gradient(160deg, rgba(0, 32, 72, 0.96) 0%, rgba(6, 20, 43, 0.98) 100%)` with `backdrop-filter: blur(12px)`.
  - Border: `1px solid rgba(184, 194, 204, 0.25)` + top accent `3px solid var(--bb-sky)` on hover.
  - Padding: `32px 24px` desktop, `24px 20px` mobile.
  - Shadow: `var(--shadow-pillar)`.
  - Content: `42×42px` `#56B4F9` SVG icon, `gap: 14px`, `#FFFFFF` `H3` (`18px`, `700`), `#E2E8F0` description (`14px`, `line-height: 1.55`).
  - Pillars: **On-Time Service**, **Affordable LKR Pricing**, **Quality 100%**, **Transparent Billing**.

### 4.2 "Who We Are" 2-Column Split with Geometric Cobalt/Silver Offset Frame
- **Layout:** `padding: var(--section-py-desktop) 0` on `#FFFFFF` background.
  - **Desktop (`>= 1024px`):** 2-column grid (`50%` / `50%` or `48%` / `52%` with slight overlap).
  - **Mobile (`< 1024px`):** Single column stack (`gap: 24px`), `0` overlap.
- **Left Column (`fadeInLeft`) — Framed Photo:**
  - Image: `assets/images/team-van-sl.jpg`.
  - Desktop dimensions: `height: 550px; width: 100%; object-fit: cover; border-radius: var(--radius-md);`.
  - Tablet (`768px–1023px`): `height: 400px`.
  - Android (`360px–767px`): `height: auto; aspect-ratio: 4 / 3; max-height: 320px;`.
  - **Geometric Cobalt/Silver Offset Frame:** Wrapper uses `padding: 3em 0 0 3em` on desktop (`padding: 16px 0 0 16px` on mobile) with a `::before` pseudo-element positioned at `top: 0; left: 0; width: 72%; height: 78%;` featuring a metallic silver dot-grid (`radial-gradient(#B8C2CC 1.5px, transparent 1.5px); background-size: 14px 14px`) framed by a `3px solid #004A99` geometric corner accent.
- **Right Column (`fadeInRight`) — Brand Card:**
  - Surface: `#002048` Brand Navy (`border-left: 4px solid #56B4F9`), `border-radius: var(--radius-md)`, `box-shadow: var(--shadow-pillar)`.
  - Desktop offset: `margin-top: 5em; margin-left: -3em; padding: 3.5em 3em; z-index: 2;` (cleanly overlaps the right edge of the photo on desktop without clipping).
  - Mobile (`< 1024px`): `margin: 0; padding: 28px 22px;`.
  - Content: `#56B4F9` `H6` eyebrow (*"Who We Are"*), `#FFFFFF` `H2`, `#E2E8F0` body paragraphs, `#004A99` `Contact Us` CTA (`min-height: 44px`).

### 4.3 12-Card Image-Top Maintenance Services Grid
- **Section Surface:** `#F4F7FA` Ice Surface.
- **Grid Breakpoints:**
  - **Desktop (`>= 1024px`):** `grid-template-columns: repeat(4, 1fr); gap: 24px;` (`4×3` grid = 12 cards).
  - **Tablet (`768px–1023px`):** `grid-template-columns: repeat(2, 1fr); gap: 20px;` (`2×6` grid).
  - **Android (`360px–767px`):** `grid-template-columns: 1fr; gap: 18px;` (`1` column stack, zero horizontal overflow).
- **Card Anatomy:**
  - Surface: `#FFFFFF`, `border: 1px solid var(--bb-border-light)`, `border-radius: var(--radius-md)`, `overflow: hidden`, `box-shadow: var(--shadow-card)`.
  - **Image Top:** `aspect-ratio: 16 / 10; height: 200px; width: 100%; object-fit: cover; display: block;` (`0px` top/side padding).
  - **Card Body:** `padding: 22px 20px 24px; display: flex; flex-direction: column; flex: 1;`.
  - Title: `#06142B`, uppercase `H3`, `font-size: 1.0625rem`, `font-weight: 700`.
  - Description: `#334155`, `font-size: 0.9375rem`, `line-height: 1.55`, `margin-bottom: 18px`.
  - Action: `Book Now` button (`margin-top: auto; min-height: 44px; width: 100%;` on mobile or `inline-flex` `padding: 10px 20px` on desktop), `#004A99` bg, `#FFFFFF` text.
  - **Hover Lift (Pointer devices):** `transform: translateY(-6px); box-shadow: var(--shadow-card-hover); border-color: var(--bb-cobalt);` (`transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s ease, border-color 0.3s ease`).
- **Local Asset Mapping for the 12 Cards:**
  - `ac-service.jpg` -> AC Service, Water Heaters, Solar Power (with distinct `object-position` framing)
  - `electrical-plumbing.jpg` -> Electrical, Plumbing, Data Cabling, Repairs
  - `srilanka-interior.jpg` -> Handyman, Carpentry, Masonry
  - `team-van-sl.jpg` -> Pest Control, Water Tank Cleaning

### 4.4 8 Interactive `push-left` Flip-Box Cards (AC & Technical Sub-Services)
- **Section Surface:** `#FFFFFF` Pure White.
- **Grid Structure (ToolHub `3×2` + `2×1` Parity):**
  - **Row 1 (6 cards):** `repeat(3, 1fr)` desktop (`>= 1024px`), `repeat(2, 1fr)` tablet, `1fr` Android (`360px`–`767px`).
  - **Row 2 (2 cards):** `repeat(2, 1fr)` desktop & tablet, `1fr` Android.
  - **Gap:** `24px` desktop, `16px` mobile.
- **Card Dimensions & Overflow:**
  - Height: `360px` desktop (`340px`–`380px` range), `320px` on Android (`360px`).
  - Container: `position: relative; overflow: hidden; border-radius: var(--radius-md); cursor: pointer;` (`role="button" tabindex="0" aria-expanded="false"`).
- **Front Layer (`.flip-front`):**
  - Full-bleed `<img>` (`object-fit: cover`, `width: 100%`, `height: 100%`) + dark navy gradient overlay: `linear-gradient(180deg, rgba(6, 20, 43, 0.12) 0%, rgba(6, 20, 43, 0.88) 100%)`.
  - Content pinned bottom-left (`justify-content: flex-end; padding: 28px;`): `#56B4F9` icon (`32px`), `#FFFFFF` `H3` (`20px`, `font-weight: 700`), and subtle `#B8C2CC` micro-cue (`Tap for details` on touch / `Hover for details` on desktop).
- **Back Layer (`.flip-back`):**
  - Background: `linear-gradient(155deg, #002048 0%, #06142B 100%)`, `border: 1px solid #004A99`, `padding: 28px`, vertically centered.
  - Content: `#56B4F9` `H3` title, `#E2E8F0` description, and outlined CTA button (`border: 2px solid #56B4F9; color: #FFFFFF; min-height: 44px; padding: 10px 22px;`, hover bg `#004A99`).
- **Exact `push-left` Animation & Android Touch Rules:**
  - `.flip-front` rests at `transform: translateX(0)`; `.flip-back` rests at `transform: translateX(100%)`.
  - Transition: `transform 0.45s var(--ease-out-expo)`.
  - **Desktop (`@media (hover: hover) and (pointer: fine)`):** `:hover` or `:focus-within` shifts `.flip-front` to `translateX(-100%)` and `.flip-back` to `translateX(0)`.
  - **Android / Touchscreens (`@media (hover: none)` + JS):** Disable `:hover` sticky traps; tapping anywhere on the card toggles `.is-flipped` (and sets `aria-expanded="true"`), sliding `.flip-front` left and revealing `.flip-back` with a `44×44px` close/back button or tap-again toggle.

### 4.5 Remaining ToolHub Parity Sections

| Section | Layout & Breakpoints | Colors & Asset Spec |
| :--- | :--- | :--- |
| **Comprehensive Solutions CTA Strip** | `50/50` split (`padding: 48px 0`), stacks centered on mobile (`< 768px`) | `linear-gradient(135deg, #06142B 0%, #004A99 100%)`, `#FFFFFF` `H2`, `#FFFFFF` button with `#06142B` text (`min-height: 48px`) |
| **AC Service Showcase Split** | `50/50` split (`gap: 40px`), stacks on mobile | Left: `#004A99` eyebrow, `#06142B` `H2`, `#334155` copy, `Call Us Today!` (`tel:+94741134881`). Right: `assets/images/ac-service.jpg` (`aspect-ratio: 16/10`, `rounded-md`) |
| **AMC 2-Column Split** | `#F4F7FA` bg, `padding: 80px 0` (`52px` mobile), `50/50` split (`fadeInLeft` / `fadeInRight`) + bottom CTA | `#004A99` `H6` eyebrow, `#06142B` `H2`, `#334155` copy + transparent `LKR` AMC tier callout & `Contact Us` button (`min-height: 48px`) |
| **Excellence in Every Detail Banner** | Centered `max-width: 720px`, `padding: 96px 16px` (`64px 16px` mobile), `zoomIn` entrance | Background `assets/images/srilanka-interior.jpg` with `rgba(244, 247, 250, 0.88)` (or `#06142B` `0.85` dark scrim) so `#06142B` / `#FFFFFF` text maintains `> 10:1` contrast |
| **6-Point Why Choose Us** | Centered `H2` + `2-column` checklist (`1-col` on mobile `<= 767px`), `gap: 16px 32px` | `#FFFFFF` section, `#004A99` / `#56B4F9` check icon badges (`28×28px`), `#06142B` bold item titles + `#334155` short descriptions |
| **Testimonials Carousel** | `50/50` split (`Happy Customers` left, Swiper/carousel card right) on `#F4F7FA` | `#FFFFFF` quote card (`border-left: 4px solid #004A99`, `shadow-card`), `#06142B` quote text, `44×44px` prev/next chevron buttons, `#B8C2CC` / `#004A99` pagination dots |
| **FAQ Accordion** | Centered `max-width: 880px` on `#FFFFFF` | `#F4F7FA` closed header (`min-height: 52px`, `border: 1px solid #DCE3EB`), `#002048` active header (`#FFFFFF` text, `#56B4F9` `-` icon), smooth `max-height` / `grid-template-rows: 0fr -> 1fr` transition |
| **4-Column Footer** | `#06142B` Midnight Navy, `padding: 72px 0 32px`. `4` cols (`25%`) desktop -> `2×2` tablet -> `1` col mobile | Col 1: `assets/logo-footer.png` + bio. Col 2: `Company`. Col 3: `Services`. Col 4: `Head Office` (Colombo, Western Province, Kandy, Galle; `info@businessbay.lk`; `074 113 4881`). Bottom bar: Copyright + `44×44px` social icons + `Crafted by INFINITE` pill |
| **Floating WhatsApp FAB** | `position: fixed; bottom: 16px; right: 16px; z-index: 999;` | `52×52px` circle (`#25D366`), `#FFFFFF` WhatsApp SVG, `scale(0)->scale(1)` entry (`0.4s`), links to `https://wa.me/94741134881` |

### 4.6 `Crafted by INFINITE` Footer Pill Badge Spec
- **Target URL:** `https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge` (`target="_blank" rel="noopener noreferrer"`).
- **Visual Spec:**
  - `display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 6px 14px; border-radius: 9999px;` (outer clickable hit-area `min-height: 44px` via vertical padding/wrapper on mobile).
  - Background: `rgba(255, 255, 255, 0.06)` on `#06142B` footer; Border: `1px solid rgba(184, 194, 204, 0.35)`.
  - Typography: `font-size: 0.8125rem; font-weight: 500; color: #E2E8F0;` with `INFINITE` styled in `font-weight: 700; color: #56B4F9; letter-spacing: 0.06em;`.
  - Hover: `background: rgba(0, 74, 153, 0.45); border-color: #56B4F9; transform: translateY(-1px);`.

---

## 5. Strict Android & Mobile Responsiveness Rules (`360×800`, `412×915`)

1. **Zero Horizontal Overflow (`overflow-x: clip`):**
   - Apply `overflow-x: clip;` on `html`, `body`, and every animated section (`.hero`, `.pillars-section`, `.who-we-are`, `.services-section`, `.flip-section`, `.amc-section`, `.site-footer`).
   - *Why `clip` over `hidden`:* `overflow-x: clip` prevents horizontal scrollbars from `fadeInLeft` / `fadeInRight` off-screen transforms **without** breaking `position: sticky` on the navbar.
   - Verify `document.documentElement.scrollWidth <= window.innerWidth` across `360×800`, `412×915`, and `1440×900`.
2. **Touch-Friendly Tap Targets (`>= 44×44px`):**
   - All buttons, navbar links, mobile drawer items, FAQ accordion headers, testimonial prev/next arrows, flip-box cards, footer links, and the floating WhatsApp FAB must have a minimum clickable area of `44×44px`.
   - Maintain at least `8px` vertical/horizontal spacing between adjacent tap targets on `360px` viewports.
3. **Flip-Box Tap Toggle on Touchscreens:**
   - Wrap hover flip rules in `@media (hover: hover) and (pointer: fine)` so Android Chrome never traps `:hover` states.
   - Bind click/tap and `Enter`/`Space` keyboard handlers to toggle `.is-flipped` on `.flip-card`, updating `aria-expanded` for screen readers.
4. **Fluid Media & Aspect-Ratio CLS Prevention:**
   - All `<img>` elements use `max-width: 100%; height: auto;` or explicit `aspect-ratio` containers (`16/10` on service cards, `4/3` on mobile Who We Are photo).
   - Above-the-fold hero & navbar logo load eagerly; all below-the-fold photos (`ac-service.jpg`, `electrical-plumbing.jpg`, `team-van-sl.jpg`, `srilanka-interior.jpg`) use `loading="lazy"` and `decoding="async"`.
