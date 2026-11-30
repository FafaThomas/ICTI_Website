# Design workflow: Impeccable + AI for UI

How design and frontend work is done on the iControlTech website, which skill collection owns which decisions, and the plan for the next phase (motion design).

Read this together with:
- [PRODUCT.md](../PRODUCT.md): who the site is for, brand commitments, what may not be invented
- [DESIGN.md](../DESIGN.md): the design system (tokens, components, named rules). It is the single source of truth for both collections.

---

## 1. The two collections

Both are Claude Code skill collections, installed per machine. None of their files are committed; `.claude/` and `.agents/` are git-ignored.

- **Impeccable** lives in `.claude/skills/impeccable/`. Documentation: https://impeccable.style/docs/
- **AI for UI** (20 skills) was installed with the Skills CLI from GitHub `emilkowalski/skills`: `npx skills add emilkowalski/skills`.
  - The files live in `.agents/skills/`, linked into `.claude/skills/`.
  - `skills-lock.json` (committed) pins the exact source commit, so every machine gets the same version.
  - `npx skills update` updates them; review the lockfile change before committing it.
- **Versions this workflow was written against:** Impeccable 4.12.0, and AI for UI at `emilkowalski/skills@cdc447a` (all 20 skills). After an update, re-read the changed skills' instructions and check the rules below still hold.

| | **Impeccable** | **AI for UI** (Emil Kowalski) |
|---|---|---|
| Owns | How the interface looks at rest: visual design, layout and composition, typography, color, component consistency, visual refinement | How the interface moves and responds: motion design, interaction behavior, timing and easing, micro-interactions, choreography, animation performance, mobile interaction patterns |
| Source of truth it writes | DESIGN.md and its sidecar `.impeccable/design.json`; PRODUCT.md | Motion values recorded in DESIGN.md › Components › Motion and the `:root` tokens in IndexStyle.css; motion plans in `plans/` |
| Quality gate | `/impeccable audit` (technical), `/impeccable critique` (design) | `/review-animations` (Block or Approve) |

### Which skill for which job

**Impeccable**
- **Context and system:** `init` (PRODUCT.md), `document` (DESIGN.md), `extract`
- **Planning:** `shape`
- **Evaluation:** `critique`, `audit`
- **Visual work:** `layout`, `typeset`, `colorize`, `bolder`, `quieter`, `distill`, `adapt` (responsive layout), `clarify` (copy), `harden` (states and edge cases), `optimize` (loading performance)
- **Variants:** `live`, `generate`
- **Final pass:** `polish`

**AI for UI**
- **One animation:** `/animate`
- **Several elements moving together:** `/choreograph` (hero entrance, menu, the Inquire sequence)
- **Finger-driven interaction:** `/gestures` (only if a drag or swipe interaction is added; the product carousel uses native scrolling)
- **Upkeep on existing motion:**
  - `/improve-animations`: read-only audit and plans
  - `/find-animation-opportunities`: read-only, up to 5–7 proposals
  - `/remove-animations`: only removes motion
- **Verification:**
  - `/review-animations`
  - `/animation-performance`
  - `/mobile-native`
  - `/break-ui`: worst-case content, which applies to visual work too
- **Interaction variants:** `/prototype`
- **References:** `/emil-design-eng`, `/apple-design`, `/animation-vocabulary`
- **Capturing corrections:** `/learn-taste`
- **Router:** `/ask-emil`

**Not used on this project:** `animate-expo` (React Native), `write-swift` (iOS), `ask-sonner` (a React toast library), `pick-ui-library` (React component libraries). The site is plain HTML, CSS and JavaScript with no build step; see rule 3 below.

**Retired here:** Impeccable's `animate` command. Motion work goes to AI for UI. Impeccable's `motion-capture` frames and its motion reviewer may still be used as rendered evidence for a review.

---

## 2. Precedence rules (where the collections meet)

1. **DESIGN.md is the single source of truth.** Both collections read it before working and record their decisions in it. A value that exists only in code or only in a plan is drift.
2. **Look versus movement.** Impeccable decides what an element looks like in every state (colors, shapes, type, spacing, hover and focus appearance). AI for UI decides whether and how it moves between those states (property, duration, easing, interruption, exit). If a hover changes color only, that is Impeccable's call; if it also moves, AI for UI owns the motion.
3. **No new dependencies; respect the stack.** The site is static (HTML, CSS, vanilla JS, one PHP form handler). AI for UI's tool ladder stops at **WAAPI**: CSS transition → CSS `@starting-style` → CSS animation → `element.animate()`. Motion (motion.dev), GSAP, React drawer libraries (Base UI Drawer, Vaul) and any other package need an approved migration first. Where a skill defaults to a library (`/gestures` for sheets, `/pick-ui-library`), implement natively with pointer events, or don't build the interaction.
4. **Extend the existing tokens; don't fork them.** IndexStyle.css already defines `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, a strong ease-out in the same family as AI for UI's reference curve. Keep it. Add AI for UI's `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen movement) and `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (a drawer or sheet, if one is added) the first time they are needed, in `:root`, and record them in DESIGN.md.
5. **AI for UI's motion standards win on motion.**
   - No `ease-in` on UI.
   - UI motion under 300ms, except dialogs, drawers and sheets.
   - `transform` and `opacity` only.
   - Hover motion gated behind `@media (hover: hover) and (pointer: fine)`.
   - No `transition: all`.
   - Never `scale(0)`.

   Where current code differs, that is a finding for the motion phase, not something to change during visual work.
6. **Reduced motion is gentler, not zero.** Under `prefers-reduced-motion: reduce`, remove movement and position changes but keep short opacity and color changes that explain a state. Both collections agree on this.
7. **One authored moment.** Impeccable's craft floor and AI for UI's frequency gate say the same thing: the hero is the page's one authored motion. Everything else is quiet feedback. No identical scroll-reveal on every section, and no motion added because it is possible. The one sanctioned exception is the client logo marquee, kept because it is part of the original site; it must stay pausable, stop off screen, and stand still under reduced motion (it is recorded as an approved exception in `.impeccable/config.json`).
8. **Learned rules go into DESIGN.md's existing sections.** `/learn-taste` must not add new top-level sections, because Impeccable reads DESIGN.md's eight fixed sections. Map its sections like this:

   | learn-taste section | Goes in |
   |---|---|
   | Surfaces | Elevation & Depth |
   | Color | Colors |
   | Typography | Typography |
   | Spacing & layout | Layout |
   | Motion, Interaction | Components › Motion (and the component it concerns) |
   | Copy | Do's and Don'ts, or PRODUCT.md › Brand Commitments if it is voice |

9. **Content rules from PRODUCT.md bind both collections.** No invented claims, figures, testimonials or projects, and factual copy changes need the company's sign-off. `/break-ui` worst-case data is dev-only and never ships.

---

## 3. Design principles

1. Every animation has a purpose: feedback, spatial consistency, state indication, preventing a jarring change, or (on the hero only) explanation.
2. Don't animate an element just because it can be animated.
3. Responsiveness and performance come first. An interaction must answer within one frame; motion never delays it.
4. No excessive or distracting motion: no infinite decorative loops outside the hero (the client marquee is the one owner-approved exception, see rule 7), no parallax, no bounce.
5. Accessibility and reduced motion ship with the change, not as a follow-up.
6. Motion matches the company's industrial engineering identity (below).
7. No unnecessary dependencies.
8. The current stack stays unless a migration is approved.

### The motion identity for iControlTech

The experience should communicate **precision, reliability, engineering excellence and technological sophistication**. For motion that means:

- **Precise, not playful.** Motion settles exactly where it ends, like a well-damped instrument needle: strong ease-out curves, no overshoot, no bounce, no wobble. Springs, if ever needed for a gesture, use bounce 0.
- **Reliable and repeatable.** The same kind of change always moves the same way, from a small set of shared tokens. Interrupting a motion never leaves the interface in an odd state.
- **Engineered, not decorative.** Motion explains a state change or confirms an action. Measured feedback (a press, a sheet that tracks the finger) beats spectacle.
- **Sophisticated through restraint.** Short durations (100–250ms for UI), few moving parts, one authored moment per page.

---

## 4. The standard workflow for a change

1. **Context.** Read PRODUCT.md and DESIGN.md. For Impeccable work, its `context` step loads both.
2. **Visual decisions (Impeccable).** `shape` for anything new or unclear, then the relevant command (`layout`, `typeset`, `colorize`, …). Verify in the browser at desktop and phone sizes.
3. **Motion and interaction decisions (AI for UI).** `/animate`, `/choreograph` or `/gestures` for what moves, within the rules above.
4. **Try to break it.**
   - `/break-ui` for worst-case content
   - `/review-animations` for motion (it must reach Approve)
   - `/animation-performance` if anything drops frames
   - `/mobile-native` for phones (and test on a real phone)
   - `/impeccable audit` for accessibility, performance and responsiveness
5. **Record.** Update DESIGN.md (tokens, components, rules) and regenerate the sidecar. At the end of a session, run `/learn-taste` to turn the user's corrections into rules, following the mapping in rule 8.
6. **Finish.** `/impeccable polish`, then `/impeccable critique` to measure the result.

---

## 5. Proposed phase: motion design

**Status:** proposed, not started. No website files have been changed for it.

**Context (30 November 2026):** the owner returned the site to its original icontroltech.com look ("I don't want to move away too much from the original design"). The inventory below describes that restored site. Motion work must keep the original's character, the slideshow, carousel, card lift, Inquire reveal and logo marquee included; it refines how they move, not whether the site has them.

### Goal

Bring every motion on the site up to AI for UI's standard and the motion identity above:
- remove what has no purpose
- fix what is built wrong
- add only the few interactions that make the site feel precise and responsive

### When to run it

**Run the read-only audit whenever you're ready.** The restored layout is the one the motion attaches to. The structural items from the retired redesign's critique (Services as a lifecycle strip, popups as spec lists, the phone catalogue) no longer apply.

**Drift from the 30 November merge.** Merging `main` from GitHub (commit `036ea8a`) brought in an older commit, `a1fcd2b` "CSS Reconfigure Pt 1" from December 2024. It appends rules to the end of IndexStyle.css that override the restored hero, plus a logo click handler in Header.Js. Measured in the browser:

| Change | Effect | DESIGN.md says |
|---|---|---|
| `.dbtn` background `#1900f7`, text `rgb(190, 190, 190)` bold, 5px radius | "Get in touch" turns bright blue with grey text (4.74:1) | Navy `#001E5E`, white text (15.6:1), 10px radius |
| `.dbtn:hover` background `#fc8f00` | Grey text on orange measures 1.25:1, which fails | Orange Strong `#CC4A00` with white text (4.6:1) |
| `.dhero p` font-size 25px at every width | On a 390px phone the paragraph runs to 14 lines; the button lands at the bottom of the first screen and the facts row below it | clamp(1rem, 1.4vw, 1.25rem); 0.97rem on phones |
| `.dhero` padding 5% / 10% after the media queries | Replaces the 16px phone gutter | 5%, 16px at 768px and below |
| Logo click calls `window.scrollTo({ behavior: "smooth" })` | Duplicates the logo link's own jump to `#header` and ignores reduced motion | Reduced motion is honoured everywhere |

**Resolved (30 November 2026):** at the owner's request the appended CSS rules and the Header.Js logo handler were removed. The hero measures as DESIGN.md says again (navy button with white text, 10px radius, 20px paragraph on desktop and 15.5px on phones), and the logo link's own jump to `#header` handles the scroll to top. The section-marker comments from the same commit stay.

### Current motion inventory

| Element | Trigger | How often | Current motion |
|---|---|---|---|
| Hero slideshow | Page load, loops | Rare, but continuous | 7 photos crossfade on a 42s loop (1.5s `ease-in-out` fades, no zoom) under the gray wash. Stops while the header is off screen |
| Hero content | Page load | Once per visit | Rises 24px and fades in over 0.9s with `--ease-out`, staggered 0.12s |
| Scroll-down chevron | Hover | Occasional | Grows to 110% over 0.3s (pointer devices only); otherwise still |
| Navbar on scroll | Crossing 40px of scroll | Frequent | Padding 20px → 6px and logo height shrink over 0.3s; frosted gray background fades in over 0.3s |
| Nav links, buttons | Hover | Frequent | Color and fill change in 0.2–0.3s (navy to Orange Strong) |
| Logo | Click | Occasional | The link jumps to `#header`; the page's `scroll-behavior: smooth` animates it, and reduced motion makes it instant |
| Product cards | Hover | Frequent | Scale to 1.04 with a deeper shadow over 0.3s `--ease-out` (pointer devices only); keyboard focus deepens the shadow only |
| Carousel arrows | Hover, press | Frequent | Grow to 110% on hover (pointer only), press to 90%; the row smooth-scrolls one card per press |
| Inquire reveal | Hover or focus on a service or popup item card | Frequent | A 20% black dim and the navy Inquire fade in over 0.3s; touch screens show Inquire statically |
| Client marquee | Section in view | Continuous | Logos scroll left on a linear 70s loop; pauses on hover, off screen, or with the Pause button |
| Phone menu | Open and close | Occasional | Overlay fades over 0.35s; links rise 16px over 0.4s, staggered 0.04s; hamburger bars morph into an X over 0.3s |
| Product popup | Open and close | Occasional | In: fade, rise 16px and scale 0.98 → 1 over 0.3s `--ease-out`. Out: 0.16s `ease-in`. Backdrop 0.25s in, 0.16s `ease-in` out |
| "Asking about" chip | Inquire | Occasional | Fades in and drops 4px over 0.3s |
| Inquire jump | Inquire | Occasional | Popup exits, the page smooth-scrolls to Contact, the chip appears |
| Skip link | First Tab | Rare | Slides in over 0.2s |
| Reduced motion | System setting | — | Slideshow holds photo 1; marquee stops and wraps into rows; carousel jumps; no card or arrow scaling; the popup opens and closes instantly |

### Likely findings to confirm in the audit

These are hypotheses from reading the code against AI for UI's standards. The `/improve-animations` audit confirms or rejects each at its file and line before anything is planned.

| Likely severity | Finding | Direction |
|---|---|---|
| High | Popup and backdrop exits use `ease-in` | Exit with `--ease-out` |
| Medium | The navbar animates `padding` and the logo's `height` on scroll (layout properties, on a frequent trigger) | Move to `transform`, or make the change instant |
| Medium | Reduced motion makes the popup instant, dropping the fade that explains the state change | A short opacity-only fade under reduced motion |
| Medium | The marquee is continuous motion beside reading content (kept because it is the original's) | Confirm speed, the pause control's placement, and that it never competes with Contact; `/review-animations` |
| Low | The card hover animates `box-shadow` alongside its scale (a paint, not a composite) | Fade the opacity of a pre-rendered shadow layer instead |
| Low | The hero button and Inquire change color with no press feedback | `:active` scale 0.97 over about 160ms with `--ease-out` |
| Low | The hero rise uses one uniform 0.12s stagger | Vary the timing by importance, within 30–80ms steps (`/choreograph`) |
| Check | The card's 1.04 lift inside the scrolling row, and the Inquire reveal on keyboard focus | Confirm no clipping at the row's edges and that focus never hides behind the dim |
| Check | Fixed bar near the home indicator and notch | `/mobile-native` safe-area check on real devices |

### Steps

1. **Audit (read-only):** `/improve-animations` at standard effort writes the vetted findings table, then plans into `plans/` for the findings you choose.
2. **Subtract:** `/remove-animations` for approved removals only.
3. **Look for gaps (read-only):** `/find-animation-opportunities`, capped at 5–7 proposals; each must pass its frequency and purpose gate.
4. **Build what was accepted:**
   - `/animate` for single animations such as press feedback and exits
   - `/choreograph` for the hero entrance, the phone menu and the Inquire sequence

   All of it in CSS or WAAPI, with no new dependencies.
5. **Verify:**
   - `/review-animations` must reach Approve
   - `/animation-performance` for anything that drops frames
   - `/mobile-native` plus a real Android and iOS phone
   - Impeccable `motion-capture` frames as evidence, normal and reduced motion
6. **Record:**
   - Update DESIGN.md › Components › Motion and the `:root` tokens.
   - Regenerate the sidecar.
   - Run `/learn-taste` at the end of the session.
7. **Finish:** `/impeccable polish`, then `/impeccable audit` and `/impeccable critique` to confirm nothing regressed.

### Deliverables

- Motion findings and plans in `plans/`, with a README giving order and status.
- A motion token set in `:root`, documented in DESIGN.md: easing (`--ease-out`, plus `--ease-in-out` and `--ease-drawer` if used) and a short duration scale. Proposed values for the audit to confirm:

  | Use | Duration |
  |---|---|
  | Press | about 140ms |
  | Hover and color | about 180ms |
  | Small reveals | about 240ms |
  | Dialog entrance | about 300ms |
  | Exits | about two thirds of the entrance |

- The approved changes in IndexStyle.css and the scripts, each with its reduced-motion behavior.
- Updated DESIGN.md and sidecar.

### Acceptance criteria

- `/review-animations` returns **Approve** for every changed animation.
- No `ease-in` on UI, no `transition: all`, no layout-property animation outside a documented exception.
- Every motion has a named purpose, and its frequency tier allows it.
- Reduced motion keeps state-explaining fades and removes all movement.
- Hover motion is gated to fine pointers.
- No new dependencies, and the static stack is unchanged.
- Measured performance does not regress: CLS stays at 0, and interactions answer within a frame on a throttled phone.
- Verified on a real phone, not only in emulation.

### Out of scope for this phase

- New visual design (Impeccable's remaining items run separately).
- Copy changes.
- The contact form backend.
- Any framework or library migration.
