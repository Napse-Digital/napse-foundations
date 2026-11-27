# Racional visual — Homepage Napse

> **Status:** direção anterior supersedida.  
> **Fonte de verdade para a próxima geração:** [Creative Engineering Spec](./creative-engineering-spec.md).

## 1. O que muda

Os mockups e PNGs gerados anteriormente não são aprovados como versão final. A estrutura de conteúdo continua útil como referência, mas sua execução visual introduziu mudanças bruscas de fundo, superfícies claras independentes e agrupamentos em cards que enfraqueceram a continuidade visual.

A próxima versão deve tratar a homepage como uma única composição editorial-tecnológica, e não como uma pilha de seções autônomas.

## 2. Tese da nova composição

**Inteligência em movimento, construída com precisão.**

A presença visual da Napse precisa unir três ativos com uma relação clara:
- o lockup oficial dá identidade;
- o personagem 3D é o protagonista e a presença tecnológica da marca;
- as ondas esmeralda criam o ambiente contínuo da experiência.

Conteúdo, diagramas e tipografia emergem desse mesmo ambiente. Não são elementos desconectados sobre fundos próprios.

## 3. Background e transições

A homepage usa um campo global Deep Forest com gradientes atmosféricos, curvas orgânicas e ondas luminosas derivadas da linguagem do background original.

- Um único background atravessa header, todas as sections, CTA final e footer.
- Sections são transparentes por padrão.
- As transições são tonais e graduais, nunca trocas abruptas de retângulos.
- Não há listras brancas, lacunas de containers, margens descobertas ou reinício de posição de fundo.
- O PNG original é fonte visual preservada, não textura a ser esticada ou repetida.
- O background contínuo será produzido como SVG de alta qualidade; uma camada global Three.js/GLSL só entra se justificar custo e melhoria, com fallback estático.

## 4. Densidade e composição

A próxima página deve ter ritmo editorial:
- headings com escala e quebras deliberadas;
- colunas de leitura e alinhamentos consistentes;
- timelines e diagramas quando explicam relações;
- cards apenas quando agrupamento ou interação justificar;
- sem cards aninhados;
- uma hierarquia visual dominante por viewport;
- nenhum espaço vazio criado por soma acidental de margins e paddings.

O resultado deve ser premium, sensual e inteligente, mas funcional e legível.

## 5. Hero e responsividade

### Desktop 1440

Copy à esquerda, personagem grande à direita, lockup no header e primary CTA em Pale Mint. O wave field deve atravessar todo o hero e sua transição para o conteúdo.

### Notebook 1024

Manter legibilidade da navegação e da proposta; adaptar colunas e focal point da onda, sem apertar o texto.

### Tablet 768

Composição própria: header compacto, hero assimétrico ou empilhado, personagem abaixo/ao lado conforme espaço, diagramas simplificados e fundo contínuo.

### Mobile 390

Título e CTA antes do personagem; crop de personagem preserva cabeça, cérebro e jaqueta; onda e atmosfera seguem por toda a página. Não apresentar o personagem em um bloco com fundo independente.

## 6. Botões

- Sobre fundo escuro: primary sólido Pale Mint #B2D6C9 com texto Ink #10201C.
- Sobre superfície clara: primary sólido Deep Forest #081715 com texto White #FFFFFF.
- Secondary transparente com borda e label de alto contraste contextual.
- Tertiary como link.
- Não usar botão branco sobre fundo branco ou menta sobre fundo menta.
- Não usar o gradiente de três cores anterior para o botão primário.

## 7. Narrativa causal da homepage

1. A Napse transforma processos empresariais em capacidades operacionais por engenharia de IA.
2. Agentes dependem de contexto, regras, acesso e exceções.
3. As capacidades são agentes, automação, integrações/workflows e sistemas sob medida.
4. O processo de engenharia transforma a necessidade em arquitetura, implementação e avaliação.
5. O diagrama de integração explica relações conceituais sem fingir conexões ativas.
6. A reutilização mostra como padrões podem ser acumulados entre projetos, sem parecer produto pronto.
7. A divisão de responsabilidades deixa claro o que pertence à operação do cliente e o que é engenharia da Napse quando contratada.
8. FAQ resolve dúvidas concretas.
9. CTA final convida para a conversa inicial gratuita.

## 8. Entregáveis para aprovação

- SVG contínuo de background em alta qualidade.
- Mockups completos desktop, notebook/tablet e mobile.
- Renderizações PNG full-page por viewport.
- Evidência de revisão de cortes entre sections.
- Inventário de imagem/crop e posicionamento.
- Registro de teste de tipografia, botões e estados.
- Resultado da auditoria visual em 1440, 1024, 768 e 390.

A copy v2 em content/homepage-content.md continua proposta editorial, não copy aprovada. O repositório continua limitado a design/brand/documentação, sem código de implementação da homepage.
