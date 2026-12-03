# Economia unitária e pricing — Napse

**Status:** modelo de custeio e gates internos propostos. Ainda precisa ser preenchido com custos reais da Napse.

## 1. Princípio

Não precificar por quantidade de prompts, agentes, integrações ou horas isoladamente. Precificar por uma capacidade delimitada, considerando resultado, complexidade, volume, risco, suporte e esforço de operação.

O contrato comercial deve separar:
1. Discovery.
2. Implementação.
3. Operação gerenciada.
4. Incentivo de performance opcional.

## 2. Custo direto por cliente/capacidade

Incluir pelo menos:

| Grupo | Exemplos |
|---|---|
| Trabalho humano | Arquitetura, engenharia, configuração, análise, QA, implantação, gestão de conta, suporte e revisão mensal |
| Infraestrutura | Compute, banco, filas, storage, monitoramento, backup |
| IA e dados | Tokens, embeddings, rerankers, APIs, busca, observabilidade |
| Terceiros | CRM, automação, WhatsApp, e-mail, licenças, conectores |
| Operação | Incidentes, retrabalho esperado, plantão contratado, auditoria e treinamento |
| Comercial | Comissão, onboarding comercial e custo de aquisição, medidos separadamente da margem bruta |

Usar custo-hora carregado: remuneração, encargos, benefícios, impostos aplicáveis, ferramentas e tempo não faturável. Não assumir que o trabalho do fundador é gratuito.

## 3. Fórmulas

**Custo direto de implantação**

Σ (horas por função × custo-hora carregado) + custos de terceiros + infraestrutura de implantação + contingência de risco.

**Custo direto mensal**

Σ (horas mensais por função × custo-hora carregado) + infraestrutura + IA/APIs + licenças + provisão de suporte/incidentes.

**Margem bruta**

(Receita − custo direto de entrega) ÷ receita.

**Preço mínimo por margem-alvo**

Custo direto ÷ (1 − margem bruta-alvo).

**CAC**

Custos comerciais e de marketing atribuíveis ÷ novos clientes adquiridos no período.

**Payback de CAC**

CAC ÷ contribuição bruta mensal do cliente.

**Margem de contribuição por cliente**

Receita − custo direto de entrega − custos variáveis comerciais/financeiros aplicáveis.

**Horas humanas por cliente**

Horas reais em discovery, implantação, operação, suporte, QA e reuniões — reportadas separadamente e no total.

## 4. Gates gerenciais provisórios

Estes são limites de gestão para o piloto, não benchmarks universais:

| Métrica | Alvo inicial | Gate de atenção |
|---|---:|---:|
| Margem bruta recorrente | ≥55% | <45% |
| Margem bruta de implantação | ≥45% | <40% |
| Horas humanas por cliente/mês | Medir desde o primeiro mês e reduzir por repetição | Cresce a cada cliente sem aumento proporcional de preço |
| Custo marginal da nova implantação | Cair a partir da 2ª/3ª repetição | Recriar arquitetura e integração em cada cliente |
| CAC payback | ≤3 meses como hipótese de teste | Maior que a duração mínima do contrato |
| Expansão de escopo | Sempre formalizada | Trabalho adicional absorvido informalmente |

Rever os gates após três clientes pagantes e após 90 dias de dados operacionais.

## 5. Benchmarks externos — usar com cautela

A Promethean Research reportou margem líquida após impostos média de 13% para agências digitais em 2025 e diferença por porte, com estúdios de 0–9 FTE em média de 19%. O relatório não é específico para Managed Business Capabilities nem para o Brasil.

A Kaseya 2026 State of the MSP Report apresenta uma distribuição de lucro líquido dos negócios de managed services; 10% dos respondentes disseram não ser lucrativos e 6% estavam no break-even. Trata-se de pesquisa de fornecedor, com dados autorrelatados. Não comparar lucro líquido com margem bruta nem projetar os percentuais diretamente para Napse.

Fontes: [Promethean — profitability](https://prometheanresearch.com/how-profitable-are-digital-agencies/) · [Kaseya — State of the MSP 2026](https://www.kaseya.com/assets/downloads/resources/Kaseya_2026-State-of-the-MSP_report_2026.pdf).

## 6. Regras de preço

- Discovery é pago quando exige auditoria, mapeamento, acesso a dados ou recomendação detalhada.
- Conversa inicial de qualificação pode ser gratuita; não entregar diagnóstico completo gratuitamente.
- Implementação tem escopo, marcos, definição de pronto, aceite, exclusões e change request.
- Recorrência inclui limites de volume, sistemas, usuários, horas de intervenção, reuniões e SLA.
- Consumo variável (tokens, mensagens, licenças, terceiros) deve ter política de repasse ou faixa incluída.
- Performance fee só após baseline, métrica controlável, dados confiáveis, janela, atribuição, caps e exclusões acordadas.
- Se o preço viável for maior que a disposição a pagar, reduzir o escopo ou mudar o segmento; não subsidiar por horas invisíveis.

## 7. Modelo de planilha por capacidade

Criar uma aba/registro por capacidade, com campos:

- Cliente, segmento e capacidade.
- Receita de discovery, implantação e MRR.
- Horas planejadas e reais por função.
- Custo-hora carregado por função.
- Custos de IA, cloud, licenças e fornecedores.
- Contingência e incidentes.
- Custo direto total.
- Margem bruta, margem de contribuição, CAC e payback.
- KPI operacional e benefício econômico estimado/realizado.
- Volume atendido, taxa de exceção e horas humanas por unidade.
- Percentual de componentes reutilizados.
- Próxima revisão de preço/escopo.

## 8. Decisão a registrar por capacidade

- Custo de implantação validado:
- Custo mensal validado:
- Preço mínimo de implantação:
- Preço mínimo recorrente:
- Limites de volume:
- Margem esperada:
- Custo de exceções:
- Regras de performance fee:
- Owner financeiro:
- Data de revisão:
