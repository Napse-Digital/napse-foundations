# Plano de continuidade — Bootstrap Napse

**Versão:** 0.2  
**Atualizado:** 03/12/2026  
**Estado de partida:** capacidade Lead Conversion & Recovery em DESIGNED; validação comercial ainda não iniciada.  
**Objetivo:** transformar os documentos estratégicos em evidência de compra, um escopo operacional entregável e uma decisão explícita de investimento.

Este plano é a sequência canônica de execução. Não autoriza desenvolver uma plataforma, contratar infraestrutura ou declarar a capacidade validada.

## 1. Regras de execução

1. Saúde é o primeiro mercado de validação, não o limite setorial da Napse.
2. A capacidade é transversal; cada processo vertical e cliente exige configuração e limites próprios.
3. A primeira aplicação em saúde é administrativa/comercial. Não executar diagnóstico, triagem clínica, orientação médica ou decisões assistenciais.
4. A aquisição da Napse deve ser **Digital-First, Self-Service e Async-First**. Reunião não é etapa obrigatória nem critério de progresso.
5. O cliente deve conseguir descobrir a oferta, solicitar, fornecer contexto, receber diagnóstico/proposta e avançar sem reunião, sempre que as informações e o risco permitirem.
6. Manter dois caminhos compatíveis: **self-service** (cliente conduz o fluxo digital) e **assistido** (apoio assíncrono da Napse). O cliente escolhe quando possível.
7. Reunião síncrona é opcional e excepcional: quando solicitada pelo cliente, quando uma lacuna crítica não puder ser resolvida por escrito ou quando risco/valor justificar. Não exigir presença do fundador; eventual delegação é possibilidade futura, não premissa operacional.
8. Não presumir equipe comercial, parceiros ou agentes já implementados. O desenho inicial deve funcionar com o fundador trabalhando solo e ferramentas simples.
9. Começar com páginas, formulários, documentos, e-mail/mensagens e revisão humana nos bastidores. Automatizar tarefas repetíveis apenas depois de evidência de volume, estabilidade e retorno.
10. Investigar o processo atual antes de apresentar a oferta.
11. Não usar elogio, curiosidade, número de reuniões ou formulário iniciado como prova de demanda.
12. Não desenvolver software novo antes de evidência de problema, comprador e condições de compra.
13. Na ausência de tecnologia validada, simular e operar manualmente o fluxo com dados fictícios ou minimizados/autorizados.
14. Separar entrega controlada pela Napse, conversão influenciada e resultado dependente do cliente.
15. Não acessar dados reais de saúde antes da avaliação de finalidade, papéis, base legal, acesso, minimização, retenção, suboperadores e segurança.
16. **Regra de sincronização com o Vault:** todo conteúdo autoral criado ou alterado em qualquer repositório Napse deve ter cópia correspondente em `gabriel-slchaves/vault-knowledge`, em `1 PROJETOS/Napse`. Inclui documentos, especificações, decisões, planos, código/configuração e conteúdo de issues/PRs. A cópia e o link de origem são critério de conclusão; não encerrar uma alteração antes de verificar ambos. Não copiar segredos, credenciais, dados pessoais de clientes ou artefatos gerados/dependências sem valor de fonte. Política detalhada: [vault-sync-policy.md](./vault-sync-policy.md).

## 2. Sequência de trabalho

### F0 — Integridade documental e decisão de escopo
**Estado:** documentação-base criada; sincronização com o Vault em consolidação.

- [x] Registrar Capability Spec e roteiro de validação no diretório estratégico.
- [x] Preservar o estado DESIGNED; não declarar validação.
- [x] Manter generalismo por design e saúde como mercado inicial.
- [ ] Revisar briefing institucional e registro de claims antes de qualquer alteração pública.
- [ ] Confirmar que o PR e os índices apontam para os documentos canônicos.
- [ ] Verificar cópias dos documentos atualizados no Vault.

**Saída:** vault navegável, documentos canônicos identificados e cópias rastreáveis no Vault pessoal.

### F1 — Preparar aquisição digital e pipeline de compradores
**Prioridade:** P0  
**Objetivo:** criar um caminho de aquisição que permita a um comprador qualificado avançar sem reunião.

- Construir uma lista inicial de 10–15 organizações de saúde para orientar pesquisa e abordagem contextual; não presumir subsegmento vencedor nem geografia.
- Identificar, por organização, decisor econômico e/ou owner operacional, sinais observáveis de dor e canais digitais legítimos de contato.
- Definir uma página/brief de capacidade com problema investigado, escopo administrativo, limites, pré-requisitos e CTA claro. Não publicar claims de desempenho ou capacidades ainda não comprovadas.
- Desenhar o funil mínimo: **conteúdo/indicação/outbound contextual → página da capacidade → solicitação digital → intake → análise → diagnóstico → proposta → aprovação**.
- Criar intake curto e progressivo. Pedir apenas dados necessários à qualificação inicial; solicitar documentos e acessos em etapa posterior, com autorização.
- Preparar mensagens de abordagem e follow-up individualizados, com opt-out e sem automação em massa prematura.
- Registrar cada conta, origem, etapa, resposta, objeção, abandono e próximo passo em um registro simples.
- Permitir que o comprador escolha entre continuar de forma autônoma ou pedir apoio assíncrono.
- Não exigir reunião para qualificar, diagnosticar ou emitir proposta quando o material recebido for suficiente.

**Saída:** funil documentado e operável manualmente, página/CTA e intake testáveis, pipeline de contas com hipótese e owner.

**Gate:** não construir plataforma nem agente de aquisição antes de testar o fluxo com compradores reais. Se houver bloqueio, identificar se é mensagem, confiança, oferta, fricção, canal ou requisito de contato humano.

### F2 — Validar cinco compradores por evidência, não por reuniões
**Prioridade:** P0  
**Objetivo:** entender o processo e testar dor econômica, urgência, comprador e disposição a pagar, preservando a opção assíncrona.

Os cinco registros oficiais ficam em [healthcare-buyer-validation.md](./healthcare-buyer-validation.md). Cada caso pode ser conduzido por questionário escrito, troca assíncrona de mensagens/e-mails, análise de material autorizado ou conversa síncrona opcional. Uma reunião não é pré-requisito.

Em cada caso:
1. Começar pelo último episódio real de lead/oportunidade perdido, atrasado ou sem follow-up.
2. Mapear origem, etapas, responsáveis, tempos, exceções e encerramento.
3. Quantificar volume, frequência e impacto; anotar fonte e método, sem tratar estimativas como dado auditado.
4. Identificar CRM, agenda, canais, exportações, APIs e fonte oficial.
5. Entender solução atual, custo, tentativas anteriores e motivo de falha.
6. Identificar comprador, owner diário, orçamento, urgência e ciclo de compra.
7. Só então apresentar a hipótese de operação gerenciada.
8. Pedir próximo passo concreto, com responsável e data, como compartilhar processo autorizado, solicitar diagnóstico, receber proposta ou discutir piloto.

Classificar cada caso de E0 a E4 conforme o roteiro. Não somar cinco casos como estatística de mercado.

**Saída:** cinco registros completos ou uma análise explícita dos bloqueios de acesso/canal, com evidências e próximos passos.

**Gate:** se não houver dor recorrente, volume ou comprador, ajustar subsegmento/processo antes de especificar integração. Se compradores não avançarem sem reunião, registrar exatamente onde e por quê; não transformar a exceção em requisito geral sem evidência.

### F3 — Síntese e decisão comercial
**Prioridade:** P0  
**Objetivo:** decidir com evidência se a hipótese merece piloto.

- Comparar padrões e divergências entre os cinco compradores.
- Separar fatos observados, declarações, estimativas, hipóteses e lacunas.
- Identificar processo e subsegmento onde a dor é mais recorrente e controlável.
- Identificar quem compra, quem opera e quem autoriza dados.
- Registrar objeções, alternativas e disposição a pagar.
- Avaliar conversão entre etapas do funil, abandono, completude do intake, tempo de resposta, tempo até proposta e necessidade real de interação síncrona.
- Procurar evidência forte: acesso autorizado, solicitação de proposta, diagnóstico pago ou piloto pago.

**Saída:** decisão registrada como CONTINUAR, ESTREITAR, AJUSTAR ou ABANDONAR.

**Gate mínimo para continuar:** problema repetível, impacto mensurável, owner, acesso legítimo viável, ações executáveis pela Napse e pelo menos um próximo passo comercial concreto. Um sinal isolado não valida o mercado.

### F4 — Desenhar a operação mínima entregável
**Prioridade:** P1, condicionada ao gate F3  
**Objetivo:** converter o processo observado em uma operação que a Napse consegue controlar.

- Atualizar o Capability Spec com processo real, estados, eventos, elegibilidade e exceções.
- Definir uma unidade operacional e fonte oficial de verdade.
- Escolher um KPI primário controlável pela Napse, com fórmula, denominador, exclusões, fonte, janela e owner.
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
- Medir também o custo humano da aquisição assíncrona: produção de conteúdo, pesquisa de contas, análise de intake, elaboração de diagnóstico/proposta e suporte.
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
| NAP-01 | Revisar indexação, claims e sincronização com o Vault | P0 | Nenhuma | Links canônicos, claims coerentes e cópias verificadas |
| NAP-02 | Montar lista de 10–15 organizações e hipóteses de contato | P0 | NAP-01 | Lista com sinais de dor, decisor/owner e canal |
| NAP-03 | Desenhar e testar página, CTA, intake e fluxo assíncrono | P0 | NAP-01 | Jornada digital documentada e utilizável manualmente |
| NAP-04 | Abordar compradores e obter cinco casos de validação | P0 | NAP-02, NAP-03 | Cinco registros E0–E4 por canal assíncrono ou síncrono opcional |
| NAP-05 | Consolidar decisão comercial | P0 | NAP-04 | Decisão CONTINUAR/ESTREITAR/AJUSTAR/ABANDONAR |
| NAP-06 | Atualizar Capability Spec com processo real | P1 | NAP-05 | Spec baseado em evidência |
| NAP-07 | Definir runbook, KPI, baseline e controles | P1 | NAP-06 | Operação testável e responsabilidades claras |
| NAP-08 | Calcular economia e proposta de piloto | P1 | NAP-07 | Custo/preço/margem e SOW revisáveis |
| NAP-09 | Executar piloto pago e avaliar | P2 | NAP-08 + autorização | Relatório com execução, qualidade, economia e decisão |

## 4. Métricas de aquisição e validação

Medir o funil, não a quantidade de reuniões:

- Contas pesquisadas e contas dentro do ICP.
- Abordagens entregues, respostas e opt-outs.
- Visitas à página da capacidade e origem do tráfego.
- Solicitações iniciadas e concluídas.
- Completude do intake e quantidade de ciclos de esclarecimento.
- Tempo entre solicitação, primeira resposta, diagnóstico e proposta.
- Taxa de qualificação e motivos de desqualificação.
- Propostas enviadas, aceitas, recusadas e motivos de perda.
- Diagnósticos pagos, pilotos pagos e receita contratada.
- Abandono por etapa e fricção relatada.
- Percentual de compradores que avançam sem reunião.
- Casos em que reunião foi solicitada, motivo e efeito na conversão.
- Horas humanas e custo por oportunidade qualificada e por contrato.

Reuniões podem ser registradas como canal/ocorrência, nunca como KPI de sucesso isolado.

## 5. Critério de sucesso do próximo ciclo

O próximo ciclo termina quando:
- o funil digital está documentado e pode ser operado manualmente;
- cinco casos de compradores foram registrados, sem exigir cinco reuniões;
- a evidência foi classificada sem inflar interesse em intenção de compra;
- existe uma decisão explícita sobre segmento/processo;
- existe ao menos um próximo passo comercial concreto, ou a hipótese foi ajustada/pausada com motivo;
- a taxa de avanço sem reunião e os pontos de fricção estão documentados;
- nenhuma construção de software foi antecipada sem validação;
- todos os documentos e alterações desta rodada têm cópia verificada no Vault.

**Próxima ação imediata:** desenhar a página/CTA e o intake assíncrono, enquanto se prepara a lista de 10–15 organizações de saúde. A seleção geográfica e o canal de prospecção devem ser definidos pela estratégia comercial efetivamente escolhida, não presumidos.
