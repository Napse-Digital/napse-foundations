# Inventário de ativos de marca — Napse

> **Escopo:** materiais visuais recebidos para orientar a presença digital institucional.  
> **Status:** inventário inicial; a seleção dos arquivos finais de produção será feita durante a preparação dos assets.

## 1. Objetivo

Registrar os ativos visuais disponibilizados para o projeto, identificar sua função e preservar a distinção entre arquivos de marca, elementos gráficos, peças de referência e itens reconstruídos no design kit.

Este inventário não substitui o manual de identidade. Ele serve como registro de origem e ponto de partida para organizar os arquivos utilizados no projeto.

## 2. Ativos fornecidos

### 2.1. Logotipo e assinatura

| Arquivo recebido | Formato e dimensões | Características observadas | Uso indicado |
|---|---|---|---|
| `image(7).png` | PNG, 2048 × 682, RGBA com transparência | Lockup horizontal com símbolo verde, wordmark “napse” branco e assinatura “DIGITAL SOLUTIONS”. | Versão preferencial entre os arquivos recebidos para aplicação sobre fundos escuros, sujeita à validação de resolução e acabamento. |
| `c3515b6b-178b-4956-8c9c-cc7bce3b9399.png` | PNG, 2048 × 682, RGBA sem transparência efetiva | Lockup horizontal visualmente semelhante, com fundo preto opaco. | Referência visual; não utilizar diretamente sobre fundos variáveis sem tratamento do fundo. |

**Observação:** os arquivos são exports raster. Não foi identificado, entre os materiais recebidos, um arquivo vetorial oficial do lockup completo. O SVG do símbolo presente no design kit é explicitamente descrito pelo próprio pacote como reconstrução provisória.

### 2.2. Elementos visuais

| Arquivo recebido | Formato e dimensões | Função |
|---|---|---|
| `Ondas futurísticas em tons de verde.png` | PNG, 1672 × 941 | Background abstrato escuro com ondas luminosas esmeralda/menta, padrões geométricos e textura pontilhada. |
| `image(6).png` | PNG, 1024 × 1536, RGBA com transparência parcial | Personagem 3D humanoide com crânio translúcido, cérebro luminoso e jaqueta técnica branca com marca Napse. |
| `cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png` | PNG, 1672 × 941 | Referência horizontal do hero/site, mostrando composição, escala do personagem e relação entre texto e imagem. |
| `2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png` | PNG, 941 × 1672 | Referência vertical da homepage completa, do header ao footer. |

As duas últimas imagens são referências de interface e composição. Não devem ser tratadas como assets finais nem como fonte definitiva de textos, funcionalidades, provas sociais ou ofertas.

### 2.3. Design kit

Arquivo recebido: `napse-design-kit-v1.zip`.

Conteúdo identificado:

| Arquivo no ZIP | Função |
|---|---|
| `README.md` | Descrição, direção visual e limitações declaradas pelo pacote. |
| `tokens.json` | Paleta, tipografia, espaçamento, raios, sombras e motion tokens. |
| `design-system.css` | Variáveis CSS e estilos básicos de componentes. |
| `tailwind.config.js` | Extensão de tema para Tailwind CSS. |
| `index.html` | Prévia navegável do design kit. |
| `assets/napse-mark.svg` | Símbolo de três lóbulos reconstruído; provisório. |
| `assets/napse-ai-entity.png` | Personagem 3D em raster. |

O próprio README do pacote informa que as cores são aproximações reconstruídas a partir da referência e que o SVG do símbolo é provisório. Esses avisos devem acompanhar o kit enquanto não houver confirmação por documentação oficial da marca.

## 3. Hierarquia de uso dos materiais

1. **Arquivos de marca fornecidos:** referência prioritária para o uso do nome, símbolo e assinatura.
2. **Background e personagem fornecidos:** ativos visuais de campanha/site que devem ser aplicados com direção de arte consistente.
3. **Design kit v1:** base prática de tokens e componentes, ainda sujeita a validação.
4. **Screenshots e prompt de landing page:** referências de composição, hierarquia e possibilidades; não são especificações finais de conteúdo ou produto.

## 4. Cuidados de uso

- Não redesenhar ou distorcer o símbolo para caber em layouts.
- Não alterar proporções do lockup.
- Não aplicar a versão raster com fundo preto em superfícies claras.
- Não presumir que o SVG provisório seja o vetor oficial.
- Não usar logos de terceiros, indicadores de conexão ou marcas de integração como prova de integrações já realizadas.
- Não reutilizar métricas, depoimentos, avaliações ou logos de clientes presentes na referência.
- Não transformar a ilustração 3D em mascote recorrente por padrão; seu uso deverá ser deliberado e contextual.
- Preservar versões originais e trabalhar com cópias otimizadas para produção.

## 5. Organização recomendada dos arquivos finais

Quando os assets forem adicionados ao repositório, padronizar nomes e separar originais de exports otimizados. Estrutura sugerida:

```text
brand/
└── assets/
    ├── logo/
    │   ├── napse-lockup-light.png
    │   ├── napse-symbol.svg
    │   └── source/
    ├── backgrounds/
    │   ├── emerald-waves-source.png
    │   └── optimized/
    ├── 3d/
    │   ├── napse-ai-entity-source.png
    │   └── optimized/
    └── references/
        ├── homepage-hero-reference.png
        └── homepage-fullpage-reference.png
```

A estrutura acima é uma recomendação de organização. Os arquivos binários originais ainda devem ser adicionados ao repositório em uma etapa de gestão de assets; este documento registra os materiais recebidos e analisados nesta conversa.

## 6. Próxima utilização

Este inventário alimenta:

- `visual-identity.md`: princípios e elementos reconhecidos da identidade;
- `art-direction.md`: regras de aplicação visual na homepage;
- `design/design.md`: tradução da identidade em interface;
- `content/homepage-content.md`: relação entre composição visual e hierarquia de conteúdo.

