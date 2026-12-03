# Inventário de ativos — Napse

> **Escopo:** materiais de marca e referências visuais recebidos para o projeto institucional.  
> **Status:** os seis ativos raster listados estão presentes na pasta `assets/` do repositório.

## 1. Objetivo

Registrar os arquivos, sua finalidade e as regras básicas de utilização. Este documento diferencia ativos visuais que devem compor a homepage, arquivos de marca fornecidos e referências de layout.

## 2. Ativos de marca

### 2.1. Logotipo Napse

| Arquivo no repositório | Formato / dimensões | Tamanho atual | Descrição | Utilização |
|---|---|---:|---|---|
| [image(7).png](../assets/image%287%29.png) | PNG, 2048 × 682, RGBA | 711,567 bytes | Lockup horizontal com símbolo verde, wordmark “napse” branco e assinatura “DIGITAL SOLUTIONS”, com transparência. | Versão principal entre os materiais recebidos para fundos escuros. |
| [c3515b6b-178b-4956-8c9c-cc7bce3b9399.png](../assets/c3515b6b-178b-4956-8c9c-cc7bce3b9399.png) | PNG, 2048 × 682 | 1,225,706 bytes | Lockup horizontal visualmente equivalente, em composição com fundo preto. | Referência/alternativa para fundos escuros; usar somente quando o tratamento de fundo for adequado. |

O logotipo fornecido deve ser utilizado na homepage. Não substituir sua assinatura, proporção ou desenho pelo símbolo reconstruído que acompanha o Design Kit v1.

Ainda não foi recebido um arquivo vetorial oficial do lockup completo. Os PNGs fornecidos são os arquivos de referência válidos para esta etapa.

## 3. Ativos visuais principais

### 3.1. Personagem 3D — ativo histórico arquivado

| Arquivo no repositório | Formato / dimensões | Tamanho atual | Descrição | Utilização |
|---|---|---:|---|---|
| [image(6).png](../assets/image%286%29.png) | PNG, 1024 × 1536, RGBA | 3,278,903 bytes | Personagem humanoide com crânio translúcido, cérebro luminoso esmeralda/menta, estrutura mecânica e jaqueta técnica branca com marca Napse. | **Preservar como ativo histórico; não utilizar na homepage atual.** |

Este arquivo permanece no inventário para rastreabilidade e preservação. A direção atual não utiliza personagem 3D; o hero deve usar topologia operacional 2D ou composição editorial.

### 3.2. Background de ondas

| Arquivo no repositório | Formato / dimensões | Tamanho atual | Descrição | Utilização |
|---|---|---:|---|---|
| [Ondas futurísticas em tons de verde.png](../assets/Ondas%20futur%C3%ADsticas%20em%20tons%20de%20verde.png) | PNG, 1672 × 941 | 1,305,620 bytes | Fundo escuro com ondas luminosas em verdes, iluminação menta e padrões geométricos discretos. | Background principal do hero e possível recurso de transição/painéis escuros. |

As cores, gradientes e atmosfera deste asset devem ser mantidos. Crop e posição poderão ser adaptados por breakpoint.

## 4. Referências de interface

| Arquivo no repositório | Formato / dimensões | Tamanho atual | Descrição | Tratamento |
|---|---|---:|---|---|
| [cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png](../assets/cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png) | PNG, 1672 × 941 | 1,834,611 bytes | Screenshot de referência do hero e header. | Referência de composição e hierarquia, não de copy definitiva. |
| [2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png](../assets/2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png) | PNG, 941 × 1672 | 2,540,872 bytes | Screenshot vertical de uma homepage completa. | Referência de ritmo, seções e organização geral. |

Esses screenshots não são fontes definitivas de informações comerciais. Textos, métricas, logos, depoimentos, preços e estados de integração presentes neles devem ser revisados ou removidos conforme os documentos de conteúdo.

## 5. Design Kit v1 recebido

Arquivo original: `napse-design-kit-v1.zip`.

Conteúdo do ZIP:
- `README.md`;
- `index.html`;
- `tokens.json`;
- `design-system.css`;
- `tailwind.config.js`;
- `assets/napse-mark.svg`;
- `assets/napse-ai-entity.png`.

Os arquivos textuais do ZIP foram extraídos e preservados em [design-kit/v1-source](../design-kit/v1-source/README.md). A imagem do personagem que acompanhava o kit está presente neste repositório como [image(6).png](../assets/image%286%29.png).

### Tratamento do conteúdo do kit

- **Cores:** preservar os valores fornecidos.
- **Tipografia:** preservar Manrope para títulos e Inter para corpo/interface.
- **Espaçamento, raios, sombras e motion:** manter como base do sistema de design.
- **CSS, tokens e Tailwind:** preservar os arquivos-fonte originais e manter documentação de trabalho em `design/`.
- **Personagem 3D:** preservar no arquivo histórico; não utilizar na homepage atual.
- **SVG `napse-mark.svg`:** reconstrução provisória; arquivar como referência do kit, mas não usar como logotipo oficial da Napse.

## 6. Hierarquia de fontes visuais

1. Logotipo e elementos de marca fornecidos pelo responsável do projeto.
2. Background de ondas fornecido: referência de cor e atmosfera; personagem 3D: ativo arquivado, fora da aplicação atual.
3. Design Kit v1: referência de tokens e componentes a preservar.
4. Screenshots e prompt original: referências de composição e conteúdo a reprocessar.

## 7. Cuidados de uso

- Não distorcer o lockup.
- Não substituir a logo fornecida pelo SVG provisório.
- Não alterar os valores de cor do kit sem decisão explícita.
- Não utilizar o personagem 3D arquivado na homepage.
- Utilizar topologia 2D semanticamente correta ou espaço editorial; não substituir por mascote genérico.
- Não usar métricas, logos de clientes, depoimentos ou avaliações fictícias presentes nas referências.
- Não apresentar integrações como conectadas sem confirmação.
- Preservar os originais e produzir cópias otimizadas para uso digital.

## 8. Organização dos ativos

Os seis binários recebidos já estão presentes no diretório raiz `assets/`. Os nomes originais foram mantidos para preservar a correspondência com os arquivos de origem.

## 9. Integridade e referência

O [manifesto de ativos](../assets/ASSET-MANIFEST.md) registra caminhos, dimensões, tamanhos e Git blob SHAs dos arquivos confirmados na branch `main`. Os checksums SHA-256 de origem foram mantidos em [SOURCE-CHECKSUMS.sha256.txt](../assets/SOURCE-CHECKSUMS.sha256.txt); eles identificam os arquivos de referência na etapa de recebimento e não devem ser confundidos com os Git blob SHAs.
