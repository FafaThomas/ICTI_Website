# Visual direction: iControlTech Inc. website

**Phase 3, 30 November 2026. A proposal for approval; nothing is implemented.**

Inputs: [BRAND_ASSET_AUDIT.md](BRAND_ASSET_AUDIT.md), [DISCOVERY_AUDIT.md](DISCOVERY_AUDIT.md), [REDESIGN_RECOMMENDATIONS.md](REDESIGN_RECOMMENDATIONS.md), [DESIGN.md](../DESIGN.md), [PRODUCT.md](../PRODUCT.md), the current site, and two Impeccable critiques (21/28 before Phase 2, 20/28 after; see §6). Visual guidance follows Impeccable; interaction and motion guidance follows AI for UI (Emil Kowalski), as set out in [DESIGN-WORKFLOW.md](DESIGN-WORKFLOW.md). The token-level detail for the recommended concept is in [DESIGN_SYSTEM_PROPOSAL.md](DESIGN_SYSTEM_PROPOSAL.md).

## 1. What the design has to say

To engineers and facility heads deciding whether iControlTech can deliver their project, the site must communicate:

| Quality | What carries it visually |
|---|---|
| Engineering competence | Real model numbers, specs and standards set clearly; nothing vague |
| Industrial reliability | A steady, repeatable system: the same component always looks and behaves the same |
| Technical sophistication | Precision in the details (alignment, type, consistent icons), not effects |
| Professional credibility | Named partners, accreditations and clients presented plainly and legibly |
| Established experience | Restraint and continuity with the identity the company already has (since 2013) |

And it must avoid: SaaS gradients, glassmorphism as decoration, startup illustrations, stock photography of people, decorative animation, and anything that would make an engineer wonder whether the claims are inflated.

## 2. Starting point: what is inconsistent today

From the brand audit and the critiques:

1. **The logo and the website use different colours.** The logo is red, gold-amber, circuit cyan-blue and dark metal; the site is navy and `#FF6600` orange. Navy appears nowhere in the logo.
2. **Three oranges:** logo gold, ribbon peach, UI orange.
3. **Four icon styles:** section clip art, heavy chevrons, contact line art, SVG interface icons.
4. **Mixed component rules:** 5px and 10px radii without a rule; product Inquire always visible but service Inquire hover-only; one outlined button hovers navy while every other button hovers orange.
5. **Off-palette treatments:** the About collage's violet tint; a flat grey wash that makes all seven hero photos look the same.
6. **A raster-only logo** that blurs at nav-bar size and loses its ", Inc." on dark grey.
7. **Two spellings** of the company name.

Any direction has to fix 2–4 and 5. Directions differ in how they answer 1.

## 3. Three concepts

All three keep: the real field photos, the product and partner imagery, Roboto, every piece of business content, the one-page structure, and every function (carousel, popups, Inquire to Contact, call shortcut, map, marquee pause). They differ in how far they move from the original look.

### Concept A: "The Original, Refined" (recommended)

**Idea:** keep everything a returning visitor recognises (the orange ribbon, the grey photo hero, the navy "Get in touch", centred headings with their icons, the product carousel, the client marquee) and make it consistent: one orange, one icon style, one type scale, one spacing scale, one rule for buttons and cards.

**Personality:** dependable and familiar; the company you've known since 2013, now with sharper details.

**Palette:**

| Role | HEX | Use | Contrast |
|---|---|---|---|
| Navy | `#001E5E` | All buttons, links, focus on white | White on it 15.6:1 |
| Orange Strong | `#CC4A00` | Every button's hover; the single orange accent in text-sized use | White on it 4.6:1 |
| Ribbon orange | `#FF6600` (and the ribbon image) | The background ribbon only; never behind text | Decorative |
| Orange Light | `#FFB27A` | Focus ring and the menu call link on grey | 7.2:1 on `#333333` |
| Graphite | `#333333` | Photo wash (80%), scrolled bar, phone menu, footer | White on it 12.6:1 |
| Ink | `#222222` | All text and headings | 15.9:1 on white |
| Muted | `#666666` | Secondary text inside cards only | 5.7:1 on white, 5.5:1 on `#F9F9F9` |
| Card | `#F9F9F9` | Product cards | |
| Surface | `#FFFFFF` | Page, service cards, popups, Contact | |
| Line | `#CCCCCC` / `#DDDDDD` | Card edges / panel edges | |

**How it supports the identity:** continuity is credibility for an established company, and the owner has asked for it. Reliability shows as consistency rather than as a new look.

**Weakness:** it leaves the logo–website colour mismatch (inconsistency 1) in place. Navy remains a borrowed colour.

### Concept B: "Circuit"

**Idea:** take the palette from the logo instead of the 2023 site. The logo's circuit cyan-blue becomes the action colour; its gold-amber becomes the accent, used on dark surfaces; its metal becomes a dark graphite for the hero and footer. A fine circuit-trace line (from the bar over "Tech" in the wordmark) becomes the one decorative motif, used as section rules. The orange ribbon is retired.

**Personality:** technical and electrical. It looks like a controls company because it uses the logo's own language.

**Palette:**

| Role | HEX | Use | Contrast |
|---|---|---|---|
| Circuit blue | `#00699A` | Buttons, links, focus (a darkened logo cyan; the raw `#0090C0` gives only 3.65:1 with white) | White on it 6.0:1 |
| Signal amber | `#E8A33D` | Accent on dark only: hero highlights, focus on dark, the trace motif | 7.5:1 on `#1C2126` |
| Amber deep | `#A6511A` | Hover fill with white text | White on it 5.5:1 |
| Logo red | `#C8102E` | Errors only (echoes the "i") | 5.9:1 on white |
| Graphite | `#1C2126` | Hero wash, footer, menu | White on it 16.2:1 |
| Ink | `#1C2126` | Text | 16.2:1 on white |
| Steel | `#5A6470` | Secondary text | 6.0:1 on white |
| Steel light | `#B8C4CE` | Secondary text on graphite | 9.1:1 |
| Surface | `#FFFFFF`, page `#F4F6F8` | | |

**How it supports the identity:** it is the most brand-coherent option. The site and the logo finally speak one language, and "automation and electronics" is said by the colour itself.

**Weakness:** it is a visible departure. Returning visitors lose the ribbon and the navy; it needs the vector logo first (the raster logo's cyan has to sit beside a matching UI blue); and it contradicts the owner's "don't move away too much" for now.

### Concept C: "Spec Sheet"

**Idea:** present the company like a technical catalogue: a pale cool-grey page, left-aligned headings with a short rule, white spec-sheet cards with model lines on their faces, credentials as a register, clients as a reference grid, navy as structure, orange as a signal only.

**Personality:** precise and documentary, like a datasheet.

**Palette:** Navy `#001E5E`, Night navy `#04102C` (cover and footer), Orange Strong `#CC4A00` (one action per view), Canvas `#EEF1F6`, Ink `#333333` (11.2:1 on canvas), Steel `#5C6370` (5.3:1 on canvas), Surface `#FFFFFF`.

**How it supports the identity:** the most efficient for engineers who buy by model number; the strongest "precision" signal.

**Weakness:** it was built on 29–30 November and **rolled back at the owner's request** because it moved too far from the original. Listed so the decision is on record, not as a live option unless the owner reopens it.

### Comparison

| | A: Original, Refined | B: Circuit | C: Spec Sheet |
|---|---|---|---|
| Recognisable as today's icontroltech.com | Yes | Partly (photos, layout, logo) | No |
| Fixes logo–site colour mismatch | No | Yes | No |
| Fixes icons, oranges, component rules | Yes | Yes | Yes |
| Owner's stated preference | Matches | Departure | Rejected |
| Dependencies on the company | None | Vector logo files | None |
| Effort | Low to medium | Medium | Already built once |

## 4. Recommendation: Concept A now, with B kept as the long-term path

**Recommend Concept A.** Reasons:
1. The owner asked to stay close to the original, and that request postdates every other brief.
2. The remaining usability problems (the critique's P1s: mailto with no fallback, hidden service actions) are about consistency and clarity, which A fixes without changing the identity.
3. A doesn't depend on assets the company hasn't supplied.

**Keep B on record.** If the company supplies vector logo files and is open to a refresh later, B is the direction that makes the site and the brand one thing. A is built so that moving to B later means swapping token values, not rebuilding components.

## 5. The recommended direction in detail (Concept A)

### Personality

Familiar, steady, exact. Nothing on the page should look different from its neighbour without a reason. The page earns trust through specifics (models, partners, accreditations, real photos) and consistency, not decoration.

### Colour

Use the Concept A palette above. Rules:
- **One orange in the interface:** Orange Strong `#CC4A00`, as the hover of every button and for text-sized accents. `#FF6600` survives only in the ribbon image.
- **Buttons are navy and hover to Orange Strong,** filled or outlined, with no exceptions (today the support route hovers navy).
- **White text only on navy, Orange Strong or graphite.**
- **No new hues.** The About collage's violet tint becomes a neutral grey treatment.

### Typography

- **Roboto only,** self-hosted, weights 400 / 500 / 700. It is not the logo's face, but no file for the logo's face exists, and Roboto is the original site's type.
- **Scale (8 steps):** display 50px (clamped down to 26px on phones), section 36px (up from 30px, so sections read as chapters on a long page), service title 22px, card title 18px, lead 18px, body 16px, small 15px, label 14px, caption 13px.
- **Tabular figures** for model numbers and specifications, so they line up. No monospace.
- **Centred** headings and short card text (the original look); **left-aligned** anything longer than three lines (popup descriptions, About).
- **One display name:** whichever the company confirms (iControlTech or IControlTech), everywhere.

### Layout and spacing

- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 100. Every margin and padding uses one of these.
- **Sections:** the original order and centred icon headings. Vertical padding 72–100px on desktop, 56px on phones; tighter below grids, where the cards already provide space (the critiques measured empty bands of about 250px).
- **Containers:** 1,300px for text, 1,400px for card rows, full width for the marquee and hero.
- **Grids:** product carousel 4 / 3 / 2 / 1 per view; services 4 columns with the last row centred; partners 4 / 2 columns.

### Image and photography direction

- **Real work only.** Field photos of the company's engineers, panels and sites; manufacturer photos for products. No stock people, no illustrations, no AI-generated imagery.
- **Hero:** keep the seven photos. Lighten the wash from a flat 80% grey to a gradient that is darkest behind the text (about 85%) and lighter where the photo shows (about 45%), so the work is visible. Request higher-resolution originals of photos 1 and 3.
- **About collage:** keep the hexagon collage, and replace the violet tint with a neutral graphite duotone.
- **Products:** always whole (`object-fit: contain`) on white or the card grey; one consistent height per context.
- **Partner and client logos:** normalise to a common optical height; never recolour a partner's mark.

### Icons

**One drawn set:** 24px grid, 1.75px stroke, round caps and joins, `currentColor`. Redraw the same subjects so the original's meaning stays: gear-in-hand (products), hard hat (services), building (about), handshake (partners), briefcase (clients), handset (contact), the carousel chevrons, the scroll chevron, and the contact icons (clock, telephone, mobile, envelope, pin). The interface icons already drawn (close, clear, call, cue chevron) set the standard.

### Component principles

1. **One button system:** primary (navy fill), secondary (navy outline), on-dark (white outline). All hover to Orange Strong or white, all press to 97%, all at least 44px tall.
2. **One rule for actions:** every action is visible at rest. Hover may emphasise an action; it never reveals the only one. (This resolves the critique's P1 on service cards; the photo dim on hover can stay as the nod to the original.)
3. **Two radii with a rule:** 5px for controls (buttons, fields, chips, small cards), 10px for containers (service cards, popups, panels, map).
4. **Cards:** product cards (card grey, thin line, lift on hover) and content cards (white, soft shadow). No other card styles.
5. **Contact ends with a fallback:** the email address as selectable text with a Copy button beside the mailto routes; "What to include" before the buttons and inside the email body.

### Interaction and motion principles (AI for UI)

Motion expresses precision: things settle exactly, without bounce, and quickly.
- **Purpose first:** motion only for feedback (press, hover), state change (popup, menu, chip) or orientation (carousel scroll). No scroll-reveal on sections, no parallax, no decorative loops beyond the owner-approved marquee and the hero crossfade.
- **Timing:** press 150ms, hover 200ms, small reveals 250ms, popup 300ms; exits about two thirds of the entrance.
- **Easing:** one ease-out curve, `cubic-bezier(0.16, 1, 0.3, 1)`, for arrivals and exits. Retire the `ease-in` exits.
- **Properties:** `transform` and `opacity` only; the scrolled nav bar's padding and height change becomes a transform.
- **Hover** motion only on fine pointers. **Reduced motion:** gentler, not zero; fades stay, movement goes.

### Responsive principles

- **Phones first for the path to an engineer:** the call shortcut in the scrolled bar, compact service cards, compact popup items (the critique measured about 450px per popup item on a phone), Contact reachable without long scrolling.
- **Touch targets ≥ 44×44px** everywhere, including the carousel arrows and the marquee control.
- **No hover dependency on any device.**
- **Text zoom to 200%** without sideways scrolling, at every width from 320px (verified for the current build).
- **Breakpoints stay:** 1200, 1024 (menu), 900, 768, 600, plus portrait (ribbon off).

## 6. Evidence behind the recommendation

- **Critique before Phase 2 (21/28)** and **after (20/28).** The four Phase 2 changes measured as intended: correct product counts (3, 6, 8, 5, 3, 2, 3), readable Inquire, a working call shortcut, and 44px arrows. But the second reviewer weighed the contact fallback and component inconsistencies more heavily, so the score did not rise. Both point at consistency and the final contact step, which Concept A's component principles address.
- **The owner's rollback of Concept C** on 30 November.
- **The brand asset audit's colour measurements** (§2 there), which are the case for Concept B.

## 7. Decisions needed

1. Approve Concept A (recommended), or choose B or C.
2. Confirm the display name (iControlTech or IControlTech).
3. Ask the company for vector logo files (needed for B; useful for A's favicon and nav logo).
4. Approve the visible changes A implies: the lighter hero wash, the neutral collage tint, redrawn icons, Inquire visible at rest on service cards, and the Contact copy fallback.
