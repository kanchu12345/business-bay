# QA Audit Report — Business Bay Sri Lanka (`index.html`)

- **Target URL**: `file:///H:/web%20developments/repair/index.html`
- **Browser**: `C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new` (via Chrome DevTools Protocol)
- **Audit Timestamp**: `2026-12-06T13:43:42Z`
- **Overall Result**: **PASS** (All checks passed across `360x800`, `412x915`, and `1440x900`)

---

## 1. Viewport & Horizontal Overflow (`0px` Target)

| Viewport | `window.innerWidth` | `clientWidth` | `scrollWidth` (Initial) | Initial Overflow | Scrolled Overflow (25% / 50% / 75% / 100%) | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `360x800` (Android) | `360` | `360` | `360` | `0px` | `0px` / `0px` / `0px` / `0px` | **PASS** |
| `412x915` (Android Pixel) | `412` | `412` | `412` | `0px` | `0px` / `0px` / `0px` / `0px` | **PASS** |
| `1440x900` (Desktop) | `1440` | `1425` | `1425` | `0px` | `0px` / `0px` / `0px` / `0px` | **PASS** |

---

## 2. Images, Console/Runtime Errors, Scroll-Reveal & Localization

| Check | `360x800` | `412x915` | `1440x900` | Status |
| --- | --- | --- | --- | --- |
| Loaded `<img>` elements (`brokenImages === 0`) | `27 / 27` (`brokenImages: 0`) | `27 / 27` (`brokenImages: 0`) | `27 / 27` (`brokenImages: 0`) | **PASS** |
| JS `console.error` / `pageerror` | `0` | `0` | `0` | **PASS** |
| Scroll-reveal (`[data-animate].is-visible`) | `50 / 50` visible | `50 / 50` visible | `50 / 50` visible | **PASS** |
| Dubai / UAE / AED in visible body text | `0` matches | `0` matches | `0` matches | **PASS** |
| `Crafted by INFINITE` pill badge | Found; `href="https://infiniteweb.dev/?utm_source=client_footer&utm_medium=credit_badge"`, `rel="noopener"`, `backgroundColor: rgb(11, 19, 30)` (`#0b131e`), `borderRadius: 50px` | Same | Same | **PASS** |

---

## 3. Interactive Feature Tests

| Interactive Test | `360x800` | `412x915` | `1440x900` | Details |
| --- | --- | --- | --- | --- |
| Click `[data-service-key="split-inverter-ac"]` -> `#serviceModal` opens with LKR & `074 113 4881` | **PASS** | **PASS** | **PASS** | `classes: "modal-backdrop open"`, `isOpen: true`, `hasLKR: true`, `hasPhone: true` |
| Click `.flip-card` -> toggles `.is-flipped` & `aria-expanded="true"` | **PASS** | **PASS** | **PASS** | `before: { isFlipped: false, ariaExpanded: "false" }` -> `after: { isFlipped: true, ariaExpanded: "true" }` |
| Click `.filter-pill` (`AC & Cooling`) -> `#reviewsGrid` updates cleanly | **PASS** | **PASS** | **PASS** | `#reviewsGrid` child count updated cleanly from `6` to `2` |
| Submit `#quoteForm` (intercepting `window.open`) -> `https://wa.me/94741134881?text=...` | **PASS** | **PASS** | **PASS** | Captured URL: `https://wa.me/94741134881?text=Hello%20Business%20Bay%20Sri%20Lanka...` |
