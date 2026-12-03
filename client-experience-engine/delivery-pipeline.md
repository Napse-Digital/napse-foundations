# Pipeline de Entrega — Client Experience Engineering

## 1. Princípio de decisão

O formato não deve ser escolhido porque a Napse sabe construir landing pages. Deve ser escolhido pelo problema e pelo resultado operacional.

Possíveis classes de entrega:
- Landing page: conversão de uma oferta ou ação delimitada.
- Site institucional/editorial: apresentar organização, autoridade, serviços e conteúdo.
- Aplicação web: executar tarefas e fluxos de usuários.
- Sistema interno: apoiar ou automatizar processos de operação.
- Portal: oferecer acesso segmentado a informações e serviços.
- Dashboard: observar indicadores e estados de uma operação.
- Experiência composta: combinação de interface, agentes, automações e integrações.

## 2. Etapas

### 2.1 Diagnóstico e decisão de escopo
Ler o briefing, identificar problema, usuários, jornada e restrições. Selecionar o tipo de artefato e registrar por que ele é adequado.

### 2.2 Direção específica do cliente
Construir uma tese visual e verbal própria a partir de posicionamento, público, mercado, materiais, referências e contexto. Registrar:
- atributos de marca e impressão desejada;
- paleta, tipografia, grid, ritmo e densidade;
- fotografia, ilustração, símbolos e abstrações;
- referências aprovadas e rejeitadas;
- motion, interação e comportamento responsivo;
- regras de uso dos ativos do cliente.

A identidade-mãe da Napse governa o padrão de execução e não substitui a identidade do cliente.

### 2.3 Arquitetura de informação e experiência
Definir sitemap, hierarquia, jornadas, fluxos, estados, navegação, conteúdo, chamadas para ação e requisitos de acessibilidade.

### 2.4 Especificação
Definir contratos de dados, requisitos funcionais/não funcionais, integrações, permissões, estados de erro, observabilidade, ambientes e critérios de aceite.

### 2.5 Prototipagem e construção
Produzir wireframes quando úteis, protótipos, componentes, frontend, backend, integrações e conteúdo. Não exigir artefatos intermediários que não reduzam risco ou incerteza.

### 2.6 Avaliação
Executar testes funcionais e visuais no produto renderizado e nos fluxos reais. Corrigir bloqueadores antes do deploy.

### 2.7 Deploy e handoff
Configurar ambiente, domínio, analytics e integrações somente conforme escopo e autorização. Documentar operação, acessos, limitações, rollback e responsabilidade.

### 2.8 Operação e evolução
Monitorar erros, performance, conversão ou indicadores operacionais relevantes. Corrigir, manter e evoluir conforme o modelo contratado.

## 3. Reutilização e productização

Cada projeto deve gerar dois resultados:
1. Entrega específica ao cliente, com identidade, dados, permissões e requisitos próprios.
2. Aprendizado interno: componentes, templates, padrões, integrações, agentes, testes e documentação reutilizáveis.

Antes de promover um ativo à biblioteca, remover dados e segredos do cliente, revisar direitos de propriedade intelectual e tornar configurações explícitas. Não reutilizar conteúdo, dados, imagens ou identidade de um cliente em outro projeto sem autorização.

## 4. Controle de estado

Estados sugeridos:
- intake
- briefing_draft
- briefing_review
- scoped
- direction
- specified
- building
- qa
- client_review
- approved
- deployed
- operating
- archived

Mudanças de estado precisam de critérios verificáveis e responsável identificado. Um arquivo criado não prova que a etapa foi concluída.

## 5. Interfaces entre etapas

Cada etapa recebe artefatos versionados da anterior e devolve saídas explícitas:
- Intake → inventário e briefing draft.
- Briefing → escopo, lacunas e critérios de sucesso.
- Escopo → tipo de solução e plano de entrega.
- Direção/UX → sistema visual do cliente, arquitetura e protótipos.
- Especificação → requisitos e contratos de implementação.
- Construção → artefato executável e evidências de teste.
- QA → relatório de defeitos, aprovações e bloqueios.
- Deploy → registro de release, configuração e handoff.
- Operação → métricas, incidentes e backlog de evolução.

## 6. Participação humana

A automação pode coletar, organizar, analisar, propor, gerar e testar. Aprovações de identidade, claims, escopo, uso de ativos, gastos, publicação e mudanças externas permanecem com responsáveis autorizados. O processo pode ser assíncrono, mas não deve esconder decisões que exigem julgamento humano.
