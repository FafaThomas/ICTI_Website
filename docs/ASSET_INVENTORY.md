# Asset inventory: iControlTech Inc. website

**Phase 1, 30 November 2026.** Every image, logo, font and source file in the project, what uses it, and its condition. Nothing was deleted, renamed or converted to produce this list. See [DISCOVERY_AUDIT.md](DISCOVERY_AUDIT.md) for context.

## 1. How images are organised

The project keeps two copies of most images:

| Folder | Contents | Files | Size | Used by the page |
|---|---|---|---|---|
| `Images/` (and its subfolders) | The original PNG/JPG files, as supplied | ~110 | 7.6 MB total (including `Images/web/`) | Only 5 banner photos (BannerPhoto2, 4, 5, 6, 7.jpg) |
| `Images/web/` | WebP copies made in 2026, sized for the page | 98 | 1.3 MB | Everything else |

The originals are the master copies and should stay. A WebP copy was kept only when it was at least 10% smaller; for the five JPEG banner photos the JPEG was already smaller, so the page uses those directly.

Every file in `Images/web/` is referenced by the page or stylesheet (checked by search): none is orphaned.

## 2. Brand

| Asset | Original | Web copy | Dimensions | Notes |
|---|---|---|---|---|
| Full logo ("iControlTech, Inc." wordmark) | `Images/Company Logo/Logo Green Lit.png` (160 KB) | `Images/web/company-logo/logo-green-lit.webp` (40 KB) | 953×201 | Gold "i" ring, blue "Tech", grey "Inc."; rendered on the grey hero and bar. No vector (SVG) version exists |
| Short logo | `Images/Company Logo/iCTI ShortLogo.png` (12 KB) | none | 283×163 | Used as the favicon. Not square, so it is letterboxed in browser tabs; no `apple-touch-icon` |
| Logo in About folder | `Images/About/Company Logo.png` | none | 337×60 | **Unused** |

**Gap:** no vector logo, no square icon set (favicon 32/180/512 px). Ask the company for source artwork before Phase 2.

## 3. Hero (welcome banner)

| File | Dimensions | Size | Used | Notes |
|---|---|---|---|---|
| `Images/Welcome Banner/BannerPhoto1.jpg` | 700×380 | 72 KB | via `web/welcome-banner/bannerphoto1.webp` | **Low resolution** for a full-screen hero |
| `BannerPhoto2.jpg` | 1169×882 | 80 KB | directly | |
| `BannerPhoto3.jpg` | 650×415 | 64 KB | via `web/welcome-banner/bannerphoto3.webp` | **Low resolution** |
| `BannerPhoto4.jpg` | 1169×1004 | 60 KB | directly | |
| `BannerPhoto5.jpg` | 1502×828 | 72 KB | directly | |
| `BannerPhoto6.jpg` | 1618×927 | 88 KB | directly | |
| `BannerPhoto7.jpg` | 1900×972 | 68 KB | directly | |

Field photos of the team at work (panels, wiring, site testing). They are real and should be kept; photos 1 and 3 need higher-resolution originals for large screens.

## 4. Products

- `Images/Product Section/`: 7 family images (PLC, HMI, Energy, VFD, Power Quality, Hybrid, Switching) plus **`TelemetrySystemsandRemoteTerminalUnits.png`, which is unused** (an eighth family that the page doesn't have), and three original UI images (`BackBtn.png`, `Button Left.png`, `Button Right.png`).
- `Images/Product Section/Product Item/` (subfolders `PLC`, `HMI`, `Meters`, `VFD`, `PowerQuality`, `Hybrid`, `Control Accessories`): one image per product line, 30 in use.
- Web copies: `Images/web/product-section/` (37 files: family images and product items).
- Popup partner logos: `Images/SEIA.png` (Schneider Electric Industrial Automation) and `Images/SEDE.png` (Schneider Electric Digital Energy), web copies `Images/web/seia.webp` and `sede.webp`.

**Condition:** manufacturer product shots, mostly on white, some with baked-in text or composite collages. Usable at 150 px tall; inconsistent at larger sizes. They appear to come from Schneider Electric and Danfoss marketing material; confirm reuse is covered by the partner agreements.

## 5. Services

`Images/Services Section/`: 7 composite images (one per service), 277–379 px tall, 48–64 KB each; web copies in `Images/web/services-section/`. Several contain small certification badges and screenshots that are illegible at card size.

## 6. Section icons and UI graphics

| Original | Web copy | Used for | Notes |
|---|---|---|---|
| `Images/Product.png` | `web/icons/products.webp` | "Our Products" heading | Gear on an open hand |
| `Images/Services.png` | `web/icons/services.webp` | "Our Services" | Hard hat |
| `Images/AboutUs.png` | `web/icons/about.webp` | "About Us" | Building |
| `Images/Partners.png` | `web/icons/partners.webp` | "Our Partners" | Handshake |
| `Images/Clients.png` | `web/icons/clients.webp` | "Our Clients/Projects" | Briefcase |
| `Images/ContactUs.png` | `web/icons/contact.webp` | "Contact Us" | Phone handset |
| `Images/Product Section/Button Left.png`, `Button Right.png` | `web/icons/arrow-left.webp`, `arrow-right.webp` | Carousel arrows | |
| `Images/DownLogo.png` | `web/downlogo.webp` | Scroll-down chevron | |
| `Images/TestBackground.jpg` (1114×495) | `web/background-ribbon.webp` | Fixed orange ribbon behind the page | Stock-style graphic; upscaled to full screen width |
| `Images/Under Construction.png` | none | **Unused** (the old disabled-form image) | |

The six section icons are clip art in different drawing styles. Their source and licence are unknown.

## 7. About

| File | Dimensions | Used |
|---|---|---|
| `Images/About/collage4.png` | 307×507 | Yes, via `web/about/collage4.webp`: the hexagon photo collage, tinted purple-grey |
| `Collage1.png`, `collage2.png`, `collage3.png` | 303–563 px | **Unused** alternative collages |

## 8. Partners

| File | Dimensions | Size | Used | Notes |
|---|---|---|---|---|
| `Schneider 1.png` | 350×105 | 32 KB | Yes | Schneider Electric logo |
| `Schneider 2.png` | 250×250 | 52 KB | Yes | EcoXpert Critical Power badge |
| `Schneider 3.png` | 1411×2223 | **1.86 MB** | Yes, via a 104 KB WebP | Three EcoStruxure Plant certification seals stacked; text unreadable at display size |
| `Schneider 4.png` | 276×159 | 32 KB | Yes | Certified Alliance System Integrator badge |
| `Danfoss.png` | 342×169 | 40 KB | Yes | |
| `Nidec.png` | 413×93 | 36 KB | Yes | Nidec Control Techniques |
| `Narada.png` | 359×85 | 24 KB | Yes | |

There are no PCAB or PhilGEPS logos or certificate images.

## 9. Clients

`Images/Clients Logo/`: 26 logos (504 KB), web copies in `Images/web/clients-logo/` (256 KB). Listed in [DISCOVERY_AUDIT.md §5.5](DISCOVERY_AUDIT.md). Sizes and quality vary widely (some low resolution, some with white boxes, two with their own background colour). **Permission to show each logo is not recorded.**

## 10. Contact icons

`Images/Contact Logo/`: Hours, Telephone, Mobile, Email, Location (used, via `web/contact-logo/`), plus **Facebook.png and Linkedin.png (unused since the footer switched to text links)**. 200 px raster icons, black line art.

## 11. Fonts

| File | Size | Notes |
|---|---|---|
| `assets/fonts/roboto-latin.woff2` | 37 KB | Roboto variable font (weights 100–900), Latin; preloaded |
| `assets/fonts/roboto-latin-ext.woff2` | 24 KB | Latin Extended, loaded only if needed |

Roboto is licensed under the SIL Open Font License; self-hosting is permitted.

## 12. Source, configuration and documentation files

| File | Purpose |
|---|---|
| `Index.html`, `IndexStyle.css`, `Header.Js`, `Products.Js`, `ContactForm.Js`, `IndexPage.Js`, `map.js` | The website |
| `Email.php`, `mail-config.example.php` | Contact form handler and its settings template |
| `LICENSE` | GNU GPL v2 (see DISCOVERY_AUDIT §1.4) |
| `PRODUCT.md`, `DESIGN.md`, `CLAUDE.md`, `docs/` | Product context, design system, agent notes, these audits |
| `.impeccable/config.json`, `.impeccable/design.json`, `.impeccable/live/config.json` | Design tooling settings and the design-system sidecar |
| `skills-lock.json` | Pins the AI for UI skill versions |
| `.gitignore` | Excludes tooling, reports, secrets and editor files |

Not in the repository: deployment configuration, `robots.txt`, `sitemap.xml`, a 404 page, social sharing images.

## 13. Asset findings

| ID | Description | Current | Recommendation | Priority | Impact |
|---|---|---|---|---|---|
| A-01 | No vector logo or proper icon set | PNG wordmark; non-square PNG favicon | Request SVG/AI logo files from the company; produce favicon and touch icons from them | P2 | Sharp logo on every screen; correct tab and home-screen icons |
| A-02 | Two hero photos are low resolution | 700 and 650 px wide | Request originals or replace with other real site photos from the company | P3 | Sharper hero on large screens |
| A-03 | Section icons are mismatched clip art of unknown licence | 6 raster icons | Redraw as one consistent SVG set (same subjects) | P2 | Consistency; licence certainty |
| A-04 | Client logo permissions unrecorded | 26 logos shown | Confirm with the company which logos may be shown | P1 | Legal and relationship risk |
| A-05 | Partner and product images' reuse terms unrecorded | Manufacturer material | Confirm partner programme terms allow it | P2 | Legal risk |
| A-06 | Unused originals | `Under Construction.png`, `TelemetrySystemsandRemoteTerminalUnits.png`, `Collage1–3`, `About/Company Logo.png`, `Facebook.png`, `Linkedin.png`, `BackBtn.png` | Keep (constraint: no deletion); list them so a later cleanup can be approved | P3 | Repository tidiness |
| A-07 | No social sharing image | None | Create one from existing assets (logo on a hero photo) | P3 | Better link previews |
| A-08 | Very large source image | `Schneider 3.png` 1.86 MB | Keep as master; the page already uses a 104 KB copy | — | None for visitors |
