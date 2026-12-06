# Business Bay Sri Lanka — 4-Page Multi-Page Architecture Roadmap

**Project:** Business Bay Sri Lanka — True 4-Page Website Conversion (`index.html`, `services.html`, `about.html`, `contact.html`)  
**Workspace:** `H:\web developments\repair\`  
**Benchmark Architecture:** `https://toolhub.ae/` (Multi-Page Architecture & Section Parity)  
**Repository:** `kanchu12345/business-bay`  
**Owner:** Project Manager — Business Bay Sri Lanka  

---

## 1. Non-Negotiable Guardrails & Brand Standards

Every agent must strictly enforce these requirements across all 4 HTML pages, shared stylesheets, scripts, copy files, and image assets:

| Guardrail | Mandatory Specification |
| :--- | :--- |
| **Pages to Deliver** | `index.html` (Home), `services.html` (Services & AMC), `about.html` (About Us), `contact.html` (Contact & Booking) |
| **Brand Colour Palette** | `#06142B` (Midnight Navy), `#002048` (Brand Navy), `#004A99` (Royal Cobalt), `#56B4F9` (Accent Sky), `#B8C2CC` (Metallic Silver), `#FFFFFF` (Pure White). **DO NOT change or introduce off-brand colours.** |
| **Phone & Click-to-Call** | `074 113 4881` (`tel:+94741134881`) |
| **WhatsApp Channel** | `https://wa.me/94741134881` (with contextual page/service prefill support) |
| **Email Address** | `info@businessbay.lk` (`mailto:info@businessbay.lk`) |
| **Service Locations** | Colombo, Western Province, Kandy, Galle (and islandwide commercial support) |
| **Pricing Currency** | Sri Lankan Rupees (`LKR` / `Rs.`) — zero AED, USD, or UAE references |
| **Photorealistic Natural Staff Images** | Preserve `toolhub.ae` scenes, framing, and technician poses; **replace foreign faces with natural Sri Lankan faces**, and **replace artificial giant pasted t-shirt text with a natural, realistic small embroidered chest logo / subtle fabric-folded Business Bay polo branding** (`#002048` / `#06142B` navy or cobalt polo uniforms with crisp left-chest crest). |
| **Footer Agency Credit** | `Crafted by INFINITE` pill badge linking to `https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge` present and identical on **all 4 pages** |
| **QA Target Viewports** | `360×800` (Android Compact), `412×915` (Android Standard), `1440×900` (Desktop) across **all 4 pages + inter-page navigation** |

---

## 2. Multi-Page Architecture & Inter-Page Routing Map

| Page | Primary Purpose (`toolhub.ae` Parity) | Core Sections & Components | Primary CTAs & Destinations |
| :--- | :--- | :--- | :--- |
| **`index.html`** | Conversion landing page & hub | Top bar + Sticky Navbar (active: `Home`), Full-bleed Hero, `-7em` Overlapping 4-Pillar Strip, Pattern-Framed "Who We Are" preview, 4×3 Service Grid (12 cards linking to `services.html#<slug>`), 8 AC Flip-Boxes (`4×2`), AMC Split preview (linking to `services.html#amc`), Excellence Banner, 4-Column Footer + `Crafted by INFINITE` | `Explore Services` → `services.html`, `About Us` → `about.html`, `Book Now` / `Get a Quote` → `contact.html` |
| **`services.html`** | Comprehensive service catalog & AMC packages | Sticky Navbar (active: `Services`), Page Hero Banner + Breadcrumb (`Home / Services`), Interactive Category Filter / Anchor Jump Bar, Detailed 12-Service Breakdown (with LKR starting rates & scope bullets), 8 AC Services Showcase, Residential & Commercial AMC Tiers (LKR), Process / SLA Strip, CTA Banner, 4-Column Footer + `Crafted by INFINITE` | `Book This Service` → `contact.html?service=<slug>`, WhatsApp pre-filled quote, `tel:+94741134881` |
| **`about.html`** | Brand authority, Sri Lankan team & standards | Sticky Navbar (active: `About Us`), Page Hero Banner + Breadcrumb (`Home / About Us`), Company Story & Mission (Pattern-Framed Sri Lankan team photo), Key Metrics / SLA Counters, Why Business Bay (4 Pillars expanded), Sri Lankan Coverage Map/Zones (Colombo, Western Province, Kandy, Galle), Safety & Quality Standards, CTA Banner, 4-Column Footer + `Crafted by INFINITE` | `View All Services` → `services.html`, `Contact Our Team` → `contact.html` |
| **`contact.html`** | Lead capture, emergency dispatch & locations | Sticky Navbar (active: `Contact`), Page Hero Banner + Breadcrumb (`Home / Contact`), Split Layout (Left: Direct Sri Lanka Channels — `074 113 4881`, WhatsApp, `info@businessbay.lk`, Colombo HQ & service hours; Right: Full Quote/Booking Form with service dropdown & area selector), Service Coverage Grid (Colombo, Western Province, Kandy, Galle), FAQ Accordion, 4-Column Footer + `Crafted by INFINITE` | Form submit (`info@businessbay.lk`), `tel:+94741134881`, `https://wa.me/94741134881` |

---

## 3. Role-by-Role Tasks, Deliverables & Acceptance Criteria

### Phase 1: Multi-Page Benchmark Audit
**Role:** **Web Researcher**  
**Dependencies:** None (Kickoff)

- **Tasks:**
  1. Crawl and document the exact multi-page structure of `https://toolhub.ae/` across Home, Services (and service detail patterns), About Us, and Contact Us pages.
  2. Map every `toolhub.ae` navigation item, sub-hero breadcrumb header, content block, icon/photo slot, CTA pattern, and footer structure into a 4-page blueprint for Business Bay Sri Lanka.
  3. Audit all existing assets in `H:\web developments\repair\assets\toolhub-ref\` and `H:\web developments\repair\assets\images\branded\` to flag every image containing:
     - Foreign / non-Sri Lankan faces requiring replacement with **natural Sri Lankan faces**.
     - Oversized, flat, or artificially pasted t-shirt text requiring replacement with **realistic small embroidered left-chest Business Bay polo branding**.
     - Missing sub-page visuals (e.g., `services.html`, `about.html`, `contact.html` page-header banners and team/office scenes).
  4. Verify all service categories, Sri Lankan districts/cities (Colombo, Western Province, Kandy, Galle), and realistic `LKR` price ranges for technical & facility maintenance services.
- **Deliverables:**
  - `content/multipage-audit.md` (Page-by-page structural parity blueprint + full image audit & replacement checklist).
- **Acceptance Criteria:**
  - All 4 pages (`index.html`, `services.html`, `about.html`, `contact.html`) have 100% of their sections, interactive states, and image slots mapped to `toolhub.ae` patterns.
  - Every staff/technician image in `assets/toolhub-ref/` and `assets/images/branded/` is audited and explicitly tagged for Sri Lankan face localization + natural polo chest-crest replacement.
  - Zero unflagged UAE/AED/Dubai references remain in the blueprint.

---

### Phase 2: Multi-Page UI/UX System & Navigation Architecture
**Role:** **UI/UX Designer**  
**Dependencies:** Phase 1 (`content/multipage-audit.md`)

- **Tasks:**
  1. Extend `content/design-tokens.md` for multi-page consistency **without altering the Business Bay palette** (`#06142B`, `#002048`, `#004A99`, `#56B4F9`, `#B8C2CC`, `#FFFFFF`).
  2. Design shared multi-page components:
     - **Global Sticky Header & Mobile Drawer:** Active-page indicator (`aria-current="page"` + `#56B4F9` underline/pill), `Services` dropdown linking cleanly to `services.html` anchors, and top utility bar (`074 113 4881`, `info@businessbay.lk`).
     - **Sub-Page Hero Banner (`services.html`, `about.html`, `contact.html`):** Compact navy-overlay banner with `toolhub.ae`-style background imagery, H1 page title, and `Home / <Page>` breadcrumb.
     - **`services.html` Layouts:** Category filter pills / jump nav, detailed 12-service alternating or card-detail blocks with `LKR` starting price badges, 8 AC Flip-Boxes (`4×2` desktop / `2×4` tablet / `1×8` mobile), and 3-column AMC comparison cards (LKR).
     - **`about.html` Layouts:** Pattern-framed Sri Lankan team showcase, 4-stat KPI strip, mission/vision split cards, and 4-region coverage cards (Colombo, Western Province, Kandy, Galle).
     - **`contact.html` Layouts:** 2-column contact channel & booking form grid, floating label/accessible focus rings (`--bb-focus-ring`), service prefill state, and FAQ accordion.
     - **Global 4-Column Footer:** Identical structure on all 4 pages featuring `assets/logo-footer.png`, accurate relative links across all 4 `.html` files, and the **`Crafted by INFINITE`** pill badge.
  3. Specify exact responsive behaviour at `360×800`, `412×915`, and `1440×900` (zero horizontal overflow, `>= 44×44px` tap targets, WCAG AA contrast across all states).
- **Deliverables:**
  - Updated `content/design-tokens.md` (with multi-page component & sub-page specs).
- **Acceptance Criteria:**
  - 100% adherence to `#06142B`, `#002048`, `#004A99`, `#56B4F9`, `#B8C2CC`, `#FFFFFF` (zero colour drift).
  - Clear wireframes/CSS specs for every new section on `services.html`, `about.html`, and `contact.html`.
  - Responsive collapse rules verified for `360×800`, `412×915`, and `1440×900`, including the `Crafted by INFINITE` footer pill badge.

---

### Phase 3: Photorealistic Natural Sri Lankan Staff & Polo Branding
**Role:** **Image Branding**  
**Dependencies:** Phase 1 (`content/multipage-audit.md`)

- **Tasks:**
  1. Process every technician, engineer, and team image derived from `assets/toolhub-ref/` (and replace existing over-edited assets in `assets/images/branded/` where text looks pasted/artificial):
     - **Scene & Pose Preservation:** Keep `toolhub.ae`'s exact composition, camera angle, workshop/home environment, tools, and technician poses so layout framing remains 1:1.
     - **Natural Sri Lankan Faces:** Replace foreign/non-Sri Lankan faces with **photorealistic, natural Sri Lankan faces** (authentic skin tones, natural lighting, matching head angle, expressions, and depth of field — zero AI-plastic artifacts).
     - **Natural Polo Uniform Branding:** Remove all giant pasted chest/back t-shirt text and any residual Toolhub marks. Dress technicians in clean `#002048` / `#06142B` navy or `#004A99` cobalt collared polo shirts featuring a **small, realistic embroidered Business Bay chest logo** (`assets/business-bay-logo.png` / `assets/logo-transparent.png`) positioned naturally on the left chest with accurate fabric folds, stitching texture, shadow falloff, and perspective warp.
  2. Produce/verify dedicated imagery for all 4 pages in `assets/images/branded/`:
     - `hero.jpg` (Home hero technician scene)
     - `who-we-are.jpg` (About / Who We Are Sri Lankan team scene)
     - `excellence.jpg` (Excellence CTA banner)
     - `services-banner.jpg` & `services-cta.jpg` (Services page banner & AMC split)
     - `about-banner.jpg` & `contact-banner.jpg` (or verified dedicated sub-page hero assets)
     - All 12 service cards (`svc-ac.jpg`, `svc-electrical.jpg`, `svc-plumbing.jpg`, `svc-handyman.jpg`, `svc-carpentry.jpg`, `svc-repairs.jpg`, `svc-water-heaters.jpg`, `svc-masonry.jpg`, `svc-pest-control.jpg`, `svc-solar-power.jpg`, `svc-water-tanks.jpg`, `svc-data-cabling.jpg`)
  3. Optimize all exported images (balanced dimensions, web compression, clean aspect ratios matching container slots) without altering unmodified originals in `assets/toolhub-ref/`.
- **Deliverables:**
  - Updated photorealistic assets in `assets/images/branded/` covering all 4 pages.
  - Asset manifest update in `content/toolhub-images.json` (or `content/branded-assets-manifest.md`) noting each file's dimensions and verified QA status.
- **Acceptance Criteria:**
  - Every image depicting people shows **natural Sri Lankan faces** with realistic lighting and zero uncanny artifacts.
  - Zero giant pasted t-shirt text anywhere; every branded uniform shows a **subtle, small embroidered left-chest Business Bay logo** conforming naturally to fabric creases.
  - Every `toolhub.ae` scene/pose parity slot is filled with crisp, watermark-free imagery (`naturalWidth > 0`, zero broken paths).

---

### Phase 4: 4-Page Localized Copywriting
**Role:** **Copywriter**  
**Dependencies:** Phase 1 (`content/multipage-audit.md`), Phase 2 (`content/design-tokens.md`)

- **Tasks:**
  1. Expand/structure localized Sri Lankan English copy across all 4 pages in a unified data source (e.g., `content/multipage-sl-copy.json` alongside updated `content/sl-copy.json` & `content/sl-footer-services.json`):
     - **`index.html`:** Concise `toolhub.ae`-matched slot lengths for Hero, 4 Pillars, Who We Are preview, 12 Service cards, 8 AC Flip-Boxes, AMC preview, Excellence banner, and Footer.
     - **`services.html`:** Detailed descriptions, scope checklists, SLA response times, and transparent `LKR` (`Rs.`) starting prices for all 12 service categories + Residential & Commercial AMC tiers.
     - **`about.html`:** Business Bay Sri Lanka brand story, technician vetting & safety standards, KPI figures, and localized regional coverage narratives for Colombo, Western Province, Kandy, and Galle.
     - **`contact.html`:** Direct dispatch copy, emergency callout details (`074 113 4881`), WhatsApp instructions (`https://wa.me/94741134881`), email (`info@businessbay.lk`), operating hours, form labels/placeholders, and localized Sri Lankan FAQs.
  2. Standardize all CTA microcopy across pages so inter-page journeys feel cohesive.
- **Deliverables:**
  - `content/multipage-sl-copy.json`
  - Updated `content/sl-footer-services.json`
- **Acceptance Criteria:**
  - Zero "Lorem ipsum", zero UAE/Dubai/AED references.
  - Exact localization strings used consistently across all 4 pages: `074 113 4881`, `https://wa.me/94741134881`, `info@businessbay.lk`, `Colombo`, `Western Province`, `Kandy`, `Galle`, and `LKR` (`Rs.`).
  - Copy character counts fit `toolhub.ae` card/grid proportions without overflowing containers at `360×800`, `412×915`, or `1440×900`.

---

### Phase 5: 4-Page Frontend Implementation
**Role:** **Frontend Dev**  
**Dependencies:** Phase 2 (`content/design-tokens.md`), Phase 3 (`assets/images/branded/`), Phase 4 (`content/multipage-sl-copy.json`)

- **Tasks:**
  1. Refactor and build all 4 standalone HTML pages in `H:\web developments\repair\`:
     - `index.html`
     - `services.html`
     - `about.html`
     - `contact.html`
  2. Maintain 100% shared header, mobile drawer, floating WhatsApp/Scroll-to-Top FABs, and 4-column footer across all 4 pages:
     - Active nav link highlighting (`Home`, `Services`, `About Us`, `Contact`) on each respective page.
     - All cross-page links (`index.html`, `services.html`, `services.html#<service>`, `about.html`, `contact.html`, `contact.html?service=<slug>`) wired cleanly with relative URLs and zero dead `#` anchors.
     - Exact **`Crafted by INFINITE`** pill badge (`https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge`, `target="_blank" rel="noopener noreferrer"`) rendered identically in the bottom bar of all 4 pages.
  3. Update `css/styles.css` with modular styles for sub-page hero banners, breadcrumbs, `services.html` category filter & pricing/AMC cards, `about.html` regional coverage & KPI strip, and `contact.html` split layout & form states — preserving **exact Business Bay Navy/Cobalt/Silver/White tokens** (`#06142B`, `#002048`, `#004A99`, `#56B4F9`, `#B8C2CC`, `#FFFFFF`).
  4. Enhance `js/main.js`:
     - Mobile drawer open/close, Escape key, focus trap, and active-link highlighting.
     - Accessible 8 AC Flip-Boxes (`click`/keyboard `Enter`/`Space` toggle on mobile & desktop).
     - `services.html` category filtering / smooth anchor scroll with sticky header offset.
     - `contact.html` URL query parameter pre-selection (`?service=ac-repair`, `?plan=amc-commercial`, etc.) into the booking form.
     - `IntersectionObserver` scroll-reveals respecting `prefers-reduced-motion`.
  5. Wire all updated photorealistic branded images from `assets/images/branded/` with explicit `width`/`height` or `aspect-ratio`, descriptive `alt` text, eager loading on hero banners, and `loading="lazy"` below the fold.
- **Deliverables:**
  - `index.html`, `services.html`, `about.html`, `contact.html`
  - Updated `css/styles.css` and `js/main.js`
- **Acceptance Criteria:**
  - All 4 pages load cleanly, share identical header/footer geometry, and match `toolhub.ae`'s multi-page architecture.
  - Every inter-page link, service card deep-link, dropdown item, breadcrumb, `tel:+94741134881`, `mailto:info@businessbay.lk`, `https://wa.me/94741134881`, and `Crafted by INFINITE` badge works across all 4 pages.
  - Zero inline colour overrides outside the 6 Business Bay palette tokens.

---

### Phase 6: Forms, Query Routing & Backend Integration
**Role:** **Backend Dev**  
**Dependencies:** Phase 5 (`contact.html`, `services.html`, `js/main.js`)

- **Tasks:**
  1. Implement reliable form handling for `contact.html` (and any quick-quote modal/drawer triggers from `index.html` or `services.html`):
     - Route submissions to `info@businessbay.lk` (via production form endpoint / serverless handler / FormSubmit-compatible or API endpoint with configurable fallback).
     - Client + server-side validation for Name, Sri Lankan phone format (`07X XXX XXXX` / `+94...`), Email, Service Type, Location (`Colombo`, `Western Province`, `Kandy`, `Galle`, `Other`), and Message.
     - Honeypot anti-spam field, double-submit lock, loading spinner, and accessible success/error banner states.
  2. Implement WhatsApp fallback & contextual handoff:
     - On form submission or secondary "Send via WhatsApp" action, construct a clean pre-filled `https://wa.me/94741134881?text=...` message containing the selected service, LKR package (if applicable), and location.
  3. Support URL parameter prefill (`?service=`, `?plan=`) between `services.html` and `contact.html` reliably across static hosting.
- **Deliverables:**
  - Updated form submission handler in `js/main.js` (and endpoint/serverless configuration if applicable).
- **Acceptance Criteria:**
  - Valid submissions succeed with clear user confirmation and deliver structured payload targeting `info@businessbay.lk`.
  - Invalid inputs trigger accessible inline validation messages without page reload loss.
  - Query-string service selection from `services.html` pre-populates the `contact.html` form accurately.

---

### Phase 7: Multi-Page Technical SEO & Schema
**Role:** **SEO Specialist**  
**Dependencies:** Phase 4 (`content/multipage-sl-copy.json`), Phase 5 (4 HTML pages)

- **Tasks:**
  1. Author unique, keyword-targeted `<title>`, `<meta name="description">`, canonical `<link rel="canonical">`, Open Graph, and Twitter Card tags for **each** of the 4 pages (`index.html`, `services.html`, `about.html`, `contact.html`) targeting Sri Lanka property maintenance keywords (Colombo, Western Province, Kandy, Galle).
  2. Implement valid JSON-LD structured data per page:
     - `index.html`: `HomeAndConstructionBusiness` / `LocalBusiness` + `WebSite`
     - `services.html`: `Service` / `OfferCatalog` (with `priceCurrency: "LKR"` and service areas)
     - `about.html`: `AboutPage` + `Organization`
     - `contact.html`: `ContactPage` + `FAQPage` (matching visible FAQs)
  3. Update `sitemap.xml` to include all 4 pages (`/`, `/services.html`, `/about.html`, `/contact.html` with accurate `<priority>` and `<lastmod>`) and verify `robots.txt`.
  4. Audit heading hierarchy (`H1`–`H4`, strictly one `H1` per page), semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), and descriptive `alt` attributes across all 4 pages.
- **Deliverables:**
  - Updated `<head>` metadata & JSON-LD blocks across `index.html`, `services.html`, `about.html`, `contact.html`
  - Updated `sitemap.xml` and verified `robots.txt`
- **Acceptance Criteria:**
  - All 4 pages have unique titles, descriptions, canonicals, and valid JSON-LD with `info@businessbay.lk`, `+94 74 113 4881`, Sri Lanka areas, and `LKR` currency.
  - `sitemap.xml` lists all 4 pages cleanly; zero duplicate `H1` tags or broken semantic hierarchy.

---

### Phase 8: Cross-Page & Cross-Viewport Verification
**Role:** **QA Tester**  
**Dependencies:** Phases 5, 6, and 7

- **Tasks:**
  1. Execute a full automated + visual browser verification suite across **ALL 4 pages** (`index.html`, `services.html`, `about.html`, `contact.html`) at all **3 required viewports**:
     - `360×800` (Android Compact)
     - `412×915` (Android Standard)
     - `1440×900` (Desktop)
  2. Verify **Inter-Page Navigation & User Flows**:
     - Click every navbar link, dropdown link, mobile drawer link, breadcrumb, service card CTA (`index.html` → `services.html#<slug>` → `contact.html?service=<slug>`), footer link, and `Crafted by INFINITE` pill badge across all 4 pages.
     - Confirm zero 404s, zero broken anchors, and working active-page nav highlights.
  3. Verify **Visual, Brand & Image Integrity**:
     - Confirm exact Business Bay Navy/Cobalt/Silver/White palette (`#06142B`, `#002048`, `#004A99`, `#56B4F9`, `#B8C2CC`, `#FFFFFF`) across all 4 pages.
     - Visually inspect every staff/technician image rendered in the DOM across all 4 pages to verify **natural Sri Lankan faces** and **realistic small embroidered chest logo / subtle polo branding** (zero giant pasted text, zero Toolhub logos, zero broken images `naturalWidth === 0`).
     - Confirm `Crafted by INFINITE` pill badge renders cleanly with exact URL `https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge` on all 4 pages.
  4. Verify **Layout, Console & Accessibility**:
     - `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow) at `360×800`, `412×915`, and `1440×900` on all 4 pages.
     - Zero console errors, zero uncaught JS exceptions, zero failed network/asset requests.
     - Interactive tests pass: mobile drawer open/close, 8 AC flip-box flips on hover & tap, `services.html` filters, `contact.html` FAQ accordions & form validation/submission, and Sri Lanka contact links (`tel:+94741134881`, `https://wa.me/94741134881`, `mailto:info@businessbay.lk`).
- **Deliverables:**
  - Updated `content/qa-report.md` with per-page, per-viewport pass/fail matrix (`4 pages × 3 viewports = 12 matrix cells` + inter-page navigation & image audit log).
- **Acceptance Criteria:**
  - **Zero failures across all 4 pages and all 3 viewports (`360×800`, `412×915`, `1440×900`).**
  - Any single visual, link, image, console, or overflow failure blocks sign-off and is routed back to **Frontend Dev** / **Image Branding** / **Backend Dev** via PM until re-verified at **0 failures**.

---

### Phase 9: Production Deployment & Repository Release
**Role:** **DevOps Engineer**  
**Dependencies:** Phase 8 (`content/qa-report.md` signed off with 0 failures)

- **Tasks:**
  1. Audit repository cleanliness in `H:\web developments\repair\` before commit (ensure no broken temporary files, stale unused assets, or unintended `.env`/secret files are committed).
  2. Verify relative asset paths (`assets/...`, `css/styles.css`, `js/main.js`) work identically on both root custom domain and GitHub Pages / subpath hosting for `kanchu12345/business-bay`.
  3. Commit all 4-page build deliverables (`index.html`, `services.html`, `about.html`, `contact.html`, `css/`, `js/`, `assets/images/branded/`, `sitemap.xml`, `robots.txt`, `content/`) and push cleanly to `kanchu12345/business-bay`.
  4. Verify the live deployment URL returns HTTP `200` for `/`, `/services.html`, `/about.html`, `/contact.html`, `/sitemap.xml`, and `/robots.txt` with zero 404 asset requests.
- **Deliverables:**
  - Clean commit & push to `kanchu12345/business-bay`
  - Live deployment verification note (commit SHA + HTTP 200 checks for all 4 pages)
- **Acceptance Criteria:**
  - All 4 pages and referenced assets are live on `kanchu12345/business-bay` with HTTP `200` status and zero missing files.
  - Post-deploy smoke check confirms `074 113 4881`, `info@businessbay.lk`, `Crafted by INFINITE`, and all inter-page routes function in production.

---

## 4. PM Execution Sequence & Sign-Off Gates

```text
[Phase 1: Web Researcher]
        │
        ├──────────────────────────────┐
        ▼                              ▼
[Phase 2: UI/UX Designer]      [Phase 3: Image Branding]
        │                              │
        ▼                              │
[Phase 4: Copywriter]                  │
        │                              │
        └──────────────┬───────────────┘
                       ▼
           [Phase 5: Frontend Dev]
                       │
           ┌───────────┴───────────┐
           ▼                       ▼
 [Phase 6: Backend Dev]   [Phase 7: SEO Specialist]
           └───────────┬───────────┘
                       ▼
            [Phase 8: QA Tester]  ◄── Rejects back to Dev/Branding on ANY failure
                       │ (Only when 0 failures across 360x800, 412x915, 1440x900 on ALL 4 pages)
                       ▼
          [Phase 9: DevOps Engineer] ──► Push to kanchu12345/business-bay & verify live
                       │
                       ▼
           [PM Final Sign-Off: "100% work done"]
```

**PM Gate Rule:** No deployment or "100% work done" confirmation is issued until `content/qa-report.md` records **0 failures** across `index.html`, `services.html`, `about.html`, and `contact.html` at `360×800`, `412×915`, and `1440×900`, including inter-page navigation and photorealistic Sri Lankan staff image verification.
