# Agency Execution Roadmap: Business Bay Sri Lanka Website Rebuild

**Project:** Business Bay Sri Lanka — Full Website Rebuild & Upgrade  
**Workspace:** `H:\web developments\repair\`  
**Benchmark Reference:** `https://toolhub.ae/` (100% content structure, section cadence, animations, and image-rich layout)  
**Repository:** `kanchu12345/business-bay`  
**Owner:** Project Manager (Business Bay Sri Lanka)

---

## 1. Non-Negotiable Brand, Localization & Asset Guardrails

Every team member must enforce these constraints across all deliverables:

| Category | Specification |
| :--- | :--- |
| **Brand Palette** | `#06142B` (Midnight Navy), `#002048` (Brand Navy), `#004A99` (Royal Cobalt), `#B8C2CC` (Metallic Silver), `#FFFFFF` (Pure White) |
| **Phone & WhatsApp** | `074 113 4881` (`tel:+94741134881`) / WhatsApp `https://wa.me/94741134881` |
| **Email** | `info@businessbay.lk` |
| **Service Coverage** | Colombo, Western Province, Kandy, Galle |
| **Pricing Currency** | Sri Lankan Rupees (`LKR` / `Rs.`) |
| **Branded Staff Photos** | `assets/images/ac-service.jpg`, `assets/images/electrical-plumbing.jpg`, `assets/images/team-van-sl.jpg` |
| **Sri Lanka Context Photos** | `assets/images/hero-srilanka.jpg`, `assets/images/srilanka-interior.jpg` |
| **Brand Logos & Icons** | `assets/logo-navbar.png`, `assets/logo-footer.png`, `assets/logo-transparent.png`, `assets/business-bay-logo.png`, `assets/favicon.png` |
| **Agency Credit Badge** | `Crafted by INFINITE` pill badge linking to `https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge` |

---

## 2. Phase-by-Phase Agency Roadmap & Role Assignments

### Phase 1: Discovery & Benchmark Mapping
**Lead:** 1. Web Researcher  
**Dependencies:** None (Kickoff phase)

- **Assignments:**
  - Audit `https://toolhub.ae/` end-to-end: document every page section, navigation item, hero layout, trust/stats bar, service grid/cards, interactive tabs/filters, package/pricing tiers, process steps, testimonials, FAQ accordion, CTA banners, and multi-column footer.
  - Catalog all animation patterns on `toolhub.ae` (scroll-reveal triggers, card hover states, counters, marquee/carousel behaviors, sticky header transitions, mobile drawer transitions).
  - Inventory existing local assets in `H:\web developments\repair\assets\` and map where additional image slots are needed (or where existing Sri Lanka & branded staff photos should be placed).
- **Deliverables:**
  - `content/benchmark-audit.md` (Section-by-section structural blueprint, animation inventory, and image-slot map matching `toolhub.ae` 1:1).
- **Acceptance Criteria:**
  - 100% of `toolhub.ae` sections, interactive elements, and animation behaviors are documented.
  - Every image slot is mapped to either an existing `assets/images/*.jpg` file or an explicit visual requirement.
  - Zero UAE-specific references left unflagged for Sri Lanka localization.

---

### Phase 2: Design System & Visual Architecture
**Lead:** 2. UI/UX Designer  
**Dependencies:** Phase 1 (`content/benchmark-audit.md`)

- **Assignments:**
  - Translate `toolhub.ae`'s visual hierarchy, spacing rhythm, card elevation, and image-rich layout into Business Bay's navy/cobalt/silver/white palette (`#06142B`, `#002048`, `#004A99`, `#B8C2CC`, `#FFFFFF`).
  - Define responsive layout specs for Desktop (`1440x900`), Android Standard (`412x915`), and Android Compact (`360x800`), ensuring zero horizontal overflow (`scrollWidth <= innerWidth`), >=44x44px touch targets, and WCAG AA contrast on all navy/white surfaces.
  - Design placement and framing for `hero-srilanka.jpg`, `srilanka-interior.jpg`, `ac-service.jpg`, `electrical-plumbing.jpg`, and `team-van-sl.jpg`, plus the `Crafted by INFINITE` footer pill badge.
- **Deliverables:**
  - `content/design-tokens.md` (Color tokens, typography scale, border radii, shadows, z-index layers, animation easing/durations, and breakpoint rules).
  - Section wireframe & component specs for Header/Drawer, Hero, Service Showcase, Pricing/Packages, Process/Why Us, Testimonials, FAQ, Quote Modal/Form, and Footer.
- **Acceptance Criteria:**
  - Exact 5-color Business Bay palette applied consistently with high-contrast text/CTA states.
  - All 5 core local photos and brand logos (`logo-navbar.png`, `logo-footer.png`) are integrated into prominent, non-cropped responsive containers.
  - `Crafted by INFINITE` pill badge spec preserves exact URL (`https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge`) and legibility.

---

### Phase 3: Sri Lanka Copywriting & Content Localization
**Lead:** 3. Copywriter  
**Dependencies:** Phase 1 (`content/benchmark-audit.md`), Phase 2 (`content/design-tokens.md`)

- **Assignments:**
  - Upgrade `content/sl-copy.json` and `content/sl-footer-services.json` to match 100% of the section slots identified on `toolhub.ae`.
  - Write conversion-focused, natural Sri Lankan English copy for home & commercial maintenance (AC servicing, electrical, plumbing, painting, carpentry, handyman, annual maintenance contracts).
  - Standardize all contact details (`074 113 4881`, `info@businessbay.lk`), service zones (Colombo, Western Province, Kandy, Galle), and transparent `LKR` pricing tiers.
- **Deliverables:**
  - Updated `content/sl-copy.json`
  - Updated `content/sl-footer-services.json`
- **Acceptance Criteria:**
  - Every `toolhub.ae` structural slot has localized Sri Lankan copy of comparable length (preventing layout breakage or awkward wrapping).
  - Zero placeholder text ("Lorem ipsum"), zero AED/Dubai/UAE mentions.
  - All phone, WhatsApp, email, location, and `LKR` pricing strings match the guardrails verbatim.

---

### Phase 4: Frontend Implementation & Animations
**Lead:** 4. Frontend Dev  
**Dependencies:** Phase 2 (`content/design-tokens.md`), Phase 3 (`content/sl-copy.json`, `content/sl-footer-services.json`)

- **Assignments:**
  - Rebuild `index.html` and `css/styles.css` to mirror `toolhub.ae`'s full content structure, image-rich layout, and responsive grids across `360x800`, `412x915`, and `1440x900`.
  - Implement smooth, hardware-accelerated animations (IntersectionObserver scroll-reveals, counter animations, card hover/focus transitions, navbar scroll state, FAQ accordion transitions, mobile menu drawer) while respecting `prefers-reduced-motion`.
  - Wire all existing assets (`hero-srilanka.jpg`, `srilanka-interior.jpg`, `ac-service.jpg`, `electrical-plumbing.jpg`, `team-van-sl.jpg`, `logo-navbar.png`, `logo-footer.png`, `favicon.png`) with proper `alt` text, `loading="lazy"` on below-the-fold images, and aspect-ratio containers to prevent CLS.
  - Render the `Crafted by INFINITE` pill badge in the footer linking to `https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge`.
- **Deliverables:**
  - Rebuilt `index.html`
  - Rebuilt `css/styles.css`
- **Acceptance Criteria:**
  - 100% structural parity with `toolhub.ae` using Business Bay colors and Sri Lanka assets.
  - Zero horizontal scroll, zero overlapping text/images, and crisp typography at `360x800`, `412x915`, and `1440x900`.
  - All `tel:+94741134881`, `mailto:info@businessbay.lk`, `https://wa.me/94741134881`, and `Crafted by INFINITE` links work and use valid HTML5 semantics.

---

### Phase 5: Interactive State & WhatsApp Booking Logic
**Lead:** 5. Backend Dev (WhatsApp Form & Interactive State)  
**Dependencies:** Phase 4 (`index.html`, `css/styles.css`)

- **Assignments:**
  - Implement/upgrade `js/main.js` for all interactive UI state: mobile navigation drawer (with focus trap & Escape-to-close), service category tabs/filters, FAQ accordions, animated stat counters, and quote/booking form modal or inline form.
  - Build client-side form validation (name, Sri Lankan phone format, service type, location selector: Colombo / Western Province / Kandy / Galle, preferred date/notes) with accessible inline error states.
  - Format validated booking payloads into a clean, URL-encoded WhatsApp message opening `https://wa.me/94741134881?text=...` in a new tab (`rel="noopener noreferrer"`), plus a confirmation state in the UI.
- **Deliverables:**
  - Updated `js/main.js`
- **Acceptance Criteria:**
  - Zero console errors or uncaught exceptions during any user interaction.
  - Submitting the booking/quote form validates required fields and opens `https://wa.me/94741134881` with a pre-filled, readable Sri Lanka service request.
  - All tabs, accordions, drawers, and scroll-reveal animations function smoothly on both touch (Android) and pointer (Desktop) devices.

---

### Phase 6: Technical SEO & Structured Data
**Lead:** 6. SEO Specialist  
**Dependencies:** Phase 3 (`content/sl-copy.json`), Phase 4 (`index.html`)

- **Assignments:**
  - Update `content/seo-head.html` and sync `<head>` in `index.html` with localized title, meta description, canonical URL, Open Graph, and Twitter Card tags targeting Sri Lanka (Colombo, Western Province, Kandy, Galle).
  - Implement JSON-LD `LocalBusiness` / `HomeAndConstructionBusiness` schema with Business Bay Sri Lanka's phone (`+94741134881`), email (`info@businessbay.lk`), `LKR` priceRange, and Sri Lankan service areas.
  - Verify and update `robots.txt` and `sitemap.xml` so all assets and routes are properly indexed.
- **Deliverables:**
  - Updated `content/seo-head.html` & `<head>` in `index.html`
  - Updated `robots.txt` & `sitemap.xml`
- **Acceptance Criteria:**
  - Valid HTML `<head>` metadata with single `<h1>`, logical `<h2>`–`<h3>` hierarchy, and descriptive `alt` attributes on 100% of images.
  - Valid JSON-LD schema with zero syntax errors and 100% Sri Lanka business details.
  - `robots.txt` and `sitemap.xml` reference valid paths and production domain.

---

### Phase 7: Cross-Viewport & Functional QA Verification
**Lead:** 7. QA Tester  
**Dependencies:** Phase 4, Phase 5, Phase 6

- **Assignments:**
  - Serve the site locally and execute automated + visual inspection across all three mandatory viewports:
    1. **Android Compact:** `360x800`
    2. **Android Standard:** `412x915`
    3. **Desktop:** `1440x900`
  - Verify zero horizontal overflow, zero broken images (`naturalWidth > 0`), zero console/network errors, working animations, working mobile drawer/tabs/FAQ, working `tel:+94741134881` & WhatsApp form submission (`https://wa.me/94741134881`), and presence of the `Crafted by INFINITE` pill badge.
  - Log any layout, contrast, asset, or JS defects back to Frontend Dev / Backend Dev for immediate remediation until 0 failures remain.
- **Deliverables:**
  - `content/qa-report.md` (Pass/Fail matrix across `360x800`, `412x915`, and `1440x900`, plus console/network/link audit).
- **Acceptance Criteria:**
  - **0 failures** across all checks on `360x800`, `412x915`, and `1440x900`.
  - Project Manager signs off `"100% work done"` only after QA Tester confirms zero failures across all viewports.

---

### Phase 8: Version Control & Deployment Push
**Lead:** 8. DevOps Engineer  
**Dependencies:** Phase 7 (`content/qa-report.md` with 0 failures)

- **Assignments:**
  - Audit `git status` and `git diff` in `H:\web developments\repair\` to ensure no temporary/scratch artifacts or untracked junk files are committed.
  - Stage all verified project files, create a clean, descriptive commit, and push to the `kanchu12345/business-bay` repository.
  - Confirm remote branch state and verify the pushed commit hash.
- **Deliverables:**
  - Clean Git commit pushed to `kanchu12345/business-bay`
- **Acceptance Criteria:**
  - Working tree is clean after push (`git status` shows no uncommitted changes).
  - Remote `kanchu12345/business-bay` reflects the latest verified commit.

---

## 3. Execution Dependency Flow

```mermaid
flowchart LR
  P1["1. Web Researcher"] --> P2["2. UI/UX Designer"]
  P2 --> P3["3. Copywriter"]
  P3 --> P4["4. Frontend Dev"]
  P4 --> P5["5. Backend Dev"]
  P3 --> P6["6. SEO Specialist"]
  P4 --> P6
  P5 --> P7["7. QA Tester (360x800, 412x915, 1440x900)"]
  P6 --> P7
  P7 -->|0 Failures| P8["8. DevOps Engineer (Push kanchu12345/business-bay)"]
```
