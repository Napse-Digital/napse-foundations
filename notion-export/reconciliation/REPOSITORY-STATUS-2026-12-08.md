# Estado dos Repositórios Napse — 2026-12-08

**Escopo:** leitura remota de metadados, branches, PRs abertos, commits recentes, READMEs e documentos de status. Nenhum repositório foi alterado por esta auditoria, salvo os pacotes documentais nas branches desta reconciliação.

## Napse-Digital/Naf-Sdk

- `main` observado em `fe3ae8d26c13768bf4592abfe0fd3162bd6883ea`.
- PR #13 (RetrievalConfig) e PR #14 (WorkflowCompiler) estão mergeadas; CI run `47707989703` passou em lint/typecheck/unit, REST↔MCP e integração Docker Compose.
- F4.1 e F4.2 estão integradas; F4.3 Tasks 3.1 e 3.2 integradas; F4.3 Tasks 3.3 e 3.4 pendentes; F4.4/F4.5 planejadas.
- PR #17 (multi-repository task intake preview) está draft; PR #21 (Deep Agents) está draft e não altera runtime/dependências.
- A API ainda não tem autenticação completa; MCP é descritor/paridade, não servidor real; router LLM geral/OpenRouter não foi encontrado; tracing Langfuse não foi comprovado.
- A API GitHub reporta `codex/backend-cli-mcp-ci-memory` como default branch, enquanto `main` está identificada no snapshot como branch canônica. A configuração não foi alterada.

## Napse-Digital/napse-digital-desktop

- `main` observado em `eb39f66`.
- PR #3 (SDLC/multi-repo architecture), PR #5 (GitHub Device Flow) e PR #6 (NAF intake bridge) estão abertos em draft.
- A documentação G0 classifica a baseline como parcial e lista módulos sem integração real. Uma tela ou spec não prova que GitHub OAuth/PR APIs, MCP runtime, coding agents, Review Center, workflows, approvals ou memória estejam prontos.
- O repo declara Git como fonte de verdade de registros versionáveis e Napse Digital Desktop como duplo digital integral da empresa.
- Há também `apps/desktop` no monorepo NAF. As duas cópias foram preservadas; autoridade, sincronização e release ainda precisam de decisão explícita.

## Napse-Digital/napse-foundations

- `main` observado em `c44f888`.
- PR #1 (Managed Business Capabilities) está aberta em draft; Lead Conversion & Recovery está descrita como DESIGNED, não VALIDATED.
- PR #3 (Creative Engine) está aberta e não é draft; ainda não está mergeada.
- PR #4 (Client Experience Engineering) foi fechada em 2026-12-03 sem merge.
- PR #10 foi mergeada em 2026-12-06 (`c44f888`), acrescentando documentação/ativos offline do Creative Engine.
- Portanto, não tratar PR #1 ou #3 como política aprovada/entrega integrada; reconhecer que parte do trabalho Creative Engine está no `main` via PR #10.

## Napse-Digital/MedCortex

- `main` observado com HEAD `06276ee`; repo público, não arquivado.
- Branches observadas: `main`, `homolog`, além de branches de hardening/reprodutibilidade/dados.
- PR #6 (issues/PRs no GitHub Project) está aberta; PR #5 (security observability hardening) está aberta em draft.
- README define o produto como SaaS de gestão para consultórios/clínicas e registra módulos congelados fora do bootstrap.
- `docs/PRD-medcortex-v1.md` permanece explicitamente draft de implementação, data-base 2026-07-25.
- `docs/auditoria-medcortex-v1-2026-07-25.md` identifica bloqueios P0 para go-live, incluindo integridade multi-tenant, onboarding, hardening HTTP/auth, Docker/CI e claims de UI.
- `.napse/progress.md` ainda é snapshot de 2026-07-25 e aponta tarefa 0.5/worktree local como próxima execução; não representa estado atual suficiente para declarar prontidão.
- O README ainda contém referência a backlog Linear; essa referência conflita com a política atual de não usar Linear e deve ser atualizada em uma mudança própria, não tratada como tarefa ativa.
- Notion MedCortex com waitlist/pricing não é suficiente para declarar a implementação v1 validada ou pronta para produção.

## Napse-Digital/ClinicCortex

- Repo público, `main` como única branch, tamanho remoto de 1 KB, sem PR aberta.
- Preservar como legado/origem histórica. Não assumir que contém a camada interna de observabilidade descrita em páginas Notion.

## Napse-Digital/landing-page

- `main` observado em `d50ed42`.
- PR #2 (refinamento hero/arquitetura visual) está aberta em draft.
- README diz que a homepage está em revisão e usa `noindex/nofollow` até confirmação do domínio oficial e publicação em produção.
- O diagrama é conceitual; README proíbe tratar categorias como produtos prontos e proíbe claims não comprovados.

## Implicações para a reconciliação Notion

1. MedCortex não está parado, mas também não está pronto para produção segundo o próprio PRD/auditoria.
2. ClinicCortex não deve permanecer como vertical comercial ativa; o repo atual é praticamente vazio.
3. NAF está mais avançado que a especificação Notion de junho de 2026 em Skills/Compiler, mas ainda possui lacunas importantes de auth, MCP, LLM router, eval runner e tracing.
4. Landing e Desktop possuem documentação/PRs de revisão; não comunicar deploy ou integração como concluídos.
5. Propostas em branches/PRs devem permanecer propostas até merge/aprovação.

## Limites do levantamento

Não houve checkout local, inspeção de worktrees locais, leitura de secrets, execução de testes locais, verificação de deploy live ou alteração das configurações GitHub. A auditoria usa somente o estado remoto visível.
