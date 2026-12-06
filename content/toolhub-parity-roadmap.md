# Business Bay Sri Lanka — Toolhub Parity & Branded Asset Roadmap

> **Objective:** Deliver 1:1 structural and visual layout parity with `https://toolhub.ae/` while preserving **Business Bay Sri Lanka's** exact Navy/Cobalt/Silver/White brand palette, Sri Lankan localization, and custom-branded technician photography.

---

## 1. Core Mandate & Non-Negotiable Specifications

### 1.1 Visual & Structural Parity (`https://toolhub.ae/` Reference)
- **Hero & Overlapping 4-Pillar Strip:** Full-bleed hero section with `-7em` negative top-margin overlapping 4-pillar feature strip (`margin-top: -7em` on desktop, graceful responsive stack on tablet/mobile).
- **Pattern-Framed "Who We Are" Section:** Split layout with geometric/subtle pattern-framed image container, exact padding, and typographic hierarchy.
- **4×3 Service Grid (12 Services):** Exact card proportions, icon/image framing, hover states, and uniform grid rhythm (4 columns × 3 rows on desktop, 2×6 on tablet, 1×12 on mobile).
- **8 AC Flip-Boxes (4×2 Grid):** Interactive 3D flip cards (`rotateY(180deg)`) on desktop hover and mobile tap/click, matching Toolhub's exact card dimensions and front/back content density.
- **AMC Split Section:** 50/50 split Annual Maintenance Contract showcase with checklist/CTA alignment.
- **Excellence Banner:** Full-width high-contrast callout banner with centered/asymmetric CTA.
- **4-Column Footer:** Exact 4-column structure (Brand/About, Quick Links, Services, Contact/Hours) plus bottom legal bar featuring the **`Crafted by INFINITE`** pill badge.

### 1.2 Brand Colour Palette (Business Bay)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bb-navy-deep` | `#06142B` | Deep backgrounds, footer, dark overlays, flip-card backs |
| `--bb-navy` | `#002048` | Primary brand surface, navbar, section headers, buttons |
| `--bb-cobalt` | `#004A99` | Interactive accents, primary CTAs, hover states, borders |
| `--bb-sky` | `#56B4F9` | Highlights, active indicators, pill badges, icon accents |
| `--bb-silver` | `#B8C2CC` | Muted body text on dark, subtle dividers, secondary borders |
| `--bb-white` | `#FFFFFF` | Primary light surface, card backgrounds, light typography |

### 1.3 Photography & Uniform Branding
- Download **all exact reference images** from `https://toolhub.ae/` into `H:\web developments\repair\assets\toolhub-ref\`.
- Every photo containing technicians, engineers, or staff wearing uniforms/t-shirts must be edited to replace any Toolhub branding with **Business Bay** logo/t-shirt branding (sourced from `assets/business-bay-logo.png` / `assets/logo-transparent.png`), matched to lighting, fabric folds, and perspective.

### 1.4 Sri Lanka Localization
- **Phone / WhatsApp:** `074 113 4881` (`tel:+94741134881` | `https://wa.me/94741134881`)
- **Email:** `info@businessbay.lk`
- **Service Area:** Colombo & Islandwide Sri Lanka (localized copy from `content/toolhub-sl-copy.json`)
- **Agency Credit:** `Crafted by INFINITE` pill badge in the footer bottom bar

---

## 2. Phase-by-Phase Agency Roadmap

### Phase 1: Reference Asset Extraction & Audit
**Owner:** **Web Researcher**
- [ ] Crawl `https://toolhub.ae/` and extract the complete manifest of image URLs (hero backgrounds, Who We Are photo, 12 service card images/icons, 8 AC flip-box visuals, AMC split photo, Excellence banner background, pattern SVG/PNGs).
- [ ] Download all exact reference images into `H:\web developments\repair\assets\toolhub-ref\` using clean, descriptive filenames mapped to their section (e.g., `hero-bg.jpg`, `who-we-are.jpg`, `service-01-*.jpg`, `ac-flip-01-*.jpg`, `amc-split.jpg`, `excellence-bg.jpg`, `pattern-frame.svg`).
- [ ] Document exact dimensions, aspect ratios, and natural resolutions of every downloaded asset in `content/toolhub-audit.md`.
- [ ] Identify and flag every image in `assets/toolhub-ref/` that depicts technicians, staff, uniforms, vehicles, or branded signage requiring Business Bay logo replacement.
- [ ] Verify all Sri Lankan localized copy entries in `content/toolhub-sl-copy.json` match the exact word-count and slot proportions of `https://toolhub.ae/` (no overflow in 4-pillar strip, 4×3 grid, or 8 AC flip-boxes).

---

### Phase 2: Technician Uniform & Photo Branding
**Owner:** **Image Branding**
- [ ] Review the flagged technician/staff photos in `assets/toolhub-ref/`.
- [ ] Remove any existing `toolhub.ae` logos, patches, or text from technician t-shirts, caps, and equipment.
- [ ] Composite the **Business Bay** logo (`assets/logo-transparent.png` / `assets/business-bay-logo.png`) onto the chest/sleeve/back of every technician/staff t-shirt in the reference photos, matching fabric creases, perspective warp, lighting, and colour grading.
- [ ] Ensure uniform colours harmonize with Business Bay's Navy (`#002048` / `#06142B`) and Cobalt (`#004A99`) palette without looking artificially pasted.
- [ ] Export web-optimized final assets (WebP + fallback JPG/PNG at exact Toolhub aspect ratios) to `assets/images/branded/` while keeping unmodified originals in `assets/toolhub-ref/` for QA comparison.

---

### Phase 3: Exact Layout & Palette Token Mapping
**Owner:** **UI/UX Designer**
- [ ] Audit `https://toolhub.ae/` computed styles (section paddings, container max-width, grid gaps, border-radii, box-shadows, font sizes, line-heights, and `-7em` overlap offset) and update `content/design-tokens.md`.
- [ ] Map every Toolhub colour token (warm/orange/grey accents) 1:1 to Business Bay's Navy/Cobalt/Silver/White tokens (`#06142B`, `#002048`, `#004A99`, `#56B4F9`, `#B8C2CC`, `#FFFFFF`).
- [ ] Verify WCAG AA contrast compliance for all text-on-background combinations (especially `#56B4F9` and `#B8C2CC` on `#06142B` / `#002048`, and `#FFFFFF` on `#004A99`).
- [ ] Specify responsive breakpoints (`1440px` desktop, `1024px` tablet landscape, `768px` tablet portrait, `375px` mobile) for:
  - `-7em` overlapping 4-pillar strip (desktop overlap vs. mobile clean stack)
  - Pattern-framed "Who We Are" image offset
  - 4×3 service grid collapse (`4 → 2 → 1` columns)
  - 8 AC flip-boxes (`4×2 → 2×4 → 1×8`)
  - 4-column footer collapse (`4 → 2 → 1`) + `Crafted by INFINITE` pill badge placement.

---

### Phase 4: Structural & Visual Implementation
**Owner:** **Frontend Dev**
- [ ] Refactor `index.html` and `css/styles.css` to enforce exact `https://toolhub.ae/` section order, container widths, spacing, and card proportions:
  1. Top utility bar + sticky navbar (`assets/logo-navbar.png`, `074 113 4881`, `info@businessbay.lk`).
  2. Full-bleed Hero section with branded technician imagery from `assets/images/branded/`.
  3. Overlapping 4-Pillar Strip with exact `-7em` desktop negative top margin (`margin-top: -7em`).
  4. Pattern-Framed "Who We Are" section with geometric/pattern frame CSS and branded staff photo.
  5. 4×3 Service Grid (12 localized Sri Lankan service cards) with exact aspect ratio and hover elevation.
  6. 8 AC Flip-Boxes (4×2 grid) with smooth 3D `perspective` + `rotateY(180deg)` flip on hover and keyboard/touch toggle.
  7. AMC Split Section (50/50 image + Annual Maintenance Contract details and CTA).
  8. Excellence Banner (full-width Navy/Cobalt gradient overlay + branded background + CTA).
  9. 4-Column Footer (`assets/logo-footer.png`, localized links, `074 113 4881`, `info@businessbay.lk`) + bottom bar with **`Crafted by INFINITE`** pill badge.
- [ ] Update `js/main.js` for mobile navigation drawer, accessible AC flip-box tap/click toggling (`aria-expanded` / `.is-flipped`), and smooth anchor scrolling.
- [ ] Apply `content/seo-head.html` metadata, Open Graph tags, and `assets/favicon.png`.

---

### Phase 5: Forms, Contact Routing & Localization Endpoints
**Owner:** **Backend Dev**
- [ ] Wire quote/booking/AMC inquiry forms to deliver submissions to `info@businessbay.lk` with validation, spam protection (honeypot/rate-limit), and clear success/error feedback states.
- [ ] Configure direct Sri Lanka click-to-call (`tel:+94741134881`), `mailto:info@businessbay.lk`, and WhatsApp deep-link (`https://wa.me/94741134881` with pre-filled service/AMC context).
- [ ] Verify JSON-LD LocalBusiness / HomeAndConstructionBusiness schema in `index.html` reflects Sri Lanka address, `074 113 4881`, `info@businessbay.lk`, and LKR service metadata.

---

### Phase 6: Cross-Viewport Visual & Functional Verification
**Owner:** **QA Tester**
- [ ] Perform side-by-side visual parity audit against `https://toolhub.ae/` across **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, and **Mobile (`375×812`)** viewports.
- [ ] Verify all structural checkpoints:
  - `-7em` overlapping 4-pillar strip aligns cleanly without clipping hero CTA or overflowing horizontally.
  - Pattern-framed "Who We Are" image frame renders cleanly across all breakpoints.
  - 4×3 service grid (12 cards) maintains equal card heights and exact proportions.
  - All 8 AC flip-boxes flip smoothly on hover (desktop) and tap (mobile/tablet) with readable front/back contrast.
  - AMC split and Excellence banner render without text truncation or overlap.
  - 4-column footer and `Crafted by INFINITE` pill badge align cleanly.
- [ ] Inspect every technician/staff image in the live DOM to confirm **100% Business Bay t-shirt branding** (zero residual Toolhub logos or watermarks).
- [ ] Verify zero console errors, zero broken images (`naturalWidth > 0`), zero horizontal overflow (`scrollWidth <= innerWidth`), and correct Sri Lanka contact links (`074 113 4881`, `info@businessbay.lk`).
- [ ] Log results in `content/qa-report.md` and confirm **0 failures across all viewports** before sign-off.

---

### Phase 7: Asset Optimization, Caching & Production Deployment
**Owner:** **DevOps Engineer**
- [ ] Configure build/asset pipeline to serve compressed WebP images (`assets/images/branded/`) with proper `Cache-Control` headers and `loading="lazy"` on below-the-fold sections (eager load on hero).
- [ ] Verify `robots.txt` and `sitemap.xml` point to the production Business Bay Sri Lanka domain.
- [ ] Configure HTTPS/SSL, canonical redirects (`www` / non-`www`), and Gzip/Brotli compression.
- [ ] Run post-deploy smoke test (Lighthouse Performance, Accessibility, SEO, Best Practices) and verify `info@businessbay.lk` form delivery in production.
