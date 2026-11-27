# Landing Implementation Handoff — Napse

> **Target repository:** [Napse-Digital/landing-page](https://github.com/Napse-Digital/landing-page)  
> **Source of truth:** this repository, [napse-foundations](https://github.com/Napse-Digital/napse-foundations).  
> **Status:** handoff requirements consolidated; implementation not started from this document.

## 1. Repository boundary

- `napse-foundations` contains brand, content, SEO, UX, design tokens, specifications, references and review assets.
- `landing-page` contains the production landing implementation.
- Do not copy implementation code into this design repository.
- Do not treat the first-generation SVG mockups as production-ready. They are archived and superseded.
- Implement from the current Creative Engineering Spec and the approved assets, not from old screenshots or stale mockups.

## 2. First action in the implementation repository

Before writing or replacing code, inspect:
- the existing branch, framework and routing;
- package manager and scripts;
- component structure and styling conventions;
- installed dependencies and build constraints;
- current responsive behavior;
- existing tests, lint and type checks;
- asset pipeline and current public/static path conventions.

Preserve the existing working stack. Do not add React, Three.js, GSAP, Framer Motion, Tailwind or another dependency merely because a skill recommends it. The actual package manifest and project architecture decide the implementation route.

## 3. Design authority and source files

Required documents:
- [Creative Engineering Spec](https://github.com/Napse-Digital/napse-foundations/blob/main/design/creative-engineering-spec.md)
- [Background Continuity System](https://github.com/Napse-Digital/napse-foundations/blob/main/design/background-continuity-system.md)
- [Button Color Matrix](https://github.com/Napse-Digital/napse-foundations/blob/main/design/button-color-matrix.md)
- [UI Kit](https://github.com/Napse-Digital/napse-foundations/blob/main/design/ui-kit.md)
- [Responsive Guidelines](https://github.com/Napse-Digital/napse-foundations/blob/main/design/responsive-guidelines.md)
- [Motion Guidelines](https://github.com/Napse-Digital/napse-foundations/blob/main/design/motion-guidelines.md)
- [Interaction Spec](https://github.com/Napse-Digital/napse-foundations/blob/main/ux/interaction-spec.md)
- [Visual QA Checklist](https://github.com/Napse-Digital/napse-foundations/blob/main/design/visual-qa-checklist.md)
- [Agent Skill Stack](https://github.com/Napse-Digital/napse-foundations/blob/main/references/agent-skills-stack.md)

When there is conflict, explicit user requirements and the Creative Engineering Spec take precedence over generic external skills.

## 4. Assets to bring into the implementation repository

Preserve original source files and copy them to the implementation repository without destructive changes:

- `assets/image(6).png` — 1024 × 1536, original humanoid hero character.
- `assets/image(7).png` — 2048 × 682, official horizontal brand lockup.
- `assets/Ondas futurísticas em tons de verde.png` — 1672 × 941, original atmospheric wave reference.

Do not redraw the logo, substitute the hero character, stretch the character, or tile/stretch the original wave asset. Responsive WebP/AVIF derivatives are optional and may be created only after verifying transparency, crop quality and visual fidelity. Keep the originals.

Background studies:
- `interfaces/background/napse-ambient-desktop.svg`
- `interfaces/background/napse-ambient-tablet.svg`
- `interfaces/background/napse-ambient-mobile.svg`

These are **v0.1 ambient field studies**, not approved final artwork. They are self-contained SVGs with no remote references. They can be used as static fallback candidates during implementation, but must be reviewed in context with the copy and character before acceptance.

## 5. Global background architecture

Build a single page-wide background layer behind the entire page:
- one shared layer, not one background per section;
- section wrappers transparent by default;
- no white strips, gaps, seams or exposed body color;
- no section-specific image restart or independent `background-size: cover`;
- background cannot block pointer, focus or keyboard interaction;
- headings and body copy occupy quieter zones;
- character and wave luminance must feel causally connected.

Start with the supplied SVG field as the static baseline. Evaluate whether the static vector is sufficient before adding Three.js/GLSL.

If a procedural layer adds clear value:
- use one renderer and one scene shared by the whole document;
- one minimal plane and one controlled wave shader;
- stable world/scroll mapping; no canvas reset at section boundaries;
- static SVG/CSS underneath as a fallback;
- reduce DPR and shader complexity on mobile;
- pause when hidden/offscreen;
- release GPU resources, listeners and observers;
- respect reduced motion;
- no text or functional content drawn inside canvas.

If SVG/CSS achieves the same result, do not add WebGL.

## 6. Page composition

Implement the narrative in this order:

1. Header and hero.
2. Operational context.
3. Engineering capabilities.
4. Engineering process.
5. Conceptual integration and architecture.
6. Evolution and reuse.
7. Client/Napse responsibility split.
8. FAQ.
9. Final WhatsApp CTA and footer.

Use real, restrained editorial layouts, timelines and diagrams. Do not convert every content block into a card. Avoid nested cards, repeated icon tiles, generic AI clichés and unrelated visual effects.

The supplied character remains the hero protagonist. On desktop it sits at the right and faces the copy; on mobile the copy and CTA precede it. Preserve the full skull/brain/face/jacket identity and the brand patch.

## 7. Buttons and semantic colors

Select the variant from the surface behind the button:
- dark global field: Pale Mint fill (#B2D6C9), Ink text (#10201C);
- light Canvas/White surface: Deep Forest fill (#081715), White text (#FFFFFF);
- dark secondary: transparent, Pale Mint label and restrained mint border;
- light secondary: transparent, Deep Forest label and Forest/Dark Emerald border;
- tertiary: contextual text link.

Do not put white on white or mint on pale mint. Primary button fill is solid; no multicolor gradient. Only one dominant primary CTA per conversion block. Implement focus-visible, hover, pressed, disabled and loading states as relevant.

## 8. Copy and factual claims

Use `content/homepage-content.md` v2 as the working content source, but it remains a proposed editorial draft and has not been approved as final copy. Do not turn it into proof of a product or capability beyond the claim register.

Preserve these constraints:
- first contact is a free WhatsApp conversation;
- a deeper technical discovery/diagnostic can have a separate scope and conditions;
- clients own business processes, operating rules and business decisions;
- Napse owns engineering and technical responsibility when contracted;
- maintenance/evolution are conditional on contract;
- reuse is a production method/potential, not a ready-made platform/catalog;
- no invented clients, logos, metrics, testimonials, ratings, certifications or live integrations;
- no promise of autonomous operation without errors or 24/7 support.

CTA destination: https://wa.me/5518991657817

Do not invent a canonical domain. Use the approved production origin only when confirmed.

## 9. Responsive targets

Implement and capture:
- 1440 × 900 desktop;
- 1024 × 768 compact desktop;
- 768 × 1024 tablet portrait;
- 390 × 844 mobile.

Tablet is a distinct composition, not a scaled desktop. Mobile must retain content order, CTA hierarchy, character identity and continuous background. No horizontal overflow or content hidden to conceal a layout defect.

## 10. Required browser QA

Use the available browser/Playwright workflow after the page runs:
- full-page screenshots at all four viewports;
- close-up captures around each section boundary;
- hero asset/scale and crop;
- buttons against their actual backgrounds;
- navigation/menu open and closed;
- keyboard focus order and focus-visible;
- FAQ expanded and collapsed;
- reduced-motion mode;
- console and network errors;
- overflow and layout shifts.

Automated accessibility tools are supporting evidence, not proof of WCAG conformance. Measure LCP, INP and CLS only after a runnable implementation exists. Report measured results and conditions, and label static-review risks as hypotheses.

## 11. Delivery gate

Do not claim the implementation is finished until:
- every section shares the same continuous page atmosphere;
- the background contains no visible seams or blank gaps;
- all four target viewports have been inspected;
- assets render without broken sources;
- all CTAs route to the confirmed WhatsApp destination;
- copy and claims stay within the approved source;
- responsive, keyboard and reduced-motion checks are complete;
- the actual page has been observed in a browser.

The first implementation pass should produce a working, coherent landing page, then be refined from rendered screenshots. Do not substitute untested SVG previews or screenshots for live visual verification.
