# Capability Spec — Lead Conversion & Recovery

**Versão:** 0.1  
**Status de maturidade:** DESIGNED — ainda não VALIDATED  
**Mercado inicial de validação:** saúde  
**Modelo de negócio:** Managed Business Capability  
**Data:** 03/12/2026

## 1. Definição

Lead Conversion & Recovery é uma capacidade empresarial que recebe oportunidades comerciais, garante seu tratamento operacional conforme regras acordadas, executa ações de contato e acompanhamento autorizadas, recupera oportunidades elegíveis e mantém evidência auditável do estado e do resultado de cada oportunidade.

A Napse não vende um chatbot, sequência de mensagens ou integração isolada. Vende a operação delimitada do fluxo de conversão e recuperação, com responsabilidades, níveis de serviço, tratamento de exceções e mensuração definidos.

**Primeiro mercado:** saúde.  
**Aplicação vertical inicial a validar:** solicitações de informação/agendamento, acompanhamento administrativo, conversão em agendamento e recuperação de oportunidades/horários. O subsegmento (clínicas independentes, grupos, centros diagnósticos etc.) ainda não está escolhido e deve ser decidido por evidência de comprador e prontidão operacional.

## 2. Arquitetura generalista por design

A Napse atende diferentes setores por meio de capacidades reutilizáveis, não por meio de uma solução monolítica para cada indústria.

Modelo de decomposição:

1. **Mercado/vertical:** saúde, alimentação, serviços profissionais, seguros, automotivo, hotelaria, serviços financeiros, bens de consumo, varejo, informática e outros.
2. **Capacidade empresarial:** Lead Conversion & Recovery.
3. **Processo configurado:** etapas, estados, regras de elegibilidade, SLAs, canais, permissões, handoffs e exceções.
4. **Componentes reutilizáveis:** captura, normalização, deduplicação, classificação operacional, roteamento, cadências, tarefas, conectores, eventos, auditoria, mensuração e relatórios.
5. **Configuração do cliente:** sistemas, campos, textos aprovados, horários, equipes, políticas, limites e regras particulares.

Generalismo não significa aceitar qualquer processo, cliente ou customização. Cada contrato precisa passar por critérios de frequência, valor econômico, repetibilidade, acesso a dados, capacidade de compra, risco e custo de operação.

A capacidade só pode ser chamada de replicável depois de implementações comparáveis demonstrarem reutilização, regressão e redução de esforço/custo marginal.

## 3. Resultado e unidade de operação

A unidade acompanhada é uma **oportunidade elegível** definida pelo cliente e formalizada no Capability Spec do contrato.

Cada oportunidade deve ter:
- identificador estável;
- origem e timestamp de entrada;
- critérios de elegibilidade aplicados;
- estado atual e histórico de transições;
- responsável operacional;
- próxima ação e prazo;
- tentativas e resultados de contato;
- resultado final ou motivo de encerramento;
- dependências e exceções;
- evidência de cada ação relevante.

Estados genéricos sugeridos:

`received → validated → eligible/ineligible → assigned → contacted → in_progress → converted/recovered/lost/closed`

Os nomes e transições devem ser configuráveis por vertical, sem alterar a semântica de auditoria.

## 4. Escopo funcional comum

A configuração contratada pode incluir:

1. Capturar oportunidades de fontes autorizadas.
2. Validar campos mínimos, deduplicar e identificar registros inválidos.
3. Aplicar critérios operacionais de elegibilidade aprovados pelo cliente.
4. Atribuir responsável e prazo.
5. Executar contatos e follow-ups em canais autorizados.
6. Monitorar ausência de resposta, atraso e falta de próximo passo.
7. Executar recuperação conforme cadências e políticas aprovadas.
8. Encaminhar decisões e exceções para humanos.
9. Registrar eventos, resultados, falhas e dependências.
10. Conciliar o resultado com o sistema oficial do cliente.
11. Reportar execução, qualidade, conversão, exceções e custo operacional.

A Napse deve executar diretamente todas as ações que estiverem dentro das permissões, regras e escopo contratados. Não basta gerar recomendações ou deixar tarefas sem owner. Quando uma ação depender do cliente, a Napse continua responsável por detectar, registrar, encaminhar, cobrar/escalar conforme SLA e reportar a dependência — mas não pode garantir uma decisão que não controla.

## 5. Perfil vertical inicial: saúde

**Hipótese:** aplicar a capacidade a solicitações administrativas de potenciais pacientes e pacientes, acompanhando o fluxo até agendamento, confirmação ou encerramento, incluindo recuperação de contatos e horários quando autorizado.

Possíveis eventos verticais:
- `inquiry_received`
- `administrative_eligibility_checked`
- `contact_attempted`
- `contact_completed`
- `appointment_options_sent`
- `appointment_booked`
- `appointment_confirmed`
- `appointment_cancelled`
- `appointment_rescheduled`
- `slot_recovered`
- `appointment_attended`
- `request_closed`
- `exception_opened`
- `exception_resolved`

Limites obrigatórios:
- O escopo inicial é administrativo/comercial, não clínico.
- Não diagnosticar, recomendar tratamento, realizar triagem clínica ou decidir prioridade médica.
- Regras de elegibilidade e mensagens são aprovadas pelo cliente e revisadas conforme contexto regulatório.
- Não acessar prontuário ou dado clínico quando a operação puder funcionar com dados mínimos de contato/agendamento.
- Antes de qualquer piloto com dados reais, mapear finalidade, papéis de controlador/operador, base legal, acessos, suboperadores, retenção, segurança, incidentes e instruções documentadas.
- Não inserir dados pessoais sensíveis em modelos ou serviços externos sem avaliação, autorização e controles específicos.

O subsegmento de saúde permanece uma decisão aberta. A escolha deve considerar volume, valor econômico por oportunidade, processo atual, sistema de agenda/CRM, acesso a dados, decisor, urgência e risco de implantação.

## 6. Responsabilidades operacionais

| Domínio | Napse | Cliente |
|---|---|---|
| Instrumentação e execução | Configura, opera e monitora o fluxo contratado | Concede acessos e mantém sistemas sob sua responsabilidade |
| Regras de negócio | Implementa regras aprovadas e sinaliza conflitos | Define e aprova regras, políticas e critérios |
| Contato administrativo | Executa ações autorizadas e registra evidências | Aprova conteúdo, canais, identidade e limites |
| Exceções | Detecta, classifica, encaminha, acompanha e escala | Decide casos reservados ao negócio e responde dentro do SLA acordado |
| Dados e segurança | Cumpre controles e instruções contratuais | Define finalidade e instruções como controlador quando aplicável; garante legitimidade dos dados |
| Resultado | Responde por execução, integridade, rastreabilidade e SLAs sob seu controle | Responde por oferta, capacidade, decisões comerciais/clínicas e dependências acordadas |

A matriz final depende da relação concreta entre as partes e deve ser revisada juridicamente; a tabela não substitui contrato ou análise de proteção de dados.

## 7. Mensuração

Separar quatro classes de indicador.

### 7.1 Entrega controlável pela Napse
- Cobertura de oportunidades elegíveis: elegíveis processadas ÷ elegíveis recebidas.
- Cumprimento do SLA de primeira ação: elegíveis com primeira ação dentro do prazo ÷ elegíveis sujeitas ao SLA.
- Completude de registro: oportunidades com owner, estado, próxima ação e desfecho registrados ÷ elegíveis.
- Execução correta: ações concluídas sem erro atribuível à operação ÷ ações executadas.
- Exceções: volume, idade, categoria, owner atual e tempo até resolução.
- Disponibilidade e falhas dos conectores dentro do escopo contratado.

### 7.2 Conversão influenciada
- Taxa de contato efetivo.
- Taxa de resposta.
- Taxa de conversão em agendamento/etapa seguinte.
- Oportunidades recuperadas segundo definição contratual.

### 7.3 Resultado do cliente
- Comparecimento/realização, cancelamento e falta, quando aplicável.
- Ocupação de capacidade/agenda.
- Receita efetivamente realizada associada aos eventos, quando a fonte permitir conciliação.

### 7.4 Economia da entrega
- Horas humanas por cliente e por oportunidade.
- Custo direto por oportunidade elegível e por conversão.
- Taxa de exceção e retrabalho.
- Custo de terceiros e infraestrutura.
- Margem de implantação e recorrente.

Para cada KPI registrar fórmula, numerador, denominador, exclusões, fonte, janela, frequência, owner e limitações de atribuição. Não usar “recuperado” sem definição operacional explícita.

## 8. Baseline e atribuição

Antes de prometer melhoria:
1. Identificar fontes e qualidade dos dados.
2. Definir período de baseline compatível com volume, sazonalidade e ciclo de conversão.
3. Conciliar estados do CRM/agenda com resultados reais.
4. Definir população elegível e exclusões.
5. Separar desempenho anterior, período de implantação e período de operação.
6. Documentar mudanças simultâneas em mídia, equipe, preço, oferta, agenda ou política.
7. Definir o que pode ser atribuído à Napse e o que é apenas correlacionado.

Se não houver histórico confiável, vender primeiro uma fase de instrumentação/baseline; não fabricar uma linha de base nem prometer lift.

## 9. SLA, aceite e garantia de entrega

O contrato deve definir por volume e faixa de complexidade:
- horário/cobertura de operação;
- SLA de ingestão e primeira ação;
- SLA de execução de follow-up;
- disponibilidade e limites dos sistemas integrados;
- tratamento e escalonamento de exceções;
- janela de suporte e severidade de incidentes;
- limites de volume e excedentes;
- dependências do cliente e prazos de resposta;
- exclusões, manutenção e contingência.

Os valores numéricos de SLA não são definidos neste documento: devem ser calculados a partir do processo observado, recursos disponíveis, dependências e custo. Não prometer 24/7 sem capacidade contratada para isso.

Critérios de aceite mínimos:
- testes de ponta a ponta aprovados com casos normais e de exceção;
- reconciliação entre eventos Napse e sistema oficial do cliente;
- evidência de ações executadas;
- alertas e escalonamentos testados;
- falhas de integração e fallback testados;
- permissões e trilha de auditoria verificadas;
- baseline e dashboard aprovados;
- runbook e owners nomeados;
- rollback/pausa operacional testados.

## 10. Economia e embalagem comercial

Modelo:
1. **Discovery pago:** processo, dados, baseline, risco, escopo e business case.
2. **Implementação:** integração/configuração, testes, treinamento e aceite.
3. **Managed Service:** execução contínua, monitoramento, exceções, reporting e melhoria.
4. **Performance fee opcional:** somente com baseline, atribuição, janela, fonte, exclusões e teto acordados.

A precificação deve considerar volume de oportunidades, canais, sistemas, horários, complexidade, taxa de exceção, necessidade humana e custo de terceiros. Definir faixas e limites; não oferecer operação ilimitada.

## 11. Estratégia de validação comercial

**Primeiro lote:** conversar com cinco compradores do mercado de saúde, conforme o plano de validação já definido. Não contar curiosidade ou elogio como validação.

Para cada conversa, registrar:
- papel e autoridade de compra;
- processo atual e episódio recente de falha;
- volume e frequência;
- impacto operacional/econômico;
- sistemas e qualidade dos dados;
- custo e solução atual;
- urgência e gatilho de compra;
- objeções e alternativas consideradas;
- disposição a pagar e formato de contratação;
- acesso a dados e owner para um piloto;
- próximo passo concreto.

Evidências fortes: acesso autorizado a dados/processo, pedido de proposta, compromisso com diagnóstico pago, piloto pago ou contratação. Opiniões positivas sem próximo passo são evidência fraca.

Após cinco conversas, decidir: continuar, estreitar subsegmento, alterar o processo-alvo, ajustar escopo/preço ou abandonar a hipótese. Não construir software novo antes de confirmar problema, comprador e condições de compra.

## 12. Gates de maturidade

- **CONCEPTUAL:** problema/capacidade descritos.
- **DESIGNED:** escopo, workflow, KPI, baseline, responsabilidades, SLA e critérios de aceite especificados.
- **VALIDATED:** compradores confirmam dor, urgência e disposição a pagar; condições de dados e piloto são reais.
- **IMPLEMENTED:** configuração e integrações instaladas e aceitas.
- **OPERATIONAL:** serviço executa com SLA, evidência, exceções e custo medidos.
- **REPLICABLE:** múltiplas implementações comparáveis demonstram reuso, regressão e redução de custo/tempo marginal.

**Status atual deste documento: DESIGNED em nível inicial. Não declarar VALIDATED, IMPLEMENTED, OPERATIONAL ou REPLICABLE.**

## 13. Próximas decisões

1. Qual subsegmento de saúde será abordado primeiro?
2. Qual etapa do fluxo apresenta perda mais cara e controlável?
3. Quais canais e sistemas aparecem nos cinco compradores?
4. Que ações a Napse pode executar diretamente com autorização?
5. Quais exceções exigem equipe do cliente?
6. Qual KPI primário é mensurável com dados disponíveis?
7. Qual volume e janela sustentam uma operação economicamente viável?
8. Qual é o custo real de discovery, implantação e operação?
