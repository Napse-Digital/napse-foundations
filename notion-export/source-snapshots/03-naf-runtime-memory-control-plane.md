# Exportação bruta — NAF, runtime, memória, agentes e control plane

- Captura: 2026-12-08
- Fonte: Notion Site friendly-scarer-f57
- Inclui a página enviada diretamente pelo usuário: NAF SDK — Especificação Técnica
- Texto de origem preservado sem alterações; a reconciliação atual fica em documentos separados



# NAF SDK — Hub

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37368944b1d1801c8a73d0a8606add6a as of 2026-07-23T21:45:31.823Z:
<page url="https://app.notion.com/p/37368944b1d1801c8a73d0a8606add6a" icon="icons/code_gray">
<ancestor-path>
<parent-page url="https://app.notion.com/p/37d68944b1d18171aa07ccf0761ea895" title="04 · Sistemas & Infraestrutura"/>
<ancestor-2-page url="https://app.notion.com/p/37068944b1d180579907fd0aaafce04c" title="Napse Digital"/>
</ancestor-path>
<properties>
{"title":"NAF SDK"}
</properties>
<iconMetadata>{"type":"icon","icon":{"name":"code","color":"gray"}}</iconMetadata>
<content>
# O que é

O <b>NAF (Napse Agent Framework)</b> é o kernel de agentes da Napse: contratos canônicos, runtime LangGraph, memória governada (NAF Memory), roteamento de modelos por custo e superfícies API/MCP/CLI. É infra interna com contratos public-ready; o CortexOS e as verticais serão extraídos dele depois do gate (CI/CD completo + deploy + evals).

<b>Tese de negócio:</b> operar a Napse e construir produtos com agentes a custo marginal mínimo — modelos baratos por default, caros só em alto valor cognitivo, e cada capacidade nova vira infraestrutura reutilizável. Recorrência por cobrir operações ponta a ponta, não por lock-in.

<b>Estado (2026-06-09, pós-auditoria):</b> o subsistema real é a memória; o primeiro agente LLM real (knowledge-qa) é o marco M4 do plano de 60 dias. Plano vivo: <b>PRD</b> abaixo. Nomes: usar só <b>NAF</b> (interno) e <b>Napse</b> (UI); glossário canônico na <b>Especificação Técnica</b>.

## Documentos canônicos

<database url="https://app.notion.com/p/37368944b1d1812398c8c0793a3a8990" data-source-url="collection://37368944-b1d1-81f1-a825-000bc5d696db" inline="true" icon="👥">
Times
</database>

## Agentes

Todo agente declara objetivo, <code>task_class</code> (custo), workflow, tools, memória, policies e <b>eval que pode reprovar</b>. Exemplos concretos:

## Histórico e lanes (referência; estado vivo fica no Linear e em <code>.napse/progress.md</code>)

<page url="https://app.notion.com/p/37c68944b1d181cb89c6ce04f7a41793">
Modelo de Memória do NAF
</page>

<database url="https://app.notion.com/p/3165287e435544b58bd04e5c89ddd92f" data-source-url="collection://3bdc6200-3230-4a22-8d1e-ddf6cf2bc366" inline="false">
Roadmap NAF — Calendário
</database>

<page url="https://app.notion.com/p/37568944b1d18174b66ed8f31c92f4a1">
Relatório — Harness, NAF CLI e Frontend
</page>

<page url="https://app.notion.com/p/37768944b1d181faadf3d83046964f31">
Napse — Design System (Frontend Control Plane)
</page>

<page url="https://app.notion.com/p/3a668944b1d181b08889df8702972f3d">
Protocolo Operacional do NAF — CLI, API, Web e Agentes Locais
</page>
</content>
</page>

---


# NAF SDK — PRD

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37568944b1d1813d9a9eda43ce181a3a as of 2026-06-26T00:43:52.724Z:
<page url="https://app.notion.com/p/37568944b1d1813d9a9eda43ce181a3a">
<ancestor-path></ancestor-path>
<properties>
{"title":"NAF SDK — PRD"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
> PRD canônico do <b>NAF</b> (Napse Agent Framework). Reescrito em 2026-06-09 a partir da auditoria completa do repositório. Substitui a versão anterior, que descrevia como entregue o que era plano. Par técnico: <b>NAF — Especificação Técnica</b> (página irmã).

## 1. Visão de negócio

O NAF existe para que a Napse <b>opere a si mesma e construa produtos com agentes a custo marginal mínimo</b>:

- <b>Automações rodam em modelos baratos por default</b>; modelos caros são reservados a tarefas de alto valor cognitivo, por decisão explícita de roteamento com teto de custo.
- <b>Cada capacidade nova vira infraestrutura reutilizável</b> (memória, contratos, runtime, conectores) — nunca um fluxo descartável.
- <b>Primeiro cliente: a própria Napse</b> (dogfooding). Produto futuro: <b>CortexOS</b> (kernel extraído do NAF) e verticais (<b>MedCortex</b> primeiro; depois Vet/Psic/Fisio/Nutri).
- <b>Recorrência vem de cobrir operações críticas ponta a ponta</b>, não de lock-in artificial.

O NAF <b>não</b> compete com Notion, Linear, Calendar ou Drive — esses continuam sendo sistemas de registro, conectados por MCP.

## 2. Estado real (2026-06-09 — auditoria do repositório)

O que <b>existe e funciona</b>: contratos Pydantic canônicos; NAF Memory (Postgres source of truth + RLS, busca híbrida, adapters Redis/Qdrant/Neo4j com fallback); 6 padrões LangGraph determinísticos; Coordinator build-time (roteia Codex/Claude, sem LLM); CI com lint/types/unit/contrato/compose; CLI de inspeção.

O que <b>não existe ainda</b> (apesar de descrito como pronto em versões anteriores): <b>nenhuma chamada de LLM</b>, <b>nenhuma autenticação</b>, <b>nenhum endpoint de escrita</b>, servidor MCP real (só descritores), evals executáveis (manifests fixture marcados PASSING eram ficção — corrigido), observabilidade ligada (Langfuse no compose, zero traces), entidades Agent/Session/Message/Workflow persistidas, frontend conectado à API (todas as telas usam mocks).

<b>Princípio adotado a partir desta revisão: nenhuma camada nova sobre camada que ainda é cenografia.</b> Mock é rotulado como mock; eval que não pode reprovar não é eval.

## 3. Requisitos do MVP (revisados)

<b>Funcionais:</b> 1 agente LLM ponta a ponta com memória e citações (knowledge-qa) · roteamento de modelo por custo · Sessions+Messages persistidos · auth por API key + Workspace com RLS total · servidor MCP real (inbound) · busca de memória · eventos de auditoria persistidos.

<b>Não-funcionais:</b> evals executáveis com baseline (CI capaz de reprovar) · traces com custo por execução no Langfuse · multi-tenant comprovado por teste · contratos REST↔MCP derivados (gate já existe) · self-host Docker.

<b>Cortes explícitos do MVP</b> (planejados, não implementados agora): conectores de canal (WhatsApp/Evolution), pagamentos (Asaas/Stripe), Firecrawl/benchmark, Google Calendar/Drive, SchedulerSkill, builder low-code, qualquer código de CortexOS/verticais, novas telas de frontend.

## 4. Plano operativo — 60 dias (substitui o faseamento F0–F8 como plano vivo)

O faseamento F0–F8 permanece como <b>mapa de longo prazo</b>, mas o plano operativo é por marcos verificáveis:

| Marco | Entrega verificável | Linear |
| --- | --- | --- |
| <b>M1 — Baseline honesto</b> (D+7) | Fixtures rotuladas como demo; evals fake removidos; stores opcionais opt-in; Langfuse atrás de profile | nova issue |
| <b>M2 — LLM + roteamento</b> (D+14) | Primeira chamada real via OpenRouter; <code>model-routing.yaml</code> com teto de custo | nova issue |
| <b>M3 — Observabilidade viva</b> (D+21) | Trace com custo no Langfuse; tabela <code>naf_events</code> | nova issue |
| <b>M4 — Agente real</b> (D+30) | knowledge-qa responde com citações; POST de execução; Sessions/Messages persistidos | NAPSE-15 |
| <b>M5 — Evals que reprovam</b> (D+42) | Runner + 15–25 casos + baseline; job no CI | NAPSE-30 (reescopo) |
| <b>M6 — Auth + tenancy</b> (D+56) | API key + Workspace; RLS em todas as tabelas; teste de isolamento no CI | NAPSE-10, NAPSE-11 |
| <b>M7 — MCP real + frontend conectado</b> (D+60) | FastMCP servindo as tools; telas Memory/Logs com dados reais | NAPSE-29, NAPSE-34 |

Critério de sucesso único do período: <b>"existe um agente que chama um modelo, usa a memória, aparece no Langfuse e passa num eval que poderia reprovar."</b>

## 5. Pós-60 dias (mapa, não compromisso)

Workflow runner com LLM (NAPSE-26) → contratos completos <code>/v1/*</code> com escrita (NAPSE-27) → ToolingSkill outbound (NAPSE-31) → primeiro conector real (Notion, NAPSE-33) → agente de gestão do conhecimento completo (NAPSE-28) → <b>gate de extração do CortexOS</b> (CI/CD completo + deploy + evals) → MedCortex.

## 6. Governança do plano

- Decisões ficam nos <b>comentários</b> das issues Linear; description é o escopo vivo.
- Toda mudança de prompt, tools, modelo ou memória invalida o eval anterior do agente afetado.
- Revisão da stack de dados (manter ou desligar Qdrant/Neo4j do default) acontece em D+56 com dados de uso reais, registrada como ADR — ver Especificação Técnica §Stack.

## 7. Referências

<b>NAF — Especificação Técnica</b> (página irmã) · <b>NOF</b> (metodologia) · Linear: projeto <code>NAF SDK — MVP</code> · diagnóstico completo e roadmap detalhado na pasta de trabalho (<code>diagnostico-naf-sdk.md</code>, <code>roadmap-60-dias.md</code>).
</content>
</page>

---


# NAF SDK — Especificação Técnica

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37568944b1d181508b25f774ccf7918a as of 2026-06-12T22:10:37.783Z:
<page url="https://app.notion.com/p/37568944b1d181508b25f774ccf7918a" icon="🧩">
<ancestor-path></ancestor-path>
<properties>
{"title":"NAF SDK — Especificação Técnica"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧩"}</iconMetadata>
<content>
> Especificação técnica canônica do <b>NAF</b> (Napse Agent Framework). Reescrita em 2026-06-09 após auditoria do repositório: separa explicitamente <b>o que existe</b> de <b>o que é alvo</b>, unifica nomenclatura e registra as trocas de stack propostas. Par de produto: <b>NAF — PRD</b> (página irmã).

## 1. O que é

O <b>NAF</b> é o framework fundacional de criação e orquestração de agentes da Napse — runtime LangGraph, memória governada, contratos canônicos e roteamento de modelos por custo. É <b>infra interna</b> com contratos public-ready. Tudo que tem IA na Napse roda sobre ele: agentes internos (dogfooding), Napse Agents e, no futuro, o CortexOS e suas verticais.

```javascript
NAF (kernel — este repositório)
 ├── Agentes internos da Napse (dogfooding — começa pelo knowledge-qa)
 ├── Napse Agents (produto + interno)
 └── CortexOS (extração futura do kernel; gate: CI/CD + deploy + evals)
        └── Verticais: MedCortex · VetCortex · PsicCortex · FisioCortex · NutriCortex
```

## 2. Glossário canônico (única fonte de nomes — corrige redundâncias)

| Termo | Definição | Substitui / observação |
| --- | --- | --- |
| <b>NAF</b> | O kernel: contratos, runtime, memória, API, MCP, CLI, worker | "NAF SDK" e "NAF Kernel" — usar só <b>NAF</b>; na UI, sempre "Napse" |
| <b>NAF Runtime</b> | Executor LangGraph determinístico + provider LLM | Nunca "Cortex Runtime" no kernel |
| <b>NAF Memory</b> | Memória governada: Postgres (source of truth) + adapters opcionais | — |
| <b>Kernel Services</b> | Context · Memory · Search · Tooling · Audit · Policy (unidades runtime) | <b>Substitui "SDK skills"</b> — "skill" tinha 3 sentidos |
| <b>Core Skills</b> | Comandos build-time (<code>/grill-me</code>, <code>/tdd</code>, <code>/state-sync</code>…) | Substitui "Napse Core skills" |
| <b>Napse Core</b> | Camada de processo build-time (harness, missões, evals, state-sync) | Status real: esqueleto (<code>roles.py</code>) |
| <b>Coordinator</b> | Grafo build-time que entende missão e roteia Codex/Claude | Unifica "Napse Core Coordinator" e "Coding Coordinator" |
| <b>Graphify</b> | Repo/missão → grafo de contexto e impacto | — |
| <b>NOF</b> | Metodologia operacional (especifica; não executa) | Página própria, materializada em 2026-06-09 |
| <b>CortexOS</b> | Produto futuro extraído do NAF | <code>AgentCortex/MemoryCortex/FlowCortex/ContextCortex/InsightCortex/GovernanceCortex</code> <b>reservados</b> a ele |
| <b>Mortos</b> | <code>ClinicCortex</code> · "Cortex Studio" · "SDK skills" | Não usar em nenhum documento novo |

## 3. Princípios de desenho

1. Runtime <b>enxuto e determinístico</b>; diferenciação mora na camada operacional.
2. <b>Barato por default</b>: todo agente declara <code>task_class</code>; o roteador escolhe o modelo mais barato que resolve, com escalação explícita e teto de custo.
3. <b>Honestidade de estado</b>: fixture/demo nunca em superfície canônica sem rótulo; eval que não pode reprovar não é eval.
4. <b>Fundamento antes de superfície</b>: nenhuma tela/CLI/MCP novo sem backend real por trás.
5. Providers trocáveis (OpenRouter), adapters com fallback, contratos versionados.

## 4. Camadas e estado real

| Camada | Conteúdo | Estado (2026-06-09) |
| --- | --- | --- |
| Application | FastAPI <code>/v1/*</code>, auth | <b>Parcial</b>: só GET; sem auth (M6) |
| Adapter MCP | Servidor MCP (superfícies plataforma/interna) | <b>Descritores apenas</b>; binding FastMCP em M7 |
| Operational | Kernel Services, policies, workflows | <b>Parcial</b>: lógica existe em <code>memory/*</code>, não como services plugáveis |
| Runtime | LangGraph: 6 padrões + Coordinator | <b>Real</b>, porém sem LLM (M2) |
| Memory & Context | 4 stores + context pack governado + trust levels | <b>Real</b> (melhor subsistema); embeddings reais pendentes |
| Integration | OpenRouter (LLM) · MCP (tools) | <b>Inexistente</b> — M2 |
| Observability | TraceProvider → Langfuse | <b>Noop</b>; wiring em M3 |

## 5. Stack — vigente e trocas propostas (2026-06-09)

| Componente | Decisão vigente | Proposta de melhoria/troca | Racional |
| --- | --- | --- | --- |
| FastAPI, LangGraph (lib), Python 3.12 + uv, Docker | Manter | — | Funcionam; sem atrito |
| <b>LangGraph Server self-hosted</b> | Previsto | <b>Adiar indefinidamente</b> — usar a lib pura + FastAPI | Server adiciona ops sem ganho atual |
| <b>PostgreSQL</b> | Source of truth + RLS | Manter; <b>adotar pgvector</b> | Cobre semântica até escala real |
| <b>Qdrant</b> | Obrigatório desde o início (NAPSE-7) | <b>Rebaixar para opt-in por env</b> (<code>NAF_QDRANT_URL</code> vazio por default); revisar com dados em D+56 | Hoje indexa vetores de hashing — semântica fake; pgvector resolve o caso atual |
| <b>Neo4j</b> | Obrigatório desde o início | <b>Rebaixar para opt-in</b>; caso de uso atual (arestas episódio→módulo) cabe numa tabela SQL | Custo ops sem consulta de grafo real |
| <b>Redis</b> | Sessão/locks/fila | Manter; <b>fila via Redis Streams</b> (sem Celery/RabbitMQ) | Já está na stack; suficiente |
| <b>Embeddings</b> | Default determinístico (hashing) | <b>Endpoint real barato por default em dev/prod</b> (<code>NAF_EMBEDDINGS_URL</code>); determinístico só em testes | Hashing não é semântica |
| <b>Auth</b> | Divergência nas fontes: master prompt diz "auth própria"; esta spec dizia "GoTrue" (NAPSE-8) | <b>Resolver assim</b>: API keys próprias (hash) + Workspace agora; OIDC/provedor externo só se produto externo exigir | Auth multi-tenant caseira completa é sumidouro de tempo; API key é suficiente p/ interno |
| <b>Langfuse self-host</b> | Stack completa no compose (ClickHouse+MinIO+2 svcs) | <b>Profile opcional no compose</b>; considerar Langfuse Cloud no dev até existir dado sensível | 4 serviços para zero traces hoje |
| <b>MCP server</b> | Descritores sem SDK | <b>Adotar FastMCP (SDK Python oficial)</b> sobre os operation IDs existentes | Binding pequeno; derivação já pronta |
| <b>SQL no código</b> | SQL cru com f-string (table\_name interpolado) | <b>Migrar para SQLAlchemy Core + Alembic</b> (já são dependências) | Higiene/injeção; consistência com migrations |
| <b>CI gates</b> | <code>repository-map</code> manual + skill choreography | <b>Gerar mapa via </b><b><code>naf graphify</code></b><b> no CI</b>; remover gate manual | Atrito fixo sem valor |
| <b>Frontend Next 16</b> | Monorepo <code>apps/web</code> com landing de marketing | Manter app; <b>mover landing/marketing para fora do kernel</b> quando houver site | Marketing ≠ control plane ≠ kernel |
| <b>Compose dev</b> | Neo4j <code>AUTH=none</code>, senhas default | <b>Ligar auth + secrets por env mesmo em dev</b> | Higiene mínima p/ caminho healthtech |

## 6. Entidades núcleo (alvo) — status de persistência

| Entidade | Persistência alvo | Status |
| --- | --- | --- |
| MemoryItem | Postgres (+pgvector) + Redis + opcionais | ✅ migration <code>0002</code>, RLS <code>0003</code> |
| Event | Postgres | ⏳ M3 (<code>naf_events</code>) |
| Session, Message | Postgres + Redis | ⏳ M4 |
| Workspace, User, ApiKey | Postgres + RLS | ⏳ M6 |
| Agent, Workflow, Step, ToolCall, Skill→<b>KernelService</b> | Postgres | pós-60d (NAPSE-26/27) |

Memória em <b>dois planos</b>: System Memory (compartilhada, anonimizada) × Tenant Memory (PII/PHI, isolada por RLS). Cruzamento só via System Memory.

## 7. Roteamento de modelos (novo — conceito que faltava)

<code>model-routing.yaml</code> versionado no repo:

```yaml
task_classes:
  extraction_routine:   { default: "modelo-barato", escalation: null,        max_usd_per_run: 0.01 }
  qa_internal:          { default: "modelo-barato", escalation: "modelo-médio", max_usd_per_run: 0.05 }
  reasoning_high_value: { default: "modelo-médio",  escalation: "modelo-top",   max_usd_per_run: 0.50 }
```

Regras: escalação é decisão registrada (evento de auditoria); teto estoura → run falha com erro claro, nunca escala silenciosamente; custo por run vai para o trace (M3) e alimenta a revisão de stack de D+56.

## 8. Endpoints

<b>Reais hoje</b>: <code>GET /v1/status</code>, <code>/v1/memory/{search,context-packs,episodes,validation-reports}</code>, <code>/health</code>, <code>/ready</code> + leituras demo (rotuladas em M1).

<b>M4</b>: <code>POST /v1/agents/knowledge-qa/ask</code> (primeiro endpoint de execução). <b>M6</b>: auth em tudo. <b>Pós-60d</b>: CRUD completo de agents/sessions/workflows (NAPSE-27).

Regra mantida: nomes MCP derivam 1:1 dos operation IDs (gate <code>contract_rest_mcp</code> já ativo no CI).

## 9. Fronteiras

- <b>Runtime × Operacional</b>: muda a mecânica → runtime; muda significado/decisão de negócio → operacional.
- <b>NAF × Napse Core</b>: kernel não conhece Codex/Claude — <code>AgentScope</code> codex/claude sai do contrato público (M1) e vai para o Napse Core.
- <b>NAF × sistemas de registro</b>: Notion/Linear/Calendar/Drive ficam fora, conectados por MCP.
- <b>NAF × CortexOS</b>: nada de código de vertical/engine no kernel; extração só após o gate (CI/CD completo, deploy, evals).
- <b>Chavess</b>: upstream técnico do Harness, encapsulado pelo Napse Core; nomes internos não vazam. <i>(Adapter não materializado — NAPSE-30.)</i>

## 10. Deploy & operação

Compose mínimo default: <code>naf-api</code> + <code>postgres</code> + <code>redis</code>. Profiles: <code>vector</code> (qdrant), <code>graph</code> (neo4j), <code>observability</code> (langfuse). Migrations Alembic; secrets via env; smoke de integração no CI. Deploy VPS (Hostinger) documentado após M7.

## 11. Referências

<b>NAF — PRD</b> (plano vivo de 60 dias) · <b>NOF</b> (metodologia) · <b>Napse Core</b> (processo build-time) · ADRs 0006–0008 no repo · histórico de decisões desta página preservado no Git/Linear (os diários de sessão que viviam aqui foram removidos por redundância — o estado vivo fica em <code>.napse/progress.md</code> e nos comentários do Linear).
</content>
</page>

---


# Arquitetura Técnica

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37368944b1d1814ba2b0c939a8da4ec0 as of 2026-06-13T00:14:45.262Z:
<page url="https://app.notion.com/p/37368944b1d1814ba2b0c939a8da4ec0" icon="🧭">
<ancestor-path></ancestor-path>
<properties>
{"title":"Arquitetura Técnica"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧭"}</iconMetadata>
<content>
> ⚠️ <b>Reconciliação 2026-06-09 (pós-auditoria do repositório).</b> Esta página descreve a arquitetura-ALVO. O glossário canônico e o estado real por camada agora vivem na <b>NAF SDK — Especificação Técnica</b> (que prevalece em conflito). Correções vigentes: (1) usar só <b>NAF</b> — "NAF SDK"/"NAF Kernel" são o mesmo; (2) <b>"SDK skills" virou "Kernel Services"</b>; (3) a regra de ouro é <b>"NOF especifica · Coordinator decide · NAF Runtime executa"</b> — AgentCortex e demais engines <code>Cortex*</code> são CortexOS (futuro), não participam da operação atual; (4) camadas "Cortex Engines", "Kernel core services" (Scheduling/Contacts/Conversations/Billing) e "Vertical Packs" abaixo são <b>planejadas, sem código</b>; (5) stack de dados: Postgres+Redis no caminho default, Qdrant/Neo4j opt-in (proposta de revisão da NAPSE-7, decisão final em D+56 com dados); (6) auth: API keys próprias + Workspace primeiro — a menção a GoTrue abaixo está superada.

# Visão geral

A Napse opera em dois níveis. No <b>ecossistema</b> vivem os frameworks: o <b>NOF</b> (metodologia de operação) e o <b>NAF SDK</b> (a fundação técnica de criação e orquestração de agentes). No nível do <b>produto</b> vive o <b>CortexOS</b>: um cérebro operacional padrão, multi-tenant e adaptável por domínio (versão corporativa/B2B), <b>construído sobre o NAF SDK</b>. A adaptação atual é para clínicas; o mesmo CortexOS atende outras áreas via <i>vertical packs</i>.

> <b>CortexOS é um kernel com os engines dentro</b> — e isso convive com o NAF SDK ser a fundação. Os engines são as capacidades product-facing do CortexOS; o NAF SDK é o que está embaixo deles, fornecendo runtime, SDK skills e substrato. Uma coisa não anula a outra.

---

# Frameworks Napse (nível ecossistema)

| Framework | Responde por | Escopo |
| --- | --- | --- |
| <b>NOF</b> (Napse Operation Framework) | Metodologia de transformação de ideias em execução: conceito → especificação → construção → entrega. | Operação da empresa |
| <b>NAF SDK</b> (Napse Agent Framework) | Framework/SDK de criação e orquestração de agentes: runtime, camada operacional, SDK skills, contratos, API. Fundação técnica de tudo que tem IA. | Todo o ecossistema — agentes internos da Napse <b>e</b> produtos |

NOF é metodologia, não componente de software. O <b>NAF SDK</b> é a base sobre a qual o CortexOS, os Napse Agents e os agentes internos da empresa são construídos. Detalhe completo: ver página <b>NAF SDK — Especificação Técnica</b>.

---

# Camadas (de cima pra baixo)

Dependência em uma só direção: cada camada usa a de baixo.

| Camada | Conteúdo |
| --- | --- |
| <b>Experience Layer</b> | Frontend: design system, shell, telas, tematização por vertical |
| <b>Vertical Packs</b> | MedCortex, VetCortex, PsicCortex, NutriCortex |
| <b>Cortex Engines</b> (CortexOS) | AgentCortex, MemoryCortex, FlowCortex, ContextCortex, InsightCortex — capacidades product-facing, construídas <b>sobre o NAF SDK</b> |
| <b>Kernel core services</b> (CortexOS) | Tenancy & RBAC, Scheduling, Contacts, Conversations, Billing, Notifications |
| <b>NAF SDK</b> (fundação) | FastAPI (API), LangGraph (runtime de agentes), camada operacional, SDK skills (Memory/Context/Search/Tooling/Audit/Policy/Scheduler) |
| <b>Infrastructure & Data Plane</b> | PostgreSQL · Redis · Qdrant · Neo4j · storage · eventos — isolado por tenant |

<b>Transversais:</b> <code>GovernanceCortex</code> (governança e observabilidade) e o <b>Cortex SDK</b> — a camada de agentes do CortexOS, padrão de desenvolvimento de agentes da linha Cortex, construída sobre o NAF SDK.

---

# Responsabilidades por componente

| Componente | Camada | Responde por | Não responde por |
| --- | --- | --- | --- |
| <b>NAF SDK</b> | Fundação | Runtime (LangGraph), SDK skills, contratos/primitives, API (FastAPI), abstrações de execução | Regras de produto/domínio (CortexOS/verticais) |
| Tenancy & RBAC | Kernel | Isolamento multi-tenant, papéis, permissões | Autenticação (delegada ao GoTrue) |
| Scheduling | Kernel | Agenda, disponibilidade, recorrência | Regras clínicas específicas (vertical) |
| Contacts | Kernel | Entidade genérica de contato/cliente | Schema de domínio: paciente, tutor (vertical) |
| Conversations | Kernel | Canal de mensagens (WhatsApp/Evolution), notificações | Lógica conversacional do agente (AgentCortex) |
| Billing | Kernel | Planos, cobrança, recorrência, inadimplência | — |
| <b>AgentCortex</b> | Engine | Camada de agentes do CortexOS: instancia agentes, routing, seleção, decisão de handoff — aplica o NAF SDK | Definição do framework (NAF SDK); execução de baixo nível (runtime) |
| <b>MemoryCortex</b> | Engine | Tenant memory, system memory, embeddings, retrieval (sobre MemorySkill do NAF SDK) | Montagem de contexto por execução (ContextCortex) |
| <b>ContextCortex</b> | Engine | Montagem contextual, compressão, continuidade, state hydration | O que se persiste (MemoryCortex) |
| <b>FlowCortex</b> | Engine | Workflows, automações, pipelines, triggers, state machines | Substrato que executa (runtime do NAF SDK); decisão de agente (AgentCortex) |
| <b>InsightCortex</b> | Engine | Inteligência operacional: health score, benchmarking anonimizado, previsão, scoring | Telemetria crua (GovernanceCortex) |
| <b>GovernanceCortex</b> | Transversal | RBAC efetivo, LGPD, auditoria, evals de agente, custo, telemetria, health | Interpretação e recomendação (InsightCortex) |
| <b>Cortex SDK</b> | Transversal (produto) | Camada/padrão de agentes da linha Cortex, sobre o NAF SDK | O framework em si (NAF SDK) |
| <b>Vertical Packs</b> | Vertical | Schema de domínio, agentes especialistas, fluxos próprios, UX/branding | Qualquer primitiva genérica (kernel/SDK) |
| <b>Experience Layer</b> | Frontend | Design system, shell, telas, tematização | Lógica de negócio (kernel/engines) |

---

# Cadeia de orquestração de agentes

> <b>NAF SDK fornece · AgentCortex decide · runtime (LangGraph) executa.</b>

- <b>NAF SDK</b> — fornece o framework, os contratos e os padrões de agentes, mais o runtime. Nível ecossistema.
- <b>AgentCortex</b> — camada de agentes do CortexOS que aplica o NAF SDK e decide em runtime (routing, seleção, handoff).
- <b>Runtime (LangGraph, do NAF SDK)</b> — executa a decisão (sessões, estado, executor de grafo).

Handoff: o NAF SDK define o protocolo → AgentCortex decide quando → o runtime efetua a transição de sessão/estado.

---

# Memória — dois planos

Sobre os quatro datastores (Postgres + Redis + Qdrant + Neo4j):

| Plano | Conteúdo | Escopo |
| --- | --- | --- |
| <b>System Memory</b> | Templates de workflow, padrões anonimizados, inteligência do sistema | Compartilhado entre tenants |
| <b>Tenant Memory</b> | PII/PHI, histórico, conversas | Estritamente isolado por tenant |

Cruzamento entre tenants só ocorre via System Memory, com dado anonimizado.

---

# Stack

- <b>Backend / runtime:</b> FastAPI (API, endpoints, auth) + LangGraph (runtime de orquestração — Server self-hosted; Cloud opcional). · <b>Frontend:</b> Next.js.
- <b>Dados (cada um com função definida):</b> PostgreSQL (relacional/transacional, source of truth) · Redis (curto prazo: sessão, cache, rate limit, locks) · Qdrant (vetorial: embeddings, recuperação semântica) · Neo4j (grafo: relações, GraphRAG, contexto conectado).
- <b>Modelos:</b> OpenRouter (LLM trocável). · <b>Ferramentas externas:</b> MCP.
- <b>Mensageria:</b> Evolution API (WhatsApp).
- <b>Auth:</b> GoTrue self-hosted + RLS no Postgres (decisão NAPSE-8).
- <b>Observabilidade de IA:</b> Langfuse.
- <b>Deploy:</b> Docker, serviços desacoplados, self-host na VPS.

---

# Nomenclatura pendente

- <b>Camada de Fabrication</b> (builder low-code para compor workflows/agentes): nome a definir. <code>Cortex Studio</code> colide com <code>Napse Studio</code>. Candidatos: <code>Napse Fabric</code>, <code>CortexForge</code>.

## Decisão de fronteira — NAF Kernel e CortexOS paralelo (2026-06-07)

CortexOS é projeto paralelo construído sobre o <code>NAF Kernel</code>. Este repositório implementa o kernel/fundação: contratos, runtime, memória, worker, API, MCP, CLI, policies, evals e Napse Core.

Nomenclatura canônica neste repositório:

- <code>NAF Kernel</code> para a fundação.
- <code>NAF Runtime</code> para o executor LangGraph do kernel.
- <code>NAF Memory</code> para memória Postgres + Redis/local cache + Qdrant + Neo4j/graph.
- <code>Graphify</code> para o grafo de rep o/missão/impacto.
- <code>Napse Core Coordinator</code> para coordenação build-time Codex/Claude.

Nomenclatura reservada ao CortexOS/projeto paralelo:

- <code>AgentCortex</code>, <code>MemoryCortex</code>, <code>FlowCortex</code>, <code>ContextCortex</code> e demais engines product-facing.

Essa separação preserva o valor semântico: o kernel fornece capacidade genérica; o CortexOS decide produto e engines sobre essa base.
</content>
</page>

---


# Modelo de Memória do NAF

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d181cb89c6ce04f7a41793 as of 2026-06-12T22:10:28.594Z:
<page url="https://app.notion.com/p/37c68944b1d181cb89c6ce04f7a41793" icon="🧠">
<ancestor-path></ancestor-path>
<properties>
{"title":"Modelo de Memória do NAF"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧠"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Definir os 4 tipos de memória, seus gates e o loop de consolidação — o núcleo do NAF |
| <b>Escopo</b> | Tipos, stores, gates, consolidação. Não cobre retrieval técnico (código) |
| <b>Dono</b> | Eng + Fundador |
| <b>Status</b> | ativo |

## Definição

> <b>O NAF é o sistema de memória operacional e governança de execução da Napse:</b> captura a operação como eventos, consolida em memória governada de quatro tipos e controla como agentes leem, escrevem, gastam e agem sobre ela — com proveniência, evals, custo e aprovação humana como portas.

## Os 4 tipos

| Tipo | Pergunta que responde | Onde |
| --- | --- | --- |
| <b>Semântica</b> | o que sabemos? (trust + claim\_type) | Postgres + pgvector |
| <b>Episódica</b> | o que aconteceu? | Postgres (episodes) |
| <b>Procedimental</b> | como se faz? (playbooks, prompts, skills) | <b>Git</b>  • registro |
| <b>Analítica</b> | o que os números dizem? | <code>naf_events</code> → views |

Curto prazo (sessão/locks/fila): Redis. Qdrant/Neo4j: opt-in por env (revisão D+56).

## Regra de negócio (consolidação)

QUANDO ≥3 episódios similares SE padrão identificado ENTÃO gerar candidato semântico/procedimental com <code>trust=generated_candidate</code> EXCETO domínio clínico (sempre humano) REGISTRANDO <code>memory.promoted</code> após gate (humano ou eval).

## Gates duros

Quarentena nunca entra em contexto · opinião nunca autopromove a fato · vencido vira stale · tudo com proveniência · promoção exige evidência ≥3 + dono + eval.

## Eventos de entrada

<code>agent.run_completed</code> · <code>memory.written</code> · feedback humano · <code>eval.passed</code>.

## Limites · Aprovação · Métricas · Riscos

Não é data lake: memória sem consumidor declarado é custo. Promoção a <code>validated_decision</code>: A1; escrita em Tenant Memory de saúde: A0/A1 sempre. Métricas: itens promovidos/mês · groundedness no scorecard · % retrieval por memória validada · custo de memória por cliente. Riscos: contaminação (eval de não-contaminação) · inchaço (frescor/retenção).

## Dependências · Open questions

NAPSE-14 (planos system/tenant) · M3 (analítica). OQ: retenção por claim\_type; quando Neo4j volta (relações reais).
</content>
</page>

---


# Relatório Harness, NAF CLI e Frontend

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37568944b1d18174b66ed8f31c92f4a1 as of 2026-06-12T22:10:41.605Z:
<page url="https://app.notion.com/p/37568944b1d18174b66ed8f31c92f4a1" icon="📋">
<ancestor-path></ancestor-path>
<properties>
{"title":"Relatório — Harness, NAF CLI e Frontend"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"📋"}</iconMetadata>
<content>
Data: 2026-06-04

## Escopo

Este relatório consolida:

1. O papel do Chavess como engine/control plane upstream do Harness, encapsulado pelo adapter Napse Core.
2. A regra de eval obrigatório por agente.
3. As telas e comandos planejados da NAF CLI.
4. O mapa funcional de telas do frontend NAF SDK.

## Artefatos

- <code>docs/architecture/harness-chavess-audit.md</code>
- <code>docs/architecture/naf-cli-control-plane.md</code>
- <code>docs/architecture/naf-frontend-control-plane.md</code>

## Decisões

- <code>.napse/</code> é a única nomenclatura e contrato portátil exposto.
- Chavess é upstream técnico; seus nomes e contratos ficam encapsulados.
- Napse Core é dono do adapter e expõe o Harness via <code>naf-mcp:interna</code>.
- CLI e frontend usam os mesmos contratos canônicos e não orquestram em paralelo.
- Todo agente exige manifesto, casos, baseline e PASS antes de ativação/release.
- Toda sessão termina com cache checkpoint.

## Estado dos gates

- Ruff format: PASS.
- Ruff check: PASS.
- Pyright: PASS.
- Pytest/coverage: BLOCKED — 0 testes executáveis e cobertura 0%.
- Chavess upstream typecheck: PASS.
- Chavess upstream tests: PASS — 7 arquivos, 16 testes.

## Pendências

- Materializar adapter Chavess → Napse Core em NAPSE-30.
- Implementar NAF CLI após estabilização dos contratos em NAPSE-35.
- Refinar a identidade visual do frontend após o usuário fornecer referências.
- Implementar testes unitários e cobertura para fechar o gate local.
- Publicar este relatório no Notion após as ferramentas do plugin Notion serem carregadas em uma nova sessão.

## Ordem recomendada

1. Publicar este relatório no hub NAF SDK do Notion.
2. Sincronizar NAPSE-30, NAPSE-34 e NAPSE-35 no Linear.
3. Implementar testes mínimos para destravar pytest/coverage.
4. Reexecutar gates e criar o commit de checkpoint.
5. Iniciar F0 funcional apenas com estado externo/local reconciliado.
</content>
</page>

---


# Design System Control Plane

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37768944b1d181faadf3d83046964f31 as of 2026-06-12T22:10:41.605Z:
<page url="https://app.notion.com/p/37768944b1d181faadf3d83046964f31" icon="🎨">
<ancestor-path></ancestor-path>
<properties>
{"title":"Napse — Design System (Frontend Control Plane)"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🎨"}</iconMetadata>
<content>
> Fonte de design do control plane visual da Napse. Espelha <code>apps/web/DESIGN.md</code> no repositório. Linguagem de produto <b>Napse</b> — a nomenclatura interna do framework nunca aparece na UI.

> Atualizado em 2026-06-06 por Claude Code (lane frontend). Stack e telas refletem o que está mergeado em <code>main</code>.

## Estado atual (2026-06-06)

| Tela | Rota | Status |
| --- | --- | --- |
| Landing | <code>/</code> | ✅ construída (premium) |
| Login | <code>/login</code> | ✅ construída (split-screen) |
| Dashboard / Visão geral | <code>/dashboard</code> | ⏳ próxima |
| Agentes | <code>/agents</code> | ⏳ planejada |
| Agenda (FullCalendar) | <code>/agenda</code> | ⏳ planejada |
| Chat | <code>/chat</code> | ⏳ planejada |
| Integrações | <code>/integrations</code> | ⏳ planejada |
| Workflows (canvas) | <code>/workflows</code> | ⏳ planejada |
| Memória / Logs / Configurações | <code>/memory</code> <code>/logs</code> <code>/settings</code> | ⏳ planejadas |

Código em <code>apps/web/</code>, mergeado em <code>main</code> (<code>7c571f4 merge: claude frontend control plane</code>). Push para o remoto <b>bloqueado</b> (sem <code>origin</code> configurado nesta máquina) — atribuído ao próximo agente <code>F0-git-publication-unblock</code>.

## 1. Princípios

1. <b>Napse-facing.</b> A UI fala a linguagem do produto <b>Napse</b>; nomenclatura interna do framework fica em CLI/backend/docs.
2. <b>Control plane, não orquestrador.</b> O frontend observa, configura e opera sobre contratos de <code>apps/api</code>/<code>apps/mcp</code>. Sem lógica de orquestração paralela.
3. <b>Claro, denso e calmo.</b> Fundo quase branco, muito respiro, acento verde pontual.
4. <b>Estado sempre explícito.</b> Toda superfície com dados representa <code>loading/empty/ready/blocked/degraded/error/permission_denied</code>.
5. <b>Contract-first.</b> Mocks são tipados e rastreáveis aos contratos (<code>packages/core/src/naf_sdk/contracts/models.py</code>).

## 2. Marca

- <b>Wordmark:</b> <code>napse</code> em minúsculas, cinza-grafite, fonte arredondada.
- <b>Símbolo (mark):</b> trefoil de três lóbulos arredondados em verde-vidro com brilho; recriado como SVG (<code>components/brand/logo.tsx</code>) com gradiente <code>#6ee7b7 → #10b981 → #047857</code> e recorte central.
- <b>Agente:</b> astronauta de traje branco com trefoil verde no peito; usado em heros e destaques.
- <b>Não fazer:</b> distorcer o mark, agente sobre fundos escuros saturados, ou nomenclatura interna em copy visível.

## 3. Cores (tema claro primeiro)

### Primárias (emerald)

| Token | Hex | Uso |
| --- | --- | --- |
| <code>primary</code> | <code>#10B981</code> | CTAs, estados ativos, nós do grafo, métricas positivas |
| <code>primary-hover</code> | <code>#059669</code> | hover/pressed |
| <code>accent-mint</code> | <code>#6EE7B7</code> | brilho do mark, realces |
| <code>accent-soft</code> | <code>#D1FAE5</code> | chips de ícone, badges, highlights |

### Neutros

| Token | Hex | Uso |
| --- | --- | --- |
| <code>background</code> | <code>#F6F9F8</code> | fundo da app (branco com tom mint) |
| <code>card</code> | <code>#FFFFFF</code> | cards, painéis, sidebar |
| <code>foreground</code> | <code>#0F172A</code> | títulos (slate-900) |
| <code>muted-foreground</code> | <code>#64748B</code> | texto secundário |
| <code>border</code> | <code>#E6EDEA</code> | bordas suaves |
| <code>ring</code> | <code>#10B981</code> | foco de teclado |

### Semânticas

| Token | Hex | Uso |
| --- | --- | --- |
| <code>success</code> | <code>#10B981</code> | OK/PASS, tendência positiva |
| <code>warning</code> | <code>#F59E0B</code> | atenção/degraded |
| <code>danger</code> | <code>#EF4444</code> | erro/BLOCKED/falha de gate |
| <code>info</code> | <code>#0EA5E9</code> | informativo |

> Tendências de custo (ex. <code>-70%</code>) são <b>positivas</b> → exibidas em verde.

## 4. Tipografia

- <b>Fonte UI:</b> Inter via <code>next/font</code> (fallback system-ui). Mono: Geist Mono.
- Escala: Display 56px/700 · H1 28–32px/700 · H2 20–24px/600 · Card title 15–16px/600 · Body 15px/400 · Small 13px.
- Headlines podem ter a segunda linha em verde (gradiente de marca).

## 5. Forma, espaço e elevação

- Raios: base <code>0.875rem</code>; cards <code>rounded-2xl</code>; botões <code>rounded-xl</code>; pills <code>rounded-full</code>.
- Sombras suaves para cards; <code>shadow-pop</code> para popovers/dialogs.
- Grid base 4px; gutters de seção 24–32px; padding de card 20–24px.
- Chips de ícone: quadrado <code>rounded-xl</code>, fundo <code>accent-soft</code>, ícone verde.

## 6. Técnicas de design premium aplicadas

Técnicas adotadas para elevar a fidelidade às referências (documentadas em <code>globals.css</code>):

- <b>Gradiente de marca</b> (<code>.text-gradient-brand</code>) em palavras-chave de headlines.
- <b>Mesh + grão</b> (<code>.bg-mesh</code>, <code>.grain</code>): fundo com gradientes radiais suaves + textura de ruído SVG para profundidade.
- <b>Glow mint</b> (<code>.glow-mint</code>, <code>.btn-glow</code>): halo verde em CTAs e elementos de destaque.
- <b>Gradient border</b> (<code>.gradient-border</code> via máscara CSS): bordas com gradiente em cards de feature.
- <b>Glass / cartões vítreos</b>: superfícies translúcidas com <code>backdrop-blur</code> (header, AgentShowcase).
- <b>Motion sutil</b>: <code>.animate-float</code> (chips flutuantes do agente), <code>.reveal</code> (fade-up on-scroll via IntersectionObserver), shimmer. Tudo desativado em <code>prefers-reduced-motion</code>.
- <b>Node-graph motif</b> (<code>BrandOrbit</code>): mark central + satélites conectados por curvas SVG — assinatura visual recorrente.
- <b>Dot-grid</b> (<code>.bg-dotgrid</code>): textura pontilhada de fundo para seções técnicas.

## 7. Motivo recorrente: node-graph

Grafo de nós verdes conectados por curvas é a assinatura visual. Aparece em orquestração, fluxos, integrações e arquitetura de memória (<b>Postgres · Redis · Qdrant · Neo4j</b>). Implementado com <code>@xyflow/react</code>. Nós: card branco <code>rounded-xl</code>, ícone-chip verde, título+subtítulo; nó ativo com anel verde.

## 8. App shell (control plane)

- <b>Sidebar</b> branca: Visão geral · Agentes · Agenda · Chat · Orquestração · Fluxos · Memória · Integrações · Logs · Configurações. Item ativo: fundo <code>accent-soft</code> + texto/ícone verde + barra verde à esquerda. Logo no topo, perfil no rodapé.
- <b>Topbar:</b> título + chips de status/ambiente, busca, notificações, CTA verde.
- <b>Painel de contexto (direita, opcional):</b> detalhe do item selecionado (<code>Sheet</code>/coluna fixa).

## 9. Estados de UX (obrigatórios)

| Estado | Tratamento |
| --- | --- |
| <code>loading</code> | skeletons (não spinners isolados) |
| <code>empty</code> | <code>EmptyState</code>: ícone, frase, ação primária |
| <code>ready</code> | conteúdo normal |
| <code>blocked</code> | <code>BlockedState</code>: <b>causa + evidência + ação</b> (ex.: eval ausente) |
| <code>degraded</code> | banner âmbar não-bloqueante |
| <code>error</code> | mensagem + retry; nunca tela branca |
| <code>permission_denied</code> | explica o que falta e quem libera |

## 10. Acessibilidade

- Contraste AA mínimo; verde-texto usa <code>#059669</code>.
- Foco visível (ring verde) em todos os interativos.
- Navegação por teclado em menus/dialogs (Base UI garante a base).
- Ícones decorativos <code>aria-hidden</code>; ações com <code>aria-label</code>.

## 11. Stack (instalada — registrar como decisão)

| Camada | Tecnologia | Versão |
| --- | --- | --- |
| Framework | Next.js (App Router, Turbopack, <code>output: standalone</code>) | 16.2.7 |
| UI runtime | React / React DOM | 19.2.4 |
| Linguagem | TypeScript | 5.x |
| Estilo | Tailwind CSS (CSS-first <code>@theme inline</code>) | v4 |
| Componentes | shadcn/ui v4 sobre <b>@base-ui/react</b> (usa prop <code>render</code>, não Radix/<code>asChild</code>) | shadcn 4.10 / base-ui 1.5 |
| Grafos/canvas | @xyflow/react (React Flow) | 12.11 |
| Agenda | FullCalendar (core/daygrid/timegrid/interaction/react) | 6.1.20 |
| Ícones | lucide-react | 1.17 |
| Toasts | sonner | 2.0 |
| Gerenciador | pnpm |  |

> ⚠️ Next.js 16 e shadcn v4/Base UI trazem breaking changes vs. versões anteriores: Turbopack por padrão, <code>params</code>/<code>searchParams</code> assíncronos, <code>next lint</code> removido (usar <code>eslint</code>), componentes com prop <code>render</code> em vez de <code>asChild</code>.

<b>Deploy:</b> VPS Hostinger, via Docker Compose ou Kubernets. <code>output: "standalone"</code>. Template de variáveis do host em <code>infra/deploy/hostinger.env.example</code>.

## 12. Gates (verde em <code>main</code>)

<code>pnpm -C apps/web install --frozen-lockfile</code> · <code>pnpm -C apps/web lint</code> · <code>pnpm -C apps/web build</code> · <code>rg "NAF SDK" apps/web</code> (sem matches no frontend visível) — todos PASS no fechamento das branches em <code>main</code>.
</content>
</page>

---


# Protocolo NAF — Inicialização e comandos

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/3a668944b1d181579496e42b490b7c95 as of 2026-07-23T21:36:28.572Z:
<page url="https://app.notion.com/p/3a668944b1d181579496e42b490b7c95" icon="💻">
<ancestor-path></ancestor-path>
<properties>
{"title":"01 — Inicialização, servidores e comandos de terminal"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"💻"}</iconMetadata>
<content>
## Pré-requisitos

- Windows PowerShell;
- Python 3.12 gerenciado por <code>uv</code>;
- <code>uv</code> 0.11 ou superior;
- Node.js e pnpm para a plataforma web;
- dependências do monorepo instaladas;
- build web existente para o modo de produção.

A raiz agregadora é <code>C:\Users\User\Desktop\napse</code>. O monorepo canônico é <code>naf-sdk/</code>.

## Preparação inicial

A partir de <code>naf-sdk/</code>:

```powershell
.\.napse\init.ps1
```

Quando não for apropriado executar o script de inicialização, use <code>uv sync</code> somente após revisar o lockfile e confirmar que a instalação de dependências está autorizada.

## Listar o catálogo

A partir da raiz agregadora:

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents list --root naf-sdk
```

Saída esperada: IDs, status de contrato, estado do runtime, superfícies e disponibilidade individual dos provedores.

## Inspecionar um agente

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents show inventory_agent_v0 --root naf-sdk
```

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents show local_assistant_v0 --root naf-sdk
```

<code>show</code> retorna o contrato validado do manifesto. Ele não executa o entrypoint.

## Iniciar a API

```powershell
uv run --project naf-sdk --all-packages --frozen `
  uvicorn naf_api.app:create_app `
  --factory `
  --app-dir naf-sdk/apps/api/src `
  --host 127.0.0.1 `
  --port 8000
```

Endpoints operacionais:

- <code>GET http://127.0.0.1:8000/health</code> — saúde do processo;
- <code>GET http://127.0.0.1:8000/ready</code> — prontidão;
- <code>GET http://127.0.0.1:8000/v1/agents</code> — catálogo real;
- <code>GET http://127.0.0.1:8000/v1/demo/*</code> — fixtures explicitamente rotuladas, quando existentes.

## Iniciar a web em desenvolvimento

```powershell
pnpm.cmd --dir naf-sdk/apps/web dev
```

Acesse <code>http://127.0.0.1:3000/agents</code>.

## Build e execução web de produção

```powershell
pnpm.cmd --dir naf-sdk/apps/web build
```

```powershell
pnpm.cmd --dir naf-sdk/apps/web start --hostname 127.0.0.1 --port 3000
```

A web usa <code>NAF_API_URL</code> no lado servidor. O padrão é <code>http://127.0.0.1:8000</code>.

## Executar o Agente de Inventário

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents run inventory_agent_v0 `
  --catalog-root naf-sdk `
  --workspace-root . `
  --execution-id inventory-agent-manual `
  --max-depth 5 `
  --read-only
```

O inventário escreve somente em <code>.napse/</code>, não cria tarefas e não lê conteúdo de arquivos sensíveis.

## Executar o Assistente Local com LM Studio

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents run local_assistant_v0 `
  --catalog-root naf-sdk `
  --workspace-root . `
  --prompt "Resuma o contexto aprovado." `
  --provider lm_studio `
  --model google/gemma-4-e4b
```

## Executar o Assistente Local com Ollama

```powershell
uv run --project naf-sdk --all-packages --frozen `
  naf agents run local_assistant_v0 `
  --catalog-root naf-sdk `
  --workspace-root . `
  --prompt "Resuma o contexto aprovado." `
  --provider ollama `
  --model <modelo-local>
```

## Validação de desenvolvimento

Python:

```powershell
uv run --project naf-sdk --all-packages --frozen `
  ruff check naf-sdk/packages/core/src naf-sdk/packages/cli/src naf-sdk/apps/api/src
```

```powershell
uv run --project naf-sdk --all-packages --frozen `
  pytest naf-sdk/tests/unit/test_agent_catalog.py `
  naf-sdk/tests/unit/test_agente_inventario.py `
  naf-sdk/tests/unit/test_api_contract_routes.py `
  naf-sdk/tests/unit/test_cli.py -q
```

Web:

```powershell
pnpm.cmd --dir naf-sdk/apps/web lint
pnpm.cmd --dir naf-sdk/apps/web build
```

## Verificar processos e encerrar

```powershell
Get-NetTCPConnection -State Listen -LocalPort 8000,3000 |
  Select-Object LocalAddress,LocalPort,OwningProcess
```

Encerramento explícito:

```powershell
Stop-Process -Id <PID_DA_API>
Stop-Process -Id <PID_DA_WEB>
```

Nunca encerre um PID sem confirmar a porta e o processo correspondente.
</content>
</page>

---


# Protocolo NAF — Catálogo e agentes

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/3a668944b1d181469038fd90d472e695 as of 2026-07-23T21:36:28.636Z:
<page url="https://app.notion.com/p/3a668944b1d181469038fd90d472e695" icon="🤖">
<ancestor-path></ancestor-path>
<properties>
{"title":"02 — Catálogo único, agentes e plugins"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🤖"}</iconMetadata>
<content>
## Modelo operacional

O catálogo canônico fica no core e descobre <code>agents/*/agent.json</code>. As superfícies são apenas adaptadores:

```txt
agents/*/agent.json
        ↓
naf_sdk.agentes.catalogo
        ├── CLI: naf agents list/show/run
        ├── API: GET /v1/agents
        └── Web: /agents → API
```

## Modos de execução

### <code>deterministic</code>

Usado quando regras, inspeção, validação ou transformação podem ser feitas por código previsível. Não depende de LLM. O <code>inventory_agent_v0</code> usa esse modo.

### <code>local_model</code>

Usado quando a tarefa exige geração por um modelo local. O provedor e o modelo são escolhidos por execução. O <code>local_assistant_v0</code> usa esse modo.

## Superfícies

- <code>cli</code>: inspeção e execução headless pelo terminal;
- <code>api</code>: projeção REST do contrato canônico;
- <code>web</code>: visualização do catálogo por meio da API.

Um manifesto novo normalmente declara <code>cli</code>, <code>api</code> e <code>web</code>. Isso garante visibilidade, mas não concede permissão automática de execução.

## Manifesto mínimo

```json
{
  "schema_version": "0.1.0",
  "agent": {
    "id": "meu_agente_v0",
    "name": "Meu Agente v0",
    "description": "Missão delimitada.",
    "status": "active",
    "model_settings": {
      "provider": "deterministico",
      "model": "nenhum",
      "temperature": 0
    },
    "workflow_id": null,
    "tool_connector_ids": [],
    "eval_manifest_id": null
  },
  "entrypoint": "meu_pacote.agente:executar_plugin",
  "execution_mode": "deterministic",
  "surfaces": ["cli", "api", "web"],
  "capabilities": ["capacidade_explicita"],
  "runtime_commands": [],
  "runtime_healthcheck_url": null,
  "provider_options": [],
  "public_config": {}
}
```

## Campos essenciais

- <code>agent.id</code>: identificador técnico estável e único;
- <code>agent.name</code>: nome humano;
- <code>agent.description</code>: missão e limites;
- <code>agent.status</code>: estado de ciclo de vida do contrato;
- <code>entrypoint</code>: módulo e callable Python, separados por <code>:</code>;
- <code>execution_mode</code>: determinístico ou modelo local;
- <code>surfaces</code>: onde o agente deve aparecer;
- <code>capabilities</code>: capacidades declaradas, sem promessas implícitas;
- <code>runtime_commands</code>: comandos necessários quando aplicável;
- <code>runtime_healthcheck_url</code>: saúde de um runtime único legado;
- <code>provider_options</code>: perfis locais selecionáveis;
- <code>public_config</code>: configuração não sensível.

Credenciais nunca entram em <code>public_config</code>.

## Contrato do entrypoint

O callable recebe um mapping e devolve um objeto serializável como dicionário.

```py
def executar_plugin(entrada: Mapping[str, Any]) -> dict[str, Any]:
    ...
```

Listar o catálogo não importa esse módulo. A importação ocorre somente após <code>run</code> explícito.

## Como adicionar um agente

1. Definir missão, entradas, saídas e restrições.
2. Preferir núcleo determinístico quando possível.
3. Implementar o entrypoint dentro do pacote apropriado.
4. Criar <code>agents/<slug>/agent.json</code>.
5. Declarar as três superfícies quando o agente fizer parte da plataforma.
6. Executar <code>naf agents list</code> e <code>naf agents show</code>.
7. Adicionar testes de contrato e segurança.
8. Confirmar presença em <code>GET /v1/agents</code>.
9. Confirmar presença em <code>/agents</code>.
10. Criar eval manifest e baseline antes de ampliar autonomia.

## Plugins fora da pasta padrão

<code>NAF_AGENT_PLUGIN_PATHS</code> pode apontar para raízes adicionais, separadas pelo delimitador de paths do sistema operacional. O catálogo não deve seguir symlinks, junctions ou worktrees externos.

## Estados e prontidão

O estado do contrato (<code>active</code>, <code>blocked</code>, <code>paused</code>, <code>draft</code>, <code>archived</code>) não é igual à prontidão do runtime.

- contrato ativo + runtime pronto: pode ser executado após solicitação explícita;
- contrato ativo + runtime bloqueado: aparece nas superfícies, mas informa bloqueios;
- contrato bloqueado: não deve ser promovido apenas porque o runtime responde.

Para agentes com múltiplos provedores, o catálogo publica prontidão individual. O agente fica operacional quando ao menos um perfil permitido está disponível.

## Agentes atuais

### <code>inventory_agent_v0</code>

- determinístico;
- somente leitura;
- cria inventário, achados e recomendações;
- grava eventos e outputs em <code>.napse/</code>;
- não cria tarefas.

### <code>local_assistant_v0</code>

- modelo local;
- LM Studio e Ollama selecionáveis;
- protocolo OpenAI-compatible;
- endpoints restritos a loopback;
- sem fallback remoto automático;
- exige prompt e modelo válido.
</content>
</page>

---


# Protocolo NAF — Provedores locais

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/3a668944b1d1815b85d8f74b02603180 as of 2026-07-23T21:36:28.691Z:
<page url="https://app.notion.com/p/3a668944b1d1815b85d8f74b02603180" icon="🧠">
<ancestor-path></ancestor-path>
<properties>
{"title":"03 — Provedores e modelos locais"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧠"}</iconMetadata>
<content>
## Princípio

O agente não pertence ao provedor. LM Studio e Ollama são adapters substituíveis que implementam a mesma fronteira OpenAI-compatible. A identidade e a missão do agente permanecem estáveis quando o runtime muda.

## Perfis suportados

### LM Studio

- ID: <code>lm_studio</code>;
- chat: <code>http://127.0.0.1:1234/v1/chat/completions</code>;
- modelos: <code>http://127.0.0.1:1234/v1/models</code>;
- modelo padrão atual do manifesto: <code>google/gemma-4-e4b</code>;
- comando administrativo opcional: <code>lms</code>.

Inicialização típica:

```powershell
lms server start
```

Documentação: [https://lmstudio.ai/docs/developer/openai-compat](https://lmstudio.ai/docs/developer/openai-compat)

### Ollama

- ID: <code>ollama</code>;
- chat: <code>http://127.0.0.1:11434/v1/chat/completions</code>;
- modelos: <code>http://127.0.0.1:11434/v1/models</code>;
- modelo deve ser informado na execução quando não houver padrão aprovado;
- comando administrativo opcional: <code>ollama</code>.

Inicialização manual, quando o serviço não estiver ativo:

```powershell
ollama serve
```

Documentação: [https://docs.ollama.com/api/openai-compatibility](https://docs.ollama.com/api/openai-compatibility)

## Escolha por execução

```powershell
--provider lm_studio --model google/gemma-4-e4b
```

ou:

```powershell
--provider ollama --model <modelo-local>
```

A escolha não altera o manifesto nem cria uma nova identidade de agente.

## Como a prontidão é calculada

Cada perfil possui healthcheck próprio. O endpoint HTTP é a autoridade operacional. A ausência do comando administrativo no PATH não bloqueia um serviço que já esteja respondendo.

Bloqueios possíveis:

- <code>comando_local_ausente:<comando></code> quando o serviço também está indisponível;
- <code>servico_local_indisponivel</code>;
- <code>healthcheck_de_runtime_deve_usar_loopback</code>;
- <code>provedor_nao_suportado</code>;
- <code>provedor_bloqueado</code>;
- modelo obrigatório ausente.

## Segurança de endpoint

O adaptador aceita apenas <code>http</code> ou <code>https</code> cujo host seja:

- <code>127.0.0.1</code>;
- <code>localhost</code>;
- <code>::1</code>.

Endpoints LAN, públicos ou remotos são rejeitados neste corte. Não há tentativa de usar chaves ou de migrar silenciosamente para API paga.

## Configuração avançada do adaptador

Variáveis disponíveis para chamadas diretas ao adaptador:

- <code>NAF_LOCAL_PROVIDER</code>;
- <code>NAF_LOCAL_MODEL</code>;
- <code>NAF_LOCAL_ENDPOINT</code>;
- <code>NAF_LM_STUDIO_URL</code>;
- <code>NAF_LM_STUDIO_MODEL</code>;
- <code>NAF_OLLAMA_URL</code>;
- <code>NAF_OLLAMA_MODEL</code>.

Na CLI canônica, prefira sempre <code>--provider</code> e <code>--model</code>. Isso torna a execução auditável e evita depender de estado implícito do terminal.

## Temperatura

O manifesto define a temperatura padrão. A configuração deve ser baixa para tarefas operacionais previsíveis. Mudanças de temperatura precisam ser justificadas pelo tipo de tarefa e cobertas por evals.

## Regras de uso

- determinístico primeiro;
- modelos locais para tarefas não relacionadas a código quando a qualidade for suficiente;
- modelo remoto somente quando autorizado por política e pelo gate humano correspondente;
- nenhum fallback remoto automático;
- nenhum download ou instalação de modelo pelo agente;
- nenhum modelo é considerado aprovado apenas porque está instalado;
- evals e baseline precedem aumento de autonomia.

## Estado observado em 23 de julho de 2026

- perfil LM Studio: servidor indisponível;
- perfil Ollama: endpoint responsivo;
- Assistente Local: operacional por meio do Ollama;
- nenhuma inferência foi executada durante a verificação do servidor NAF.
</content>
</page>

---


# Protocolo NAF — Segurança e troubleshooting

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/3a668944b1d1810eae45d06461a98727 as of 2026-07-23T21:36:28.768Z:
<page url="https://app.notion.com/p/3a668944b1d1810eae45d06461a98727" icon="📚">
<ancestor-path></ancestor-path>
<properties>
{"title":"04 — Terminologia, segurança, rastreabilidade e troubleshooting"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"📚"}</iconMetadata>
<content>
## Terminologia canônica

### Napse

Organização e identidade apresentada na interface.

### NAF

Napse Agent Framework. Infraestrutura técnica canônica para contratos, catálogo, runtime, memória e superfícies de agentes. Em texto humano, preferir “NAF”; <code>naf-sdk</code> permanece como nome físico do repositório.

### NOF

Metodologia operacional. Define como o trabalho é governado; não é software.

### Napse Core

Núcleo operacional futuro. Não é sinônimo do pacote <code>naf_sdk</code> nem da pasta arquivada CortexOS.

### CortexOS

Camada conceitual futura de capacidades reutilizáveis. A pasta física <code>CortexOS/</code> na raiz é um experimento arquivado.

### Agente

Unidade de capacidade com missão, contrato, entrypoint, superfícies, limites e evals. Não é necessariamente um LLM.

### Plugin

Implementação descoberta por manifesto. O catálogo conhece metadados antes de importar código.

### Catálogo

Projeção validada de todos os manifestos autorizados. É a fonte compartilhada por CLI, API e web.

### Manifesto

Arquivo <code>agent.json</code> que declara identidade, modo, superfícies, capacidades, runtime e configuração pública.

### Runtime

Ambiente efetivo que permite executar um agente ou provedor.

### Provedor

Servidor ou adapter de inferência, como LM Studio ou Ollama. Não define a identidade do agente.

### Modelo

Modelo específico selecionado para uma execução. Não deve ser confundido com o provedor.

### Superfície

Janela de acesso ao mesmo sistema: CLI, API ou web.

### Headless

Execução sem dependência de interface gráfica.

### Eval

Avaliação que pode reprovar uma capacidade. Presença de código ou resposta do modelo não substitui eval.

### Gate humano

Aprovação explícita necessária antes de uma transição, mudança de escopo ou ação sensível.

### <code>.napse/</code>

Fonte operacional local e cache auditável: decisões, execuções, eventos, outputs, auditorias e contratos auxiliares.

## Modos de uso

### Observação

O agente lê metadados e produz evidências. Não altera produtos. Exemplo: inventário.

### Recomendação

O agente produz achados, alternativas e recomendações. Não cria tarefas nem executa mudanças.

### Execução supervisionada

Uma ação ocorre somente após solicitação e escopo explícitos. É o próximo contrato necessário para a web.

### Autonomia limitada

Estado futuro, permitido apenas para ações de baixo risco, reversíveis, avaliadas e limitadas por política.

## Segurança obrigatória

- nunca abrir arquivos sensíveis durante inventário;
- registrar somente caminhos e classificação provável;
- nunca imprimir, copiar ou resumir secrets;
- não seguir links, junctions ou worktrees externos;
- não executar scripts encontrados durante inspeção;
- não acessar rede durante inventário determinístico;
- aceitar provedores locais somente em loopback;
- não armazenar credenciais em manifestos ou <code>public_config</code>;
- não criar tarefas automaticamente;
- não modificar produtos congelados;
- registrar incerteza como dúvida ou necessidade de auditoria.

## Rastreabilidade

Execuções operacionais usam:

- <code>.napse/runs/<id>.json</code> — registro da execução;
- <code>.napse/events/<id>.jsonl</code> — log append-only de eventos;
- <code>.napse/outputs/</code> — resultados estruturados e humanos;
- <code>.napse/audits/</code> — relatórios de validação e riscos;
- <code>.napse/decisions/</code> — decisões arquiteturais e operacionais.

O <code>correlacao_id</code> liga eventos à execução. Timestamps usam ISO 8601. Rastreamento externo pode permanecer <code>null</code> enquanto não houver serviço autorizado.

## Troubleshooting

### A CLI não encontra o agente

1. Confirmar <code>agents/<slug>/agent.json</code>.
2. Validar JSON.
3. Confirmar ID único.
4. Confirmar <code>--root naf-sdk</code> ou <code>--catalog-root naf-sdk</code>.
5. Verificar diagnósticos de <code>naf agents list</code>.
6. Verificar symlink ou junction: esses caminhos são ignorados.

### O agente aparece na CLI, mas não na web

1. Consultar <code>GET /v1/agents</code>.
2. Confirmar <code>NAF_API_URL</code> da web.
3. Reiniciar o processo web após mudança de ambiente.
4. Confirmar que <code>/agents</code> não voltou a importar mocks.
5. Comparar IDs, não nomes de exibição.

### <code>local_assistant_v0</code> está bloqueado

1. Executar <code>naf agents list</code>.
2. Identificar o perfil bloqueado.
3. Confirmar o healthcheck do provedor.
4. Iniciar LM Studio ou Ollama fora do NAF.
5. Confirmar que o modelo está disponível.
6. Informar <code>--provider</code> e <code>--model</code> explicitamente.

### API não inicia

1. Confirmar Python e dependências.
2. Usar <code>naf_api.app:create_app --factory</code>.
3. Usar <code>--app-dir naf-sdk/apps/api/src</code> a partir da raiz agregadora.
4. Verificar se a porta 8000 está ocupada.
5. Consultar o erro do processo antes de reiniciar.

### Web não inicia

1. Confirmar <code>node_modules</code>.
2. Executar lint e build.
3. Confirmar a porta 3000.
4. Confirmar API saudável em 8000.
5. Verificar <code>NAF_API_URL</code>.

### A raiz aparece como repositório Git

A raiz agregadora não deve receber Git automaticamente. Confirme se <code>.git</code> é um artefato vazio criado por ferramenta antes de qualquer remoção. Nunca apague metadados Git de produtos ou repositórios internos.

## Gates antes de promover um agente

- manifesto válido;
- contrato e missão delimitados;
- mesmas identidade e superfícies em CLI, API e web;
- testes unitários e de segurança;
- eval manifest e baseline;
- outputs auditáveis;
- política de modelo e custo;
- aprovação humana;
- ausência de fallback remoto silencioso;
- rollback ou encerramento conhecido para ações com efeitos.
</content>
</page>

---


# Boas práticas para agentes de IA em produção

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37968944b1d1815cb6dfd47aeb6a3473 as of 2026-06-11T00:14:38.250Z:
<page url="https://app.notion.com/p/37968944b1d1815cb6dfd47aeb6a3473" icon="🧠">
<ancestor-path></ancestor-path>
<properties>
{"title":"Boas práticas para agentes de IA em produção — NAF SDK stack"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧠"}</iconMetadata>
<content>
> Relatório de fechamento da missão <b>F2 — NAF Memory production wiring</b> (Claude Code). Cada seção liga uma boa prática de produção ao ponto correspondente da stack do NAF SDK e ao que já está materializado no repositório.

## LangGraph (runtime)

- Grafos <b>determinísticos</b> com nós puros e estado tipado (<code>CodingAgentState</code> em <code>packages/core/.../runtime/coding_agent/graph.py</code>).
- <b>Checkpoints/idempotência</b>: artefatos por missão escritos em <code>.napse/context/*</code> e <code>.napse/memory/*</code> permitem retomar sem reexecutar tudo; episódios e validation reports são reprodutíveis.
- <b>HITL e retries</b>: isolar efeitos colaterais em nós dedicados; degradar com elegância (ex.: busca vetorial é best-effort e cai para relacional se o Qdrant falha).
- Manter o roteamento explícito (codex/claude/shared) e auditável.

## FastAPI (REST)

- <b>Contratos versionados</b> sob <code>/v1/*</code> e <b>operation IDs estáveis</b> (<code>search_memory</code>, <code>list_memory_*</code>) — fonte canônica de onde o MCP deriva.
- <code>/health</code> e <code>/ready</code> separados; readiness reflete dependências reais.
- Endpoints de leitura <b>não mutam estado</b> (validation reports são lidos de artefatos, nunca recalculados no GET).
- Injeção de dependências (<code>Depends</code>) torna os handlers testáveis com stores falsos.

## Postgres + RLS (source of truth)

- Postgres é a <b>fonte transacional</b> de <code>MemoryItem</code>, episódios, eventos e sessão (<code>PostgresMemoryStore</code>, migration <code>0002_memory_items</code>).
- <b>RLS / isolamento por tenant</b>: políticas por <code>tenant_id</code> para impedir vazamento cross-tenant; migrations versionadas e auditáveis.
- Índices por <code>tenant_id/repo_id/kind/status</code> já criados; payload canônico em JSONB.
- Wiring por env (<code>NAF_DATABASE_URL</code>) com <b>fallback determinístico in-memory</b> para testes/bootstrap.

## Redis (estado efêmero)

- <b>TTL</b> em valores de sessão/contexto reduzido; <b>locks distribuídos</b> (SET NX PX + release verificando owner) para single-writer.
- Rate limit e fila leve quando necessário.
- <code>RedisSessionCache</code> com cliente injetável e fallback <code>InMemorySessionCache</code>.

## Qdrant (retrieval semântico)

- Collections por tenant; <b>filtros</b> por <code>tenant_id/status/trust/kind/agent_scope</code>.
- Postgres permanece autoritativo; Qdrant <b>augmenta</b> o retrieval relacional (merge com dedup por id).
- Tratar indisponibilidade sem quebrar o worker; embeddings reais ainda pendentes (próxima missão).

## Neo4j (relações / GraphRAG)

- Relações <b>explícitas</b> (MERGE) e <b>travessia limitada</b> (<code>max_neighbors</code>) para explainability e custo controlado.
- <code>Neo4jGraphMemoryAdapter</code> com driver injetável; fallback <code>InMemoryGraphMemoryAdapter</code>/Graphify.

## MCP (tools externas)

- <b>Nunca inventar nomes MCP</b>: as tools derivam 1:1 dos <code>operation_id</code> do <code>naf-api</code> (gate de paridade <code>test_mcp_tools_match_api_operation_ids</code>).
- Descoberta via descriptors com <code>input_schema</code>; credenciais seguras por tenant.
- Superfícies separadas (interna vs plataforma).

## OpenRouter (roteamento de modelos)

- Roteamento/fallback de provedores, controle de custo e limites; <code>ModelSettings</code> mantém o runtime agnóstico de provedor (default <code>openrouter/auto</code>).

## Langfuse (observabilidade de LLM)

- Traces, prompts, custo, latência, falhas e replay; serviço já previsto no compose local.
- Correlacionar trace ↔ missão ↔ episódio para auditoria.

## Segurança

- <b>Prompt injection</b>: <code>PromptInjectionDetector</code> quarentena memória <code>untrusted_external</code>; itens quarentenados não entram em context packs nem em codegen/decisão.
- <b>Tool permissions</b> e escopo por agente; segredos fora do git (<code>*.env.example</code> ignorado); PII/PHI isolada por tenant via RLS.

## Evals

- <b>Manifesto, casos, baseline e PASS</b> antes de ativar/liberar agente; smoke de retrieval/escopo/roteamento no grafo.
- Gate <code>evals-before-agent-activation</code> no catálogo da CLI.

## Operação

- Observabilidade, incidentes, rollback e runbooks; gates obrigatórios por sessão (ruff, ruff format, pyright, pytest, policy check, mission run).
- Cache gerado em <code>.napse/*</code> é <b>regenerável e gitignorado</b>, nunca checkpoint canônico.

## Memória

- Separar <b>memória ativa</b> de <b>histórico finalizado</b>: <code>validate_active_memory_cache</code> remove missões/tasks concluídas do retrieval e persiste o relatório; o histórico fica como resumo (episódios).
- Resumir progresso ao fim de cada sessão (checkpoint em <code>progress.md</code>/<code>sources.yaml</code>).

---

<i>Base reusada do Codex na F2: </i><i><code>MemoryItem</code></i><i>, </i><i><code>PostgresMemoryStore</code></i><i>, </i><i><code>QdrantMemoryStore</code></i><i>, migration </i><i><code>0002</code></i><i>, </i><i><code>policies</code></i><i>, </i><i><code>context_pack</code></i><i>. Slice do Claude (commit </i><i><code>4124be8</code></i><i>): factory env, composição multi-store, adapters Redis/Neo4j concretos, vector merge no grafo, e superfícies REST/MCP/CLI de leitura.</i>

<p />
</content>
</page>

---


# Missão NAF Memory production wiring

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37968944b1d181e494bad72ef3e51f04 as of 2026-06-12T22:10:41.605Z:
<page url="https://app.notion.com/p/37968944b1d181e494bad72ef3e51f04">
<ancestor-path></ancestor-path>
<properties>
{"title":"Missão Claude — NAF Memory production wiring"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
## Objetivo

Claude Code deve implementar a próxima slice de memória do NAF SDK como <code>NAF Memory production wiring</code>, não como fechamento de <code>MemoryCortex</code> ou <code>AgentCortex</code> dentro deste repositório.

## Recorte canônico

- Repo canônico: <code>C:/Users/Usuário/Desktop/naf sdk</code>.
- Worktree Claude: <code>C:/Users/Usuário/Desktop/napse/napse agents/naf-sdk-web</code>.
- Branch Claude: <code>claude/frontend-coding-agent-console</code>.
- Handoff local: <code>.napse/missions/handoffs/F2-claude-memory-system.md</code>.
- Context summary local: <code>.napse/context/context-summary-claude-memory-system.md</code>.

## Contratos e serviços

- <code>MemoryItem</code> e enums relacionados continuam sendo o contrato canônico.
- Postgres é source of truth por <code>PostgresMemoryStore</code> e migration <code>0002_memory_items</code>.
- Redis deve entrar como adapter concreto para sessão curta, cache, locks, rate limit e fila leve, mantendo fallback local.
- Qdrant já existe como adapter HTTP e deve ser ligado por config/env, mantendo fallback quando indisponível.
- Neo4j deve entrar como adapter concreto para relações, GraphRAG e contexto conectado, mantendo Graphify/local como fallback.
- REST/MCP/CLI devem derivar dos contratos canônicos; MCP não pode criar superfície paralela.

## Avaliação de ordem

A ordem é coerente apenas se esta entrega for tratada como avanço do NAF Kernel. NAPSE-14/15 pertencem ao projeto CortexOS Kernel e continuam Backlog; NAPSE-26/27/30 também seguem Backlog apesar de slices parciais em <code>main</code>. Claude deve declarar o recorte na própria task antes de codar.

## Relatório obrigatório ao finalizar

Ao terminar, Claude deve escrever no Notion um relatório chamado <code>Boas práticas para agentes de IA em produção — NAF SDK stack</code>, cobrindo LangGraph, FastAPI, Postgres/RLS, Redis, Qdrant, Neo4j, MCP, OpenRouter, Langfuse, segurança, evals, observabilidade, memória ativa versus histórico e operação em produção.

<page url="https://app.notion.com/p/37968944b1d1815cb6dfd47aeb6a3473">
Boas práticas para agentes de IA em produção — NAF SDK stack
</page>

## Status de entrega — Claude Code (2026-06-08, commit <code>4124be8</code>)

Slice <b>prioridades 1–4</b> entregue na branch <code>claude/frontend-coding-agent-console</code>:

- <b>Postgres + Qdrant por config/env</b>: <code>MemorySettings.from_env()</code> + <code>build_memory_store()</code> (core) e <code>build_memory_components()</code> (connectors), com fallback determinístico in-memory.
- <b>Redis concreto</b>: <code>RedisSessionCache</code> (TTL + lock distribuído).
- <b>Neo4j concreto</b>: <code>Neo4jGraphMemoryAdapter</code> (MERGE + travessia limitada).
- <b>Runtime/worker/CLI</b>: compõem memória a partir de <code>NAF_*</code>; grafo mescla retrieval semântico (Qdrant) e persiste validation reports.
- <b>REST/MCP/CLI</b>: <code>/v1/memory/{search,context-packs,episodes,validation-reports}</code> + descriptors MCP 1:1 + cascas CLI.

<b>Gates verdes</b>: ruff, ruff format, pyright (0 erros), pytest (112), <code>naf policy check</code>, <code>naf mission run</code>.

<b>Fora desta fatia (próximas missões)</b>: frontend read-only trocando mock por client real (lane Claude); embeddings reais para Qdrant, consumo profundo de Redis/Neo4j no worker, RLS/tenant no Postgres e smoke ao vivo via compose (lane Codex).

📄 Relatório: <b>Boas práticas para agentes de IA em produção — NAF SDK stack</b> (subpágina desta missão).

🔗 Linear: NAPSE-26 comentário <code>30a15ad6</code>, NAPSE-27 comentário <code>27c7c209</code>.
</content>
</page>

---


# Napse Control Plane — Progresso Codex + Claude

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37868944b1d181d9b476d29df9bc9705 as of 2026-06-12T22:10:41.605Z:
<page url="https://app.notion.com/p/37868944b1d181d9b476d29df9bc9705" icon="🗺️">
<ancestor-path></ancestor-path>
<properties>
{"title":"Napse — Control Plane: Progresso (Codex + Claude)"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🗺️"}</iconMetadata>
<content>
> Artefato vivo de state-sync das duas lanes, atualizado <b>ao final de cada tarefa</b>. Cada item é creditado ao autor (<b>Codex</b> = backend/contratos; <b>Claude Code</b> = frontend). Reflete o que está em <code>main</code> (GitHub: Napse-Digital/Naf-Sdk).

> Atualizado: 2026-06-07.

## Frontend — telas (Claude Code)

| Tela | Rota | Status |
| --- | --- | --- |
| Landing | <code>/</code> | ✅ em main |
| Login | <code>/login</code> | ✅ em main |
| Visão geral | <code>/dashboard</code> | ✅ em main |
| Agentes | <code>/agents</code> | ✅ em main |
| Agenda | <code>/agenda</code> | ✅ em main |
| Chat | <code>/chat</code> | ✅ em main |
| Integrações | <code>/integrations</code> | ✅ em main |
| Fluxos | <code>/workflows</code> | ✅ em main |
| Memória | <code>/memory</code> | ✅ em main |
| Logs / Auditoria | <code>/logs</code> | ✅ em main |
| Configurações | <code>/settings</code> | ✅ em main |

Stack: Next.js 16 (App Router) · React 19 · Tailwind v4 · shadcn/ui (Base UI) · @xyflow/react · FullCalendar. Linguagem Napse-facing (sem nome interno na UI). Deploy: VPS Hostinger.

## Backend — contratos & read models (Codex)

Entregue por <b>Codex</b> (creditado ao Codex):

| Read model / endpoint | operation\_id | Para |
| --- | --- | --- |
| Contratos canônicos (AgentSpec, WorkflowDefinition, EvalManifest, AgendaEvent, ToolConnector, Event, MemoryItem…) | — | base das telas |
| <code>GET /agents</code> | <code>list_agents</code> | /agents |
| <code>GET /evals/manifests</code> | <code>list_eval_manifests</code> | /agents (estado de eval) |
| <code>GET /agenda/events</code> | <code>list_agenda_events</code> | /agenda |
| <code>GET /connectors</code> | <code>list_tool_connectors</code> | /integrations |
| <code>GET /workflows/patterns</code> | <code>list_workflow_patterns</code> | /workflows |
| <code>GET /memory/backends</code> | <code>list_memory_backends</code> | /memory (arquitetura 4-stores) |
| Event/Audit read model | <code>list_events</code> | /logs (próxima) |
| Chat contracts (Message/ChatThread/ChatTurn) + <code>/v1/chat/*</code> | — | /chat (futuro client real) |
| CI gate de coreografia de skills (<code>check_skill_choreography.py</code>) | — | governança Codex↔Claude |
| Regras: worktree isolado por agente + higiene de cache auditada | — | governança |

Em andamento / próximas (Codex): <code>F0-control-plane-workflows-readmodel</code> (<code>GET /workflows</code>/<code>list_workflows</code>) · <code>F0-control-plane-memory-items</code> (<code>GET /memory/items</code>).

## Decisões de domínio

- <b>Canvas de workflows é pattern-driven</b> (Claude, via grill-with-docs): topologia derivada de <code>WorkflowPattern</code> (6 builders do runtime); arestas são render-only, nunca persistidas. ADR: <code>.napse/decisions/0001-workflows-canvas-pattern-driven.md</code>.
- <b>Memória = 4 stores</b> (Postgres/Redis/Qdrant/Neo4j), espelhando <code>list_memory_backends</code> do Codex.

## Processo (regras vigentes)

- Worktree isolado por agente (Codex e Claude nunca compartilham HEAD/índice).
- Higiene de cache auditada (nunca limpar <code>.napse/</code>, lockfiles, node\_modules, baselines sem auditoria).
- Fim de cada tarefa: checkpoint <code>.napse/</code> + <b>Notion + Linear</b> atualizados, creditando o autor; cruzamento Codex↔Claude com <code>handoff_to_peer</code> + <code>codex_next_mission</code>.
- Done = merge em <code>main</code> + push.

---

## Atualização 2026-06-07

<b>Frontend (Claude Code):</b> <code>/memory</code> e <code>/logs</code> agora <b>em main</b>. Telas restantes: <code>/settings</code> (última) + follow-up de wiring <code>/workflows</code> (mock → client real).

<b>Backend (Codex) — creditado ao Codex</b> (ele não tinha tools de Notion/Linear na sessão, sincronizado por Claude):

- <b><code>GET /v1/workflows</code></b> (<code>list_workflows</code>) — read model de <code>WorkflowDefinition</code> (mantém pattern-driven, sem edges). Entregue por <b>Codex</b>.
- <b><code>GET /v1/events</code></b> (<code>list_events</code>, filtros tipo/subject/limit) — consumido pela <code>/logs</code>. Entregue por <b>Codex</b>.
- <b><code>GET /memory/backends</code></b> (<code>list_memory_backends</code>) — consumido pela arquitetura 4-stores de <code>/memory</code>. Entregue por <b>Codex</b>.

<b>Próximas missões do par:</b>

- Codex: <code>F0-control-plane-events-pagination</code> (período + paginação em <code>/events</code>); pendentes <code>F0-control-plane-memory-items</code>, <code>F0-control-plane-workflow-runs-contract</code>.
- Claude: <code>F0-frontend-settings</code>; depois <code>F0-frontend-workflows-client</code> (recado do Codex).

---

## Atualização 2026-06-07 (settings — épico de páginas concluído)

<b>Frontend (Claude Code):</b> <code>/settings</code> (última tela) <b>em main</b>. Painel <b>read-only</b> do estado configurável (workspace, modelos, dados/observabilidade, conexões/MCP, acesso, políticas), com índice de seções fixo + scroll-spy. Bind real onde há read model (datastores, conectores, <code>/v1/status</code> sem <code>internal_name</code>, defaults de <code>ModelSettings</code>); o resto é projeção <code>pending</code>. Glossário aplicado: "tenant" → <b>Workspace</b>; <b>Ambiente</b> é eixo separado.

<b>Épico de páginas do frontend concluído</b> — 10 telas em main; resta apenas <code>/orchestration</code> como "em breve".

Decisões desta tarefa (grill-with-docs): <code>apps/web/CONTEXT.md</code> (glossário) + <code>.napse/decisions/0002-settings-control-plane-config.md</code> (ADR-0002 — <code>/settings</code> read-only sobre <code>ControlPlaneConfig</code> agregado).

<b>Backend (Codex) — creditado ao Codex:</b>

- <b>F2 Coding Coordinator</b> entregue e mergeado em <code>main</code> pelo <b>Codex</b>: grafo LangGraph local-first, <b>Graphify</b>, <b>memória semântica 4-stores</b> (Postgres/Qdrant + cache/grafo), context packs governados, CLI (<code>naf understand/graphify/memory/mission/eval/policy</code>), ADRs 0006–0008. (O Codex sincronizou as próprias páginas Notion/Linear nesta sessão.)

<b>Próximas missões do par:</b>

- <b>Codex:</b> <code>F0-control-plane-config-readmodel</code> — <code>GET /v1/config</code> = <code>ControlPlaneConfig</code> agregado (workspace, environment, model defaults, observability, retention, MCP surfaces), sem <code>internal_name</code> na resposta pública. Pendentes: <code>F0-control-plane-events-pagination</code>, <code>F0-control-plane-memory-items</code>, <code>F0-control-plane-workflow-runs-contract</code>.
- <b>Claude:</b> <code>F0-frontend-workflows-client</code> — mock <code>/workflows</code> → client real <code>GET /v1/workflows</code> (mantendo canvas pattern-driven).
</content>
</page>