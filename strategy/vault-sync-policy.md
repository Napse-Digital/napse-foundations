# Política de sincronização com o Vault

**Status:** regra operacional obrigatória para todos os repositórios relacionados à Napse.  
**Vault canônico:** [gabriel-slchaves/vault-knowledge](https://github.com/gabriel-slchaves/vault-knowledge).  
**Local principal:** `1 PROJETOS/Napse/`.

## 1. Regra

Todo conteúdo autoral criado ou alterado em qualquer repositório relacionado à Napse deve ter uma cópia correspondente no Vault. A regra vale para Napse Foundations e para os demais repositórios do ecossistema Napse.

Inclui, entre outros:
- documentos, briefings, planos, pesquisas e especificações;
- decisões e registros de arquitetura;
- código-fonte e arquivos de configuração autorais;
- workflows, prompts, skills e testes;
- conteúdo de issues, pull requests, comentários e decisões de revisão;
- artefatos de produto e materiais operacionais.

Não basta adicionar um link para o repositório: a exigência é uma cópia do conteúdo, com referência à origem.

## 2. O que não deve ser copiado

Nunca copiar para o Vault:
- segredos, tokens, chaves privadas, senhas ou credenciais;
- dados pessoais, dados de saúde ou conteúdo confidencial de clientes sem autorização e necessidade legítima;
- dependências vendorizadas, caches, builds e arquivos gerados descartáveis;
- binários grandes que já tenham um local de armazenamento controlado; nesse caso, registrar no Vault a referência, versão, hash e localização.

Se houver dúvida sobre sensibilidade, não copiar o conteúdo sensível; registrar apenas metadados não confidenciais e pedir decisão antes de prosseguir.

## 3. Padrão de espelhamento

Para cada arquivo autoral criado/alterado:
1. Preservar caminho relativo e nome quando fizer sentido; caso contrário, usar uma estrutura equivalente em `1 PROJETOS/Napse/`.
2. Copiar o conteúdo integral, sem substituir por resumo.
3. Registrar no início da cópia a origem (repositório, branch, caminho e URL) e a data da sincronização.
4. Para issues, PRs e comentários, arquivar o texto integral e o URL/identificador.
5. Manter os arquivos relacionados agrupados por projeto e assunto.
6. Atualizar o índice/MOC do Vault quando a nova cópia criar um ponto de entrada relevante.

## 4. Ordem de conclusão

Uma alteração em repositório Napse só pode ser marcada como concluída quando:
- a alteração de origem foi confirmada pelo GitHub;
- a cópia correspondente foi criada/atualizada no Vault;
- o conteúdo da cópia foi relido ou comparado com a origem;
- os links de origem e destino foram registrados;
- o registro de trabalho indica ambos os commits/URLs.

Se a cópia falhar, declarar a sincronização pendente. Não afirmar conclusão integral.

## 5. Fonte de verdade e divergências

- O repositório de produto/engenharia continua sendo a fonte de verdade para build, execução, testes e histórico de código.
- O Vault é a cópia de preservação, navegação, contexto e coordenação do conhecimento.
- A cópia no Vault não substitui Git, testes ou revisão de código.
- Quando origem e cópia divergirem, comparar os commits e sincronizar a versão mais recente; não escolher silenciosamente uma delas.
- Nunca editar apenas a cópia do Vault quando a mudança pretendida pertence ao repositório de origem.

## 6. Checklist obrigatório por alteração

- [ ] Identificar todos os arquivos e registros autorais criados/alterados.
- [ ] Confirmar que nenhum segredo ou dado sensível será replicado.
- [ ] Copiar cada item para o Vault.
- [ ] Registrar origem, branch, commit e destino.
- [ ] Verificar conteúdo e links.
- [ ] Atualizar índice/MOC se necessário.
- [ ] Reportar separadamente estado do repositório e estado da sincronização.

## 7. Aplicação nesta rodada

Esta rodada atualiza o plano de continuidade, a validação de compradores, o playbook de distribuição, o bootstrap executivo, o índice estratégico e esta política. O conteúdo de Issue #2 e o comentário de PR #1 também devem ser arquivados no Vault.

A política passa a valer para novas alterações nos repositórios Napse; a auditoria e sincronização retroativa dos demais repositórios é uma tarefa própria, não deve ser declarada concluída por esta rodada.
