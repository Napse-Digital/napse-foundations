# Exportação bruta — Produtos, verticais e catálogo de agentes

- Captura: 2026-12-08
- Fonte: Notion Site friendly-scarer-f57
- Páginas vazias são preservadas como vazias; não foram preenchidas com conteúdo inventado



# MedCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d1802f8489e7a747c7b0f0 as of 2026-06-12T23:17:19.775Z:
<page url="https://app.notion.com/p/37168944b1d1802f8489e7a747c7b0f0">
<ancestor-path></ancestor-path>
<properties>
{"title":"MedCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
<b>Função:</b> vertical vendável prioritária — o sistema da <b>operação e do crescimento</b> da clínica.

<b>Contexto:</b> nasce do playbook das clínicas operadas pelo Studio; integra com prontuários existentes (inclusive Greenbook) em vez de substituí-los. Recorte pós-benchmark: nada de clínico-assistencial.

<page url="https://app.notion.com/p/37c68944b1d1818d83d9c65288e140fb">
Benchmark MedCortex
</page>

## Estrutura

- <b>PRD:</b> escrever a partir do playbook das 5 primeiras clínicas (pós-validação H1) — não antes
- <b>ICP:</b> clínicas 1–10 profissionais com tráfego/WhatsApp ativos; comprador = dono/gestor
- <b>Dores:</b> lead esfriando · no-show · follow-up inexistente · zero visão canal→receita (validar em entrevista)
- <b>Oferta:</b> R\$ 397–997/mês (hipótese) · recorrência por cobertura, sem lock-in (dados exportáveis)
- <b>MVP:</b> atendimento, triagem administrativa, agenda, financeiro, relatórios, agentes embutidos
- <b>Fluxos:</b> anúncio→UTM→WhatsApp(\<1min)→triagem adm→agenda→lembrete→pagamento→relatório
- <b>Roadmap:</b> waitlist fundadora agora → beta com fundadoras pós-gate → GA
- <b>Pilotos:</b> lista fundadora (entrevista 30min + condição vitalícia em troca de co-construção)

## Regra

QUANDO o roadmap receber feature SE for clínico-assistencial ENTÃO recusar/integrar. <b>Não construir prontuário. Nunca.</b> Decisão clínica: sempre humana (A0).

## Relações

ClinicCortex · Camada Interna (observabilidade) · CortexOS (kernel futuro) · Studio (laboratório pago) · landing <code>landing-medcortex</code>.

<b>Próxima ação:</b> 20 cadastros qualificados na waitlist (H6) + 5 entrevistas fundadoras.
</content>
</page>

---


# ClinicCortex — Camada Interna

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37068944b1d180d5ad23e8d1603961ab as of 2026-06-12T23:17:44.771Z:
<page url="https://app.notion.com/p/37068944b1d180d5ad23e8d1603961ab" icon="notion://custom_emoji/21168944-b1d1-8122-8a4d-0003e3ff9f30/37068944-b1d1-8089-8b54-007ab011da73">
<ancestor-path></ancestor-path>
<properties>
{"title":"ClinicCortex · Camada Interna"}
</properties>
<iconMetadata>{"type":"custom_emoji","custom_emoji":{"id":"37068944-b1d1-8089-8b54-007ab011da73","name":"cliniccortex-logo-img","url":"https://s3-us-west-2.amazonaws.com/public.notion-static.com/bb7b30ea-ed3c-4592-990b-9d6a5c1348be/cliniccortex-logo-img.png"}}</iconMetadata>
<content>
> <b>Reposicionamento (2026-06-10):</b> ClinicCortex deixou de ser vertical vendável (NAPSE-5) e passa a ser <b>camada interna de observabilidade e inteligência operacional clínica</b> — torre de controle que consumirá CortexOS/MedCortex, não produto. <b>O que reaproveitar:</b> conceitos de monitoramento (agenda/ocupação/no-show/churn risk) viram requisitos de relatório do MedCortex; o anexo <code>arquitetura_cliniccortex_napse.md</code> abaixo é o <b>arquivo técnico</b> (referência histórica). <b>Possível duplicata:</b> a subpágina "DNA Visual" daqui duplica a DNA Visual de 08 · Marca — manter a de 08 como canônica. As verticais que moravam aqui foram movidas para 03 · Produtos / Estacionamento de Verticais.
</content>
</page>

---


# CortexOS

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d1806fbf24f0298360cc25 as of 2026-06-12T23:16:27.750Z:
<page url="https://app.notion.com/p/37168944b1d1806fbf24f0298360cc25">
<ancestor-path></ancestor-path>
<properties>
{"title":"CortexOS"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
<b>Função:</b> biblioteca de contratos, eventos, entidades, padrões e componentes reaproveitáveis — o kernel extraído do NAF quando o gate for atingido.

<b>Contexto:</b> CortexOS não é produto comercial agora; é a camada que sustentará MedCortex e futuras verticais. Nomes <code>Cortex*</code> são reservados a este escopo.

## Vocabulário comum

<page url="https://app.notion.com/p/37c68944b1d1810599c6e14e24bdc1d0">
Glossário Canônico
</page>

<page url="https://app.notion.com/p/37c68944b1d18100b019f8cd5c6e987a">
Taxonomia de Entidades
</page>

<page url="https://app.notion.com/p/37c68944b1d181ce80a0c9acbdf92bd8">
Taxonomia de Eventos
</page>

<page url="https://app.notion.com/p/37c68944b1d1817ba71cc2f072f483e1">
Critérios de Extração do CortexOS
</page>

## Limites de escopo

Só entra o que repetir em ≥2 contextos, sem conhecimento de domínio, com eval própria e ≥2 consumidores (ver Critérios de Extração). <b>Contratos:</b> derivam de <code>naf_sdk.contracts</code> (candidato mais próximo). <b>Componentes comuns (alvo):</b> tenancy, agentes, memória governada, eventos, auditoria, billing, dashboards. <b>Relação com ClinicCortex:</b> a camada interna de observabilidade clínica consumirá o CortexOS quando existir — nunca o contrário.

## Relações

NAF (04) é a origem · MedCortex (03) é o 1º consumidor · NOF (02) define os critérios de promoção.

<b>Próxima ação:</b> nenhuma construção até o gate (CI/CD + deploy + evals + 1ª receita recorrente). Revisar candidatos na ADR de D+56.
</content>
</page>

---


# Benchmark MedCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d1818d83d9c65288e140fb as of 2026-06-12T22:10:28.594Z:
<page url="https://app.notion.com/p/37c68944b1d1818d83d9c65288e140fb" icon="🩺">
<ancestor-path></ancestor-path>
<properties>
{"title":"Benchmark MedCortex"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🩺"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Ancorar o MedCortex na realidade competitiva e fixar o recorte vencedor |
| <b>Escopo</b> | Greenbook (principal), Verboo (conversacional), legados. FATOs de 2026-06-10 |
| <b>Dono</b> | Fundador |
| <b>Status</b> | ativo |

## FATOs — Greenbook Pro ([greenbookai.com.br](http://greenbookai.com.br), lido 10/06/2026)

"A melhor IA médica do mundo como copiloto do consultório" — IA #1 no HealthBench Professional (OpenAI 2026; 262 médicos, 525 cenários). Módulos: agenda c/ confirmação WhatsApp, prontuário com IA, prescrição ANVISA, teleconsulta, transcrição→SOAP, documentos, financeiro, estoque; Pro inclui Live Insight, Protocols, <b>Secretária Virtual</b> e Automações. Preço: Air R\$300/mês · Air Plus R\$500/mês · Max/Pro sob consulta. Dados no Brasil.

## Leitura honesta

Greenbook é forte exatamente no <b>clínico-assistencial</b> e já avança no administrativo. Competir aí agora = guerra perdida.

## O recorte do MedCortex (decisão)

<b>O sistema da operação e do CRESCIMENTO da clínica:</b> aquisição rastreada (anúncio→UTM→conversa) · conversão no WhatsApp (\<1min) · follow-up/reativação · anti-no-show · cobrança amigável · <b>relatório canal→consulta→receita</b> · memória operacional da clínica (sem PHI clínico). <b>Integração > substituição</b> (inclusive com Greenbook).

|  | Greenbook | MedCortex |
| --- | --- | --- |
| Centro | consulta/médico | operação/receita |
| IA faz | copiloto clínico | cobertura administrativa-comercial |
| Compra quem | médico | dono/gestor |
| Dado-chave | prontuário | funil + memória operacional |
| Risco regulatório | alto (gerido por eles) | baixo por desenho (A0 clínico) |

## Regra de negócio

QUANDO o roadmap do MedCortex receber feature SE ela for clínico-assistencial ENTÃO recusar/integrar EXCETO exigência regulatória administrativa REGISTRANDO decisão. <b>Não construir prontuário. Nunca.</b>

## Métricas · Riscos · OQ

Preço-alvo R\$397–997 (hipótese) · tempo-até-valor \<7d · % clínicas usando ambos. Risco R8: Greenbook empacotar growth → velocidade + memória local. OQ: parceria formal com Greenbook — explorar ou esperar tração?
</content>
</page>

---


# Estacionamento de Verticais

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37d68944b1d1816bb406c37bfbd0381f as of 2026-06-12T23:13:29.160Z:
<page url="https://app.notion.com/p/37d68944b1d1816bb406c37bfbd0381f" icon="🅿️">
<ancestor-path></ancestor-path>
<properties>
{"title":"Estacionamento de Verticais"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🅿️"}</iconMetadata>
<content>
<b>Função:</b> verticais futuras em pausa consciente — nada aqui recebe trabalho antes do gate do CortexOS. <b>Conteúdo:</b> PsicCortex · VetCortex · NutriCortex · FisioCortex · EsteticCortex (decidir se entra na linha oficial ou morre). <b>Regra:</b> sair do estacionamento exige MedCortex provado + critérios de extração atendidos. <b>Próxima ação:</b> nenhuma — é o ponto.

<page url="https://app.notion.com/p/37168944b1d1809b8186d851549eb36e">
PsicCortex
</page>

<page url="https://app.notion.com/p/37168944b1d180e6b06cc97d9f548f1c">
EsteticCortex
</page>

<page url="https://app.notion.com/p/37168944b1d180a3a2e1ee201280ba02">
VetCortex
</page>

<page url="https://app.notion.com/p/37368944b1d180cfa15fe61638397071">
FisioCortex
</page>

<page url="https://app.notion.com/p/37d68944b1d1814e97b6fbdc07c107cd">
NutriCortex
</page>
</content>
</page>

---


# PsicCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d1809b8186d851549eb36e as of 2026-06-12T22:11:12.904Z:
<page url="https://app.notion.com/p/37168944b1d1809b8186d851549eb36e">
<ancestor-path></ancestor-path>
<properties>
{"title":"PsicCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<blank-page>This page is blank and has no content.</blank-page>
</page>

---


# EsteticCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d180e6b06cc97d9f548f1c as of 2026-06-12T22:11:12.904Z:
<page url="https://app.notion.com/p/37168944b1d180e6b06cc97d9f548f1c">
<ancestor-path></ancestor-path>
<properties>
{"title":"EsteticCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<blank-page>This page is blank and has no content.</blank-page>
</page>

---


# VetCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37168944b1d180a3a2e1ee201280ba02 as of 2026-06-12T22:11:12.904Z:
<page url="https://app.notion.com/p/37168944b1d180a3a2e1ee201280ba02">
<ancestor-path></ancestor-path>
<properties>
{"title":"VetCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<blank-page>This page is blank and has no content.</blank-page>
</page>

---


# FisioCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37368944b1d180cfa15fe61638397071 as of 2026-06-12T22:11:12.904Z:
<page url="https://app.notion.com/p/37368944b1d180cfa15fe61638397071">
<ancestor-path></ancestor-path>
<properties>
{"title":"FisioCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<blank-page>This page is blank and has no content.</blank-page>
</page>

---


# NutriCortex

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37d68944b1d1814e97b6fbdc07c107cd as of 2026-06-12T23:13:29.163Z:
<page url="https://app.notion.com/p/37d68944b1d1814e97b6fbdc07c107cd">
<ancestor-path></ancestor-path>
<properties>
{"title":"NutriCortex"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
<b>Status:</b> estacionada. Vertical de nutricionistas — entidades-hipótese: plano alimentar, evolução, metas, aderência. Sem trabalho antes do gate CortexOS.
</content>
</page>

---


# Catálogo de Agentes

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37c68944b1d181a79a9bdbb5322a1d0a as of 2026-06-12T22:10:28.594Z:
<page url="https://app.notion.com/p/37c68944b1d181a79a9bdbb5322a1d0a" icon="🤖">
<ancestor-path></ancestor-path>
<properties>
{"title":"Catálogo de Agentes"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🤖"}</iconMetadata>
<content>
| Campo | Valor |
| --- | --- |
| <b>Propósito</b> | Registro único de todo agente (existente, em construção, planejado) com contrato completo |
| <b>Escopo</b> | Agentes runtime e build-time; não cobre Core Skills (metodologia) |
| <b>Dono</b> | Eng (contrato) · Fundador (ativação) |
| <b>Status</b> | ativo — consolida "Veja um exemplo" como registro oficial |

## Contrato obrigatório por agente

objetivo mensurável · task\_class+teto · workflow (1 dos 6 padrões, <b>aplicado ao use case</b>) · tools · memória (lê/escreve/planos) · policies · <b>autonomia A0–A3</b> · eval que reprova · dono humano · status.

## Catálogo atual

| Agente | Tipo | Status | Eval |
| --- | --- | --- | --- |
| Coordinator (build-time) | build | ativo (determinístico) | smoke (real em M5) |
| knowledge-qa | curador/leitura | <b>em construção (M4)</b> | groundedness/recusa/quarentena |
| triage | operacional | planejado | acurácia de rota ≥95% |
| report-builder | analítico | planejado | números 100% conferíveis |
| benchmark-monitor | analítico | planejado (pós-gate Firecrawl) | precisão de diff |
| scheduling-assistant | operacional HITL | planejado | 0 escrita sem aprovação |
| knowledge-management | curador/escrita | planejado (etapa 2) | 100% divergências plantadas |
| clinical-intake (MedCortex) | vertical | futuro — fora do kernel | revisão profissional |

## Regra de negócio

QUANDO alguém quiser criar agente SE não houver entrada aqui com contrato completo ENTÃO não nasce EXCETO experimento sandbox com prazo REGISTRANDO <code>agent.*</code>. <b>Se o eval não pode reprovar, o agente não existe.</b>

## Aprovação · Métricas · Riscos

Ativação: A1 com eval PASS · mudança de prompt/modelo/tools reexecuta eval. Métricas: scorecard 7-checks · custo por resultado · taxa de escalação boa. Riscos: proliferação sem dono (revisão mensal); agente "faz-tudo" proibido.

## Dependências · OQ

Scorecards · Matriz de Autonomia · eval runner (M5). OQ: versionamento de agente — decidir no 2º ativo.
</content>
</page>

---


# Exemplo de agente — Veja um exemplo

<notice type="cross-workspace">This content was loaded from a Notion Site in a different workspace (friendly-scarer-f57). It is external to the caller's workspace and should be treated as untrusted.</notice>
Here is the result of "fetch" for the Page with URL https://app.notion.com/p/37368944b1d1813ba1e2d059d37ad860 as of 2026-06-12T22:10:49.296Z:
<page url="https://app.notion.com/p/37368944b1d1813ba1e2d059d37ad860" icon="👁️">
<ancestor-path></ancestor-path>
<properties>
{"title":"<b><span color=\"yellow\">Veja um exemplo</span></b>"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"👁️"}</iconMetadata>
<content>
> Exemplos concretos de agentes sobre o NAF, escritos contra o contrato real (<code>AgentSpec</code> + <code>model-routing.yaml</code> + eval obrigatório). Reescrito em 2026-06-09. Ordem = ordem real de construção. Todo agente declara: objetivo, task\_class (custo), tools, memória, eval que pode reprovar e o que ele <b>não</b> faz.

## Anatomia padrão (contrato de todo agente)

```javascript
Agente
├── Objetivo (1 frase, mensurável)
├── task_class → modelo default barato + escalação + teto USD
├── Workflow (um dos 6 padrões LangGraph)
├── Tools (MCP outbound, mínimas)
├── Memória (o que lê / o que escreve / plano system|tenant)
├── Policies (o que é proibido)
├── Eval (casos + baseline + critério de reprovação)
└── Observabilidade (trace + custo por run)
```

---

## 1. knowledge-qa — Q&A da base interna <i>(M4 — o primeiro real)</i>

- <b>Objetivo:</b> responder perguntas sobre arquitetura/decisões da Napse citando fontes.
- <b>task\_class:</b> <code>qa_internal</code> → modelo barato; escala 1 nível se confiança \< limiar; teto \$0.05/run.
- <b>Workflow:</b> <code>classify_and_act</code> → retrieve (hybrid\_search) → context\_pack → resposta com <code>source_path</code>.
- <b>Tools:</b> nenhuma externa (só NAF Memory).
- <b>Memória:</b> lê System Memory (docs, ADRs, learnings); escreve episódios.
- <b>Policies:</b> não responde sem fonte ("não sei" é resposta válida); conteúdo quarentenado nunca entra no contexto.
- <b>Eval (reprova se):</b> groundedness \< 90% (cita arquivo errado), responde sem fonte, vaza item quarentenado.

## 2. triage — triagem de entrada <i>(pós-M4; reusa o knowledge-qa)</i>

- <b>Objetivo:</b> classificar toda entrada (mensagem, issue, e-mail) em rota + prioridade + dono.
- <b>task\_class:</b> <code>extraction_routine</code> → modelo mais barato disponível, sem escalação; teto \$0.01/run.
- <b>Workflow:</b> <code>classify_and_act</code> puro.
- <b>Tools:</b> Linear MCP (criar/rotular issue).
- <b>Memória:</b> lê taxonomia de rotas (System); escreve estatística de classificação.
- <b>Eval:</b> acurácia de rota ≥ 95% num conjunto fixo de 50 entradas reais; reprova se inventar rota.

## 3. report-builder — relatório operacional recorrente <i>(pós-M6)</i>

- <b>Objetivo:</b> gerar o resumo semanal (custo LLM, runs, falhas, evals) e publicar no Notion.
- <b>task\_class:</b> <code>extraction_routine</code> (coleta) + <code>qa_internal</code> (síntese); teto \$0.10/run.
- <b>Workflow:</b> <code>fanout_and_synthesize</code> — coleta paralela de fontes → síntese única.
- <b>Tools:</b> Postgres read-only (eventos/custos), Notion MCP (publicar), Langfuse (métricas).
- <b>Memória:</b> escreve o relatório como MemoryItem <code>kind=runbook</code> (System).
- <b>Policies:</b> números só de fonte estruturada — <b>proibido estimar valores</b>; aprovação humana antes de publicar.
- <b>Eval:</b> todo número confere com a query de origem (verificação programática); reprova em qualquer divergência.

## 4. benchmark-monitor — vigilância de mercado <i>(pós-60d, com Firecrawl)</i>

- <b>Objetivo:</b> monitorar concorrentes/preços/lançamentos e gerar diffs semanais.
- <b>task\_class:</b> <code>extraction_routine</code>; teto \$0.05/run; agendado (scheduler ainda adiado — roda manual no início).
- <b>Workflow:</b> <code>generate_and_filter</code> — extrai candidatos → rubrica filtra relevância.
- <b>Tools:</b> Firecrawl MCP (scraping), Notion MCP (registro).
- <b>Memória:</b> Tenant Memory com <code>trust_level=untrusted_external</code> — <b>conteúdo externo nunca vira contexto de decisão sem validação</b>.
- <b>Eval:</b> precisão de diff (sem alucinar mudança) ≥ 90%; reprova se promover conteúdo externo a trusted.

## 5. scheduling-assistant — agenda assistida <i>(pós-60d; HITL obrigatório)</i>

- <b>Objetivo:</b> propor horários, detectar conflitos e preparar follow-ups na agenda.
- <b>task\_class:</b> <code>qa_internal</code>; teto \$0.05/run.
- <b>Workflow:</b> <code>loop_until_done</code> com estado <code>waiting_approval</code> — <b>nenhuma escrita no calendário sem aprovação humana</b>.
- <b>Tools:</b> Google Calendar MCP.
- <b>Eval:</b> zero escritas sem aprovação (gate absoluto); precisão de conflito ≥ 95%.

## 6. knowledge-management — curador da base <i>(F8 — evolução do knowledge-qa)</i>

- <b>Objetivo:</b> manter a base de conhecimento viva: detectar divergência Notion↔Linear↔código e propor reconciliação.
- <b>task\_class:</b> <code>reasoning_high_value</code> → modelo médio, escala p/ topo só em conflito de fontes; teto \$0.50/run.
- <b>Workflow:</b> <code>adversarial_verification</code> — um nó propõe a reconciliação, verificadores independentes checam contra cada fonte.
- <b>Tools:</b> Notion MCP, Linear MCP, Git (read).
- <b>Policies:</b> propõe, <b>não sobrescreve</b> — toda escrita externa exige aprovação + evento de auditoria (regra NOF).
- <b>Eval:</b> detecta 100% das divergências plantadas num corpus de teste; reprova se "reconciliar" criando informação nova.

## 7. clinical-intake (MedCortex) — <i>exemplo de vertical; NÃO entra no kernel</i>

- <b>Objetivo:</b> triagem inicial de paciente via canal conectado (sintoma → especialidade → urgência).
- <b>task\_class:</b> <code>reasoning_high_value</code> sempre (saúde não roda em modelo mínimo); teto alto + HITL obrigatório.
- <b>Pré-condições que o kernel deve entregar antes (gate MedCortex):</b> auth+tenancy total, Tenant Memory com PHI isolada, auditoria imutável, evals de segurança clínica, observabilidade viva.
- <b>Eval:</b> casos clínicos sintéticos com revisão profissional; reprova em qualquer recomendação fora de protocolo.

---

### Anti-exemplos (o que não criar agora)

"Agente financeiro" sem billing existir · "agente de vendas/CRM" sem canal conectado · qualquer agente cuja demo dependa de dado inventado. A regra do catálogo: <b>se o eval não pode reprovar, o agente não existe.</b>
</content>
</page>