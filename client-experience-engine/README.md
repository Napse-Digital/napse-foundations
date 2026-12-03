# Client Experience Engineering — Napse Core

> Especificação de capacidade da Napse para transformar contexto de clientes em experiências e sistemas digitais implementados, validados e mantidos.

**Status:** foundation v0.1 — definição de escopo e processo. Não representa uma ferramenta já implementada nem uma capacidade comercial validada.

## 1. Propósito

Estabelecer um sistema repetível de engenharia criativa e digital que receba informações, materiais e objetivos de um cliente; interprete esse contexto; produza um briefing estruturado; determine a solução digital apropriada; e conduza sua concepção, construção, validação, implantação e evolução.

A capacidade não se limita a landing pages. Pode resultar em sites, aplicações, sistemas internos, portais, dashboards, interfaces, automações integradas e outros artefatos digitais quando forem a resposta adequada ao problema.

## 2. Posição no Napse Core

Esta capacidade faz parte do processo operacional da Napse e também pode apoiar aquisição e conversão. Não é uma empresa separada, uma agência de sites ou um gerador autônomo de páginas.

A Napse atua de forma generalista quanto aos setores atendidos. O foco está na capacidade operacional necessária, não em impor uma identidade visual, arquitetura ou solução única a todos os mercados.

## 3. Relação com os sistemas existentes

### Identidade-mãe Napse
A identidade Napse, suas regras, tokens e padrões de qualidade são mantidos nos documentos normativos de `../brand` e `../design`. Eles definem a qualidade e a autoridade visual da Napse, não a aparência obrigatória de todos os projetos de clientes.

### Direção específica de cada cliente
Cada cliente recebe uma direção própria, construída a partir de seu contexto, posicionamento, público, objetivos, ativos e restrições. A direção do cliente não deve ser uma cópia automática da identidade Napse nem um template genérico.

### Napse Creative Engine
O módulo Creative Engine, proposto separadamente no [PR #3](https://github.com/Napse-Digital/napse-foundations/pull/3), atende à identidade e à produção criativa da própria Napse — sistema de marca, conteúdo/editorial, peças e estúdio de ativos. Ele pode fornecer métodos e ferramentas reutilizáveis, mas não substitui esta capacidade de intake, briefing, especificação e entrega de experiências digitais para clientes. Como o PR #3 ainda não foi incorporado à `main`, esta referência registra a fronteira conceitual sem pressupor que o diretório já esteja disponível na branch principal.

### Componentes e produto
A capacidade deve reutilizar e alimentar a biblioteca técnica e visual da Napse. Reutilização não significa impor o mesmo resultado visual: componentes devem aceitar configuração, variantes, tokens e regras específicas do cliente.

## 4. Fluxo de ponta a ponta

1. **Intake:** receber materiais, referências, documentos, imagens, objetivos e contexto operacional.
2. **Inventário e procedência:** organizar os materiais, identificar origem, direitos, atualidade, confiabilidade e lacunas.
3. **Interpretação:** analisar negócio, operação, público, posicionamento, proposta de valor, jornada e problema a resolver.
4. **Briefing estruturado:** consolidar fatos, hipóteses, decisões, requisitos, restrições, perguntas pendentes e critérios de sucesso.
5. **Escolha da solução:** determinar se o resultado adequado é landing page, site, sistema, aplicação, portal, dashboard ou combinação de capacidades.
6. **Direção e especificação:** estabelecer arquitetura da informação, UX, direção visual específica do cliente, conteúdo, fluxos, dados, integrações e requisitos técnicos.
7. **Projeto e construção:** produzir protótipos, interfaces, componentes, código, integrações e funcionalidades.
8. **Avaliação:** testar conteúdo, design, acessibilidade, responsividade, segurança, performance e comportamento funcional.
9. **Entrega e operação:** implantar, documentar, transferir ou operar conforme o acordo, monitorar e corrigir.
10. **Aprendizado da fábrica:** registrar ativos reutilizáveis, padrões, falhas, custos, tempos e oportunidades de productização.

## 5. Entradas e saídas

### Entradas
- Formulários e respostas de discovery.
- Documentos, apresentações, planilhas e dados fornecidos.
- Imagens, fotografias, vídeos, logos e materiais de marca.
- Sites e canais existentes.
- Referências visuais e exemplos aprovados/reprovados.
- Informações sobre público, oferta, operação, sistemas, restrições e objetivos.
- Requisitos legais, de privacidade, segurança e acessibilidade quando aplicáveis.

### Saídas intermediárias
- Inventário de materiais e ativos com procedência.
- Briefing estruturado e registro de lacunas.
- Mapa de público, proposta de valor e jornada.
- Direção criativa e visual específica do cliente.
- Arquitetura de informação e especificação de UX/UI.
- Requisitos funcionais e não funcionais.
- Plano de implementação, avaliação e implantação.

### Entregáveis finais possíveis
- Landing pages e sites.
- Aplicações web e sistemas internos.
- Portais, dashboards e painéis administrativos.
- Design systems e bibliotecas de interface específicas do cliente.
- Componentes, integrações, automações e agentes conectados à experiência.
- Documentação, handoff, operação gerenciada e evolução.

## 6. Princípios

- Problema e contexto antes da escolha da tecnologia ou do formato.
- O briefing é uma transformação interpretativa, não uma transcrição dos materiais.
- Distinguir fatos fornecidos, evidências externas, inferências, hipóteses e decisões.
- Não preencher lacunas com informações inventadas; registrar perguntas e incertezas.
- Direção visual de cliente é individual; padrão de qualidade é transversal.
- Usar imagens do cliente quando forem adequadas e autorizadas.
- Quando imagens forem ausentes ou fracas, preferir tipografia, símbolos, diagramas e abstrações bem dirigidas a imagens genéricas ou falsas.
- Não inventar depoimentos, métricas, credenciais, resultados, integrações ou funcionalidades.
- Projetar para responsividade, acessibilidade, segurança, manutenção e performance desde o início.
- Reutilizar componentes sem apagar as particularidades do cliente.
- Não publicar, comprar serviços ou realizar ações externas sem autorização e limites definidos.
- A existência de um artefato não equivale à sua aprovação.

## 7. Qualidade e aprovação

A entrega só avança pelos gates definidos em [quality-gates.md](./quality-gates.md). O processo exige validação no artefato real, não apenas em prompts, wireframes ou screenshots estáticos.

## 8. Limites de arquitetura e repositórios

Esta pasta em Napse Foundations é a fonte normativa da capacidade: conceitos, processo, critérios, contratos e decisões.

**Não criar um repositório de implementação nesta etapa.** A necessidade de um serviço independente ainda não foi demonstrada. O código futuro deverá ser alocado após definir os limites entre:
- superfície de coordenação interna da Napse;
- runtime/SDK de agentes e automações;
- ferramentas de criação e avaliação;
- aplicações e sistemas entregues a cada cliente;
- bibliotecas reutilizáveis e produtos configuráveis.

Não presumir que Napse Digital Desktop, Chavess ou NAF SDK sejam automaticamente o runtime desta capacidade. A fronteira precisa ser definida por requisitos e uma auditoria técnica antes de qualquer novo repositório.

## 9. Documentos do módulo

- [Intake e briefing](./intake-and-briefing.md)
- [Pipeline de entrega](./delivery-pipeline.md)
- [Gates de qualidade](./quality-gates.md)

## 10. Próximas decisões

- Definir o formulário/canal de intake e os formatos de upload.
- Definir o schema versionado do briefing e o modelo de proveniência dos materiais.
- Definir como a biblioteca de referências é indexada, etiquetada, pesquisada e vinculada a cada cliente.
- Definir os contratos entre briefing, direção criativa, especificação, implementação e QA.
- Escolher armazenamento e runtime somente após os requisitos e fronteiras estarem claros.
- Validar o fluxo com um projeto real, começando pelo caso Dr. Leonardo sem confundi-lo com a identidade institucional Napse.
