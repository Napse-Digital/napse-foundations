# Avaliação conjunta dos ativos visuais — Napse

> **Etapa:** avaliação de adequação e planejamento de aplicação para os mockups de alta fidelidade.  
> **Fonte:** inventário e manifesto dos seis PNGs presentes na branch `main`, briefing, identidade visual, Design Kit v1 e referências recebidas.

## 1. Síntese

Os ativos cumprem papéis complementares e não devem competir entre si:

- **Identidade:** o lockup horizontal assina a experiência e estabelece reconhecimento.
- **Protagonismo:** o personagem 3D dá singularidade ao hero e deve continuar reconhecível em qualquer viewport.
- **Atmosfera:** o background de ondas dá profundidade e continuidade cromática.
- **Referência:** as screenshots ajudam a compreender a composição desejada, mas não definem a copy nem validam alegações comerciais.

A composição resultante deve concentrar o impacto visual no hero e reduzir a intensidade gráfica nas seções explicativas.

## 2. Avaliação por ativo

| Ativo | Dados registrados | Papel no mockup | Avaliação e cuidados |
|---|---|---|---|
| `image(7).png` | PNG RGBA, 2048 × 682, lockup horizontal transparente | Header e footer | Proporção 3:1 adequada para assinatura horizontal. Usar como imagem de marca, sem reconstruir ou alterar o wordmark. |
| `c3515b6b-178b-4956-8c9c-cc7bce3b9399.png` | PNG, 2048 × 682, variante de lockup com fundo escuro | Alternativa de referência | Não é necessário duplicar a assinatura quando o PNG transparente já atende à composição. Preservar como variante recebida. |
| `image(6).png` | PNG RGBA, 1024 × 1536, personagem vertical | Elemento principal do hero | Proporção 2:3 favorece um recorte de busto alto. No desktop, ocupa a coluna visual direita; no mobile, fica abaixo da mensagem e dos CTAs. Não cortar cérebro, rosto, jaqueta ou identificação da marca. |
| `Ondas futurísticas em tons de verde.png` | PNG, 1672 × 941, background horizontal | Fundo do hero | Proporção próxima de 16:9 e dimensão adequada para a atmosfera do hero em desktop. Aplicar overlay escuro para proteger a leitura; definir crop próprio para mobile. |
| `cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png` | PNG, 1672 × 941, screenshot de hero | Referência de composição | Consultar para hierarquia e relação entre header, conteúdo e personagem; não reutilizar como interface final. |
| `2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png` | PNG, 941 × 1672, screenshot de homepage completa | Referência de ritmo e organização | Consultar para ritmo da página e repertório de seções; revisar toda copy, prova social, números, produtos e integrações antes de reaproveitar qualquer ideia. |

## 3. Relação entre os três ativos principais

### Logotipo + personagem

O lockup horizontal funciona melhor em escala contida no header. O personagem deve manter a maior massa visual do hero. Não ampliar a logo a ponto de competir com o rosto e o cérebro luminoso.

### Personagem + ondas

O fundo fornece ambiente, não deve transformar-se em ruído. O personagem precisa permanecer em primeiro plano. No desktop, a iluminação das ondas deve favorecer a silhueta sem reduzir a legibilidade da coluna de texto. No mobile, o recorte deve privilegiar personagem inteiro ou busto reconhecível, nunca apenas um fragmento do rosto.

### Logotipo + paleta

O PNG transparente é a opção de referência para header e footer escuros. Os valores cromáticos do Design Kit v1 permanecem inalterados; não extrair novas cores das screenshots para substituir tokens aprovados.

## 4. Decisões de aplicação nos mockups

1. Hero escuro com ondas como atmosfera e personagem à direita no desktop.
2. Em mobile, conteúdo e CTAs aparecem antes do personagem, que é reposicionado abaixo.
3. Header e footer utilizam o lockup horizontal fornecido.
4. Seções explicativas alternam canvas/off-white e branco para criar pausa visual.
5. Painel escuro de evolução reutiliza a paleta, mas não precisa repetir o personagem.
6. Diagramas usam categorias genéricas (CRM, ERP, Mensageria e Dados), explicitamente conceituais.
7. Screenshots permanecem fora da arte final; servem somente como referência.

## 5. Integridade de conteúdo

Foram excluídos dos mockups elementos da referência original sem evidência disponível:

- logos de clientes e marcas apresentadas como parceiros;
- métricas de produtividade, precisão, economia ou disponibilidade;
- avaliações, estrelas e depoimentos;
- estados “Conectado” para integrações não validadas;
- promessa de plataforma ou catálogo de agentes já disponível;
- promessa de autonomia total ou de operação sem erros.

As categorias de capacidade são apresentadas como engenharia sob medida, não como um catálogo fechado de produtos.

## 6. Verificação visual e limites

Os três ativos principais foram abertos e inspecionados em seus bytes originais: personagem 3D, lockup horizontal e background de ondas. A inspeção confirmou que:
- o personagem é uma imagem vertical RGBA com rosto/crânio orientado para a esquerda, cérebro luminoso e jaqueta branca Napse; a transparência em torno da silhueta permite compor diretamente sobre o background;
- o lockup é uma imagem horizontal RGBA, com símbolo verde, wordmark branco e assinatura institucional; funciona sobre fundos escuros;
- o background é uma imagem horizontal em tons de verde profundo e menta, com área escura que permite acomodar copy na metade esquerda.

Foram geradas pranchas PNG de revisão visual desktop e mobile a partir desses ativos originais e da direção de composição documentada. Essas pranchas são uma alternativa raster para visualizadores que falham ao interpretar imagens externas dentro de SVG.

**Distinção importante:** as pranchas PNG são renderizações de revisão da direção visual e não uma conversão pixel a pixel dos SVGs-fonte. As decisões de conteúdo e hierarquia são as mesmas, mas pequenas diferenças de espaçamento e composição podem existir. Os SVGs permanecem como arquivos vetoriais de referência.

A aprovação final depende da revisão humana dos PNGs e da confirmação de crop/escala/posicionamento nos dispositivos de referência.

## 7. Diretriz para o background contínuo

O arquivo de ondas original é uma fonte visual horizontal, não um background pronto para cobrir uma página longa. **Não esticar, repetir verticalmente ou recomprimir o PNG mestre.** A próxima arte deve preservar o original e criar um derivado separado: preferencialmente um SVG autoral com gradientes, máscaras e curvas Bézier contínuas; opcionalmente uma única cena global Three.js/GLSL, se a melhoria visual justificar o custo e existir fallback estático.

A derivação deve conservar a direção de luz, o espectro esmeralda/menta, a profundidade e a linguagem orgânica da imagem original. As ondas devem atravessar os limites entre seções sem emendas, sem terminar em uma faixa horizontal e sem reiniciar a cada container. O personagem e o logotipo devem parecer inseridos nesse mesmo ambiente.

Ver [Background Continuity System](../design/background-continuity-system.md) e [Creative Engineering Spec](../design/creative-engineering-spec.md). As pranchas PNG geradas anteriormente continuam marcadas como exemplos de revisão, não como arte final aprovada.

## 8. Posicionamento e integridade dos assets

A inspeção visual dos bytes originais confirma detalhes importantes para a composição final:

### Personagem — image(6).png

- Resolução de origem: 1024 × 1536 px, PNG RGBA.
- É um perfil humanoide voltado para a esquerda. O nariz e a direção do olhar conduzem naturalmente a atenção para a copy posicionada à esquerda do próprio asset.
- Preservar o cérebro luminoso, o crânio translúcido, os elementos mecânicos do rosto/pescoço, a jaqueta branca, o emblema verde de três lóbulos e a identificação “napse / DIGITAL SOLUTIONS” na manga.
- Preferir escala proporcional com `object-fit: contain`; não usar `cover` como método de enquadramento. O arquivo deve manter a proporção 2:3 e não sofrer corte destrutivo.
- Desktop: colocar na coluna visual direita, em escala dominante, com o perfil voltado para o conteúdo.
- Mobile: posicionar abaixo da copy e do CTA; usar largura proporcional, manter o corpo/patch da marca legível e não cortar cérebro/cabeça.
- Qualquer redução/otimização deve ser derivada do original; preservar o master PNG e seu canal alfa.

### Lockup — image(7).png

- Resolução de origem: 2048 × 682 px, PNG RGBA, lockup horizontal.
- A assinatura do wordmark é branca e o símbolo é verde; usar sobre Deep Forest/Dark Emerald ou outra superfície suficientemente escura.
- Proporção aproximada 3:1; preservar a proporção e usar `object-fit: contain`.
- Desktop: largura de referência entre 170 e 210 px no header, ajustada pelo espaço de navegação.
- Mobile: largura de referência entre 140 e 160 px, sem competir com o controle do menu.
- Não reconstruir o wordmark por texto HTML, não redesenhar o símbolo e não usar o placeholder do Design Kit v1 em substituição.

### Background — Ondas futurísticas em tons de verde.png

- Resolução de origem: 1672 × 941 px, PNG RGBA totalmente opaco.
- É uma composição horizontal cinematográfica: campo escuro dominante, volume esmeralda/menta e uma onda luminosa que percorre a metade inferior e sobe à direita; a textura hexagonal/pontilhada é sutil e periférica.
- A imagem é referência e material original do hero, não uma imagem de fundo de página inteira.
- Não repetir, esticar nem aplicar separadamente em cada section.
- A nova arte contínua deve reconstruir o campo com gradientes e curvas Bézier, mantendo a mesma direção de luz e a mesma topologia visual, com zonas de leitura escuras e pontos de luz atrás do personagem.

Essas medidas são parâmetros iniciais de composição, não valores finais de CSS. A aprovação de crop/escala precisa ocorrer nos quatro viewports e no background efetivamente composto.
