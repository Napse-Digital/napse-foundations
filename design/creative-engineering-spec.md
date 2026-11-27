# Especificação consolidada de direção visual e engenharia criativa — Napse

> **Versão:** 1.0  
> **Status:** especificação visual normativa para a próxima geração dos mockups e para o handoff de design.  
> **Escopo:** direção de arte, background contínuo, composição, containers, tipografia, cores, componentes, responsividade, motion, assets, acessibilidade e critérios de aceite.  
> **Não é:** implementação da homepage, arquitetura do produto Napse ou autorização para alterar o repositório de implementação.

## 1. Autoridade e precedência

Este documento é a fonte de verdade para gerar as próximas peças visuais. Quando houver conflito, aplicar esta ordem:

1. decisões explícitas do responsável pelo projeto registradas neste documento;
2. identidade e ativos originais da Napse;
3. valores imutáveis do Design Kit v1;
4. arquitetura de conteúdo e copy registrada no repositório;
5. documentos auxiliares de design e UX;
6. mockups anteriores, que são apenas referências históricas e **não** são aprovados como versão final.

A próxima geração deve obedecer às regras desta especificação, mesmo quando isso exigir descartar trechos dos mockups anteriores.

## 2. Tese visual

**Inteligência em movimento, construída com precisão.**

A homepage deve parecer uma peça digital única, premium e deliberadamente composta: atmosfera orgânica e luminosa, engenharia precisa, conteúdo editorial e hierarquia inequívoca. A linguagem deve ser sexy sem ser espalhafatosa, tecnológica sem parecer um template de IA e inteligente sem depender de clichês de circuitos, robôs genéricos, neon aleatório ou painéis sem função.

O personagem 3D fornecido, a marca oficial e a linguagem de ondas esmeralda são os três elementos com nexo causal. Nenhum deve ser aplicado como decoração isolada. O personagem representa a presença da Napse; as ondas representam o ambiente energético/inteligente; a tipografia e os diagramas conectam a atmosfera à oferta real de engenharia.

## 3. Regra central: um único campo visual contínuo

### 3.1. Background global

A página inteira deve compartilhar **uma única atmosfera de fundo**, do primeiro ao último pixel do documento. O background não pode reiniciar, terminar no fim de uma seção, revelar faixas brancas involuntárias, criar buracos entre containers, apresentar recortes abruptos ou alternar imagens desconectadas.

A solução preferida é um campo global de Deep Forest com gradientes volumétricos, ondas orgânicas e textura discreta, compartilhado por toda a homepage. As seções são camadas de conteúdo sobre esse mesmo campo; não são páginas independentes empilhadas.

Regras obrigatórias:

- manter o background global por trás de header, hero, seções, CTA final e footer;
- manter wrappers de seção transparentes por padrão;
- não atribuir uma nova imagem ou gradiente independente a cada section;
- não usar background-size: cover em cada seção como método de continuidade;
- não repetir o PNG original verticalmente como textura;
- não esticar o PNG 1672 × 941 para preencher uma página longa;
- não permitir que a cor do body, do wrapper ou de um container exponha um retângulo diferente nas bordas;
- quando houver mudança tonal, ela deve ser uma transição contínua de luz/cor, com fade amplo, e nunca uma troca brusca de retângulo;
- os containers devem encostar visualmente na estrutura seguinte sem criar frestas, listras de fundo ou margens que revelem uma cor não intencional.

**Whitespace é permitido como decisão de composição interna. Lacuna visual acidental entre containers não é.** Espaçamento deliberado deve preservar a mesma atmosfera por baixo.

### 3.2. Regeneração do background sem perda de qualidade

O PNG original de ondas é uma fonte de referência, não um asset a ser ampliado até cobrir toda a página. Preservar o original intacto, sem recompressões sucessivas.

Produzir uma nova arte vetorial/procedural que amplie o vocabulário do original: mesma direção de luz, mesma família cromática, curvas orgânicas, gradientes profundos, linhas luminosas e textura fina. O novo campo precisa ter continuidade matemática e cromática, não depender de repetição ou emendas de bitmap.

A hierarquia técnica recomendada:

1. **Fonte visual original:** manter Ondas futurísticas em tons de verde.png intacto para referência de cor, brilho, profundidade e direção das ondas.
2. **Arte vetorial estática:** criar um SVG de fundo de página inteira, em coordenadas contínuas, com gradientes, máscaras, curvas Bézier longas e textura controlada. Esse é o fallback de alta qualidade e permanece nítido em qualquer densidade.
3. **Camada procedural opcional:** uma única cena/canvas global em Three.js com um plano e GLSL ShaderMaterial para gerar um campo de ondas/ruído suave. A cena fica por trás do conteúdo e não é reiniciada entre as sections.
4. **Fallback:** SVG/CSS estático equivalente, sem depender de WebGL para leitura, contraste, conteúdo ou conversão.

A camada procedural deve aprofundar a arte original, não substituí-la por outro universo visual. Ela pode modular luminosidade e deslocamento com baixa amplitude, mas não deve adicionar partículas aleatórias, geometrias decorativas ou movimentos que não tenham relação com o campo de ondas.

### 3.3. Regras para Three.js / WebGL

Three.js é uma opção válida quando resolve um problema visual concreto: continuidade do ambiente, ondas procedurais, profundidade e transição coerente entre trechos da página. Não é uma obrigação em todos os componentes.

Para esta experiência, a arquitetura de referência é **uma cena global compartilhada**, não diversos canvases por section:

- um renderer e uma cena;
- um plano visual ou geometria mínima;
- um shader responsável pelo campo de ondas/gradiente;
- cores amostradas e calibradas a partir da paleta Napse e do PNG original;
- coordenadas estáveis em relação ao scroll, sem reinicializar a composição na troca de section;
- canvas decorativo com pointer-events: none e sem bloquear texto/controles;
- não utilizar canvas para renderizar tipografia ou conteúdo que deveria ser HTML acessível;
- limitar DPR em dispositivos móveis e reduzir qualidade adaptativamente;
- pausar ou reduzir o render quando a aba estiver oculta ou a camada não estiver visível;
- liberar buffers, texturas, listeners e recursos WebGL no ciclo de vida;
- honrar prefers-reduced-motion, economia de dados e dispositivos com baixa capacidade;
- nunca deixar um canvas preto/vazio se WebGL falhar.

**Critério de escolha:** se SVG + CSS produzirem a mesma qualidade e continuidade com menor custo, preferir SVG + CSS. Three.js/GLSL entra quando a continuidade procedural ou o movimento justificarem o custo técnico.

### 3.4. Transições de superfície

A paleta Canvas/White continua válida, mas não deve ser usada como uma sequência de blocos retangulares que interrompem a atmosfera principal. A direção padrão da próxima versão é uma experiência predominantemente escura, de fundo contínuo, com painéis e superfícies de contraste aplicados com parcimônia.

Se uma superfície clara for necessária para legibilidade, deve ser um elemento intencional, com função e limites definidos, não um background de seção que corta o campo global. Não criar um painel branco que encoste em outro painel branco sem contorno, sem contraste e sem propósito.

## 4. Continuidade entre containers e seções

A homepage é uma composição vertical. Header, hero, contexto, capacidades, processo, integração, evolução, responsabilidades, FAQ, CTA e footer devem compartilhar o mesmo sistema espacial.

- Nenhuma section pode revelar uma cor diferente nas laterais por conta de wrapper com largura errada.
- O background deve atravessar o limite entre sections sem costura.
- Overlays devem usar gradientes de transição e máscaras com área de mistura suficiente.
- Separadores devem ser funcionais e discretos; não usar uma faixa de 1px para esconder um erro de continuidade.
- Não usar espaçadores vazios como substitutos de ritmo editorial.
- Não adicionar containers aninhados sem motivo.
- Não colocar card dentro de card por padrão.
- A borda, sombra ou superfície de cada container deve explicar agrupamento, hierarquia ou interação.
- A continuidade da onda, luz ou textura deve ser perceptível ao rolar a página, sem precisar que a pessoa identifique o mecanismo.

## 5. Grid, containers e espaçamento

### 5.1. Grade e largura útil

Usar um sistema de 12 colunas em desktop, 8 colunas em tablet e 4 colunas em mobile. Manter alinhamento consistente entre header, títulos, corpo e blocos visuais.

| Viewport de referência | Container máximo | Margem lateral | Gutter |
|---|---:|---:|---:|
| 1440 px | 1240 px | 100 px | 24 px |
| 1024 px | 928 px | 48 px | 24 px |
| 768 px | 704 px | 32 px | 20 px |
| 390 px | 350 px | 20 px | 16 px |

O container deve ser fluido entre esses valores. Nunca fixar uma largura que provoque overflow ou comprima o texto.

### 5.2. Escala de espaçamento

Preservar a escala base de 4 px do Design Kit v1: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 e 96 px.

| Relação | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Padding vertical de section | 112–136 px | 88–104 px | 64–80 px |
| Heading → texto de apoio | 20–24 px | 18–22 px | 16–20 px |
| Texto de apoio → CTA/conteúdo | 28–36 px | 24–32 px | 20–28 px |
| Gap entre componentes | 24–32 px | 20–28 px | 16–24 px |
| Gap de grid | 24 px | 20 px | 16 px |

Essas medidas estabelecem ritmo, não espaços vazios. Não acumular padding de section + margin do container + margin do card sem motivo.

## 6. Tipografia

Preservar Manrope para títulos e Inter para corpo/interface. A tipografia deve ser reconhecível e consistente na página inteira.

| Papel | Desktop | Tablet | Mobile | Regras |
|---|---:|---:|---:|---|
| H1 / Hero | 64–72 px | 52–58 px | 40–44 px | Manrope 700/800, line-height 0.98–1.05 |
| H2 / Section | 44–52 px | 38–44 px | 30–36 px | Manrope 700, line-height 1.05–1.12 |
| H3 | 26–30 px | 24–26 px | 20–22 px | Manrope 650/700 |
| Lead | 19–20 px | 18 px | 17–18 px | Inter 400/500, line-height 1.5 |
| Body | 16–18 px | 16–17 px | 16 px | Inter 400, line-height 1.55–1.7 |
| UI / labels | 13–15 px | 13–14 px | 12–14 px | Inter 500/600 |
| Eyebrow | 11–12 px | 11–12 px | 11–12 px | caixa alta apenas em labels curtas |

Usar escala fluida com limites claros, quebras de linha deliberadas e comprimento confortável. Não reduzir texto de corpo para caber em um card. Evitar títulos que quebram em uma palavra solitária ou que invadem a área do personagem.

## 7. Cor: tokens por função, não por decoração

Os valores oficiais do Design Kit v1 são imutáveis. A próxima versão deve reduzir a quantidade de cores competindo no mesmo componente e usar cada token por função semântica.

| Família | Token | Valor | Papel primário |
|---|---|---|---|
| Base | Deep Forest | #081715 | Background contínuo |
| Surface | Dark Emerald | #1E443A | Painel e superfície elevada escura |
| Structure | Forest | #305B4F | Estrutura, contorno, texto em fundo claro |
| Support | Muted Green | #556A65 | Metadados em superfícies claras |
| Atmosphere | Sage | #6D9E8F | Transições e variações ambientais |
| Highlight | Mint | #9BC7B8 | Hover do botão principal em fundo escuro, realces |
| Primary CTA on dark | Pale Mint | #B2D6C9 | Botão primário sobre fundo escuro |
| Accent | Accent | #348C6F | Ícones, linhas, estados e pequenos detalhes |
| Light surface | Canvas | #F0F4F2 | Superfície clara controlada |
| Pure surface | White | #FFFFFF | Conteúdo de contraste, uso restrito |
| Primary text on light | Ink | #10201C | Texto principal em fundo claro |
| Body on light | Body | #53615C | Corpo em fundo claro |
| Muted | Muted | #7C8984 | Informação não essencial, após teste |
| Divider | Line | #DCE7E2 | Borda/divisor em fundo claro |

Não adicionar cores novas para resolver um problema que os tokens atuais já resolvem. Não introduzir roxo, violeta, rosa, azul elétrico ou cores de outra marca. Não usar todos os tons em todos os elementos: a página deve trabalhar com poucos papéis semânticos por viewport.

## 8. Botões e hierarquia de ação

**O botão deve contrastar com a superfície em que aparece.** Não colocar botão branco sobre fundo branco, botão menta sobre fundo menta, nem repetir a mesma cor do container no CTA.

| Contexto | Variante | Fundo | Texto | Borda |
|---|---|---|---|---|
| Fundo escuro/global | Primary | Pale Mint #B2D6C9 | Ink #10201C | nenhuma |
| Hover do primary escuro | Primary hover | Mint #9BC7B8 | Ink #10201C | nenhuma |
| Fundo claro | Primary | Deep Forest #081715 | White #FFFFFF | nenhuma |
| Fundo escuro | Secondary | transparente | Pale Mint | Pale Mint a 50–60% |
| Fundo claro | Secondary | transparente | Deep Forest | Forest / Dark Emerald |
| Qualquer superfície | Tertiary | transparente | cor de alto contraste contextual | underline/focus |

Diretrizes:

- o primary é sólido; eliminar o gradiente multicolorido do botão;
- só existe um primary por bloco de conversão;
- secondary é visualmente subordinado e não concorre com o primary;
- tertiary não deve parecer um botão preenchido;
- botão deve ter altura mínima de 48 px (52–56 px desktop para ação primária);
- raio default 12 px; não misturar pill, rounded-xl e cantos retos sem necessidade;
- padding horizontal de 20–24 px;
- estado hover muda ligeiramente a luminosidade/sombra, não troca de família cromática;
- focus-visible deve ser óbvio e acessível;
- active/pressed deve ter resposta tátil/visual sem saltos;
- disabled e loading não podem parecer primary disponível.

Referências de contraste calculadas para estas combinações: Ink/Pale Mint 10,72:1; Ink/Mint 9,04:1; White/Deep Forest 18,36:1; Pale Mint/Deep Forest 11,68:1. Não usar Accent #348C6F como texto normal pequeno em fundo branco/canvas: não atinge 4,5:1.

## 9. Componentes e densidade visual

O sistema não deve transformar cada informação em um card. A página precisa de hierarquia e composição, não de uma coleção de retângulos.

- Preferir colunas editoriais, listas com estrutura, timeline, diagramas e agrupamentos sem borda quando a informação não precisa de contenção.
- Cards são permitidos quando agrupam um conceito, representam unidade funcional ou tornam uma comparação mais clara.
- Não colocar cartão dentro de cartão.
- Limitar cada viewport a uma superfície dominante e poucos elementos de apoio.
- Cards sem interação não devem aparentar ser clicáveis.
- Usar ícones SVG lineares e consistentes; não usar emoji como ícone.
- Evitar badges redundantes, sombras pesadas, glassmorphism generalizado e divisores em excesso.
- Todas as abstrações visuais precisam corresponder a uma capacidade real da Napse ou a uma relação explicativa claramente rotulada.

## 10. Composição do hero

### Desktop

- header integrado ao mesmo background global;
- lockup oficial à esquerda, navegação concisa e CTA com variante Primary on dark;
- headline e texto no lado esquerdo, com largura de leitura controlada;
- personagem à direita, em escala grande, preservando cabeça, cérebro, crânio translúcido, jaqueta e marca Napse;
- ondas luminosas interagem com o contorno do personagem, mas não prejudicam legibilidade;
- fade inferior do personagem e do background mistura o hero ao campo global sem borda horizontal visível.

### Mobile

- header compacto, com menu acessível;
- headline, texto e CTA antes do personagem;
- personagem abaixo do copy, em escala apropriada;
- crop sem cortar a cabeça ou a identificação da marca;
- a luz e o background continuam para o restante da página, não terminam em um bloco retangular;
- não inserir hero-image como uma imagem quadrada isolada com um fundo diferente.

O lockup original deve ser mantido nas proporções nativas. Nunca reconstruir wordmark com texto digitado ou usar o símbolo provisório como substituto.

## 11. Narrativa de página e nexo causal

Manter a ordem editorial já documentada, com um argumento que avança a cada seção:

1. **Hero:** a Napse transforma processos empresariais em capacidades operacionais por engenharia de IA.
2. **Contexto operacional:** modelos e agentes só funcionam com contexto, regras, acesso e exceções.
3. **Capacidades:** agentes, automações, integrações/workflows e software sob medida.
4. **Processo de engenharia:** entendimento, discovery, arquitetura, implementação e avaliação/evolução.
5. **Integração:** mostrar relações entre sistemas, dados, canais e agentes; diagrama conceitual, sem fingir conexões reais.
6. **Evolução e reutilização:** mostrar como padrões construídos em um projeto podem reduzir trabalho futuro; não representar como produto pronto.
7. **Responsabilidades:** cliente mantém processo, regras e operação empresarial; Napse responde pela engenharia e operação técnica quando contratada.
8. **FAQ:** resolver objeções concretas, sem repetir slogans.
9. **CTA/footer:** conversa inicial gratuita pelo WhatsApp.

Não introduzir testemunhos, clientes, logos de fornecedores, métricas, integrações ativas, certificações ou disponibilidade 24/7 sem evidência.

## 12. Responsividade — viewports de validação

A próxima composição deve ser desenhada e revisada em quatro larguras, não apenas desktop e mobile:

- 1440 × 900 — desktop principal;
- 1024 × 768 — notebook / desktop compacto;
- 768 × 1024 — tablet portrait;
- 390 × 844 — mobile principal.

Regras:

- tablet exige composição própria; não é desktop espremido;
- grid muda de 12 para 8 e depois 4 colunas;
- cards tornam-se colunas/linhas somente quando mantêm hierarquia e leitura;
- diagrams ganham layout compacto/vertical com labels legíveis;
- nenhum conteúdo pode sair do viewport;
- não esconder informação essencial para “resolver” overflow;
- não truncar headings, CTAs ou conteúdo necessário;
- respeitar safe areas e áreas de toque;
- os pontos de luz/ondas permanecem visualmente contínuos em todos os breakpoints, ainda que o crop e a intensidade mudem.

## 13. Motion e interações

Motion deve ampliar a sensação de profundidade, inteligência e continuidade. Não usar movimento para compensar uma composição fraca.

- movimento atmosférico de ondas: lento, baixo em amplitude e contínuo;
- hero: entrada única e controlada;
- personagem: estático por padrão; parallax mínimo apenas se não danificar a leitura;
- botões: hover/focus/pressed discretos;
- FAQ: expansão fluida, com estado semântico;
- navegação mobile: estados aberto/fechado claros;
- evitar loops rápidos, tilt, deslocamentos de layout, animação de width/height e efeitos que bloqueiem leitura;
- respeitar prefers-reduced-motion com alternativa estática equivalente.

## 14. Ativos e pipeline

Os arquivos originais são fontes imutáveis. Não substituir, deformar, recortar de forma destrutiva ou recomprimir repetidamente.

- personagem: PNG RGBA original 1024 × 1536; preparar derivados por breakpoint preservando alfa e detalhes;
- lockup: PNG RGBA original 2048 × 682; manter proporção e não redesenhar o logotipo;
- ondas: PNG 1672 × 941; preservar o original e usar como referência visual para o campo contínuo;
- screenshots recebidas: usar para pesquisa de composição, nunca como layout pronto ou prova de funcionalidade.

Derivados para implementação devem ser exportados em formatos modernos quando apropriado (AVIF/WebP com fallback), com dimensões responsivas e sem artefatos em bordas transparentes. A versão-fonte PNG deve permanecer intacta. O background vetorial deve preferir SVG quando estático e shader quando houver necessidade real de continuidade procedural.

## 15. Acessibilidade, performance e robustez

- cumprir WCAG 2.2 AA como objetivo de design;
- texto normal precisa de 4,5:1 e texto grande/elementos gráficos relevantes de 3:1;
- foco visível e ordem de teclado coerente;
- alvos de toque com pelo menos 44 × 44 px;
- textos legíveis em 200% de zoom;
- contraste real deve ser verificado sobre o background renderizado, não apenas calculado para tokens isolados;
- texto e conteúdo não podem existir somente no canvas;
- imagens significativas precisam de alt apropriado; arte decorativa deve ser ignorada por tecnologias assistivas;
- fallback de fundo estático deve existir;
- reservar dimensões de imagens para evitar CLS;
- otimizar o personagem (LCP) e adiar assets decorativos abaixo da dobra;
- carregar fontes evitando troca visual brusca;
- medir LCP, INP e CLS quando houver implementação executável;
- nunca alegar performance ou acessibilidade validadas sem evidência de navegador.

## 16. Critérios de aceite — bloqueadores

A próxima geração **não pode ser aprovada** se qualquer item abaixo falhar:

### Continuidade
- [ ] background global atravessa todas as sections sem cortes ou reinícios;
- [ ] não há faixas brancas, áreas sem fundo, costuras, margens descobertas ou containers separados visualmente por lacunas;
- [ ] ondas/luzes formam um campo coerente e contínuo em desktop, tablet e mobile;
- [ ] nenhum PNG foi esticado/repetido para cobrir a página toda.

### Composição
- [ ] personagem, ondas e marca têm relação visual clara;
- [ ] nenhuma seção parece um template separado;
- [ ] container, grid e alinhamentos permanecem consistentes;
- [ ] conteúdo tem espaçamento deliberado, sem buracos ou colisões;
- [ ] uso de cards é restrito e sem aninhamento gratuito.

### Tipografia e cores
- [ ] Manrope/Inter aplicadas conforme a hierarquia definida;
- [ ] tamanho/line-height/medida dos títulos permanecem dentro da escala;
- [ ] botões contrastam com o background e respeitam a matriz de variantes;
- [ ] não existe botão branco em fundo branco nem menta em fundo menta;
- [ ] cores da marca não foram alteradas nem multiplicadas com tons arbitrários.

### Responsividade e qualidade
- [ ] 1440, 1024, 768 e 390 foram inspecionados;
- [ ] menu e FAQ têm estados definidos;
- [ ] foco, teclado, alvos de toque e reduced motion foram considerados;
- [ ] erros de renderização, fontes, assets e overflow foram verificados;
- [ ] screenshots mostram a página inteira e não apenas o hero;
- [ ] copy e claims permanecem fiéis ao modelo comercial real.

## 17. Entregáveis exigidos na próxima geração

1. background contínuo autoral (SVG estático e, se justificado, proposta procedural Three.js/GLSL);
2. mockups completos desktop, tablet e mobile;
3. pranchas de revisão raster para facilitar visualização;
4. inventário de crops e posicionamento dos ativos;
5. especificação de botões, componentes e estados;
6. evidência de verificação visual nos quatro viewports;
7. registro das pendências que dependem de decisão de copy ou da implementação.

## 18. Estado editorial e de aprovação

A copy em content/homepage-content.md continua sendo **proposta v2**, não copy final aprovada. A especificação visual pode ser consolidada sem transformar esse rascunho em aprovação editorial.

Os mockups e PNGs anteriores são **não aprovados** como referência final de continuidade. Devem ser substituídos pela próxima geração, seguindo este documento.