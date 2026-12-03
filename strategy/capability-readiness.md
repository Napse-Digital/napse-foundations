# Mapa de capacidades incompletas — Bootstrap Napse

**Data:** 03/12/2026  
**Escala:** P0 = bloqueia venda/entrega segura; P1 = precisa ser construído no piloto; P2 = evolução posterior.  
**Nota:** “incompleto” significa não comprovado nos materiais e repositórios inspecionados; ausência de evidência não prova inexistência operacional.

## 1. Diagnóstico executivo

A Napse possui ativos relevantes de engenharia, marca e software, mas a tese de Managed Business Capabilities ainda não está convertida em oferta vendável e repetível. O principal risco imediato não é ausência de modelos ou frameworks; é a lacuna entre estratégia, oferta, responsabilidade, operação, preço e distribuição.

## 2. Matriz de prontidão

| Capacidade | Estado observado | Prioridade | Próxima entrega mínima |
|---|---|---|---|
| Posicionamento e responsabilidade comercial | A nova tese de managed capabilities diverge do briefing atual, que descreve engenharia e implantação com operação empresarial sob responsabilidade do cliente. | P0 | Decisão explícita sobre o que a Napse assume e o que fica com o cliente. |
| Segmentação/ICP | Napse generalista por design; saúde é o primeiro mercado de entrada. Subsegmento e ICP comprador ainda não validados. | P0 | ICP, anti-ICP, buyer, gatilho e scorecard. |
| Oferta comercial | Lead Conversion & Recovery possui Capability Spec v0.1 em estado DESIGNED; ainda não VALIDATED. | P0 | Validar Lead Conversion & Recovery em saúde; KPI, escopo e SLAs numéricos dependem de discovery e baseline. |
| Discovery e baseline | Modelo de discovery pago sugerido, sem método de baseline validado. | P0 | Roteiro, modelo de dados, período, fontes e critério de sucesso. |
| Economia unitária | Não existem custos reais preenchidos no material. | P0 | Custo-hora, custos diretos, preço mínimo e margem por cliente. |
| Contrato/SOW | Não foi demonstrada documentação contratual por capacidade. | P0 | SOW, SLA, DPA quando aplicável, change request, aceite e limites. |
| Distribuição comercial | Não há, no material analisado, processo de aquisição repetível demonstrado. | P0 | CRM, pipeline, lista nomeada, rotina de follow-up e parceiros. |
| Service delivery | Não há runbook completo de onboarding, execução, exceções e revisão por capacidade. | P0 | Service blueprint e RACI mínimo. |
| Mensuração de resultado | Métricas estratégicas listadas, mas sem fonte, baseline, dashboard ou evidência de resultado. | P0 | KPI primário e leading indicators; custo e qualidade acompanhados. |
| Reuso/productização | A tese está descrita, mas não há catálogo comercial com implantação repetida comprovada. | P1 | Registry de Capability Specs, componentes, versões, testes e horas por implantação. |
| Observabilidade/evals | NAF SDK descreve evals por agente, mas isso não prova avaliação da capacidade empresarial completa. | P1 | Testes técnicos + métricas de processo + critérios de aceite e rollback. |
| Segurança e privacidade | Necessário por segmento; saúde eleva risco de dados sensíveis. | P0 em saúde; P1 geral | Data map, acesso mínimo, retenção, logging seguro, resposta a incidentes e revisão contratual. |
| Marca e homepage | Napse Foundations contém briefing e homepage baseados em engenharia de IA; narrativa não reflete plenamente a nova tese. | P1, após decisão | Atualizar claims e narrativa sem anunciar capacidades ainda não provadas. |
| Plataforma própria | NAF, MedCortex e Desktop são ativos distintos, com fronteiras específicas. | P2 para a venda inicial | Não fundir repositórios nem construir plataforma genérica antes de validar uma capacidade. |

## 3. Evidências observadas nos repositórios

### Estratégia de capacidades
O Capability Spec `strategy/capabilities/lead-conversion-and-recovery.md` está em estado DESIGNED v0.1. Define a capacidade transversal, perfil de saúde, responsabilidade, mensuração, baseline, SLA, aceite e validação com cinco compradores. Não prova demanda, implantação ou operação.

### Napse Foundations
O README descreve o repositório como base de marca, conteúdo, SEO, UX e design. O briefing atual posiciona a Napse em engenharia de IA e diz que o cliente mantém a operação do processo enquanto a Napse responde pela engenharia. A nova tese deve ser decidida e versionada, não propagada para o site sem governança.

Arquivos de referência:
- README.md
- briefing.md
- content/homepage-content.md
- content/claims-register.md

### NAF SDK
O repositório separa NAF SDK, Napse Core, NOF e CortexOS e impõe Plan Mode, evals por agente, checkpoints e isolamento de worktrees. Essa arquitetura serve à produção técnica, mas não substitui ICP, pricing, contratos ou processo comercial.

Arquivos de referência:
- README.md
- AGENTS.md
- docs/prompts/NAF_SDK_MASTER_PROMPT.md
- .napse/progress.md

### MedCortex
O README descreve uma vertical SaaS para clínicas e registra módulos congelados e regras de integração com NAF. A auditoria de 25/07/2026 listou P0 para prontidão de produção. A auditoria é uma fotografia histórica e precisa ser reconciliada com PRD, commits e CI atuais antes de qualquer promessa de go-live.

Arquivos de referência:
- README.md
- docs/auditoria-medcortex-v1-2026-07-25.md
- docs/modulos-congelados.md
- docs/PRD-medcortex-v1.md

### Napse Digital Desktop
O README informa que o shell e Git Todo foram entregues, enquanto GitHub OAuth/PR API, MCP runtime, chat/streaming, agentes/CLIs, Review Center, workflows, policy engine, approvals, memória e financeiro continuam sem integração real. Não usar a especificação dessas telas como prova de capacidade operacional disponível.

## 4. Sequência recomendada

### P0 — amanhã
1. Decidir a fronteira de responsabilidade da Napse.
2. Aprovar ICP inicial e anti-ICP.
3. Manter Lead Conversion & Recovery como capacidade transversal; escolher o processo/subsegmento de saúde para primeiro piloto.
4. Especificar baseline, escopo, SLA, exceções e RACI.
5. Calcular preço mínimo com custo completo.
6. Configurar pipeline comercial e lista de contas.
7. Preparar SOW e critérios de aceite.
8. Estabelecer gate de segurança e tratamento de dados antes de qualquer produção.

### P1 — primeiros 14 dias
1. Conduzir entrevistas e diagnósticos.
2. Executar primeiro piloto pago.
3. Instrumentar qualidade, tempo, exceções e custo.
4. Registrar componentes reutilizáveis e dívida específica do cliente.
5. Rever preço e escopo após os primeiros ciclos.

### P2 — após três implantações comparáveis
1. Transformar padrão em módulo configurável.
2. Criar versão, changelog, regressão e eval de capacidade.
3. Separar custo de plataforma do custo por cliente.
4. Automatizar onboarding, relatórios e suporte repetitivo.
5. Rever se a expansão justifica uma camada de plataforma.

## 5. Definition of Ready para aceitar um cliente

- ICP score suficiente.
- Decisor e owner do lado do cliente nomeados.
- Problema e impacto descritos.
- Dados e acessos aprovados.
- Baseline viável.
- SOW, SLA, escopo e exclusões acordados.
- Dependências e responsabilidades claras.
- Custo e preço mínimo conhecidos.
- Segurança/privacidade avaliadas.
- Critérios de aceite e rollback definidos.

## 6. Definition of Done para uma capacidade

- Entrega validada em ambiente acordado.
- KPIs e fonte de dados ativos.
- Runbook e escalonamento documentados.
- Usuários/operadores orientados.
- Logs/auditoria adequados sem exposição desnecessária de dados.
- Suporte e SLA em operação.
- Margem e horas reais calculadas.
- Aprendizados reutilizáveis registrados.
- Cliente aceitou o escopo e a operação.
