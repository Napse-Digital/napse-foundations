# Background Continuity System — Napse

> **Authority:** subordinate to and consistent with [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Status:** normative direction for the next background artwork and all responsive compositions.

## 1. Objective

The background is one continuous visual environment for the entire page. It is not a set of independent section backgrounds and not a bitmap that is stretched or repeated to fill the page.

The visual impression must be that all page content exists in one designed environment: the emerald field flows from the hero through every section and into the footer, while the content changes naturally over it.

## 2. Background anatomy

Treat the page atmosphere as a continuous stack with four conceptual layers:

| Layer | Function | Behavior |
|---|---|---|
| A. Base field | Soft Sage / Canvas and Deep Forest anchors | Full-page, no section reset |
| B. Ambient color volume | Sage / Canvas / Dark Emerald / Forest gradients | Smooth, overlapping transitions |
| C. Luminous wave geometry | Organic green wave contours inspired by the supplied asset | Continuous curves and controlled glow |
| D. Fine detail | Very subtle grain, dot field or geometric trace | Low contrast, never competes with copy |

The official lockup and semantic 2D diagrams are foreground assets, not part of the background stack. The former humanoid 3D artwork is archived and excluded from the homepage.

## 3. Preserve the source image

Source: assets/Ondas futurísticas em tons de verde.png (1672 × 941).

Rules:
- retain the original PNG and its checksum;
- use it as a color, lighting, wave-shape and tonal reference;
- do not re-save it from an image editor unless there is an explicit derivative workflow;
- do not repeatedly crop, resize or compress the master;
- do not tile it vertically;
- do not stretch it to an arbitrary long aspect ratio;
- do not use the old screenshot as the source of a new background.

The original file is the visual reference. The continuous extension is a new derived artwork and must be treated as a separate asset.

## 4. Regeneration strategy

### 4.1. Preferred static artwork

Create one SVG artwork with a tall, continuous composition for the static mockup and fallback:
- Soft Sage/Canvas and Deep Forest anchor zones;
- large soft radial gradients;
- 3–5 long Bézier wave paths that span multiple section boundaries;
- gradient strokes and carefully layered low-opacity fills;
- controlled blur/glow only around a few wave contours;
- minimal grain or dither to prevent banding;
- no repeated tiles, disconnected glow cards or repeated wave motifs per section.

The long curves should cross section boundaries and continue beyond the artboard edges. Never end all wave paths at the same horizontal line.

### 4.2. Motion layer

The current homepage uses SVG/CSS only. Do not add Three.js, GLSL, WebGL, React Three Fiber or 3D scenes. Motion may modulate opacity and transform at low amplitude, but must not change the geometry or restart at section boundaries.

### 4.3. Static fallback

The static SVG and CSS fallback must:
- use the same color range and curve language;
- remain visible if JavaScript or Motion is unavailable;
- have no visual seams at the target viewport heights;
- avoid layout dependencies;
- not block pointer or keyboard interaction;
- preserve sufficient contrast behind text and buttons.

The background must remain complete if JavaScript or the Motion runtime fails.

## 5. Section transitions

Section boundaries are content boundaries, not background boundaries.

Allowed:
- transparent section wrappers;
- soft tonal gradients that overlap in the same coordinate space;
- subtle ambient shifts;
- content surfaces with a clear purpose;
- an intentional panel or full-width surface when the narrative needs it, with fades into the global field.

Not allowed:
- independent section backgrounds that terminate at exact section edges;
- blank white or canvas strips between sections;
- a new image in each section;
- visible seams caused by background-position resets;
- different colors exposed outside a max-width wrapper;
- decorative dividers used to disguise a broken background;
- empty bands added to create the illusion of continuity.

The same wave or light source should be able to flow behind multiple content blocks. It need not remain equally bright everywhere: the opacity and brightness can change smoothly to protect readability.

## 6. Composition with content

- Place text over quieter parts of the field.
- Place brighter waves away from long paragraphs and small labels.
- The hero's 2D operational topology should sit within the same ambient field; its panel must fade into the atmosphere instead of stopping at a hard rectangle.
- Diagrams should borrow the same line weight, mint highlights and emerald range.
- Card surfaces should not replace the global field. Use them only when grouping is necessary.
- Avoid using one glow behind every card; reserve luminance for the hero, key transition and final CTA.

## 7. Responsive continuity

The background must be composed intentionally at 1440, 1024, 768 and 390 px.

- The wave field may reframe and shift its center by breakpoint.
- Do not scale the desktop background uniformly until it becomes unreadable on mobile.
- Keep the same continuous field, hue relationships and light direction.
- For mobile, preserve quiet zones behind headings and CTAs.
- If a static SVG has breakpoint-specific composition, each composition must still have one continuous field.
- A fixed canvas must use a stable scroll mapping and not snap back to its initial state when a section becomes active.

## 8. Visual verification

Review a full-page capture and close-up captures around every section boundary.

Pass conditions:
- no visible background seam at any section transition;
- no unexpected white/canvas gap;
- no repeated or stretched texture;
- wave paths remain coherent from top to bottom;
- content contrast remains readable;
- mobile framing does not look like a compressed desktop scene;
- JavaScript/Motion failure still leaves a complete static visual.

A background that only looks continuous in the hero screenshot has not passed.
## 9. Current SVG studies

Three self-contained SVG studies are now stored under [interfaces/background](../interfaces/background/README.md): desktop 1600 × 1000, tablet 768 × 1024 and mobile 390 × 844. They use no external image references and no repeated bitmap tiles. These are **ambient field studies v0.1**, not final approved artwork. The source PNG is preserved and the vector studies interpret its lighting, contour and color language.

Approval is blocked until the field is composed with the 2D operational topology and the real copy, then reviewed through complete page renders at 1440, 1024, 768 and 390 px. The studies must not be treated as final merely because their SVGs render.
