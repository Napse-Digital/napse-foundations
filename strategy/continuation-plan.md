# Plano de continuidade — Bootstrap Napse

**Versão:** 0.1  
**Atualizado:** 03/12/2026  
**Estado de partida:** capacidade Lead Conversion & Recovery em DESIGNED; validação comercial ainda não iniciada.  
**Objetivo:** transformar os documentos estratégicos em evidência de compra, um escopo operacional entregável e uma decisão explícita de investimento.

Este plano é a sequência de execução do bootstrap. Não é autorização para desenvolver uma plataforma, contratar infraestrutura ou declarar a capacidade validada.

## 1. Regras de execução

1. Saúde é o primeiro mercado de validação, não o limite setorial da Napse.
2. A capacidade é transversal; cada processo vertical e cliente exige configuração e limites próprios.
3. A primeira aplicação em saúde é administrativa/comercial. Não executar diagnóstico, triagem clínica, orientação médica ou decisões assistenciais.
4. Investigar o processo atual antes de apresentar a oferta.
5. Não usar elogio, curiosidade ou reunião realizada como prova de demanda.
6. Não desenvolver software novo antes de evidência de problema, comprador e condições de compra.
7. Na ausência de tecnologia validada, simular e operar manualmente o fluxo com dados fictícios ou minimizados/autorizados.
8. Separar entrega controlada pela Napse, conversão influenciada e resultado dependente do cliente.
9. Não acessar dados reais de saúde antes da avaliação de finalidade, papéis, base legal, acesso, minimização, retenção, suboperadores e segurança.

## 2. Sequência de trabalho

### F0 — Integridade documental e decisão de escopo
**Estado:** documentação-base criada; indexação central sendo consolidada.

- [x] Registrar Capability Spec e roteiro de validação no diretório estratégico.
- [x] Preservar o estado DESIGNED; não declarar validação.
- [x] Manter generalismo por design e saúde como mercado inicial.
- [ ] Revisar briefing institucional e registro de claims antes de qualquer alteração pública.
- [ ] Confirmar que o PR e os índices apontam para os documentos canônicos.

**Saída:** vault navegável e uma única fonte de verdade para estratégia, capacidade e validação.

### F1 — Preparar pipeline de compradores
**Prioridade:** P0  
**Objetivo:** conseguir cinco entrevistas qualificadas, não apenas montar uma lista.

- Construir uma lista inicial de 10–15 organizações de saúde para suportar a conversão em cinco conversas.
- Não presumir que o subsegmento vencedor já foi escolhido. Registrar tipo de organização, porte/unidades, perfil do processo e hipótese de contato.
- Identificar, por organização, um decisor econômico e/ou owner operacional que conheça o fluxo.
- Preparar abordagem individual baseada em problema operacional; não vender automação genérica nem prometer aumento de conversão.
- Registrar tentativas, resposta, indicação, reunião marcada, objeção e próximo passo.
- Manter os cinco registros oficiais no roteiro de validação de compradores de saúde.

**Saída:** cinco conversas agendadas ou uma análise explícita do bloqueio de acesso/canal.

**Gate:** não avançar para construção de solução por falta de resposta; ajustar lista, mensagem ou canal e continuar discovery.

### F2 — Executar cinco entrevistas
**Prioridade:** P0  
**Objetivo:** entender o processo e testar a existência de dor econômica urgente.

Em cada conversa:
1. Começar pelo último episódio real de lead/oportunidade perdido, atrasado ou sem follow-up.
2. Mapear origem, etapas, responsáveis, tempos, exceções e encerramento.
3. Quantificar volume, frequência e impacto; anotar a fonte e o método, não aceitar estimativas como dado auditado.
4. Identificar CRM, agenda, canais, exportações, APIs e fonte oficial.
5. Entender solução atual, custo, tentativas anteriores e motivo de falha.
6. Identificar comprador, owner diário, orçamento, urgência e ciclo de compra.
7. Só então apresentar a hipótese de operação gerenciada.
8. Pedir próximo passo concreto, com responsável e data.

Classificar cada entrevista de E0 a E4 conforme o roteiro. Não somar cinco entrevistas como estatística de mercado.

**Saída:** cinco registros completos, evidências citadas pelo entrevistado e próximos passos.

**Gate:** se não houver dor recorrente, volume ou comprador, ajustar subsegmento/processo antes de especificar integração.

### F3 — Síntese e decisão comercial
**Prioridade:** P0  
**Objetivo:** decidir com evidência se a hipótese merece piloto.

- Comparar padrões e divergências entre os cinco compradores.
- Separar fatos observados, declarações, estimativas, hipóteses e lacunas.
- Identificar processo e subsegmento onde a dor é mais recorrente e controlável.
- Identificar quem compra, quem opera e quem autoriza dados.
- Registrar objeções, alternativas e disposição a pagar.
- Procurar evidência forte: acesso autorizado, solicitação de proposta, diagnóstico pago ou piloto pago.

**Saída:** decisão registrada como CONTINUAR, ESTREITAR, AJUSTAR ou ABANDONAR.

**Gate mínimo para continuar:** problema repetível, impacto mensurável, owner, acesso legítimo viável, ações executáveis pela Napse e pelo menos um próximo passo comercial concreto. Um sinal isolado não valida o mercado.

### F4 — Desenhar a operação mínima entregável
**Prioridade:** P1, condicionada ao gate F3  
**Objetivo:** converter o processo observado em uma operação que a Napse consegue controlar.

- Atualizar o Capability Spec com processo real, estados, eventos, elegibilidade e exceções.
- Definir uma unidade operacional e fonte oficial de verdade.
- Escolher um KPI primário controlável pela Napse (ex.: cobertura ou cumprimento do SLA de primeira ação), com fórmula, denominador, exclusões, fonte, janela e owner.
- Definir indicadores de conversão influenciada e resultados do cliente separadamente.
- Delimitar ações executadas diretamente, dependências do cliente, aprovações e escalonamentos.
- Definir horário de cobertura, limites de volume, SLAs, fallback, pausa/rollback e critérios de aceite a partir do processo e do custo observados.
- Desenhar fluxo manual assistido antes de automatizar.
- Testar casos normais e de exceção com dados fictícios ou sintéticos.

**Saída:** runbook operacional, matriz de responsabilidades, plano de mensuração e critérios de aceite.

**Gate:** não iniciar piloto com dados reais sem autorização, avaliação de dados/segurança e owner do cliente.

### F5 — Economia e proposta de piloto
**Prioridade:** P1, condicionada a F3 e F4

- Medir horas de discovery, configuração, implantação, QA, gestão, operação e suporte.
- Levantar custo-hora carregado, infraestrutura, IA/APIs, canais, licenças e terceiros.
- Calcular custo de implantação, custo mensal, preço mínimo e margem.
- Definir escopo, volume, sistemas, canais, horário, SLA, exclusões, dependências e change request.
- Oferecer discovery pago ou piloto pago com critério de sucesso e aceite.
- Não cobrar performance fee antes de baseline, atribuição, janela e fonte confiável.

**Saída:** proposta/SOW com preço sustentável, responsabilidades e condições explícitas.

**Gate:** não subsidiar operação ilimitada nem absorver customização sem orçamento.

### F6 — Piloto, mensuração e decisão de produto
**Prioridade:** somente após compromisso comercial e condições de dados

- Instrumentar baseline e reconciliar CRM/agenda com a fonte oficial.
- Executar piloto em escopo limitado e com supervisão humana definida.
- Registrar cada evento, ação, falha, exceção, dependência e resultado.
- Medir SLA e qualidade da execução sob controle da Napse.
- Medir conversão e resultado do cliente sem atribuição indevida.
- Medir horas humanas, custo por oportunidade, taxa de exceção e margem.
- Comparar plano e realizado; registrar incidentes e mudanças.
- Decidir manter, corrigir, interromper ou expandir.

**Saída:** relatório de piloto e atualização de maturidade.

**Gate:** só declarar IMPLEMENTED após aceite; OPERATIONAL após execução e custos medidos; REPLICABLE após repetições comparáveis demonstrarem reuso e queda de custo/tempo marginal.

## 3. Backlog priorizado

| ID | Tarefa | Prioridade | Dependência | Evidência de conclusão |
|---|---|---|---|---|
| NAP-01 | Revisar indexação e claims do vault | P0 | Nenhuma | Links canônicos e claims coerentes |
| NAP-02 | Montar lista de 10–15 organizações e contatos | P0 | NAP-01 | Lista com hipótese e owner por conta |
| NAP-03 | Executar abordagem e agendar cinco conversas | P0 | NAP-02 | Cinco reuniões qualificadas ou bloqueio documentado |
| NAP-04 | Conduzir e registrar cinco entrevistas | P0 | NAP-03 | Cinco registros preenchidos e evidências classificadas |
| NAP-05 | Consolidar decisão de mercado/capacidade | P0 | NAP-04 | Decisão CONTINUAR/ESTREITAR/AJUSTAR/ABANDONAR |
| NAP-06 | Atualizar Capability Spec com processo real | P1 | NAP-05 | Spec baseado em evidência |
| NAP-07 | Definir runbook, KPI, baseline e controles | P1 | NAP-06 | Operação testável e responsabilidades claras |
| NAP-08 | Calcular economia e proposta de piloto | P1 | NAP-07 | Custo/preço/margem e SOW revisáveis |
| NAP-09 | Executar piloto pago e avaliar | P2 | NAP-08 + autorização | Relatório com execução, qualidade, economia e decisão |

## 4. Critério de sucesso do próximo ciclo

O próximo ciclo termina quando:
- cinco entrevistas foram realizadas e registradas;
- a evidência foi classificada sem inflar interesse em intenção de compra;
- existe uma decisão explícita sobre segmento/processo;
- existe ao menos um próximo passo comercial concreto, ou a hipótese foi ajustada/pausada com motivo;
- nenhuma construção de software foi antecipada sem validação.

**Próxima ação imediata:** montar a lista de 10–15 organizações de saúde e iniciar a abordagem para converter cinco entrevistas. A seleção geográfica e o canal de prospecção devem ser definidos a partir da estratégia comercial efetivamente escolhida, não presumidos neste documento.
