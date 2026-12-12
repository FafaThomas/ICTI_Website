# iControlTech website: notes for agents

A static company site: `index.html`, `IndexStyle.css`, vanilla JS (`Header.Js`, `Products.Js`, `ContactForm.Js`, `map.js`, `IndexPage.Js`) and one PHP form handler (`Email.php`). There is no build step and no package manager.

Before building or changing UI, read:
1. [PRODUCT.md](PRODUCT.md): audience, brand commitments, and facts that must not be invented
2. [DESIGN.md](DESIGN.md): the design system and single source of truth
3. [docs/DESIGN-WORKFLOW.md](docs/DESIGN-WORKFLOW.md): which skill collection owns which decision, the precedence rules, and the proposed motion design phase

In short:
- **Direction: Concept C, "Spec Sheet".** Chosen by the owner on 30 November 2026 after comparing three built concepts (docs/PHASE3_COMPARISON.md on `design/phase3-comparison`). Build on this branch's DESIGN.md; propose large visible departures before building them.
- **Visual design** (layout, type, color, components, refinement): the Impeccable skill.
- **Motion and interaction** (animation, timing, easing, micro-interactions, choreography, performance, mobile interaction): the AI for UI skills. Impeccable's `animate` is not used here.
- **No new dependencies.** Motion stops at CSS and WAAPI unless a migration is approved.
- **Reduced motion and accessibility** ship with every change.
- **Record decisions in DESIGN.md**, in its existing sections, and regenerate `.impeccable/design.json`.
- **Facts:** no invented claims, figures or projects. Factual copy changes need the company's sign-off.
