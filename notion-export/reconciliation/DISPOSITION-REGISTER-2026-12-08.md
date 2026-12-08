# Registro de Disposição — Conteúdo Notion Napse

**Data:** 2026-12-08  
**Interpretação:** “descartado” significa removido do conjunto de conhecimento operacional ativo ou reclassificado como histórico. Nenhum conteúdo foi apagado no Notion ou nos repositórios.

## Preservar como conhecimento ativo (após revisão de estado)

| Conteúdo | Tratamento |
|---|---|
| NOF como metodologia operacional | Preservar; atualizar autoridade, remover dependência de Linear e alinhar à regra NOF/Coordinator/NAF Runtime |
| NAF como fundação genérica de agentes | Preservar; atualizar status conforme PR #13/#14, skills e CI atual |
| Modelo de memória semântica/episódica/procedimental/analítica | Preservar como modelo conceitual; validar mapeamento preciso com implementação e schemas atuais |
| Separação entre NAF, Napse Core, Chavess e Napse Digital Desktop | Preservar; ajustar a nomenclatura antiga AgentCortex/Cortex Runtime |
| Critérios de eval, autonomia, aprovação e auditoria | Preservar; alinhar a código, policies e evidência atual |
| MedCortex como possibilidade de vertical administrativa/comercial | Preservar em avaliação; não tratar hipóteses e preço como validados |
| DNA Visual e princípios de marca | Preservar o material útil; conferir tokens/assets de GitHub antes de declarar canônico |
| Taxonomias de entidades/eventos e glossário | Preservar como candidatos a contratos; reconciliar nomes e tipos com `naf_sdk.contracts` e migrations |

## Reclassificar como histórico/legado (não usar para decisões novas)

| Conteúdo/termo | Por que saiu do uso ativo | Ação nesta exportação |
|---|---|---|
| ClinicCortex como vertical/produto | Notion posterior retirou a posição comercial; repositório está praticamente vazio | Preservado em snapshots; classificado como legado |
| ClinicCortex como camada atual de observabilidade | Nome conflita com a reconciliação posterior; operação interna deve ser descrita funcionalmente como auditoria/governança | Termo descontinuado para arquitetura atual |
| Cortex Intelligence Layer como código existente | Diagramas antigos descrevem engines que não existem no NAF atual | Preservado como visão histórica/futura |
| AgentCortex/MemoryCortex/FlowCortex/ContextCortex como camadas operacionais atuais | São conceitos reservados a CortexOS futuro | Não usar para afirmar implementação atual |
| Napse OS | Glossário Notion o marca como nome morto/conflitante | Não reutilizar em documentos novos |
| SDK skills como termo ambíguo | Notion/NAF tech spec tentou distinguir runtime services e build-time skills; documentação precisa usar nomes inequívocos | Registrar conflito terminológico; nomear cada uma das seis implementações pelo ID/skill |
| Napse Digital Desktop como sinônimo de NAF ou runtime | Desktop é control plane humano; runtime permanece NAF | Manter fronteira explícita |
| preços e KPIs de Napse Studio/MedCortex | São rotulados como hipóteses no material | Não reaproveitar como preço, desempenho ou compromisso aprovado |
| roadmap de 60 dias M1–M7 baseado em 2026-06-10 | Marcos/datas ficaram atrás do estado Git atual | Manter apenas como histórico; status técnico atualizado no Git |
| Notion/Linear como fonte hierárquica de verdade | Contradiz a regra atual de GitHub-first e a decisão de não usar Linear | Retirar da governança atual |

## Não importar como decisões aprovadas

| Item | Razão |
|---|---|
| `napse-foundations#1` — Managed Business Capabilities | PR draft; é proposta estratégica, não política aprovada |
| `napse-foundations#3` — Creative Engine | PR aberta; a branch não está em `main` |
| `napse-foundations#4` — Client Experience Engineering | PR draft; não está em `main` |
| `Naf-Sdk#17` — task intake preview | PR draft; commit real depende de adapter autenticado |
| `Naf-Sdk#21` — Deep Agents | PR draft de planejamento; sem alteração de runtime |

Essas propostas devem permanecer acessíveis para revisão, mas não devem ser copiadas para a documentação normativa como se já tivessem sido aprovadas.

## Conteúdo vazio ou com valor operacional insuficiente

- Páginas PsicCortex, EsteticCortex, VetCortex e FisioCortex foram encontradas vazias; preservadas como evidência, não preenchidas.
- NutriCortex tinha apenas uma nota de estacionamento; preservada como ideia arquivada.
- A página “Comece aqui” contém um posicionamento antigo de agência/IA, portfólio e ferramentas Notion/Linear/GitHub; manter como snapshot histórico, não onboarding vigente.
- A antiga página DNA Visual tem diagramas gerais de 7 camadas e referência a Napse OS e Cortex product lines; manter como material histórico de marca/arquitetura, não mapa atual do sistema.

## Não foi descartado

- Nenhuma página do Notion foi apagada.
- Nenhum repositório ou branch foi excluído.
- Nenhuma PR draft foi fechada.
- Nenhum preço/hipótese foi sobrescrito; apenas classificado como não validado.
- Nenhum conteúdo de bancos de dados foi considerado vazio por falta de acesso às linhas.
