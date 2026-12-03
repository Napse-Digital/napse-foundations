# Napse Design Library

## Source of truth
- Primitive tokens: [design-tokens.json](design-tokens.json) and [design-system.css](design-system.css)
- Current visual direction: [Visual Language v2](visual-language-v2.md)
- Component contracts: [Component Library](component-library.md)
- Motion behavior: [Motion System](motion-system.md)
- Diagrams and illustration: [Illustration System](illustration-system.md) and [SVG Asset Library](../assets/design-engineering/README.md)
- Frontend architecture: [Implementation Architecture](implementation-architecture.md)
- QA: [Visual QA Checklist](visual-qa-checklist.md), [Contrast Audit](contrast-audit.md), [Responsive Guidelines](responsive-guidelines.md)

## Layers
1. Primitive brand tokens remain immutable.
2. Semantic tokens derive surfaces and text roles from primitives.
3. Component tokens define variants and states.
4. Page compositions use the shared grid, surface and motion contracts.

## Current direction
Soft Emerald Systems: soft green surfaces, deep emerald anchors, long ambient transitions, editorial typography, semantic 2D diagrams and restrained motion.

## Change policy
- Do not modify primitive brand tokens without an explicit brand decision.
- Record changes in a versioned design document.
- Do not alter approved or in-review landing-page copy during visual work.
- Every new component needs variants, states, responsive rules and accessibility requirements.
