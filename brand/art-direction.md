# Direção de arte — Homepage Napse

> **Status:** direção normativa para a próxima geração visual.  
> **Fonte de verdade:** [Creative Engineering Spec](../design/creative-engineering-spec.md).  
> **Sistema de background:** [Background Continuity System](../design/background-continuity-system.md).

## 1. Conceito central

**Inteligência em movimento, construída com precisão.**

A Napse deve parecer uma empresa de engenharia contemporânea que domina sistemas complexos e transforma capacidade técnica em operação real. A página precisa ser premium, sensual e inteligente, com presença visual orgânica, profundidade cinematográfica e precisão editorial.

O design não pode parecer um template SaaS genérico nem um conjunto de seções bonitas que não conversam entre si. Cada imagem, onda, linha, tipografia e espaço precisa ter uma função no mesmo argumento visual.

## 2. Nexo causal dos ativos

Os elementos centrais devem trabalhar como um único sistema visual:

- **Lockup oficial:** identifica e assina a experiência.
- **Topologia operacional 2D:** representa processos, contexto, agentes e sistemas com relações compreensíveis. A arte humanoide 3D anterior está arquivada e não deve aparecer na homepage.
- **Ondas esmeralda:** formam o ambiente visual contínuo no qual marca, tipografia e diagramas existem.

A tipografia editorial e os diagramas de engenharia conectam essa atmosfera visual às capacidades reais da empresa. Nenhum elemento deve aparecer como adesivo, card de decoração ou imagem aleatória.

## 3. Paleta e atmosfera

Preservar sem alteração os tokens oficiais do Design Kit v1:
- Deep Forest #081715;
- Dark Emerald #1E443A;
- Forest #305B4F;
- Muted Green #556A65;
- Sage #6D9E8F;
- Mint #9BC7B8;
- Pale Mint #B2D6C9;
- Accent #348C6F;
- Canvas #F0F4F2;
- White #FFFFFF;
- Ink #10201C;
- Body #53615C;
- Muted #7C8984;
- Line #DCE7E2.

A direção padrão da próxima homepage é predominantemente escura, usando Deep Forest como base contínua. Os tons claros entram como acentos, ações, texto ou superfícies controladas. Não alternar faixas completas de branco/canvas e dark emerald sem necessidade narrativa.

Não introduzir roxo, violeta, rosa, azul elétrico ou cores de outra marca.

## 4. Um único background contínuo

A atmosfera deve existir atrás de header, hero, conteúdo, integrações, FAQ, CTA e footer. A mudança entre seções é apenas a mudança de conteúdo; não é o encerramento e reinício do fundo.

- Usar um único campo global.
- Deixar sections transparentes por padrão.
- Fazer transições de luz e cor por gradientes longos e máscaras suaves.
- Não cortar o fundo em retângulos por seção.
- Não deixar margens laterais, áreas vazias, barras brancas ou costuras.
- Não repetir o mesmo PNG em blocos.
- Não esticar o asset original para cobrir a página inteira.
- Não introduzir cards com background próprio como substituto de continuidade.

O PNG original continua preservado como referência de cor, curvas e luz. A extensão vertical deve ser arte nova em SVG/CSS, com continuidade global e fallback estático. Não usar Three.js, GLSL, WebGL ou 3D.

## 5. Hero

### Desktop

- Header integrado ao background global, sem faixa independente.
- Lockup oficial à esquerda.
- Navegação reduzida e CTA primário no contexto de fundo escuro.
- Copy à esquerda em uma coluna de leitura controlada.
- Topologia operacional 2D ou composição editorial à direita, sem texto adicional desnecessário.
- Linhas e nós devem representar relações reais, não decoração abstrata.
- O campo ambiental continua atrás da ilustração, sem painel com fundo desconectado.

### Mobile

- Header compacto e acessível.
- Copy e CTA antes da topologia 2D.
- A topologia aparece abaixo do primeiro bloco de mensagem quando o layout mobile exigir empilhamento.
- Reorganizar nós e conectores sem reduzir labels ou criar overflow.
- Reenquadrar o fundo sem criar um retângulo de imagem isolado.
- Continuar o mesmo campo visual no conteúdo abaixo.

## 6. Layout e composição

- Grid coerente de 12 colunas desktop, 8 tablet e 4 mobile.
- Alinhamentos laterais comuns entre header, headings, copy, diagramas e footer.
- Ritmo vertical generoso, mas sem áreas mortas.
- Tipografia é elemento de composição e hierarquia.
- Usar colunas editoriais, timelines e diagramas quando explicam melhor que cards.
- Não converter toda unidade de conteúdo em card.
- Evitar card dentro de card, badges redundantes e icon tiles repetidos sem função.
- Um ou poucos elementos dominantes por viewport; o restante sustenta a leitura.

## 7. Botões e cor sem redundância

O botão deve contrastar com o fundo:
- CTA primário sobre Deep Forest/Dark Emerald: Pale Mint #B2D6C9 com texto Ink #10201C.
- CTA primário sobre Canvas/White: Deep Forest #081715 com texto White #FFFFFF.
- Secundário em fundo escuro: transparente, label Pale Mint e borda menta contida.
- Secundário em fundo claro: transparente, label Deep Forest e borda Forest/Dark Emerald.
- Terciário: link de texto contextual.

Não usar botão branco sobre branco/canvas, menta sobre pale mint, nem gradiente multicolorido no primary. Ver [Button Color Matrix](../design/button-color-matrix.md).

## 8. Tipografia

Manrope para títulos/display e Inter para body/interface. Preservar proporções e hierarquia definidas no documento central. Títulos grandes e de impacto; corpo legível e com largura medida; labels curtas e discretas. Não encolher a tipografia para encaixar em grids mal resolvidos.

## 9. Níveis de abstração

A abstração visual deve seguir o que a Napse realmente faz:
- processos empresariais e regras;
- contexto, dados e sistemas;
- agentes e automações;
- workflows e integrações;
- capacidades implementadas;
- avaliação e evolução técnica contratada.

Diagramas são conceituais e devem ser identificados como tal. Não fingir status de conexão, dashboards operacionais, agentes rodando ou integrações ativas.

## 10. Motion e tecnologia criativa

Ondas podem ter micro-movimento lento, contínuo e de baixa amplitude. Three.js e GLSL são recursos possíveis para um único campo procedural compartilhado, nunca um pretexto para colocar canvas em toda section.

SVG/CSS é preferível quando oferece a mesma qualidade. WebGL exige fallback estático, redução para mobile, recursos limpos e suporte a prefers-reduced-motion.

## 11. Rejeições visuais

Reprovar:
- background interrompido por sections;
- espaço branco acidental, linhas cortadas ou lacunas entre containers;
- imagem esticada ou repetida;
- cards repetitivos para todo o conteúdo;
- botões sem contraste com sua superfície;
- cores redundantes;
- tipografia comprimida;
- uso da arte humanoide 3D arquivada na homepage;
- elementos abstratos sem relação com a oferta;
- neon, partículas e efeitos genéricos sem função.

## 12. Critério de aprovação

A direção só está aprovada quando o full-page render parece uma única experiência contínua, os ativos têm nexo causal, tipografia e espaçamentos estão consistentes, os CTAs têm contraste correto e as quatro larguras de validação mantêm a mesma identidade. Aplicar [Visual QA Checklist](../design/visual-qa-checklist.md).
