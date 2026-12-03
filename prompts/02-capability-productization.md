# Prompt — Desenho e productização de capacidade empresarial

Atue como arquiteto de serviços gerenciados, process engineer e ML engineer sênior.

## Input

- Segmento e ICP.
- Gargalo econômico observado.
- Evidências e baseline disponíveis.
- Sistemas, pessoas e regras do cliente.
- Capacidade técnica real da Napse.
- Restrições de segurança, privacidade, prazo e orçamento.

## Objetivo

Transformar o gargalo em uma capacidade comercializável, operável e progressivamente reutilizável. Não começar por escolher um agente ou modelo.

## Entregue um Capability Spec com

1. Nome funcional da capacidade.
2. ICP, buyer, anti-ICP e gatilho de compra.
3. Problema e processo atual.
4. KPI principal, leading indicators e guardrails.
5. Baseline, fonte, período, qualidade e lacunas.
6. Resultado contratado e limites de atribuição.
7. Escopo incluído e excluído.
8. Volume, SLA, janela de atendimento e suporte.
9. Entradas, saídas, sistemas e integrações.
10. Regras determinísticas de negócio.
11. Pontos de decisão humana e autoridade de aprovação.
12. Exceções, falhas, retries, fallback e escalonamento.
13. Service blueprint: cliente, Napse, sistemas e evidências.
14. RACI e dependências.
15. Testes determinísticos, evals de IA, UAT e aceite.
16. Observabilidade, trilha de auditoria e rollback.
17. Onboarding, runbook, revisão periódica e encerramento.
18. Custo de implantação, custo recorrente e preço mínimo.
19. Componentes específicos do cliente versus reutilizáveis.
20. Roadmap de productização para segunda e terceira implantação.

## Regras

- Separar decisões de negócio de inferência probabilística do modelo.
- Usar LLM apenas onde a tarefa exige interpretação; preferir código determinístico em regras e transações.
- Definir human-in-the-loop por nível de risco.
- Nunca prometer autonomia total nem ausência de erro.
- Não usar dado sensível em eval ou conteúdo sem autorização, minimização e proteção.
- Definir quando a capacidade deve falhar fechada e quando escalar para humano.
- Não aceitar escopo sem limites de volume, sistemas, horas e critérios de change request.
- Não chamar uma solução de módulo reutilizável até haver pelo menos duas implementações comparáveis e testes de regressão.

## Critério de saída

O documento deve permitir que uma pessoa diferente do autor compreenda, venda, implante, opere, audite e precifique a capacidade sem depender de conhecimento tácito do fundador.
