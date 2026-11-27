# Motion Guidelines — Napse

> **Normative source:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Background architecture:** [Background Continuity System](./background-continuity-system.md).

## 1. Motion thesis

Motion reinforces continuity, depth, hierarchy and feedback. It must not exist merely to prove that the page uses advanced frontend technology.

The atmosphere is quiet, deliberate and premium. The overall experience should feel like one environment in motion, not a collection of animated sections.

## 2. Motion tokens

Preserve Design Kit v1 durations:
- fast: 140ms;
- normal: 220ms;
- slow: 420ms.

Use the appropriate easing for the interaction; avoid bounce or overshoot unless explicitly justified by the object and purpose.

## 3. Global background

If the continuous background is animated:
- use a single shared visual field, not independent canvases per section;
- animate slowly with low amplitude;
- let wave geometry drift or modulate light rather than visibly reset or loop at the viewport edge;
- map the field to stable page coordinates so scrolling does not restart the scene;
- avoid bright flashes, high-frequency noise and obvious pulsing;
- preserve content contrast at every scroll position.

A static SVG/CSS version is mandatory. The page must remain complete if WebGL is unavailable or motion is reduced.

## 4. Three.js / GLSL selection

Use Three.js or GLSL only when procedural continuity or real depth materially improves the result beyond the static SVG/CSS solution.

If selected:
- one renderer and one shared scene for the page atmosphere;
- one minimal plane and a controlled shader field;
- no unrelated particle systems or random decorative geometry;
- canvas is decorative and has pointer-events disabled;
- do not render text or meaningful content into canvas;
- cap DPR on mobile;
- pause when hidden or offscreen;
- release GPU resources, listeners and observers;
- provide the static fallback before enabling the animated layer.

Do not add React Three Fiber unless the real implementation stack is React and the integration justifies it.

## 5. Hero and character

The supplied character is raster. Do not pretend it is a live 3D model. Keep it static by default. A single subtle entrance or very restrained parallax can be considered if it does not interfere with text, CTA, identity or performance.

## 6. Interface interactions

- Buttons: subtle color/contrast change and restrained press feedback.
- Navigation: clear open/close transition, no content jumps.
- FAQ: smooth expansion with semantic state and no focus loss.
- Diagram: reveal only when it helps explain relationships.
- Hover: never the only way to discover information.
- Avoid layout shifts and width/height animation that alters the page rhythm.

## 7. Reduced motion

Respect prefers-reduced-motion:
- remove ambient movement;
- disable parallax and scroll-driven scene effects;
- retain the fully composed static background;
- preserve all content and affordances;
- never use motion as the sole carrier of information.

## 8. Acceptance

Motion passes only if it strengthens continuity or interaction, maintains a stable layout, remains readable, offers a reduced-motion alternative and does not compromise mobile behavior or the static fallback.
