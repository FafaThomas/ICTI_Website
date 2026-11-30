---
name: iControlTech Inc. Website
description: Concept B, "Circuit". A light, corporate interface coloured from the company's own logo: circuit blue for actions, amber as the signal colour, graphite for the cover and footer, with one fine circuit-trace line under section headings.
colors:
  icontrol-navy: "#00699A"
  icontrol-orange: "#E8A33D"
  icontrol-orange-strong: "#A6511A"
  orange-light: "#E8A33D"
  hero-gray: "#1C2126"
  page: "#F4F6F8"
  surface: "#FFFFFF"
  card-gray: "#FFFFFF"
  ink: "#1C2126"
  muted: "#5A6470"
  border: "#D3DAE1"
  border-soft: "#E3E8ED"
  field-border: "#7C8794"
  tint: "#EAF2F7"
  error-red: "#C8102E"
  action-deep: "#00577F"
  steel-light: "#B8C4CE"
typography:
  display:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3.125rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.2
  title-large:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.3
  title-service:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.35
  title:
    fontFamily: "Roboto, Arial, sans-serif"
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
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
  nav:
    fontFamily: "Roboto, Arial, sans-serif"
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
  lg: "8px"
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

**Creative North Star: "Circuit"** (Phase 3, Concept B, branch `design/concept-b-circuit`)

The site takes its colours from the company's own logo instead of from the 2023 website. The circuit traces in "Tech" give the action colour (circuit blue, darkened to `#00699A` so white text measures 6.0:1), the gold "Control" ring gives the signal colour (amber `#E8A33D`, used on graphite and as one small node), and the metal ", Inc." gives the graphite of the cover and footer. The result says "automation and electronics" through colour alone, and the logo finally belongs to the page around it.

The interface is light and corporate: a cool off-white page, white cards with hairline edges and soft shadows, graphite only for the photo hero, the scrolled bar, the phone menu and the footer. The one decorative element is a fine circuit-trace line, with an amber node, beneath each section heading; nothing else is decorated. The orange ribbon is retired. Structure, content, photos and every interaction are the same as the original site's (the owner's brief for the comparison).

**Key Characteristics:**
- Colours measured from the logo file: circuit blue (actions), amber (signal), graphite (cover), with the logo's red only for errors.
- A light page (`#F4F6F8`) with white cards; graphite is the cover colour, not the page colour.
- One circuit-trace line per section heading; no other decoration, no tech patterns.
- The original structure: photo hero, centred headings with drawn icons, product carousel, services grid, About, Partners, client marquee, Contact.
- Buttons fill circuit blue and hover to amber-deep; every action is visible at rest.
- One family, Roboto, at 400, 500 and 700.

## Colors

Every colour below was taken from, or darkened from, the logo (see docs/BRAND_ASSET_AUDIT.md for the measurements). The frontmatter keeps the original token keys so the tooling reads them: `icontrol-navy` holds Circuit Blue, `icontrol-orange` Amber, `icontrol-orange-strong` Amber Deep, `hero-gray` Graphite.

### Primary
- **Circuit Blue** (#00699A): ACTION. Every button fill, links, section icons, the trace line, focus outlines on light. White on it 6.0:1; on the page 5.6:1.
- **Circuit Blue Deep** (#00577F): hovered text links.

### Secondary
- **Amber** (#E8A33D): SIGNAL. Only on graphite (7.5:1): hero fact figures, nav link hover, focus rings on dark, the phone menu's call link; and as the trace line's node. Never text on white.
- **Amber Deep** (#A6511A): the hover fill of every filled button; white on it 5.5:1.

### Neutral
- **Graphite** (#1C2126): the hero wash (92% behind the text easing to 50%), the scrolled bar, the phone menu, the footer, and the browser `theme-color`.
- **Page** (#F4F6F8): the page background.
- **Surface** (#FFFFFF): cards, popups, the Contact panel, the client band, form fields.
- **Ink** (#1C2126): text; 16.2:1 on white, 15.0:1 on the page.
- **Steel** (#5A6470): secondary text; 6.0:1 on white, 5.6:1 on the page. **Steel Light** (#B8C4CE) on graphite: 9.1:1.
- **Line** (#D3DAE1) card edges, **Line Soft** (#E3E8ED) panel edges, **Field Border** (#7C8794, 3.65:1).
- **Tint** (#EAF2F7): the "Asking about" chip.
- **Error** (#C8102E): the logo's red; 5.9:1 on white.

### Named Rules
**The Logo Palette Rule.** Interface colours come from the logo: blue acts, amber signals, graphite covers. No navy, no ribbon orange.

**The Amber-on-Dark Rule.** Amber is a signal on graphite. On light surfaces it appears only as the trace node, never as text.

**The White-on-Colour Rule.** White text only on Circuit Blue, Amber Deep or Graphite.

**The Graphite Wash Rule.** A photo behind text sits under graphite, darkest behind the text. White text measured 10.6:1 or better on every slide at 1440×900 and 390×844.

## Typography

**Display Font:** Roboto (with Arial, sans-serif)
**Body Font:** Roboto (with Arial, sans-serif)

**Character:** the original single sans, set plainly. Hierarchy comes from size and weight (400, 500, 700).

**Delivery:** Roboto is self-hosted as a variable font (`assets/fonts/`, one file per character set covering every weight), with the Latin file preloaded and `font-display: swap`.

### Hierarchy
- **Display** (700, clamp(1.9rem, 3.6vw, 3.125rem), 1.2): the hero tagline. On phones clamp(1.6rem, 7vw, 2.1rem).
- **Headline** (700, 2.125rem / 34px, 1.2, -0.01em; 1.75rem on phones): the centred section headings, each followed by the circuit-trace line (132×12px: a blue trace with one jog and an amber node).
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
**The One Family Rule.** Roboto is the only face. No second typeface, italics or gradient text.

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
- **Clients:** the marquee, with the pause button centred under it.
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
- **4px (controls):** every button, product cards, form fields, the topic chip, the nav Contact outline, the marquee toggle, the call shortcut.
- **8px (containers):** service cards, popup item cards, the popup, the Contact panel, the map.
- **Round:** the popup's close button (a 44px white disc).

Product photos sit uncropped (`object-fit: contain`) at 150px tall (130px on phones), because equipment must be shown whole.

Icons: one drawn style, inline SVG on a 24px grid with round caps and `currentColor`: the six section icons (gear, hard hat, building, handshake, briefcase, handset) at 1.75 stroke, 36px (30px on phones); the carousel and scroll chevrons at 2.4–2.6 stroke; the contact icons (clock, telephone, mobile, envelope, pin) at 1.6 stroke, 32px; and the interface icons (close, clear, call, pause, play). The raster icons in `Images/web/icons/` are no longer used.

## Components

### Buttons
- **Get in touch:** circuit blue fill, white 1.125rem medium, 16px × 36px, 4px radius, at least 48px tall; Amber Deep on hover. The hero's only button.
- **Nav Contact (desktop):** a 2px white outline at 70%, 5px radius; hover fills white with gray text.
- **Inquire:** circuit blue fill, 10px × 24px, 4px radius, at least 44px tall, Amber Deep on hover, presses to 97%. Its accessible name includes the item ("Inquire about Modicon PAC"), and it sets the Contact topic.
  - **Service cards:** Inquire sits under the text at rest, on every device (every action is visible without hover). On pointer devices, pointing at the card still dims its photo (a 20% black layer over the top 180px).
  - **Inside a product popup:** every item shows Inquire under its text at rest, on every device.
- **Route buttons (Contact, form off):** "Email about a new project" filled circuit blue; "Email for support on an existing system" outlined circuit blue. Both 48px tall.
- **Send (form on):** filled circuit blue, min 220px, 48px; while sending, circuit blue at 70% with a progress cursor.

### Cards / Containers
- **Product card:** white, 1px Line edge, 4px radius, centred: photo, title (a real button whose hit area covers the card), the family summary in Muted label size, then a circuit blue "View N products ›" line (label size, 500) at the foot. N is counted by Products.Js from the card's own popup (3, 6, 8, 5, 3, 2, 3), and the title button is described by that line for screen readers. Hover lifts the card to 104% with a deeper shadow and nudges the chevron 3px right (pointer devices only).
- **Service card:** white, 1px Line edge, 8px radius, centred: photo, title, description, Inquire. Compact and left-aligned at 600px and below (see Layout).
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
- Pauses on hover, while off screen, and with the "Pause logos" / "Play logos" button. All logos load together once the row is near, so none slides in blank.
- With reduced motion it stops and shows the logos once, in centred rows.

### Contact
- **Topic chip:** "Asking about Altivar Process (ATV600 and ATV900)" on Tint with a 44px clear button; it also fills the email subject and body.
- **Order:** the lead, the chip, "What to include" (site, system and model numbers, work needed, timeline), then "Email or call our engineers directly" and the two route buttons. Both routes, and any topic email, open with the four "What to include" prompts in the body.
- **Copy fallback:** under the routes, "No mail app on this device? Write to support@icontroltech.com from any email account." with the address as selectable text and an outlined **Copy address** button (44px). It copies with the Clipboard API and announces "Copied …" in a polite live region; without clipboard access it selects the address and says so. The separate "Or call" line was removed; both numbers stay in the details column.
- **Support route:** outlined, hovers to the filled hover colour like every other button.
- **Form switch:** `data-form="off"` on `.contact-area` shows the routes; `"on"` shows the labelled form.
- **Details:** hours, telephone (63) 7-2700-19284, mobile +(63) 917-7912660, support@icontroltech.com, 228 Chestnut St., Brgy. San Roque, 1801 Marikina City; the map loads only as it nears the screen.

### Inputs / Fields
- White fill, 1px Field Border, 4px radius, 12px padding, a visible label above. Focus: 2px circuit blue outline. Error: Error Red border and message.

### Navigation
- **At rest:** transparent over the hero; the logo clamp(48px, 7vw, 104px) tall.
- **Desktop (1024px and up):** links inline (Products, Services, About Us, Partners, Clients), then the outlined Contact. Links turn Amber on hover.
- **Below 1024px:** the hamburger opens a full-screen graphite layer: links at 1.75rem bold, then "Call (63) 7-2700-19284" in Amber. The page behind is inert and does not scroll.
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

## Do's and Don'ts

### Do:
- **Do** take every interface colour from the logo: Circuit Blue to act, Amber to signal on graphite, Graphite for the cover.
- **Do** keep the page light: graphite is for the hero, bar, menu and footer only.
- **Do** use the circuit-trace line only under section headings.
- **Do** put white text only on Circuit Blue, Amber Deep or Graphite.
- **Do** keep every action visible at rest, and give everything that moves a way to stop and a reduced-motion version.
- **Do** show equipment photos whole (`object-fit: contain`).

### Don't:
- **Don't** set amber text on white or on the light page.
- **Don't** add circuit-board patterns, glowing lines, grids, gradients or other "tech" decoration.
- **Don't** recreate, recolour or redraw the logo without the company's source files.
- **Don't** bring back the orange ribbon or the navy of the 2023 site on this branch.
- **Don't** introduce a second typeface or gradient text.
- **Don't** drop functional text below 11px, even on phones.
