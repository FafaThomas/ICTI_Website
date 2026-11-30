# Brand asset audit: iControlTech Inc.

**Phase 3, 30 November 2026.** What the brand actually consists of today, where the website and the brand disagree, and what is missing. Companion to [VISUAL_DIRECTION.md](VISUAL_DIRECTION.md) and [DESIGN_SYSTEM_PROPOSAL.md](DESIGN_SYSTEM_PROPOSAL.md). File-level detail (sizes, usage) is in [ASSET_INVENTORY.md](ASSET_INVENTORY.md). No files were changed.

Colours below were measured from the image files, not guessed: opaque pixels were binned and the most frequent values listed.

## 1. The logo

### Full wordmark: `Images/Company Logo/Logo Green Lit.png` (953×201, transparent PNG)

Reads "iControlTech, Inc." in a heavy rounded sans with a photographic, bevelled finish.

| Part | Colour (measured) | Treatment |
|---|---|---|
| "i" | Red, about `#E02020` | Solid with a dark stem |
| The "C" ring and "ontrol" | Gold to amber, `#B07030` → `#F0A030` (the most common colours in the file) | Metallic gradient with fine circuit lines |
| "Tech" and the bar over it | Cyan-blue, `#0070B0` → `#00A0D0` | Printed-circuit traces drawn into the letters; the bar extends from the "T" over "Control" |
| ", Inc." | Dark metallic grey to brown, `#101010` → `#5A4A40` | Brushed-metal texture |

**What it says about the brand:** control (the ring), electronics and automation (the circuit traces), and industrial material (the metal). This is a stronger and more specific identity than the website's colours.

**Problems for the web:**
- Raster only. No SVG, AI or EPS source is in the project.
- The bevels, textures and circuit detail turn to mush below about 40px tall, which is exactly the size of the scrolled nav bar.
- It was designed on white, and the metallic ", Inc." loses contrast on the dark grey hero.
- There is no one-colour version (white or black) for dark backgrounds, print or embroidery.

### Short mark: `Images/Company Logo/iCTI ShortLogo.png` (283×163)

"iCTI" in red, peach-orange (`#F09050`), blue (`#3070C0`) and black, with drop shadows. Its colours differ from the full wordmark's (peach instead of gold, mid-blue instead of cyan). It isn't square, so it gets letterboxed as the browser favicon.

## 2. The website's palette versus the brand

| Colour | Where it comes from | Matches the logo? |
|---|---|---|
| Navy `#001E5E` | The original site's buttons (2023) | **No.** The logo's blue is a bright cyan-blue (`#0070B0`–`#00A0D0`); navy appears nowhere in it |
| Orange `#FF6600` | The original site's hover colour | **Partly.** Close to the amber and peach family, but more saturated and redder than the logo's gold |
| Ribbon orange | `Images/TestBackground.jpg`, a gradient from about `#D2733A` to `#FF9A50` | Closer to the short mark's peach than to `#FF6600` |
| Grey `#333333` | The original's photo wash and footer | Neutral; compatible with the logo's metal |
| Red | Not used on the site | The logo's "i" is red |

**Finding:** the site and the logo grew up separately. The website's navy is a web convention rather than a brand colour, and the logo's most distinctive colour, the circuit cyan, is absent from the site. Three different oranges are in use (the logo's gold, the ribbon's peach, the UI's `#FF6600`).

## 3. Other visual assets

| Asset | State | Consistency issue |
|---|---|---|
| Hero field photos (7) | Real, credible work photos (panels, wiring, testing). Two are low resolution (700 and 650px wide) | Shown under a flat grey wash that makes them all look the same and hides the work |
| About collage (`collage4.png`) | Hexagon mosaic of field photos, tinted violet-grey | The violet tint belongs to no colour in the brand or the site |
| Section icons (6) | Raster clip art: gear in a hand, hard hat, building, handshake, briefcase, phone handset | Six drawing styles (outline, solid, 3D-ish); heavy and light weights side by side |
| Carousel arrows, scroll chevron | Heavy black raster chevrons | A third style, different again from the section icons |
| Contact icons (5) | Black line-art PNGs (clock, telephone, mobile, envelope, pin) | Closest to a consistent set, but at a different stroke weight from the section icons |
| Interface icons (close, clear, call, carousel cue) | Drawn SVG, 2–2.2 stroke, round caps | Consistent with each other, not with the raster icons |
| Background ribbon | Stock-style folded orange ribbon with a pale blue triangle | Generic, but it is the original site's most recognisable background element |
| Product photos (37) | Manufacturer images, mostly on white | Varied lighting and baked-in text; acceptable because equipment must be shown as made |
| Service images (7) | Composites of photos, screenshots and certification seals | Busy; seals unreadable at card size |
| Partner logos (7) | Official partner marks | Mixed sizes and padding |
| Client logos (26) | Varied quality, some with background boxes | Expected for third-party marks; permission unrecorded |

## 4. Typography in use

- **Roboto** only (self-hosted variable font, weights 400/500/700). It is neutral and legible, and suits technical content.
- It is not the logo's typeface. The wordmark uses a heavy rounded geometric sans with distinctive "e" and "c" forms. No font file for it is on hand, and it shouldn't be imitated in text.
- The company name is written two ways: "iControlTech Inc." (hero, About) and "IControlTech Inc." (title, footer, registered name). Which form to display is unconfirmed.

## 5. Inconsistencies, ranked

| # | Inconsistency | Effect | Fix lies in |
|---|---|---|---|
| B-01 | Website navy and orange are not the logo's colours | The site feels like a generic corporate template next to a distinctive logo | Palette decision (VISUAL_DIRECTION) |
| B-02 | Three oranges (logo gold, ribbon peach, UI `#FF6600`) | Orange reads as accidental rather than chosen | One orange family, tokens |
| B-03 | Four icon styles (section clip art, chevrons, contact line art, interface SVG) | The most visibly dated part of the page | One drawn icon set |
| B-04 | Raster-only logo that degrades when small and on dark backgrounds | Blurry, low-contrast logo in the nav bar | Vector logo and a simplified one-colour version, from the company |
| B-05 | The About collage's violet tint | Off-palette colour | Neutral grey or duotone treatment |
| B-06 | Two radii (5px and 10px) without a rule; three card styles | Components look assembled from different kits | Shape and component rules |
| B-07 | Two name casings | Doubt about the company's own name | Company decision |
| B-08 | Short mark not square, different colours from the wordmark | Poor favicon; two versions of the brand | Square icon from the vector source |

## 6. Missing, to request from the company

Nothing below should be invented or recreated by guesswork.

1. **Logo source files** (AI, EPS, SVG or high-resolution PDF) for the wordmark and the short mark, and any brand guidelines.
2. **A one-colour version** of the logo, or permission to make one from the source.
3. **The preferred display name** (iControlTech or IControlTech).
4. **Higher-resolution originals** of banner photos 1 and 3, and any newer site photos with permission to publish.
5. **Permission** to show each of the 26 client logos.
6. **Partner logo usage rules** from Schneider Electric, Danfoss, Nidec and Narada partner programmes.
7. **PCAB and PhilGEPS marks** or certificate details, if the company wants them shown.
