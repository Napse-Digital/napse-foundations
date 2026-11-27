# Auditoria de contraste — Napse

> **Escopo:** aplicação dos tokens de cor em texto e elementos gráficos dos mockups.  
> **Status:** primeira verificação WCAG de contraste para as combinações mais usadas.  
> **Regra:** preservar os valores oficiais do Design Kit v1; corrigir a aplicação, não a paleta.

## 1. Resultados das combinações testadas

Relações calculadas a partir dos valores hexadecimais dos tokens. Os critérios WCAG 2.2 AA usados como referência são 4,5:1 para texto normal e 3:1 para texto grande e componentes gráficos relevantes.

| Primeiro plano | Fundo | Contraste | Uso recomendado |
|---|---|---:|---|
| Ink `#10201C` | Canvas `#F0F4F2` | 15,20:1 | Texto e títulos |
| Body `#53615C` | Canvas `#F0F4F2` | 5,86:1 | Texto corrido |
| Body `#53615C` | White `#FFFFFF` | 6,50:1 | Texto corrido |
| Muted Green `#556A65` | Canvas `#F0F4F2` | 5,21:1 | Labels e metadados pequenos |
| Muted Green `#556A65` | White `#FFFFFF` | 5,78:1 | Labels e metadados pequenos |
| Forest `#305B4F` | Canvas `#F0F4F2` | 6,92:1 | Eyebrows, links e texto de destaque |
| Forest `#305B4F` | White `#FFFFFF` | 7,68:1 | Eyebrows, links e texto de destaque |
| Muted `#7C8984` | Canvas `#F0F4F2` | 3,28:1 | Não usar em texto normal pequeno |
| Muted `#7C8984` | White `#FFFFFF` | 3,64:1 | Somente texto grande ou elementos não essenciais |
| Accent `#348C6F` | White `#FFFFFF` | 4,10:1 | Não usar em texto normal pequeno |
| Pale Mint `#B2D6C9` | Deep Forest `#081715` | 11,68:1 | Texto e destaques em fundos escuros |
| White `#FFFFFF` | Deep Forest `#081715` | 18,36:1 | Texto em fundos escuros |

## 2. Regras de aplicação

1. **Texto corrido:** usar Ink ou Body em superfícies claras.
2. **Eyebrows e links pequenos:** usar Forest (`#305B4F`) em branco/canvas.
3. **Metadados e labels pequenos:** usar Muted Green (`#556A65`) em branco/canvas.
4. **Accent:** manter para ícones, pontos, linhas, bordas, estados e elementos gráficos; não usar como cor padrão de texto pequeno em superfícies claras.
5. **Muted:** reservar para texto grande, superfícies escuras ou informações secundárias que não sejam necessárias para compreender a interface.
6. **Fundos escuros:** usar White, Body Light ou Pale Mint para texto, respeitando as combinações avaliadas.

## 3. Aplicação nos mockups

- Eyebrows das seções claras usam Forest.
- Metadados pequenos usam Muted Green.
- Números de etapas e links pequenos usam Forest.
- Ícones e pontos decorativos continuam usando Accent.
- Texto dos botões principais permanece escuro sobre a região clara do gradiente menta.

## 4. Limites

Esta é uma auditoria de combinações de tokens e não substitui testes de contraste sobre os PNGs renderizados, gradientes, transparências, recortes e estados reais da interface. Também será necessário revisar foco, teclado, alvos de toque e leitores de tela na experiência implementada.

A paleta original permanece inalterada.
