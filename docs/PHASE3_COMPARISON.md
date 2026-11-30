# Phase 3 comparison: three working design concepts

**30 November 2026.** Three complete implementations of the iControlTech website, each on its own branch, built from the same baseline and tested with the same script at the same viewport sizes. No concept has been selected, merged or discarded.

Sections 4–6 are **measured** (scripted browser tests, contrast sampled from rendered pixels, Impeccable's detector). Sections 7 and 9 are **opinion**, and say so.

## 1. Branches

| Branch | Final commit | What it holds |
|---|---|---|
| `design/phase3-baseline` | `5e9292a` | Phase 2 work and the Phase 1/3 documents. The common starting point; not modified since. |
| `design/concept-a-original-refined` | `2865cf3` | Concept A |
| `design/concept-b-circuit` | `578868f` | Concept B |
| `design/concept-c-spec-sheet` | `b4e4ab9` | Concept C |
| `design/phase3-comparison` | (this report) | This document and the screenshots in `docs/phase3-screens/`, branched from the baseline |

Each concept branch has three commits on the baseline:
1. **The shared usability layer**, built once on A and cherry-picked onto B and C, so the concepts differ in visual design only:
   - drawn SVG icons replacing the raster icons
   - service Inquire visible at rest
   - Contact reordered, with a "Copy address" fallback and the "What to include" prompts in every email
   - the support button hovering like the others
   - eased popup exits
   - a 44px topic-clear button
2. **The concept itself**, with its own DESIGN.md and `.impeccable/design.json`.
3. **A small polish commit** after the detector pass.

**To run a concept:** `git switch <branch>`, then serve the folder (`python -m http.server 8080`) and open `http://127.0.0.1:8080/Index.html`. No build step and no dependencies.

## 2. Design philosophy

| | A: The Original, Refined | B: Circuit | C: Spec Sheet |
|---|---|---|---|
| Idea | Keep everything a returning visitor recognises and make it consistent | Take the colours from the company's own logo | Set technical information like a good catalogue, keep the hero, story and Contact human |
| Relationship to the live site | Same look, tidied | Same structure, new palette, ribbon retired | New presentation of products, services and credentials |
| What carries the identity | The ribbon, gray photo hero, navy buttons, centred headings | Logo colours: circuit blue, amber, graphite; one circuit-trace line | Information hierarchy: header rows with metadata, spec cards, register, company record |
| Informed by | Owner's "don't move away too much" | Brand asset audit: the site's navy isn't in the logo | The earlier, uncommitted catalogue build (what worked, what didn't) |

## 3. Palettes and typography

All three use Roboto (self-hosted, 400/500/700) and the same drawn icon set.

| Role | A | B | C |
|---|---|---|---|
| Action (buttons, links) | Navy `#001E5E` | Circuit blue `#00699A` | Navy `#001E5E` |
| Button hover | Orange Strong `#CC4A00` | Amber deep `#A6511A` | Orange deep `#A83C00` |
| Accent | Ribbon orange `#FF6600` (image only) | Amber `#E8A33D` (on graphite only) | Orange `#CC4A00` (Get in touch only) |
| Cover (hero wash, bar, menu, footer) | Graphite `#333333` | Graphite `#1C2126` | Night navy `#04102C` |
| Page | White over the ribbon | `#F4F6F8` | White, with `#EEF1F6` bands |
| Text / secondary | `#222222` / `#666666` | `#1C2126` / `#5A6470` | `#222222` / `#5C6370` |
| Section headings | 36px, centred, icon | 34px, centred, icon, circuit-trace line | 32px, left, icon, metadata right, hairline |
| Radii (control / container) | 5 / 10px | 4 / 8px | 4 / 6px |
| Decoration | The ribbon | One trace line per heading | None |

## 4. Component differences

| Component | A | B | C |
|---|---|---|---|
| Hero | Graded gray wash, navy button | Graphite wash, blue button, amber facts | Night-navy wash, orange button |
| Product cards | Light grey, centred, summary + "View N products" | White, centred, summary + cue | Spec sheet: image well, brand line, up to 4 product lines (3 on phones), "+N more", cue; summary moves into the popup |
| Carousel | "1–4 of 7 product families" line | Arrows only | Arrows only |
| Services | 4-column cards | 4-column cards | 2-column rows, photo left |
| About | Story + grayscale collage | Same | Story + company record (Started, Incorporated, Scope, Systems, Support, PCAB, PhilGEPS; all from existing copy) + collage |
| Partners | Logo grid with captions | Logo grid on the light page | One register: 4 partners + PCAB + PhilGEPS, each with scope and statement |
| Clients | Marquee | Marquee on a white band | Marquee + "All 26 clients, A–Z" index |
| Contact, call shortcut, popups, menu | Shared | Shared (blue) | Shared (navy) |

## 5. Screenshots (identical viewports)

**Desktop 1440×900: hero (A, B, C)**
![Hero, A B C](phase3-screens/cmp-1440-hero.jpg)

**Desktop 1440×900: partners (A, B, C)**
![Partners, A B C](phase3-screens/cmp-1440-partners.jpg)

**Phone 390×844: services and Contact (A, B, C, A, B, C)**
![Phone, services and contact](phase3-screens/cmp-phone.jpg)

Full set per concept, 1440×900 (hero, products, services, partners, contact), 768×1024 (products) and 390×844 (hero, services, contact):

| | A | B | C |
|---|---|---|---|
| Products, 1440 | ![](phase3-screens/A-1440-products.jpg) | ![](phase3-screens/B-1440-products.jpg) | ![](phase3-screens/C-1440-products.jpg) |
| Services, 1440 | ![](phase3-screens/A-1440-services.jpg) | ![](phase3-screens/B-1440-services.jpg) | ![](phase3-screens/C-1440-services.jpg) |
| Contact, 1440 | ![](phase3-screens/A-1440-contact.jpg) | ![](phase3-screens/B-1440-contact.jpg) | ![](phase3-screens/C-1440-contact.jpg) |
| Products, 768 | ![](phase3-screens/A-768-products.jpg) | ![](phase3-screens/B-768-products.jpg) | ![](phase3-screens/C-768-products.jpg) |
| Hero, 390 | ![](phase3-screens/A-390-hero.jpg) | ![](phase3-screens/B-390-hero.jpg) | ![](phase3-screens/C-390-hero.jpg) |
| Services, 390 | ![](phase3-screens/A-390-services.jpg) | ![](phase3-screens/B-390-services.jpg) | ![](phase3-screens/C-390-services.jpg) |
| Contact, 390 | ![](phase3-screens/A-390-contact.jpg) | ![](phase3-screens/B-390-contact.jpg) | ![](phase3-screens/C-390-contact.jpg) |

## 6. Measured results

### 6.1 Parity and interactions

The same script ran against each final commit in headless Chrome: desktop 1440×900 (mouse), tablet 768×1024 (touch) and phone 390×844 (touch).

| Check | A | B | C |
|---|---|---|---|
| Sections, nav links, 7 families, 30 product lines, 7 services, 7 partner images, 26 client logos, 7 banner photos, address, hours, both phone numbers | Pass | Pass | Pass |
| Card counts match popup contents (3, 6, 8, 5, 3, 2, 3) | Pass | Pass | Pass |
| Carousel arrows move the row | Pass | Pass | Pass |
| Popup opens with Enter, focus on Close, all Inquire visible and ≥44px, Escape closes, focus returns | Pass | Pass | Pass |
| Service Inquire visible at rest, ≥44px (7 of 7) | Pass | Pass | Pass |
| Service Inquire → Contact topic and email subject | Pass | Pass | Pass |
| Product Inquire → popup closes, topic set, focus on the Contact heading | Pass | Pass | Pass |
| Copy address → "Copied support@icontroltech.com. Paste it into your email." | Pass | Pass | Pass |
| Marquee pause | Pass | Pass | Pass |
| Phone menu opens, page behind inert | Pass | Pass | Pass |
| Call shortcut after scrolling, 44×44, clear of the menu button | Pass | Pass | Pass |
| Console errors | 0 | 0 | 0 |

### 6.2 Accessibility and responsiveness

| Check | A | B | C |
|---|---|---|---|
| Horizontal overflow at 320, 360, 390, 600, 768, 1024, 1280, 1440px | None | None | None |
| 320px with 200% text: overflow / menu button on screen | None / yes | None / yes | None / yes |
| Reduced motion: card lift, marquee, slideshow, hero rise, popup animation, smooth scroll all off | Pass | Pass | Pass |
| Targets under 44px | None | None | Card title button 221×23 (its hit area covers the whole card, so not a real target problem) |
| Carousel arrows desktop / phone | 56×56 / 44×48 | 56×56 / 44×48 | 56×56 / 44×48 |
| Hero text, worst slide of 7 (white text, 95th-percentile background pixel) | 8.25:1 | 10.63:1 (amber facts 4.93:1) | 12.41:1 |
| Palette text pairs | All ≥ 4.5:1 | All ≥ 4.5:1 | All ≥ 4.5:1 |

### 6.3 Performance and length

| Measure | A | B | C |
|---|---|---|---|
| First load at 1440px, cache off | 837 KB, 29 requests | 831 KB, 29 requests | 842 KB, 28 requests |
| Phone page height (390px) | 7,728px | 7,949px | 9,930px |
| Contact starts at (390px) | 6,144px | 6,323px | 8,309px |
| Services section on phones | 1,875px | 1,915px | 2,062px |

The three are within 11 KB of each other. A and B still download the ribbon image (6 KB) or not at all (B and C retire it). The real difference is length on phones: C is about 2,200px longer than A, mostly from the register and the company record stacking.

### 6.4 Impeccable detector

| Scan | A | B | C |
|---|---|---|---|
| Source | 7 card-inside-card, 1 buzzword | 7 card-inside-card, 1 buzzword | 7 cramped-padding, 1 buzzword |
| Rendered 1440×900 | 0 | 0 | 0 |
| Rendered 390×844 | 0 | 2 low-contrast | 0 |

What these findings are:
- **Card inside card (A, B):** a false positive. The popup templates are hidden and are cloned into a dialog when opened, so cards never actually nest.
- **Cramped padding (C):** a false positive. The product image wells run to the card edge by design; the text inside has a 16px inset.
- **Buzzword (all three):** mostly vendor copy. One phrase is the company's own: "Robust and Reliable…" on the Water Automation service. Rewording it needs the company's sign-off.
- **Low contrast (B, phone):** the detector reported 2.8–3.0:1 for the amber hero facts. Measuring amber text directly over all seven photos gave 4.93:1 or better. The detector most likely sampled during the hero's fade-in.

Findings fixed after the first detector pass, all three branches:
- the topic chip's clear button now has an inset
- B's light steel colour is now listed in DESIGN.md
- C's company record no longer leaves a single word on its last line

## 7. Usability observations (opinion)

- **A** asks nothing new of returning visitors. The lighter wash shows the field work in the hero. The ribbon still crosses partner logos and text on desktop (contrast is measured fine, but it is busy). It is the shortest page on phones.
- **B** is the calmest page and the most coherent with the logo: the gold and cyan in the wordmark now echo in the amber figures and blue buttons. Without the ribbon, the page relies on the photos, the cards and the single trace line for character. Some may find it less warm than A.
- **C** answers an engineer's and a buyer's questions fastest on desktop: product lines are on the cards, and partners and accreditations sit in one register with their statements. The company record makes the history scannable. On phones it is the longest page, and the spec-sheet sections feel denser. It is the biggest visual change, and the owner rolled back a catalogue direction once before.

## 8. Remaining issues (all concepts unless noted)

- **Facts to confirm with the company:** the telephone digits, the display name (iControlTech or IControlTech), the incorporation year, client logo permissions, and current certifications.
- **Logo:** still the raster PNG; it blurs at 40–48px in the scrolled bar and its "Inc." is low-contrast on dark covers. B benefits most from vector files.
- **Contact form:** still off (mailto routes plus the copy fallback); `Email.php` has never run on the real host.
- **Phone popups:** long on phones (about 450px per item); not addressed in any concept.
- **No meta description or sharing image.**
- **C only:** the longest phone page. The register could collapse on phones if C is chosen.
- **A only:** the ribbon crosses content on desktop.
- **Visual reviewers:** the three branches haven't had a full Impeccable critique each; the measurements above are scripted, not design scores.

## 9. Recommendation (opinion, with reasons)

**Recommended: Concept B, "Circuit". If continuity with today's live site is the priority, Concept A.**

Reasons for B:
1. **It fixes the biggest inconsistency the audit found:** the site's navy and orange don't appear in the company's logo. B is the only concept where the logo and the page speak one language, and it does so using the company's own colours rather than invented ones.
2. **It keeps the structure visitors know:** hero, carousel, service cards, centred headings, marquee and Contact. The change is mostly colour and the removed ribbon, so it is a smaller jump than C.
3. **It measured as well as A** on every check, with stronger hero contrast (10.6:1 against 8.25:1). Its phone page is only 221px longer than A's; C's is 2,202px longer.
4. **It avoids C's main risk.** A catalogue direction was tried and rolled back once. C's best ideas could still be added to B or A later, especially the partner register and the product lines on cards.

Reasons it might not be B: the owner asked on 30 November to stay close to the original. A honours that exactly and is the safe choice. B also looks its best once the company supplies a vector logo.

Not done, as instructed: no winner selected, nothing merged into `main`, no branch discarded.
