# First-week image prompt library

Ten visual directions prepared for the first Napse social batch. Prompts are in English because image models generally follow visual instructions more reliably that way. Copy is Portuguese and must be typeset separately in SVG/Figma/HTML.

## Production rules
- Model: Cloudflare Workers AI FLUX.1 schnell.
- Output: 1024-square default from the model; crop/recompose to 4:5 after selection.
- Generate one image per prompt; batch tool runs sequentially and stops on first error.
- Do not ask the model to render text, logos, product UI or exact diagrams.
- Preserve Deep Forest / emerald / mint atmosphere. The palette in the generated raster is an art direction, not a replacement for brand tokens.
- These are image backgrounds, not finished posts. Typography and layout are applied after curation.

## Sequence

| # | Family | Message |
|---:|---|---|
| 01 | FIELD | Inteligência em movimento, construída com precisão. |
| 02 | SYSTEM | Agentes não operam sozinhos. Operam dentro de sistemas. |
| 03 | SYSTEM | Sem contexto, automação só acelera a confusão. |
| 04 | ENGINEERING | Integração é engenharia de relações entre sistemas. |
| 05 | CAPABILITY | Uma demanda precisa virar um fluxo verificável. |
| 06 | HUMAN | Autonomia exige limites, supervisão e responsabilidade. |
| 07 | EVIDENCE | Automação sem avaliação é só uma hipótese em produção. |
| 08 | ENGINEERING | Projeto bom deixa capacidade reutilizável. |
| 09 | FIELD | O objetivo não é ter mais ferramentas. É ampliar capacidade. |
| 10 | BUILD | Construir, testar, medir, corrigir. Sem teatro. |

Prompt text, filenames and family metadata live in `first-week-prompts.json`. Use `asset-factory/generate_batch.py` to run the sequence after configuring the optional Cloudflare adapter.
