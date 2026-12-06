# Android Responsive Image Fix Roadmap — Business Bay Sri Lanka

**Project:** `H:\web developments\repair`  
**Reported Issue:** Hero images (`.hero`, `.subpage-hero`) and images near the footer (`.excellence-banner`, `.cta-strip`, `.site-footer__bg`) are not Android responsive on mobile viewports (`360x800`, `412x915`).  
**Target Viewports:** `360x800` (standard Android) and `412x915` (large Android), with `0px` horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## Scope & Affected Files

| File | Hero / Banner | Pre-Footer / CTA | Footer Background |
| :--- | :--- | :--- | :--- |
| `index.html` | `.hero` + `.hero__bg` (`assets/images/sl-branded/hero.jpg`) | `.cta-strip`, `.excellence-banner` + `.excellence-banner__bg` | `.site-footer` + `.site-footer__bg` (`assets/toolhub-ref/footer-banner.jpg`) |
| `services.html` | `.subpage-hero` + `.subpage-hero__bg` | `.excellence-banner` + `.excellence-banner__bg` | `.site-footer` + `.site-footer__bg` |
| `about.html` | `.subpage-hero` + `.subpage-hero__bg` | `.cta-strip` | `.site-footer` + `.site-footer__bg` |
| `contact.html` | `.subpage-hero` + `.subpage-hero__bg` | — | `.site-footer` + `.site-footer__bg` |
| `css/styles.css` | Lines `721–832` (`.hero`), `2352–2439` (`.subpage-hero`) | Lines `1028–1085` (`.cta-strip`), `1552–1604` (`.excellence-banner`) | Lines `1870–2068` (`.site-footer`), `3264–3282` (`.site-footer__bg`) |

---

## Execution Pipeline

### 1. Web Researcher — Audit Current State (`360x800` & `412x915`)
- **Owner:** Web Researcher
- **Tasks:**
  1. Inspect `index.html`, `services.html`, `about.html`, `contact.html`, and `css/styles.css` around `.hero`, `.subpage-hero`, `.excellence-banner`, `.cta-strip`, and `.site-footer__bg`.
  2. Measure rendered dimensions, aspect ratios, `object-fit` / `object-position` behavior, and horizontal overflow at `360x800` and `412x915` (including stacked footer height stretching `.site-footer__bg`).
  3. Identify where technician faces, uniforms/logos, or key subjects are cropped off or where text contrast drops over bright regions on narrow portrait viewports.
- **Deliverable:** Short audit notes confirming exact focal-point crop issues and overflow/height metrics per page.

### 2. UI/UX Designer — Define Mobile CSS Rules
- **Owner:** UI/UX Designer
- **Tasks:**
  1. Specify `@media (max-width: 767px)` and `@media (max-width: 479px)` rules for:
     - **`.hero` & `.hero__bg`:** Set balanced mobile `min-height` / padding, explicit `object-fit: cover`, and tuned `object-position` (e.g., `65% 20%` or focal-point-safe framing) so technician faces and brand logos remain visible rather than cropped off-center.
     - **`.subpage-hero` & `.subpage-hero__bg`:** Define responsive `min-height` / `aspect-ratio` fallback and `object-position` per mobile viewport so banner subjects aren't clipped.
     - **`.excellence-banner` & `.excellence-banner__bg`:** Adjust mobile `min-height`, padding, `object-position`, and `.excellence-banner__scrim` opacity/gradient so text remains crisp and background imagery frames cleanly.
     - **`.cta-strip`:** Ensure mobile padding, button stacking, and zero overflow at `360px`.
     - **`.site-footer__bg`:** Set explicit `object-position: center bottom` (or `center top` / `max-height` containment) so the stacked mobile footer does not over-zoom/distort `footer-banner.jpg`.
  2. Verify gradient overlays (`.hero__overlay`, `.subpage-hero__overlay`, `.excellence-banner__scrim`) maintain WCAG AA text contrast on mobile.
- **Deliverable:** Exact CSS rule specification for `css/styles.css` (mobile breakpoints only, preserving desktop).

### 3. Frontend Dev — Apply Responsive CSS/HTML Fixes
- **Owner:** Frontend Dev
- **Tasks:**
  1. Implement the UI/UX Designer's mobile CSS rules in `css/styles.css` inside `@media (max-width: 767px)` / `@media (max-width: 479px)` blocks.
  2. If any image requires `width`/`height` attributes, `loading`/`decoding` adjustments, or a `<picture>` / `srcset` / focal-point class in `index.html`, `services.html`, `about.html`, or `contact.html`, apply cleanly without altering desktop layout, typography, or brand colors.
  3. Confirm zero regressions on desktop (`>= 1024px`) and tablet (`768px–1023px`).
- **Deliverable:** Updated `css/styles.css` (and HTML files if needed) ready for QA.

### 4. QA Tester — Android Viewport Verification & Screenshots
- **Owner:** QA Tester
- **Tasks:**
  1. Capture screenshots at both **`360x800`** and **`412x915`** for all 4 pages (`index.html`, `services.html`, `about.html`, `contact.html`) covering:
     - Top hero / subpage-hero section
     - Pre-footer (`.excellence-banner` / `.cta-strip`) and `.site-footer` section
  2. Programmatically verify `0px` horizontal overflow (`scrollWidth <= clientWidth`) on all 4 pages at both viewports.
  3. Visually verify technician faces/logos are not cropped off, gradients keep text readable, and desktop (`1440x900`) layout/colors remain intact.
- **Deliverable:** Pass/fail QA report with screenshot paths and overflow check results.

### 5. DevOps Engineer — Commit & Push
- **Owner:** DevOps Engineer
- **Tasks:**
  1. Review `git status` and `git diff` to ensure only intended files are staged (exclude temporary screenshots if not meant for the repo).
  2. Commit changes with a clear message (e.g., `fix(responsive): make hero and pre-footer/footer images Android responsive`).
  3. Push to `origin main` and confirm clean working tree.
- **Deliverable:** Commit hash and push confirmation on `origin main`.
