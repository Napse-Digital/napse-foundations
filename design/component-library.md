# Napse Component Library — Visual Contracts

## 1. Princípio de arquitetura

A biblioteca é copy-owned: componentes são implementados no repositório Napse, com tokens e contratos locais. shadcn/ui serve como referência de arquitetura/composição e acessibilidade, não como estética pronta a ser copiada.

Cada componente deve ter:
- propósito;
- anatomia;
- variantes;
- estados;
- tokens consumidos;
- comportamento;
- regras responsivas;
- requisitos de acessibilidade;
- exemplo real na homepage.

## 2. Camadas de tokens

1. Primitive: valores originais do Design Kit v1.
2. Semantic: papel visual derivado (surface, text, border, action, ambient).
3. Component: valores específicos de botão, card, nav, accordion, diagram e timeline.

Componentes não podem conter hex arbitrário. Consumir variáveis semânticas.

## 3. Componentes prioritários

| Componente | Variantes | Estados |
|---|---|---|
| Header | desktop, mobile, scrolled | default, open, focus |
| Button | primary-dark, primary-light, secondary-dark, secondary-light, text | hover, focus, pressed, disabled |
| Section heading | standard, split, centered | static/reveal |
| Surface | editorial-light, card-light, card-forest, panel-deep | default, hover only if interactive |
| Capability item | list, compact-grid | default, focus, hover |
| Process step | horizontal, vertical | upcoming, active, complete (somente visualização de leitura) |
| Diagram node | process, context, agent, tool, human | default, highlighted, focus |
| Responsibility panel | client, napse | default |
| Accordion | single item, list | closed, open, focus |
| CTA block | dark, sage | default, focus |
| Footer | desktop, mobile | default |

## 4. Button contract

- primary-dark: Pale Mint + Ink em fundo escuro;
- primary-light: Deep Forest + White em fundo claro;
- secondary: transparente, borda e texto contextuais;
- text: link textual com foco visível;
- primary é sólido, nunca gradiente;
- altura mínima 48px, 52–56px desktop;
- área interativa mínima 44×44px;
- raio 12px;
- somente um CTA dominante por bloco.

## 5. Surface contract

- cards devem seguir a matriz da Visual Language v2;
- superfícies claras usam texto Ink/Body;
- superfícies escuras usam Canvas/Pale Mint;
- border e shadow vêm de tokens;
- não criar card apenas para preencher grid;
- não aninhar cards;
- cor de card é variante semântica, não uma escolha local.

## 6. Typography contract

- H1, H2, H3 usam a escala comum;
- todos os headings de mesmo nível compartilham tamanho/line-height/weight;
- labels não podem parecer headings;
- body nunca abaixo de 16px em conteúdo principal mobile;
- usar Manrope para display e Inter para body/UI.

## 7. Component API e código

- React components pequenos e focados;
- props tipadas em TypeScript;
- composição via children;
- estados acessíveis no DOM;
- evitar abstração prematura e wrappers sem necessidade;
- componentes de marketing devem aceitar conteúdo existente sem reescrever copy;
- movimento pode ser adicionado por wrapper Motion sem alterar conteúdo semântico.

## 8. Critério de aceitação

Um componente só entra na biblioteca quando:
- aparece em pelo menos um caso real ou exemplo de story;
- tem variantes e estados documentados;
- consome tokens;
- funciona com teclado e toque;
- respeita reduced motion;
- tem screenshots desktop e mobile;
- não introduz divergência cromática ou tipográfica.
