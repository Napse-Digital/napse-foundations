# Background Studies — Napse

> **Status:** ambient field study v0.1. These are design studies, not an approved final background.

## Files

- [Desktop — 1600 × 1000 SVG](./napse-ambient-desktop.svg)
- [Tablet — 768 × 1024 SVG](./napse-ambient-tablet.svg)
- [Mobile — 390 × 844 SVG](./napse-ambient-mobile.svg)

## Construction

These SVGs are self-contained vector assets. They have no remote URLs, no externally referenced images and no bitmap tiling. Their ambient geometry uses only the existing Napse color family: Deep Forest, Dark Emerald, Forest, Sage, Mint and Pale Mint.

The original image [Ondas futurísticas em tons de verde.png](../../assets/Ondas%20futur%C3%ADsticas%20em%20tons%20de%20verde.png) remains unmodified and is the visual reference for the color range, light direction and organic contour. The new SVGs are an interpretation of this language, not a pixel-level reconstruction.

## Intended use

The SVG is one global ambient field behind the complete page, not one image per section. All page sections remain transparent. Use the viewport-specific composition as the static fallback; a future global shader may animate the same field, but is optional.

Do not:
- use the SVG separately as a background on each section;
- tile or repeat it;
- add opaque white sections that interrupt the field;
- use the vector study as proof that the final background is approved;
- put headings/buttons over bright contours without checking contrast.

## Next validation

- [ ] Compose the character on the wave field and test the real hero hierarchy.
- [ ] Review the actual content over the field, including the section after the hero.
- [ ] Confirm the background stays continuous throughout the full landing page.
- [ ] Review all four target viewports (1440, 1024, 768, 390).
- [ ] Decide whether SVG/CSS is sufficient or a single shared Three.js/GLSL field adds measurable visual value.
- [ ] Export PNG review captures after the complete mockups are built.
