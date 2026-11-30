# Discovery audit: iControlTech Inc. website

**Phase 1, 30 November 2026.** Read-only audit of the project at `ICTI_Website`. No website source files were changed to produce it.

Companion documents:
- [ASSET_INVENTORY.md](ASSET_INVENTORY.md): every image, logo, font and file
- [FUNCTIONALITY_INVENTORY.md](FUNCTIONALITY_INVENTORY.md): every feature, integration and link, with its condition
- [REDESIGN_RECOMMENDATIONS.md](REDESIGN_RECOMMENDATIONS.md): what to keep, improve and replace, in priority order

**Scope note.** The owner said on 30 November 2026: "I don't want to move away too much from the original design." This audit treats that as the brief. Recommendations improve the site inside its existing identity; anything that would visibly replace it is marked as an **owner decision** rather than a recommendation.

**Priority scale:** P0 blocks a visitor or exposes the company; P1 should be fixed before the next release; P2 next pass; P3 polish.

---

## 1. Codebase discovery

### 1.1 What the site is

A single-page static website with no framework, no build step and no package manager.

| Part | File | Lines | Role |
|---|---|---|---|
| Page | `Index.html` | 693 | The only page: header and hero, Products, Services, About, Partners, Clients, Contact, footer |
| Styles | `IndexStyle.css` | 1,944 | One stylesheet: tokens in `:root`, self-hosted Roboto, components, then responsive and reduced-motion rules |
| Header | `Header.Js` | 75 | Phone menu (open, close, inert background), navbar style on scroll, pausing the slideshow off screen |
| Products | `Products.Js` | 178 | Carousel arrows, product popups (native `<dialog>`), popup image warm-up, "Inquire about …" names |
| Contact | `ContactForm.Js` | 209 | "Asking about" topic chip, email routes, and the form logic (only when the form is switched on) |
| Page utilities | `IndexPage.Js` | 50 | Footer year, client marquee pause/play and lazy loading |
| Map | `map.js` | 59 | Loads Google Maps only when the map nears the screen; falls back to a link |
| Form handler | `Email.php` | 152 | Server-side contact form handler (PHP `mail()`) |
| Mail settings template | `mail-config.example.php` | 17 | Template for a config file that must live outside the web root |

### 1.2 Styling architecture

- One global stylesheet, organised by section with comment headers. Design tokens (colours, radii, shadows, type sizes, spacing, one easing curve) are CSS custom properties in `:root`.
- Class names mix three generations of naming: the original's (`.dhero`, `.dbtn`, `.InqBtn`, `.Non-Expanded`, `.Info_Icon`), the 2026 rebuild's (`.card-open`, `.contact-routes`, `.marquee-track`) and section-marker comments from a December 2024 commit. This works but is hard to navigate. (See R-17.)
- Breakpoints: 1200, 1024, 900, 768 and 600px, plus portrait aspect ratio (the ribbon background is hidden) and `hover`/`pointer` media queries for touch.
- `prefers-reduced-motion` is handled in one block at the end.

### 1.3 Dependencies

| Dependency | How it is loaded | Notes |
|---|---|---|
| Roboto (variable font) | Self-hosted, `assets/fonts/` (2 files, 61 KB) | Was Google Fonts until this year |
| Google Maps JavaScript API | Injected by `map.js` when the map nears the screen | API key in the page (`data-maps-key`) |
| PHP `mail()` | Server side, in `Email.php` | Needs a PHP host with outgoing mail |

There is no jQuery, no CSS framework and no npm package. (The live site still loads jQuery; see 1.5.)

### 1.4 Backend integrations and deployment

- **Contact form:** `Email.php` posts mail to `support@icontroltech.com`. The form is switched off on the page (`data-form="off"`), so visitors get two mailto buttons and phone links instead. The handler has never been tested on a live server. (FUNCTIONALITY_INVENTORY F-08.)
- **Staff webmail:** a link to `https://webmail.icontroltech.com`.
- **Deployment files:** none. There is no `.htaccess`, `robots.txt`, `sitemap.xml`, CI workflow, Docker file or host configuration in the repository. How the site reaches icontroltech.com is not documented. (R-01.)
- **Repository:** GitHub `FafaThomas/ICTI_Website`. The latest fixes are on branch `fix/revert-merged-hero-overrides`, not yet merged into `main`.
- **Licence:** the repository carries a GNU GPL v2 `LICENSE`. For a company website containing the company's and its clients' logos, this is worth checking with the company. (R-03.)

### 1.5 The live site is not the repository

icontroltech.com runs the code from commit `44bdaa1` (March 2024): its stylesheet and header script match that commit byte for byte. Everything since then, including the accessibility, performance, security and contact work, exists only in the repository. Differences a visitor sees today on the live site:

- the contact form shows a disabled button reading "Sorry, This Feature is Under Construction"
- jQuery and the Google Maps API load on every visit (the page uses neither jQuery nor the map until scrolled)
- the 200+ original PNG/JPG images, about 3.5 MB on a phone
- no keyboard access to product details; no visible focus; menu items are `<div>`s

This is the single biggest finding: the improvements so far only help visitors once they are deployed. (R-01.)

---

## 2. Visual audit (Impeccable)

Assessed on the repository version, which restores the original look. Screens checked at 1440×900, 1024×768 and 390×844.

### What works

- **A recognisable identity.** Navy, orange and Roboto; the iControlTech wordmark; the field photos in the hero. It reads as an engineering company, not a template.
- **The product photos are the real equipment,** shown whole (`object-fit: contain`), which is what an engineer wants to see.
- **The Contact section** (rebuilt in 2026) is the clearest part of the page: two direct email routes, phone numbers, "What to include", hours, map.

### Findings

| ID | Area | Description | Current implementation | Recommended improvement | Priority | Potential impact |
|---|---|---|---|---|---|---|
| V-01 | Hierarchy | Section headings are small for a page this long | `h2` 30px (28px phones), centred with a 40px raster icon; the hero headline is 50px | Raise headings to about 36–40px and give each section a one-line lead that says what is in it, keeping the centred heading and icon | P2 | Faster scanning; sections stop feeling interchangeable |
| V-02 | Icons | The six section icons are mismatched clip art (a gear-in-hand, a hard hat, a building, a handshake, a briefcase, a phone handset), each in a different drawing style | Raster PNG/WebP, 30–40px, black | Redraw the same six subjects as one consistent line-icon set (SVG, one stroke weight), in the same position | P2 | Removes the most dated-looking element without changing the layout |
| V-03 | Background | The orange ribbon is a stock graphic fixed behind the whole page; it crosses text and cards | `body::before`, fixed, `Images/web/background-ribbon.webp`; hidden on portrait screens | **Owner decision.** Keep it (identity), or confine it to one or two places (behind section headings, or the hero edge) so it stops running behind body text | P2 | Readability and calm; it is also the main thing that makes the page look 2010s |
| V-04 | Products | The carousel shows 4 of 7 families at a time on desktop (1 on phones); the other 3 are hidden behind arrows, and card faces show a marketing summary, not product lines | Horizontal scroll row with arrow buttons; summaries; models only in the popup | Keep the carousel (original), but put each family's 2–3 headline product lines on the card ("Modicon PAC · Modicon PLC · ScadaPack RTU") and add a position indicator ("1–4 of 7"). **Owner decision:** a 7-card grid instead | P1 | Engineers buy by product line; this is the main reason they visit |
| V-05 | Services | "Inquire" is invisible until a mouse points at the card, behind a grey dim | Absolute-positioned button, `opacity: 0` until `:hover`/`:focus-within`; always visible on touch | Show Inquire on every card at rest (small, at the foot), keep the hover dim as emphasis | P1 | The page's main conversion action becomes discoverable on desktop |
| V-06 | Services | 7 cards in a 4-column grid leave an orphan row of 3 with an empty slot | `repeat(auto-fill, minmax(280px, 1fr))` | Centre the last row, or set 4+3 deliberately | P3 | Tidier composition |
| V-07 | About | The company story and credentials are one long text block; credentials are buried in prose and repeated in Partners | Paragraphs plus a ★ list beside the hexagon collage | Keep the text, but set the four partnerships and two accreditations as a short scannable list with the partner logos, so About and Partners stop repeating each other | P2 | Procurement buyers find credentials in seconds |
| V-08 | Partners | Logos are mixed sizes; the Schneider certification badges are too small to read | 4-column grid; badge image spans two rows | Normalise logo heights; show the three Schneider certifications as text under the badges | P2 | Credentials become legible proof, not decoration |
| V-09 | Clients | The marquee shows only part of the 26 logos at any moment, with no names, and moves while people read | 70s linear loop, pausable | Keep it (owner-approved), but add a static "All 26 clients" view or list for anyone who wants to check a specific name | P2 | Credibility for buyers checking references |
| V-10 | Typography | Hierarchy is flat between card titles (18–24px), headings (30px) and body (16–20px); several centred multi-line titles | Roboto 400/500/700 | Tighten to a clear scale (body 16, card title 18, section 36–40, hero 50), left-align long card text | P3 | Easier reading |
| V-11 | Imagery | Banner photos 1 and 3 are about 700px wide, soft on large screens; product images have mixed backgrounds and some contain baked-in text | Originals from 2023–2024 | Ask the company for higher-resolution site photos; no invented imagery | P3 | Sharper first impression |
| V-12 | Footer | The footer has only social links and the copyright; no address, phone or page links | Grey bar | Add address, phone, email and hours (all existing facts) | P3 | Visitors at the bottom of the page find contact details where they expect them |
| V-13 | Responsive | Works from 320px to 1440px with no sideways scroll (verified, also at 200% text). The phone hero paragraph is long (about 8 lines) | Media queries at 5 breakpoints | Shorten the hero paragraph on phones only if the company approves copy changes | P3 | First screen on phones |

---

## 3. Interaction audit (AI for UI)

The full motion inventory is in [DESIGN-WORKFLOW.md §5](DESIGN-WORKFLOW.md). Summary against AI for UI's standards: purposeful, under 300 ms for UI feedback, `transform`/`opacity` only, ease-out, hover gated to fine pointers, reduced motion gentler but not zero.

| ID | Area | Description | Current implementation | Recommended improvement | Priority | Potential impact |
|---|---|---|---|---|---|---|
| M-01 | Popup exit | The product popup and its backdrop leave with `ease-in` | `PopupOut 0.16s ease-in` | Exit with the shared ease-out curve | P2 | Closing feels responsive rather than sluggish at the start |
| M-02 | Navbar | Scrolling past 40px animates `padding` and the logo `height` (layout properties, frequent trigger) | `transition: padding 0.3s; height 0.3s` | Scale the logo with `transform`, or switch instantly | P2 | Smoother scrolling on phones |
| M-03 | Reduced motion | The popup appears and disappears instantly under reduced motion, with no fade to explain it | `animation: none` | A short opacity-only fade | P2 | Accessibility: gentler, not absent |
| M-04 | Product cards | Hover scales the card to 104% and animates `box-shadow` inside a horizontally scrolling row | `transform: scale(1.04)` plus shadow transition | Keep the lift; fade a pre-rendered shadow layer instead of animating `box-shadow`, and confirm the edge cards are not clipped | P3 | Smoother hover; no clipped cards |
| M-05 | Buttons | Buttons change colour but give no press feedback | Colour transitions only | `:active` scale 0.97 over about 150 ms | P3 | The site feels more precise to the touch |
| M-06 | Carousel | Arrows dim at the ends; there is no indication of position, and on phones swipe is undiscoverable apart from the arrows | Native scroll-snap plus arrow buttons | Add a small position indicator; keep native swipe | P2 | Visitors know there are 7 families |
| M-07 | Marquee | Continuous motion beside reading content | 70s loop; pauses on hover, off screen, with the button; static rows under reduced motion | Keep (owner-approved); review speed and pause-button placement | P3 | Less distraction |
| M-08 | Hero | Content rises once with a uniform 0.12 s stagger; the slideshow crossfades every 6 s | CSS animations | Fine as the page's one authored moment; optionally vary the stagger by importance | P3 | Small refinement |
| M-09 | Focus | Keyboard focus is visible everywhere (3px rings); Inquire appears on focus | `:focus-visible` rules | Keep; check the focus ring never hides behind the hover dim | P3 | Accessibility |
| M-10 | Scroll | Smooth anchor scrolling, disabled under reduced motion; anchors clear the fixed bar | `scroll-behavior: smooth`, `scroll-margin-top` | Keep | — | — |

**Meaningful motion opportunities** (only these pass the frequency and purpose test): a position indicator for the carousel (M-06), press feedback on buttons (M-05), and the popup growing from the card that opened it, at most 250 ms, so the popup visibly belongs to the card. No scroll-reveal animations on sections: they add delay to a page people scan.

---

## 4. Functional audit

Detailed in [FUNCTIONALITY_INVENTORY.md](FUNCTIONALITY_INVENTORY.md). Headlines:

| ID | Description | Priority | Potential impact |
|---|---|---|---|
| F-01 | The live site runs 2024 code; none of the fixes are deployed (1.5) | P0 | Every improvement is invisible to visitors until deployed |
| F-08 | The contact form is off; `Email.php` is untested on the real host | P1 | Visitors must use their own email app or phone |
| F-10 | The telephone number "(63) 7-2700-19284" doesn't follow the usual Metro Manila landline pattern; the tel: link may dial nothing | P1 | Lost calls |
| F-11 | The Google Maps key is in the page; whether it is restricted to icontroltech.com is unknown | P1 | Possible key abuse and billing |
| F-12 | The map marker's coordinates have not been checked against the current address (228 Chestnut St.) | P2 | Visitors navigate to the wrong place |
| F-15 | No meta description, Open Graph tags, structured data, `robots.txt` or `sitemap.xml` | P2 | Weak search listing and link previews |
| F-16 | No 404 page or host configuration | P3 | Broken links show the host's default page |

Nothing on the page is broken in the repository version: the carousel, popups, Inquire, topic chip, email routes, phone menu, map fallback and marquee were each exercised in a browser this session.

---

## 5. Business content audit

Everything below is taken from the site's existing copy and assets. Nothing is added. Items marked **unconfirmed** need the company's word before being relied on.

### 5.1 Company

- **Name:** iControlTech Inc. The registered form in the About copy is "IControlTech Inc."; the site uses both casings. **Unconfirmed:** which is preferred for display.
- **History:** started in January 2013 as the sole proprietorship "IControlTech Electrical and Industrial Services"; formally incorporated as IControlTech Inc. "in May". **Unconfirmed:** the year of incorporation (the copy gives none).
- **Positioning (site copy):** an experienced system integrator offering design, supply, installation, testing, commissioning and preventive maintenance for automation and power/energy management systems.
- **Tagline:** "Enabling business to stay ahead through Innovation."
- **People:** "experienced and certified System Engineers" providing 24/7 technical support. No headcount, names or certifications of individuals are given.

### 5.2 Products (7 families, 30 product lines)

| Family | Product lines on the site | Brand |
|---|---|---|
| Industrial Programmable Controllers (PLC & PAC) and RTU | Modicon PAC; Modicon PLC; ScadaPack RTU | Schneider Electric |
| Human Machine Interface and SCADA Platform | Magelis XBT GT/GTO/GTU/GK/GTW/GH/N,R,T; Magelis SCU STO & STU; Magelis Easy GXU; Magelis Industrial PC; Plant SCADA (Citect); EcoStruxure GeoSCADA Expert (Clear SCADA) | Schneider Electric |
| Energy and Power Management Systems | Hardware: Power Quality Meters ION7400, ION9000, PM8000; Power & Energy Meters PM2000, PM3000, PM5000, iEM3000; Wireless Energy Sensor PowerTag 63A, NSX, Rope & F160; Current Transformers (solid and split core); EcoStruxure Panel Server PAS400, PAS600, PAS800. Software: EcoStruxure Power Monitoring Expert; EcoStruxure PowerSCADA Operation; EcoStruxure Energy Hub | Schneider Electric |
| Motor Variable Frequency Drives and Soft Starters | Altivar Process (ATV600, ATV900); Altivar Machine (ATV320, ATV340); Altivar Building (ATV212); Easy Altivar (ATV310); Altivar Soft Starters (ATS01, ATS22, ATS48) | Schneider Electric |
| Power Quality Improvements | PowerLogic VarSet power factor correction; Active Harmonic Filter; Dynamic Voltage Restorers | Schneider Electric |
| Power Conversion Unit for Hybrid Electrification | Danfoss-Vacon PCU NX Drives; Narada Lithium Ion NESP Series (BESS) | Danfoss-Vacon, Narada |
| Switching, Control and Signaling Components | 24VDC Power Supply Unit; Control Relays; Push Buttons, Switches, Pilot Lights | Not stated |

Product descriptions include specification ranges (for example ATV600/900 "0.75 kW to 20 MW", VarSet "7.5 kVAR to 1200 kVAR"). These read as manufacturer copy; they should be checked against current datasheets before any redesign reuses them.

### 5.3 Services (7)

1. Water Automation and Telemetry Solutions
2. Power Automation and PLC Modernization
3. Process Automation and Various System Integrations
4. Energy and Power Management Solution
5. Drive Systems Installations and Preventive Maintenance Services (Danfoss-Vacon, Control Techniques-Nidec, Schneider Electric and other brands)
6. Electrical Energy Audit: power quality analysis and load profiling for compliance with RA 11285 (Energy Efficiency and Conservation Act)
7. Hybrid Electrification Solution

### 5.4 Partners, certifications and accreditations

| Organisation | Relationship stated on the site |
|---|---|
| Schneider Electric | Certified Alliance System Integrator Partner for Automation, SCADA System and Power Management System; "Certified Partner - Industrial Automation & Digital Energy". Badge images also show EcoXpert Critical Power Certified and EcoStruxure Plant certifications (Control System, SCADA & Telemetry, PLC Modernization) |
| Danfoss-Vacon | Authorized System Integrator and Service Partner for Power Conversion units (hybrid electrification); "Authorized Partner for Intelligent Power Conversion System for Smart Grid" |
| Control Techniques (Nidec) | Authorized Service Partner for drives |
| Narada | Authorized partner for Battery Energy Storage Systems |
| PCAB | Licensed contractor (Philippine Contractors Accreditation Board) |
| PhilGEPS | Platinum membership (Philippine Government Electronic Procurement System) |

**Unconfirmed:** current validity and dates of each certification; no certificate scans or numbers are on file.

### 5.5 Clients (26 logos, no project write-ups)

ACEnergy, ACRE (Air-Conditioning Specialists Inc.), Amorita, BDO, Clark Water, Cushman & Wakefield, DENR, Dusit Thani, FSI, IONICS, Mactan-Cebu, Manila Water, Mariveles Water District, Maynilad, MCWD, Midori, MNL (Manila International Airport Authority), One Subic, Pepsi, PMFTC, PrimeWater, Sagara Metro Plastics, Shell, Sofitel, Twin Aces Industries, UNIDO.

The section is titled "Our Clients/Projects", but there are no project descriptions, dates, scopes or outcomes. **Unconfirmed:** permission to display each logo.

### 5.6 Contact information

| Item | Value on the site | Status |
|---|---|---|
| Address | 228 Chestnut St., Brgy. San Roque, 1801 Marikina City, Metro Manila | Confirmed current by the owner (30 Nov 2026); older addresses in git history |
| Telephone | (63) 7-2700-19284 | From the live site; digit pattern unusual, **unconfirmed** |
| Mobile | +(63) 917-7912660 | |
| Email | support@icontroltech.com | |
| Hours | Mon–Fri 8:00 am–5:00 pm; Sat 8:00 am–2:00 pm | 24/7 applies to technical support only |
| Social | Facebook `icontroltech.admin`; LinkedIn `icontroltechinc` | |

### 5.7 Business claims on the site

Each is the company's own wording; none is supported on the page by a document or figure.

- "experienced system integrator"
- "high-quality products and services"; "strong track record"; "earned the trust and loyalty of a diverse range of clients"
- clients in "critical infrastructure in the airports, power and water sector, manufacturing, and commercial sector"
- "experienced and certified System Engineers, who provide 24/7 technical support"
- the partnership and accreditation statements in 5.4
- the hero facts row: "2013 · Established", "24/7 · Technical support", "Schneider Electric · Certified Alliance System Integrator", "PCAB · PhilGEPS · Licensed contractor · Platinum member"

**Not on hand and not to be invented:** project case studies, project counts, years-of-experience figures beyond "since 2013", team bios, testimonials, certificate numbers.

---

## 6. Summary of priorities

| Priority | Items |
|---|---|
| P0 | F-01 deploy the repository version |
| P1 | V-04 product lines on cards, V-05 Inquire visible at rest, F-08 contact form decision, F-10 phone number, F-11 Maps key restriction |
| P2 | V-01, V-02, V-03 (owner decision), V-07, V-08, V-09, M-01, M-02, M-03, M-06, F-12, F-15 |
| P3 | Everything else |

The plan for acting on these is in [REDESIGN_RECOMMENDATIONS.md](REDESIGN_RECOMMENDATIONS.md).
