# Napse Digital Solutions — Design Kit v1.0

Pacote inicial de identidade visual e componentes para a Napse, reconstruído a partir da landing page de referência e da ilustração 3D criada nesta conversa.

## Conteúdo

- `index.html` — visualização navegável do design kit (abrir diretamente no navegador).
- `design-system.css` — tokens CSS e classes base de componentes.
- `tokens.json` — cores, tipografia, espaçamento, raios, sombras e motion tokens em JSON.
- `tailwind.config.js` — extensão de tema para projetos Tailwind CSS.
- `assets/napse-mark.svg` — símbolo vetorial aproximado da marca, reconstruído como ativo provisório.
- `assets/napse-ai-entity.png` — ilustração 3D do personagem gerada separadamente.

## Direção visual

**Personalidade:** inteligência, tecnologia, sofisticação, confiabilidade e clareza operacional.

**Paleta:** verdes profundos e esmeralda para autoridade e tecnologia; menta para realce, estados ativos e chamadas; superfícies off-white para leitura e conversão.

**Tipografia:** Manrope em títulos e elementos de marca; Inter em corpo, dados e interface.

**Forma:** cantos de 8–24 px, pílulas para badges, cards com bordas discretas, superfícies de vidro usadas com moderação.

**Ícones:** linguagem linear inspirada em Lucide, traços arredondados e espessura consistente entre 1.6 e 1.8 px.

**Iluminação:** gradientes radiais verde-menta e ondas luminosas reservados para Hero e grandes painéis escuros. Evitar neon excessivo.

## Tokens principais

| Token | Valor |
|---|---|
| Deep Forest | `#081715` |
| Dark Emerald | `#1E443A` |
| Forest | `#305B4F` |
| Sage | `#6D9E8F` |
| Mint | `#9BC7B8` |
| Pale Mint | `#B2D6C9` |
| Accent | `#348C6F` |
| Canvas | `#F0F4F2` |
| Ink | `#10201C` |
| Body | `#53615C` |

## Instalação / uso

1. Extraia o ZIP.
2. Abra `index.html` no navegador para consultar os padrões.
3. Copie `design-system.css` e `tokens.json` para o projeto de interface.
4. Para Tailwind CSS, adapte ou incorpore `tailwind.config.js` ao arquivo de configuração existente.

As fontes são carregadas pelo Google Fonts quando há conexão com a internet; há fallbacks locais no CSS.

## Notas e limites

- Os valores hexadecimais são aproximações de design inferidas visualmente da referência, não tokens oficiais fornecidos pela marca.
- O SVG do símbolo é uma reconstrução vetorial provisória da forma de três lóbulos. Substituir pelo arquivo oficial da marca quando disponível.
- A marca e os nomes de plataformas exibidos nos exemplos são demonstrativos. Usar arquivos oficiais e seguir as diretrizes de cada marca em produção.
- A ilustração 3D é um ativo raster de conceito, não um modelo 3D editável.
