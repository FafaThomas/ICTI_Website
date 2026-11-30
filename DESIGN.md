---
name: iControlTech Inc. Website
description: The original icontroltech.com look, kept and made sound. A white page over a diagonal orange ribbon, a gray photo hero with the navy button, centred section headings with their icons, and light product and service cards.
colors:
  icontrol-navy: "#001E5E"
  icontrol-orange: "#FF6600"
  icontrol-orange-strong: "#CC4A00"
  orange-light: "#FFB27A"
  hero-gray: "#333333"
  page: "#FFFFFF"
  surface: "#FFFFFF"
  card-gray: "#F9F9F9"
  ink: "#222222"
  muted: "#666666"
  border: "#CCCCCC"
  border-soft: "#DDDDDD"
  field-border: "#8A9099"
  tint: "#F4F4F4"
  error-red: "#B3261E"
typography:
  display:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3.125rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: "2.25rem"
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
  sm: "5px"
  lg: "10px"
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

**Creative North Star: "The Original, Refined"** (Phase 3, Concept A, branch `design/concept-a-original-refined`)

This is the company's own look, the one live at icontroltech.com (git commit `44bdaa1` matches the live stylesheet exactly), kept recognisable and rebuilt properly underneath. A gray-washed photo slideshow opens the page with the tagline and a navy "Get in touch" button. Below it the page is white, with the diagonal orange ribbon fixed behind everything as you scroll. Each section opens with a centred heading and its small black icon: Our Products, Our Services, About Us, Our Partners, Our Clients/Projects, Contact Us. Products are a carousel of light cards with big black arrows, services a grid of white cards, partners a grid of logos with captions, and clients a slow logo marquee.

The owner's direction (30 November 2026): "I don't want to move away too much from the original design." So visible change stays small, and the work goes into what visitors don't see: accessibility, keyboard paths, contrast, speed, image weight, a secure form handler. Concept A keeps every element a returning visitor recognises and makes them consistent: one interface orange (Orange Strong; the bright orange survives only in the ribbon image), one drawn icon style, one type and spacing scale, and two radii with a rule. A short "Engineer's Catalogue" redesign (navy bands, left-aligned headings with orange rules, a registry of credentials, a client grid) was retired for this reason. Three of its parts stay because the owner chose them: the desktop menu links, the hero facts row, and the Contact section.

**Key Characteristics:**
- A white page over the fixed orange ribbon on landscape screens; plain white on portrait screens, as the original showed on phones.
- A gray (#333 at 80%) wash over the hero photos, the scrolled bar, the phone menu, and a plain gray footer bar.
- Navy is the button and link color; orange is the ribbon and the hover color of buttons.
- Centred section headings with the original black icons.
- Light, quiet cards: #F9F9F9 product cards with a thin #CCC edge, white service cards with a soft shadow.
- One family, Roboto, at 400, 500 and 700.

## Colors

The original palette: navy and orange on white, with a charcoal gray for the photo wash and the footer.

### Primary
- **iControl Navy** (#001E5E): every button fill (Get in touch, Inquire, the project route, Send), links in Contact, focus outlines on white.

### Secondary
- **iControl Orange** (#FF6600): the ribbon. Never behind white text (2.9:1).
- **iControl Orange Strong** (#CC4A00): the hover fill of every navy button, the original orange hover darkened so white text still measures 4.6:1. Also the hover color of contact links.
- **Orange Light** (#FFB27A): the focus ring on gray surfaces (hero, menu, footer) and the phone menu's call link.

### Neutral
- **Hero Gray** (#333333): the photo wash at 80%, the scrolled nav bar at 90% with a blur, the phone menu at 96%, the footer at 100%, and the browser `theme-color`.
- **Page / Surface** (#FFFFFF): the page, service cards, popups, the Contact panel, form fields.
- **Card Gray** (#F9F9F9): product cards.
- **Ink** (#222222): text and headings. 15.9:1 on white, and at least 4.5:1 over the ribbon except its narrow fold shadow. (The original #333 dipped to about 4.3:1 on the ribbon's darker top.)
- **Muted** (#666666): card descriptions and the contact call line; only on white or card gray (5.7:1).
- **Border** (#CCCCCC): card edges and the marquee toggle. **Border Soft** (#DDDDDD): the Contact panel, popup close disc and map.
- **Field Border** (#8A9099): form field edges (3.2:1).
- **Tint** (#F4F4F4): the "Asking about" chip and the map placeholder.
- **Error Red** (#B3261E): field errors and failed-send messages (6.6:1 on white).

### Named Rules
**The Navy Button Rule.** Buttons are navy and turn orange (Orange Strong) on hover, as on the original site. The only outlined buttons are the nav Contact link and the support route.

**The White-on-Orange Rule.** White text sits only on Orange Strong or darker, never on the ribbon orange.

**The Gray Wash Rule.** A photo behind text always sits under the #333 wash at 80%, so white text reads on every slide.

## Typography

**Display Font:** Roboto (with Arial, sans-serif)
**Body Font:** Roboto (with Arial, sans-serif)

**Character:** the original single sans, set plainly. Hierarchy comes from size and weight (400, 500, 700).

**Delivery:** Roboto is self-hosted as a variable font (`assets/fonts/`, one file per character set covering every weight), with the Latin file preloaded and `font-display: swap`.

### Hierarchy
- **Display** (700, clamp(1.9rem, 3.6vw, 3.125rem), 1.2): the hero tagline. On phones clamp(1.6rem, 7vw, 2.1rem).
- **Headline** (700, 2.25rem / 36px, 1.2; 1.875rem / 30px on phones): the centred section headings ("Our Products"), raised from 30px so sections read as chapters on a long page.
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
- **Sections:** padding clamp(56px, 7vw, 100px) above, clamp(40px, 5vw, 72px) below (the cards already add space). Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 100px (`--space-1` … `--space-11`). The heading block is centred, 36px above its content (24px on phones). A 56px scroll margin keeps anchor jumps clear of the fixed bar.
- **Hero:** at least 88% of the screen height. The text column (max 720px) sits on the left; on phones it anchors to the bottom. The black scroll chevron sits on the white page just below the hero.
- **Products:** one row of cards that scrolls sideways, with an arrow each side: four cards in view from 1200px, three from 901px, two from 601px, one on phones (arrows still either side).
- **Services:** an auto-fill grid (280px minimum, 20px gap): four columns at full width. At 600px and below, compact cards in one column: a 96px photo on the left, title, description and Inquire on the right, 12px apart (the Services section went from 2,492px to 1,905px tall at 390px wide).
- **About:** text beside the hexagon collage, shown in neutral graphite (grayscale) instead of the original violet tint; stacked below 900px with the collage centred.
- **Partners:** four columns. Schneider Electric's logo, EcoXpert and Certified Alliance in row one, Nidec, Danfoss and Narada in row two, and the certification badges spanning both rows on the right. Two columns below 900px.
- **Clients:** the marquee, with the pause button centred under it.
- **Contact:** the white panel, routes and guidance left, details and map right; one column below 900px.
- **Breakpoints:** 1200px, 1024px (desktop links above, hamburger below), 900px, 768px, 600px, portrait aspect (ribbon off), plus `hover`/`pointer` for touch.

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
- **5px (controls):** every button including the hero's, product cards, form fields, the topic chip, the nav Contact outline, the marquee toggle, the call shortcut.
- **10px (containers):** service cards, popup item cards, the popup, the Contact panel, the map.
- **Round:** the popup's close button (a 44px white disc).

Product photos sit uncropped (`object-fit: contain`) at 150px tall (130px on phones), because equipment must be shown whole.

Icons: one drawn style, inline SVG on a 24px grid with round caps and `currentColor`: the six section icons (gear, hard hat, building, handshake, briefcase, handset) at 1.75 stroke, 36px (30px on phones); the carousel and scroll chevrons at 2.4–2.6 stroke; the contact icons (clock, telephone, mobile, envelope, pin) at 1.6 stroke, 32px; and the interface icons (close, clear, call, pause, play). The raster icons in `Images/web/icons/` are no longer used.

## Components

### Buttons
- **Get in touch:** navy fill, white 1.125rem medium, 16px × 36px, 5px radius, at least 48px tall; Orange Strong on hover. The hero's only button.
- **Nav Contact (desktop):** a 2px white outline at 70%, 5px radius; hover fills white with gray text.
- **Inquire:** navy fill, 10px × 24px, 5px radius, at least 44px tall, Orange Strong on hover, presses to 97%. Its accessible name includes the item ("Inquire about Modicon PAC"), and it sets the Contact topic.
  - **Service cards:** Inquire sits under the text at rest, on every device (every action is visible without hover). On pointer devices, pointing at the card still dims its photo (a 20% black layer over the top 180px), the original's gesture.
  - **Inside a product popup:** every item shows Inquire under its text at rest, on every device.
- **Route buttons (Contact, form off):** "Email about a new project" filled navy; "Email for support on an existing system" outlined navy. Both 48px tall.
- **Send (form on):** filled navy, min 220px, 48px; while sending, navy at 70% with a progress cursor.

### Cards / Containers
- **Product card:** card gray, 1px #CCC edge, 5px radius, centred: photo, title (a real button whose hit area covers the card), the family summary in Muted label size, then a navy "View N products ›" line (label size, 500) at the foot. N is counted by Products.Js from the card's own popup (3, 6, 8, 5, 3, 2, 3), and the title button is described by that line for screen readers. Hover lifts the card to 104% with a deeper shadow and nudges the chevron 3px right (pointer devices only).
- **Service card:** white, 1px #CCC edge, 10px radius, centred: photo, title, description, Inquire. Compact and left-aligned at 600px and below (see Layout).
- **Partner card:** no container: the logo, then its caption in Ink bold beneath (Schneider Electric, Nidec, Danfoss, Narada).

### Product Carousel (signature)
- The row scrolls natively (swipe, trackpad, Tab between cards) and snaps to card edges.
- The original black arrows (44px, 26px on phones) in buttons of 56×56px (44×48px on phones, the minimum touch target) step it one card at a time; at either end the arrow dims to 25% but stays focusable (`aria-disabled`).
- A card opens its family popup on click, Enter or Space.
- Under the row, "1–4 of 7 product families" ("1 of 7" on phones) updates as it scrolls.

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
- **Copy fallback:** under the routes, "No mail app on this device? Write to support@icontroltech.com from any email account." with the address as selectable text and a navy-outlined **Copy address** button (44px). It copies with the Clipboard API and announces "Copied …" in a polite live region; without clipboard access it selects the address and says so. The separate "Or call" line was removed; both numbers stay in the details column.
- **Support route:** navy outline, hovers to Orange Strong fill like every other button.
- **Form switch:** `data-form="off"` on `.contact-area` shows the routes; `"on"` shows the labelled form.
- **Details:** hours, telephone (63) 7-2700-19284, mobile +(63) 917-7912660, support@icontroltech.com, 228 Chestnut St., Brgy. San Roque, 1801 Marikina City; the map loads only as it nears the screen.

### Inputs / Fields
- White fill, 1px Field Border, 5px radius, 12px padding, a visible label above. Focus: 2px navy outline. Error: Error Red border and message.

### Navigation
- **At rest:** transparent over the hero; the logo clamp(48px, 7vw, 104px) tall.
- **Desktop (1024px and up):** links inline (Products, Services, About Us, Partners, Clients), then the outlined Contact. Links turn #CCC on hover, as on the original.
- **Below 1024px:** the hamburger opens a full-screen gray layer: links at 1.75rem bold, then "Call (63) 7-2700-19284" in Orange Light. The page behind is inert and does not scroll.
- **Scrolled (past 40px):** the frosted gray bar fades in and the logo shrinks to 48px (40px on phones, 34px below 360px).
- **Call shortcut (below 1024px, scrolled only):** a phone-handset link (`tel:`) appears between the logo and the hamburger, outlined in white like the desktop Contact, at least 44×44px. From 480px it reads "Call" beside the icon; below 480px it is the icon alone. Its spoken name is "Call (63) 7-2700-19284". It is absent at the top of the page (the hero has Get in touch) and while the menu is open (the menu has its own call link).
- **Footer:** the original gray bar: Facebook, LinkedIn and Staff webmail links, then "© [year] IControlTech Inc. All rights reserved."

### Hero
- Seven field photos crossfade on a 42s loop (6s each, 1.5s fade) under a graded wash: graphite at 90% behind the text, easing to 45% on the right so the work shows (phones: 70% at the top to 90% under the text). White text measured 8.25:1 or better on every slide at 1440×900 and 390×844; each has its own horizontal focus point for narrow screens. The loop stops while the header is off screen and holds photo 1.
- **Facts row** (kept from the redesign): a 1px rule at 20% white, then "2013" (Established), "24/7" (Technical support), "Schneider Electric" (Certified Alliance System Integrator), "PCAB · PhilGEPS" (Licensed contractor · Platinum member). One row on desktop, 2×2 on phones.
- **Copy:** the tagline, and a paragraph in the About section's own wording (system integrator, design to maintenance, sectors served).

### Motion
- **Ownership:** this section records the motion as built. Motion and interaction decisions follow the AI for UI skills, within the precedence rules and the motion identity (precise, damped, no bounce) in [docs/DESIGN-WORKFLOW.md](docs/DESIGN-WORKFLOW.md), where a motion design phase is proposed.
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`) for arrivals; the same curve for exits, which are faster than entrances. Durations: press 150ms, hover 200ms, reveal 250ms, dialog 300ms.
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
- **Do** keep the site recognisable as icontroltech.com: the ribbon, the gray hero, the navy button, the centred headings with their icons, the carousel, the marquee.
- **Do** put improvements under the hood first (accessibility, speed, contrast) and propose visible departures before building them.
- **Do** keep buttons navy with the Orange Strong hover, and white text only on navy or Orange Strong.
- **Do** keep page text at Ink (#222222) wherever it can sit over the ribbon.
- **Do** show Inquire on keyboard focus and on touch screens, not only on hover.
- **Do** give every moving thing a way to stop: pause off screen, a pause control for anything that loops, and a reduced-motion version.
- **Do** show equipment photos whole (`object-fit: contain`).

### Don't:
- **Don't** put white text on the ribbon orange (#FF6600); it measures 2.9:1.
- **Don't** reintroduce the retired redesign's navy bands, left-aligned headings with orange rules, credential register or client grid without the owner asking.
- **Don't** use background-attachment: fixed for the ribbon; it lives on a fixed layer behind the page.
- **Don't** put muted gray text (#666) directly on the page where the ribbon can pass behind it; keep it inside cards.
- **Don't** introduce a second typeface or gradient text.
- **Don't** drop functional text below 11px, even on phones.
