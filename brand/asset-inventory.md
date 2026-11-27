# Inventário de ativos — Napse

> **Escopo:** materiais de marca e referências visuais recebidos para o projeto institucional.  
> **Status:** inventário dos materiais disponíveis nesta etapa.

## 1. Objetivo

Registrar os arquivos recebidos, sua finalidade e as regras básicas de utilização. Este documento diferencia ativos visuais que devem compor a homepage, arquivos de marca fornecidos e referências de layout.

## 2. Ativos de marca fornecidos

### 2.1. Logotipo Napse

| Arquivo recebido | Formato / dimensões | Tamanho | Descrição | Utilização |
|---|---|---:|---|---|
| `image(7).png` | PNG, 2048 × 682, RGBA | 711,567 bytes | Lockup horizontal com símbolo verde, wordmark “napse” branco e assinatura “DIGITAL SOLUTIONS”, exportado com transparência. | Versão principal entre os materiais recebidos para fundos escuros. |
| `c3515b6b-178b-4956-8c9c-cc7bce3b9399.png` | PNG, 2048 × 682 | 1,293,140 bytes | Lockup horizontal visualmente equivalente, em composição com fundo preto. | Referência/alternativa para fundos escuros; não usar sobre fundos variáveis sem recorte adequado. |

O logotipo fornecido deve ser utilizado na homepage. Não substituir sua assinatura, proporção ou desenho pelo símbolo reconstruído que acompanha o Design Kit v1.

Ainda não foi recebido um arquivo vetorial oficial do lockup completo. Os PNGs fornecidos são os arquivos de referência válidos para esta etapa.

## 3. Ativos visuais principais

### 3.1. Personagem 3D — ativo obrigatório do hero

| Arquivo recebido | Formato / dimensões | Tamanho | Descrição | Utilização |
|---|---|---:|---|---|
| `image(6).png` | PNG, 1024 × 1536, RGBA | 3,278,903 bytes | Personagem humanoide com crânio translúcido, cérebro luminoso esmeralda/menta, estrutura mecânica e jaqueta técnica branca com marca Napse. | **Deve ser utilizado como elemento visual principal do hero da homepage.** |

O personagem não é uma sugestão opcional nem um placeholder. É o elemento visual protagonista definido para o hero. Seu recorte, escala, posicionamento e tratamento responsivo deverão ser definidos nos wireframes e mockups, preservando sua aparência.

### 3.2. Background de ondas

| Arquivo recebido | Formato / dimensões | Tamanho | Descrição | Utilização |
|---|---|---:|---|---|
| `Ondas futurísticas em tons de verde.png` | PNG, 1672 × 941 | 2,178,292 bytes | Fundo escuro com ondas luminosas em verdes, iluminação menta e padrões geométricos discretos. | Background principal do hero e possível recurso de transição/painéis escuros. |

As cores, gradientes e atmosfera deste asset devem ser mantidos. Crop e posição poderão ser adaptados por breakpoint.

## 4. Referências de interface

| Arquivo recebido | Formato / dimensões | Tamanho | Descrição | Tratamento |
|---|---|---:|---|---|
| `cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png` | PNG, 1672 × 941 | 2,716,979 bytes | Screenshot de referência do hero e header. | Referência de composição e hierarquia, não de copy definitiva. |
| `2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png` | PNG, 941 × 1672 | 2,540,872 bytes | Screenshot vertical de uma homepage completa. | Referência de ritmo, seções e organização geral. |

Esses screenshots não são fontes definitivas de informações comerciais. Textos, métricas, logos, depoimentos, preços e estados de integração presentes neles devem ser revisados ou removidos conforme os documentos de conteúdo.

## 5. Design Kit v1 recebido

Arquivo: `napse-design-kit-v1.zip` — 2,847,007 bytes.

Conteúdo do ZIP:
- `README.md`;
- `index.html`;
- `tokens.json`;
- `design-system.css`;
- `tailwind.config.js`;
- `assets/napse-mark.svg`;
- `assets/napse-ai-entity.png`.

Os arquivos textuais do ZIP foram extraídos e preservados em [design-kit/v1-source](../design-kit/v1-source/README.md). Seus arquivos originais podem ser conferidos por hash. A ilustração PNG do personagem está registrada neste inventário, mas a cópia binária ainda não foi carregada no GitHub.

### Tratamento do conteúdo do kit

- **Cores:** preservar os valores fornecidos.
- **Tipografia:** preservar Manrope para títulos e Inter para corpo/interface.
- **Espaçamento, raios, sombras e motion:** manter como base do sistema de design.
- **CSS, tokens e Tailwind:** preservar os arquivos-fonte originais e manter documentação de trabalho em `design/`.
- **Personagem 3D:** preservar e utilizar no hero.
- **SVG `napse-mark.svg`:** reconstrução provisória; arquivar como referência do kit, mas não usar como logotipo oficial da Napse.

## 6. Hierarquia de fontes visuais

1. Logotipo e elementos de marca fornecidos pelo responsável do projeto.
2. Personagem 3D e background de ondas fornecidos: ativos que devem compor a direção visual da homepage.
3. Design Kit v1: referência de tokens e componentes a preservar.
4. Screenshots e prompt original: referências de composição e conteúdo a reprocessar.

## 7. Cuidados de uso

- Não distorcer o lockup.
- Não substituir a logo fornecida pelo SVG provisório.
- Não alterar os valores de cor do kit sem decisão explícita.
- Não substituir o personagem por um robô genérico.
- Não omitir o personagem do hero.
- Não usar métricas, logos de clientes, depoimentos ou avaliações fictícias presentes nas referências.
- Não apresentar integrações como conectadas sem confirmação.
- Preservar os originais e produzir cópias otimizadas para uso digital.

## 8. Organização dos ativos

Estrutura recomendada para o conjunto de materiais:

```text
assets/
├── logo/
│   ├── napse-lockup-transparent.png
│   └── napse-lockup-dark-background.png
├── backgrounds/
│   └── emerald-waves.png
├── 3d/
│   └── napse-ai-entity.png
└── references/
    ├── homepage-hero-reference.png
    └── homepage-fullpage-reference.png
```

## 9. Integridade e transferência

Os hashes SHA-256 e os tamanhos em bytes dos arquivos originais estão registrados em [assets/SOURCE-CHECKSUMS.sha256.txt](../assets/SOURCE-CHECKSUMS.sha256.txt).

Os arquivos PNG foram recebidos, inspecionados e identificados, mas ainda não foram adicionados como blobs binários ao repositório: a integração GitHub disponível nesta sessão permite gravar arquivos textuais UTF-8, mas não oferece uma operação de upload binário. O registro de hashes preserva uma referência verificável para a transferência posterior, sem substituir os originais por versões reconstruídas.
