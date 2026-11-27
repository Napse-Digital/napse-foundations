# Napse Foundations

Repositório de fundamentos, decisões, referências e artefatos de marca, conteúdo, SEO, UX e design da presença digital institucional da **Napse Digital Solutions**.

O objetivo é manter materiais de referência e especificações criativas organizados, coerentes e rastreáveis — do posicionamento à direção de arte, dos textos aos componentes visuais.

## Objetivo

Construir uma identidade digital consistente para a Napse, com uma homepage que comunique sua atuação em engenharia de IA, agentes inteligentes, automação e integração de sistemas para ampliar a capacidade operacional de empresas.

## Documentos principais

| Arquivo | Responsabilidade | Estado |
|---|---|---|
| [briefing.md](./briefing.md) | Contexto, objetivos, posicionamento, público, oferta e diretrizes gerais. | Briefing inicial |
| [seo-strategy.md](./seo-strategy.md) | Estratégia de SEO, temas de busca, intenção, estrutura e mensuração. | Estratégia inicial |
| [content/homepage-content.md](./content/homepage-content.md) | Rascunho de conteúdo e copy da homepage. | Primeira versão |
| [content/content-architecture.md](./content/content-architecture.md) | Narrativa, seções e hierarquia de informação. | Proposta |
| [content/metadata.md](./content/metadata.md) | Title, meta description e metadados sociais. | Proposta |
| [brand/visual-identity.md](./brand/visual-identity.md) | Fundamentos da identidade visual. | Consolidado a partir dos materiais recebidos |
| [brand/art-direction.md](./brand/art-direction.md) | Direção de arte para a homepage. | Direção inicial |
| [brand/moodboard.md](./brand/moodboard.md) | Repertório e referências visuais. | Inicial |
| [design/design.md](./design/design.md) | Fundamentos de interface e sistema visual. | Versão inicial |
| [design/ui-kit.md](./design/ui-kit.md) | Componentes, variantes e regras de uso. | Fundação inicial |
| [design/design-tokens.json](./design/design-tokens.json) | Tokens cromáticos, tipográficos, espaçamentos, raios e motion. | Preservados do Design Kit v1 |
| [ux/sitemap.md](./ux/sitemap.md) | Arquitetura inicial da informação. | Proposta |
| [ux/wireframes/homepage-structure.md](./ux/wireframes/homepage-structure.md) | Estrutura textual dos wireframes. | Primeira versão |

## Materiais-fonte e referências

- [Inventário de ativos](./brand/asset-inventory.md) — logotipo, personagem, background e screenshots recebidos.
- [Catálogo de assets](./assets/README.md) — ativos e suas funções.
- [Design Kit v1 — fonte organizada](./design-kit/v1-source/README.md) — arquivos textuais do ZIP recebido.
- [Prompt visual original](./references/homepage-visual-prompt-original.md) — cópia arquivada do prompt original.
- [Brief criativo adaptado](./references/homepage-prompt-adapted.md) — reinterpretação do prompt conforme o posicionamento e o SEO da Napse.
- [Materiais-fonte](./references/source-materials.md) — relação entre os arquivos originais e os documentos derivados.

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
│   └── README.md
├── brand/
│   ├── asset-inventory.md
│   ├── visual-identity.md
│   ├── art-direction.md
│   └── moodboard.md
├── content/
│   ├── content-architecture.md
│   ├── homepage-content.md
│   ├── metadata.md
│   └── seo-keyword-map.md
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
│       ├── tokens.json
│       ├── design-system.css
│       ├── tailwind.config.js
│       └── assets/
├── references/
│   ├── homepage-visual-prompt-original.md
│   ├── homepage-prompt-adapted.md
│   └── source-materials.md
└── ux/
    ├── sitemap.md
    ├── interaction-spec.md
    └── wireframes/
        └── homepage-structure.md
```

## Estado do trabalho

- [x] Briefing inicial.
- [x] Estratégia inicial de SEO.
- [x] Arquitetura de conteúdo e primeira redação da homepage.
- [x] Inventário de ativos, identidade visual e direção de arte.
- [x] Moodboard documental.
- [x] Design Foundations, UI Kit e tokens.
- [x] Arquivos textuais do Design Kit v1 organizados.
- [x] Prompt original arquivado e prompt criativo adaptado.
- [x] Sitemap, interação e wireframe estrutural textual.
- [x] Diretrizes de responsividade e motion.
- [ ] Pesquisa de palavras-chave com dados de ferramenta.
- [ ] Wireframes gráficos.
- [ ] Mockups desktop e mobile.
- [ ] Refinamento final do Design System e estados dos componentes.
- [ ] Transferência dos arquivos binários para o diretório de assets.
- [ ] Revisão final de conteúdo, SEO e consistência visual.

## Manutenção

- Consultar o briefing antes de criar novos artefatos.
- Consultar identidade, SEO e arquitetura de conteúdo antes de alterar a homepage.
- Atualizar o README quando novos documentos forem adicionados.
- Preservar materiais originais e registrar a origem de suas derivações.
- Não marcar uma etapa como concluída apenas porque existe um arquivo; o conteúdo precisa estar revisado e coerente.
