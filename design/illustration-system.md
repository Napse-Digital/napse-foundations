# Napse Illustration & Diagram System

## 1. Objetivo

Criar uma linguagem de ilustração técnica própria para a Napse. O diagrama deve explicar processos, responsabilidades e arquitetura; nunca funcionar como decoração abstrata.

## 2. Asset library

Os arquivos-fonte SVG editáveis estão em [assets/design-engineering](../assets/design-engineering/README.md):
- hero-operational-topology.svg
- operational-flow.svg
- agent-architecture.svg
- engineering-journey.svg
- responsibility-boundary.svg

Foundations é a fonte de verdade. Repositórios de implementação copiam esses ativos e podem adaptar layout/escala, mas devem preservar a geometria semântica e a paleta Napse.

## 3. Gramática visual

- formato principal: SVG 2D;
- strokes lineares com espessura consistente;
- terminais arredondados discretos;
- formas orgânicas derivadas do símbolo Napse usadas como detalhe, não como substituto do conceito;
- setas e linhas indicam direção e dependência;
- nós têm nomes e função;
- cor tem papel semântico: processo, contexto, agente, ferramenta, validação;
- fundos e painéis usam os tokens de superfície da Visual Language v2.

## 4. Vocabulário semântico

| Entidade | Representação | Não representar como |
|---|---|---|
| Entrada | porta/nó de entrada com label | esfera aleatória |
| Processo | trilha ou sequência | círculo decorativo |
| Contexto/dados | documento/base com conexão | nuvem genérica |
| Regras | condição/branch | brilho ou ícone abstrato |
| Agente | módulo central identificado | cérebro/robô genérico |
| Ferramenta/sistema | módulos externos nomeados | logos inventados |
| Ação | seta direcionada e estado | pulso sem destino |
| Exceção | branch lateral para revisão | erro vermelho genérico |
| Humano | ponto explícito de validação | avatar fictício |
| Reutilização | componente extraído de solução validada | fábrica automática imaginária |

## 5. Diagramas oficiais da biblioteca

### D01 — Operational Flow
Entrada → contexto → regras/decisão → ação → exceção/avaliação humana.

### D02 — Agent Architecture
Processo/contexto alimentam agente/orquestração; agente consulta ferramentas e sistemas; decisões delimitadas e exceções retornam para validação humana.

### D03 — Engineering Journey
Discovery → estratégia/arquitetura → build/integração → go-live/avaliação → operação/evolução (quando contratada).

### D04 — Responsibility Boundary
Cliente: contexto, regras, decisões e operação empresarial.
Napse: engenharia, integração, testes, implantação e manutenção/evolução técnica quando contratadas.

### D05 — Reuse Lifecycle
Projeto específico → padrões observados → avaliação de repetibilidade → componente documentado/testado → uso futuro quando aplicável.

## 6. Restrições

- Não usar 3D ornamental, órbitas genéricas, partículas aleatórias ou glows como conteúdo.
- Não colocar o símbolo Napse no centro de todos os diagramas.
- Não sugerir conexões ativas, automações implantadas ou fornecedores parceiros sem prova.
- Não usar o personagem oficial em diagramas técnicos.
- A arte humanoide 3D anterior fica arquivada e não é usada na homepage atual.
- Não inserir texto novo dentro da imagem que duplique ou contradiga a copy.

## 7. Responsividade

- desktop: fluxo horizontal quando a leitura causal for clara;
- tablet: reduzir distância e número de colunas, preservando labels;
- mobile: fluxo vertical com conectores e rótulos legíveis;
- não reduzir fonte de diagrama abaixo de 12px;
- SVG deve preservar viewBox e permitir reflow de container sem distorção.

## 8. QA semântico

Para cada diagrama, registrar:
1. conceito representado;
2. entidades;
3. direção das relações;
4. estados possíveis;
5. simplificações feitas;
6. o que o diagrama não afirma;
7. texto alternativo equivalente.
