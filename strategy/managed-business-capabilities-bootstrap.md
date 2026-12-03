# Napse — Bootstrap de Managed Business Capabilities

**Versão:** 0.1  
**Data:** 03/12/2026  
**Objetivo:** transformar a tese de mercado em um sistema inicial de venda, implantação, operação e aprendizagem.

## 1. Tese preservada

A Napse não deve se apresentar como uma agência que vende ferramentas de IA. Sua unidade econômica pretendida é uma capacidade empresarial implementada e operada dentro de um escopo definido, com indicadores de resultado e melhoria contínua.

Separar duas camadas:

- **O que vendemos:** uma capacidade que resolve um gargalo no motor econômico do cliente — Atenção → Demanda → Conversão → Entrega → Retenção → Expansão.
- **Como produzimos:** diagnóstico, desenho de processo, software, IA, agentes, automação, integrações, operação assistida, observabilidade e melhoria.

Categoria interna de trabalho: **Managed Business Capabilities**, com productização progressiva.  
Categoria de evolução: **Services-as-Software**.  
Não é necessário usar esses rótulos como headline comercial.

A Napse deve vender o efeito operacional, não o mecanismo tecnológico.

## 2. Respostas às quatro questões em aberto

### 2.1 Segmentação: onde entrar sem limitar o mercado futuro?

**Decisão estratégica:** a Napse é generalista por design. Pode atender saúde, alimentação, corretoras, advocacias, seguradoras, concessionárias, hotelaria, serviços financeiros, bens de consumo, varejo, informática e outros setores, desde que exista uma capacidade repetível, valor econômico, dados/acessos viáveis e condições de operação sustentável.

Isso não significa vender para todos indiscriminadamente nem aceitar customização ilimitada. A segmentação comercial prioriza um mercado de entrada por vez para reduzir custo de aprendizagem e acelerar validação; a arquitetura da empresa permanece transversal por capacidades.

**Primeiro mercado de entrada: saúde.** O objetivo é validar uma aplicação de Lead Conversion & Recovery em operações de saúde, sem restringir a Napse ao setor. O subsegmento de saúde ainda deve ser escolhido por entrevistas com compradores, prontidão de processo/dados, urgência e economia da entrega.

**Modelo de segmentação:**
- Mercado/vertical: onde está o comprador e quais regras/contextos importam.
- Capacidade: qual resultado operacional repetível a Napse assume.
- Processo: como a capacidade se manifesta naquele setor.
- Configuração: sistemas, canais, regras, permissões, volume e exceções do cliente.
- Componentes reutilizáveis: captura, roteamento, cadências, execução, eventos, auditoria, métricas e tratamento de exceções.

**Critérios de qualificação aplicáveis a qualquer setor:**
- Dor recorrente e economicamente relevante.
- Volume suficiente para observar e mensurar o processo.
- Processo com repetição e estados identificáveis.
- Dados e sistemas acessíveis com autorização.
- Decisor e owner operacional disponíveis.
- Capacidade de compra compatível com implantação e operação gerenciada.
- Exceções, risco regulatório e dependências que possam ser controlados.
- Potencial de reutilizar a capacidade sem recriar tudo a cada cliente.

**Mercados que permanecem endereçáveis:** saúde (primeiro), alimentação e cafeterias, serviços profissionais e advocacia, corretoras e seguros, concessionárias e automotivo, hotelaria, serviços financeiros, bens de consumo, varejo, lojas de informática e cadeiras gamer, entre outros. Esta lista não é uma lista de ICPs validados; são mercados potenciais nos quais testar a mesma lógica de capacidades.

**Anti-ICP transversal:** cliente sem dor ou volume observável; sem owner; sem acesso legítimo a dados; sem condições mínimas de integração/operação; sem orçamento; exigência de autonomia irrestrita; customização integral sem preço correspondente; ou risco regulatório/segurança não mitigável.

A capacidade de atender vários setores é uma decisão de desenho da empresa. A ordem de entrada comercial é uma decisão de foco de validação — não uma renúncia aos demais mercados.

### 2.2 Concorrência direta: quem já combina diagnóstico, implementação e operação?

Há concorrentes brasileiros observáveis na camada de RevOps e serviços productizados. A Napse não pode afirmar que existe um espaço vazio.

| Empresa | Oferta observável | Implicação para a Napse |
|---|---|---|
| Cosca | RevOps as a Service, geração de demanda, dados, tracking, HubSpot, automação; diagnóstico pago e recorrência por pilar ou operação completa. | Comparável mais próximo do modelo de receita gerenciada e precificação explícita. |
| Witbiz | RevOps, governança comercial, CRM, dados e IA aplicada; método por problema, implantação e transferência ao time. | Concorrente em diagnóstico e implantação; declara não operar mídia nem desenvolver software sob medida. |
| Traction X | Growth + RevOps B2B; diagnóstico, modelo de dados, dashboards e implementação em 10–16 semanas. | Referência de segmento mid-market e pré-requisitos de maturidade de dados. |
| Bunker | Consultoria RevOps com funil único, governança, integração CRM e rotina de operação; contratação por projeto. | Concorrente de implementação e arquitetura comercial. |
| Navier | RevOps e Growth em HubSpot para empresas B2B médias, com faturamento declarado a partir de R$ 5 milhões/ano. | Referência de ICP e oferta recorrente com implementação incorporada. |

Fontes oficiais: [Cosca — RevOps](https://cosca.com.br/servico-revops), [Cosca — planos e preços](https://cosca.com.br/planos), [Witbiz — serviços](https://witbiz.com.br/servicos), [Traction X — Growth & RevOps](https://tractionx.com.br/servicos/growth-revops), [Bunker — RevOps](https://bunkerconsultancy.com/pt/capabilities/revops/) e [Navier — diretório HubSpot](https://ecosystem.hubspot.com/pt/marketplace/explore/solutions-partners?eco_PROFILE_CATALOG_SERVICES=78&eco_PROFILE_INDUSTRIES=BUSINESS_SERVICES_GENERAL&eco_page=2).

O documento de pesquisa fornecido também cita Throughline, RevOS, Firstsource e Genpact. Tratar Firstsource e Genpact como referências de evolução e escala de BPS, não como concorrentes equivalentes em porte ou ticket.

**Conclusão competitiva:** a diferenciação não pode ser “usamos IA” ou “integramos marketing e vendas”. Já existem ofertas que fazem isso. O espaço que a Napse precisa provar é operar capacidades de ponta a ponta em um recorte mais delimitado, integrando execução, sistemas, dados, exceções, medição e melhoria, com menor custo marginal a cada repetição.

### 2.3 Economia unitária: como cobrar e preservar margem?

Manter a arquitetura comercial de três etapas:

1. **Discovery pago:** baseline, diagnóstico do gargalo, oportunidade econômica, mapa de processo, riscos, escopo e critério de sucesso.
2. **Implementação:** preço por escopo e critério de aceitação; mudanças fora do escopo viram change request.
3. **Operação gerenciada:** mensalidade para volume, capacidade, rotina, suporte e melhoria definidos; variável por desempenho somente após baseline e regras de atribuição.

A página pública da Cosca divulga diagnóstico de RevOps de R$ 6–12 mil, serviços por pilar a partir de R$ 5 mil/mês e operação completa a partir de R$ 18 mil/mês. Esses valores são um sinal competitivo específico da oferta da Cosca, não uma tabela a copiar pela Napse. Fonte: [Cosca — planos](https://cosca.com.br/planos).

**Regra de preço:** preço mínimo = custo direto totalmente carregado ÷ (1 − margem bruta-alvo).

Incluir no custo direto:
- Horas de execução técnica e operacional, usando custo-hora carregado e não apenas retirada informal dos fundadores.
- Gestão de conta, reuniões, QA, monitoramento, incidentes e suporte.
- Infraestrutura, LLM/API, licenças, canais e fornecedores.
- Tempo de implantação, documentação, treinamento e handover.
- Margem de capacidade para exceções previsíveis.

**Gates gerenciais provisórios da Napse — hipóteses internas, não benchmarks de mercado:**
- Margem bruta recorrente alvo: 55% ou mais; abaixo de 45% exige reprecificação ou redução de escopo.
- Margem bruta de implantação alvo: 45% ou mais.
- Nenhuma conta pode consumir horas ilimitadas; definir faixa de volume, SLA e excedentes.
- Revisar rentabilidade por capacidade e cliente mensalmente.
- Após a segunda/terceira implantação, exigir redução de horas humanas e aumento de componentes reutilizados.
- Não usar remuneração por performance sem baseline, métrica controlável, janela, fonte de dados, regra de atribuição e teto.

O relatório Promethean estima margem líquida após impostos média de 13% para agências digitais em 2025, com diferença por porte. O relatório Kaseya 2026 mostra distribuição heterogênea de lucro líquido entre MSPs e que 10% dos respondentes declararam não ter operação lucrativa de managed services. São pesquisas de fornecedores/mercados diferentes; servem como alerta de que recorrência não garante margem, não como previsão da margem da Napse. Fontes: [Promethean](https://prometheanresearch.com/how-profitable-are-digital-agencies/) e [Kaseya 2026 State of the MSP](https://www.kaseya.com/assets/downloads/resources/Kaseya_2026-State-of-the-MSP_report_2026.pdf).

### 2.4 Distribuição: como vender sem uma operação comercial intensiva e personalizada?

**Decisão de desenho:** a aquisição da Napse deve ser Digital-First, Self-Service e Async-First. O modelo não deve depender de reuniões conduzidas pelo fundador nem de uma equipe comercial presumida.

- Jornada padrão: conteúdo/indicação/outbound contextual → página de capacidade → solicitação digital → intake progressivo → qualificação → discovery assíncrono → diagnóstico → proposta digital → aprovação.
- Manter caminho self-service e caminho assistido por e-mail/mensagens/documentos. O comprador escolhe quando possível.
- Reunião é opcional e excepcional: solicitada pelo comprador, necessária para resolver lacuna crítica ou justificada por risco/valor. Não é gate nem KPI.
- O desenho inicial deve funcionar com o fundador solo e ferramentas simples. Não pressupor equipe, parceiros, agentes ou automações já implementados.
- Começar manualmente; automatizar apenas tarefas repetíveis depois de evidência de volume e estabilidade.
- Validar cinco casos de compradores de saúde por canais assíncronos, documentos ou conversas opcionais. A meta é evidência comercial, não cinco reuniões.
- Usar conteúdo de autoridade e outbound contextual para levar a um CTA digital; não escalar mídia paga antes de validar ICP, oferta e conversão.
- Não prometer que o processo é autônomo antes de existir implementação e evidência.


## 3. Primeira capacidade: Lead Conversion & Recovery

**Hipótese prioritária:** Lead Conversion & Recovery é a primeira capacidade transversal da Napse. Saúde é o primeiro mercado de entrada para validá-la.

A capacidade recebe oportunidades, garante tratamento operacional conforme regras acordadas, executa contatos e follow-ups autorizados, monitora atrasos, recupera oportunidades elegíveis e mantém evidência auditável do processo.

Na saúde, a aplicação inicial pode cobrir solicitações administrativas, contato, conversão em agendamento, confirmação e recuperação de oportunidades/horários. O subsegmento e o ponto de maior perda ainda precisam ser descobertos com compradores. O escopo não inclui diagnóstico, orientação clínica ou decisão médica.

A mesma capacidade pode ser configurada para outros setores — por exemplo, atendimento de leads de uma corretora, escritório de advocacia, concessionária, hotel ou varejista — alterando regras, integrações, canais, estados e controles específicos, sem presumir que os processos são idênticos.

**Não declarar a hipótese validada sem evidência comercial.** O primeiro lote de validação é de cinco compradores de saúde. Entrevistas devem revelar episódio real de falha, volume, custo, sistemas, urgência, decisor, disposição a pagar e condições para um piloto. Não desenvolver software novo antes de confirmar problema, comprador e condições de compra.

O Capability Spec v0.1 está em `strategy/capabilities/lead-conversion-and-recovery.md`; seu estado é DESIGNED, não VALIDATED.

## 4. Contrato de uma capacidade

Toda capacidade comercializável deve ter um Capability Spec com:

1. Segmento e ICP/anti-ICP.
2. Gargalo e processo atual.
3. Resultado operacional esperado e KPI primário.
4. Baseline, fonte, período e limitações de atribuição.
5. Escopo incluído/excluído, volumes e dependências do cliente.
6. Entradas, saídas, sistemas e integrações.
7. Regras de negócio, permissões e decisões humanas.
8. Exceções, escalonamento, fallback e SLA.
9. Testes/evals, critérios de aceite e rollback.
10. Runbook, suporte, observabilidade e responsável.
11. Custo de implantação, custo mensal, preço e margem.
12. Componentes reutilizáveis e elementos específicos do cliente.

A Napse responde por aquilo que controla no contrato. O cliente continua proprietário de suas decisões de negócio, políticas internas e aprovações explicitamente atribuídas a ele. Não prometer controle integral de receita se o resultado depender de equipe, mídia, preço, produto ou dados que a Napse não controla.

## 5. Ativos que reduzem comoditização

A vantagem deve acumular em:
- Taxonomias e modelos de processo por segmento.
- Método próprio de diagnóstico e priorização.
- Biblioteca de Capability Specs e runbooks.
- Conectores, workflows, componentes e testes reutilizáveis.
- Dados operacionais agregados e permitidos contratualmente.
- Evals e métricas que mostrem qualidade e custo de operação.
- Histórico de resultados verificáveis com autorização.
- Menor tempo de implantação e menor custo marginal por cliente.

Não confundir complexidade técnica com vantagem competitiva. Um agente sofisticado sem processo, dados, distribuição e margem não constitui moat.

## 6. Fronteira com os ativos existentes

O repositório Napse Foundations registra uma estratégia institucional anterior baseada em engenharia e implantação técnica; o briefing afirma que o cliente permanece responsável pela operação do processo e a Napse pela engenharia e manutenção técnica contratada. Isso não é idêntico à nova tese de Managed Business Capabilities, na qual a Napse assume responsabilidade por uma capacidade operacional e mede sua performance.

Decisão obrigatória de liderança: definir qual responsabilidade a Napse efetivamente assume por capacidade, em vez de trocar apenas as palavras do site.

O NAF SDK é infraestrutura interna para agentes e workflows; não é a oferta comercial nem deve bloquear a primeira venda. A Napse Digital Desktop documenta módulos ainda sem integração real. O MedCortex tem riscos de produção registrados em auditoria de julho de 2026. Não anunciar esses ativos como plataforma de produção pronta.

## 7. Plano de bootstrap — validação antes de construir

### Bloco 1 — decisão de negócio
- Confirmar Lead Conversion & Recovery como capacidade transversal inicial.
- Confirmar saúde como primeiro mercado de entrada, sem exclusividade setorial.
- Escolher o subsegmento e o processo de saúde com maior evidência de dor/viabilidade após discovery.
- Definir a fronteira de responsabilidade Napse/cliente e o que será executado diretamente.

### Bloco 2 — instrumentação e mensuração
- Definir unidade de oportunidade, eventos, estados, fonte da verdade e conciliação.
- Definir KPI controlável pela Napse e indicadores de conversão/resultado influenciados.
- Verificar qualidade e disponibilidade de dados para baseline.
- Se não houver histórico confiável, instrumentar baseline antes de prometer melhoria.

### Bloco 3 — validação comercial
- Obter cinco casos de validação com compradores de saúde por questionário/troca escrita, análise documental autorizada ou conversa síncrona opcional.
- Registrar processo atual, episódios de falha, volume, custo, sistemas, alternativas, urgência e disposição a pagar.
- Testar se o comprador consegue avançar sem reunião; registrar fricção e exceções sem tornar a reunião requisito.
- Solicitar evidência operacional apenas com autorização.
- Buscar compromisso concreto: acesso ao processo/dados, proposta, diagnóstico pago ou piloto pago.
- Decidir continuar, estreitar, alterar ou abandonar a hipótese.

### Bloco 4 — entrega e economia
- Só após sinais de compra, detalhar implementação, QA, SLA, exceções, segurança e contingência para o processo observado.
- Calcular custo-hora carregado, custos de terceiros, esforço de implantação e operação.
- Definir preço mínimo, limites de volume, SOW e critérios de aceite.
- Não desenvolver plataforma ou software novo antes de confirmar comprador, problema e condições de compra.

### Bloco 5 — distribuição
- Preparar página de capacidade, CTA e intake progressivo; manter o fluxo operável manualmente.
- Preparar lista nomeada de compradores de saúde e cadência contextual que leve ao fluxo digital.
- Usar conteúdo técnico para demonstrar método e evidência; prospecção ativa para validar demanda.
- Registrar conversão por etapa, abandono, completude do intake, tempo até proposta, objeções, preço, dependências e motivos de não compra.
- Após validação inicial, replicar a mesma capacidade em outros setores com configurações específicas.

## 8. Critério de conclusão do bootstrap

O bootstrap não estará concluído porque existem prompts, skills ou um site publicado. Deve existir:

- Uma decisão de ICP assinada.
- Uma capacidade descrita em Capability Spec.
- Um preço mínimo calculado com custo completo.
- Um processo comercial com owner e próximos passos.
- Uma rotina de entrega com SLA e escalação.
- Uma fonte de baseline e método de mensuração.
- Um contrato com responsabilidades e exclusões.
- Um piloto pago ou evidência explícita de que a hipótese ainda não foi validada.
- Um backlog priorizado por impacto, esforço, risco e dependência.

**Status final da tese:** modelo plausível e categoria econômica existente; diferenciação da Napse, ICP vencedor, margem e canal de distribuição ainda não comprovados.

## 9. Aquisição async-first e sincronização documental

A jornada comercial é Digital-First, Self-Service e Async-First. Reuniões não são obrigatórias; são opcionais e excepcionais. O desenho deve funcionar com o fundador solo e operação manual assistida antes de automatização. Ver [Distribuição e vendas](./distribution-playbook.md), [Validação de compradores](./healthcare-buyer-validation.md) e [Plano de continuidade](./continuation-plan.md).

Todo conteúdo autoral criado ou alterado em repositórios Napse deve ter cópia integral no Vault `gabriel-slchaves/vault-knowledge`, em `1 PROJETOS/Napse`. Ver [Política de sincronização com o Vault](./vault-sync-policy.md).
