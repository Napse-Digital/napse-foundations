# Especificação de interação — Homepage Napse

> **Status:** especificação de comportamento consolidada para o handoff de design.  
> **Fonte de verdade visual:** [Creative Engineering Spec](../design/creative-engineering-spec.md).  
> **Componentes:** [UI Kit](../design/ui-kit.md) · [Button Color Matrix](../design/button-color-matrix.md).

## 1. Objetivo

Definir navegação, ações, controles, estados e feedback da homepage institucional. O foco é permitir que o visitante entenda a oferta e inicie uma conversa comercial sem interfaces artificiais nem promessas de produto não disponível.

## 2. Header e navegação

### Desktop

- Lockup oficial na esquerda.
- Links de âncora: Capacidades, Como trabalhamos, Engenharia, FAQ.
- CTA principal: Conversar sobre meu projeto.
- Header integrado ao background global; não criar uma faixa branca separada.
- Pode permanecer sticky, mas deve manter a mesma paleta e atmosfera, sem introduzir outro retângulo de fundo ou mudança abrupta de cor.

### Mobile

- Lockup horizontal em escala compacta.
- Controle de menu com nome acessível e estados aberto/fechado.
- Menu abre como painel/sheet sobre o mesmo background global.
- Itens levam a âncoras reais da página.
- CTA principal permanece visível dentro do menu e pode existir no hero/final CTA.
- Não criar rotas ou links para páginas não existentes.

### Estados e teclado do menu mobile

- Abrir por toque, clique, Enter e Space.
- Fechar por botão de fechar, Escape ou seleção de um link.
- Ao abrir, mover o foco para o primeiro item interativo.
- Ao fechar, devolver o foco ao botão que abriu o menu.
- Se o painel for modal, prender o foco dentro dele e impedir scroll do documento enquanto aberto.
- Não depender de hover.
- Área interativa mínima: 44 × 44 px.
- Mostrar foco visível em todos os controles.

## 3. CTA principal

A ação principal conduz o visitante à conversa inicial gratuita pelo WhatsApp.

**Texto:** Conversar sobre meu projeto

**Destino confirmado:** https://wa.me/5518991657817

Aplicar o mesmo destino aos CTAs do header, hero e CTA final. Abrir em nova aba/janela com `target="_blank"` e `rel="noopener noreferrer"`. Não adicionar parâmetros, mensagem pré-preenchida ou tracking sem decisão explícita.

A conversa inicial é gratuita. Um diagnóstico técnico aprofundado, quando necessário, poderá ter escopo e condições próprios. Não chamar a conversa inicial de diagnóstico pago nem sugerir orçamento automático.

## 4. CTA secundário e links inline

- O CTA secundário deve navegar para uma seção já existente, preferencialmente Capacidades ou Como trabalhamos.
- Não deve parecer outro CTA primário.
- Links inline devem ser visualmente reconhecíveis, ter contraste e estado focus-visible.
- Não usar `#` como destino placeholder em uma versão publicada.
- Não usar link que pareça botão se não tiver função de ação principal.

## 5. Variantes de botão por superfície

A variante visual de cada CTA depende da superfície atrás dele.

| Contexto | Primary | Secondary |
|---|---|---|
| Deep Forest / Dark Emerald | Pale Mint #B2D6C9 + texto Ink #10201C | Transparente + Pale Mint + borda menta |
| Canvas / White | Deep Forest #081715 + texto White #FFFFFF | Transparente + Deep Forest + borda Forest |

Tertiary é link textual contextual. Não usar botão branco sobre branco/canvas, menta sobre pale mint ou gradiente multicolorido no CTA primário. A anatomia e os estados estão em [Button Color Matrix](../design/button-color-matrix.md).

## 6. FAQ / accordion

Usar disclosure/accordion semântico, com controles claros e resposta associada a cada pergunta.

Requisitos:
- cada item abre e fecha por clique/toque, Enter e Space;
- utilizar estado semântico expandido/recolhido;
- manter foco previsível;
- ícone/indicador muda de forma e não depende apenas de cor;
- animação de altura pode ser omitida se causar salto de layout; preferir transição discreta de opacidade/transform sem esconder conteúdo;
- movimento respeita `prefers-reduced-motion`;
- permitir múltiplas perguntas abertas ao mesmo tempo;
- não ocultar conteúdo essencial de mecanismos de busca ou tecnologias assistivas;
- as respostas devem continuar no documento, ainda que o estado visual inicial seja recolhido.

Não usar perguntas como artifício de SEO. Todas as respostas precisam ser verdadeiras e aprovadas no registro de claims.

## 7. Formulário

**Não confirmado.** A conversão inicial definida é WhatsApp. Não desenhar nem implementar formulário como se estivesse aprovado.

Caso seja decidido posteriormente:
- definir objetivo e campos estritamente necessários;
- explicar erros e como corrigi-los;
- preservar dados digitados em erros recuperáveis;
- ter estados de envio, sucesso e falha;
- incluir aviso de privacidade adequado;
- não coletar informações que não sejam necessárias;
- medir eventos sem capturar conteúdo sensível desnecessário.

## 8. Background global e camada procedural

- O background é uma única camada global sob header, conteúdo e footer.
- Wrappers de section são transparentes por padrão.
- A camada deve ter `pointer-events: none` e nunca interceptar foco ou interação.
- Se for renderizada em canvas/WebGL, o canvas é decorativo e não contém conteúdo textual ou funcional.
- A cena não deve reiniciar a cada section.
- Deve existir fallback SVG/CSS estático equivalente.
- O erro de WebGL não pode gerar retângulo preto, perda de fundo ou conteúdo oculto.
- O movimento respeita `prefers-reduced-motion`, economia de dados e dispositivos com baixa capacidade.
- Nunca usar Three.js apenas para desenhar texto ou formas que CSS/SVG resolvem melhor.

## 9. Personagem e movimento

O personagem fornecido é um asset raster e deve aparecer no hero como elemento principal. Não afirmar que é um modelo 3D interativo ou que possui movimento próprio.

Caso exista motion:
- uma única entrada visual controlada;
- parallax mínimo e opcional;
- não deslocar o personagem sobre o texto ou CTAs;
- não cortar cérebro, crânio, rosto, jaqueta ou marca;
- manter fallback estático;
- remover parallax e loops quando o usuário preferir movimento reduzido.

## 10. Estados dos componentes

Botões e controles interativos definem os estados aplicáveis:
- default;
- hover;
- focus-visible;
- active/pressed;
- disabled;
- loading;
- error;
- success.

O foco não pode ser escondido por outline reset. Não usar somente cor para comunicar estado. Não permitir que estado disabled pareça disponível.

## 11. Acessibilidade

- controles navegáveis por teclado;
- nomes acessíveis em botões de ícone;
- ordem de foco igual à ordem visual/semântica;
- heading hierarchy lógica;
- contraste validado no background realmente renderizado;
- alvos de toque de pelo menos 44 × 44 px;
- texto legível em 200% de zoom;
- alternativa para reduced motion;
- arte decorativa ignorada por tecnologias assistivas;
- imagens informativas com texto alternativo relevante;
- nenhum dado necessário pode existir apenas no canvas ou numa animação.

## 12. Eventos de conversão

Eventos candidatos para a etapa de implementação, após definição da solução de analytics:
- clique no CTA principal;
- origem do clique (header, hero ou CTA final);
- abertura do menu mobile;
- abertura de item do FAQ;
- clique no CTA secundário.

Não registrar conteúdo digitado ou informação pessoal sem necessidade e política apropriada. Os nomes dos eventos e a ferramenta de analytics permanecem pendentes da implementação.

## 13. Critério de aceite

A interação será aprovada quando:
- todos os links tiverem destinos reais;
- o CTA apontar para o WhatsApp confirmado;
- o menu mobile puder ser aberto/fechado por teclado e toque;
- FAQ tiver estado semântico correto;
- botões usarem cores corretas para cada superfície;
- foco for visível;
- nenhuma ação depender somente de hover;
- a camada global do background nunca bloquear conteúdo/controles;
- reduced motion possuir alternativa estática;
- os fluxos forem observados em navegador, não presumidos apenas a partir da especificação.
