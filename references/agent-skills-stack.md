# Agent skill stack — Napse Design & Frontend

> **Research date:** 2026-11-27  
> **Purpose:** curate reusable agent skills for generating, refining and verifying Napse's visual work.  
> **Language of research:** English.  
> **Status:** skills researched and selectively applied as workflow guidance; local Codex installation is not complete.

## 1. Selection principles

The goal is not to install every available skill. A large stack of overlapping instructions can make an agent less consistent, not more capable.

The selected stack should cover six different jobs:

1. visual direction and art direction;
2. frontend composition and design engineering;
3. design-system and component governance;
4. procedural graphics and image quality;
5. accessibility and performance;
6. browser-based visual QA.

External skills are references and execution aids. They do not override Napse's brand system, this repository's approved specifications, user instructions, factual constraints or the design implementation repository's architecture.

## 2. Core visual / frontend skills

### 2.1. RCS Frontend Skill — primary design-engineering orchestrator

**Repository:** [RitvikChunamari/rcs-frontend-skill](https://github.com/RitvikChunamari/rcs-frontend-skill)  
**Entrypoint:** [SKILL.md](https://github.com/RitvikChunamari/rcs-frontend-skill/blob/main/SKILL.md)  
**Role:** integrate research, reverse engineering, art direction, interaction design, technical planning, frontend execution and QA.

Why it fits Napse:
- has a structured workflow from research through delivery evidence;
- includes an atlas of 12 design directions;
- provides specialist manuals for typography/composition, interaction architecture, creative technology, design systems and premium QA;
- treats Three.js, React Three Fiber, SVG and shaders as selective tools with fallbacks;
- explicitly distinguishes the skill's instructions from tests actually executed.

**Recommended use:** primary orchestration skill for future frontend work. Read the entrypoint and only the field manuals needed for the active task.

Install:
```bash
npx skills add RitvikChunamari/rcs-frontend-skill
```

### 2.2. Taste Skill 2.5.1 — premium company-site art direction

**Repository:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)  
**Entrypoint:** [design-taste-frontend](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md)  
**License:** MIT  
**Role:** establish a distinctive company-site direction, avoid template-like layouts and run a browser-based finish gate.

Why it fits Napse:
- concentrates on company websites, software and technology pages;
- enforces coherent typography, alignment, section composition and visual decisions;
- encourages a small number of meaningful visual moments rather than generic decoration;
- allows shader effects and scenes for technology/software sites when justified;
- includes scripts and a real-browser checker.

**Caution:** use selectively. Its default “one section per screen” rule and other house rules are not universal constraints for Napse. The Napse page's content order, continuous global background, real assets and explicit user instructions take precedence.

Install:
```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

Requirements listed upstream: Node 22+ and Chrome, Edge or Chromium for its checker. Codex-specific installation is documented in the repository.

### 2.3. Impeccable — deterministic design review and anti-pattern detection

**Repository:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable)  
**License:** Apache-2.0  
**Role:** critique, audit, polish, typeset, layout, adapt, harden and optimize an existing interface.

Why it fits Napse:
- provides 24 focused design commands;
- combines UX critique and technical audit with a deterministic detector;
- can flag common visual defects such as weak hierarchy, typography drift, contrast issues and careless spacing;
- offers browser/live iteration when supported.

**Recommended use:** the review and finish stage, not the source of Napse's art direction. The detector is not a substitute for human visual judgment or full browser testing.

Suggested Codex installation:
```bash
npx impeccable install --providers=codex --scope=global
```

Review the installer and hook permissions before accepting them. The upstream documentation states that hooks can run outside the agent's normal command approval flow. The skill also supports telemetry controls; inspect its privacy notes and set your preference before use.

### 2.4. UI/UX Pro Max — searchable design-intelligence reference

**Repository:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)  
**Mirrored reference inspected:** [kenzofujimoto/agent-skills — ui-ux-pro-max](https://github.com/kenzofujimoto/agent-skills/tree/main/skills/ui-ux-pro-max)  
**Role:** look up interface patterns, UX rules, style families, font pairings, interaction guidance and stack-specific recommendations.

The inspected mirror documents a searchable collection of 84 styles, 192 color palettes, 74 font pairings, 98 UX guidelines, 104 icon entries and 16 GSAP motion presets. Treat these counts as the upstream library's own description, not as a guarantee of quality.

**Recommended use:** targeted lookup when there is a real design question. Do not let generic palette/style recommendations overwrite Napse's existing Design Kit v1 tokens. This skill is a searchable reference, not the art director.

### 2.5. Agentic Design Systems — machine-readable component governance

**Repository:** [thedesignproject/agent-skills](https://github.com/thedesignproject/agent-skills)  
**Skill:** [agentic-design-systems](https://github.com/thedesignproject/agent-skills/tree/main/skills/agentic-design-systems)  
**Role:** express component anatomy, variants, relationships, scoped tokens, accessibility contracts and anti-patterns in a form an AI agent can use reliably.

Why it fits:
- describes more than visual appearance: it also records where a component belongs, what it can contain and what states it exposes;
- supports semantic tokens at core, theme and component levels;
- makes invalid combinations explicit.

**Recommended use:** use its modeling principles when the UI Kit is handed to the implementation team. Do not add a component-code library to this design-only repository.

## 3. Procedural graphics and asset quality

### 3.1. Three.js Skills — current Three.js implementation reference

**Repository:** [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills)  
**License:** MIT  
**Role:** current Three.js, React Three Fiber, Drei, textures, lighting, animation, shaders and resource lifecycle guidance.

The inspected README states that its examples target Three.js r186, React Three Fiber 9.8 and Drei 10.7. At implementation time, confirm the version actually used by the separate Napse implementation repository; never paste examples for a version that differs from the installed dependency.

Install:
```bash
npx skills add cloudai-x/threejs-skills
```

### 3.2. GLSL Shaders — procedural background generation

**Reference:** [frontend-ai-skills / GLSL Shaders](https://github.com/JustineBijuPaul/frontend-ai-skills/blob/main/skills/45-glsl-shaders/SKILL.md)  
**Additional upstream:** [MiniMax-AI/skills — shader-dev](https://github.com/MiniMax-AI/skills/tree/main/skills/shader-dev)  
**Role:** procedural gradients, layered noise, distortion, wave displacement and controlled lighting.

**Recommended use for Napse:** design one global continuous ambient field if SVG/CSS cannot reach the required result. The shader should extend the original emerald wave language, not add arbitrary particles or unrelated 3D objects.

### 3.3. Image Optimization — preserve quality while preparing responsive variants

**Reference:** [frontend-ai-skills / Image Optimization](https://github.com/JustineBijuPaul/frontend-ai-skills/blob/main/skills/18-image-optimization/SKILL.md)  
**Role:** responsive image derivatives, alpha preservation, modern encodings, decoding, caching and performance.

**Recommended use:** preserve the supplied PNG masters and derive responsive AVIF/WebP variants only when format support and transparency behavior are validated. Never upscale the original 1672 × 941 wave image to cover the full long page.

## 4. Quality, accessibility and browser verification

### 4.1. Accessibility — WCAG 2.2

**Reference:** [PracticalSwan/agent-skills — accessibility](https://github.com/PracticalSwan/agent-skills/blob/main/accessibility/SKILL.md)  
**Role:** keyboard, focus, semantics, contrast, responsive zoom, motion preferences and screen-reader support.

Use as a hard gate alongside the Napse contrast audit. Automated results do not establish WCAG conformance by themselves.

### 4.2. Core Web Vitals and performance

**References:**
- [PracticalSwan — performance](https://github.com/PracticalSwan/agent-skills/blob/main/performance/SKILL.md)
- [PracticalSwan — core-web-vitals](https://github.com/PracticalSwan/agent-skills/blob/main/core-web-vitals/SKILL.md)

**Role:** measure LCP, INP and CLS, identify actual bottlenecks and avoid speculative optimization.

Use only after an executable implementation exists. For design artifacts alone, record performance risks as hypotheses, not measured failures.

### 4.3. Playwright CLI and browser UAT

**References:**
- [PracticalSwan — playwright-cli](https://github.com/PracticalSwan/agent-skills/blob/main/playwright-cli/SKILL.md)
- [Microsoft — browser-uat-analyst](https://github.com/microsoft/cat-agent-skills/tree/main/submissions/browser-uat-analyst)
- [frontend-ai-skills — visual-regression](https://github.com/JustineBijuPaul/frontend-ai-skills/blob/main/skills/54-visual-regression/SKILL.md)

**Role:** render the actual page, exercise states, capture full-page screenshots, compare expected versus observed outcomes and catch visual regressions.

Required validation viewports for Napse: 1440 × 900, 1024 × 768, 768 × 1024 and 390 × 844.

A successful SVG export is not browser verification. A file existing in GitHub is not proof that its preview or its external images render.

### 4.4. Web quality audit

**Reference:** [PracticalSwan — web-quality-audit](https://github.com/PracticalSwan/agent-skills/blob/main/web-quality-audit/SKILL.md)  
**Role:** combine live browser evidence and source inspection for accessibility, SEO, performance and best practices.

**Recommended use:** final QA when the implementation repo can be run. Do not claim a result without an observed test run and evidence.

## 5. Recommended skill routing for Napse

| Job | Primary skill | Supporting skill |
|---|---|---|
| Brand-site art direction | Taste Skill | RCS Frontend |
| End-to-end design/engineering workflow | RCS Frontend | UI/UX Pro Max |
| Design critique and polish | Impeccable | Human visual review |
| Design-system/component governance | Agentic Design Systems | Napse UI Kit |
| Continuous procedural background | Three.js Skills | GLSL Shaders |
| Image quality and delivery | Image Optimization | Napse Asset Pipeline |
| Accessibility | WCAG 2.2 Accessibility | Napse Contrast Audit |
| Browser rendering and screenshots | Playwright CLI | Browser UAT |
| Visual regression | Visual Regression | Impeccable |
| Performance after implementation | Performance / Core Web Vitals | Web Quality Audit |

## 6. Operating sequence

1. Read the Napse canonical creative-engineering specification and approved brand assets.
2. Use Taste Skill for a distinctive visual thesis and page composition; do not adopt default rules that conflict with Napse's continuous field or approved tokens.
3. Use RCS Frontend to plan the complete page, interaction model and selective technical approach.
4. Use UI/UX Pro Max only for narrow pattern lookups; preserve Napse's semantic color, type and spacing roles.
5. Choose SVG/CSS first for static continuity. Choose a global Three.js/GLSL field only if the visual result materially improves.
6. Use Impeccable for critique, audit, polish and hardening.
7. Run the page in a real browser with Playwright, capture four viewports, check navigation/FAQ/button states and compare screenshots.
8. Run WCAG and performance checks; report only observed outcomes.
9. Preserve screenshots, measured findings, known limitations and final assets as handoff evidence.

## 7. What not to install

- Do not install all 70 skills from a general frontend bundle just because they exist.
- Do not load multiple full design systems that compete for color, spacing or typography authority.
- Do not combine multiple art-direction skills as equal authorities.
- Do not let a skill generate a new palette for Napse.
- Do not introduce Three.js into a codebase before confirming its framework, current dependencies, GPU/performance constraints and fallback behavior.
- Do not treat stars, install counts or curated-directory scores as proof of design quality.

## 8. MCP Market / Tieline connection

The exact command requested for the local Codex CLI is:

```bash
codex mcp add mcpmarket --url 'https://run.tieline.tools/mcp'
```

**Name vs provider:** `mcpmarket` is the local name you chose for the Codex server entry. The endpoint `run.tieline.tools/mcp` is Tieline's hosted MCP service, not a standalone MCP Market server. Tieline describes itself as a searchable capability layer that indexes connected tools, skills and knowledge, retrieves relevant capabilities for tasks, and loads only the selected items into an agent's context. It also documents that users can add their own skills and sync/version them across agents.

The command is valid Codex CLI syntax for registering a streamable HTTP MCP server. Codex stores the entry in `~/.codex/config.toml` by default; CLI and IDE extension can share that configuration.

### Verification

After executing the command in the local Codex environment:

```bash
codex mcp list
codex mcp get mcpmarket --json
```

If Codex reports that the server requires OAuth and the endpoint supports it:

```bash
codex mcp login mcpmarket
```

A plain HTTP GET to the MCP endpoint returned HTTP 401 in this research environment. This is not enough to determine the full MCP handshake or the exact authentication flow, and no connection is claimed.

**Execution status:** the command could not be run here because this environment has no `codex` executable (`codex: command not found`). Do not store credentials or access tokens in this repository.

Official references:
- [Tieline — product and capability model](https://www.tieline.tools/)
- [Codex CLI — command line reference](https://learn.chatgpt.com/docs/cli/reference)
- [OpenAI — MCP configuration for Codex](https://learn.chatgpt.com/docs/extend/mcp)

## 9. Research notes and source references

The skills above were inspected in English from their upstream GitHub documentation on 2026-11-27. Repository links are provided at the exact skill or project level wherever available. The skill installation commands and version-specific requirements should be rechecked at installation time because upstream repositories can change.

Primary source links:
- [RCS Frontend Skill](https://github.com/RitvikChunamari/rcs-frontend-skill)
- [Taste Skill](https://github.com/Leonxlnx/taste-skill)
- [Impeccable](https://github.com/pbakaus/impeccable)
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [Three.js Skills](https://github.com/CloudAI-X/threejs-skills)
- [Frontend AI Skills](https://github.com/JustineBijuPaul/frontend-ai-skills)
- [PracticalSwan Agent Skills](https://github.com/PracticalSwan/agent-skills)
- [Microsoft CAT Agent Skills](https://github.com/microsoft/cat-agent-skills)
- [Agentic Design Systems](https://github.com/thedesignproject/agent-skills)
- [MCP Market](https://mcpmarket.com/)
- [Tieline](https://www.tieline.tools/)
- [Codex MCP documentation](https://learn.chatgpt.com/docs/extend/mcp)
