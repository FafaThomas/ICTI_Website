# Design system proposal: iControlTech Inc. website

**Phase 3, 30 November 2026. A proposal for the recommended Concept A, "The Original, Refined" ([VISUAL_DIRECTION.md](VISUAL_DIRECTION.md)). Nothing is implemented.** Once approved, the values here move into `IndexStyle.css` `:root` and [DESIGN.md](../DESIGN.md), and the sidecar is regenerated.

Notation: **Current** is the value in `IndexStyle.css` today; **Proposed** is the change. Unchanged values are listed so the set is complete.

## 1. Tokens

### 1.1 Colour

| Token | Current | Proposed | Role |
|---|---|---|---|
| `--navy` | `#001E5E` | same | Buttons, links, focus on light |
| `--accent` | `#FF6600` | same, **ribbon only** | No interface use |
| `--accent-strong` | `#CC4A00` | same | The single interface orange: every button hover, small accents |
| `--accent-light` | `#FFB27A` | same | Focus and highlights on graphite |
| `--gray` | `#333333` | rename `--graphite`, same value | Hero wash, scrolled bar, menu, footer |
| `--ink` | `#222222` | same | All text |
| `--muted` | `#666666` | same, **inside cards only** | Secondary text |
| `--card` | `#F9F9F9` | same | Product cards |
| `--surface`, `--page` | `#FFFFFF` | same | |
| `--border` / `--border-soft` | `#CCCCCC` / `#DDDDDD` | rename `--line` / `--line-soft` | Card / panel edges |
| `--field-border` | `#8A9099` | same | Form fields (3.2:1) |
| `--tint` | `#F4F4F4` | same | Chip, map placeholder |
| `--error` | `#B3261E` | same | |

No new colours. The change is in the rules (§3), not the values.

### 1.2 Typography

| Token | Current | Proposed |
|---|---|---|
| `--fs-display` | clamp(1.9rem, 3.6vw, 3.125rem) | same (50px max) |
| `--fs-section` | 1.875rem (30px), 1.75rem on phones | **2.25rem (36px)**, 1.875rem on phones |
| `--fs-title-service` | clamp(1.25rem, 1.7vw, 1.5rem) inline | **token**, same value |
| `--fs-title` | 1.125rem inline | **token** 1.125rem (18px) |
| `--fs-lead` | 1.125rem | same |
| `--fs-body` / `--fs-small` / `--fs-label` / `--fs-micro` | 16 / 15 / 14 / 13px | same |
| Weights | 400 / 500 / 700 | same |
| Numerals | default | `font-variant-numeric: tabular-nums` on model names, specs and phone numbers |

### 1.3 Spacing

| Token | Value (px) | Typical use |
|---|---|---|
| `--space-1` … `--space-11` | 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 100 | All margins, paddings and gaps |
| `--section-space` | clamp(56px, 7vw, 100px) → **top** clamp(56px, 7vw, 100px), **bottom** clamp(40px, 5vw, 72px) | Tighter below grids |
| `--gutter` | 5% / 16px on phones | same |
| `--card-gap` | 20px | same |

### 1.4 Shape and elevation

| Token | Value | Rule |
|---|---|---|
| `--radius-control` | 5px (was `--radius-sm`) | Buttons, fields, chips, product cards, the call shortcut |
| `--radius-container` | 10px (was `--radius`) | Service cards, popup items, popups, panels, map |
| `--shadow-card` / `-hover` | 0 2px 5px / 0 8px 18px, black 10% / 14% | Product cards |
| `--shadow-sheet` | 0 4px 8px black 20% | Service and popup item cards |
| `--shadow-panel` | 0 4px 12px black 12% | Contact panel, close disc |
| `--shadow-bar`, `--shadow-pop` | unchanged | Scrolled bar, popup |

**Change:** the hero button moves from 10px to 5px (`--radius-control`), so every control shares one radius.

### 1.5 Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(0.16, 1, 0.3, 1) | Every arrival **and exit** (replaces `ease-in`) |
| `--dur-press` | 150ms | `:active` scale 0.97 |
| `--dur-hover` | 200ms | Colour and fill changes |
| `--dur-reveal` | 250ms | Inquire dim, call shortcut, chip, cue chevron |
| `--dur-dialog` | 300ms in / 200ms out | Popup |
| `--dur-menu` | 350ms | Phone menu overlay |

## 2. Components

| Component | Specification | Change from today |
|---|---|---|
| **Button: primary** | Navy fill, white 500 text, 5px radius, ≥44px tall (48px in the hero and Contact), hover Orange Strong, press 97% | Hero radius 10 → 5px |
| **Button: secondary** | 1.5px navy outline, navy text; hover fills Orange Strong with white text | Support route currently hovers navy |
| **Button: on graphite** | 2px white outline at 70%; hover fills white with graphite text | Nav Contact and call shortcut already match |
| **Inquire** | Primary button. **Visible at rest** under the text in service cards and popup items, on every device. On pointer devices the service photo still dims on hover | Service Inquire currently hover-only on desktop |
| **Product card** | Card grey, line, 5px, centred: photo 150px, title (button over the card), summary, "View N products ›" | Unchanged since Phase 2 |
| **Service card** | White, line, 10px, centred: photo 150px, title, description, Inquire. Phones: compact left-photo layout | Inquire at rest |
| **Popup item** | White, line, 10px: photo, name, description (left-aligned when over 3 lines), Inquire. Phones: compact left-photo layout like service cards | Phone layout compact (currently ~450px per item) |
| **Section heading** | Centred icon (drawn SVG, 36px) + 36px heading | Icon redrawn; heading 30 → 36px |
| **Carousel** | Native scroll-snap, 56px arrow buttons (44×48 on phones) with drawn chevrons, plus a "1–4 of 7" position line | Drawn chevrons; position line added |
| **Call shortcut** | White-outlined, 44×44 minimum, icon (plus "Call" from 480px), scrolled bar below 1024px only | Unchanged since Phase 2 |
| **Contact routes** | "What to include" first; then the two routes; then the address as selectable text with a **Copy address** secondary button; mailto body includes the four "What to include" prompts | Order, copy fallback and email body new; the duplicate "Or call" line removed (numbers stay in the details column) |
| **Icon** | Drawn SVG, 24px grid, 1.75px stroke, round caps, `currentColor` | Replaces all raster icons |
| **Logo** | Vector wordmark when supplied; until then the current PNG at ≥44px tall on graphite | Pending the company |
| **Photo wash** | Graphite gradient, about 85% behind the text and 45% where the photo shows; white text must still measure ≥4.5:1 on every slide (to be measured per photo) | Replaces flat 80% |
| **About collage** | Neutral graphite duotone | Replaces violet tint |

## 3. Rules

1. **One interface orange** (`#CC4A00`); `#FF6600` lives only in the ribbon.
2. **Every button hovers to Orange Strong** (or to white on graphite) and presses to 97%.
3. **Every action is visible at rest.** Hover emphasises; it never reveals the only action.
4. **5px for controls, 10px for containers.**
5. **One icon style**, drawn, never raster clip art.
6. **No new hues;** photos are treated in graphite, never tinted with off-palette colours.
7. **White text only on navy, Orange Strong or graphite.**
8. **Muted grey text only inside cards,** never where the ribbon can pass behind it.
9. **Motion uses `transform` and `opacity` only,** with the ease-out curve, hover motion only on fine pointers, and a reduced-motion version for every animation.
10. **Facts come from the company.** No new claims, figures, projects or testimonials.

## 4. Migration from today's code

In order, each step checked in the browser at 1440, 1024, 390 and 320px (and 200% text), with reduced motion, before the next:

1. **Tokens:** add the spacing, radius and motion tokens; rename `--gray` → `--graphite` and `--border*` → `--line*`; point existing rules at them. No visible change.
2. **Buttons and Inquire:** one button system; Inquire visible at rest on service cards; support route hover fixed; exits to `--ease-out`.
3. **Contact:** reorder, copy fallback, mailto body prompts, remove the duplicate call line.
4. **Section headings and icons:** 36px headings; the drawn icon set (all raster icons replaced).
5. **Imagery:** hero wash gradient (measured per slide), collage duotone.
6. **Phones:** compact popup items; carousel position line.
7. **Record:** DESIGN.md and the sidecar; re-run `/impeccable audit` and `/impeccable critique` against today's 20/28.

## 5. If Concept B is chosen later

Concept B ("Circuit") reuses this whole system; only token values change.

| Token | Concept A | Concept B |
|---|---|---|
| `--navy` (rename `--action`) | `#001E5E` | `#00699A` |
| `--accent-strong` (rename `--action-hover`) | `#CC4A00` | `#A6511A` |
| `--accent-light` | `#FFB27A` | `#E8A33D` |
| `--graphite` | `#333333` | `#1C2126` |
| `--ink` | `#222222` | `#1C2126` |
| `--muted` | `#666666` | `#5A6470` |
| `--page` | `#FFFFFF` | `#F4F6F8` |
| `--error` | `#B3261E` | `#C8102E` |
| Ribbon | Kept | Retired; a circuit-trace rule under section headings instead |

All Concept B pairs were measured at 4.5:1 or better for text (see VISUAL_DIRECTION §3).
