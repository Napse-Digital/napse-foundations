# Exportação bruta — Estratégia, operação e governança

- Captura: 2026-12-08
- Fonte: Notion Site friendly-scarer-f57
- Conteúdo preservado conforme leitura; páginas inacessíveis ficam marcadas como erro, sem substituição por suposições



# Tese da Napse

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d181c9aad8effddceb9fe2 as of 2026-06-12T22:10:28.594Z:
<page url="https://app.notion.com/p/37c68944b1d181c9aad8effddceb9fe2" icon="🧭">
<ancestor-path></ancestor-path>
<properties>
{"title":"Tese da Napse"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧭"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Página-mãe: a tese da empresa em uma página, fonte de todo posicionamento |
| <b>Escopo</b> | Tese, mecanismo, sequência e critérios de avanço. Não cobre oferta/preço |
| <b>Dono</b> | Fundador |
| <b>Status</b> | ativo |

## A tese

<b>A Napse transforma operação em ativo.</b> Capturamos operação real como eventos; transformamos eventos em contexto; consolidamos contexto em memória governada; orquestramos agentes sobre essa memória com custo controlado e prestação de contas; aprendemos com feedback humano; o que repete vira skill; skill vira ativo; ativo vira produto.

> Em uma frase: <b>operamos processos com agentes que lembram, aprendem e prestam contas — e cada operação coberta torna a próxima mais barata.</b>

## O mecanismo (pipeline de promoção)

<code>operação → eventos → memória → skill → ativo → produto</code> — cada seta tem gate (evidência ≥3, dono, eval). Detalhe: página Mapa de Ativos e Pipeline de Promoção.

## A sequência

Studio (caixa+dados) → NAF interno (M1–M7) → Care (recorrência) → MedCortex (recorte operacional-comercial) → gate → CortexOS → próximas verticais.

## Regra de negócio

QUANDO surgir oportunidade nova SE ela não acelerar o pipeline acima ENTÃO recusar EXCETO decisão explícita do fundador REGISTRANDO em ADR/Linear.

## Eventos de entrada

<code>mission.done</code> · <code>offer.validated</code> · revisão trimestral.

## Requisitos de memória

Escreve: semântica (<code>claim_type=política</code>, dono=fundador). Lê: analítica (números que validam/refutam a tese).

## Limites · Aprovação · Métricas · Riscos

Não é pitch (ver Posicionamento) nem roadmap (ver Operating Model). Mudança de tese: só fundador (A0). Métricas: % receita recorrente · custo de implantação por cliente (deve cair) · skills promovidas/trimestre. Risco: tese linda sem números → revisão trimestral obrigatória com dados.

## Open questions

Quando a memória acumulada vira produto vendável por si (data asset)?
</content>
</page>

---


# Arquitetura da Empresa

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d180c893b5fa4a2c505f29 as of 2026-06-12T22:10:10.673Z:
<page url="https://app.notion.com/p/37168944b1d180c893b5fa4a2c505f29" icon="🏦">
<ancestor-path></ancestor-path>
<properties>
{"title":"Arquitetura da Empresa"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🏦"}</iconMetadata>
<content>
> ⚠️ <b>Reconciliação 2026-06-09.</b> Esta página é a visão macro ORIGINAL da empresa e contém nomenclatura morta: <b>ClinicCortex não existe mais</b> como camada de observabilidade (decisão NAPSE-5 — governança/observabilidade pertence ao futuro CortexOS; em operação interna chama-se apenas "auditoria & governança"). A "Cortex Intelligence Layer" inteira (AgentCortex, MemoryCortex, FlowCortex, InsightCortex, ContextCortex) é <b>produto futuro extraído do NAF</b> — nada disso existe como código hoje. A fundação real em construção é o <b>NAF</b> (ver hub NAF SDK → PRD e Especificação Técnica, que prevalecem em conflito). A "Multi-Agent Product Line" e a "Distribution Layer" permanecem como tese de longo prazo; nenhum agente de produto será criado antes do primeiro agente interno real com eval (M4–M5 do PRD).

<file source="notion-file-block://37368944-b1d1-803b-869a-c9025c9adb1a/7ad6f1e9-8671-47c0-bc39-345695150985?space_id=21168944-b1d1-8122-8a4d-0003e3ff9f30&name=Plano_De_Ao.pdf" />

# Visão Macro:

```txt
[ VISÃO ]
Estratégia e objetivos

↓
[ CONHECIMENTO ]
Documentação, contexto, memória, decisões

↓
[ OPERAÇÃO ]
Tarefas, execução, pipelines, projetos

↓
[ AUTOMAÇÃO ]
Agentes, workflows, integrações, triggers

↓
[ INFRAESTRUTURA ]
Código, banco de dados, APIs, serviços
```

---

# DESENHO TÉCNICO

## Arquitetura Operacional da Plataforma

> <i>uma infraestrutura operacional verticalizada com inteligência multiagente.</i>

```txt
Napse
├── Governance Layer
├── Cortex Intelligence Layer
├── Vertical Operations Layer
├── Multi-Agent Layer
├── Data & Memory Layer
├── Distribution Layer
└── Ecosystem Layer
```

A diferença aqui é:

- os produtos não são isolados
- os agentes não são isolados
- o conhecimento não é isolado

Tudo compartilha:

- memória
- protocolos
- contexto
- inteligência operacional

---

<toggle heading="h1">
1\. NAPSE — HOLDING OPERACIONAL

> <i>a camada estratégica e governadora do ecossistema.</i>

Ela controla:

- arquitetura
- governança
- inteligência
- distribuição
- expansão
- padronização

Ela NÃO é um produto, ela é a metaestrutura.
</toggle>

---

<toggle heading="h1">
2\. CORTEX — INTELLIGENCE LAYER

> <i>a linha central de inteligência operacional da Napse.</i>

Ela conecta:

- dados
- agentes
- memória
- workflows
- contexto
- automações
  # Estrutura da Cortex

  ```txt
  Cortex
  ├── ClinicCortex
  ├── AgentCortex
  ├── MemoryCortex
  ├── FlowCortex
  ├── InsightCortex
  └── ContextCortex
  ```

<toggle heading="h2">
2.1 ClinicCortex

## Torre de controle do ecossistema clínico

NÃO é o produto final.

Função:

- observabilidade
- monitoramento
- governança
- inteligência operacional
- telemetria
- qualidade operacional

## O que monitora

### Operação

- agendas
- ocupação
- cancelamentos
- recorrência
- produtividade
- fluxos

### Produto

- uso de funcionalidades
- comportamento dos usuários
- pontos de atrito
- churn risk

### Financeiro

- ticket
- retenção
- LTV
- inadimplência

### Governança

- conformidade operacional
- uso correto dos fluxos
- maturidade da clínica
</toggle>

<toggle heading="h2">
2.2 AgentCortex

## Sistema multiagente da Napse

Essa é uma das camadas mais importantes.

O AgentCortex:

- coordena agentes
- cria squads
- distribui tarefas
- controla contexto
- realiza handoffs
- mantém continuidade operacional

# Estrutura

```txt
AgentCortex
├── Orchestrator
├── Routing Engine
├── Context Manager
├── Agent Registry
├── Workflow Engine
├── Memory Access Layer
└── Evaluation Layer
```

# Tipos de agentes

<table header-row="true">
<colgroup>
<col width="353.5" />
<col width="353.5" />
</colgroup>
<tr>
<td>
Agente
</td>
<td>
Função
</td>
</tr>
<tr>
<td>
Operacionais
</td>
<td>
• suporte<br />• onboarding<br />• atendimento<br />• CRM
</td>
</tr>
<tr>
<td>
Cognitivos
</td>
<td>
• análise<br />• síntese<br />• planejamento<br />• reasoning
</td>
</tr>
<tr>
<td>
Especialistas
</td>
<td>
• psicologia<br />• médicina<br />• nutricionista<br />• veterinário<br />• fisioterapia
</td>
</tr>
<tr>
<td>
Supervisores
</td>
<td>
• auditoria<br />• validação<br />• qualidade<br />• compliance
</td>
</tr>
</table>

---

<toggle>
<b><span color="red">Exemplo</span></b>

```txt
Lead entra
↓
Agente comercial qualifica
↓
Agente onboarding configura clínica
↓
Agente operacional cria fluxos
↓
ClinicCortex monitora uso
↓
Agente analítico detecta gargalos
↓
Agente de sucesso atua
```
</toggle>
</toggle>

<toggle heading="h2">
2.3 MemoryCortex

## Sistema de memória operacional

Função:

- contexto persistente
- retenção de conhecimento
- RAG
- embeddings
- recuperação semântica

# Estrutura

```txt
MemoryCortex
├── Vector Database
├── Knowledge Graph
├── Vault System
├── Semantic Retrieval
├── Context Compression
└── Decision History
```

# Objetivo

Resolver:

- perda de contexto
- fragmentação
- troca entre LLMs
- continuidade operacional
</toggle>

<toggle heading="h2">
2.4 FlowCortex

## Motor de orquestração operacional

Função:

- automações
- pipelines
- integração
- workflows
</toggle>

<toggle heading="h2">
2.5 InsightCortex

## Inteligência estratégica

Função:

- analytics
- insights
- previsão
- scoring
- health metrics
</toggle>

<toggle heading="h2">
2.6 ContextCortex

## Gestão contextual

Função:

- state management
- continuidade entre agentes
- compressão contextual
- sincronização entre ferramentas
- multi-LLM
- multiagente
- long-running tasks
</toggle>
</toggle>

---

<toggle heading="h1">
3\. VERTICAL OPERATIONS LAYER

# Estrutura

```txt
Verticals
├── MedCortex
├── PsicCortex
├── VetCortex
├── NutriCortex
└── Future Verticals
```

# Cada vertical possui:

## Interface própria

- branding
- linguagem
- UX

## Fluxos próprios

- regras
- documentos
- processos

## Agentes especializados

- contexto específico
- conhecimento específico

---

<toggle>
<b><span color="red">Exemplo</span></b>

<toggle>
VetCortex

Entidades:

- animal
- tutor
- vacinação
- espécie
- sintomas

Agentes:

- triagem
- lembrete vacinal
- análise de recorrência
</toggle>

<toggle>
NutriCortex

Entidades:

- plano alimentar
- evolução
- metas
- aderência

Agentes:

- ajuste alimentar
- acompanhamento
- engajamento
</toggle>
</toggle>

<p />
</toggle>

---

<toggle heading="h1">
4\. MULTI-AGENT PRODUCT LINE

Agora entra sua linha mais escalável.

Você NÃO venderá apenas software, você venderá operações aumentadas por agentes.

# Estrutura

```txt
Agent Products
├── Reception Agent
├── CRM Agent
├── Scheduling Agent
├── Retention Agent
├── Financial Agent
├── Analytics Agent
├── Compliance Agent
└── Executive Agent
```

---

<toggle>
<b><span color="red">Exemplo</span></b>

## Reception Agent

- responde WhatsApp
- agenda consultas
- coleta informações
- faz triagem inicial

---

## Retention Agent

- detecta evasão
- identifica pacientes inativos
- sugere campanhas
- dispara follow-up

---

## Executive Agent

- gera relatórios
- analisa performance
- identifica gargalos
- sugere otimizações

---
</toggle>
</toggle>

---

<toggle heading="h1">
5\. DATA & MEMORY LAYER

## Função

Centralizar:

- dados
- logs
- memória
- contexto
- telemetria

# Estrutura

```txt
Data Layer
├── SQL Databases
├── Vector Databases
├── Event Streams
├── Logs
├── Agent Memory
├── Audit Trails
└── Knowledge Repositories
```
</toggle>

---

<toggle heading="h1">
6\. GOVERNANCE LAYER

## Função

Garantir:

- padronização
- segurança
- compliance
- qualidade
- versionamento

# Inclui

- RBAC
- LGPD
- auditoria
- governança de agentes
- observabilidade
- avaliação de outputs
- controle de custos
- monitoramento de prompts
</toggle>

---

<toggle heading="h1">
7\. DISTRIBUTION LAYER

## Função

Transformar inteligência em aquisição.

# Estrutura

```txt
Distribution
├── Content
├── Community
├── SEO
├── Outbound
├── Partnerships
├── Education
└── Authority
```

---

<callout icon="💡" color="gray_bg">
> <b>O PRINCIPAL DIFERENCIAL DA NAPSE\}<br /></b>A Napse NÃO compete com CRM, ERP, chatbot, automação. Ela compete como: infraestrutura operacional inteligente verticalizada
</callout>

O diferencial será:

- arquitetura operacional
- memória persistente
- coordenação multiagente
- inteligência contextual
- governança operacional
- observabilidade sistêmica
</toggle>

---

# O resultado final

Você cria:

```txt
Napse
↓
Ecossistema vertical
↓
Produtos especializados
↓
Operações assistidas por IA
↓
Monitoramento centralizado
↓
Aprendizado sistêmico
↓
Melhoria contínua
```

## Decisão arquitetural — NAF SDK, tools e superfícies (2026-06-04)

O NAF SDK é a fundação transversal de criação e orquestração de agentes sob as camadas de automação, multiagentes e produtos. Sua responsabilidade é oferecer contratos e mecanismos genéricos; não incorporar integrações ou decisões específicas de uma vertical.

- Tool layer: conectores concretos como WhatsApp/Evolution pertencem à camada de integração/distribuição como adapters substituíveis. O NAF SDK os registra, governa e orquestra via MCP quando forem instalados.
- MCP: naf-mcp expõe as capacidades canônicas do framework; ToolingSkill consome tools externas. Policies, tenancy, lifecycle e auditoria atravessam toda chamada.
- Control planes: CLI e frontend são superfícies de configuração/operação sobre os mesmos contratos naf-api/naf-mcp, sem lógica de orquestração paralela.
- CLI NAPSE: planejada no Linear NAPSE-35; identidade visual inicial com o nome NAPSE desenhado em caracteres @.
- Frontend: planejado no Linear NAPSE-34; definição visual permanece aberta até o fornecimento das imagens de referência.
- Verticais e canais específicos usam essas capacidades posteriormente, sem alterar o núcleo do framework.

Referências: PRD e Especificação Técnica do NAF SDK; Linear NAPSE-13, NAPSE-29, NAPSE-31, NAPSE-34 e NAPSE-35.
</content>
</page>

---


# Operating Model da Napse

FETCH ERROR: INVALID_ARGUMENT: Error code: INVALID_ARGUMENT; Error: RuntimeException: Error calling MCP tool: [TextContent(type='text', text='{"code":"object_not_found","message":"Could not find page with ID: 37d68944-b1d1-8104-aa60-f3a226e567ea. Check that you have access and that you\'re authenticated to the correct workspace.","additional_data":{"integration_id":"1f8d872b-594c-80a4-b2f4-00370af2b13f"},"request_id":"688e90f4-c597-46d6-8ae6-24a1181424f4"}', annotations=None, meta=None)]

---


# Mapa de Ativos e Pipeline de Promoção

FETCH ERROR: INVALID_ARGUMENT: Error code: INVALID_ARGUMENT; Error: RuntimeException: Error calling MCP tool: [TextContent(type='text', text='{"code":"object_not_found","message":"Could not find page with ID: 37d68944-b1d1-81c4-b823-e063f484e518. Check that you have access and that you\'re authenticated to the correct workspace.","additional_data":{"integration_id":"1f8d872b-594c-80a4-b2f4-00370af2b13f"},"request_id":"aaf230e9-1e01-44b7-b019-edd155fed704"}', annotations=None, meta=None)]

---


# Governança

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37d68944b1d1812f88d6f0bdd23ab5c5 as of 2026-06-12T23:20:37.239Z:
<page url="https://app.notion.com/p/37d68944b1d1812f88d6f0bdd23ab5c5" icon="🏛️">
<ancestor-path></ancestor-path>
<properties>
{"title":"Governança"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🏛️"}</iconMetadata>
<content>
<b>Função:</b> agrupar as peças de governança da Napse. <b>Conteúdo:</b> Arquitetura de Governança · Scorecards (7 checks) · Matriz de Autonomia (A0–A3) · Matriz de Riscos (+ DB · Riscos). <b>Relações:</b> NOF (02) · Catálogo de Agentes (05). <b>Próxima ação:</b> revisão mensal registrada no ritual.

<page url="https://app.notion.com/p/37c68944b1d1818fa508ee3ba880234a">
Arquitetura de Governança
</page>

<page url="https://app.notion.com/p/37c68944b1d181fe8a20de279fb33f1a">
Scorecards de Avaliação (7 checks)
</page>

<page url="https://app.notion.com/p/37c68944b1d18115a6a8c233e8011b8e">
Matriz de Autonomia (A0–A3)
</page>

<page url="https://app.notion.com/p/37c68944b1d181fb9482d7e3e929284f">
Matriz de Riscos
</page>
</content>
</page>

---


# Arquitetura de Governança

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d1818fa508ee3ba880234a as of 2026-06-12T23:18:56.720Z:
<page url="https://app.notion.com/p/37c68944b1d1818fa508ee3ba880234a" icon="🏛️">
<ancestor-path></ancestor-path>
<properties>
{"title":"Arquitetura de Governança"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🏛️"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Como as peças de governança se encaixam: quem aprova o quê, com qual evidência, deixando qual rastro |
| <b>Escopo</b> | Governança de agentes, memória, custo, dados e publicação |
| <b>Dono</b> | Fundador |
| <b>Status</b> | ativo |

## As 6 camadas

1. <b>Identidade & acesso</b> — Workspace/ApiKey/RBAC + RLS (M6); agente tem identidade própria
2. <b>Política</b> — <code>.napse/policies/*</code> + <code>claim_type=política</code> no Notion; formato QUANDO/SE/ENTÃO/EXCETO/REGISTRANDO
3. <b>Autonomia</b> — matriz A0–A3 por ação
4. <b>Avaliação</b> — scorecards 7-checks como porta de ativação/release
5. <b>Auditoria</b> — eventos imutáveis (<code>naf_events</code>) + traces (Langfuse) + episódios; correlação ponta a ponta
6. <b>Publicação</b> — checklist de honestidade (real/simulação/meta/hipótese) antes de material externo

## Regra de negócio (fluxo de aprovação)

QUANDO ação sensível for requisitada SE nível=A0/A1 ENTÃO criar pedido com contexto+evidência+recomendação e aguardar humano EXCETO emergência declarada (registrar e revisar em 24h) REGISTRANDO <code>policy.*</code>. Escrita em sistema de registro externo: sempre A1 com evento de auditoria (regra NOF).

## Limites

<b>Governança não é burocracia decorativa:</b> política sem evento que a teste em 90d é candidata a remoção (lição do processo <code>.napse</code> que consumia mais do que produzia).

## Aprovação · Métricas · Riscos

Mudança nesta arquitetura: A0. Métricas: tempo de aprovação A1 · exceções de emergência/mês (\~0) · % políticas testadas por evento. Risco: teatro de governança.

## Dependências · OQ

Scorecards · Autonomia · Riscos · M3/M5/M6. OQ: comitê de revisão quando houver 2º humano.

<p />
</content>
</page>

---


# Execução e Backlog

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37d68944b1d1817fbaf4ca015cb50fe3 as of 2026-06-12T23:20:25.342Z:
<page url="https://app.notion.com/p/37d68944b1d1817fbaf4ca015cb50fe3" icon="📋">
<ancestor-path>
<parent-page url="https://app.notion.com/p/37d68944b1d18141b77bd74c37565483" title="02 · Operação"/>
<ancestor-2-page url="https://app.notion.com/p/37068944b1d180579907fd0aaafce04c" title="Napse Digital"/>
</ancestor-path>
<properties>
{"title":"Execução & Backlog"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"📋"}</iconMetadata>
<content>
<b>Função:</b> centro de execução da Napse — candidato a substituir o Linear gradualmente. <b>Conteúdo:</b> DB · Missões · DB · Backlog · DB · Decisões · Workflow Jobs · Migração Linear → Notion · revisões semanais. <b>Regra:</b> decisão mora em comentário/registro, não em prosa solta. <b>Próxima ação:</b> operar 2 semanas em paralelo com o Linear antes de decidir abandono.

<page url="https://app.notion.com/p/37068944b1d180a4ba4ec760fa94dba9">
Linear - Workflow Job
</page>

<database url="https://app.notion.com/p/0322b2f195f945ab9e996be3b5d88239" data-source-url="collection://c122f9e0-d2dc-4d11-8106-dcd84e7b8813" inline="false">
DB · Missões
</database>

<database url="https://app.notion.com/p/97c7c8c4f21646ce9822781f52181aed" data-source-url="collection://b4b8078d-bf2a-4d32-b887-95ade5c88600" inline="false">
DB · Backlog
</database>

<database url="https://app.notion.com/p/211c061eb680454ead4b3d0f22b94070" data-source-url="collection://d4327e6c-ca39-46e1-9785-46da2a1a73e0" inline="false">
DB · Decisões
</database>
</content>
</page>

---


# Linhas estratégicas

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37d68944b1d18140843afc0a6b762092 as of 2026-06-12T23:13:14.356Z:
<page url="https://app.notion.com/p/37d68944b1d18140843afc0a6b762092" icon="🪴">
<ancestor-path></ancestor-path>
<properties>
{"title":"Linhas estratégicas"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🪴"}</iconMetadata>
<content>
<b>Função:</b> as 4 linhas de operação comercial/distribuição. <b>Conteúdo:</b> Napse Studio (caixa) · Napse Agents (conversão) · Napse Academy (autoridade) · Napse Labs (P&D/prova). <b>Relações:</b> Mapa de Ativos (01) · napse-offers-lab. <b>Próxima ação:</b> validação H1 do Studio.

<page url="https://app.notion.com/p/37268944b1d180f6a0d4dfb3136f22e9">
Napse Studio
</page>

<page url="https://app.notion.com/p/37268944b1d1809e85efe9e857c95384">
Napse Agents
</page>

<page url="https://app.notion.com/p/37268944b1d18051ba36c32765baf1e5">
Napse Academy
</page>

<page url="https://app.notion.com/p/37268944b1d180608784ff2d3631b4a8">
Napse Labs
</page>
</content>
</page>

---


# Napse Core

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d180d99d82df6cfd8bfb5e as of 2026-06-12T22:10:45.393Z:
<page url="https://app.notion.com/p/37168944b1d180d99d82df6cfd8bfb5e" icon="icons/code_gray">
<ancestor-path></ancestor-path>
<properties>
{"title":"Napse Core"}
</properties>
<iconMetadata>{"type":"icon","icon":{"name":"code","color":"gray"}}</iconMetadata>
<content>
> <b>Napse Core</b> é a camada de processo build-time da Napse: o conjunto de Core Skills, harness, missões, gates e state-sync que operacionaliza o <b>NOF</b> durante a construção. Roda <b>sobre</b> o NAF e é exposto só pela superfície MCP <code>interna</code>. Reescrito em 2026-06-09 — terminologia unificada (ver glossário na Especificação Técnica).

## Estado real (2026-06-09)

<code>packages/napse-core</code> contém <b>apenas</b> <code>roles.py</code> (papéis Planner/Generator/Evaluator/Fixer) e README. As Core Skills abaixo são <b>catálogo de metodologia</b>, não comandos implementados. A funcionalidade equivalente que já existe vive no NAF (<code>memory/context_pack.py</code>, <code>memory/store.py</code>, <code>runtime/coding_agent/graph.py</code> — o <b>Coordinator</b>) e nos artefatos <code>.napse/</code>. <b>Primeira materialização de código: o eval runner (M5 do PRD, NAPSE-30 reescopada).</b> Não bloquear missão procurando comando inexistente aqui.

## Coordinator (nome único — substitui "Napse Core Coordinator" e "Coding Coordinator")

Grafo LangGraph build-time que: entende a missão → Graphify → recupera NAF Memory → monta context pack governado → roteia Codex/Claude → registra episódio. Hoje é determinístico (sem LLM); os workers retornam plano, não executam — limitação conhecida e aceita até M4.

Regras vigentes: um escritor por task (lock) · worktree isolado por agente · cada agente atualiza a própria task no Notion/Linear · Codex cria a missão do Claude e vice-versa no handoff · missões finalizadas saem da memória ativa · Done = merge em <code>main</code> + push.

## Core Skills — catálogo (condensado; era 10 seções, virou 1 tabela)

| Categoria | Skills | Quando |
| --- | --- | --- |
| Discovery & spec | <code>/grill-me</code> <code>/grill-with-docs</code> <code>/domain-model</code> <code>/to-prd</code> <code>/to-issues</code> <code>/dependency-map</code> | Antes de codar qualquer épico |
| Backlog | <code>/triage</code> <code>/state-sync</code> <code>/trace-task</code> | Contínuo; state-sync bloqueia em conflito |
| Execução | <code>/tdd</code> <code>/prototype</code> <code>/improve-codebase-architecture</code> <code>/review-gate</code> | Por task / por milestone |
| Contexto & memória | <code>/context-pack</code> <code>/handoff</code> <code>/session-summarize</code> <code>/memory-write</code> <code>/memory-retrieve</code> <code>/checkpoint</code> <code>/recovery-plan</code> | Início e fim de toda sessão |
| Orquestração | <code>/agent-route</code> <code>/workflow-compose</code> <code>/agent-delegate</code> <code>/agent-supervisor</code> | Operação multiagente |
| Governança | <code>/policy-guard</code> <code>/scope-enforcer</code> <code>/adr-sync</code> | Durante toda execução |
| Qualidade | <code>/eval-suite</code> <code>/execution-trace</code> <code>/token-audit</code> <code>/failure-analysis</code> | Eval contínuo a partir do 1º agente real |
| Release | <code>/release-orchestrate</code> <code>/runtime-monitor</code> <code>/retry-strategy</code> <code>/event-listener</code> | Pós-deploy |

Checkpoint de fim de sessão: <b>máximo 10 linhas</b> + bloco <code>next_agent</code> em <code>.napse/progress.md</code>. Processo que consome mais do que produz é bug — regra nova após auditoria (o aparato de processo estava maior que o produto).

## Upstream Chavess

O Chavess fornece a engine upstream do Harness; o Napse Core a encapsula por adapter e expõe apenas contratos Napse (<code>.napse/</code> é o único contrato portátil). Nomes internos do upstream não vazam. <b>Adapter não materializado</b> (NAPSE-30; o eval runner vem antes).

## Evals

Todo agente exige manifesto + casos + baseline + <b>PASS que poderia ser FAIL</b> antes de ativação. Mudança de prompt, tools, policies, modelo, memória ou workflow invalida o resultado anterior. Evaluator não corrige o que encontra (papel separado do Fixer).
</content>
</page>

---


# NOF

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d180509b4de241c5dff382 as of 2026-07-24T01:24:08.457Z:
<page url="https://app.notion.com/p/37168944b1d180509b4de241c5dff382" icon="icons/code_gray">
<ancestor-path></ancestor-path>
<properties>
{"title":"NOF (Napse Operation Framework)"}
</properties>
<iconMetadata>{"type":"icon","icon":{"name":"code","color":"gray"}}</iconMetadata>
<content>
# O que é

O <b>NOF (Napse Operation Framework)</b> é a metodologia operacional da Napse: o conjunto de regras que define <b>como ideias viram especificação, especificação vira execução, e execução vira estado confiável</b> — para humanos e agentes. O NOF <b>especifica; não executa</b>. Quem executa é o NAF (runtime) e o Napse Core (processo build-time).

> Regra de ouro: <b>NOF especifica · Coordinator decide · NAF Runtime executa.</b>

# Por que existe

Operação com agentes falha de dois jeitos: ou vira improviso sem rastro, ou vira burocracia que consome mais do que produz. O NOF existe para manter o mínimo de processo que garante três propriedades: <b>rastreabilidade</b> (toda mudança tem missão, branch e gate), <b>honestidade de estado</b> (o que está escrito reflete o que existe; fixture nunca se passa por funcionalidade) e <b>custo controlado</b> (modelos baratos por default; modelos caros só em alto valor cognitivo).

# Princípios

1. <b>Fundamento antes de superfície.</b> Nenhuma camada nova sobre camada que ainda é cenografia.
2. <b>Honestidade de estado.</b> Eval que não pode reprovar não é eval. Mock é rotulado como mock. Docs nunca prometem mais do que o código entrega sem dizer que é alvo.
3. <b>Barato por default.</b> Toda automação nasce no modelo mais barato que resolve; escalação para modelos maiores é decisão explícita de roteamento, com teto de custo.
4. <b>Uma fonte por conceito.</b> Cada conceito tem um nome e uma página canônica. Redundância é bug de operação.
5. <b>Eval como contrato de ativação.</b> Nenhum agente ativa sem manifesto, casos, baseline e PASS que poderia ser FAIL.
6. <b>Sistema de registro fica fora.</b> Notion (produto/decisões), Linear (execução) e Git (código) são fontes externas conectadas por MCP — o NAF não os substitui.

# Hierarquia de fontes de verdade

1. <b>Notion</b> — produto, arquitetura e políticas (esta árvore).
2. <b>Linear</b> — backlog e estado de execução (decisão fica nos comentários, não na description).
3. <b>ADRs</b> (<code>docs/adr/</code>) — decisões técnicas implementadas.
4. <b>Código, migrations e testes</b> — comportamento executável.
5. <b><code>.napse/</code></b> — cache operacional regenerável; nunca autoridade.

Quando fontes divergem, a mais alta vence; divergência detectada gera reconciliação registrada, nunca sobrescrita silenciosa.

# Ciclo operacional

```javascript
Ideia → Especificação (PRD/spec) → Missão (escopo, gates, owner)
 → Execução (branch + lock, um escritor por task)
 → Gates (lint, types, testes, evals)
 → Merge em main + push
 → Estado sincronizado (Linear/Notion pelo próprio owner)
 → Checkpoint (.napse/progress.md) + próxima missão definida
```

# Papéis

| Papel | Responsabilidade | Escreve código? |
| --- | --- | --- |
| <b>Planner</b> | Lê fontes, produz plano e missão | Não |
| <b>Generator</b> | Implementa sob plano aprovado e lock | Sim |
| <b>Evaluator</b> | Roda gates e evals; não corrige o que acha | Não |
| <b>Fixer</b> | Corrige achados do Evaluator; escala após 3 falhas no mesmo gate | Sim |

Hoje esses papéis são exercidos por Codex e Claude Code sob o <b>Coordinator</b> (grafo build-time no NAF). Cada agente atualiza a própria task no Linear/Notion; nenhum agente atualiza a task do outro.

# Artefatos

- <b>Missão</b> — unidade de trabalho com objetivo, escopo, gates e bloqueios (<code>.napse/missions/</code>).
- <b>Task</b> — issue Linear amarrada a branch, commits e gates.
- <b>Gate</b> — verificação que bloqueia avanço (ruff, pyright, pytest, contrato REST↔MCP, evals).
- <b>Checkpoint</b> — estado mínimo de continuidade ao fim de sessão (<code>.napse/progress.md</code>), ≤ 10 linhas + <code>next_agent</code>.
- <b>Eval</b> — manifesto + casos + baseline por agente; pré-condição de ativação.

# O que o NOF não é

Não é software (não tem código próprio), não é o Napse Core (que o operacionaliza em skills build-time), não é o NAF (que executa), e não é um substituto de Linear/Notion. Conceitos <code>Cortex*</code> (AgentCortex, MemoryCortex, FlowCortex, ContextCortex, GovernanceCortex) pertencem ao <b>CortexOS</b> (produto futuro) e não aparecem em operação interna.

---

## Atualização Strategy — 2026-07-23

A Napse está em <b>Strategy Assessment</b>. A hipótese de reconstrução greenfield com reaproveitamento seletivo está em avaliação e não autoriza descarte. A autoridade relativa de Notion, Git, tracker e <code>.napse/</code> será reconciliada no Gate G0; até lá, divergências devem permanecer explícitas e nenhuma fonte deve ser sobrescrita silenciosamente.

A estrutura de projetos é tratada como mapa progressivo de responsabilidades. Harness é uma fronteira arquitetural, não uma pasta obrigatória. Provedor e modelo são selecionáveis e não pertencem ao domínio.

<page url="https://app.notion.com/p/37c68944b1d181bcae5ed14e3842d8b5">
Loops Operacionais
</page>

<page url="https://app.notion.com/p/3a768944b1d181b4b0baca039ba6d746">
NOF — Harness como fronteira e estrutura básica de projetos
</page>

<page url="https://app.notion.com/p/3a768944b1d1811cb5a8ea6868158844">
Roadmap Operacional — Strategy Assessment e transição greenfield
</page>
</content>
</page>

---


# Loops Operacionais

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d181bcae5ed14e3842d8b5 as of 2026-06-12T22:10:28.594Z:
<page url="https://app.notion.com/p/37c68944b1d181bcae5ed14e3842d8b5" icon="🔄">
<ancestor-path></ancestor-path>
<properties>
{"title":"Loops Operacionais"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🔄"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Os 6 loops que fazem a Napse aprender; cada um com entrada, memória e saída |
| <b>Escopo</b> | Loops de aprendizagem. Funil comercial linear: offers-lab |
| <b>Dono</b> | Fundador |
| <b>Status</b> | ativo |

## Os 6 loops

| # | Loop | Ciclo | Memória que alimenta |
| --- | --- | --- | --- |
| L1 | <b>Atendimento</b> | conversa → resolução/escalação → feedback → ajuste de prompt/política | episódica→procedimental |
| L2 | <b>Entrega (Studio)</b> | implantação → episódios → 3× → playbook → template → entrega mais barata | procedimental (pipeline) |
| L3 | <b>Comercial</b> | proposta → objeção → registro → copy/oferta ajustada | semântica + analítica (win rate) |
| L4 | <b>Produto</b> | playbook repetido → spec módulo → beta fundador → uso → roadmap | procedimental→produto |
| L5 | <b>Qualidade</b> | eval falha/drift → fix → baseline novo → conjunto cresce | analítica→evals |
| L6 | <b>Conhecimento</b> | docs → divergência detectada → reconciliação proposta (A1) → fonte única | semântica (agente KM) |

## Regra de negócio

QUANDO um loop rodar SE a aprendizagem não foi registrada (memória correspondente) ENTÃO o ciclo não conta como completo EXCETO emergência REGISTRANDO o evento da família certa. <b>Loop sem registro = retrabalho garantido.</b>

## Limites · Aprovação · Métricas

Loop não é dashboard: precisa de ação na saída. Saídas que tocam cliente/copy pública: A1. Métricas: ciclos completos/mês · tempo de ciclo (feedback→mudança) · % ciclos com registro.

## Riscos · Dependências · OQ

Loops demais p/ 1 pessoa → L1/L2/L3 são os vitais agora; L5 nasce em M5; L6 na etapa 2 do KM. OQ: qual loop ganha o 1º agente dedicado depois do knowledge-qa? (proposta: L3 — registro de objeções).
</content>
</page>

---


# NOF — Harness e estrutura básica

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/3a768944b1d181b4b0baca039ba6d746 as of 2026-07-24T01:23:12.464Z:
<page url="https://app.notion.com/p/3a768944b1d181b4b0baca039ba6d746" icon="🧩">
<ancestor-path></ancestor-path>
<properties>
{"title":"NOF — Harness como fronteira e estrutura básica de projetos"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🧩"}</iconMetadata>
<content>
## Estado

<b>Proposta em Strategy Assessment.</b> Este documento organiza o entendimento atual da Napse; não aprova uma árvore física, stack, migração ou descarte de repositórios.

## Princípio central

Harness não é obrigatoriamente uma pasta. É a fronteira arquitetural que envolve código determinístico ou modelos para transformá-los em capacidades operacionais governadas.

O harness pode ser distribuído entre agentes, grafos, middleware, ferramentas, skills, prompts, contexto, memória, estado, políticas, provedores, integrações, sandbox e runtime.

A árvore do projeto não deve espelhar um framework. Ela deve tornar visíveis:

- responsabilidades;
- fronteiras;
- contratos;
- estado;
- permissões;
- evidências;
- mecanismos de verificação.

## Duas categorias de agentes

### Agentes que pertencem ao produto

Executam capacidades da Napse ou de uma vertical: inventário, requisitos, arquitetura, atendimento, implantação e outras missões de negócio.

Eles pertencem ao runtime da aplicação e são publicados no catálogo do NAF.

### Agentes que constroem o produto

Codex, Claude Code, OpenHands, skills de RFC, revisão e implementação pertencem à interface do repositório com coding agents.

Eles usam:

- <code>AGENTS.md</code>;
- <code>.agents/skills/</code>;
- <code>.agents/commands/</code>;
- <code>.agents/templates/</code>.

Regra:

```txt
Agentes da Napse ≠ agentes que constroem a Napse
```

## Estrutura básica de referência

A estrutura é um mapa de responsabilidades e deve crescer somente quando a responsabilidade entra no escopo aprovado.

```txt
repo/
├── apps/              # unidades executáveis e implantáveis
├── packages/          # domínio, contratos e bibliotecas
├── specs/             # comportamento pretendido e rastreabilidade
├── docs/              # decisões, explicações e operação
├── database/          # ciclo de vida dos dados, quando necessário
├── tests/             # correção determinística transversal
├── evals/             # comportamento probabilístico
├── observability/     # telemetria versionada
├── infra/             # ambientes e implantação
├── scripts/           # comandos reproduzíveis
├── .agents/           # interface para coding agents
├── .specify/          # configuração do processo SDD, se adotado
├── .napse/            # plano de controle operacional local
└── AGENTS.md          # instruções hierárquicas
```

Não é necessário criar todas as pastas no bootstrap.

## Responsabilidades principais

### <code>apps/</code>

Unidades diretamente executáveis: API, web, worker e runtime de agentes. A pasta representa deployables, não apenas categorias de código.

### <code>packages/</code>

Bibliotecas compartilhadas:

- <code>domain/</code>: entidades, regras, invariantes e casos de uso;
- <code>contracts/</code>: APIs, comandos, eventos, mensagens e schemas;
- <code>shared/</code>: utilidades realmente genéricas;
- <code>agent-sdk/</code>: contratos para agentes, ferramentas e integrações;
- <code>testing/</code>: fixtures e utilitários compartilhados.

### <code>specs/</code>

Fonte do desenvolvimento orientado por especificação.

Núcleo recomendado por feature:

```txt
spec.md
plan.md
tasks.md
acceptance.md
```

Conforme o risco, acrescentar <code>test-plan.md</code>, <code>traceability.yaml</code> e <code>contracts/</code>.

### <code>docs/</code>

Conhecimento explicativo e histórico:

- ADR registra decisão tomada;
- RFC propõe uma mudança antes da decisão;
- architecture explica o estado atual;
- diagrams torna relações visíveis;
- standards define padrões;
- runbooks orienta operação;
- threat-models registra riscos;
- postmortems registra incidentes;
- glossary mantém vocabulário canônico.

### <code>tests/</code> e <code>evals/</code>

```txt
tests → o software está correto?
evals → o agente está se comportando bem?
```

Evals precisam de casos, datasets, graders, baseline e relatório de regressão. Um eval que não pode reprovar não é gate.

### <code>infra/</code>, <code>database/</code>, <code>observability/</code> e <code>scripts/</code>

Essas fronteiras entram quando houver necessidade real:

- banco: migrations, schemas, seeds e fixtures;
- observabilidade: dashboards, alerts, queries e schemas;
- infraestrutura: compose, containers, deployment e environments;
- scripts: setup, dev, verify, migrations e release.

Scripts devem impedir que humanos e agentes inventem comandos diferentes.

## Estrutura lógica do agent runtime

O runtime de agentes pode conter:

- <code>agents/</code>: missão, entradas, saídas, ferramentas, limites e conclusão;
- <code>graphs/</code>: estados e transições quando um grafo for necessário;
- <code>middleware/</code>: regras determinísticas antes e depois de chamadas;
- <code>tools/</code>: ações atômicas com schema, timeout e permissão;
- <code>skills/</code>: procedimentos reutilizáveis carregados sob demanda;
- <code>prompts/</code>: heurísticas, identidade e formato esperado;
- <code>context/</code>: seleção, filtragem e context packs;
- <code>memory/</code>: working, episodic, semantic e repository memory;
- <code>state/</code>: tipos e checkpoints explícitos;
- <code>policies/</code>: modelos, tools, aprovações, dados e custos;
- <code>providers/</code>: adapters de inferência;
- <code>integrations/</code>: tradução de serviços externos para contratos internos;
- <code>sandbox/</code>: filesystem, rede, permissões e lifecycle;
- <code>runtime/</code>: bootstrap, dispatch, execução, checkpoint e shutdown.

Criar <code>apps/agent-runtime/</code> é uma opção de fronteira, não uma obrigação de nome.

## Prompts não são controles

Prompts orientam. Segurança e governança precisam ser impostas por middleware, policies, tools e sandbox.

Exemplo:

```txt
Prompt: não altere contracts/
Controle: bloqueia escrita em contracts/ sem RFC aprovada
```

## Provedores

Providers são adapters substituíveis. A política pode definir preferência por classe de tarefa, custo e confidencialidade, mas não deve acoplar o domínio a Ollama, LM Studio ou outro fornecedor.

A execução escolhe provedor e modelo dentro de uma lista autorizada. Não há fallback remoto silencioso.

## <code>.agents/</code>, <code>.specify/</code> e <code>.napse/</code>

- <code>.agents/</code>: capacidades e instruções para coding agents externos;
- <code>.specify/</code>: configuração do processo SDD, somente se a Napse adotá-lo;
- <code>.napse/</code>: manifests, schemas, decisões, runs, eventos, outputs e políticas operacionais locais.

A autoridade relativa de Notion, Git, tracker e <code>.napse/</code> está pendente do Gate G0 e deve ser definida por tipo de informação.

## Fluxo que a estrutura deve suportar

```txt
STRATEGY
→ SPEC
→ PLAN
→ TASKS
→ RUNTIME
→ TOOLS + SANDBOX
→ TESTS + EVALS
→ EVIDÊNCIAS
→ GATE HUMANO
→ RELEASE
```

## Gate para adotar a árvore

Antes de criar ou migrar pastas, confirmar:

1. limite do repositório;
2. aplicações implantáveis;
3. domínio e contratos compartilhados;
4. agentes de produto versus coding agents;
5. primeiro caso de uso;
6. tipos de teste e eval;
7. necessidades reais de dados, observabilidade e infra;
8. estratégia de migração e retenção.

Referência técnica relacionada: <mention url="https://app.notion.com/p/3a668944b1d181b08889df8702972f3d">Protocolo Operacional do NAF — CLI, API, Web e Agentes Locais</mention>
</content>
</page>