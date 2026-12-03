# Napse Creative Engine

> Sistema operacional de direção de arte, design engineering e produção de ativos da Napse.

**Status:** v0.1 — fundação documental + asset factory determinística  
**Princípio econômico:** custo marginal de software = zero; nenhum provedor pago é requisito para executar o núcleo.

## Objetivo

Transformar a identidade da Napse em um sistema reproduzível: decisões de marca → tokens → direção visual → templates → ativos → aplicações em site e redes sociais. O sistema deve produzir volume sem sacrificar consistência.

## Estrutura

- [Brand brief](./brand-brief.md) — posicionamento e briefing visual.
- [Design system](./design-system.md) — regras visuais, paletas, tipografia, composição e famílias criativas.
- [Production pipeline](./production-pipeline.md) — fluxo de produção e controle de qualidade.
- [Generation providers](./generation-providers.md) — política de geração sem dependência paga.
- [Social system](./social-system.md) — formatos iniciais para publicação.
- [Asset factory](./asset-factory/) — gerador local de pranchas SVG e fundos vetoriais.
- [Assets](./assets/) — ativos gerados e versionados.

## Quick start

Requer Python 3.10+; não requer GPU, conta em provedor de IA ou chave de API.

```bash
python creative-engine/asset-factory/generate.py --output creative-engine/assets/generated
```

Gera SVGs editáveis: prancha de paleta, background abstrato e composição social 1080×1350. Abra os SVGs no navegador, Figma, Inkscape ou editor vetorial. O núcleo não faz chamadas de rede.

## Regra de custo

- O caminho padrão é offline e determinístico.
- Não há chamadas de API no gerador local.
- Provedores externos são adaptadores opcionais, nunca dependências.
- Nenhuma chamada paga pode ocorrer por fallback silencioso.
- Antes de habilitar um serviço remoto, registrar preço, franquia gratuita, limites, retenção e licença de uso.
- Se o plano gratuito acabar, a produção continua com SVG/CSS/HTML e modelos locais compatíveis.

## Relação com os fundamentos existentes

Este módulo complementa, não substitui:
- `brand/visual-identity.md`
- `brand/art-direction.md`
- `design/design-tokens.json`
- `design/creative-engineering-spec.md`

Os tokens existentes são a fonte de verdade. Este engine não altera nem recalibra a paleta aprovada sem decisão explícita.

## Princípio de expansão

A primeira versão prioriza arte vetorial e composição programática. Depois, pode receber:
1. importação e catalogação de referências;
2. geração de prompts por família visual;
3. adaptadores de modelos de imagem com orçamento zero;
4. interface web local para escolher formato, tema e variação;
5. exportação em lote para redes e landing pages.

Não confundir "gerar muitos arquivos" com "gerar boa direção de arte": todo lote precisa passar por seleção e QA humano.
