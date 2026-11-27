# Direção de arte — Homepage Napse

> **Escopo:** direção visual da homepage institucional.  
> **Status:** direção inicial baseada nas referências recebidas; sujeita a validação em wireframes e mockups.  
> **Fontes:** [Inventário de ativos](./asset-inventory.md) · [Fundamentos de identidade visual](./visual-identity.md).

## 1. Conceito central

**Inteligência operacional com presença visual orgânica e precisão técnica.**

A homepage deve comunicar engenharia e tecnologia avançada com uma estética sofisticada, controlada e confiável. A linguagem visual combina fundos escuros esmeralda, superfícies claras, formas biomórficas, ondas luminosas, diagramas de conexão e um elemento 3D de alto impacto.

O resultado deve parecer uma empresa de engenharia de tecnologia contemporânea, e não um template genérico de agência ou uma demonstração de efeitos de IA.

## 2. Direção de composição

### Hero

- Campo escuro Deep Forest como ambiente principal.
- Navegação limpa e discreta.
- Conteúdo textual em uma coluna clara, com hierarquia forte.
- Personagem 3D posicionado como contraponto visual, sem encobrir a mensagem.
- Background de ondas usado para conduzir o olhar e criar profundidade.
- CTA primário com destaque em menta; CTA secundário com contorno ou tratamento discreto.
- Contraste alto para leitura do título e do corpo.

A composição do screenshot enviado é referência de proporção e relação entre conteúdo e personagem, não uma especificação de dimensões rígidas.

### Transição para áreas claras

O hero pode transicionar para uma superfície Canvas/off-white. A transição deve parecer intencional e suave, não uma quebra abrupta entre dois templates.

As áreas claras devem sustentar leitura, explicação das capacidades, processo de trabalho e perguntas frequentes.

### Painéis escuros

Usar painéis escuros como pontos de contraste para:
- arquitetura e integração;
- capacidades técnicas;
- abordagem de engenharia;
- fechamento institucional, quando necessário.

Cada painel deve ter função narrativa. Não criar painéis escuros apenas para alternar cores.

## 3. Personagem 3D

O personagem fornecido é o elemento visual mais expressivo do conjunto atual.

### Uso proposto

- Utilização prioritária no hero da homepage.
- Recorte e composição responsivos para desktop e mobile.
- Manter o personagem reconhecível, sem distorção anatômica.
- Preservar o acabamento translúcido do crânio, o cérebro luminoso e a jaqueta branca.
- Evitar sobreposição do rosto com textos ou CTAs.
- Preparar uma versão de fallback estática otimizada.

### Movimento

A animação não é requisito. Caso seja desenvolvida, deverá ser sutil e não competir com o conteúdo. Considerar:
- movimento ambiente lento;
- pequenas variações de luz;
- parallax discreto, se útil;
- respeito a `prefers-reduced-motion`;
- fallback para dispositivos com menor capacidade.

O asset recebido é uma imagem raster, não um modelo 3D editável. Blender só será necessário se for criada ou modificada uma peça tridimensional; Three.js só se justifica se a experiência exigir interação ou renderização em tempo real.

## 4. Background e grafismos

### Ondas

O background de ondas deve ser usado como uma peça de atmosfera. Em geral:
- reservar para hero ou seções de destaque;
- controlar crop e posição em breakpoints;
- testar legibilidade do texto em cada recorte;
- evitar repetir a mesma onda em todas as seções;
- não colocar conteúdo essencial em regiões com contraste irregular.

### Padrões geométricos

Padrões hexagonais e pontilhados podem funcionar como textura secundária:
- baixa opacidade;
- escala ampla;
- poucos pontos de aplicação;
- sempre subordinados à hierarquia de conteúdo.

Não criar uma textura de rede/circuito em toda a página.

## 5. Diagramas e visualização de sistemas

O prompt visual sugere um diagrama central com o símbolo Napse conectado a aplicativos e plataformas. A ideia pode ser mantida como recurso gráfico, mas o conteúdo precisa representar a realidade.

Diretrizes:
- representar categorias de sistemas ou pontos de integração quando não houver integrações específicas confirmadas;
- não exibir status “Conectado” para serviços que não estejam integrados;
- não usar logotipos de terceiros como decoração sem verificar pertinência e regras de uso;
- não apresentar um mapa de integrações como prova de conectores já disponíveis;
- preferir diagramas de fluxo, módulos e relações de arquitetura que possam ser explicados.

## 6. Componentes e superfícies

- Cards claros com bordas finas, fundo branco e sombra discreta.
- Cards escuros translúcidos dentro de painéis de tecnologia.
- Ícones lineares com tamanho e espessura consistentes.
- Badges em formato de pílula para rótulos curtos.
- CTAs com raio consistente e hierarquia clara.
- Divisores discretos para separar informações.

Evitar excesso de cartões aninhados, múltiplos estilos de borda ou sombras fortes.

## 7. Paleta e contraste

Usar os tokens do kit v1 como ponto inicial. Os usos principais são:
- Deep Forest e Dark Emerald em ambientes de destaque;
- Canvas e Surface nas áreas de leitura;
- Mint, Pale Mint e Accent para ações, estados e ênfase;
- Ink e Body para texto em fundo claro;
- branco e tons muito claros para texto em fundo escuro.

A combinação final deve ser verificada por contraste, especialmente em texto pequeno, botões, estados e ícones.

## 8. Tipografia e densidade

- Manrope em títulos e mensagens de impacto.
- Inter em corpo, navegação e interface.
- Títulos concisos e com quebras naturais.
- Parágrafos curtos, preferencialmente com largura limitada.
- Labels pequenas apenas para categorizar seções.
- Evitar caixas altas em blocos longos de leitura.

A página deve ter ritmo: impacto no hero, explicação clara nas áreas claras, demonstração técnica nos painéis escuros e conversão sem distrações no fechamento.

## 9. O que evitar

- Roxo, violeta, rosa e azul elétrico.
- Glow intenso em todos os componentes.
- Efeitos neon e partículas excessivas.
- Robôs genéricos ou ilustrações cartunescas.
- Glassmorphism em excesso.
- Imagens de banco genéricas de pessoas em reunião.
- Logos de clientes fictícios.
- Métricas e depoimentos sem comprovação.
- Indicadores de integração que não representem estados reais.
- Elementos decorativos que dificultem a leitura ou o desempenho.

## 10. Critérios de avaliação do resultado

A direção estará bem aplicada quando:
- a página for reconhecível como Napse sem depender apenas do logotipo;
- o hero equilibrar marca, mensagem e personagem;
- os verdes forem sofisticados, sem estética neon;
- áreas claras oferecerem leitura confortável;
- os diagramas explicarem algo real;
- a experiência for responsiva e acessível;
- motion e 3D agregarem valor em vez de apenas adicionar peso.

