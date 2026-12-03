# Responsive Design Guidelines — Napse

> **Normative source:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Validation checklist:** [Visual QA Checklist](./visual-qa-checklist.md).

## 1. Responsive principle

Do not scale the desktop page down. Recompose the hierarchy, image crops, grid and wave field for each viewport while keeping the same brand system and continuous visual environment.

The background must remain one connected field from header through footer. Its coordinates and crop may adapt; its hue, visual language and light direction must remain consistent. No viewport may expose a blank strip, abrupt image edge or section-level reset.

## 2. Required viewports

| Viewport | Intended use | Grid | Max content width | Side margin | Gutter |
|---|---|---:|---:|---:|---:|
| 1440 × 900 | Main desktop | 12 cols | 1240px | 100px | 24px |
| 1024 × 768 | Compact desktop/notebook | 12 cols | 928px | 48px | 24px |
| 768 × 1024 | Tablet portrait | 8 cols | 704px | 32px | 20px |
| 390 × 844 | Main mobile | 4 cols | 350px | 20px | 16px |

Container dimensions must remain fluid between reference widths and never cause horizontal overflow.

## 3. Type scale by viewport

| Role | 1440 | 1024 | 768 | 390 |
|---|---:|---:|---:|---:|
| H1 | 64–72px | 58–64px | 52–58px | 40–44px |
| H2 | 44–52px | 42–48px | 38–44px | 30–36px |
| H3 | 26–30px | 24–28px | 24–26px | 20–22px |
| Lead | 19–20px | 18–20px | 18px | 17–18px |
| Body | 16–18px | 16–18px | 16–17px | 16px |
| UI labels | 13–15px | 13–14px | 13–14px | 12–14px |

Headings must retain deliberate breaks. Do not leave a single orphaned word or allow text to collide with the character or wave highlights.

## 4. Section rhythm

| Relationship | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Section vertical padding | 112–136px | 88–104px | 64–80px |
| Heading to supporting copy | 20–24px | 18–22px | 16–20px |
| Copy to CTA/content | 28–36px | 24–32px | 20–28px |
| Component gap | 24–32px | 20–28px | 16–24px |

Do not stack section padding, wrapper margins and inner component spacing blindly. Whitespace is intentional content rhythm; it must never expose a different background.

## 5. Hero composition

### Desktop 1440

- Horizontal header on the global dark field.
- Official lockup at the left.
- Copy and primary/secondary action on the left half.
- Supplied character large on the right, with the full brain, skull, face and jacket mark readable.
- Background waves and character silhouette visually interact.
- Hero fades into the same continuous page field below.

### Compact desktop 1024

- Keep navigation readable; reduce gaps before shrinking text.
- Preserve two-column hero if copy and character maintain comfortable widths.
- Reposition wave focal points to create a quiet zone behind copy.
- Avoid character/heading overlap.

### Tablet 768

- Recompose, do not compress 12-column desktop.
- Header may simplify navigation while retaining the primary CTA.
- Hero may become asymmetric stacked composition: copy first, character beneath or partially offset.
- Keep wave continuity through the entire first content transition.
- Diagrams may use compact horizontal or vertical layout, but labels remain legible.

### Mobile 390

- Compact header with accessible menu.
- H1, supporting copy and primary CTA appear before the character.
- Character sits below the first message; do not crop brain/head or erase jacket mark.
- Avoid image frame with an independent rectangle background.
- No text over the bright part of the wave field.
- The same background continues under every following section.

## 6. Content and components

- Capability content may use columns on desktop, two columns on tablet and a vertical editorial list on mobile.
- Process stages adapt into a timeline; avoid narrow micro-cards.
- Integration diagram must remain understandable; simplify node count, not text size.
- Responsibilities can become stacked panels, with clear labels.
- FAQ rows must have adequate touch targets and clear expanded state.
- CTA must remain visually distinct at each surface; use the button color matrix.

## 7. Background and images

- One global continuous artwork, not one background per section.
- Do not tile or stretch the source wave PNG.
- Use vector or procedural wave extension and reframe per breakpoint.
- Place low-luminance portions behind text and brighter portions behind the 2D topology or open areas.
- Preserve the official logo aspect ratio; the former 3D character is archived and not used.
- Derive crops intentionally; do not destroy the source assets.
- Keep SVG/CSS content complete if JavaScript/Motion is unavailable; do not use WebGL.

## 8. Navigation and focus

Mobile navigation requires:
- named open/close control;
- open and closed visual states;
- keyboard access;
- predictable focus and closing behavior;
- real anchors;
- no hover-only behavior.

## 9. Acceptance

A viewport passes only after the full-page render is inspected at its exact reference size, including section boundaries, hero crop, button contrast, text line breaks, overflow, FAQ and footer. A desktop-only mockup is not a responsive handoff.
