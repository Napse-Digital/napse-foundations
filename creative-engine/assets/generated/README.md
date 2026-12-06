# Offline batch 01

**Status:** generated locally from the existing Creative Engine offline factory; initial production artifacts, not final approved campaign artwork.

## Contents

| File | Role | Format |
|---|---|---|
| [napse-palette-board.svg](./napse-palette-board.svg) | Official palette reference | 1600 × 1000 SVG |
| [napse-organic-field.svg](./napse-organic-field.svg) | Abstract organic field/background study | 1800 × 1100 SVG |
| [napse-social-template.svg](./napse-social-template.svg) | Editable social composition starter | 1080 × 1350 SVG |

## Reproduction

Run from the repository root:

```powershell
python creative-engine/asset-factory/generate.py --output creative-engine/assets/generated
```

The generator is deterministic and offline. No API, GPU, account, credential, or paid provider is required.

## Production rules

- Treat the SVGs as editable starting assets, not publication-ready campaign pieces.
- The palette board reads the official tokens; do not alter the values.
- The organic field is a visual study and does not replace the supplied original wave background.
- The social template contains placeholder copy; replace it with approved Portuguese content before publication.
- Do not add generated logo approximations. Use the official logo files in `assets/`.
- Preserve source SVGs and create raster exports as derivatives only.
- Record the message, visual family, prompt/source, dimensions, and review status for each future asset.

## Next quality gate

Review these three assets against the official design system, refine typography/composition where needed, then create the first message-specific social batch. Remote image generation remains optional and disabled unless the operator explicitly configures and verifies a free provider plan.
