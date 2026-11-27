# Auditoria de contraste — Napse

> **Escopo:** combinações de cor da paleta Design Kit v1 e suas funções.  
> **Status:** auditoria inicial dos tokens; a validação visual final ainda exige renderização no navegador.

## 1. Combinações testadas

Os valores são derivados de cálculos WCAG a partir das cores hexadecimais. Referência WCAG 2.2 AA: 4,5:1 para texto normal e 3:1 para texto grande/componentes gráficos relevantes.

| Primeiro plano | Fundo | Contraste | Uso |
|---|---|---:|---|
| Ink #10201C | Canvas #F0F4F2 | 15,20:1 | Headings e texto |
| Body #53615C | Canvas #F0F4F2 | 5,86:1 | Corpo |
| Body #53615C | White #FFFFFF | 6,50:1 | Corpo |
| Muted Green #556A65 | Canvas #F0F4F2 | 5,21:1 | Labels pequenos |
| Muted Green #556A65 | White #FFFFFF | 5,78:1 | Labels pequenos |
| Forest #305B4F | Canvas #F0F4F2 | 6,92:1 | Eyebrows, links e texto |
| Forest #305B4F | White #FFFFFF | 7,68:1 | Eyebrows, links e texto |
| Muted #7C8984 | Canvas #F0F4F2 | 3,28:1 | Não usar em texto normal pequeno |
| Muted #7C8984 | White #FFFFFF | 3,64:1 | Não usar em texto normal pequeno |
| Accent #348C6F | White #FFFFFF | 4,10:1 | Uso gráfico; não texto pequeno |
| Pale Mint #B2D6C9 | Deep Forest #081715 | 11,68:1 | Texto/destaque em fundo escuro |
| White #FFFFFF | Deep Forest #081715 | 18,36:1 | Texto em fundo escuro |

## 2. Combinações de botão

| Primeiro plano | Fundo | Contraste | Uso |
|---|---|---:|---|
| Ink #10201C | Pale Mint #B2D6C9 | 10,72:1 | CTA primário sobre background escuro |
| Ink #10201C | Mint #9BC7B8 | 9,04:1 | Hover do CTA escuro |
| White #FFFFFF | Deep Forest #081715 | 18,36:1 | CTA primário sobre superfície clara |
| White #FFFFFF | Dark Emerald #1E443A | 10,81:1 | CTA primário hover claro |

A cor do botão é dependente da superfície. Não usar botão branco em superfície branca/canvas nem botão menta em Pale Mint. Consultar [Button Color Matrix](./button-color-matrix.md).

## 3. Aplicação semântica

- Texto sobre superfícies claras: Ink ou Body.
- Eyebrows e links pequenos sobre fundo claro: Forest.
- Metadados pequenos em superfícies claras: Muted Green.
- Accent: linhas, ícones, pontos e estados gráficos; evitar em texto normal pequeno sobre White/Canvas.
- Muted: não usar para informação essencial em tamanho normal pequeno.
- Sobre o campo escuro: White e Pale Mint têm bom contraste nos pares testados.

## 4. Background contínuo e contraste real

O background da homepage é um campo visual contínuo. Cálculos isolados de tokens não provam que o texto é legível sobre gradientes, transparências, ondas, personagem ou shader.

Para a próxima aprovação:
- inspecionar cada heading, corpo, metadado e botão sobre o background renderizado;
- verificar o ponto de pior contraste, não apenas o ponto médio;
- posicionar as ondas luminosas fora de áreas de leitura longa;
- usar scrim/overlay local somente quando indispensável e sem criar caixas retangulares desconectadas;
- verificar estados hover, focus-visible, active, disabled e loading;
- repetir a inspeção nos quatro viewports de referência.

## 5. Limites

Esta auditoria cobre combinações de tokens e não certifica a homepage nem substitui testes de teclado, leitores de tela, foco, zoom ou renderização no navegador. Não alegar conformidade WCAG sem evidência de testes adequados.

A paleta e todos os seus valores permanecem inalterados.
