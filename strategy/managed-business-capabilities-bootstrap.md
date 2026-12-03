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

### 2.1 Segmentação: quem tem necessidade e capacidade de pagar?

**Recomendação:** iniciar pelo mid-market de serviços B2B com receita recorrente ou contratos consultivos validados, processo comercial ativo, histórico de dados e alguma complexidade operacional. Não segmentar por “qualquer PME”.

O mercado brasileiro de pequenos negócios é amplo: o Sebrae reportou 24,1 milhões de pequenos negócios e que 96% das empresas brasileiras pertencem a esse grupo no relatório de gestão de 2025. Contudo, entre os 3,93 milhões de pequenos negócios abertos de janeiro a agosto de 2026, 77,3% eram MEI, 18,7% microempresas e 4% empresas de pequeno porte. Isso demonstra por que TAM amplo não equivale a mercado comprável para um serviço gerenciado de maior intensidade. Fontes: [Relatório de Gestão Sebrae 2025](https://api-lai.sebrae.com.br/ArquivosPortalLai/Nacional/Presta%C3%A7%C3%A3o%20de%20Contas/20260323_Rel_GestaoSebraeNacional_2025_v13.pdf) e [aberturas de pequenos negócios em 2026](https://agenciasebrae.com.br/dados/quase-4-milhoes-de-pequenos-negocios-ja-foram-abertos-em-2026/).

O setor de serviços representa mais da metade dos pequenos negócios ativos no Brasil, conforme levantamento Sebrae de 2026. Isso é contexto de mercado, não uma indicação de que todo negócio de serviços seja um ICP viável: [Sebrae — pequenos negócios ativos](https://agenciasebrae.com.br/dados/brasil-tem-recorde-de-cnpj-ativos-de-pequenos-negocios/).

**ICP inicial proposto para validação:**
- Empresa B2B de serviços, software, tecnologia, consultoria especializada ou serviço profissional.
- Receita anual recorrente ou contratos consultivos já validados.
- Operação com equipe comercial/operacional, preferencialmente 5–50 pessoas somadas nas funções relevantes.
- CRM, ERP, help desk, agenda ou planilhas já usados — ainda que mal governados.
- Volume recorrente de leads, oportunidades, entregas, renovações ou solicitações.
- Founder/CEO ou diretor com poder de decisão disponível.
- Dor observável e quantificável: demora de resposta, perdas no pipeline, baixa conversão, handoffs ruins, retrabalho, churn ou baixa utilização de capacidade.

O faturamento de R$ 5 milhões/ano aparece como critério público de entrada da Navier para serviços RevOps a médias empresas. A Traction X declara foco em empresas B2B com equipes comerciais de 5–100 pessoas, CRM implantado e ao menos seis meses de histórico de vendas. Esses parâmetros são referências observadas de concorrentes, não limites universais ou regras obrigatórias da Napse. Fontes: [Navier no HubSpot Marketplace](https://ecosystem.hubspot.com/pt/marketplace/explore/solutions-partners?eco_PROFILE_CATALOG_SERVICES=78&eco_PROFILE_INDUSTRIES=BUSINESS_SERVICES_GENERAL&eco_page=2) e [Traction X](https://tractionx.com.br/servicos/growth-revops).

**Segmentos para teste, em ordem:**
1. Serviços B2B e empresas de conhecimento com pipeline recorrente — melhor adequação inicial ao modelo de Revenue/Delivery Operations.
2. Grupos de clínicas e operações de saúde com múltiplos profissionais/unidades — candidato vertical para uma capacidade delimitada de lead-to-appointment, confirmação, recuperação e retenção; exige controles reforçados de LGPD e segurança.
3. Comércio, alimentação e serviços locais — mercado adjacente, mas testar somente processos com volume e valor econômico suficientes; evitar automações de baixo ticket com suporte artesanal.

**MedCortex:** pode ser um ativo de domínio e um candidato a laboratório vertical, mas não deve ser tratado como produto pronto para produção. O README e a documentação do repositório registram módulos congelados e uma auditoria histórica de 25/07/2026 com bloqueadores de produção, incluindo deploy reproduzível, isolamento multi-tenant, hardening de autenticação e CI/CD. Revalidar contra o PRD e o estado atual antes de qualquer promessa comercial. O escopo inicial em clínicas deve ser administrativo; não realizar diagnóstico ou decisão clínica.

**Desqualificar:** MEI sem volume/caixa compatível; negócio sem decisor patrocinador; processo sem recorrência; cliente sem disponibilidade de dados; expectativa de “bot mágico”; ausência de baseline; recusa em mudar o processo; risco regulatório/segurança não controlado; demanda que exige software inteiro sob medida sem orçamento correspondente.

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

**Recomendação:** founder-led sales e account-based selling por um período inicial, apoiados por indicação e parceiros. Não escalar tráfego pago antes de haver ICP, oferta, prova e conversão validados.

- Construir uma lista nomeada de 30–50 contas que atendam ao ICP.
- Priorizar warm introductions, rede local/regional e decisores com sinais de dor observáveis.
- Conduzir entrevistas de problema, não demonstrações genéricas de IA.
- Converter oportunidades qualificadas em diagnóstico pago com escopo fechado.
- Buscar 2–3 pilotos pagos de uma única capacidade, não dez projetos diferentes.
- Produzir conteúdo de autoridade com teardown de processos, mapas de vazamento, métricas e demonstração do método — nunca com claims não comprovados.
- Ativar parceiros de CRM/ERP, contabilidade consultiva, consultorias setoriais, agências de demanda, software houses e associações empresariais por indicação com regra de atribuição e conflito clara.
- Usar mídia paga para amplificar uma oferta validada e capturar demanda existente; não como substituto de entendimento de mercado.

## 3. Primeiro produto de serviço: não vender seis estágios

A Napse precisa escolher uma capacidade estreita com alta frequência, indicador mensurável, dados acessíveis e baixo risco de exceção.

Candidatos iniciais:
- Lead Conversion & Recovery para serviços B2B.
- Lead-to-Appointment / Appointment Recovery para clínicas, sem funções clínicas.
- Delivery Operations para processos administrativos repetitivos com SLA claro.

**Hipótese prioritária para validação:** Lead Conversion & Recovery em empresas de serviços B2B com pipeline recorrente. Essa hipótese aproveita o papel comercial e a capacidade de engenharia, sem exigir que a Napse assuma todo o motor de receita desde o primeiro contrato.

Não declarar a hipótese vencedora sem entrevistas, baseline e pelo menos um diagnóstico pago. Se os primeiros sinais comerciais vierem de clínicas, comparar a economia, risco e prontidão de MedCortex antes de mudar o ICP principal.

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

## 7. Plano de bootstrap — 04/12/2026

### Bloco 1 — decisão de negócio
- Aprovar um ICP inicial e anti-ICP.
- Aprovar uma capacidade piloto e o que está fora do escopo.
- Definir a divisão de responsabilidade Napse/cliente.
- Registrar decisão, owner e data de revisão.

### Bloco 2 — instrumentação comercial
- Configurar CRM/pipeline simples como fonte da verdade.
- Definir estágio, owner, próximo passo, valor estimado, origem e motivo de perda.
- Criar lista inicial de contas e contatos.
- Definir rotina diária de prospecção e follow-up.

### Bloco 3 — oferta e economia
- Escrever Capability Spec v0.1.
- Modelar horas, fornecedores, ferramentas, implantação e operação.
- Definir preço mínimo por fórmula; não publicar preço até conhecer a capacidade.
- Criar proposta, SOW, critérios de aceite e change request.

### Bloco 4 — entrega e prova
- Desenhar onboarding, baseline, execução, supervisão, incidentes e relatório.
- Definir conjunto mínimo de testes e critérios de rollback.
- Definir dashboard com KPI primário, leading indicators e custo humano.
- Preparar modelo de case sem dados pessoais e sem claim até haver evidência.

### Bloco 5 — distribuição
- Qualificar 30–50 contas nomeadas.
- Fazer 10–15 conversas de descoberta de problema.
- Buscar 2 diagnósticos pagos ou pilotos pagos como meta de validação, não previsão.
- Registrar objeções, preço, ciclo, dependências e motivo de não compra.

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
