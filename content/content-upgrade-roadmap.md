# Content-Audit & Copy Upgrade Roadmap — Business Bay Sri Lanka

**Workspace:** `H:\web developments\repair`  
**Owner:** Project Manager  
**Status:** Ready for Execution  

> [!IMPORTANT]
> **STRICT GOVERNANCE RULE — NO DESIGN / CSS / HTML STRUCTURE CHANGES**
> - Do **NOT** modify any CSS files, inline styles, layout classes, grid/flex structures, HTML element hierarchy, IDs, or JavaScript DOM logic/selectors.
> - Only human-readable text strings (copy, headings, CTAs, alt/title/aria-label text, meta descriptions, JSON-LD text, FAQ/testimonial/modal copy) may be updated.
> - All **em-dashes (`—` and `&mdash;`)** must be replaced with clean, natural international English punctuation (commas, colons, periods, or parentheses) without altering sentence structure or breaking character-length budgets.

---

## 1. Em-Dash (`—` & `&mdash;`) Inventory

| File | Literal `—` (U+2014) | HTML `&mdash;` | Total | Key Locations |
| :--- | :---: | :---: | :---: | :--- |
| `index.html` | 8 | 1 | **9** | Header logo `aria-label`/`alt` (L166–167), Hero (L288), Pillars (L325), Services intro (L446), AMC (L558), Footer (L640, L694 `&mdash;`, L715) |
| `services.html` | 12 | 1 | **13** | Meta & JSON-LD (L9, L50), Header (L118–119), AC section & flip-cards (L554, L634, L678, L700), AMC heading (L762), Banner (L849), Footer (L867, L921 `&mdash;`, L941) |
| `about.html` | 13 | 1 | **14** | Meta & JSON-LD (L9, L50), Header (L118–119), Story (L273), Aim/Vision (L307, L317), Why Choose (L391, L415), Coverage (L464, L473), Footer (L529, L583 `&mdash;`, L603) |
| `contact.html` | 11 | 1 | **12** | Header (L118–119), AMC `<option>` labels (L308–310), Map `title` (L433), FAQs (L489–490, L519), Footer (L553, L607 `&mdash;`, L627) |
| `js/main.js` | 21 | 0 | **21** | File header (L2), `SERVICE_DATA` checklist CTAs (14 entries: L20–L265), `BLOG_ARTICLES` (L297, L316, L319, L329, L343, L345) |
| **Total** | **65** | **4** | **69** | Across all 5 audited files |

---

## 2. Page & JS Section Inventory for International English Copy Review

### `index.html` (821 lines — 7 `<section>` blocks)
- **Meta & SEO Tags:** `<title>`, `meta[name="description"]`, `og:title`, `og:description`, JSON-LD schema text.
- **Header & Navigation:** Brand logo `aria-label` & `alt`, nav links, header CTAs.
- **Section 1 (`#hero`):** Hero `<h1>`, subheading, primary & secondary CTAs.
- **Section 2 (`.pillars-section`):** 4 Core Service Guarantees (`Punctual Dispatch`, `Honest LKR Pricing`, `Tropical-Grade Quality`, `Zero-Risk Billing`).
- **Section 3 (`#who-we-are`):** Company overview copy & CTA.
- **Section 4 (`.cta-strip`):** "One Number Twelve Trades" banner & CTA.
- **Section 5 (`#featured-services`):** Section heading, intro copy, **6** `.service-card` items, and "View All" CTA.
- **Section 6 (`#amc`):** Annual Maintenance Contracts overview & CTAs.
- **Section 7 (`.excellence-banner`):** Quality Guarantee banner & CTA.
- **Footer & Modals:** Global `#footer` (brand blurb, 3 link columns, copyright, credit link `title`), `#quoteModal`, `#serviceModal`.

### `services.html` (1,047 lines — 6 `<section>` blocks)
- **Meta & SEO Tags:** `<title>`, `meta[name="description"]`, `og:title`, `og:description`, JSON-LD schema text.
- **Header & Navigation:** Brand logo `aria-label` & `alt`, nav links.
- **Section 1 (`.subpage-hero`):** Services Overview `<h1>` and intro copy.
- **Section 2 (`.service-filter-bar`):** Category filter button labels & jump controls.
- **Section 3 (`#all-services`):** Section heading + **12** `.service-detail-card` items (titles, descriptions, bullet points, CTAs).
- **Section 4 (`#ac-services`):** AC section heading/intro + **8** `.flip-card` items (front/back copy).
- **Section 5 (`#amc`):** Proactive Annual Plans heading + **3** `.amc-plan-card` items (`Apartment Care AMC`, `Family Home & Villa AMC`, `Commercial & Office AMC`).
- **Section 6 (`.excellence-banner`):** Book a Service CTA banner.
- **Footer & Modals:** Global `#footer`, `#quoteModal`, `#serviceModal`.

### `about.html` (709 lines — 8 `<section>` blocks)
- **Meta & SEO Tags:** `<title>`, `meta[name="description"]`, `og:title`, `og:description`, JSON-LD schema text.
- **Header & Navigation:** Brand logo `aria-label` & `alt`, nav links.
- **Section 1 (`.subpage-hero`):** About `<h1>` and intro copy.
- **Section 2 (`#who-we-are`):** Company story & operational overview.
- **Section 3 (`.about-editorial-section`):** 4 editorial cards (`Our Aim`, `Our Vision`, `Our Mission`, `Our Promise`).
- **Section 4 (`.kpi-strip`):** Service-level key metric labels & captions.
- **Section 5 (`#why-choose`):** **6** `.why-item` differentiator blocks.
- **Section 6 (`#coverage`):** **4** `.coverage-card` regional hubs (`Colombo 01–15`, `Greater Western Province`, `Kandy`, `Galle`).
- **Section 7 (`#testimonials`):** Testimonials heading (cards dynamically rendered from `REVIEWS_DATA` in `js/main.js`).
- **Section 8 (`.cta-strip`):** Bottom conversion banner & CTA.
- **Footer & Modals:** Global `#footer`, `#quoteModal`, `#serviceModal`.

### `contact.html` (733 lines — 4 `<section>` blocks)
- **Meta & SEO Tags:** `<title>`, `meta[name="description"]`, `og:title`, `og:description`, JSON-LD schema text.
- **Header & Navigation:** Brand logo `aria-label` & `alt`, nav links.
- **Section 1 (`.subpage-hero`):** Contact & Book a Technician `<h1>` and intro copy.
- **Section 2 (`#booking-form`):** WhatsApp booking form labels, placeholders, AMC `<select>` options, submit CTA, and Contact Info column.
- **Section 3 (`#coverage`):** Head Office map `iframe[title]` and location details.
- **Section 4 (`#faq`):** **6** `.faq-item` question/answer pairs.
- **Footer & Modals:** Global `#footer`, `#quoteModal`, `#serviceModal`.

### `js/main.js` (1,247 lines — Dynamic Copy & Modal Strings)
- **`SERVICE_DATA` (14 entries):** Modal titles, descriptions, checklist items (including 14 em-dash CTAs), and LKR pricing/warranty notes.
- **`BLOG_ARTICLES` (4 entries):** `ac-frequency`, `ac-cost`, `travel-checklist`, `amc-guide` modal HTML copy.
- **`REVIEWS_DATA` (6 entries):** Customer testimonials rendered on `about.html` (`#testimonialsGrid`).
- **UI & Feedback Strings:** Search result/empty-state text, WhatsApp message templates, form validation & `showToast` notifications.

---

## 3. Mandatory Handoff Pipeline

Each stage must wait for upstream sign-off and strictly respect the **NO DESIGN / CSS / HTML STRUCTURE CHANGES** constraint:

1. **Web Researcher**
   - Verify Sri Lankan property-maintenance terminology, LKR pricing conventions, CEB/LECO/SLS/NWSDB accuracy, and regional hub names (Colombo 01–15, Western Province, Kandy, Galle).
   - Deliver a concise terminology & fact-check brief to Copywriter.
2. **Copywriter**
   - Rewrite and polish all inventoried sections to native-level international English (concise, natural, active voice) while preserving Sri Lankan context and LKR figures.
   - Eliminate all **69** em-dashes (`—` and `&mdash;`) across the 5 files.
   - Produce a structured copy deck mapped 1:1 to existing file/section/line targets.
3. **UI/UX Designer (Length Check Only)**
   - Audit Copywriter's proposed strings strictly for character/line-length parity against existing card, button, flip-card, and modal containers so zero layout wrapping or overflow occurs.
   - **Prohibited:** Any CSS, layout, spacing, or HTML structure recommendations.
4. **Frontend Dev & Backend Dev**
   - **Frontend Dev:** Apply approved copy into `index.html`, `services.html`, `about.html`, `contact.html`, and `js/main.js` with zero structural/CSS changes.
   - **Backend Dev:** Verify WhatsApp/form payload strings, option values, and JS validation/toast messages remain intact.
5. **SEO Specialist**
   - Review `<title>`, `meta[name="description"]`, Open Graph tags, JSON-LD schema strings, and heading/alt-text keyword clarity across all 4 HTML files (still eliminating em-dashes).
6. **QA Tester**
   - Verify `0` remaining `—` or `&mdash;` occurrences across all 5 files.
   - Smoke-test all modals (`SERVICE_DATA`, `BLOG_ARTICLES`, `#quoteModal`), `REVIEWS_DATA` rendering, service filters, FAQs, and WhatsApp booking form on desktop and mobile viewports.
7. **DevOps Engineer**
   - Final diff check (confirming no CSS/structural regressions), staging/production deployment, and post-deploy verification.
