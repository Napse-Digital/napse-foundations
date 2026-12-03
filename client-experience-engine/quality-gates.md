# Quality Gates — Client Experience Engineering

Uma entrega só avança quando o gate aplicável possui evidência. O checklist deve ser adaptado ao tipo de artefato; não exigir critérios irrelevantes para uma peça simples nem omitir critérios críticos de um sistema.

## Gate 1 — Briefing
- [ ] Objetivo, problema e público estão descritos.
- [ ] Fatos, inferências, hipóteses e decisões estão separados.
- [ ] Contradições e lacunas relevantes estão registradas.
- [ ] Origem e autorização dos materiais estão documentadas.
- [ ] Critérios de sucesso e aceite são observáveis.
- [ ] Claims e provas necessárias foram identificados.

## Gate 2 — Direção e UX
- [ ] Direção específica do cliente está documentada e aprovada.
- [ ] Referências não foram copiadas; sua função foi interpretada.
- [ ] Arquitetura, navegação, jornadas e conteúdo atendem ao objetivo.
- [ ] Tipografia, imagens, símbolos e abstrações têm função clara.
- [ ] Materiais de baixa qualidade não foram compensados com imagens genéricas ou falsas.
- [ ] Responsividade e acessibilidade foram consideradas desde a concepção.

## Gate 3 — Implementação
- [ ] Componentes e dados do cliente estão separados dos ativos compartilhados.
- [ ] Integrações, permissões e tratamento de erros estão definidos.
- [ ] Segredos não estão no código cliente nem no repositório.
- [ ] Estados vazios, carregamento, sucesso e falha foram tratados.
- [ ] Conteúdo e funcionalidades correspondem ao briefing aprovado.
- [ ] Dependências, custos e limites externos estão documentados.

## Gate 4 — QA
- [ ] Fluxos críticos foram testados no ambiente real de execução.
- [ ] Renderização observada em viewports relevantes.
- [ ] Contraste, teclado, foco e semântica acessível foram verificados.
- [ ] Links, formulários, CTAs e integrações foram testados.
- [ ] Performance e estabilidade foram avaliadas.
- [ ] Segurança e privacidade foram revisadas conforme o risco.
- [ ] Não há dados, métricas, depoimentos ou claims fictícios apresentados como reais.
- [ ] Defeitos conhecidos e limitações estão registrados.

## Gate 5 — Aprovação e deploy
- [ ] Responsável autorizado aprovou conteúdo, identidade e escopo.
- [ ] Destino, domínio, analytics e integrações foram confirmados.
- [ ] Backup/rollback e configuração de produção estão documentados.
- [ ] Acessos e responsabilidades de operação foram definidos.
- [ ] Release e evidências foram versionados.

## Gate 6 — Operação
- [ ] Monitoramento e canal de incidentes estão definidos.
- [ ] Responsabilidade por manutenção e atualização está clara.
- [ ] Métricas são coletadas com consentimento e base legal aplicável.
- [ ] Backlog de evolução é rastreável.
- [ ] Aprendizados reutilizáveis foram extraídos sem expor dados do cliente.

## Regra de bloqueio

Falha crítica de segurança, privacidade, integridade de dados, autorização de uso, claim enganosa ou fluxo central impede avanço. Exceções precisam ser explicitamente registradas e aprovadas pelo responsável competente; não podem ser ocultadas por uma pontuação média.
