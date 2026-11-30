# Redesign recommendations: iControlTech Inc. website

**Phase 1, 30 November 2026.** What to preserve, improve, refactor or replace, in priority order. Based on [DISCOVERY_AUDIT.md](DISCOVERY_AUDIT.md), [ASSET_INVENTORY.md](ASSET_INVENTORY.md) and [FUNCTIONALITY_INVENTORY.md](FUNCTIONALITY_INVENTORY.md). Nothing here has been implemented.

## 0. Direction to confirm first

The Phase 1 brief calls this a "complete redesign". On 30 November 2026 the owner also said: "I don't want to move away too much from the original design", and the site was restored to the original look on that basis. These pull in different directions, so this document recommends a **refinement inside the original identity** and lists every visible departure as an **owner decision** (section 4). Phase 2 should start by settling which of those decisions to take.

**Owner answers after the 30 November critique** (21/28, saved in `.impeccable/critique/`):
- Start with product discovery: a "View N products" cue on each product card (R-04) and an Inquire button that no longer covers titles and model names (R-05).
- Small visible additions that use existing colours and sizes are acceptable, including a call link in the scrolled phone bar.
- Scope for the first pass: the critique's top 3 issues (product cue, Inquire placement, the phone path to Contact).

What "the original identity" means here: the navy and orange palette, the iControlTech wordmark, the grey-washed field-photo hero with the navy "Get in touch" button, centred section headings with icons, the product carousel with popups, the service cards with Inquire, the partner logos, the client logo marquee, and the original section order.

## 1. Preserve

| What | Why |
|---|---|
| Brand colours (navy #001E5E, orange #FF6600), Roboto, the wordmark | Recognisable identity; already accessible in the current combinations |
| The real field photos in the hero | Evidence of actual work; nothing stock can replace it |
| All product, service, partner, accreditation and client content | The company's actual offer; must not be invented or trimmed without sign-off |
| Product popups as a native `<dialog>`, with Inquire carrying the product into Contact | Works well, keyboard-accessible, and connects interest to an inquiry |
| The rebuilt Contact section (email routes, call line, "What to include", map fallback) | Owner chose to keep it; clearest part of the page |
| The static stack (HTML, CSS, vanilla JS, one PHP file) | No build step to maintain; fast; fits a small company site |
| Accessibility and performance work from 2026 (focus, skip link, inert menu, reduced motion, WebP, self-hosted font, lazy map) | Already verified; must not regress |

## 2. Improve (inside the current look)

In priority order. Each row says what changes on screen.

| # | Recommendation | Addresses | Priority | Impact | Owner of the decision |
|---|---|---|---|---|---|
| R-01 | **Deploy the repository version** after the company reviews it; document the host and deploy steps | F-01 | P0 | Every fix so far reaches visitors | Company / IT |
| R-02 | Merge `fix/revert-merged-hero-overrides` into `main`; agree that `main` is what gets deployed | F-01 | P0 | Stops old code returning through merges (it happened on 30 Nov) | Developer |
| R-03 | Confirm facts: telephone number, incorporation year, display casing (iControlTech vs IControlTech), client logo permissions, certification validity, licence of the repository (GPL v2) | F-10, A-04, §5 | P1 | No wrong or unauthorised claims | Company |
| R-04 | Product cards list their headline product lines (e.g. "Modicon PAC · Modicon PLC · ScadaPack RTU") under the title; add "1–4 of 7" under the carousel | V-04, M-06 | P1 | Engineers see the actual product lines without opening each card | Design (within the look) |
| R-05 | Service cards show Inquire at rest (small, at the foot); the hover dim stays as emphasis | V-05 | P1 | The main action is discoverable for desktop visitors | Design |
| R-06 | Contact form: decide mailto routes (keep) versus a working form (configure and test `Email.php` on the host) | F-08, F-09 | P1 | A reliable way to reach the team without a mail app | Company / IT |
| R-07 | Restrict the Google Maps key; verify the marker | F-11, F-12 | P1 | Security; correct directions | IT |
| R-08 | One consistent icon set for the six section headings (same subjects: gear, hard hat, building, handshake, briefcase, phone), drawn as SVG | V-02, A-03 | P2 | The most dated element modernised without changing the layout | Design |
| R-09 | Larger section headings (36–40px) with a one-line lead under each, using existing copy | V-01, V-10 | P2 | Clearer structure on a long page | Design |
| R-10 | Credentials made scannable: the four partnerships and two accreditations as a short list with logos; Schneider's three certifications written out under their badges | V-07, V-08 | P2 | Procurement buyers find credentials in seconds | Design |
| R-11 | Clients: keep the marquee; add an "All 26 clients" link that opens a static list or grid | V-09 | P2 | Buyers can check a specific reference | Design |
| R-12 | Search and sharing basics: meta description, Open Graph image, LocalBusiness structured data, `robots.txt`, `sitemap.xml` | F-15, A-07 | P2 | Better search listing and link previews | Developer |
| R-13 | Motion refinements: ease-out exits, transform-only navbar shrink, a fade under reduced motion, press feedback on buttons | M-01–M-05 | P2–P3 | Snappier, more precise feel; no added decoration | Design engineering (AI for UI) |
| R-14 | Footer with address, phone, email and hours | V-12 | P3 | Contact details where visitors look last | Design |
| R-15 | Vector logo and icon set from the company's source files; sharp favicon and touch icons | A-01 | P2 | Crisp brand everywhere | Company supplies files |
| R-16 | Higher-resolution hero photos 1 and 3 | A-02, V-11 | P3 | Sharper first impression | Company supplies files |
| R-17 | Tidy the stylesheet: one naming convention, remove the December 2024 section-marker comments, group by section | §1.2 | P3 | Easier maintenance; no visual change | Developer |
| R-18 | 404 page and host settings (HTTPS redirect, caching) | F-16 | P3 | Fewer dead ends; faster repeat visits | Developer / IT |

## 3. Refactor (no visible change)

- **R-17** stylesheet structure (above).
- Move product data out of hidden HTML templates into a single data file only if products start changing often (F-19). Not needed now.
- Keep the map coordinates beside the address in the HTML so they can't drift apart (F-12).

## 4. Owner decisions: visible departures from the original

Each would make the site look noticeably different. None is recommended without the owner's go-ahead; each is listed with the reason someone might want it.

| # | Option | For | Against |
|---|---|---|---|
| D-01 | Show all 7 product families as a grid instead of the carousel | Nothing hidden; easier to compare | Changes a signature part of the original |
| D-02 | Confine the orange ribbon to the hero edge or section headings instead of behind the whole page | Calmer reading; looks less 2010s | The ribbon is the most recognisable background element |
| D-03 | Replace the client marquee with a static grid | Every logo visible at once | The owner chose the marquee on 30 Nov |
| D-04 | Shorter hero paragraph on phones | First screen on phones is less text-heavy | It is a copy change, so it needs company sign-off |
| D-05 | A separate page per product family (with its own URL) | Better search visibility per product line; shareable | Moves away from the one-page site; more to maintain |

## 5. What not to do

- No framework migration and no new dependencies (the stack suits the site).
- No invented content: no testimonials, project counts, case studies or figures that the company hasn't supplied.
- No scroll-reveal animations on every section, no parallax, no decorative motion (AI for UI frequency rule; DESIGN-WORKFLOW §3).
- No second typeface, no gradient text (DESIGN.md).

## 6. Suggested Phase 2 sequence

1. **Settle direction:** the owner answers section 0 and section 4.
2. **Facts and access:** the company confirms R-03 items and supplies logo source files and photos; IT confirms the host (R-01, R-07).
3. **Ship what exists:** merge and deploy the current repository version (R-01, R-02).
4. **Refine inside the look:** R-04, R-05, R-08–R-11, R-14 with Impeccable (`shape`, then `layout`, `typeset`, `polish`), checked against DESIGN.md.
5. **Motion pass:** R-13 with AI for UI, following DESIGN-WORKFLOW §5.
6. **Foundations:** R-12, R-15–R-18.
7. **Verify:** `/impeccable audit` and `/impeccable critique`, real-phone testing, then deploy.
