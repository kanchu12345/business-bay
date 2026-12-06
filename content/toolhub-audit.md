# ToolHub (`https://toolhub.ae/`) — Thorough Website & UX Audit

**Audit Scope:** Inspected `https://toolhub.ae/` (Homepage, Elementor post `220`), `https://toolhub.ae/services/` (post `475`), `https://toolhub.ae/ac-repair-services-dubai/` (post `1595`), and `https://toolhub.ae/about-us/`, plus global header (`359`), footer (`372`), and global kit (`1589`) stylesheets. All third-party injected spam links were ignored.

**Tech Stack & Global Design System:**
- **CMS / Builder:** WordPress + Astra Theme (`4.13.6`) + Elementor (`4.1.4`) + Elementor Pro (`3.20.0`) + ElementsKit Lite (`3.7.9`) + Royal Elementor Addons (`1.7.1047`) + Click to Chat for WhatsApp (`4.41`).
- **Container Width:** `1140px` boxed (`--container-max-width: 1140px`; tablet `1024px`, mobile `767px`).
- **Global Palette (`post-1589.css`):**
  - Primary: `#6EC1E4` | Secondary: `#54595F` | Text: `#7A7A7A` | Accent: `#61CE70`
  - CTA / Button Red: `#EE1111` (with `#FF0000` accents on subtitles/flip-box borders)
  - Dark Card / Slate: `#5E5C5C` (4-pillar cards), `#2A3F51` (hero overlay gradient start)
  - WhatsApp Green: `#25D366`
- **Fonts:** `Roboto` (Primary 600, Text 400, Accent 500), `Roboto Slab` (Secondary 400), `Poppins`, `Cairo` (flip-box buttons), `Muli` (subtitles).

---

## 1. Exact Top-to-Bottom Section Breakdown

> **Structural Note:** On the homepage (`/`), several template sections (AC showcase, 8 AC flip-box cards, Testimonials, FAQ, Blog, Contact Form) are present in the DOM with Elementor's responsive hide classes (`elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`) and are actively displayed on dedicated subpages (`/ac-repair-services-dubai/` and `/services/`). Both the live homepage flow and the active subpage sections are documented below.

### 1.1 Header & Top Bar (`header#masthead`, Template `359`)
1. **Top Utility Bar (`section.elementor-element-128aee86`):**
   - Full-width boxed strip, right-aligned inline icon list (`elementor-align-end`, centered on mobile `elementor-mobile-align-center`).
   - 3 items with FontAwesome SVGs:
     - `Find location!` (`fa-map-marker-alt` -> Google Maps link)
     - `contact@toolhub.ae` (`fa-envelope` -> `mailto:contact@toolhub.ae`)
     - `+971 555 088 628` (`tel:+971555088628`)
2. **Main Navigation Bar (`section.elementor-element-640000fe` / inner `7659f30a`):**
   - Vertically centered (`elementor-section-content-middle`), 2 active columns (3rd column hidden).
   - **Left Column (`33%`):** Brand logo (`cropped-cropped-web-long-logo-2-1.png`, `419×123`).
   - **Right Column (`33%`, right-aligned):** Horizontal `nav-menu` (`Home`, `About Us`, `Services` with 12-item dropdown, `Contact Us`). Collapses to hamburger (`fa-bars`) on tablet/mobile (`elementor-nav-menu--dropdown-tablet`).
   - **Services Dropdown Items (12):** AC Service (`/ac-repair-services-dubai/`), Plumbing Services (`/plumbing-service-dubai/`), Electrical Services (`/electrical-services-dubai/`), Handyman Services, Water Tank Cleaning, Carpentry Services, Masonry Services, Pest Control Services, Repairs Services, Water Heaters Services, Solar Power, Data Cabling.

### 1.2 Hero Banner (`section.elementor-element-5b6ff473` on `/`)
- **Background:** Full-bleed cover photo (`220804.jpg`) with a diagonal gradient overlay (`linear-gradient(135deg, #2A3F51CC 0%, #E74C3C2B 100%)`).
- **Spacing:** `padding: 7em 0em 10em 0em` (desktop), `3em 0em 7em 0em` (tablet/mobile) to leave room for the overlapping 4-pillar strip below.
- **Content (`column.elementor-element-20d13317`, `fadeInLeft`):**
  - `H1`: *"Expert Solutions for Every Home Need"*
  - Subtitle text: *"Reliable, affordable, and professional services for a comfortable living space."*
  - Primary CTA Button (`elementor-size-lg`, `#EE1111`): *"Book Now"* -> `/contact-us/`.

### 1.3 4-Pillar Highlight Strip (`section.elementor-element-33bd561a` / inner `f810897` on `/`)
- **Overlap Layout:** Parent column (`217c723f`) uses negative top margin `margin: -7em 0em 0em 0em` so the 4 cards float over the bottom edge of the hero banner.
- **Grid:** 4 equal columns (`elementor-col-25` on desktop, `50%` 2×2 on tablet), `10px` margin per card, `padding: 3em`, dark slate background `#5E5C5C`, deep drop shadow (`0px 30px 60px 0px rgba(0, 0, 0, 0.1)`).
- **Cards (`icon-box.default`, `fadeInDown`, icon size `42px`, `gap: 15px`):**
  1. **On-Time Service** — *"Prompt and punctual, ensuring your needs are met without delays."*
  2. **Affordable Pricing** — *"Quality services at competitive rates, providing exceptional value."*
  3. **Quality 100%** — *"Committed to excellence, delivering top-notch services every time."*
  4. **Transparent Billing** — *"Clear, upfront pricing with no hidden costs or surprises."*

### 1.4 Why Choose Us / About Section (`section.elementor-element-3d8e7836` on `/` + `/about-us/`)
- **Homepage "Who we are" Split (`3d8e7836`):**
  - **Left Column (`50%`, `fadeInLeft`):** Square photo (`19395.jpg`, `2000×2000`, rendered `height: 550px`, `object-fit: cover`) offset by `padding: 3em 0em 0em 3em` over a top-left decorative dot/grid pattern (`pattern_small.png`, `125px auto`).
  - **Right Column (`55%` on desktop, `fadeInRight`):** Solid `#7A7A7A` card offset downward (`margin-top: 5em`, `padding: 4em`) containing:
    - `H6` eyebrow: *"Who we are"*
    - `H2`: *"Dedicated Professionals Committed to Your Satisfaction"*
    - 2 body paragraphs describing Tool Hub Dubai.
    - CTA Button (`elementor-size-md`): *"Contact Us"* -> `/contact-us/`.
- **Dedicated `/about-us/` Page:** Expands with `H1` *"Your Trusted Partner in Quality Service"*, *"Tool Hub - Who We Are"*, and 4 pillar blocks: *Our Aim*, *Our Vision*, *Our Mission*, *Our Promise*.
- **AC Page "Why Choose Toolhub for AC Services?" (`section.elementor-element-3b6bc68` on `/ac-repair-services-dubai/`):**
  - Centered `H2` heading + 2-column (`50/50`) checklist (`icon-list` with `fa-check` icons) covering 6 numbered reasons: *1. Expert Technicians*, *2. Prompt and Reliable Service*, *3. Comprehensive Solutions*, *4. Transparent Pricing*, *5. Customer-Centric Approach*, *6. Trusted Reputation*.

### 1.5 Comprehensive Solutions CTA Strip (`section.elementor-element-5e1cf401` / inner `54392ad2` on `/`)
- **Layout:** Gradient background with subtle `bg_header.png` overlay (`opacity: 0.2`), `padding: 2em`, `fadeInUp`.
- **2-Column Split (`50/50`, vertically centered):**
  - Left: `H2` *"Comprehensive Solutions for Every Technical Need"*
  - Right: Right-aligned button (`Learn more` -> `/services`).

### 1.6 AC Service Showcase + 7 AC Sub-Service Cards & Residential/Commercial (`0bd5ecf` hidden on `/`; live on `/ac-repair-services-dubai/`)
1. **AC Service Showcase Split (`section.elementor-element-c03c7da` on `/ac-repair-services-dubai/`, `62ada25` on `/`):**
   - **Left Column (`50%`):** ElementsKit heading (`H4` red uppercase eyebrow *"AC Service"*, `H2` *"Air Conditioner Service in UAE and Surrounding Areas"*), descriptive paragraph, and `elementor-size-lg` CTA button (*"Call us today!"*).
   - **Right Column (`50%`):** Feature photo (`d036e870-162e-4147-a144-923f0e6b0404.jpg`).
2. **8 AC Service Flip-Box Cards (`section.elementor-element-050c231` on `/ac-repair-services-dubai/`, `0bd5ecf` on `/`):**
   - Heading: *"Our AC Services in UAE"*.
   - Container animates with `fadeInUp`.
   - **Row 1 (`cc58391`, 3 columns × 2 stacked cards = 6 cards):**
     1. *AC Installation* (`fa-qrcode`)
     2. *AC Gas Refill/Leak Detection* (`fa-rss-square`)
     3. *AC Repair and Troubleshooting* (`fa-meh`)
     4. *AC Duct Cleaning* (`fa-microchip`, bg: `AC-Duct-Cleaning.jpg`)
     5. *AC Maintenance and Cleaning* (`fa-record-vinyl`)
     6. *AC Parts Replacement* (`fa-star-of-life`)
   - **Row 2 (`d3f6a45`, 2 columns `50/50` = 2 cards):**
     7. *Emergency AC Services* (`fa-sort-amount-down`) — 7th AC sub-service card
     8. *Residential and Commercial Services* (`fa-plus-circle`) — dedicated Residential & Commercial card
3. **Additional AC Page Sections (`/ac-repair-services-dubai/`):**
   - *SIGNS YOU NEED AN AC SERVICE* (`5ace4625`, light `#7A7A7A14` bg, checklist)
   - *Benefits of Regular AC Maintenance* (`bd5b1e3`, 4 ElementsKit icon boxes: Efficiency, Extended Lifespan, Prevents Costly Repairs, Better Air Quality)
   - *Common AC Problems We Solve* (`29cdb81`, 2-column `fa-arrow-right` icon list + centered *Contact Us* button)
   - *AC Repair vs AC Replacement* (`7523be0`, 2-column gradient comparison with numbered `01`–`03` lists)

### 1.7 Annual Maintenance Contracts (`section.elementor-element-2621a14` on `/`)
- **Layout:** `padding: 5em 0em` on desktop.
- **Top 2-Column Split (`50/50`):**
  - Left (`fadeInLeft`): `H6` *"Annual Maintenance Contracts"*, `H2` *"Reliable Care, Year-Round Peace of Mind"*.
  - Right (`fadeInRight`): Descriptive paragraph explaining AMC priority service.
- **Bottom Action:** `Contact Us` button (`elementor-size-md`) -> `/contact-us/`.

### 1.8 Additional Maintenance Services Grid (`section.elementor-element-6581ac65` on `/services/`)
- **Section Header:** `H2` *"Complete Solutions for Your Every Need"*, `H2` *"Our Services"*, intro paragraph, and `H2` summary statement (with staggered `fadeIn` at `50ms`, `100ms`, `150ms`).
- **Grid Layout:** 4 rows of 3 equal columns (`elementor-col-33` × 3), `12` image-top service cards total. White card background (`#ffffff`), `20px` outer margin (`15px` tablet, `0 0 20px` mobile), `0px` inner padding, subtle hover shadow (`0px 4px 8px 0px rgba(0,0,0,0.1)`).
- **12 Service Cards (Top-to-Bottom, Left-to-Right):**
  - **Row 1 (`7cf68529`):** `AC SERVICE`, `HANDYMAN`, `PLUMBING`
  - **Row 2 (`65bd9fe`):** `CARPENTRY`, `ELECTRICAL`, `MASONRY`
  - **Row 3 (`949dcea`):** `PEST CONTROL`, `REPAIRS`, `WATER HEATERS`
  - **Row 4 (`5cbd765`):** `WATER TANKS`, `SOLAR POWER`, `DATA CABLING`
  - *(Note: "Painting" is not present as a service card on `toolhub.ae`.)*
- **Card Anatomy:** Top thumbnail image (`elementor/thumbs/*.jpg`) -> `H2` uppercase title -> description paragraph -> `Book Now` small button (`elementor-size-sm`, links to `https://wa.me/971555088628`).

### 1.9 Testimonials (`section.elementor-element-e25c95a` on `/ac-repair-services-dubai/`, `04df976` hidden on `/`)
- **Layout:** 2-column `50/50` split.
  - Left Column: `H2` *"Happy customers"*.
  - Right Column: Elementor Pro `testimonial-carousel.default` (`swiper-container`, `slides_per_view: 1`, `autoplay: yes`, `autoplay_speed: 5000`, `speed: 500`, `loop: yes`, `pause_on_hover: yes`, prev/next chevron arrows + pagination bullets).
  - Live AC page features 4 customer quotes (*Omar*, *Fatima*, *Ahmed*, *Layla*).

### 1.10 FAQ (`section.elementor-element-1d394e8` on `/ac-repair-services-dubai/`, `5dfe650` hidden on `/`)
- **Heading:** ElementsKit `H2` *"Frequently Asked Questions"*.
- **Widget:** Royal Elementor Addons `wpr-advanced-accordion.default` (`wpr-advanced-accordion-icon-side-box`, `active_item: 1` open by default).
- **Interaction:** `fa-plus` / `fa-minus` toggle buttons. Contains 10 AC maintenance & pricing FAQs (e.g., AED 100–400 servicing cost, 6-month frequency, water leakage, repair vs replacement).

### 1.11 Excellence in Every Detail Banner (`section.elementor-element-46b9d978` on `/`)
- **Layout:** Centered narrow container (`max-width: 720px`), `padding: 7em 0em`, background photo (`34076.jpg`) at `opacity: 0.4`.
- **Content (`column.elementor-element-12fe329a`, `zoomIn`):**
  - `H2` (`#0D0000`, centered): *"Excellence in Every Detail, Guaranteed Quality"*
  - Centered paragraph reinforcing quality standards.

### 1.12 Footer (`footer#colophon`, Template `372`)
- **Background:** `1377599.jpg` overlay (`section.elementor-element-61bc503f`, `padding-top: 5em`), plus decorative `bg_footer.png` banner (`35bffd6f`).
- **4-Column Grid (`section.elementor-element-7e4fe550`, `25%` each):**
  1. **Brand:** Small logo thumbnail + company bio paragraph.
  2. **Company (`H4`):** `About Us`, `Article & News`, `Contact Us`, `FAQ`, `Testimonials`.
  3. **Services (`H4`):** `AC Service`, `Handyman Services`, `Water tank cleaning`, `Plumbing Services`, `Electrical Services`, `Carpentry Services`, `Sitemap`.
  4. **Head office (`H4`):** `608-6, Elite Business Center, Al Barsha 1, Dubai, UAE`, `contact@toolhub.ae`, `+971-555088628`, `+971-42271022`.
- **Bottom Copyright Bar (`section.elementor-element-3fb6e9bb`, `50/50`):**
  - Left: *"Copyright © 2025 ToolHub, All rights reserved. Page designed by Attystick"*
  - Right: Square social icons (`facebook-f`, `instagram`) with `elementor-animation-pop`.
- **Scroll-to-Top:** Astra built-in floating arrow button (`ast-arrow-svg`).

### 1.13 Floating WhatsApp (`#ht-ctc-chat` via Click to Chat plugin)
- **Positioning:** `position: fixed; bottom: 15px; right: 15px; z-index: 99999999; cursor: pointer;` (both desktop & mobile).
- **Visuals:** `50×50px` circular WhatsApp SVG icon + hover pill label *"WhatsApp us"* (`background-color: #25D366; color: #ffffff; border-radius: 10px; font-size: 15px; padding: 0 16px`).
- **Target:** Opens `971555088628` in `_blank` with GA/GTM/FB Pixel click-to-chat tracking.

---

## 2. Exact Animation Inventory

| Element / Section | Trigger / Type | Exact Class / Setting | Timing & Behavior |
| :--- | :--- | :--- | :--- |
| **Hero Content (`20d13317`)** | Scroll / Entrance | `fadeInLeft` (`elementor-invisible`) | Slides in from left on viewport entry |
| **4-Pillar Cards (`627cb7b8`, `6a4f26eb`, `6e1d81eb`, `1cf58d8`)** | Scroll / Entrance | `fadeInDown` (`elementor-invisible`) | Drops down into overlapping hero position |
| **Who We Are Image (`367575ac`)** | Scroll / Entrance | `_animation: "fadeInLeft"` | Slides in from left |
| **Who We Are Text Card (`6375408c`)** | Scroll / Entrance | `animation: "fadeInRight"` | Slides in from right |
| **Comprehensive Solutions CTA (`54392ad2`)** | Scroll / Entrance | `animation: "fadeInUp"` | Slides up |
| **AMC Left / Right Columns (`66b6369d` / `28c973de`)** | Scroll / Entrance | `fadeInLeft` / `fadeInRight` | Opposing horizontal entrance |
| **Excellence Banner (`12fe329a`)** | Scroll / Entrance | `animation: "zoomIn"` | Scales up into view |
| **Services Page Headings (`1730572d`, `20a0ea87`, `6854d3b0`)** | Scroll / Entrance | `_animation: "fadeIn"` | Staggered delays: `50ms`, `100ms`, `150ms` |
| **Services Page 12 Cards (`/services/`)** | Scroll / Entrance | `animation: "fadeIn"` | Column-staggered delays: `100ms`, `200ms`, `300ms` per row |
| **Services Page Cards Hover** | Hover | `.elementor-element-*:hover > .elementor-element-populated` | `transition: background 0.3s, border 0.3s, border-radius 0.3s, box-shadow 0.3s` -> `box-shadow: 0px 4px 8px 0px rgba(0,0,0,0.1)` |
| **8 AC Sub-Service Flip Boxes** | Hover | `elementor-flip-box--effect-push` + `elementor-flip-box--direction-left` | Front photo layer pushes left to reveal `#000000` back layer with description & `#FF0000` bordered CTA button |
| **AC Flip-Box Rows (`cc58391`, `d3f6a45`)** | Scroll / Entrance | `animation: "fadeInUp"` | Row-level slide-up |
| **Contact Section Icon & Heading (`68fce7e`, `152aec6`)** | Scroll / Entrance | `_animation: "fadeInUp"` | Slides up |
| **Testimonial Carousel (`fd9b632`)** | Autoplay / Swipe | Swiper (`speed: 500`, `autoplay_speed: 5000`, `loop: yes`) | `500ms` slide transition, pauses on hover/interaction |
| **FAQ Accordion (`4be3b79`)** | Click | `wpr-advanced-accordion` (`active_item: 1`) | Smooth expand/collapse with `+`/`-` icon swap |
| **Footer Social Icons (`66dfa815`)** | Hover | `elementor-animation-pop` | Scale pop on hover + icon fill transition (`0.3s`) |
| **Floating WhatsApp (`#ht-ctc-chat`)** | Page Load / Entry | `ht_ctc_entry_animation` + `ht_ctc_an_entry_corner` | `@keyframes ht_ctc_anim_corner` (`scale(0)` -> `scale(1)`, `opacity: 0` -> `1`) over `0.4s cubic-bezier(0.25, 1, 0.5, 1)` from `bottom right`. Steady-state `ani: "no-animation"` (no continuous pulse). |

---

## 3. Image & Card Layout Inventory

| Layout Pattern | Where Used | Dimensions / Aspect Ratio | Styling & Placement Details |
| :--- | :--- | :--- | :--- |
| **Full-Bleed Hero with Gradient Overlay** | Homepage Hero (`5b6ff473`), Services Hero (`7005cc03`) | Full viewport width, `cover` | `220804.jpg` with `135deg` `#2A3F51CC` -> `#E74C3C2B` overlay; `7em` top / `10em` bottom padding |
| **Pattern-Framed Feature Image (2-Col Split)** | Homepage "Who we are" (`3d8e7836`) | Source `2000×2000` (`1:1`), rendered `550px` height (desktop), `400px` (tablet), `200px` (mobile), `object-fit: cover` | `padding: 3em 0 0 3em` exposes `pattern_small.png` (`125px` wide) at top-left behind image; paired with `#7A7A7A` overlapping text card (`margin-top: 5em`) |
| **4-Column Overlapping Icon Cards** | Homepage 4-Pillar Strip (`f810897`) | `25%` width × 4 (desktop), `50%` × 2 (tablet) | `-7em` top margin overlap; `#5E5C5C` bg; `42px` icon stacked above `H4` + description (`gap: 15px`); `0px 30px 60px rgba(0,0,0,0.1)` shadow |
| **3-Column Image-Top Service Cards (4×3 Grid)** | `/services/` (`6581ac65`, 12 cards) | `33.33%` width × 3; Elementor cropped thumbnails (`elementor/thumbs/*.jpg`) | Image flush at top (`0px` column padding), followed by `H2`, paragraph, and `Book Now` WhatsApp button; `#ffffff` bg, hover `box-shadow: 0 4px 8px rgba(0,0,0,0.1)` |
| **3×2 + 2×1 Interactive Flip-Box Cards** | `/ac-repair-services-dubai/` (`050c231`, 8 cards) | Fixed `height: 380px`; `33.33%` width (top 6) & `50%` width (bottom 2) | **Front:** `cover` photo (e.g. `AC-Duct-Cleaning.jpg`) + `#0000006B` dark overlay, bottom-left aligned (`justify-content: flex-end`, `padding: 2em`). **Back:** `#000000` bg, title + description + `2px solid #FF0000` outlined button |
| **2-Column Text + Photo Split** | AC Service Showcase (`c03c7da`) | `50/50` split | Left: red eyebrow + `H2` + copy + CTA; Right: `d036e870-162e-4147-a144-923f0e6b0404.jpg` |
| **2-Column Comparison / Checklist Cards** | AC Problems (`29cdb81`), AC Repair vs Replacement (`7523be0`) | `50/50` split | Arrow/check icon lists or numbered `01`–`03` lists inside gradient/light containers |
| **Centered Subtle-Photo Banner** | Homepage Excellence (`46b9d978`) | Max `720px` content width | `34076.jpg` at `0.4` opacity behind centered `H2` + body text |
