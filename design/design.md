# Design Foundations — Napse

> **Status:** consolidated design-system specification.  
> **Normative source:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Supporting documents:** [Background Continuity](./background-continuity-system.md) · [UI Kit](./ui-kit.md) · [Button Color Matrix](./button-color-matrix.md) · [Responsive Guidelines](./responsive-guidelines.md) · [Motion Guidelines](./motion-guidelines.md) · [Visual QA](./visual-qa-checklist.md).

## 1. Purpose and scope

Translate Napse's identity into consistent rules for brand surfaces, page composition, typography, color, spacing, interface patterns, motion and responsive layouts. This is a design specification, not the homepage implementation or product architecture.

All subsequent mockups and handoffs must follow the Creative Engineering Spec. Earlier mockups are historical and are not approved visual references.

## 2. Visual thesis

**Inteligência em movimento, construída com precisão.**

Premium editorial technology: cinematic green atmosphere, organic wave geometry, exact typography, deliberate hierarchy and restrained interaction. The result should be sensual and intelligent without generic AI decoration or disconnected visual gimmicks.

The official lockup, emerald wave field and semantic 2D diagrams must have a clear visual relationship:
- the official lockup establishes the brand;
- 2D operational topology or editorial whitespace gives the hero its visual identity;
- the wave field creates one shared environment for the full page;
- typography, diagrams and motion connect this environment to Napse's engineering offer.

The former humanoid 3D character is archived and must not appear in the current homepage.

## 3. One continuous visual field

The entire homepage shares one continuous global background from header through footer. Section wrappers are transparent by default. The field must never restart at section boundaries, expose blank strips, end at the hero, or reveal accidental white gaps.

The source wave image is preserved as a visual source, not stretched, tiled or reused as independent section backgrounds. Its language must be extended into a continuous SVG composition. Use a single global SVG/CSS field. Three.js, GLSL, WebGL and 3D are not approved for the current homepage.

See [Background Continuity System](./background-continuity-system.md) for the full regeneration pipeline.

## 4. Color system

The values from Design Kit v1 are immutable.

| Token | Value | Semantic role |
|---|---|---|
| Deep Forest | #081715 | Global dark field |
| Dark Emerald | #1E443A | Elevated dark surfaces |
| Forest | #305B4F | Structure and text on light surfaces |
| Muted Green | #556A65 | Supporting text on light surfaces |
| Sage | #6D9E8F | Ambient transitions |
| Mint | #9BC7B8 | Highlight and hover |
| Pale Mint | #B2D6C9 | Primary action on dark |
| Accent | #348C6F | Graphic accents and states |
| Canvas | #F0F4F2 | Controlled light surface |
| White | #FFFFFF | Restrained pure surface |
| Ink | #10201C | Primary text on light |
| Body | #53615C | Body text on light |
| Muted | #7C8984 | Non-essential metadata only after contrast check |
| Line | #DCE7E2 | Dividers on light surfaces |

Do not add competing hues or use every token in every component. Assign semantic roles and keep the palette restrained. No purple, violet, pink or electric blue.

## 5. Typography

| Role | Family | Weights |
|---|---|---|
| Display / headings | Manrope | 700–800 |
| Body / UI | Inter | 400–600 |

Use compact, deliberate line-height for headings and generous body leading. Do not shrink copy to fit components. Apply the responsive sizes in [Creative Engineering Spec](./creative-engineering-spec.md).

## 6. Grid, spacing and geometry

Use a consistent grid across header, headings, content, diagrams and footer:
- 12 columns for desktop;
- 8 columns for tablet;
- 4 columns for mobile.

Preserve the 4px spacing scale from Design Kit v1. Use 12px as the standard control radius; larger radii are reserved for major surfaces. Do not accumulate section padding, wrapper margin and card padding without checking the total visual rhythm.

Exact viewport container widths, margins, gutters and section spacing are in the canonical spec.

## 7. Surface and component strategy

The page is not a stack of cards. Prefer editorial columns, typography, timelines, diagrams and unboxed groupings. Use a card only when it provides a real grouping, comparison or interaction affordance. No nested cards by default.

Dark panels and light surfaces are selective accents, not replacements for the continuous field. Their edges must transition coherently into the global background.

## 8. Hero asset rules

The current hero must use editorial composition and/or a semantic 2D SVG topology. Do not use the former humanoid 3D character, generic AI mascots, 3D objects or WebGL scenes. Do not invent relationships that the page copy does not support.

Use the original horizontal lockup without rebuilding the wordmark or substituting the provisional mark. Wave imagery must blend with the hero composition and the global field.

## 9. Buttons and interaction states

Button color depends on the surface:
- on Deep Forest/Dark Emerald: solid Pale Mint fill with Ink text;
- on Canvas/White: solid Deep Forest fill with White text;
- secondary actions are transparent with contextual high-contrast labels and border;
- tertiary actions are text links.

No white button on white, mint on pale mint, or redundant multi-stop button gradient. See [Button Color Matrix](./button-color-matrix.md).

All interactive elements must define default, hover, focus-visible, active, disabled and relevant loading/error/success states. Focus must remain visible; no action may depend only on hover.

## 10. Responsive design

Design for 1440 × 900, 1024 × 768, 768 × 1024 and 390 × 844. Tablet is its own composition, not a squeezed desktop. Hero, 2D topology, grid, diagrams and background must each reframe intentionally. Full details are in [Responsive Guidelines](./responsive-guidelines.md).

## 11. Motion

Use motion for continuity, depth and feedback, not decoration. A single global atmospheric layer may animate subtly. Use SVG/CSS only for the current homepage. Keep a static fallback and respect reduced motion. See [Motion Guidelines](./motion-guidelines.md).

## 12. Accessibility and verification

Target WCAG 2.2 AA. Validate contrast over the actual rendered background, not only isolated token pairs. Provide keyboard access, semantic labels, visible focus, 44px minimum touch targets, reduced-motion support and readable zoom.

No visual is considered approved until the full page is captured and checked across all four target viewports and section transitions. The [Visual QA Checklist](./visual-qa-checklist.md) is a release blocker.

## 13. Token governance

Keep JSON primitive tokens unchanged. Semantic aliases may be added, but must point to existing brand values. Do not edit CSS or Tailwind token mappings in isolation. Any change must be mirrored and validated across all token sources.
