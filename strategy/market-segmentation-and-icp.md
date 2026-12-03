# Segmentação e ICP — Napse

**Status:** estratégia de mercado generalista; mercado inicial definido, ICP de entrada ainda em validação.  
**Última revisão:** 03/12/2026.

## 1. Princípio estratégico

A Napse é **generalista por design**. O mercado endereçável não é limitado a uma indústria: saúde, cafeterias e alimentação, corretoras, advocacias, seguradoras, concessionárias, redes de hotel, serviços financeiros, bens de consumo, varejo, informática, lojas de cadeiras gamer e outros setores podem contratar capacidades da Napse.

A generalização ocorre no nível da empresa e do portfólio de capacidades; a especialização ocorre na definição e operação de cada capacidade e na configuração por setor/cliente. Não significa aceitar qualquer demanda ou reconstruir a solução do zero.

**Saúde é o primeiro mercado de entrada.** Isso define a ordem de validação comercial, não exclusividade nem limite de expansão.

## 2. Arquitetura de mercado

| Camada | Definição | Exemplo |
|---|---|---|
| Mercado/vertical | Contexto do comprador, regras e sistemas | Saúde, seguros, hotelaria, varejo |
| Capacidade empresarial | Resultado operacional repetível vendido pela Napse | Lead Conversion & Recovery |
| Processo | Fluxo específico em que a capacidade opera | Lead-to-appointment em saúde |
| Configuração | Regras, canais, integrações, dados, permissões e exceções | Agenda, CRM, WhatsApp, horários, equipe |
| Componentes reutilizáveis | Mecanismos que acumulam eficiência entre clientes | Captura, roteamento, cadências, eventos, auditoria, mensuração |

A Napse não deve confundir capacidade transversal com workflow universal. Os processos e obrigações de cada setor precisam ser mapeados e configurados.

## 3. Critérios de ICP aplicáveis a qualquer setor

Pontuar cada critério de 0 a 2. O score é um instrumento inicial de qualificação, não uma regra validada; calibrar após as primeiras conversas.

| Critério | 0 | 1 | 2 |
|---|---|---|---|
| Dor econômica | Não identificada | Intuição do gestor | Perda/custo observável |
| Frequência | Esporádica | Semanal | Diária ou alto volume |
| Dados | Inexistentes/inacessíveis | Parciais | Acessíveis e utilizáveis |
| Patrocinador | Sem decisor | Influenciador | Decisor ativo |
| Capacidade de compra | Não demonstrada | Incerta | Compatível com serviço gerenciado |
| Processo repetível | Caso único | Parcialmente repetível | Fluxo estável e repetido |
| Dependências | Sem cooperação | Acesso parcial | Sistemas, time e regras acessíveis |

**Red flags não compensáveis:** ausência de autorização para dados; impossibilidade de estabelecer baseline; ausência de owner do lado do cliente; exigência de autonomia sem supervisão; risco regulatório/segurança sem mitigação; customização sem orçamento; expectativa de resultado que depende integralmente de decisões fora do controle da Napse.

## 4. Mercado inicial: saúde

O primeiro ciclo comercial deve abordar compradores de organizações de saúde para validar a capacidade **Lead Conversion & Recovery** em processos administrativos de aquisição/atendimento e agendamento.

Hipótese de processo a investigar:
- solicitação ou lead recebido;
- identificação e validação administrativa;
- contato e follow-up;
- agendamento;
- confirmação;
- cancelamento/reagendamento;
- recuperação de contato ou horário;
- desfecho conciliado com o sistema da organização.

Não escolher antecipadamente clínicas independentes, grupos, odontologia, centros diagnósticos ou hospitais como subsegmento vencedor. A seleção deve sair das cinco conversas iniciais e considerar volume, dor, valor econômico, decisor, dados, sistemas, risco e disposição a pagar.

**Limite:** primeiro escopo é administrativo/comercial. Não incluir diagnóstico, triagem clínica, orientação médica ou decisão assistencial. Dados de saúde exigem análise específica de finalidade, papéis, base legal, acesso, minimização, retenção, suboperadores e segurança antes de qualquer piloto com dados reais.

## 5. Outros mercados endereçáveis

A expansão pode alcançar:
- Alimentação, cafeterias e restaurantes.
- Corretoras, seguradoras e serviços financeiros.
- Advocacia e serviços profissionais.
- Concessionárias e serviços automotivos.
- Redes de hotel e hospitalidade.
- Bens de consumo e varejo.
- Informática e lojas especializadas, incluindo cadeiras gamer.
- Outros negócios com processos repetíveis e valor mensurável.

Esses são mercados potenciais, não ICPs validados. A priorização futura deve usar o mesmo scorecard e evidência de compra.

## 6. Buyer committee e gatilhos

Possíveis compradores/owners variam por setor:
- CEO/founder: crescimento dependente do fundador, falta de previsibilidade, custo de expansão.
- COO/diretor de operações: retrabalho, fila, atraso, SLA quebrado, capacidade ociosa.
- Diretor comercial/receita: leads sem follow-up, baixa conversão, pipeline sem visibilidade.
- Gestor de atendimento/agendamento: abandono, demora, faltas, cancelamentos e pendências.
- Líder de unidade/rede: inconsistência entre unidades e ausência de indicadores comparáveis.

Gatilhos: aumento de volume, abertura de unidade, nova campanha/canal, CRM/ERP implantado, troca de sistema, crescimento sem contratação proporcional, queda de conversão, backlog, churn, faltas ou perda recorrente de oportunidades.

## 7. Plano de validação comercial imediato

**Lote inicial: cinco compradores de saúde.**

Cada entrevista deve registrar:
1. Cargo, autoridade e papel na compra.
2. Episódio real recente em que uma oportunidade ficou sem tratamento ou foi perdida.
3. Volume e frequência.
4. Processo e ferramentas atuais.
5. Impacto operacional/econômico e método de cálculo.
6. Solução atual e custo de mantê-la.
7. Urgência e evento que dispara a compra.
8. Disposição a pagar e modelo de contratação.
9. Acesso a dados, sistemas e owner para piloto.
10. Próximo passo concreto.

Evidência forte: compromisso com diagnóstico pago/piloto pago, pedido de proposta, acesso autorizado a processo/dados ou contratação. Elogio e interesse genérico não validam demanda.

Após cinco conversas, decidir: continuar, estreitar subsegmento, alterar o processo-alvo, ajustar escopo/preço ou abandonar a hipótese. Não desenvolver software novo antes dessa validação.

## 8. Maturidade da expansão

- **CONCEPTUAL:** mercado/capacidade descritos.
- **DESIGNED:** processo, escopo, KPI, baseline, responsabilidades e operação especificados.
- **VALIDATED:** compradores e condições reais de compra confirmados.
- **IMPLEMENTED:** implantação aceita.
- **OPERATIONAL:** execução, SLA, qualidade, exceções e custo medidos.
- **REPLICABLE:** implementações comparáveis demonstram reuso e redução de custo/tempo marginal.

A Napse pode manter vários mercados no horizonte sem declarar todos validados ou operacionais.
