# Notion Export — Napse Digital

**Captura:** 2026-12-08  
**Origem:** Notion Site `friendly-scarer-f57`  
**Branch de exportação:** `docs/notion-export-reconciliation-2026-12-08`  
**Repositório:** `Napse-Digital/napse-foundations`

## Objetivo

Preservar o material Notion capturado, confrontá-lo com o estado atual dos repositórios GitHub e produzir uma camada documental reconciliada. O original não é reescrito nem apagado. Snapshots são a evidência do que existia na origem na data de captura; os documentos em `reconciliation/` são a síntese atualizada.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `source-snapshots/00-root-and-index-pages.md` | Página raiz e 10 índices de área |
| `source-snapshots/01-strategy-operations-governance.md` | Tese, arquitetura, estratégia, governança, NOF, execução e operação |
| `source-snapshots/02-products-verticals-agents.md` | Produtos, verticais, CortexOS, ClinicCortex e catálogo de agentes |
| `source-snapshots/03-naf-runtime-memory-control-plane.md` | Hub NAF, PRD, especificação técnica, memória, control plane e protocolos |
| `source-snapshots/04-knowledge-brand-business-and-databases.md` | Second Brain, glossário, taxonomias, marca, dados corporativos e bases |
| `source-snapshots/05-databases-execution-and-tracker-references.md` | Páginas de bases, backlog, decisões e referências de execução |
| `source-snapshots/06-database-schemas-and-query-limitations.md` | Schemas das sete bases e limitações de consulta de linhas |
| `source-snapshots/07-commercial-lines-studio-agents-academy-labs.md` | Napse Studio, Napse Agents, Napse Academy e Napse Labs |
| `reconciliation/NOTION-GITHUB-RECONCILIATION-2026-12-08.md` | Divergências, hierarquia, atualização e decisões pendentes |
| `reconciliation/NAPSE-OPERATING-MODEL-2026-12-08.md` | Modelo operacional reconciliado e limites de validação |
| `reconciliation/DISPOSITION-REGISTER-2026-12-08.md` | Registro de itens retidos, reclassificados, retirados do uso ativo e não recuperados |
| `reconciliation/INCOMPLETE-SOURCES-2026-12-08.md` | Bases sem linhas, páginas inacessíveis e anexos não copiados |

## Resultado e limites

- Oito arquivos de snapshots foram criados nesta branch. Eles preservam o Markdown/XML retornado pelo Notion para páginas e schemas capturados.
- A página técnica NAF indicada diretamente pelo usuário foi capturada no arquivo `03-naf-runtime-memory-control-plane.md`.
- Sete bases de dados tiveram sua estrutura/schema recuperada: Documentos, Missões, Backlog, Decisões, Roadmap NAF, Times e Skills.
- **As linhas/registros internos dessas bases não foram exportados.** As consultas de dados falharam para o workspace externo, apesar de o schema estar acessível. O arquivo `06-database-schemas-and-query-limitations.md` registra a falha; não interpretar bases não consultadas como vazias.
- Duas páginas ligadas pelo índice não puderam ser lidas: Operating Model da Napse e Mapa de Ativos e Pipeline de Promoção. Outras páginas vinculadas estão listadas no documento de fontes incompletas.
- Dois anexos binários foram identificados, mas os bytes não foram transferidos para Git nesta etapa: `arquitetura_cliniccortex_napse.md` e `Plano_De_Ao.pdf`. Seus identificadores estáveis estão listados em `INCOMPLETE-SOURCES-2026-12-08.md`.
- Imagens, ícones, capas, comentários e anexos não são considerados plenamente exportados pelo snapshot textual.
- Algumas páginas foram capturadas em mais de um arquivo por serem referenciadas por mais de uma área. A duplicação de captura preserva contexto; não significa duplicação de documentos canônicos.

## Regras de preservação

1. Os arquivos `source-snapshots/` são imutáveis como registro de captura; não editar para “corrigir” o passado.
2. Correções e decisões vigentes ficam em `reconciliation/` e nos documentos canônicos existentes em `strategy/`, `brand/`, `content/` ou outros diretórios.
3. Nenhuma página original foi apagada, movida ou modificada no Notion.
4. Nenhum documento foi marcado como validado apenas por existir no Notion ou GitHub.
5. Uma PR draft é proposta, não decisão aprovada.
6. Nenhuma tarefa foi criada automaticamente a partir do conteúdo importado.

## Estado Git

Todos os arquivos deste pacote estão em uma branch de documentação separada, baseada em `main`. Nenhum merge para `main` foi feito. A revisão humana deve preceder qualquer incorporação à branch principal.
