# Reconciliação Notion × GitHub — 2026-12-08

## Decisão de autoridade

Para a operação atual da Napse, GitHub é a fonte de verdade para código, arquitetura, políticas, especificações, documentação vigente e execução. GitHub Issues/Projects são o registro de tarefas. Linear está fora do fluxo atual. Notion é tratado aqui como fonte de material de origem e histórico, não como sistema que pode sobrepor o estado atual do GitHub.

Essa decisão substitui instruções antigas de Notion/Linear como hierarquia operacional. Não foi feita sincronização nem escrita em Notion.

## Escopo auditado

Leitura de repositórios da organização `Napse-Digital`, com foco em `Naf-Sdk`, `napse-digital-desktop`, `napse-foundations`, `MedCortex`, `ClinicCortex` e referências cruzadas. A verificação foi remota/read-only. Não houve inspeção de worktrees locais, arquivos locais não commitados ou conteúdo privado fora do GitHub conectado.

## Divergências materiais encontradas

| Tema | Notion antigo | Evidência GitHub / estado observado | Tratamento aplicado nesta exportação |
|---|---|---|---|
| Fontes de verdade | Notion para produto/políticas, Linear para execução, Git para código | O Desktop SPEC/ADR e as decisões atuais definem Git como autoridade para registros versionáveis; o usuário determinou GitHub como autoridade | Marcar as instruções Notion/Linear como supersedidas; não migrar nem usar Linear |
| NOF | Um dos hubs operacionais; ainda declara Notion/Linear como registro externo | NOF é metodologia; NAF é runtime; GitHub é a autoridade operacional atual | Preservar princípios, corrigir hierarquia |
| NAF Skills | Especificação de junho classifica skills como parciais/futuras | F4.1 e F4.2 estão integradas; registry, contratos, invoker e seis skills existem | Atualizar status na especificação técnica reconciliada |
| Workflow compiler | NAF spec de junho o deixa para etapa futura | PR #14 mergeada em 2026-12-06; WorkflowCompiler presente; CI verde | Marcar como implementado |
| RetrievalConfig | Não existia na especificação antiga | PR #13 mergeada em 2026-12-03; config tipada e bindings injetados | Marcar como implementado |
| MCP | Notion/PRD por vezes descrevem servidor operacional | Código atual em `apps/mcp` contém descritores e paridade de operation IDs; `server.py` ainda não liga SDK/transportes reais | Manter como parcial, não servidor pronto |
| Auth | A documentação oscila entre GoTrue, auth própria e API keys próprias | Não há evidência de autenticação ponta a ponta na FastAPI atual; RLS existe no storage | Marcar auth de aplicação como não implementada |
| LLM/OpenRouter | Descreve OpenRouter e model-routing como arquitetura alvo | Não foi encontrada integração de inferência geral no core; embeddings HTTP não são router LLM | Não apresentar OpenRouter/router geral como implementado |
| Langfuse | Notion o chama de observabilidade oficial e pressupõe integração | Compose tem serviços Langfuse; `TraceProvider` usa Noop e LangSmith opt-in; adapter Langfuse não encontrado | Marcar integração Langfuse como não comprovada |
| CortexOS | Diagramas antigos colocam engines Cortex em camadas atuais | A arquitetura reconciliada do Notion já os reclassifica como futuro; NAF repo mantém CortexOS fora do repo | Manter como futuro e não usar engines Cortex para descrever estado atual |
| ClinicCortex | Já foi vertical e depois camada interna | Notion posterior retira papel comercial; repositório GitHub é quase vazio | Retirar do portfólio ativo; preservar como histórico/arquivo, sem apagar repo |
| MedCortex | É vertical vendável prioritária, com preços e roadmap hipotéticos | Repositório contém código e PRs ativos; não foi feito audit completo de readiness funcional aqui | Preservar como produto em avaliação; não assumir preço ou prontidão |
| Napse Digital Desktop | Notion descreve control plane planejado | Repo separado documenta Desktop; NAF monorepo também contém `apps/desktop` | Preservar ambos até decisão sobre autoridade física/duplicação |
| Estratégia comercial | Notion antigo descreve serviços e produto Cortex; oferta Studio com preços hipotéticos | `napse-foundations#1` é draft com Managed Business Capabilities e Lead Conversion & Recovery DESIGNED, não VALIDATED | Usar como proposta de trabalho, não decisão aprovada |

## NAF — estado corrigido

- F4.1: quatro tasks integradas (PRs #3–#6).
- F4.2: seis skills integradas (PRs #7–#12).
- F4.3 Task 3.1: RetrievalConfig integrada (PR #13, 2026-12-03).
- F4.3 Task 3.2: WorkflowCompiler integrado (PR #14, 2026-12-06).
- CI do commit de referência `fe3ae8d` passou em lint/typecheck/unit, contrato REST↔MCP e integração Docker Compose (run `47707989703`).
- F4.4 e F4.5 ainda aparecem planejadas no snapshot de progresso.
- PR #17 é draft e não deve ser tratada como intake operacional completo.
- PR #21 é draft de pesquisa/planejamento; Deep Agents não foi adotado no runtime.
- MCP real, auth/API key, router LLM geral e tracing Langfuse ativo permanecem lacunas.

## Foundations — documentos e propostas

O repositório `napse-foundations` já tem a fundação institucional atual em `main`. Foram identificadas PRs não mergeadas:

| PR | Conteúdo | Status/limite |
|---|---|---|
| #1 | Managed Business Capabilities, Lead Conversion & Recovery, ICP, unit economics, distribuição e prontidão | Open em draft; Capability Spec v0.1 está DESIGNED, não VALIDATED |
| #3 | Creative Engine e estúdio vetorial offline | Open, não draft, sem merge; ainda é proposta fora de main |
| #4 | Client Experience Engineering e gates | Fechada em 2026-12-03 sem merge; não incorporar como política aprovada |
| #10 | Documentação/ativos offline do Creative Engine | Mergeada em 2026-12-06 (`c44f888`); parte do material Creative Engine já entrou em main |

Essas propostas não foram copiadas para os documentos vigentes como decisões aprovadas. Podem ser adotadas após revisão/merge explícito.

## Modelo operacional a preservar

A Napse deve construir capacidades empresariais com processo delimitado, dono, KPI, baseline, regras, permissões, SLA, custos, tratamento de exceções, evidência e critérios de aceite. A generalização deve vir de repetição e prova de reuso, não de tentar construir uma plataforma universal antecipadamente.

Saúde permanece mercado inicial de validação em materiais recentes, mas não limita a tese generalista por capacidade. Qualquer oferta, preço, métrica, integração ou claim sem validação deve ser rotulado como hipótese.

## Nenhuma exclusão destrutiva

“Descartado” nesta reconciliação significa retirado do uso operacional atual, reclassificado como histórico ou rejeitado como premissa vigente. Não significa arquivo apagado. Os snapshots brutos mantêm o texto original para rastreabilidade.


## Atualização adicional de estado de repositórios

O inventário de `MedCortex`, `ClinicCortex`, `landing-page`, `napse-digital-desktop`, `Naf-Sdk` e `napse-foundations`, incluindo branches, PRs e limitações, foi separado em [`REPOSITORY-STATUS-2026-12-08.md`](./REPOSITORY-STATUS-2026-12-08.md). O manifesto de páginas e bases capturadas está em [`../EXPORT-MANIFEST-2026-12-08.md`](../EXPORT-MANIFEST-2026-12-08.md).
