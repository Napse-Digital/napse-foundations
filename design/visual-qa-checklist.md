# Visual QA Checklist — Napse

> **Authority:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Purpose:** quality gate before any future mockup, handoff or implementation is considered complete.

## 1. Required viewport evidence

Capture the complete page and important interactive states at:

| Viewport | Use |
|---|---|
| 1440 × 900 | Desktop visual direction |
| 1024 × 768 | Notebook / compact desktop |
| 768 × 1024 | Tablet portrait |
| 390 × 844 | Mobile |

For each width, retain:
- full-page screenshot;
- hero close-up;
- one middle section boundary close-up;
- one content-heavy section close-up;
- final CTA/footer close-up.

## 2. Background continuity — release blocker

- [ ] One global background field remains behind the full document.
- [ ] No section resets its background-position or replaces the global image/gradient.
- [ ] No horizontal seams, blank gaps, pure-white strips, exposed wrapper edges or accidental color blocks.
- [ ] Sage/canvas surfaces use consistent semantic tokens and long fades.
- [ ] Wave geometry continues through section boundaries.
- [ ] The wave image is not stretched or tiled to fill the long page.
- [ ] SVG/CSS and content remain complete if JavaScript/Motion fails.
- [ ] Background luminance does not make text/CTA unreadable at any viewport.
- [ ] The 2D hero topology blends into the same atmosphere rather than ending in a disconnected box.

## 3. Container and grid integrity

- [ ] Header, heading, copy, diagrams and footer align to the same grid.
- [ ] Max-width and side gutters follow the responsive spec.
- [ ] No clipping, accidental overflow or layout shift.
- [ ] No nested card stacks without a clear semantic reason.
- [ ] Each card/surface has one purpose and one clear edge treatment.
- [ ] Vertical whitespace is intentional, consistent and preserves the global field underneath.

## 4. Brand asset integrity

- [ ] Official horizontal lockup is used without reconstruction.
- [ ] The former humanoid 3D asset is not loaded or displayed.
- [ ] Hero uses the shared 2D topology SVG or deliberate editorial whitespace.
- [ ] The original wave asset is preserved; derived art is stored separately.
- [ ] Crops have been checked on all target viewports.
- [ ] No missing image, invalid URL, broken SVG reference or empty render.

## 5. Typography and color

- [ ] Manrope is used for headings.
- [ ] Inter is used for body and UI.
- [ ] Type sizes and line-height follow the defined scale.
- [ ] Same-level headings share a consistent scale and never collide with the 2D topology/art.
- [ ] Body text is not shrunk below the specified mobile size to fit a card.
- [ ] Button variants follow the surface-to-button matrix.
- [ ] There are no redundant button/background color pairs.
- [ ] Contrast is checked over rendered gradients and art, not only isolated hex values.

## 6. Interactions and accessibility

- [ ] All navigation links have valid destinations.
- [ ] Menu has closed/open states and keyboard operation.
- [ ] FAQ items have semantic expanded/collapsed state and keyboard access.
- [ ] Buttons have default, hover, focus, active, disabled and loading states as relevant.
- [ ] Focus order follows the visual and semantic order.
- [ ] Focus-visible is unmistakable.
- [ ] Touch targets are at least 44 × 44 px.
- [ ] Reduced-motion has an equivalent static experience.
- [ ] No WebGL/3D canvas is required; diagrams have semantic HTML/SVG alternatives.

## 7. Performance and robustness

- [ ] Layout space is reserved for images and fonts.
- [ ] The 2D hero SVG is optimized and dimensions are reserved.
- [ ] Decorative assets below the fold are loaded lazily where appropriate.
- [ ] JavaScript/Motion can fail without hiding content or blanking the background.
- [ ] Browser console and network requests show no errors.
- [ ] LCP, INP and CLS are measured only when a runnable implementation exists.

## 8. Evidence and reporting

A check is only “pass” when it was observed. Use these labels:
- **PASS:** verified in browser and supported by screenshot/trace/test evidence.
- **FAIL:** observed defect with evidence.
- **BLOCKED:** cannot be verified because the page/tool/environment is unavailable.
- **HYPOTHESIS:** static review suggests a risk, but runtime evidence is not available.

A source file existing in GitHub is not proof it renders. A screenshot of the hero is not proof the full page is continuous. A skill being installed is not proof its QA process ran.
