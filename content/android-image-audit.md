# Android Responsive Image Audit — Hero & Footer-Area Sections

**Project:** Business Bay Sri Lanka (`H:\web developments\repair`)  
**Pages Audited:** `index.html`, `services.html`, `about.html`, `contact.html`  
**Stylesheet Inspected:** `css/styles.css`  
**Viewports Tested (Playwright / Headless Edge, `deviceScaleFactor: 2`, `isMobile: true`):**
- `360x800` (Standard Android)
- `412x915` (Large Android / Pixel / Galaxy)

---

## Executive Summary

All hero banners (`.hero`, `.subpage-hero`), pre-footer banners (`.excellence-banner`), and the footer background texture (`.site-footer__bg`) use wide landscape images (`1.50:1` to `2.76:1`) inside `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;` containers. On Android viewports (`360px` and `412px` wide), stacked text/buttons make these containers tall portrait boxes (`0.25:1` to `1.31:1`), while `css/styles.css` contains **zero** `@media (max-width: 767px)` overrides for any `.*__bg` image (`object-position`, `object-fit`, mobile `<picture>`/`srcset` crops, or scrim contrast).

As a result, **44.0% to 88.4% of the horizontal image width is cropped off** on Android, causing:
1. **Sliced faces/subjects** (e.g., technician's face cut in half on `contact.html`; Business Bay sleeve logo sliced on `index.html` `.excellence-banner`).
2. **Severe zoom & subject-behind-text collisions** (technician's face/helmet sits directly behind white H1/H2 headlines on `index.html`, `about.html`, and `.excellence-banner`).
3. **Extreme vertical stretching of a narrow center sliver** in `.site-footer__bg` (only `11.6%`–`14.0%` of image width remains visible across a `1370px`–`1454px` tall footer).

---

## Measured Metrics by Page & Viewport

### 1. `360x800` Viewport

| Page | Section & Image Class | Asset (`naturalW x naturalH`, AR) | Rendered (`W x H`, AR) | `object-fit` / `object-position` | Width Cropped | Horizontal Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `index.html` | `.hero` / `.hero__bg` | `assets/images/sl-branded/hero.jpg` (`1376x768`, `1.792`) | `360 x 817.5` (`0.440`) | `cover` / `50% 20%` | **75.4%** (`24.6%` visible) | No |
| `index.html` | `.excellence-banner` / `.excellence-banner__bg` | `assets/images/sl-branded/excellence.jpg` (`1376x768`, `1.792`) | `360 x 552.9` (`0.651`) | `cover` / `50% 20%` | **63.7%** (`36.3%` visible) | No |
| `index.html` | `.site-footer` / `.site-footer__bg` | `assets/toolhub-ref/footer-banner.jpg` (`1600x747`, `2.142`) | `360 x 1453.7` (`0.248`) | `cover` / `50% 50%` | **88.4%** (`11.6%` visible) | No |
| `services.html` | `.subpage-hero` / `.subpage-hero__bg` | `assets/toolhub-ref/services-banner.jpg` (`1600x686`, `2.332`) | `360 x 359.2` (`1.002`) | `cover` / `50% 20%` | **57.0%** (`43.0%` visible) | No |
| `services.html` | `.excellence-banner` / `.excellence-banner__bg` | `assets/toolhub-ref/services-cta.jpg` (`1600x1066`, `1.501`) | `360 x 559.8` (`0.643`) | `cover` / `50% 20%` | **57.2%** (`42.8%` visible) | No |
| `services.html` | `.site-footer` / `.site-footer__bg` | `assets/toolhub-ref/footer-banner.jpg` (`1600x747`, `2.142`) | `360 x 1453.7` (`0.248`) | `cover` / `50% 50%` | **88.4%** (`11.6%` visible) | No |
| `about.html` | `.subpage-hero` / `.subpage-hero__bg` | `assets/toolhub-ref/about-banner.jpg` (`1600x579`, `2.763`) | `360 x 348.6` (`1.033`) | `cover` / `50% 20%` | **62.6%** (`37.4%` visible) | No |
| `about.html` | `.site-footer` / `.site-footer__bg` | `assets/toolhub-ref/footer-banner.jpg` (`1600x747`, `2.142`) | `360 x 1453.7` (`0.248`) | `cover` / `50% 50%` | **88.4%** (`11.6%` visible) | No |
| `contact.html` | `.subpage-hero` / `.subpage-hero__bg` | `assets/toolhub-ref/contact-banner.jpg` (`1600x686`, `2.332`) | `360 x 472.9` (`0.761`) | `cover` / `50% 20%` | **67.4%** (`32.6%` visible) | No |
| `contact.html` | `.site-footer` / `.site-footer__bg` | `assets/toolhub-ref/footer-banner.jpg` (`1600x747`, `2.142`) | `360 x 1453.7` (`0.248`) | `cover` / `50% 50%` | **88.4%** (`11.6%` visible) | No |

### 2. `412x915` Viewport

| Page | Section & Image Class | Rendered (`W x H`, AR) | `object-fit` / `object-position` | Width Cropped |
| :--- | :--- | :--- | :--- | :--- |
| `index.html` | `.hero` / `.hero__bg` | `412 x 723.0` (`0.570`) | `cover` / `50% 20%` | **68.2%** (`31.8%` visible) |
| `index.html` | `.excellence-banner` / `.excellence-banner__bg` | `412 x 484.5` (`0.850`) | `cover` / `50% 20%` | **52.5%** (`47.5%` visible) |
| `index.html` | `.site-footer` / `.site-footer__bg` | `412 x 1369.9` (`0.301`) | `cover` / `50% 50%` | **86.0%** (`14.0%` visible) |
| `services.html` | `.subpage-hero` / `.subpage-hero__bg` | `412 x 315.6` (`1.305`) | `cover` / `50% 20%` | **44.0%** (`56.0%` visible) |
| `services.html` | `.excellence-banner` / `.excellence-banner__bg` | `412 x 491.4` (`0.838`) | `cover` / `50% 20%` | **44.1%** (`55.9%` visible) |
| `services.html` | `.site-footer` / `.site-footer__bg` | `412 x 1369.9` (`0.301`) | `cover` / `50% 50%` | **86.0%** (`14.0%` visible) |
| `about.html` | `.subpage-hero` / `.subpage-hero__bg` | `412 x 315.6` (`1.305`) | `cover` / `50% 20%` | **52.8%** (`47.2%` visible) |
| `contact.html` | `.subpage-hero` / `.subpage-hero__bg` | `412 x 453.6` (`0.908`) | `cover` / `50% 20%` | **61.1%** (`38.9%` visible) |

*(Note: `.amc-tier-card__img` on `index.html` renders in a `328x160` / `380x160` landscape box (`2.06:1` / `2.39:1`) with only `11.6%` width / `2.4%` height cropped, so it is well-proportioned. `.cta-strip` on `about.html` has no background image.)*

---

## Specific Issues Found

### Issue 1: Home Hero (`.hero__bg` in `index.html`, `css/styles.css` lines 721–832)
- **Extreme portrait aspect-ratio mismatch:** `hero.jpg` (`1376x768`, `1.792:1`) is placed in a `360 x 817.5px` (`0.440:1`) container at `360x800` (taller than the entire viewport) and `412 x 723px` (`0.570:1`) at `412x915`.
- **75.4% horizontal crop:** Only the center `24.6%` of the photo is visible at `360px`, zooming tightly onto the technician's face/hard hat directly behind the white H1 headline and eyebrow pill while cropping out the surrounding workspace/equipment.
- **No mobile image/layout separation:** No `@media (max-width: 767px)` rule exists for `.hero__bg` or `.hero__overlay` to adjust framing, darken the scrim further, or stack/reveal a dedicated mobile crop/card image above or below the copy.
- **HTML dimension attribute mismatch:** `index.html` line 264–265 specifies `width="1600" height="900"`, while `hero.jpg` is actually `1376x768`.

### Issue 2: Contact Sub-Page Hero Face-Slicing (`.subpage-hero__bg` in `contact.html`, `css/styles.css` lines 2352–2439)
- **Technician's face cut in half at right edge:** `contact-banner.jpg` (`1600x686`, `2.332:1`) has the technician positioned on the right side of the frame, but `.subpage-hero__bg` hardcodes `object-position: center 20%` (`50% 20%`).
- At `360x800` (`472.9px` tall due to the two stacked CTA buttons) and `412x915` (`453.6px` tall), **67.4%** and **61.1%** of the width is cropped, slicing the right half of the technician's face and hard hat off the right edge of the viewport.

### Issue 3: About & Services Sub-Page Heroes (`.subpage-hero__bg` in `about.html`, `services.html`)
- **Ultra-wide assets in square/portrait mobile containers:** `about-banner.jpg` is `1600x579` (`2.763:1`) and `services-banner.jpg` is `1600x686` (`2.332:1`).
- On `about.html` (`360x800`), **62.6%** of width is cropped, placing the worker's face and hammer directly behind the white H1 text (`Your Trusted Partner in Quality Property Care`). Also `about.html` line 196 declares `height="700"` vs actual `579px`.
- On `services.html` (`360x800`), **57.0%** of width is cropped, leaving only a dark cropped faucet silhouette behind the text.

### Issue 4: Pre-Footer Banners (`.excellence-banner__bg` in `index.html` & `services.html`, `css/styles.css` lines 1552–1604)
- **`index.html` (`excellence.jpg`, `1376x768`):** Rendered at `360 x 552.9px` (`63.7%` width cropped) and `412 x 484.5px` (`52.5%` width cropped). The technician's cap and face sit directly behind the centered H2 (`Excellence in Every Detail, Guaranteed Quality`), and at `412px` the Business Bay uniform logo on his right sleeve is partially cut off (`"Bu / Ba"`) at the right edge.
- **`services.html` (`services-cta.jpg`, `1600x1066`):** Rendered at `360 x 559.8px` (`57.2%` width cropped) and `412 x 491.4px` (`44.1%` width cropped). Side figures are clipped at the left/right edges while the center figure sits behind the white text.

### Issue 5: Footer Background Banner (`.site-footer__bg` on all 4 pages, `css/styles.css` lines 1870–1875 & 3264–3282)
- **88.4% width cropped & extreme vertical stretch:** Because `.footer-grid` stacks into a single column on mobile (`@media (max-width: 767px)`), `.site-footer` grows to `1453.7px` tall at `360x800` (`0.248:1` AR) and `1369.9px` tall at `412x915` (`0.301:1` AR).
- `.site-footer__bg` (`footer-banner.jpg`, `1600x747`, `2.142:1`) uses `object-fit: cover; object-position: 50% 50%;` with no mobile override, leaving only **11.6%–14.0%** of the image width visible and stretching that narrow center sliver vertically across ~1,400px as an indistinct dark shape behind the footer links.

---

## Recommended Fixes (For Frontend / Design)

1. **Add mobile-specific `object-position` & responsive framing in `css/styles.css` (`@media (max-width: 767px)`):**
   - For `contact.html` (`.subpage-hero`), shift `object-position` toward the subject (e.g., `72% 20%` or `right 20%`) or use a dedicated mobile `<picture>` crop so the technician's face is not sliced off.
   - For `.hero`, `.subpage-hero`, and `.excellence-banner`, either provide portrait/square mobile crops via `<picture><source media="(max-width: 767px)" ...></picture>` or reduce vertical padding/content height on mobile and strengthen `.hero__overlay` / `.excellence-banner__scrim` opacity on small screens so white text never competes with facial features.
2. **Fix `.site-footer__bg` on mobile (`@media (max-width: 767px)`):**
   - Hide `.site-footer__bg` on mobile (`display: none;`) or pin it to a fixed `max-height` / `background-size` top/bottom strip rather than stretching a `2.14:1` wide banner across a `1454px`-tall stacked mobile footer.
3. **Correct `width`/`height` HTML attributes:**
   - Update `index.html` `.hero__bg` (`1376x768`) and `about.html` `.subpage-hero__bg` (`1600x579`) to match actual natural dimensions.
