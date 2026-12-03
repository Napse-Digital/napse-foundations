# Napse Visual Language v2 — Soft Emerald Systems

> Status: direção de evolução para revisão; complementa a Creative Engineering Spec v1.0.
> Autoridade: decisões explícitas mais recentes do responsável pelo projeto prevalecem sobre mockups e direções anteriores.
> Escopo: identidade visual aplicada a websites, landing pages, produtos e materiais digitais Napse.
> Copy: este documento não autoriza alterações em textos editoriais ou claims.

## 1. Tese visual

**Soft Emerald Systems — inteligência em movimento, com precisão e calor material.**

A Napse deve parecer uma empresa de engenharia sofisticada, humana e tecnicamente segura. A experiência precisa ser macia sem ser infantil, tecnológica sem neon, premium sem ostentação, sensual sem efeitos gratuitos e inteligente sem diagramas abstratos que não expliquem nada.

A sensação desejada:
- verde macio, profundo e luminoso;
- transições esmaecidas, longas e contínuas;
- tipografia editorial precisa e consistente;
- superfícies verdes com materialidade sutil;
- diagramas que expliquem relações reais;
- movimento lento no ambiente e preciso na interface;
- composição com grid rigoroso e respiro deliberado.

## 2. Precedência e mudança de direção

Este documento atualiza a aplicação visual da identidade para novas implementações. Não apaga nem altera os valores-fonte do Design Kit v1.

1. Tokens-base originais permanecem imutáveis.
2. Novos tokens semânticos podem ser derivados por mistura dos tokens oficiais, sem inventar uma nova família cromática.
3. A homepage deixa de interpretar "predominantemente escura" como obrigação de manter todos os blocos escuros.
4. Superfícies sage e canvas ganham protagonismo, intercaladas com zonas Deep Forest de forma narrativa.
5. A continuidade é global: superfícies claras/escurecidas são planos de conteúdo integrados ao mesmo campo, nunca fundos independentes que terminam abruptamente.
6. A copy existente é conteúdo bloqueado durante esta etapa.

## 3. Paleta: tokens-base e tokens semânticos

### 3.1. Tokens-base imutáveis

Consumir exclusivamente os valores de `design/design-tokens.json`:
- Deep Forest `#081715`
- Dark Emerald `#1E443A`
- Forest `#305B4F`
- Muted Green `#556A65`
- Sage `#6D9E8F`
- Mint `#9BC7B8`
- Pale Mint `#B2D6C9`
- Accent `#348C6F`
- Canvas `#F0F4F2`
- White `#FFFFFF`
- Ink `#10201C`
- Body `#53615C`
- Muted `#7C8984`
- Line `#DCE7E2`

### 3.2. Camada semântica derivada

Os nomes abaixo são papéis, não novos valores oficiais. Derivar via `color-mix()`, alpha e gradientes dos tokens-base:

| Token semântico | Origem | Uso |
|---|---|---|
| `surface-sage-soft` | Canvas + Sage em baixa proporção | superfícies claras amplas |
| `surface-sage-raised` | Canvas + Mint | cards claros e painéis |
| `surface-mint-wash` | Pale Mint + Canvas | destaque suave |
| `surface-forest-soft` | Dark Emerald + Sage | cards verdes intermediários |
| `surface-forest-deep` | Deep Forest + Dark Emerald | zonas de foco |
| `border-sage` | Forest/Line com alpha | bordas claras discretas |
| `text-on-sage` | Ink / Body | texto em superfícies claras |
| `text-on-forest` | Canvas / Pale Mint | texto em superfícies escuras |

Não criar hex arbitrário para "consertar" uma composição. Se uma mistura precisar de novo valor, documentar a derivação e o motivo.

### 3.3. Proporção e ritmo cromático

A página não deve alternar dark/light como listras. Usar uma sequência de massas com transições longas:
- 45–60% superfícies claras sage/canvas;
- 25–40% campo Deep Forest/Dark Emerald;
- 10–15% realces mint, linhas e estados.

As proporções são um ponto de partida para revisão visual, não uma regra matemática por section. O ritmo deve parecer uma única composição.

## 4. Background e continuidade

O background é uma atmosfera global, não uma coleção de gradientes locais.

**Obrigatório**
- um único campo ambiental por trás de toda a página;
- SVG vetorial contínuo como fallback;
- gradientes grandes, de baixa frequência e com zonas de sobreposição extensas;
- curvas orgânicas inspiradas no asset original de ondas;
- transições entre superfícies claras e escuras com máscaras/fades de grande escala;
- bordas e containers nunca expõem uma faixa de fundo inesperada.

**Proibido**
- gradientes independentes que terminam exatamente na borda de cada section;
- faixas horizontais duras entre verde claro e escuro;
- branco puro como fundo padrão;
- gradientes arco-íris, glow ciano/roxo ou aurora genérica;
- repetir ou esticar o bitmap original;
- blur usado para esconder um corte mal construído.

### Modelo de composição

1. `ambient-canvas`: SVG de página inteira, posicionado globalmente.
2. `ambient-light`: camadas radiais de baixa opacidade, sobrepostas e sem limites retangulares.
3. `surface-plane`: planos editoriais com cor semântica, com fade nas bordas quando ocuparem grandes áreas.
4. `content-grid`: conteúdo alinhado ao grid comum.
5. `detail-layer`: linhas, grão e pontos discretos, sempre subordinados à leitura.

## 5. Superfícies e cards

A biblioteca deve ter poucas superfícies e variantes explícitas:

| Variante | Fundo | Borda | Sombra | Contexto |
|---|---|---|---|---|
| `surface/editorial-light` | sage-soft | quase invisível | ambient-light | blocos editoriais |
| `surface/card-light` | sage-raised | border-sage | card-soft | unidades funcionais |
| `surface/card-forest` | forest-soft | mint-alpha | forest-depth | conteúdo de foco |
| `surface/panel-deep` | forest-deep | mint-low | forest-depth | arquitetura/CTA |
| `surface/glass` | transparência derivada | highlight-low | none/soft | apenas sobre fundos com contraste |

Regras:
- cada card deve representar uma unidade semântica;
- não usar card dentro de card;
- não variar cor por gosto individual: selecionar variante pela matriz de superfície;
- não usar três estilos de card na mesma seção;
- não aplicar sombras pesadas ou blur generalizado;
- cards sem ação não devem parecer clicáveis;
- hover não deve deslocar a geometria do grid.

## 6. Tipografia e escala

Famílias oficiais:
- Display: Manrope.
- Body/UI: Inter.

Escala recomendada (fluida; limites comuns para toda a página):

| Papel | Desktop | Tablet | Mobile | Peso | Line-height |
|---|---:|---:|---:|---:|---:|
| H1 | 64–72px | 52–58px | 40–44px | 700–800 | 0.98–1.05 |
| H2 | 44–52px | 38–44px | 32–36px | 700 | 1.05–1.12 |
| H3 | 24–28px | 22–26px | 20–22px | 650–700 | 1.15–1.25 |
| Lead | 18–20px | 18px | 17–18px | 400–500 | 1.5–1.6 |
| Body | 16–18px | 16–17px | 16px | 400 | 1.55–1.7 |
| UI | 13–15px | 13–14px | 12–14px | 500–600 | 1.4 |
| Eyebrow | 10–12px | 10–12px | 10–11px | 600 | 1.3 |

Regras de consistência:
- H2 de todas as sections compartilham a mesma escala e lógica de largura;
- variação de tamanho só por papel semântico (H1/H2/H3), nunca por section isolada;
- não usar um H2 maior apenas porque existe espaço sobrando;
- usar `clamp()` com limites explícitos;
- limitar linha de leitura a aproximadamente 60–75 caracteres no desktop;
- controlar quebras sem produzir palavras órfãs;
- texto de corpo nunca é reduzido para caber em card;
- labels monoespaçadas são opcionais e restritas a metadados técnicos.

## 7. Grid e composição

- 12 colunas desktop, 8 tablet, 4 mobile.
- container máximo 1240px.
- margens de referência: 100px em 1440, 48px em 1024, 32px em 768, 20px em 390.
- gutter: 24px desktop, 20px tablet, 16px mobile.
- headings, corpo, diagrams, cards e footer compartilham alinhamentos.
- uma seção pode quebrar o grid apenas como gesto editorial intencional e documentado.
- não criar uma nova largura de container para cada seção.
- evitar centralização repetida: usar assimetria controlada e colunas editoriais.

## 8. Ilustração e diagramas

Toda ilustração precisa responder: **qual relação real ela torna mais fácil de entender?**

- fluxo operacional: entrada → contexto → regras/decisão → ação → exceção/avaliação;
- arquitetura: processo, contexto, agente/orquestração, ferramentas/sistemas e validação humana;
- jornada de engenharia: etapas e artefatos possíveis;
- responsabilidades: fronteira cliente/Napse;
- reutilização: projeto → padrões identificados → componentes reaproveitáveis (sem insinuar catálogo pronto).

Usar SVG 2D como formato principal, com strokes e geometrias consistentes. A marca pode aparecer como assinatura, mas não como ícone genérico no centro de todo diagrama.

Não usar:
- 3D ornamental;
- objetos flutuantes sem função;
- esfera/globo como metáfora universal;
- rede aleatória de nós;
- símbolo Napse substituindo explicação;
- status de integração ativa que não exista;
- logos de fornecedores sem autorização.

O personagem 3D oficial fornecido é um ativo de marca distinto de 3D ornamental. Preservá-lo como asset estático no hero enquanto não houver decisão explícita para removê-lo; não simular que é um modelo interativo.

## 9. Movimento e comportamento

A experiência precisa deixar de parecer estática, mas não virar uma vitrine de efeitos.

- entrada inicial curta e coordenada do hero;
- reveals por viewport com opacity + translateY pequeno;
- stagger de 30–50ms em listas;
- linhas SVG podem ser desenhadas para explicar fluxo;
- progressão do processo acompanha o scroll sem prender o usuário;
- hover de card: elevação máxima de 2px ou mudança de luz/borda;
- CTA: feedback de cor e press, sem pulso automático;
- background: deriva lenta e de baixa amplitude;
- nada de tilt 3D, scroll hijacking, pinning longo ou parallax agressivo;
- todos os efeitos são interrompíveis e respeitam `prefers-reduced-motion`.

## 10. Acessibilidade, performance e qualidade

- contraste de texto normal ≥4.5:1 e texto grande ≥3:1;
- foco visível, ordem de teclado e semântica preservados;
- alvos de toque ≥44×44px;
- não transmitir informação somente por cor ou movimento;
- conteúdo visível quando JS falha;
- reduced motion entrega a composição final estática;
- animar prioritariamente transform e opacity;
- reservar espaço para imagens e fontes;
- não iniciar render loop permanente se não houver cena 3D;
- medir LCP, INP e CLS em preview real;
- revisar 1440×900, 1024×768, 768×1024 e 390×844.

## 11. Critério de aceite

A linguagem só está pronta quando:
- o verde parece macio e sofisticado, não neon;
- o site parece uma composição contínua;
- superfícies claras e escuras compartilham a mesma família;
- todos os H2 têm hierarquia coerente;
- cards seguem variantes explícitas;
- nenhum diagrama é decorativo ou semanticamente falso;
- motion melhora leitura e continuidade;
- o site permanece elegante com reduced motion;
- copy, claims e ordem editorial permanecem inalterados.
