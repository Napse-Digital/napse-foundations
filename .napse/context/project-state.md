# Estado do repositório — cache de implementação

**Snapshot verificado:** 2026-12-28  
**Repositório:** Napse-Digital/napse-foundations  
**Branch:** main  
**Commit-base observado:** b590c58e7176866f36eb678d0921866c5ced122c

## Propósito

Fundamentos e artefatos de marca, conteúdo, SEO, UX, design e presença digital institucional da Napse.

## Estado de documentação

- O README indexa briefing, conteúdo, SEO, identidade visual, direção de arte, design system, UX, wireframes, mockups, assets e ferramentas criativas.
- A documentação distingue referências, materiais originais, propostas, decisões e aprovações.
- A política trunk-only vale exclusivamente para Napse-Digital/napse-foundations; não é uma política universal da Napse.
- O repositório dedicado Napse-Digital/napse-creative-engine é a referência para a evolução do Creative Engine; propostas antigas desse produto em Foundations não devem ser integradas como implementação atual.

## Auditoria de referências Git — 2026-12-28

- Não há PRs abertos no repositório após encerrar os PRs #1 e #3 sem merge.
- PR #1 (Managed Business Capabilities / saúde como primeiro mercado) foi encerrada como hipótese não validada e não aprovada como estratégia vigente. Branch preservada para histórico.
- PR #3 (Creative Engine / visual studio) foi encerrada como supersedida pelo repositório dedicado. Branch preservada para eventual recuperação seletiva.
- PR #4 (Client Experience Engineering) já estava encerrada sem merge como supersedida.
- Seis branches pertencem a PRs já mescladas (#5, #6, #7, #8, #9, #10) e permanecem no remoto.
- Duas branches sem PR correspondente contêm trabalho exclusivo: design/napse-visual-language-v2 (sistema visual, componentes, motion, ilustrações e assets) e docs/notion-export-reconciliation-2026-12-08 (export e reconciliação histórica do Notion). Não foram apagadas nem promovidas a fontes normativas.
- Há 11 branches além de main: seis de PRs mescladas, três de PRs fechadas sem merge e duas órfãs sem PR. Nenhuma branch foi fisicamente apagada nesta execução.
- O responsável confirmou política ativa de limpeza pós-merge. Não foi criada política duplicada. A capacidade disponível nesta conexão GitHub não expõe operação de delete-ref para realizar a remoção manual das referências remanescentes.

## Regra de continuidade

Antes de alterar artefatos, revalidar briefing, identidade, direção de arte, claims, creative-engineering-spec, UI kit/tokens e o handoff aplicável. Não transformar hipótese ou checklist em aprovação tácita. Manter este repositório em trunk-only.
