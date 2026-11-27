# UI Kit — Napse

> **Escopo:** biblioteca de padrões visuais para a presença digital institucional.  
> **Status:** fundação baseada no Design Kit v1; componentes finais serão definidos junto aos mockups.  
> **CSS de referência:** [design-system.css](./design-system.css).

## 1. Propósito

O UI Kit registra componentes recorrentes e define sua aparência, uso, variantes e estados. Seu objetivo é manter consistência visual e evitar decisões isoladas durante a elaboração dos mockups.

O kit atual fornece uma base inicial. Ele não representa a biblioteca completa nem a especificação final de interações.

## 2. Princípios

- Reutilizar padrões existentes antes de criar novas variantes.
- Manter hierarquia visual clara.
- Preservar a paleta verde-esmeralda/menta.
- Garantir consistência de tipografia, bordas, raios e ícones.
- Criar variantes somente quando houver diferença real de contexto ou função.
- Documentar todos os estados interativos.
- Garantir uso por mouse, teclado e toque.

## 3. Componentes iniciais

### 3.1. Botão primário

**Classe do kit:** `.button-primary`

Uso: ação principal, sobretudo o CTA de contato.

Aparência:
- fundo em gradiente menta;
- texto escuro;
- raio médio;
- sombra discreta;
- resposta visual sutil ao hover.

### 3.2. Botão secundário escuro

**Classe do kit:** `.button-secondary`

Uso: ação secundária em superfície escura.

Aparência:
- fundo translúcido;
- borda menta com baixa opacidade;
- texto claro.

### 3.3. Botão secundário claro

**Classe do kit:** `.button-secondary-light`

Uso: navegação auxiliar em superfície clara.

Aparência:
- fundo transparente;
- borda discreta;
- texto em verde escuro.

### 3.4. Card claro

**Classe do kit:** `.card`

Uso: capacidades, etapas, blocos explicativos e conteúdo agrupado.

Aparência:
- superfície branca;
- borda leve;
- raio large;
- sombra discreta.

Cards sem interação não devem sugerir clique.

### 3.5. Card escuro

**Classe do kit:** `.card-dark`

Uso: agrupamento de informações técnicas e painéis de destaque.

Aparência:
- fundo escuro esmeralda;
- texto claro;
- borda sutil;
- raio extra large;
- sombra controlada.

### 3.6. Eyebrow / badge

**Classe do kit:** `.eyebrow`

Uso: rótulo curto de seção.

Aparência:
- formato de pílula;
- caixa alta;
- tracking ampliado;
- ponto verde;
- borda discreta.

O badge deve ser subordinado ao heading.

### 3.7. Icon tile

**Classe do kit:** `.icon-tile`

Uso: suporte visual a cards e etapas.

Aparência:
- tile quadrado;
- fundo menta claro;
- ícone linear verde;
- dimensões consistentes.

### 3.8. Indicador de status

**Classe do kit:** `.status-dot`

Uso: estado real e verificável de um elemento.

Não usar para sugerir que uma integração está conectada se isso não for verdadeiro. Quando status importar, incluir rótulo de texto além da cor.

## 4. Ícones

A referência do kit é um sistema linear inspirado em Lucide.

Regras:
- traço consistente;
- terminais arredondados;
- construção geométrica simples;
- mesma escala para funções equivalentes;
- ícone escolhido por significado, não só decoração;
- rótulo acessível quando funcional.

## 5. Componentes a especificar nos wireframes

- header e navegação;
- menu mobile;
- links inline;
- cards de capacidades;
- etapas do processo;
- diagrama de integração;
- accordion de FAQ;
- CTA final;
- footer;
- formulário de contato, caso seja definido;
- campos, erros e confirmação, se houver formulário.

Não fixar comportamentos finais antes da especificação de interação.

## 6. Estados

Cada componente interativo deverá prever os estados aplicáveis:
- default;
- hover;
- focus-visible;
- active;
- disabled;
- loading;
- erro;
- sucesso.

## 7. Responsividade e acessibilidade

- componentes devem funcionar em mouse, teclado e toque;
- não usar hover como único meio de acesso;
- alvos de toque devem ter tamanho confortável;
- foco deve ser visível;
- textos e ícones devem manter contraste;
- movimento deve respeitar preferência reduzida;
- cards e diagramas devem adaptar-se sem reduzir texto a tamanhos ilegíveis.

## 8. Contraste e uso de cor

- Texto normal em superfícies claras deve usar Ink ou Body.
- Eyebrows, links e números pequenos devem usar Forest (`#305B4F`).
- Metadados pequenos devem usar Muted Green (`#556A65`).
- Accent (`#348C6F`) é prioritariamente para ícones, linhas, bordas, pontos e estados; evitar como texto pequeno em branco/canvas.
- Muted (`#7C8984`) não deve ser usado para texto normal pequeno em branco/canvas.
- Preservar os valores de cor do kit; alterar a função de uso antes de propor novos valores.
- Consultar a [auditoria de contraste](./contrast-audit.md).

## 9. Critério de conclusão

O UI Kit estará pronto para orientar o handoff quando cada componente utilizado nos mockups tiver anatomia, variantes, tokens, estados, comportamento, regras responsivas e critérios de acessibilidade documentados.

