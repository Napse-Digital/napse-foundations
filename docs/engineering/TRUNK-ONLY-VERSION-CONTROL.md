# Napse Engineering — Política de versionamento e entrega (Trunk-Only)

**Status:** obrigatória para todos os repositórios da Napse.  
**Modelo:** commit direto no trunk. Pull Requests e branches de trabalho não fazem parte do fluxo normal.  
**Trunk padrão:** `main`. Exceções de ambiente precisam estar documentadas e aprovadas.  
**Coordenação:** GitHub Project #1.  
**Fonte de verdade:** GitHub. O Vault recebe cópia de documentos duráveis, mas não substitui o repositório.

## 1. Regra fundamental

Toda alteração aprovada pelo responsável é integrada por **commit direto na branch trunk** do repositório. Não abrir PR para mudanças rotineiras, não criar branch temporária para tarefa e não manter branches pessoais/de agentes.

O trabalho acontece em sequência no trunk:
1. Atualizar a cópia local do trunk.
2. Confirmar a tarefa e seus critérios de aceite no GitHub Project #1.
3. Implementar uma unidade pequena e coerente.
4. Executar as verificações locais obrigatórias.
5. Revisar o diff completo.
6. Criar um commit convencional diretamente no trunk.
7. Fazer push fast-forward para o remoto.
8. Aguardar CI no commit publicado e verificar o resultado.
9. Registrar conclusão, evidências e follow-ups no GitHub Project #1.

**Nunca** fazer push de um commit que não tenha passado pelas verificações locais exigidas. **Nunca** usar force push no trunk. Se o remoto avançou, sincronizar e reaplicar/reconciliar a alteração; não sobrescrever o histórico.

## 2. O que significa trunk

- `main` é o trunk padrão e a linha principal de integração.
- Trunk deve permanecer funcional e recuperável.
- Não criar `develop`, `dev`, `staging`, `agent/*`, `codex/*`, `claude/*` ou branches por pessoa/ferramenta.
- Branches long-lived de ambiente só podem existir por necessidade operacional real e documentada. A branch `homolog` do MedCortex é uma exceção temporária, pois participa de um fluxo de deploy próprio; deve ser migrada para promoção de artefatos/ambientes quando viável.
- Uma branch antiga ou uma PR aberta não altera a regra. O trabalho pendente deve ser revisado, aproveitado e integrado ao trunk por commits diretos, ou encerrado explicitamente.

## 3. Tamanho e sequência dos commits

- Um commit deve representar uma mudança pequena, coesa e reversível.
- Não misturar refatoração, feature, formatação massiva e correção não relacionada.
- Fazer commits intermediários no trunk apenas quando cada estado continuar coerente e validável.
- Se uma tarefa for grande, dividi-la em etapas verticalmente integráveis; cada etapa deve deixar o trunk utilizável.
- Não acumular dias de alterações sem commit.
- Commits devem ser rastreáveis a uma issue/tarefa quando existir.
- Agentes e automações devem operar em sequência: nunca dois escritores publicam simultaneamente no mesmo trunk.

## 4. Convenção de mensagens

Adotar Conventional Commits:

```
<type>(<scope>): <imperative summary>

<body opcional>

Refs: #<issue>
```

Tipos:
- `feat`: nova capacidade compatível.
- `fix`: correção.
- `refactor`: mudança interna sem alteração intencional de comportamento.
- `perf`: melhoria de desempenho.
- `test`: testes.
- `docs`: documentação.
- `build`: build/dependências.
- `ci`: pipelines e automação.
- `chore`: manutenção.
- `revert`: reversão.

Exemplos:
- `feat(workflow): compile validated agent definitions`
- `fix(auth): reject expired session tokens`
- `ci(napse-foundations): validate creative studio build`
- `docs(engineering): define trunk-only delivery policy`

Mensagens vagas como `update`, `changes`, `fixes` e `wip` não são aceitas no trunk.

## 5. Gates obrigatórios antes do commit/push

O responsável deve executar os comandos definidos pelo repositório e revisar os resultados. A sequência mínima é:

1. **Escopo:** confirmar que o diff contém apenas a tarefa.
2. **Segredos:** verificar tokens, chaves, credenciais, arquivos `.env`, dados pessoais ou dados de clientes.
3. **Qualidade:** formatador, lint e análise estática aplicáveis.
4. **Testes:** testes unitários e, conforme o impacto, contrato, integração, E2E, migração e segurança.
5. **Build:** build de produção quando o projeto tiver artefato executável.
6. **Diff:** revisar `git diff --check`, `git diff` e `git status`.
7. **Commit:** somente depois dos gates anteriores passarem.

O nível de validação depende do risco, nunca pode ser inferior ao baseline do repositório:
- **NAF SDK / Python:** Ruff format, Ruff lint, Pyright, unit tests, contratos REST↔MCP, integração Docker Compose, testes de EventStore/RLS e health smoke.
- **Web / TypeScript / Desktop:** instalação determinística pelo lockfile, lint/format, typecheck, unit tests e build de produção; E2E para fluxos críticos.
- **Foundations / Design tooling:** typecheck/build de ferramentas executáveis, validação de schemas, assets e links/documentação quando aplicável.
- **MedCortex e sistemas clínicos:** testes de autorização, auditoria, privacidade, segurança, migrações e smoke tests; nunca usar dados clínicos reais em CI.
- **Sites estáticos:** build, links, referências de assets, acessibilidade básica e preview quando disponível.

Se um gate falhar, não publicar. Corrigir a causa ou registrar evidência de falha transitória de infraestrutura e repetir a validação. Não ignorar falha de teste para manter velocidade.

## 6. CI pós-push e recuperação

CI é executado em todo push para trunk. Como o modelo é commit direto, CI é uma verificação **pós-publicação** e não substitui os gates locais.

- Acompanhar o workflow do SHA exato publicado.
- Se CI falhar, interromper novas mudanças não relacionadas no repositório.
- Identificar se a falha é causada pelo commit ou pela infraestrutura.
- Se a alteração quebrou trunk, fazer imediatamente um commit corretivo ou `revert` direto no trunk, com teste de regressão quando aplicável.
- Não reescrever o histórico público e não apagar o commit defeituoso.
- Reexecutar CI e confirmar que trunk voltou ao estado saudável.
- Registrar causa, correção e follow-up no Project #1.

## 7. Segurança do trunk e acesso

O fluxo direto exige controles de acesso e disciplina operacional:
- Apenas mantenedores autorizados e automações explicitamente aprovadas podem escrever em trunk.
- Proibir force push e exclusão do trunk.
- Exigir autenticação forte e proteção de credenciais.
- Usar permissões mínimas em GitHub Actions; workflows de validação não recebem segredos de produção.
- Habilitar secret scanning, push protection e alertas de dependências quando disponíveis.
- Não colocar segredos, dados de clientes ou dados pessoais em commits, logs ou fixtures.
- Para mudanças de alto risco (autenticação, autorização, criptografia, dados clínicos, migrações destrutivas, deploy/infraestrutura), exigir revisão independente antes do commit direto. A revisão é um controle humano, não uma PR.

**Limitação importante:** branch protection que exige PR é incompatível com commit direto. A configuração deve permitir push apenas a mantenedores/automações autorizadas, bloquear force push/exclusão e aplicar controles compatíveis. Não declarar essas configurações ativas sem leitura de confirmação no GitHub.

## 8. Reversão, releases e versionamento semântico

Para SDKs, bibliotecas, APIs e pacotes consumidos externamente, aplicar SemVer:
- **MAJOR:** quebra de compatibilidade pública.
- **MINOR:** capacidade nova compatível.
- **PATCH:** correção compatível.
- Pré-lançamentos: `-alpha.N`, `-beta.N`, `-rc.N`.

Releases:
1. Partir de um commit validado no trunk.
2. Criar tag anotada e imutável, por exemplo `v1.4.2`.
3. Gerar release notes com commits/issues associados e notas de migração.
4. Construir o artefato uma vez e promover o mesmo artefato entre homologação e produção.
5. Registrar tag, SHA de origem, digest do artefato, execução CI e ambiente.
6. Manter artefato anterior conhecido como bom e procedimento de rollback.
7. Nunca mover ou sobrescrever uma tag publicada; corrigir com nova versão.

Para aplicações sem contrato público de pacote/API, usar identificador de release e artefato imutável sem forçar SemVer artificialmente.

## 9. Deploy

- CI de trunk valida; deploy é uma etapa separada.
- Produção usa aprovação explícita e segredos por ambiente.
- Promover o mesmo artefato imutável de homologação para produção; não recompilar para cada ambiente.
- Executar smoke tests após deploy e observar erros, latência e fluxos críticos.
- Migrações devem permitir compatibilidade durante deploy gradual sempre que aplicável (expand/migrate/contract).
- Falha de health check aciona rollback ou resposta formal a incidente.

## 10. Branches legadas e exceções

A política elimina branches de trabalho como mecanismo normal, mas não autoriza apagar histórico existente sem inspeção.

Para cada branch existente:
1. Identificar seu propósito, commits exclusivos e relação com trunk.
2. Se o trabalho ainda for válido, portar as mudanças para trunk em commits pequenos e testados.
3. Se já estiver integrado, confirmar equivalência antes de excluir a referência.
4. Se estiver abandonado, registrar decisão e encerrar.
5. Não apagar branches de ambiente documentadas sem migrar primeiro o deploy.

PRs abertas no momento da adoção devem ser tratadas como legado: revisar diff, aproveitar o conteúdo útil e fechar depois da integração direta validada. Não criar novas PRs para o fluxo normal.

## 11. Métricas de melhoria contínua

Revisar semanalmente durante a adoção e mensalmente após estabilização:
- falhas de CI no trunk por semana;
- tempo entre commit e CI verde;
- frequência de commits corretivos/reverts;
- tempo de ciclo da tarefa;
- frequência de deploy e rollback;
- falhas de validação local;
- quantidade de branches/PRs legadas restantes.

O objetivo é reduzir retrabalho e tempo de feedback sem reduzir qualidade. Se a taxa de falha no trunk subir, reduzir tamanho das mudanças e reforçar gates locais antes de aumentar automação ou velocidade.

## 12. Checklist operacional

- [ ] Tarefa registrada no GitHub Project #1 com critérios de aceite.
- [ ] Trunk atualizado e sem alterações locais não relacionadas.
- [ ] Mudança pequena, coesa e reversível.
- [ ] Segredos/dados sensíveis ausentes.
- [ ] Gates locais aplicáveis aprovados.
- [ ] Diff completo revisado.
- [ ] Commit Conventional Commit direto em trunk.
- [ ] Push fast-forward; nunca force push.
- [ ] CI do SHA publicado concluído e verde.
- [ ] Project #1 atualizado com resultado e evidências.
- [ ] Documentação durável sincronizada no Vault, sem segredos/dados sensíveis.

## Referências

- Gitfluence — *What is Workflow Optimization?* (link solicitado; conteúdo não foi recuperado diretamente nesta sessão).
- GitHub Docs — Git, commits, Actions security hardening, branch protection e releases.
- Conventional Commits 1.0.0.
- Semantic Versioning 2.0.0.
