# Napse — Modelo Operacional Reconciliado

**Data:** 2026-12-08  
**Status:** síntese de trabalho baseada nas decisões disponíveis; as propostas ainda em PR draft estão identificadas como não aprovadas.

## Tese operacional

A Napse transforma problemas operacionais delimitados em capacidades empresariais mensuráveis e sustentáveis. A unidade de engenharia não começa por um agente, modelo ou software; começa pelo processo, pelas regras de negócio, pelas responsabilidades, pelos dados e pela economia da operação.

A capacidade deve ser operada com evidências: entradas, estados, regras, ações, exceções, aprovações, resultados, métricas e custo. Componentes reutilizáveis são extraídos a partir de repetição comprovada, nunca apenas porque uma arquitetura os prevê.

## Generalista por capacidade

A empresa pode atuar em diferentes setores quando consegue reutilizar uma mesma capacidade de negócio configurada por processo e contexto. Generalismo não significa aceitar qualquer vertical, qualquer customização ou qualquer risco. A entrada em cada domínio depende de frequência, valor econômico, repetibilidade, acesso a dados, comprador, capacidade de entrega e risco regulatório.

Saúde é o primeiro mercado de validação indicado nas propostas recentes, não uma restrição permanente de mercado. O subsegmento e o comprador ainda precisam ser validados por evidência de compra.

## Cadeia de entrega

1. Demanda e qualificação.
2. Discovery do processo real, usuários, sistemas, regras, dados e exceções.
3. Mapeamento do fluxo e definição do problema mensurável.
4. Análise econômica e baseline.
5. Arquitetura e Capability Spec.
6. Contrato, escopo, responsabilidades, SLA e critérios de aceite.
7. Implementação e integração.
8. Testes determinísticos, evals e validação humana.
9. Deploy autorizado, handoff e rollback.
10. Operação gerenciada, medição, suporte e aprendizagem.

Uma etapa só está concluída quando existe evidência verificável. Um documento, mock, tela, demo ou commit por si só não prova resultado operacional.

## Oferta e responsabilidade

Uma formulação recente de negócio descreve a Napse como responsável por engenharia e implementação de capacidades operacionais, podendo assumir operação técnica contínua quando contratada. A fronteira exata entre execução da Napse e operação empresarial do cliente deve ser fixada por capability spec e contrato por caso.

A proposta de Managed Business Capabilities em `napse-foundations#1` ainda é uma PR draft. Ela não deve ser considerada decisão corporativa aprovada. O seu Capability Spec de Lead Conversion & Recovery está explicitamente como DESIGNED, ainda não VALIDATED.

## Linhas de trabalho — papéis, não alegações de produto pronto

| Linha | Papel proposto | Limite de alegação |
|---|---|---|
| Napse Studio | Caixa: diagnóstico, implantação e operação assistida | Oferta, ticket e margem ainda exigem validação; preços Notion são hipóteses |
| Napse Agents | Demonstrações e capacidades/agentes especializados como canal de conversão | Não anunciar marketplace ou agentes de produção sem contrato, eval e disponibilidade demonstrada |
| Napse Academy | Conteúdo educacional e autoridade a partir de experiência real | Métricas e casos devem ser auditáveis ou rotulados como simulação/hipótese |
| Napse Labs | Pesquisa e experimentação governada | Experimento deve ter hipótese, métrica, prazo e critério de interrupção |

Essas linhas são uma arquitetura de distribuição e operação sugerida nos materiais Notion. Status, orçamento e cadência devem ser atualizados à luz da capacidade real do fundador/time.

## Regra de engenharia e produto

- Problema e processo antes de agente/modelo.
- Determinístico antes de probabilístico quando a regra puder ser codificada.
- Humano decide ações sensíveis, financeiras, clínicas, públicas ou irreversíveis, salvo autorização futura explicitamente delimitada.
- Provedores são adapters substituíveis; nenhum fallback cloud silencioso.
- Modelo, tool, policy, workflow, memória ou prompt alterados invalidam eval anterior do agente correspondente.
- Reuso exige separação dos ativos e dados do cliente, direitos de propriedade intelectual e testes de regressão.
- Não criar nova infraestrutura, microserviço, vertical ou runtime sem uma necessidade comprovada e valor econômico.

## Saúde — limites adicionais

Na primeira aplicação em saúde, o escopo proposto é administrativo/comercial. Não incluir diagnóstico, triagem clínica, recomendação terapêutica, priorização médica ou decisão assistencial. Minimizar dados sensíveis e não enviar PHI a modelos/provedores sem avaliação, autorização, controles e contrato aplicáveis.

## Economia e claims

- Preços vistos no Notion são hipóteses, não transações comprovadas.
- Custos de trabalho do fundador devem ser tratados como custo real.
- Medir horas, infraestrutura, uso de modelos, terceiros, suporte, exceções, retrabalho e margem por implantação e recorrência.
- Não declarar ROI, redução de custo, crescimento ou taxas de conversão sem fonte, baseline, janela, fórmula e atribuição verificáveis.
- Não escalar mídia paga ou infraestrutura paga sem autorização e análise econômica.

## Aquisição

A proposta recente favorece fluxo digital, self-service e assíncrono, com reunião síncrona opcional e excepcional. Isso é coerente com a preferência por baixa dependência de reuniões, mas o canal e conversões ainda precisam ser testados. Não apresentar processo de aquisição repetível como comprovado sem funil e evidência.

## Produto/tecnologia

- NAF: base genérica de agentes, memória, skills e workflows em evolução.
- Napse Digital Desktop: superfície de controle humano e observabilidade; manter separada conceitualmente do runtime.
- Chavess: toolkit opcional para coding agents, não runtime universal.
- MedCortex: vertical administrativa/comercial em avaliação; sem afirmar prontidão de produção sem auditoria do código, segurança, integrações e operação.
- CortexOS: futuro; extração somente após uso repetido, estabilidade, eval própria, dono, consumidores e gate global.
- ClinicCortex: nome legado/arquivado, não oferta comercial atual.

## Indicadores mínimos por capacidade

Cada Capability Spec deve declarar KPI primário, indicadores de qualidade, baseline e período, fonte de dados, numerador/denominador, exclusões, owner, cadência, limites de atribuição, custo por unidade, margem e critério de aceite.

Indicadores gerais úteis: tempo até primeira ação, cobertura de casos elegíveis, cumprimento de SLA, integridade/completude de registro, taxa de exceção, retrabalho, conversão influenciada, horas humanas por cliente, custo por unidade e margem recorrente.

## Decisões que permanecem pendentes

1. Aprovar ou rejeitar formalmente a tese Managed Business Capabilities e sua fronteira de responsabilidade.
2. Escolher o primeiro subsegmento de saúde com evidência do comprador e do processo.
3. Validar a capacidade Lead Conversion & Recovery por discovery/primeiro piloto antes de chamá-la de oferta validada.
4. Definir a autoridade entre o Desktop separado e a cópia `apps/desktop` no NAF monorepo.
5. Definir critérios e momento de promoção de Studio/Agents/Academy/Labs de linhas de trabalho para produtos/ativos formalmente aprovados.
6. Fixar contrato, DPA/LGPD, SLA, responsabilidades e política de dados antes de qualquer piloto com dados reais.
