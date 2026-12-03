# UI Kit — Napse

> **Normative source:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Supporting references:** [Button Color Matrix](./button-color-matrix.md) · [Design Tokens](./design-tokens.json) · [Visual QA Checklist](./visual-qa-checklist.md).

## 1. Purpose

Define the anatomy, visual roles, variants and states of recurring homepage components. This kit is a design handoff, not an implementation component library.

The UI must feel like one composition over one continuous visual field. Avoid turning every message into a boxed card or using isolated panels that break the background.

## 2. Visual rules

- Preserve Manrope headings and Inter body/interface.
- Use only the established Napse color tokens.
- Apply colors semantically to surfaces, text, actions and states.
- Prefer open editorial composition, diagrams and typographic hierarchy over repeated cards.
- Use one dominant surface per visual group; avoid nested cards.
- Every container, border, shadow or glow must have a structural reason.
- Use consistent icon geometry and stroke weight.
- No generic AI iconography, decorative emoji, arbitrary gradients or unrelated visual effects.

## 3. Button system

### Primary on dark

- Fill: Pale Mint #B2D6C9.
- Text: Ink #10201C.
- Hover: Mint #9BC7B8.
- Active: Sage #6D9E8F with Deep Forest text.
- No gradient fill.

Use on the global Deep Forest field or Dark Emerald panels.

### Primary on light

- Fill: Deep Forest #081715.
- Text: White #FFFFFF.
- Hover: Dark Emerald #1E443A.
- Active: Forest #305B4F.

Use on Sage/Canvas surfaces. White is a secondary surface, not the default; a white button on White/Canvas is prohibited.

### Secondary on dark

Transparent background, Pale Mint text, Pale Mint border at restrained opacity.

### Secondary on light

Transparent background, Deep Forest text, Forest or Dark Emerald border.

### Tertiary

Text link with contextual high-contrast color and clear hover/focus treatment.

Only one primary action may dominate a conversion block. Do not make the secondary action visually equal to it. Detailed states and color pairs are defined in [Button Color Matrix](./button-color-matrix.md).

## 4. Geometry and type

| Component | Rule |
|---|---|
| Primary button height | 52–56px desktop; 48–52px mobile |
| Touch target | At least 44 × 44px |
| Button radius | 12px |
| Button horizontal padding | 20–24px desktop; 18–22px mobile |
| Heading family | Manrope |
| Body/UI family | Inter |
| Icon stroke | Consistent linear style |
| Standard spacing increments | 4px base |

Do not mix pill buttons, tiny square buttons and high-radius controls without a documented component-specific reason.

## 5. Component patterns

### Header / navigation

Official lockup, concise navigation and one primary contact action. The header shares the global background and never appears as a separate white bar. Mobile navigation exposes clear open/closed states, keyboard support and predictable focus.

### Text and editorial block

A label, heading, explanatory copy and optional CTA. Preserve line length and spacing; avoid forcing the entire block into a card.

### Capability group

Use a structured editorial grid, numbered list or restrained surface only if it clarifies a capability. Avoid four identical cards with decorative icon tiles by default.

### Process / timeline

Use a connected sequence with a consistent line, numbering and short explanatory copy. Do not turn every stage into a nested card.

### Integration diagram

A conceptual relationship between systems, data, channels and agents. It must not imply actual connected integrations, live status or vendor partnerships.

### Evolution / reuse

A visual progression from project-specific engineering to documented patterns and reusable components. Do not present this as a ready-made product.

### Responsibility split

Two clearly labeled zones for client-owned business operation and Napse-owned engineering/technical operation when contracted. Use contrast and alignment, not unnecessary borders around every paragraph.

### FAQ accordion

Semantic disclosure control with explicit expanded/collapsed state, focus-visible style, keyboard operation and controlled expansion motion.

### Final CTA / footer

A single primary WhatsApp conversion action over the same continuous background. The footer is the end of the content, not the end of the visual environment.

## 6. States

Interactive components define relevant:
- default;
- hover;
- focus-visible;
- active/pressed;
- disabled;
- loading;
- error;
- success.

States may not depend solely on color. Focus-visible must remain clear over the global background.

## 7. Accessibility

- keyboard operation for all controls;
- accessible names for icon-only actions;
- visible focus;
- 44 × 44px minimum touch targets;
- semantic heading order;
- sufficient contrast on actual rendered surfaces;
- reduced-motion equivalent;
- no content available only through hover or canvas.

## 8. Color and contrast

- Text on light surfaces: Ink or Body.
- Small links and section labels on light surfaces: Forest.
- Small metadata on light surfaces: Muted Green.
- Accent: restrained graphic details, lines and status marks; avoid normal small text on White/Canvas.
- White and Pale Mint are used on dark surfaces only where the tested contrast remains adequate.

The official token values do not change. See [Contrast Audit](./contrast-audit.md).

## 9. Handoff requirements

Every component shown in the final mockups must have:
- purpose and semantic role;
- anatomy;
- variants and surface context;
- dimensions and spacing;
- typography/color tokens;
- interactive states where relevant;
- responsive behavior;
- accessibility notes.

The mockup is not approved if any element is visually decorative but semantically misleading.
