# Android Responsive Image & Layout Specification — Business Bay Sri Lanka

**Project:** Business Bay Sri Lanka (`H:\web developments\repair`)  
**Source Audit:** `content/android-image-audit.md`  
**Target Stylesheet:** `css/styles.css`  
**Target HTML Files:** `index.html`, `services.html`, `about.html`, `contact.html`  
**Scope:** Mobile-only (`@media (max-width: 767px)` and `@media (max-width: 479px)`). Desktop (`>= 768px`) layout, spacing, and visual hierarchy remain **100% unchanged**.  
**Brand Palette Preserved:**
- `--bb-navy-deep`: `#06142B`
- `--bb-navy`: `#002048`
- `--bb-cobalt`: `#004A99`
- `--bb-sky`: `#56B4F9`
- `--bb-silver`: `#B8C2CC`

---

## 1. Design Strategy Summary

On Desktop (`>= 768px`), full-bleed `position: absolute; inset: 0; object-fit: cover;` background images work because the containers are wide landscape boxes. On Android (`360x800` and `412x915`), stacked text and CTAs turn those same containers into tall portrait boxes (`0.25:1` to `1.31:1`), cropping `44%–88.4%` of the image width and pushing white headlines directly over technician faces and logos.

**Mobile Fix Architecture (`<= 767px`):**
1. **Stacked Media + Gradient Dissolve (`.hero`, `.subpage-hero`, `.excellence-banner`):** Un-absolute the `.*__bg` image on mobile into a full-width top media frame (`aspect-ratio: 16 / 9` or `2 / 1`) with its overlay/scrim pinned to the exact same top frame, fading smoothly into solid `#06142B` (`var(--bb-navy-deep)`). The headline, copy, and CTAs sit cleanly below the photo on high-contrast `#06142B`.
2. **Subject-Aware `object-position`:** Shift `contact-banner.jpg` to `82% 20%` on mobile so the right-aligned technician's face and hard hat are centered in-frame instead of sliced off.
3. **Top-Anchored Masked Footer Texture (`.site-footer__bg`):** Anchor `footer-banner.jpg` to the top of `.site-footer` at its natural landscape proportion (`aspect-ratio: 16 / 7; max-height: 220px`) with a vertical CSS `mask-image` fade into `#06142B` instead of stretching a narrow 11.6% sliver across `1,454px`.
4. **HTML `width`/`height` Alignment:** Update `<img>` intrinsic dimension attributes across all 4 HTML files to match actual natural pixel dimensions (prevents CLS and ensures accurate browser aspect-ratio calculation).

---

## 2. CSS Specification (`css/styles.css`)

Add or update the following mobile-only media query blocks in `css/styles.css` (without modifying any rules outside `@media (max-width: 767px)` / `@media (max-width: 479px)`).

### 2.1 Home Hero (`.hero` — replaces lines 819–832 in `css/styles.css`)

```css
@media (max-width: 767px) {
  .hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 0 0 2.75rem;
    min-height: auto;
    background-color: var(--bb-navy-deep);
  }

  .hero__bg {
    position: relative;
    inset: auto;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: 50% 18%;
    flex-shrink: 0;
  }

  .hero__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: auto;
    height: auto;
    aspect-ratio: 16 / 9;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(6, 20, 43, 0.06) 0%,
      rgba(6, 20, 43, 0.14) 55%,
      rgba(6, 20, 43, 0.72) 86%,
      #06142B 100%
    );
  }

  .hero > .container {
    position: relative;
    z-index: 2;
    margin-top: -18px;
    padding-top: 4px;
  }

  .hero__content {
    max-width: 100%;
  }

  .hero__actions {
    flex-direction: column;
  }

  .hero__actions .btn {
    width: 100%;
  }
}

@media (max-width: 479px) {
  .hero {
    padding: 0 0 2.25rem;
  }

  .hero__eyebrow {
    font-size: 0.75rem;
    padding: 5px 12px;
    margin-bottom: 12px;
  }

  .hero__title {
    font-size: clamp(1.625rem, 6.5vw, 2rem);
    margin-bottom: 12px;
  }

  .hero__subtitle {
    font-size: 0.9375rem;
    margin-bottom: 20px;
  }

  .hero__trust-chips {
    gap: 8px;
    margin-top: 16px;
  }
}
```

### 2.2 Subpage Heroes (`.subpage-hero` — replaces lines 2434–2439 in `css/styles.css`)

```css
@media (max-width: 767px) {
  .subpage-hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 0 0 36px;
    min-height: auto;
    background-color: var(--bb-navy-deep);
  }

  .subpage-hero__bg {
    position: relative;
    inset: auto;
    width: 100%;
    height: auto;
    aspect-ratio: 2 / 1;
    object-fit: cover;
    object-position: 50% 20%;
    flex-shrink: 0;
  }

  /* Prevent right-side technician face slicing on contact.html */
  .subpage-hero__bg[src*="contact-banner"] {
    object-position: 82% 20%;
  }

  /* Match ultra-wide 2.76:1 about-banner.jpg to minimize horizontal crop */
  .subpage-hero__bg[src*="about-banner"] {
    aspect-ratio: 21 / 9;
    object-position: 50% 22%;
  }

  .subpage-hero__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: auto;
    height: auto;
    aspect-ratio: 2 / 1;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(6, 20, 43, 0.08) 0%,
      rgba(6, 20, 43, 0.18) 55%,
      rgba(6, 20, 43, 0.78) 88%,
      #06142B 100%
    );
  }

  .subpage-hero:has(.subpage-hero__bg[src*="about-banner"]) .subpage-hero__overlay {
    aspect-ratio: 21 / 9;
  }

  .subpage-hero > .container {
    position: relative;
    z-index: 2;
    margin-top: -16px;
    padding-top: 4px;
  }

  .subpage-hero__content {
    max-width: 100%;
  }
}

@media (max-width: 479px) {
  .subpage-hero {
    padding: 0 0 28px;
  }

  .subpage-hero__actions {
    flex-direction: column;
  }

  .subpage-hero__actions .btn {
    width: 100%;
  }
}
```

### 2.3 Pre-Footer Banners (`.excellence-banner` — replaces lines 1600–1604 in `css/styles.css`)

```css
@media (max-width: 767px) {
  .excellence-banner {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 0 0 44px;
    background-color: var(--bb-navy-deep);
  }

  .excellence-banner__bg {
    position: relative;
    inset: auto;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: 50% 18%;
    flex-shrink: 0;
  }

  .excellence-banner__scrim {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: auto;
    height: auto;
    aspect-ratio: 16 / 9;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(6, 20, 43, 0.06) 0%,
      rgba(6, 20, 43, 0.18) 56%,
      rgba(6, 20, 43, 0.80) 88%,
      #06142B 100%
    );
  }

  .excellence-banner__content {
    position: relative;
    z-index: 2;
    padding: 0 16px;
    margin-top: -14px;
  }
}

@media (max-width: 479px) {
  .excellence-banner {
    padding: 0 0 36px;
  }

  .excellence-banner__content .btn {
    width: 100%;
  }
}
```

### 2.4 Footer Background (`.site-footer__bg` — append inside `@media (max-width: 767px)` after line 3282 in `css/styles.css`)

```css
@media (max-width: 767px) {
  .site-footer__bg {
    top: 0;
    left: 0;
    right: 0;
    bottom: auto;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 7;
    max-height: 220px;
    object-fit: cover;
    object-position: 50% 25%;
    opacity: 0.12;
    -webkit-mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 1) 0%,
      rgba(0, 0, 0, 0.45) 55%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 1) 0%,
      rgba(0, 0, 0, 0.45) 55%,
      transparent 100%
    );
  }
}
```

---

## 3. HTML `width` & `height` Attribute Corrections

Update the intrinsic dimensions on the following `<img>` tags so they match the actual image files (eliminating layout shift and aspect-ratio mismatch):

| File | Selector / Image | Current Attributes | Corrected Attributes |
| :--- | :--- | :--- | :--- |
| `index.html` | `.hero__bg` (`assets/images/sl-branded/hero.jpg`) | `width="1600" height="900"` | `width="1376" height="768"` |
| `index.html` | `.excellence-banner__bg` (`assets/images/sl-branded/excellence.jpg`) | `width="1600" height="720"` | `width="1376" height="768"` |
| `services.html` | `.subpage-hero__bg` (`assets/toolhub-ref/services-banner.jpg`) | `width="1600" height="700"` | `width="1600" height="686"` |
| `services.html` | `.excellence-banner__bg` (`assets/toolhub-ref/services-cta.jpg`) | `width="1600" height="720"` | `width="1600" height="1066"` |
| `about.html` | `.subpage-hero__bg` (`assets/toolhub-ref/about-banner.jpg`) | `width="1600" height="700"` | `width="1600" height="579"` |
| `contact.html` | `.subpage-hero__bg` (`assets/toolhub-ref/contact-banner.jpg`) | `width="1600" height="700"` | `width="1600" height="686"` |
| All 4 pages | `.site-footer__bg` (`assets/toolhub-ref/footer-banner.jpg`) | *(missing)* | `width="1600" height="747"` |

---

## 4. Expected Before / After Metrics on Android (`360x800` & `412x915`)

| Page & Section | Asset AR | Before Width Cropped (`360px`) | After Width Cropped (`360px` / `412px`) | Visual Outcome |
| :--- | :--- | :--- | :--- | :--- |
| `index.html` `.hero__bg` | `1.792:1` | **75.4%** (`817.5px` tall) | **0.8%** (`16:9` top frame) | Technician face, hard hat & Business Bay sleeve logo 100% visible above H1. |
| `contact.html` `.subpage-hero__bg` | `2.332:1` | **67.4%** (face sliced) | **14.2%** (`2:1` + `82% 20%` focal) | Right-side technician face & hard hat fully in frame above H1. |
| `about.html` `.subpage-hero__bg` | `2.763:1` | **62.6%** (behind H1) | **15.6%** (`21:9` top frame) | Team & tools clearly visible above H1 with zero text collision. |
| `services.html` `.subpage-hero__bg` | `2.332:1` | **57.0%** | **14.2%** (`2:1` top frame) | Full service scene visible above H1. |
| `index.html` `.excellence-banner__bg` | `1.792:1` | **63.7%** (sleeve clipped) | **0.8%** (`16:9` top frame) | Technician cap, face & full Business Bay sleeve logo visible above H2. |
| `services.html` `.excellence-banner__bg` | `1.501:1` | **57.2%** | **0.0%** horizontal (`16:9` top frame) | All figures visible above H2; buttons stack cleanly at `<= 479px`. |
| All 4 pages `.site-footer__bg` | `2.142:1` | **88.4%** (`1453.7px` stretch) | **0.0%–6.3%** (`16:7` masked top) | Clean top texture fading seamlessly into `#06142B` (`--bb-navy-deep`). |

---

## 5. QA Verification Checklist

After Frontend applies these changes:
1. Verify `360x800` and `412x915` in Playwright/DevTools: zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
2. Confirm `1440x900` Desktop and `768x1024` Tablet layouts are visually identical to pre-fix state.
3. Confirm no white text overlaps technician faces or hard hats on any page on Android.
4. Confirm `contact.html` technician face and `index.html` `.excellence-banner` sleeve logo are completely unclipped.
