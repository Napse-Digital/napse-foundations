# Design Foundations — Napse

> **Escopo:** sistema visual e padrões de interface da presença digital institucional.  
> **Status:** versão inicial baseada nos materiais fornecidos e no Design Kit v1.  
> **Referências:** [Fundamentos de identidade visual](../brand/visual-identity.md) · [Direção de arte](../brand/art-direction.md) · [Inventário de ativos](../brand/asset-inventory.md).

## 1. Objetivo

Traduzir a identidade visual da Napse em regras reutilizáveis para a experiência digital: composição, cor, tipografia, espaçamento, superfícies, componentes, estados e comportamento responsivo.

Este documento é uma especificação de design. Não contém código da página nem especificações funcionais da plataforma.

## 2. Princípios

1. **Clareza antes do efeito:** hierarquia e legibilidade têm prioridade sobre ornamentação.
2. **Contraste entre ambientes:** fundos escuros criam impacto e profundidade; superfícies claras sustentam leitura e compreensão.
3. **Tecnologia com controle:** elementos visuais sugerem engenharia, inteligência e conexão sem recorrer a clichês genéricos.
4. **Componentes consistentes:** botões, cards, badges, ícones e superfícies seguem padrões comuns.
5. **Motion com propósito:** animações orientam ou enriquecem a experiência, sem prejudicar leitura, acessibilidade ou desempenho.
6. **Responsividade desde a composição:** o layout não é apenas uma redução da versão desktop.
7. **Reutilização:** padrões de interface devem ser organizados de maneira consistente.

## 3. Paleta cromática

Os valores cromáticos do Design Kit v1 serão preservados como base do sistema visual, conforme orientação do responsável pelo projeto.

| Token | Valor | Papel |
|---|---|---|
| Deep Forest | `#081715` | Fundo escuro principal |
| Dark Emerald | `#1E443A` | Superfícies e painéis escuros |
| Forest | `#305B4F` | Verde intermediário |
| Muted Green | `#556A65` | Elementos secundários |
| Sage | `#6D9E8F` | Tom intermediário |
| Mint | `#9BC7B8` | Realces |
| Pale Mint | `#B2D6C9` | Destaques suaves |
| Accent | `#348C6F` | Ações e estados ativos |
| Canvas | `#F0F4F2` | Fundo claro |
| Surface | `#FFFFFF` | Cards e superfícies |
| Ink | `#10201C` | Texto principal |
| Body | `#53615C` | Corpo de texto |
| Muted | `#7C8984` | Texto auxiliar |
| Line | `#DCE7E2` | Bordas e divisores |

A paleta deverá ser aplicada integralmente e de forma consistente. A prioridade de uso é preservar a linguagem verde-esmeralda/menta, o ambiente escuro do hero e o contraste com as áreas claras.

## 4. Tipografia

| Papel | Família | Uso |
|---|---|---|
| Display | Manrope | Títulos, headings e mensagens de impacto |
| Interface/body | Inter | Parágrafos, navegação, dados e elementos de interface |

Diretrizes:
- headings com pesos semibold/bold e tracking levemente negativo;
- títulos de impacto com entrelinha compacta;
- corpo regular e legível;
- labels curtas em caixa alta e tracking ampliado;
- evitar caixa alta em parágrafos e blocos longos.

## 5. Escala e geometria

O kit adota uma escala de espaçamento baseada em incrementos de 4 px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 e 96 px.

Raios:
- small: 8 px;
- medium: 12 px;
- large: 18 px;
- extra large: 24 px;
- pill: 999 px.

Sombras:
- sombra de card: `0 12px 36px rgba(16, 48, 39, .07)`;
- sombra flutuante: `0 20px 60px rgba(7, 31, 24, .16)`.

As sombras devem ser discretas. Evitar elevação visual exagerada.

## 6. Ambientes e composição

### Hero escuro

- Deep Forest como base;
- gradientes atmosféricos em verdes e menta;
- ondas luminosas como elemento de fundo;
- conteúdo textual em uma coluna de leitura clara;
- personagem 3D Napse como elemento visual principal;
- CTA primário em menta;
- navegação limpa e discreta.

### Áreas claras

- fundo Canvas e superfícies brancas;
- contraste alto entre headings, corpo e fundo;
- cards e diagramas com bordas sutis;
- ritmo de leitura confortável;
- uso pontual de grafismos e reflexos verdes.

### Painéis escuros

Reservar para blocos que mereçam destaque visual e tenham função narrativa, como arquitetura, integração, processo ou capacidades técnicas. Não alternar superfícies sem propósito.

## 7. Personagem 3D do hero

O personagem 3D fornecido **deve ser utilizado na landing page**, como elemento principal de composição do hero.

Características que devem ser preservadas:
- busto humanoide;
- crânio translúcido;
- cérebro luminoso em tons verde-menta/esmeralda;
- elementos mecânicos no rosto e pescoço;
- jaqueta técnica branca;
- símbolo/assinatura Napse presentes na roupa.

Diretrizes de composição:
- posicionamento prioritário no lado direito do hero em desktop;
- preservar rosto, cérebro e jaqueta no recorte;
- evitar sobrepor o personagem ao texto ou aos CTAs;
- definir crop e escala específicos para mobile;
- garantir que a mensagem continue legível sobre o background;
- preparar alternativa estática otimizada para dispositivos com menor capacidade.

O arquivo atualmente fornecido é uma imagem raster. Não deve ser tratado como modelo 3D editável. Blender ou Three.js só serão necessários se houver produção adicional ou movimento interativo com benefício concreto.

## 8. Background e grafismos

O background de ondas verdes fornecido é um ativo visual central e deve ser aproveitado no hero, com possibilidade de uso em transições e painéis escuros.

Padrões hexagonais, pontilhados e formas orgânicas podem funcionar como textura secundária:
- baixa opacidade;
- poucos pontos de aplicação;
- escala ampla;
- sem competir com texto ou imagem.

Evitar neon excessivo, glow indiscriminado e ruído visual.

## 9. Componentes

O Design Kit v1 fornece padrões iniciais para:
- botão primário;
- botão secundário em fundo escuro;
- botão secundário em fundo claro;
- card claro;
- card escuro;
- eyebrow/badge;
- icon tile;
- indicador de status.

O inventário, variantes e orientações estão em [ui-kit.md](./ui-kit.md).

## 10. Estados e acessibilidade

Componentes interativos precisam prever estados padrão, hover, focus-visible, active, disabled e, quando necessário, loading, erro e sucesso.

Requisitos:
- navegação por teclado;
- foco visível;
- contraste suficiente;
- alvos de interação adequados para toque;
- rótulos acessíveis para ícones funcionais;
- não depender exclusivamente de cor para comunicar status;
- não depender exclusivamente de hover;
- respeitar `prefers-reduced-motion`.

## 11. Responsividade

A direção visual deverá ser especificada para desktop, tablet e mobile.

Pontos de atenção:
- hero deve priorizar mensagem e CTA antes de elementos visuais secundários em telas estreitas;
- o personagem deve ter composição própria para mobile;
- diagramas devem adaptar-se a uma composição vertical;
- cards devem reorganizar sem perder hierarquia;
- navegação deve ter padrão mobile;
- backgrounds devem preservar contraste em cada recorte.

As medidas finais de grid, largura de conteúdo e breakpoints serão definidas nos wireframes e mockups.

## 12. Motion

O kit contém três durações de referência: 140 ms, 220 ms e 420 ms. A animação deve ser sutil, com função clara e comportamento compatível com movimento reduzido.

Não animar todos os elementos. A atmosfera do hero pode receber movimento controlado, desde que o resultado não prejudique performance nem compreensão.

## 13. Arquivos técnicos de referência

- [Design tokens](./design-tokens.json)
- [CSS do Design Kit v1](./design-system.css)
- [Tailwind config do Design Kit v1](./tailwind.config.js)
- [Pacote-fonte do Design Kit v1](../design-kit/v1-source/README.md)

Os tokens devem ser mantidos consistentes entre JSON e CSS. Alterações devem ser documentadas, não feitas de forma isolada.

## 14. Contraste

A paleta do Design Kit v1 deve ser preservada, mas cada token precisa ser aplicado de acordo com sua função e contraste. Consultar a [auditoria de contraste](./contrast-audit.md): texto normal em superfícies claras utiliza Ink/Body; labels e links pequenos utilizam Forest; metadados pequenos utilizam Muted Green; Accent permanece prioritariamente em elementos gráficos e estados.

## 15. Critério de conclusão

O sistema de design estará pronto para mockups de alta fidelidade quando:
- paleta e tipografia estiverem refletidas nos tokens;
- grid, escala e espaçamentos estiverem definidos;
- componentes usados nos wireframes estiverem especificados;
- estados e responsividade estiverem cobertos;
- personagem e background tiverem composições definidas;
- a direção estiver coerente com a identidade e com o conteúdo aprovado.

