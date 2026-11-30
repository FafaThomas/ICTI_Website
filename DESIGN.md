---
name: iControlTech Inc. Website
description: Concept C, "Spec Sheet". Technical information set like a well-made catalogue (section headers with plain metadata, product cards that list their lines, a register of the four technology partners, a company record) inside a photographic, human page.
colors:
  icontrol-navy: "#001E5E"
  icontrol-orange: "#CC4A00"
  icontrol-orange-strong: "#A83C00"
  orange-light: "#FFB27A"
  hero-gray: "#04102C"
  page: "#FFFFFF"
  surface: "#FFFFFF"
  card-gray: "#EEF1F6"
  ink: "#1F2A44"
  muted: "#4F5B6E"
  border: "#D3D9E2"
  border-soft: "#E2E7EE"
  field-border: "#8A9099"
  tint: "#EEF1F6"
  error-red: "#B3261E"
  orange-text: "#B54200"
  hero-accent: "#FF8A3D"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3.125rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.2
  title-large:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.3
  title-service:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.35
  title:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
  lead:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.6
  body:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
  nav:
    fontFamily: "Barlow Semi Condensed, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
  label:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  lg: "6px"
spacing:
  gutter: "5%"
  gutter-phone: "16px"
  section: "clamp(56px, 7vw, 100px)"
  panel: "40px"
  card: "20px"
  card-gap: "20px"
components:
  button-primary:
    backgroundColor: "{colors.icontrol-navy}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "16px 36px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.icontrol-orange-strong}"
    textColor: "{colors.surface}"
  button-inquire:
    backgroundColor: "{colors.icontrol-navy}"
    textColor: "{colors.surface}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "10px 24px"
    height: "44px"
  button-inquire-hover:
    backgroundColor: "{colors.icontrol-orange-strong}"
    textColor: "{colors.surface}"
  button-submit:
    backgroundColor: "{colors.icontrol-navy}"
    textColor: "{colors.surface}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "48px"
  button-submit-hover:
    backgroundColor: "{colors.icontrol-orange-strong}"
  button-route-outline:
    backgroundColor: "transparent"
    textColor: "{colors.icontrol-navy}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "48px"
  marquee-toggle:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.icontrol-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
    height: "44px"
  card-product:
    backgroundColor: "{colors.card-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "{spacing.card}"
  card-service:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  popup-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "32px"
  contact-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  topic-chip:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.sm}"
    padding: "6px 6px 6px 14px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px"
  nav-bar-scrolled:
    backgroundColor: "rgba(51, 51, 51, 0.9)"
    textColor: "{colors.surface}"
    typography: "{typography.nav}"
  footer:
    backgroundColor: "{colors.hero-gray}"
    textColor: "{colors.surface}"
    typography: "{typography.body-small}"
    padding: "20px 5%"
---

# Design System: iControlTech Inc. Website

## Overview

**Creative North Star: "Spec Sheet"** (Phase 3, Concept C, branch `design/concept-c-spec-sheet`)

Engineers buy by product line and model number, and procurement buyers check credentials. Concept C sets that information the way a good technical catalogue does: each section opens with a header row (icon, title, and plain metadata such as "7 product families · 30 product lines" on the right, over a hairline); product cards are spec sheets that name their brand line and list their product lines; services are scannable rows; the four technology partners form a register; About pairs the company's story with a short company record; clients keep their marquee and gain an A–Z index.

It deliberately does not make the whole site a datasheet. The photographic hero, the About story, and Contact stay human. Products gets its emphasis from a blueprint sheet (a faint navy grid on white), chosen by the owner on 1 December 2026 after a navy band was tried and rejected as ugly; there are no mid-page navy bands. An earlier catalogue build (29–30 November, never committed) was rolled back because it felt bland, then too heavy, and lost the original's identity. This version keeps what worked there (model lines on cards, the register) and drops what didn't (big count figures, navy bands, a static client grid, a stock orange rule under every heading).

**Key Characteristics:**
- Section header rows: drawn icon, left-aligned title, plain metadata at right, hairline beneath.
- Product cards as spec sheets: image well, family name, brand line, up to four product lines, "View N products".
- A register of the four technology partners; a company record in About (accreditations live there and in the hero facts, not with the partners).
- White and cool-grey bands for structure, and a blueprint-grid sheet behind Products; night navy only for the hero, bar, menu and footer.
- One orange action: Get in touch. Every other button is navy.
- The client marquee stays, with an A–Z index beneath for checking a reference.

## Colors

The frontmatter keeps the original token keys so the tooling reads them: `icontrol-navy` holds Navy, `icontrol-orange` Orange Action, `icontrol-orange-strong` Orange Deep, `hero-gray` Night Navy, `card-gray` Canvas.

### Primary
- **Navy** (#001E5E): structure and actions. Buttons, links, card titles, product-line markers, section icons, focus on light. White on it 15.6:1; on Canvas 13.8:1.
- **Night Navy** (#04102C): the hero wash (92% behind the text easing to 48%), the scrolled bar, the phone menu, the footer, the `theme-color`.

### Secondary
- **Orange Action** (#CC4A00): the one orange button, Get in touch. White on it 4.6:1.
- **Orange Deep** (#A83C00): the hover of every filled button. White on it 6.3:1.
- **Orange Light** (#FFB27A): focus and highlights on Night Navy (10.7:1).

### Neutral
- **White** (#FFFFFF): the page and every card, register and record.
- **Canvas** (#EEF1F6): the Services and Clients bands, and the image wells in cards.
- **Ink** (#222222): text; 15.9:1 on white, 14.0:1 on Canvas.
- **Steel** (#5C6370): metadata, scopes, brand lines; 6.0:1 on white, 5.3:1 on Canvas.
- **Hairline** (#D3D9E2) and **Hairline Soft** (#E2E7EE): edges and dividers.
- **Error** (#B3261E): 6.6:1 on white.

### Named Rules
**The Metadata Rule.** Counts and labels are plain Steel text in a header row or a record, never giant figures.

**The One Orange Rule.** Only Get in touch is orange; every other button is navy and hovers to Orange Deep.

**The Human Edges Rule.** The hero, the About story and Contact stay photographic or prose; the spec-sheet treatment is for products, services, credentials and the client index only.

**The Night Navy Wash Rule.** Photos behind text sit under Night Navy, darkest behind the text. White text measured 12.4:1 or better on every slide at 1440×900 and 390×844.

## Typography

**Display Font:** Roboto (with Arial, sans-serif)
**Body Font:** Roboto (with Arial, sans-serif)

**Character:** the original single sans, set plainly. Hierarchy comes from size and weight (400, 500, 700).

**Delivery:** Roboto is self-hosted as a variable font (`assets/fonts/`, one file per character set covering every weight), with the Latin file preloaded and `font-display: swap`.

### Hierarchy
- **Display** (700, clamp(1.9rem, 3.6vw, 3.125rem), 1.2): the hero tagline. On phones clamp(1.6rem, 7vw, 2.1rem).
- **Headline** (Barlow Semi Condensed 700, 2.75rem / 44px, navy; 2.06rem / 33px on phones): left-aligned section titles in the header row, after the icon tile, with uppercase Steel metadata on the right.
- **Display** (hero): clamp(2.1rem, 4.4vw, 3.5rem), 56px at 1440, line-height 1.08, -0.015em.
- **Title Large** (700, clamp(1.25rem, 2.5vw, 1.625rem), 1.3): the family name at the top of a product popup.
- **Title Service** (700, clamp(1.25rem, 1.7vw, 1.5rem), 1.35): service card titles.
- **Title** (700, 1.125rem, 1.35): product card titles. Product names inside a popup use 1rem.
- **Lead** (500, 1.125rem): the Contact opening line. The hero paragraph is clamp(1rem, 1.4vw, 1.25rem) at 400, white.
- **Body** (400, 1rem, 1.6): running text and contact details. About copy is clamp(1rem, 1.3vw, 1.25rem) at 1.7, within 75ch.
- **Body Small** (400, 0.9375rem): popup item descriptions, the footer.
- **Button** (500, 1.125rem): the hero button. Inquire, routes and Send use Nav (500, 1rem).
- **Label** (400, 0.875rem): product card descriptions, hero fact captions, the marquee toggle.
- **Caption** (400, 0.8125rem): hero fact captions on phones.

### Named Rules
**The Two Faces Rule.** Barlow Semi Condensed (600/700, self-hosted) for headings, names, labels, navigation and buttons; Roboto (400/500/700) for reading text. No third typeface, no italics, no gradient text.

**The Readable Floor Rule.** No functional text below 11px and no body text below 12px, including captions on phones.

## Layout

- **Order (the original's):** Hero → scroll chevron → Our Products → Our Services → About Us → Our Partners → Our Clients/Projects → Contact Us → Footer.
- **Widths:** text containers max 1300px; the product carousel and service grid max 1400px; the client marquee runs edge to edge. Side gutters 5%, 16px at 768px and below.
- **Sections:** vertical padding clamp(56px, 7vw, 100px). The heading block is centred, 36px above its content (24px on phones). A 56px scroll margin keeps anchor jumps clear of the fixed bar.
- **Hero:** at least 88% of the screen height. The text column (max 720px) sits on the left; on phones it anchors to the bottom. The black scroll chevron sits on the white page just below the hero.
- **Products:** one row of cards that scrolls sideways, with an arrow each side: four cards in view from 1200px, three from 901px, two from 601px, one on phones (arrows still either side).
- **Services:** an auto-fill grid (280px minimum, 20px gap): four columns at full width. At 600px and below, compact cards in one column: a 96px photo on the left, title, description and Inquire on the right, 12px apart (the Services section went from 2,492px to 1,905px tall at 390px wide).
- **About:** text beside the hexagon collage; stacked below 900px with the collage centred.
- **Partners:** four columns. Schneider Electric's logo, EcoXpert and Certified Alliance in row one, Nidec, Danfoss and Narada in row two, and the certification badges spanning both rows on the right. Two columns below 900px.
- **Clients:** the marquee, with the A–Z index below it.
- **Contact:** the white panel, routes and guidance left, details and map right; one column below 900px.
- **Breakpoints:** 1200px, 1024px (desktop links above, hamburger below), 900px, 768px, 600px, plus `hover`/`pointer` for touch.

## Elevation & Depth

Light, low shadows, as on the original. Product cards barely lift off the page; service cards and popup items sit a little higher. Floating layers (the scrolled bar, the popup) carry their own heavier shadow. Every shadow is black at low opacity, offset and blurred.

### Shadow Vocabulary
- **Product card** (`0 2px 5px rgba(0, 0, 0, 0.1)`); on hover or keyboard focus `0 8px 18px rgba(0, 0, 0, 0.14)`.
- **Service and popup item card** (`0 4px 8px rgba(0, 0, 0, 0.2)`).
- **Panel** (`0 4px 12px rgba(0, 0, 0, 0.12)`): the Contact panel and the popup's close disc.
- **Nav bar** (`0 2px 16px rgba(0, 0, 0, 0.25)`): the frosted gray bar once the page scrolls.
- **Popup** (`0 8px 30px rgba(0, 0, 0, 0.35)`) over a black backdrop at 70%.

### Named Rules
**The Neutral Shadow Rule.** Shadows are black at low opacity, always offset and blurred; never tinted, never a zero-offset halo.

## Shapes

Gently rounded, as on the original.
- **4px (controls):** every button, form fields, chips, the client-index toggle, the call shortcut.
- **6px (containers):** product and service cards, the register, the company record, popups, the Contact panel, the map.
- **Round:** the popup's close button (a 44px white disc).

Product photos sit uncropped (`object-fit: contain`) at 150px tall (130px on phones), because equipment must be shown whole.

Icons: one drawn style, inline SVG on a 24px grid with round caps and `currentColor`: the six section icons (gear, hard hat, building, handshake, briefcase, handset) at 1.75 stroke, 36px (30px on phones); the carousel and scroll chevrons at 2.4–2.6 stroke; the contact icons (clock, telephone, mobile, envelope, pin) at 1.6 stroke, 32px; and the interface icons (close, clear, call, pause, play). The raster icons in `Images/web/icons/` are no longer used.

## Components

### Buttons
- **Get in touch:** Orange Action fill (the one orange button), white 1.125rem medium, 16px × 36px, 4px radius, at least 48px tall; Orange Deep on hover. The hero's only button.
- **Nav Contact (desktop):** a 2px white outline at 70%, 5px radius; hover fills white with gray text.
- **Inquire:** navy fill, 10px × 24px, 4px radius, at least 44px tall, Orange Deep on hover, presses to 97%. Its accessible name includes the item ("Inquire about Modicon PAC"), and it sets the Contact topic.
  - **Service cards:** Inquire sits under the text at rest, on every device (every action is visible without hover). On pointer devices, pointing at the card still dims its photo (a 20% black layer over the top 180px).
  - **Inside a product popup:** every item shows Inquire under its text at rest, on every device.
- **Route buttons (Contact, form off):** "Email about a new project" filled navy; "Email for support on an existing system" outlined navy. Both 48px tall.
- **Send (form on):** filled navy, min 220px, 48px; while sending, navy at 70% with a progress cursor.

### Cards / Containers
- **Product card (spec sheet):** white, 1px Hairline edge, 6px radius, 8px inner padding, left-aligned: photo in a Canvas image well (12px padding, 4px corners), the family name in navy (a real button whose hit area covers the card), the brand line in Steel (read from the popup's partner logo, e.g. "Schneider Electric Industrial Automation"), up to four product lines with small navy square markers (three on phones; "+N more" beyond, except that a card shows every line when only one would be hidden, so it never says "+1 more"), then a navy "View N products ›" line (label size, 500) at the foot. N is counted by Products.Js from the card's own popup (3, 6, 8, 5, 3, 2, 3), and the title button is described by that line for screen readers. Hover lifts the card to 104% with a deeper shadow and nudges the chevron 3px right (pointer devices only).
- **Service card (row):** white, 1px Hairline edge, 6px radius: a 150×120 photo in a Canvas well on the left, then a number label (01–07, CSS counter, 0.8125rem display face, Orange Text) above the navy title, description and Inquire; two columns of rows from 901px, one below. Compact and left-aligned at 600px and below (see Layout).
- **Partner card:** no container: the logo, then its caption in Ink bold beneath (Schneider Electric, Nidec, Danfoss, Narada).

### Product Carousel (signature)
- The row scrolls natively (swipe, trackpad, Tab between cards) and snaps to card edges.
- The original black arrows (44px, 26px on phones) in buttons of 56×56px (44×48px on phones, the minimum touch target) step it one card at a time; at either end the arrow dims to 25% but stays focusable (`aria-disabled`).
- A card opens its family popup on click, Enter or Space.

### Product Popup
- A white 10px panel (max 1200px wide, 90% of the screen tall) over black at 70%. Partner logo, family name in Title Large, optional Hardware / Software group headings, then an auto-fill grid of item cards.
- **Close:** a 44px white disc with a drawn X, fixed at the top right. Escape, the backdrop and the close button all close it; Inquire closes it, sets the Contact topic and moves focus to Contact. Otherwise focus returns to the card.

### Client Marquee (signature)
- All 26 logos at clamp(56px, 6vw, 88px) tall, 48px apart, scrolling left on a 70s loop. Two copies make the loop seamless; the copy is hidden from screen readers.
- No visible pause button (the owner's choice). The strip is its own control, which meets WCAG 2.2.2: it pauses on pointer hover, on keyboard focus (it is in the Tab order, with a 3px navy focus ring and an aria-label that explains it), and a tap or click stops or restarts it; it also stops while off screen. All logos load together once the row is near, so none slides in blank.
- With reduced motion it stops and shows the logos once, in centred rows.

### Contact
- **Topic chip:** "Asking about Altivar Process (ATV600 and ATV900)" on Tint with a 44px clear button; it also fills the email subject and body.
- **Order:** the lead, the chip, "What to include" (site, system and model numbers, work needed, timeline), then "Email or call our engineers directly" and the two route buttons. Both routes, and any topic email, open with the four "What to include" prompts in the body.
- **Copy fallback:** under the routes, "No mail app on this device? Write to support@icontroltech.com from any email account." with the address as selectable text and an outlined **Copy address** button (44px). It copies with the Clipboard API and announces "Copied …" in a polite live region; without clipboard access it selects the address and says so. The separate "Or call" line was removed; both numbers stay in the details column.
- **Support route:** outlined, hovers to the filled hover colour like every other button.
- **Form switch:** `data-form="off"` on `.contact-area` shows the routes; `"on"` shows the labelled form.
- **Details:** hours, telephone (63) 7-2700-19284, mobile +(63) 917-7912660, support@icontroltech.com, 228 Chestnut St., Brgy. San Roque, 1801 Marikina City; the map loads only as it nears the screen.

### Inputs / Fields
- White fill, 1px Field Border, 4px radius, 12px padding, a visible label above. Focus: 2px navy outline. Error: Error Red border and message.

### Navigation
- **At rest:** transparent over the hero; the logo clamp(48px, 7vw, 104px) tall.
- **Desktop (1024px and up):** links inline (Products, Services, About Us, Partners, Clients), then the outlined Contact. Links turn Orange Light on hover.
- **Below 1024px:** the hamburger opens a full-screen night-navy layer: links at 1.75rem bold, then "Call (63) 7-2700-19284" in Orange Light. The page behind is inert and does not scroll.
- **Scrolled (past 40px):** the frosted gray bar fades in and the logo shrinks to 48px (40px on phones, 34px below 360px).
- **Call shortcut (below 1024px, scrolled only):** a phone-handset link (`tel:`) appears between the logo and the hamburger, outlined in white like the desktop Contact, at least 44×44px. From 480px it reads "Call" beside the icon; below 480px it is the icon alone. Its spoken name is "Call (63) 7-2700-19284". It is absent at the top of the page (the hero has Get in touch) and while the menu is open (the menu has its own call link).
- **Footer:** the original gray bar: Facebook, LinkedIn and Staff webmail links, then "© [year] IControlTech Inc. All rights reserved."

### Hero
- Seven field photos crossfade on a 42s loop (6s each, 1.5s fade) under the gray wash; each has its own horizontal focus point for narrow screens. The loop stops while the header is off screen and holds photo 1.
- **Facts row** (kept from the redesign): a 1px rule at 20% white, then "2013" (Established), "24/7" (Technical support), "Schneider Electric" (Certified Alliance System Integrator), "PCAB · PhilGEPS" (Licensed contractor · Platinum member). One row on desktop, 2×2 on phones.
- **Copy:** the tagline, and a paragraph in the About section's own wording (system integrator, design to maintenance, sectors served).

### Motion
- **Ownership:** this section records the motion as built. Motion and interaction decisions follow the AI for UI skills, within the precedence rules and the motion identity (precise, damped, no bounce) in [docs/DESIGN-WORKFLOW.md](docs/DESIGN-WORKFLOW.md), where a motion design phase is proposed.
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`) for arrivals; the same curve for exits, which are faster than entrances.
- **Hero:** photos crossfade (no zoom); content rises once on load (0.9s, staggered 0.12s).
- **Cards:** product cards lift to 104% over 0.3s on hover, and their "View N products" chevron moves 3px over 0.2s; the service photo dim and Inquire fade in over 0.25s; Inquire presses to 97% over 0.15s; arrows and the scroll chevron grow to 110% on hover and press to 90%.
- **Call shortcut:** fades in over 0.2s (opacity only) when it appears; disappears at once.
- **Carousel:** smooth scroll by one card per arrow press.
- **Marquee:** a linear 70s loop, paused on hover, off screen, or by the button.
- **Popup:** in 0.3s (fade, rise 16px, scale from 0.98), out 0.2s with the same ease-out curve (no ease-in); it closes only after its own exit ends.
- **Menu:** overlay 0.35s; items rise 16px over 0.4s, staggered 0.04s.
- **Reduced motion:** the slideshow holds photo 1, the marquee stops and wraps, the carousel jumps, the popup opens and closes at once, cards and arrows do not scale, the card chevron does not move, and menu items appear without moving. The call shortcut keeps its short fade; Inquire keeps its fade and its 97% press.

### Spec-sheet components (Concept C)
- **Section header row:** drawn icon (30px, navy), title, Steel metadata pushed right ("7 product families · 30 product lines", "7 services · design to maintenance", "4 technology partners", "26 organizations"), 1px Hairline beneath; the metadata wraps under the title on phones.
- **About story:** prose in the company's own words. The partnerships are stated once, in the register: About names the four partners in one line that links there ("Schneider Electric, Danfoss-Vacon, Control Techniques (Nidec) and Narada: see each partnership under Our Partners") instead of repeating their statements as a list.
- **Company record (About):** a definition list that follows the story around the honeycomb: Started, Incorporated, Scope, Systems, Technical support, Contractor licence, Government procurement, every value from the About copy. 
- **Register (Our Partners):** one bordered list of the four technology partners (Schneider Electric, Danfoss-Vacon, Control Techniques (Nidec), Narada): logo on a Canvas tile, name (h3) and scope, statement. Accreditations (PCAB, PhilGEPS) are not partners and are not listed here; they appear in the hero facts, the company record and the About story.
- **Client index:** a "All 26 clients, A–Z" disclosure (`<details>`) under the marquee, listing the names in columns (two on phones). A drawn chevron points down when closed and up when open (0.2s; instant under reduced motion).
- **Product popup (spec sheet):** left-aligned: partner logo, family name in navy, the family summary in Steel, Hardware/Software group labels over a hairline, then products as rows in a two-column grid (one column below about 940px): a 132×112 photo well on the left; the product line in navy as the lead; the description in Steel at label size; Inquire at the foot of the text, always visible. Phones use 88px wells.
- **Carousel position:** Steel metadata under the row: "1–4 of 7 product families" when several cards show, "1 of 7 · Family name" when one does; it updates as the row scrolls.
- **About on phones:** the story shows its first paragraph and a "Read the full company story" button (44px, navy outline, `aria-expanded`); the rest stays in the page and opens in place. Wider screens show the whole story. The company record and register carry the same facts at a glance.
- **Phones (600px and below):** popup products become compact rows (an 88px photo in a Canvas well on the left; name, description and Inquire on the right); register rows put the logo (96px) beside the name with the statement beneath and 44px badges; the company record keeps label and value side by side. Measured at 390px: page 9,930 → 9,337px, Partners 1,744 → 1,308px, the Energy popup 4,122 → 2,754px.

- **Hover only on pointers:** every button's hover fill (Get in touch, Inquire, routes, Send, Copy address) applies only under `(hover: hover) and (pointer: fine)`, so a tap on a phone never leaves a button orange; presses still give a 97% scale.
- **Services, desktop:** an odd last service row is centred at the width of one column instead of leaving a hole.
- **Scrolled bar:** its background fades in (0.3s, opacity only); the padding and logo size change instantly, so no layout property animates on scroll.
- **Call routes (phones):** below 600px, under the two email routes, two outlined 48px buttons with a handset icon: "Call (63) 7-2700-19284" and "Call mobile +(63) 917-7912660" (the numbers as listed in the details; the landline's digits are still to be confirmed by the company). Wider screens show the numbers in the details column beside the routes. The telephone, mobile and email links in the details have a 44px tap area without changing the line spacing.
### Richer pass (finish, same structure)
- **Section icon tile:** the drawn icon (24px, white, 1.6 stroke) in a 42px navy tile with 10px corners (38px on phones), before each section title.
- **Hero actions:** Get in touch (the one orange button) and a quiet "Explore products" outline beside it (1.5px white inset ring; fills white on pointer hover). On phones both share the row and may wrap.
- **Depth:** product cards, service rows, the record, the register and the Contact panel carry a soft two-layer navy-tinted shadow (0 1px 2px / 0 6px 18px at 6%); service rows lift 2px on pointer hover (none under reduced motion).
- **Showcase bands:** Products sits on a blueprint sheet: white, with a faint Navy grid (a 1px line at 7% every 120px and at 3.5% every 24px) on a background layer that fades out over the top and bottom 18% of the band; the heading's hairline is dropped because the grid already rules the sheet. Cards keep their white face and soft shadow. Services sits on the Canvas band; About is white so the two grey areas do not merge (its panel keeps its edge and shadow).
- **About:** on wide screens (901px and up) the honeycomb floats right and the story wraps around its hexagon outline (`shape-outside` with a polygon traced from the image's transparent edge, in percentages so it scales; 18px shape margin; the outline steps down around the caption). Story at 1.125rem, paragraphs capped at 66ch so lines stay under about 80 characters. The company record follows in the same flow as a two-column block (labels above values, each value pinned under its label; an odd last fact spans both columns) and fills the space left of the lower hexagons. On phones: story, honeycomb, record, stacked, the record keeping label and value side by side. Then a band of three colour field photos from the hero set (control room, panel work, cabinet wiring), 260px tall with 10px corners (150px on phones).
- **About panel:** the whole of About (story, honeycomb, company record, field photos) sits in one white panel (1px Hairline, 6px radius, the soft card shadow; 36–40px padding, 24px below 900px, 20/16px on phones). Inside it the record becomes a Canvas-tinted band (4px corners, no border or shadow) whose cells have a 12px × 14px inset, and the photos drop their shadows, so there is no box inside a box. The honeycomb is 46% of the panel's width, up to 560px (260px on narrow screens), served from a 560px file (`Images/web/about/collage4-560.webp`).
- **Team honeycomb (About):** the hexagon collage of the team at work, the section's emotional anchor ("family"), shown beside the story with the text following its edges (260px under the story on phones) with the caption "Our team, on site." in Steel. It is set in a warm brand duotone (an inline SVG filter, `#warm-duotone`: shadows Night Navy, mid-tones terracotta, highlights warm cream) with a soft navy drop shadow that follows the hexagons.
- **Register:** partner logos sit on Canvas tiles; Schneider Electric's badges sit under its name, and its five certifications run in one column in the statement.
- **Phones:** service rows use a 72px photo so titles get the width; the carousel position line reads "1 of 7 product families" (the card's own title is right above it).
### Type and colour with more life
- **Display face:** Barlow Semi Condensed, an engineered signage letter (narrow, like equipment nameplates), at 600/700 for the hero headline (up to 64px, -0.01em), section titles (44px desktop, navy), card, service, register and popup names (navy, 17–20px), navigation (600, 17px), buttons (600) and the small labels. Roboto stays for paragraphs, lists and details. The Barlow 700 Latin file is preloaded.
- **Colour roles:** Ink `#1F2A44` (navy-tinted text, 14.3:1 on white, 12.6:1 on Canvas); Steel `#4F5B6E` (6.9:1 / 6.1:1); Orange Text `#B54200` for small orange text: product brand lines and record labels (5.6:1 on white, 4.95:1 on Canvas); Hero Accent `#FF8A3D` on the word "Innovation" in the hero (measured 5.3:1 or better over all seven photos). List markers are orange; text links are navy with a 2px orange underline.
- **Labels:** section metadata and the carousel position line in 13px uppercase Barlow 600 with 0.06em tracking (Steel); record labels in 12px uppercase Barlow 700 with 0.07em tracking (Orange Text).
## Do's and Don'ts

### Do:
- **Do** open every section with the header row: icon, title, plain metadata, hairline.
- **Do** list product lines on product cards, read from each card's own popup, so nothing can drift.
- **Do** present the technology partners as one register, with each statement in the company's own wording; keep accreditations (PCAB, PhilGEPS) out of it.
- **Do** keep the hero, the About story and Contact human: photographs and prose.
- **Do** keep every action visible at rest, and give everything that moves a way to stop and a reduced-motion version.
- **Do** show equipment photos whole (`object-fit: contain`) in their image wells.

### Don't:
- **Don't** turn counts into big-number "hero metric" figures.
- **Don't** add navy bands mid-page (a navy Products band was tried and rejected on 1 December 2026), or set the whole page as a datasheet.
- **Don't** add eyebrow labels above section titles; metadata sits beside the title.
- **Don't** add any fact, figure, certificate number or project that the company hasn't supplied.
- **Don't** introduce a second typeface or gradient text.
- **Don't** drop functional text below 11px, even on phones.
