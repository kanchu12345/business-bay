# ToolHub (`https://toolhub.ae/`) — 4-Page Multipage Audit

**Inspected URLs (Live HTML + Elementor Post CSS + Headless Chrome Screenshots):**
1. `/` — `https://toolhub.ae/` (Elementor Post `220`, `post-220.css`)
2. `/services/` — `https://toolhub.ae/services/` (Elementor Post `475`, `post-475.css`)
3. `/about-us/` — `https://toolhub.ae/about-us/` (Elementor Post `316`, `post-316.css`)
4. `/contact-us/` — `https://toolhub.ae/contact-us/` (Elementor Post `395`, `post-395.css`)

**Global Templates & Kit:**
- **Header Template:** Elementor HF Post `359` (`post-359.css`) — identical across all 4 pages.
- **Footer Template:** Elementor HF Post `372` (`post-372.css`) — identical across all 4 pages.
- **Global Kit:** Post `1589` (`post-1589.css`) + Astra Theme (`--e-global-color-astglobalcolor0`–`8`).
- **Boxed Container Width:** `1140px` desktop (`1024px` tablet, `767px` mobile).
- **Spam Hygiene:** All third-party injected spam/casino links were ignored/excluded.

---

## 1. Exact Header & Navigation Structure (Identical Across All 4 Pages)

Verified in DOM (`header#masthead`, Template `359`), CSS (`post-359.css`), and headless Chrome renders (`1440px`) across `/`, `/services/`, `/about-us/`, and `/contact-us/`:

### 1.1 Top Utility Bar (`section.elementor-element-128aee86`)
- **Background & Alignment:** Full-width boxed strip (`1140px` inner container), white background, right-aligned inline icon list (`widget.elementor-element-5e251c26`, `elementor-inline-items`, centered on mobile).
- **Spacing & Typography:** `21px` horizontal gap between items (`14px` on mobile), `16px` icons (`7px` right icon padding), text color `#111111` (`--e-global-color-astglobalcolor7`).
- **3 Utility Items (Left to Right):**
  1. `Find location!` (`e-fas-map-marker-alt` SVG) → `https://maps.app.goo.gl/mm3MxJM4QU6RETMQ7`
  2. `contact@toolhub.ae` (`e-fas-envelope` SVG) → `mailto:contact@toolhub.ae`
  3. `+971 555 088 628` (`material-icons md-call` blue phone icon) → `tel:+971555088628`

### 1.2 Main Navigation Bar (`section.elementor-element-640000fe` / Inner `7659f30a`)
- **Background:** Full-width solid medium gray `#7A7A7A` (`background-color: var(--e-global-color-text)` = `#7A7A7A`).
- **Vertical Alignment:** Vertically centered (`align-content: center; align-items: center`), `padding: 0px` on outer column `64ebcde3`.
- **Desktop Column Layout (`min-width: 768px`):**
  1. **Left Column (`62f9046e`, `33%`):** Brand logo `<img>` (`cropped-cropped-web-long-logo-2-1.png`, alt `"Logo - Tool Hub Technical Services"`). Displays the gear-and-wrench emblem + `"TOOL HUB / TECHNICAL SERVICES LLC"` wordmark.
  2. **Center-Right Column (`53f06b23`, `56.226%` desktop, `15%` tablet, `20%` mobile):** Horizontal navigation widget (`57feb3f9`, `nav-menu.default`).
  3. **3rd Column (`046c845`, `10.078%`):** Hidden across all breakpoints (`elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`).
- **Primary Navigation Links (`20px`, color `#111111`, `padding: 16px 0`, horizontal item gap `35px`):**
  - `Home` → `/` (`elementor-item-active` on `/`)
  - `About Us` → `/about-us/` (`elementor-item-active` on `/about-us/`)
  - `Services` → `/services/` (`elementor-item-active` on `/services/`, has 12-item hover dropdown; no visible chevron arrow on desktop bar):
    1. `AC Service` (`/ac-repair-services-dubai/`)
    2. `Plumbing Services` (`/plumbing-service-dubai/`)
    3. `Electrical Services` (`/electrical-services-dubai/`)
    4. `Handyman Services` (`/contact-us/`)
    5. `Water Tank Cleaning` (`/contact-us/`)
    6. `Carpentry Services` (`/contact-us/`)
    7. `Masonry Services` (`/contact-us/`)
    8. `Pest Control Services` (`/contact-us/`)
    9. `Repairs Services` (`/contact-us/`)
    10. `Water Heaters Services` (`/contact-us/`)
    11. `Solar Power` (`/contact-us/`)
    12. `Data Cabling` (`/contact-us/`)
  - `Contact Us` → `/contact-us/` (`elementor-item-active` on `/contact-us/`)
- **Dropdown & Responsive Behavior:**
  - Dropdown panel background `#7A7A7A`, link color `#1e293b`, hover/active background `#FFFFFF` and text `#7A7A7A`, shadow `0px 0px 30px 0px rgba(0, 0, 0, 0.1)`.
  - Collapses to hamburger menu toggle (`28px`, `elementor-nav-menu--dropdown-tablet`) at `<= 1024px`. On mobile (`<= 767px`), logo column expands to `80%` and hamburger column is `20%`.

### 1.3 Shared Global Footer (`footer#colophon`, Template `372`) & Floating Widgets
- **Footer Top (`section.elementor-element-61bc503f`):** `margin-top: 3em; padding-top: 5em`, background overlay `1377599.jpg` (`background-size: contain; opacity: 0.5`). Inner column `33b9db43` pulls up `-8em` (`margin-top: -8em`) and contains banner inner section `35bffd6f` with `bg_footer.png` (`bottom left; contain; opacity: 1`) and `margin-bottom: 5em; padding: 2em`.
- **4-Column Footer Grid (`7e4fe550`, `25%` each, `padding: 2em` desktop / `1em` mobile):**
  1. **Col 1 (`23849f5f`):** Thumbnail logo (`cropped-cropped-web-long-logo-2-1-qsbpob...png`) + company bio paragraph (`#111111`).
  2. **Col 2 (`44011a88`):** `H4` `"Company"` + list (`About Us`, `Article & News`, `Contact Us`, `FAQ`, `Testimonials`).
  3. **Col 3 (`6d496318`):** `H4` `"Services"` + list (`AC Service`, `Handyman Services`, `Water tank cleaning`, `Plumbing Services`, `Electrical Services`, `Carpentry Services`, `Sitemap`).
  4. **Col 4 (`1ff35d0f`):** `H4` `"Head office"` + icon list (`608-6, Elite Business Center, Al Barsha 1, Dubai, UAE`, `contact@toolhub.ae`, `+971-555088628`, `+971-42271022`).
- **Copyright Bar (`3fb6e9bb`, `50/50`, `padding: 1em 0`):**
  - Left: `"Copyright © 2025 ToolHub, All rights reserved. Page designed by Attystick"`
  - Right: `facebook-f` and `instagram` social icons.
- **Floating Widgets (all 4 pages):**
  - **WhatsApp (`#ht-ctc-chat`):** Fixed `bottom: 15px; right: 15px; z-index: 99999999`, `#25D366` circular icon (`50×50px`) + `"WhatsApp us"` label linking to `971555088628`.
  - **Scroll-to-Top (`#ast-scroll-top`):** Astra floating arrow button.

---

## 2. Page-by-Page Section Breakdown

### Page 1: `/` — Homepage (`https://toolhub.ae/`, Post `220`)
**Page `<title>`:** `Home & Commercial Maintenance Solution In Dubai - Tool Hub`

#### Live Visible Sections (Top to Bottom)

1. **Hero Banner (`section.elementor-element-5b6ff473`)**
   - **Layout & Background:** Full-bleed cover image `220804.jpg` (`background-position: center center; background-size: cover`) with diagonal gradient overlay `linear-gradient(135deg, #2A3F51CC 0%, #E74C3C2B 100%)`. Padding: `7em 0em 10em 0em` desktop (`3em 0em 7em 0em` mobile) to accommodate the overlapping 4-pillar cards below.
   - **Content Column (`20d13317`, `margin-right: 50%` desktop / `40%` tablet / `0%` mobile, `padding: 2em`, animation: `fadeInLeft`):**
     - `H1` (`#FFFFFF`): `"Expert Solutions for Every Home Need"`
     - Subtitle (`#D9D1D1`): `"Reliable, affordable, and professional services for a comfortable living space."`
     - CTA Button (`7e320849`, `#EE1111`, `elementor-size-lg`): `"Book Now"` → `/contact-us/`

2. **4-Pillar Highlight Strip (`section.elementor-element-33bd561a` / Inner `f810897`)**
   - **Overlap Layout:** Parent column `217c723f` applies `margin: -7em 0em 0em 0em` so the 4 cards float over the bottom of the hero banner (`padding-bottom: 7em` desktop / `3em` mobile).
   - **Card Grid (`4 × 25%` desktop, `2 × 50%` tablet, `100%` mobile):** Each card has `background-color: #5E5C5C`, `margin: 10px`, `padding: 3em` (`2em` tablet/mobile), `box-shadow: 0px 30px 60px 0px rgba(0, 0, 0, 0.1)`, animation `fadeInDown`, icon size `42px`, `gap: 15px`, title color `#111111`, description color `#FFFFFF`:
     1. **On-Time Service** (`icon-alarm-clock`) — *"Prompt and punctual, ensuring your needs are met without delays."*
     2. **Affordable Pricing** (`icon-wallet1`) — *"Quality services at competitive rates, providing exceptional value."*
     3. **Quality 100%** (`icon-shield11`) — *"Committed to excellence, delivering top-notch services every time."*
     4. **Transparent Billing** (`icon-bill`) — *"Clear, upfront pricing with no hidden costs or surprises."*

3. **"Who We Are" Split Section (`section.elementor-element-3d8e7836`)**
   - **Layout:** Boxed 2-column split (`padding: 0em 0em 7em 0em` desktop, `3em 2em` tablet, `2em 0em` mobile).
   - **Left Column (`16062d59`, `45%` desktop, `margin: -4em 0em 0em -4em`):**
     - Image widget (`367575ac`, animation: `fadeInLeft`) displaying `19395.jpg` (`height: 550px` desktop / `400px` tablet / `200px` mobile, `object-fit: cover`) offset by `padding: 3em 0em 0em 3em` over decorative top-left background `pattern_small.png` (`background-size: 125px auto`, `75px` mobile).
   - **Right Column (`6375408c`, `55%` desktop, animation: `fadeInRight`):**
     - Solid `#7A7A7A` card offset downward (`margin: 5em 0em 0em 0em; padding: 4em` desktop, `margin: 0; padding: 2em` tablet/mobile):
       - `H6` eyebrow: `"Who we are"`
       - `H2`: `"Dedicated Professionals Committed to Your Satisfaction"`
       - Paragraph 1 (`#F0F5FA`): *"Tool Hub is a trusted technical services provider based in Dubai, specializing in a wide range of home and commercial maintenance solutions. Our team of skilled professionals is dedicated to delivering top-quality services, from AC repair and plumbing to pest control and renovations."*
       - Paragraph 2: *"We pride ourselves on our commitment to customer satisfaction, ensuring every project is handled with care, precision, and transparency. Choose Tool Hub for reliable, efficient, and affordable service that meets all your technical needs."*
       - Button (`6a890ca4`, `#EE1111`): `"Contact Us"` → `/contact-us/`

4. **Comprehensive Solutions CTA Strip (`section.elementor-element-5e1cf401` / Inner `54392ad2`)**
   - **Layout & Background:** Inner section `54392ad2` (`padding: 2em`, animation: `fadeInUp`) with `bg_header.png` overlay (`opacity: 0.2`), 2 vertically centered columns (`50/50`):
     - Left (`5ebb16e2`, `padding: 1em`): Centered `H2` (`#54595F`): `"Comprehensive Solutions for Every Technical Need"`
     - Right (`50c98e4a`, `padding: 1em`): Button (`112dad3d`, `#EE1111`, text `#FFFFFF`): `"Learn more"` → `https://toolhub.ae/services`

5. **Annual Maintenance Contracts (`section.elementor-element-2621a14` / Inner `14b1fd78`)**
   - **Layout:** `padding: 5em 0em` desktop (`0em 0em 2em` tablet, `2em 0em` mobile), 2 columns (`50/50`):
     - Left (`66b6369d`, `padding: 2em`, animation: `fadeInLeft`): Centered `H6` `"Annual Maintenance Contracts"` + centered `H2` (`25px`) `"Reliable Care, Year-Round Peace of Mind"`.
     - Right (`28c973de`, `padding: 2em`, animation: `fadeInRight`): Paragraph (*"Our Annual Maintenance Contracts offer you consistent, hassle-free service throughout the year. Enjoy peace of mind knowing that your systems and appliances are well-maintained, with priority service and reduced rates for any necessary repairs."*) + Button (`41ca5643`, `#EE1111`): `"Contact Us"` → `/contact-us/`

6. **Excellence in Every Detail Banner (`section.elementor-element-46b9d978`)**
   - **Layout & Background:** Narrow centered container (`max-width: 720px`), `padding: 7em 0em` desktop (`2em 0em` mobile), background overlay `34076.jpg` (`background-size: cover; opacity: 0.4`).
   - **Content (`12fe329a`, `padding: 2em`, animation: `zoomIn`):**
     - Centered `H2` (`#0D0000`): `"Excellence in Every Detail, Guaranteed Quality"`
     - Centered paragraph (`#1e293b`): *"At Tool Hub, we ensure that every service we provide meets the highest standards of quality, meticulously addressing every detail to guarantee your complete satisfaction."*

> **Hidden Template Sections on `/` (Present in DOM with `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`, NOT displayed):**
> - `62ada25`: AC Service Showcase (`d036e870...jpg` — returns 404 on origin)
> - `0bd5ecf` (`fae2cf0`, `7d8ab36`): 8 AC Flip-Box cards (containing placeholder Lorem Ipsum back text)
> - `04df976`: Testimonials Carousel (containing Lorem Ipsum & 3 stock avatars)
> - `5dfe650`: FAQ Accordion (placeholder car repair text)
> - `969c87b`: Blog post card (*"Top Signs Your AC Needs Cleaning and Maintenance"*, `istockphoto-1437896577-612x612-1.jpg`)
> - `7ced479`: Dark contact form ("Request Demo" template placeholder)

---

### Page 2: `/services/` — Services (`https://toolhub.ae/services/`, Post `475`)
**Page `<title>`:** `Our Services In Dubai | Comprehensive Care for Every Home and Business Need`

#### Live Visible Sections (Top to Bottom)

1. **Page Hero Banner (`section.elementor-element-7005cc03` / Inner `6a64472d`)**
   - **Layout & Background:** Full-bleed cover image `28244.jpg` (chrome faucet with running water, `background-position: center center; background-size: cover`), `min-height: 75vh`, `padding: 60px 0px`. Dark overlay: `background-color: rgba(24,31,43,0.79); opacity: 0.73`.
   - **Content (`3c7cec3a` `padding: 30px`, inner `6a64472d` `max-width: 670px`, centered):**
     - `H5` eyebrow: `"Services"` (`Karla`, `16px`, `700`, uppercase, `letter-spacing: 1.6px`, `rgba(255,255,255,0.93)`)
     - `H1`: `"Comprehensive Care for Every Home and Business Need"` (`Prata`, `59px`, `400`, `line-height: 92px`, `#ffffff`)
     - Intro paragraph: `"Our wide range of services ensures that your home and business are always in expert hands, from routine maintenance to major repairs and renovations."` (`Hind`, `15px`, `line-height: 26px`, `padding-left: 40px` desktop, `rgba(255,255,255,0.93)`)

2. **Services Intro & 12-Card Grid (`section.elementor-element-6581ac65`)**
   - **Section Backdrop & Container:** Fixed-attachment parallax photo (`rawpixel-799380-unsplash.jpg`, `background-attachment: fixed` on `>=1025px`), light frosted overlay `background-color: #f5f7fa; opacity: 0.97`. Centered container `max-width: 1040px`, `padding: 80px 0px` desktop (`40px 0px` mobile).
   - **Header Stack (`12b1d44f`, `12px` widget gap, centered):**
     - `H2` eyebrow (`1730572d`, `fadeIn`, delay `50ms`): `"Complete Solutions for Your Every Need"` (`Roboto`, `0.875rem`, `500`, uppercase, `letter-spacing: 1.5px`)
     - `H2` main title (`20a0ea87`, `fadeIn`, delay `100ms`): `"Our Services"` (`Roboto`, `3rem` desktop / `2.5rem` mobile, `500`, `rgba(0,0,0,0.8)`)
     - Intro paragraph (`fce760b`): *"Tool Hub’s House Repairs cover a wide range of services to keep your home in top shape. From fixing structural issues to addressing minor damages, our skilled team provides prompt and reliable repairs..."* (`1.4rem`, `#777777`, `padding: 0 24px`)
     - `H2` summary statement (`6854d3b0`, `fadeIn`, delay `150ms`): *"At Tool Hub, we offer a full spectrum of services to keep your home and business running smoothly..."* (`1.1rem`, `400`, `rgba(0,0,0,0.54)`)
   - **12-Card Grid (4 Inner-Section Rows × 3 Columns `33%` each, `text-align: start`):**
     - **Card Styling (per column):** White `#ffffff` background, `margin: 20px` desktop (`15px` tablet, `0 0 20px 0` mobile), `padding: 0px`, `fadeIn` entrance animation, hover elevation `box-shadow: 0px 4px 8px 0px rgba(0,0,0,0.1)`.
     - **Card Anatomy:** Top full-width thumbnail `<img>` → `H2` uppercase title (`Roboto`, `1.5rem`, `400`, `#333333`, `padding: 24px 24px 0`) → description paragraph (`0.875rem`, `#777777`, `padding: 0 24px`) → `"Book Now"` CTA button (`#EE1111`, `elementor-size-sm`) → `https://wa.me/971555088628`.
     - **Row 1 (`7cf68529`):**
       1. `AC SERVICE` (`56718-*.jpg`)
       2. `HANDYMAN` (`5088-*.jpg`)
       3. `PLUMBING` (`277854-*.jpg`)
     - **Row 2 (`65bd9fe`):**
       4. `CARPENTRY` (`2151352607-*.jpg`)
       5. `ELECTRICAL` (`7947-*.jpg`)
       6. `MASONRY` (`148451-*.jpg`)
     - **Row 3 (`949dcea`):**
       7. `PEST CONTROL` (`259857-*.jpg`)
       8. `REPAIRS` (`22506-*.jpg`)
       9. `WATER HEATERS` (`41195-*.jpg`)
     - **Row 4 (`5cbd765`):**
       10. `WATER TANKS` (`14178-*.jpg`)
       11. `SOLAR POWER` (`40436-*.jpg`)
       12. `DATA CABLING` (`4756-*.jpg`)

---

### Page 3: `/about-us/` — About Us (`https://toolhub.ae/about-us/`, Post `316`)
**Page `<title>`:** `About Us - Your Trusted Partner in Quality Services In Dubai`

#### Live Visible Sections (Top to Bottom)

1. **Page Hero Banner (`section.elementor-element-5b5485f2` / Inner `37b71c7b`)**
   - **Layout & Background:** Full-bleed monochrome technician photo (`3559.jpg`, bearded tradesperson in hard hat holding hammer, `background-position: center center; background-size: cover`), `min-height: 75vh`, `padding: 60px 0px`. Dark overlay: `background-color: rgba(24,31,43,0.79); opacity: 0.73`.
   - **Hero Content (`50d4c8eb` `padding: 30px`, inner `37b71c7b` `max-width: 670px`, centered):**
     - `H5` eyebrow (`529f1e93`): `"About Us"` (`Karla`, `16px`, `700`, uppercase, `letter-spacing: 1.6px`, `rgba(255,255,255,0.93)`)
     - `H1` (`36715c74`): `"Your Trusted Partner in Quality Service"` (`Prata`, `82px`, `400`, `line-height: 92px`, `#ffffff`)
     - Intro paragraph (`34b4618a`): `"At Tool Hub, we’re dedicated to providing top-tier technical services with a focus on reliability, quality, and customer satisfaction."` (`Hind`, `15px`, `line-height: 26px`, `padding-left: 40px` desktop, `rgba(255,255,255,0.93)`)

2. **5 Editorial Narrative Blocks (Centered Boxed Containers `max-width: 1140px`, white background)**
   *(Structured as 5 consecutive vertical Elementor Flexbox Containers `e-con e-con-boxed` directly below the hero banner, each with a centered `H2` heading and full-width body copy; no cards, icons, or entrance animations):*
   1. **Container `bf81ba5` — `H2`: `"Tool Hub - Who We Are"`** (`4331cee`, `text-align: center`) + 3 paragraphs (`f598a99`) detailing Tool Hub Dubai's multi-trade services, upfront pricing transparency, and reliability.
   2. **Container `09f7a1c` — `H2`: `"Our Aim"`** (`789c36b`, `text-align: center`) + 1 paragraph (`98ffaf7`) on being the go-to technical service partner with seamless execution and lasting client relationships.
   3. **Container `a13dceb` — `H2`: `"Our Vision"`** (`28fe1ae`, `text-align: center`) + 1 paragraph (`9f1dd38`) on setting the standard for excellence in Dubai through innovation, quality, and integrity.
   4. **Container `d8f1820` — `H2`: `"Our Mission"`** (`9b73b53`, `text-align: center`) + 1 paragraph (`eb19d89`) on efficient, affordable solutions with reliability, transparency, and customer satisfaction.
   5. **Container `009b9ff` — `H2`: `"Our Promise"`** (`03e173c`, `text-align: center`) + 1 paragraph (`51f1523`) guaranteeing timely, tailored solutions with clear communication and no hidden costs.

> **Hidden Template Sections on `/about-us/` (Present in DOM with `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`, NOT displayed):**
> - `633462d`: Hidden Testimonials Carousel (Lorem Ipsum + 3 stock avatars)
> - `066cc91`: Hidden dark "Request Demo" contact form section

---

### Page 4: `/contact-us/` — Contact Us (`https://toolhub.ae/contact-us/`, Post `395`)
**Page `<title>`:** `Contact Us - Expert Solutions for Every Home Need`

#### Live Visible Sections (Top to Bottom)

1. **Page Hero Banner (`section.elementor-element-311d2136` / Inner `2802a988`)**
   - **Layout & Background:** Full-bleed technician photo (`92577.jpg`, technician in white hard hat and orange hoodie with arms crossed against dark charcoal backdrop, `background-position: center center; background-size: cover`), `min-height: 75vh`, `padding: 60px 0px`. Dark overlay: `background-color: rgba(24,31,43,0.79); opacity: 0.73`.
   - **Hero Content (`5c79c583` `padding: 30px`, inner `2802a988` `max-width: 670px`, centered):**
     - `H5` eyebrow (`3a5e5b06`): `"Contact Us"` (`Karla`, `16px`, `700`, uppercase, `letter-spacing: 1.6px`, `rgba(255,255,255,0.93)`)
     - `H1` (`79beed63`): `"Connecting You to Expert Solutions"` (`Prata`, `82px` desktop / `62px` tablet / `40px` mobile, `400`, `line-height: 92px` / `72px` / `50px`, `#ffffff`)
     - Intro paragraph (`1a1a368c`): `"We’re here to assist with all your technical service needs—reach out to us today for prompt, professional support."` (`Hind`, `15px`, `line-height: 26px`, `padding-left: 40px` desktop, `rgba(255,255,255,0.93)`)
     - **Hero CTA Button (`483170e7`, `padding-top: 40px`, `z-index: 66`):** `"Contact"` → `https://wa.me/971555088628`. Styled with sharp corners (`border-radius: 0px`), `background-color: #ffffff`, `color: #16202f`, `font-family: "Karla"`, `13px`, `700`, uppercase, `letter-spacing: 1.3px`, `padding: 19px 47px`, `box-shadow: 0px 0px 51px 0px rgba(22,32,47,0.11)`, `border: 2px solid rgba(22,32,47,0.02)`. Hover: transparent bg, `#ffffff` text and border.

2. **Contact Form & Info Split (`section.elementor-element-1a2b24f6`)**
   - **Layout:** `padding: 7em 0em` desktop (`3em 1em` tablet, `0em` mobile), asymmetric 2-column split (`55%` / `45%` on `>= 768px`):
   - **Left Column (`45f22066`, `55%`, animation: `fadeInLeft`):**
     - Dark card (`background-color: #111111`, `box-shadow: 0px 30px 60px 0px rgba(0, 0, 0, 0.1)`, `padding: 3em` desktop / `2em` tablet).
     - `H6` (`5548bf1b`, `#FFFFFF`): `"Send us a message"`
     - `H2` (`106d20e6`, `#F0F5FA`): `"Get in touch with us."`
     - **Elementor Pro Form (`498868c5`, `10px` column/row gaps):**
       - Row 1 (`50%` + `50%`): `Name` (`text`) | `Company` (`text`)
       - Row 2 (`50%` + `50%`): `Phone` (`tel`) | `Email` (`email`, required)
       - Row 3 (`100%`): `Subject` (`text`, required)
       - Row 4 (`100%`): `Message` (`textarea`)
       - Submit Button (`#EE1111` global button style): `"Send Message"`
   - **Right Column (`5f0f4dac`, `45%`, `padding: 3em` desktop / `2em` tablet, animation: `fadeInRight`):**
     - `H2` (`73199979`): `"Contact Info"`
     - Intro paragraph (`bc688f9`): *"Stay connected with Tool Hub for updates, expert advice, and seamless service—let’s keep your home and business running smoothly together."*
     - Divider (`448d9bc8`, `1px solid`, `100%` width)
     - **3 Stacked Icon Boxes (`gap: 15px`, `align-items: start`, `icon-size: 35px` desktop / `21px` tablet):**
       1. `Corporate Office` (`H4`, `icon-map-marker1` stacked square): `"608-6, Elite Business Center, Al Barsha 1, Dubai. UAE."`
       2. `Email us` (`H4`, `lnr-envelope` stacked square): `"Contact@toolhub.ae"`
       3. `Call us` (`H4`, `icon-phone-handset` square, `22px` description): `"+971 555 088 628"` + `"+971 4227 1022"`
     - Divider (`7c1b722b`, `1px solid`, `100%` width)
     - Inline social row (`padding: 10px` each, `width: auto`): `H4` `"Follow us :"` + Social Icons (`facebook-f` → `https://www.facebook.com/profile.php?id=61558575941480`, `instagram` → `https://www.instagram.com/toolhub.ae/`).

3. **Full-Width Google Map Embed (`section.elementor-element-100e84b9`, animation: `fadeInUp`)**
   - **Overlap:** `margin-top: 0em; margin-bottom: -3em;` (tucks slightly into the footer top spacing).
   - **Widget (`36ad5d2b`, `google_maps.default`):** Embedded Google Maps `<iframe>` (`height: 580px` desktop, `425px` tablet, `400px` mobile) pinned to `608-6, Elite Business Center, Al Barsha 1, Dubai. UAE.` (`z=17`).

---

## 3. Complete Image Slots Inventory & Local Reference Verification

All legitimate visible images on `/about-us/` and `/contact-us/` (`3559.jpg` and `92577.jpg`) were verified against `H:\web developments\repair\assets\toolhub-ref\` and **both are already present and exact-byte-matched** (`about-banner.jpg` = `70,653` bytes; `contact-banner.jpg` = `91,995` bytes). No additional legitimate photos exist on `/about-us/` or `/contact-us/`.

| Page | Section / Slot | Source URL on `toolhub.ae` | Status / Size | Local File (`assets/toolhub-ref/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Global Header** | Navbar Brand Logo | `.../2024/04/cropped-cropped-web-long-logo-2-1.png` | `200 OK` | *(ToolHub brand logo — replaced by Business Bay logo)* |
| **Global Footer** | Footer Background Texture | `.../2024/08/1377599.jpg` | `200 OK` (`64,353 B`) | `footer-banner.jpg` |
| **Global Footer** | Footer Corner Illustration | `.../2024/08/bg_footer.png` | `200 OK` (`9,267 B`) | `bg_footer.png` |
| **`/` (Home)** | Hero Banner Background | `.../2024/08/220804.jpg` | `200 OK` (`186,797 B`) | `hero.jpg` |
| **`/` (Home)** | Who We Are Photo | `.../2024/08/19395.jpg` | `200 OK` (`346,523 B`) | `who-we-are.jpg` |
| **`/` (Home)** | Who We Are Dot Pattern | `.../2024/08/pattern_small.png` | `200 OK` (`1,034 B`) | `pattern_small.png` |
| **`/` (Home)** | Solutions CTA Overlay | `.../2024/08/bg_header.png` | `200 OK` (`43,273 B`) | `bg_header.png` |
| **`/` (Home)** | Excellence Banner Bg | `.../2024/08/34076.jpg` | `200 OK` (`111,753 B`) | `excellence.jpg` |
| **`/` (Home)** *(hidden)* | AC Showcase Photo | `.../2025/01/d036e870-162e-4147-a144-923f0e6b0404.jpg` | `404` on origin | *(broken on origin)* |
| **`/` (Home)** *(hidden)* | Blog Post Thumbnail | `.../2025/03/istockphoto-1437896577-612x612-1.jpg` | `200 OK` (`30,836 B`) | `blog-ac-cleaning.jpg` |
| **`/services/`** | Hero Banner Background | `.../2024/08/28244.jpg` | `200 OK` (`72,698 B`) | `services-banner.jpg` |
| **`/services/`** | Services Grid Fixed Bg | `.../2024/08/rawpixel-799380-unsplash.jpg` | `200 OK` (`292,784 B`) | `services-cta.jpg` |
| **`/services/`** | Card 1: AC SERVICE | `.../elementor/thumbs/56718-qsm13...jpg` | `200 OK` (`45,964 B`) | `svc-ac.jpg` |
| **`/services/`** | Card 2: HANDYMAN | `.../elementor/thumbs/5088-qsm161...jpg` | `200 OK` (`44,672 B`) | `svc-handyman.jpg` |
| **`/services/`** | Card 3: PLUMBING | `.../elementor/thumbs/277854-qsm17...jpg` | `200 OK` (`40,036 B`) | `svc-plumbing.jpg` |
| **`/services/`** | Card 4: CARPENTRY | `.../elementor/thumbs/2151352607-qsm19...jpg` | `200 OK` (`43,286 B`) | `svc-carpentry.jpg` |
| **`/services/`** | Card 5: ELECTRICAL | `.../elementor/thumbs/7947-qsm1bj...jpg` | `200 OK` (`41,582 B`) | `svc-electrical.jpg` |
| **`/services/`** | Card 6: MASONRY | `.../elementor/thumbs/148451-qsm1d...jpg` | `200 OK` (`44,695 B`) | `svc-masonry.jpg` |
| **`/services/`** | Card 7: PEST CONTROL | `.../elementor/thumbs/259857-qsm1g...jpg` | `200 OK` (`35,653 B`) | `svc-pest-control.jpg` |
| **`/services/`** | Card 8: REPAIRS | `.../elementor/thumbs/22506-qsm1i3...jpg` | `200 OK` (`40,139 B`) | `svc-repairs.jpg` |
| **`/services/`** | Card 9: WATER HEATERS | `.../elementor/thumbs/41195-qsm1jd...jpg` | `200 OK` (`37,724 B`) | `svc-water-heaters.jpg` |
| **`/services/`** | Card 10: WATER TANKS | `.../elementor/thumbs/14178-qsm1kp...jpg` | `200 OK` (`46,387 B`) | `svc-water-tanks.jpg` |
| **`/services/`** | Card 11: SOLAR POWER | `.../elementor/thumbs/40436-qsm1ls...jpg` | `200 OK` (`29,488 B`) | `svc-solar-power.jpg` |
| **`/services/`** | Card 12: DATA CABLING | `.../elementor/thumbs/4756-qsm1nj...jpg` | `200 OK` (`39,520 B`) | `svc-data-cabling.jpg` |
| **`/about-us/`** | Hero Banner Background | `.../2024/08/3559.jpg` | `200 OK` (`70,653 B`) | `about-banner.jpg` |
| **`/about-us/`** *(hidden)* | Template Testimonial Avatars (×3) | `.../2025/01/pexels-photo-937481...png`, `linkedin-sales-navigator...jpg`, `thought-catalog...jpg` | Unused Lorem Ipsum | *(not downloaded — hidden template block)* |
| **`/contact-us/`** | Hero Banner Background | `.../2024/08/92577.jpg` | `200 OK` (`91,995 B`) | `contact-banner.jpg` |
