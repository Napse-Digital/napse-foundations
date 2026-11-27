# Napse Foundations

Repositório de fundamentos, decisões, referências e artefatos de marca, conteúdo, SEO, UX e design da presença digital institucional da **Napse Digital Solutions**.

O objetivo é manter materiais de referência e especificações criativas organizados, coerentes e rastreáveis — do posicionamento à direção de arte, dos textos aos componentes visuais.

## Objetivo

Construir uma identidade digital consistente para a Napse, com uma homepage que comunique sua atuação em engenharia de IA, agentes inteligentes, automação e integração de sistemas para ampliar a capacidade operacional de empresas.

## Documentos principais

| Arquivo | Responsabilidade |
|---|---|
| [briefing.md](./briefing.md) | Contexto, objetivos, posicionamento, público, oferta e diretrizes gerais. |
| [seo-strategy.md](./seo-strategy.md) | Estratégia de SEO, temas de busca, intenção, estrutura e mensuração. |
| [content/homepage-content.md](./content/homepage-content.md) | Rascunho de conteúdo e copy da homepage. |
| [content/content-architecture.md](./content/content-architecture.md) | Narrativa, seções e hierarquia de informação. |
| [content/metadata.md](./content/metadata.md) | Title, meta description e metadados sociais. |
| [content/voice-and-tone.md](./content/voice-and-tone.md) | Voz e tom de comunicação. |
| [content/claims-register.md](./content/claims-register.md) | Registro do que pode ou não ser afirmado sem evidência. |
| [brand/visual-identity.md](./brand/visual-identity.md) | Fundamentos da identidade visual. |
| [brand/art-direction.md](./brand/art-direction.md) | Direção de arte da homepage. |
| [brand/moodboard.md](./brand/moodboard.md) | Repertório e referências visuais. |
| [design/design.md](./design/design.md) | Fundamentos de interface e sistema visual. |
| [design/ui-kit.md](./design/ui-kit.md) | Componentes, variantes e regras de uso. |
| [design/design-tokens.json](./design/design-tokens.json) | Tokens de cor, tipografia, espaçamento, raios e motion. |
| [ux/sitemap.md](./ux/sitemap.md) | Arquitetura inicial da informação. |
| [ux/interaction-spec.md](./ux/interaction-spec.md) | Comportamento dos elementos interativos. |
| [interfaces/wireframes](./interfaces/wireframes/) | Wireframes estruturais desktop e mobile em SVG. |

## Materiais-fonte

- [Inventário de ativos](./brand/asset-inventory.md) — logotipo, personagem, background e screenshots recebidos.
- [Catálogo de assets](./assets/README.md) — ativos e suas funções.
- [Checksums das fontes](./assets/SOURCE-CHECKSUMS.sha256.txt) — hashes dos arquivos binários originais recebidos.
- [Design Kit v1 — fonte organizada](./design-kit/v1-source/README.md) — arquivos textuais extraídos e preservados.
- [README original do Design Kit](./design-kit/v1-source/README.original.md) — arquivo-fonte original.
- [Prompt visual original](./references/homepage-visual-prompt-original.md) — cópia arquivada do prompt original.
- [Brief criativo adaptado](./references/homepage-prompt-adapted.md) — reinterpretação do prompt conforme o posicionamento e SEO da Napse.
- [Materiais-fonte](./references/source-materials.md) — relação entre arquivos originais e documentos derivados.

## Princípios de trabalho

1. Coerência com o posicionamento e o modelo real da Napse.
2. Procedência clara: distinguir ativos fornecidos, referências, hipóteses e decisões.
3. Fidelidade visual: preservar a paleta, os tokens e os ativos fornecidos; o personagem 3D deve estar presente no hero.
4. Conteúdo verdadeiro: não inventar clientes, métricas, cases, depoimentos, avaliações, integrações ou funcionalidades.
5. SEO útil: otimizar para intenção e relevância comercial, sem repetição artificial.
6. Documentação modular: cada assunto em seu arquivo, com referências cruzadas.
7. Evolução controlada: não antecipar decisões que ainda não foram tomadas.

## Organização atual

```text
napse-foundations/
├── README.md
├── briefing.md
├── seo-strategy.md
├── assets/
│   ├── README.md
│   └── SOURCE-CHECKSUMS.sha256.txt
├── brand/
│   ├── asset-inventory.md
│   ├── visual-identity.md
│   ├── art-direction.md
│   └── moodboard.md
├── content/
│   ├── content-architecture.md
│   ├── homepage-content.md
│   ├── metadata.md
│   ├── seo-keyword-map.md
│   ├── voice-and-tone.md
│   └── claims-register.md
├── design/
│   ├── design.md
│   ├── ui-kit.md
│   ├── design-tokens.json
│   ├── design-system.css
│   ├── tailwind.config.js
│   ├── motion-guidelines.md
│   └── responsive-guidelines.md
├── design-kit/
│   └── v1-source/
│       ├── README.md
│       ├── README.original.md
│       ├── index.html
│       ├── tokens.json
│       ├── design-system.css
│       ├── tailwind.config.js
│       └── assets/
├── references/
│   ├── homepage-visual-prompt-original.md
│   ├── homepage-prompt-adapted.md
│   └── source-materials.md
├── interfaces/
│   └── wireframes/
│       ├── README.md
│       ├── homepage-desktop.svg
│       └── homepage-mobile.svg
└── ux/
    ├── sitemap.md
    ├── interaction-spec.md
    └── wireframes/
        └── homepage-structure.md
```

## Estado do trabalho

- [x] Briefing inicial.
- [x] Estratégia inicial de SEO e mapa semântico por seção.
- [x] Arquitetura de conteúdo e primeira redação da homepage.
- [x] Metadados, voz/tom e registro de claims.
- [x] Inventário de ativos, identidade visual e direção de arte.
- [x] Moodboard documental.
- [x] Design Foundations, UI Kit e tokens.
- [x] Arquivos textuais do Design Kit v1 extraídos e preservados.
- [x] Prompt original arquivado e prompt criativo adaptado.
- [x] Sitemap, interação e wireframe estrutural textual.
- [x] Wireframes estruturais desktop e mobile em SVG.
- [x] Diretrizes de responsividade e motion.
- [x] Checksums dos arquivos binários recebidos.
- [ ] Transferência dos PNGs para o diretório de assets.
- [ ] Pesquisa de palavras-chave com dados de ferramenta.
- [ ] Mockups de alta fidelidade desktop e mobile.
- [ ] Refinamento final do Design System e estados dos componentes.
- [ ] Revisão final de conteúdo, SEO e consistência visual.

## Manutenção

- Consultar o briefing antes de criar novos artefatos.
- Consultar identidade, SEO e arquitetura de conteúdo antes de alterar a homepage.
- Atualizar o README quando novos documentos forem adicionados.
- Preservar materiais originais e registrar a origem de suas derivações.
- Não marcar uma etapa como concluída apenas porque existe um arquivo; o conteúdo precisa estar revisado e coerente.
