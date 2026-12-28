# Handoff de implementação

**Snapshot:** 2026-12-28  
**Commit-base observado:** 21c49ce70931adac80a335ef18cb213bfd31d71d

- A política trunk-only está restrita a este repositório; mudanças concluídas são integradas diretamente em `main`.
- PRs #1 e #3 foram encerradas sem merge; as hipóteses comerciais e o protótipo de Creative Engine não foram promovidos a decisões vigentes.
- PR #4 permanece encerrada como supersedida.
- A limpeza automática conservadora foi instalada em `.github/workflows/branch-cleanup.yml`, com planner em `tools/ci/branch_cleanup.py`, reutilizando a implementação testada no Naf-Sdk.
- Execução confirmada em 2026-12-28: 6 candidatos, 6 branches removidas, 0 ignoradas e 0 falhas. Foram removidas somente as heads exatas das PRs mescladas #5–#10.
- Permanecem: `bootstrap/managed-business-capabilities-2026-12-03` (referenciada pela issue aberta #2), `design/napse-visual-language-v2`, `docs/client-experience-engine-foundation`, `docs/notion-export-reconciliation-2026-12-08` e `feat/creative-engine-foundation`. Estas quatro últimas mantêm commits/conteúdo exclusivo ou propostas encerradas sem merge e não foram descartadas.
- A automação preserva `main`, a branch default configurada, branches protegidas, refs citadas em PRs/issues abertas e branches com commits exclusivos. Revalida o SHA imediatamente antes da exclusão.
- O workflow roda em push para `main`; execução manual existe com dry-run por padrão.

**Continuidade:** trabalho novo é integrado diretamente em `main`. Não reabrir branches de propostas encerradas sem nova decisão; não tratar material de branches não integradas como aprovado. O histórico não integrado permanece disponível para triagem seletiva.
