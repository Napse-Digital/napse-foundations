# Napse Motion System

> Norma complementar à Visual Language v2 e à Motion Guidelines existente.
> Implementação de referência: React + Motion; Vite como build tool quando a migração incremental for aprovada.

## 1. Princípio

Motion deve expressar causalidade, continuidade, hierarquia e feedback. A página precisa se mover como um organismo visual único, não como um conjunto de animações independentes.

A estética é lenta no ambiente e rápida na interface:
- atmosfera: baixa frequência, amplitude pequena;
- entrada de conteúdo: curta, com easing suave;
- feedback: imediato e discreto;
- navegação: clara e previsível.

## 2. Motion tokens

Preservar os tempos oficiais (140ms, 220ms, 420ms) e acrescentar aliases sem alterar os valores-fonte:

| Token | Valor | Uso |
|---|---|---|
| `motion-feedback` | 140ms | hover, pressed, focus feedback |
| `motion-state` | 220ms | accordion, menu, toggles |
| `motion-reveal` | 420ms | entrada de conteúdo |
| `motion-stagger` | 30–50ms | itens sequenciais |
| `motion-ambient` | 18–32s | deriva atmosférica |
| `motion-exit` | 60–70% do enter | saída mais responsiva |

Easing:
- entrada: desaceleração suave;
- saída: aceleração curta;
- estado: spring com damping alto, sem bounce perceptível;
- progresso constante: linear apenas quando representa processo contínuo.

## 3. Catálogo de movimentos

| ID | Padrão | Trigger | Propriedade | Limite |
|---|---|---|---|---|
| M01 | Hero orchestration | load | opacity + y | uma vez, 420–650ms |
| M02 | Section reveal | in-view | opacity + y | 12–18px |
| M03 | Stagger group | in-view | opacity + y | 30–50ms por item |
| M04 | SVG path draw | in-view | stroke-dashoffset | só em fluxos explicativos |
| M05 | Process progress | scroll | scaleX/opacity | sem pin, sem layout shift |
| M06 | Ambient drift | global | transform/opacity | loop lento, amplitude baixa |
| M07 | Card response | hover/focus | translateY/border/shadow | máximo 2px |
| M08 | Button response | hover/press | color/scale | scale entre .98 e 1 |
| M09 | Accordion | open/close | grid rows/opacity | sem salto, estado semântico |
| M10 | Mobile menu | open/close | opacity + translateY | foco gerenciado |
| M11 | Header state | scroll threshold | background/blur | sem altura variável |
| M12 | Diagram node focus | keyboard/pointer | stroke/opacity | informação também em texto |

## 4. Choreografia por região

### Hero
- entrada do eyebrow;
- headline em um único bloco ou duas linhas lógicas, sem animar palavra por palavra;
- texto e CTA entram logo depois;
- personagem oficial permanece estático; no máximo fade/translate inicial;
- sem tilt, rotação ou parallax no personagem.

### Contexto operacional
- o fluxo surge na ordem causal;
- cada etapa recebe destaque quando entra em foco;
- a linha de conexão é contínua, sem reiniciar em cada card.

### Capacidades
- itens entram com stagger curto;
- hover destaca a relação/linha do item, sem elevar o card de forma exagerada;
- ícones não giram nem pulsam.

### Arquitetura
- paths SVG desenham a relação entre os elementos;
- nós entram em sequência;
- não usar Three.js para representar um fluxo 2D;
- sem esfera 3D, tilt ou órbitas sem significado.

### Processo
- progresso visual discreto acompanha a leitura;
- cada etapa pode receber estado visual ativo ao entrar na viewport;
- o conteúdo não fica escondido esperando scroll.

### FAQ
- abrir/fechar com feedback suave;
- permitir teclado;
- não mover foco automaticamente;
- não usar altura fixa.

## 5. Implementação React

A biblioteca preferida é `motion` (Motion for React), importada de `motion/react`. O componente React deve ser responsável por motion, não por reescrever copy ou duplicar conteúdo editorial.

Padrões:
- `motion.*` para elementos React controlados declarativamente;
- `useInView` para estados acionados por viewport;
- `useScroll` + `useTransform` para efeitos ligados ao scroll;
- `useReducedMotion` para desligar deslocamentos, parallax e loops;
- `AnimatePresence` apenas quando elementos realmente entram/saem da árvore;
- cleanup automático de observers e listeners;
- conteúdo permanece visível se o runtime falhar.

Não usar React Three Fiber ou Three.js apenas para hospedar efeitos. Não instalar uma biblioteca de animação adicional se Motion já cobre o caso.

## 6. Reduced motion e fallback

Com `prefers-reduced-motion: reduce`:
- remover ambient drift e parallax;
- substituir transform grande por opacity ou estado imediato;
- desabilitar loops;
- preservar o estado final visível;
- manter transições essenciais de estado sem movimento espacial.

Se JavaScript ou Motion falhar:
- remover classes de estado inicial;
- todos os elementos de conteúdo permanecem visíveis;
- o background SVG/CSS estático continua completo;
- menu, links e FAQ permanecem operáveis via HTML/JS acessível.

## 7. Performance

- priorizar opacity/transform;
- não animar width, height, top, left, blur intenso ou filtros de tela inteira;
- não usar requestAnimationFrame manual para efeitos que Motion/scroll timeline resolvem;
- limitar elementos animados simultaneamente a 1–2 focos por viewport;
- parar efeitos ambient quando document.hidden;
- não animar abaixo da dobra sem necessidade;
- testar mobile low-end e throttling;
- medir bundle e custo real da biblioteca.

## 8. QA

- confirmar estado final com reduced motion;
- validar que animações são interrompíveis;
- testar teclado, toque e pointer;
- verificar que a entrada não causa CLS;
- verificar que nenhum elemento começa invisível se JS falhar;
- confirmar que o scroll continua nativo e sem hijacking.
