# Napse Foundations

Vault de fundamentos, decisões, referências e artefatos da **Napse Digital Solutions**. O repositório reúne duas frentes relacionadas, mas distintas: fundamentos da presença institucional e estratégia/engenharia operacional da empresa.

O objetivo é manter decisões, especificações e evidências organizadas, coerentes e rastreáveis — do posicionamento à direção de arte e da tese comercial à operação de capacidades empresariais.

## Objetivo

Construir uma identidade digital consistente para a Napse, com uma homepage que comunique sua atuação em engenharia de IA, agentes inteligentes, automação e integração de sistemas para ampliar a capacidade operacional de empresas.

## Áreas do vault

| Área | Responsabilidade | Índice |
|---|---|---|
| Estratégia operacional | Modelo de negócio, mercado, capacidades, validação comercial, distribuição, economia e prontidão operacional | [strategy/README.md](./strategy/README.md) |
| Marca e presença institucional | Briefing, posicionamento público, conteúdo, SEO, identidade, UX e design | Documentos abaixo |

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
| [brand/asset-assessment.md](./brand/asset-assessment.md) | Avaliação conjunta dos ativos e plano de aplicação. |
| [brand/moodboard.md](./brand/moodboard.md) | Repertório e referências visuais. |
| [design/design.md](./design/design.md) | Fundamentos de interface e sistema visual. |
| [design/ui-kit.md](./design/ui-kit.md) | Componentes, variantes e regras de uso. |
| [design/design-tokens.json](./design/design-tokens.json) | Tokens de cor, tipografia, espaçamento, raios e motion. |
| [design/contrast-audit.md](./design/contrast-audit.md) | Auditoria inicial de contraste e regras de aplicação dos tokens. |
| [design/creative-engineering-spec.md](./design/creative-engineering-spec.md) | Especificação normativa consolidada para a próxima geração visual. |
| [design/background-continuity-system.md](./design/background-continuity-system.md) | Regeneração e continuidade do background global. |
| [design/button-color-matrix.md](./design/button-color-matrix.md) | Variantes e cores semânticas de botões por superfície. |
| [design/visual-qa-checklist.md](./design/visual-qa-checklist.md) | Gate de qualidade visual, responsividade e acessibilidade. |
| [design/mockup-rationale.md](./design/mockup-rationale.md) | Racional atualizado; mockups anteriores supersedidos. |
| [references/agent-skills-stack.md](./references/agent-skills-stack.md) | Skills de design/frontend, motion, 3D, accessibility e QA pesquisadas em inglês. |
| [references/landing-page-handoff.md](./references/landing-page-handoff.md) | Requisitos de implementação para o repositório landing-page. |
| [ux/sitemap.md](./ux/sitemap.md) | Arquitetura inicial da informação. |
| [ux/interaction-spec.md](./ux/interaction-spec.md) | Comportamento dos elementos interativos. |
| [interfaces/background](./interfaces/background/) | Estudos de background contínuo em SVG, por viewport. |
| [interfaces/wireframes](./interfaces/wireframes/) | Wireframes estruturais desktop e mobile em SVG. |
| [interfaces/mockups](./interfaces/mockups/) | Mockups de alta fidelidade desktop e mobile em SVG. |

## Engenharia e governança

- [Status da migração Notion → GitHub](./docs/operations/notion-github-migration-status-2026-12-03.md) — inventário de evidências, bloqueios e critérios de conclusão.

- [Política de versionamento trunk-only](./docs/engineering/TRUNK-ONLY-VERSION-CONTROL.md) — padrão obrigatório de commits diretos no trunk, validação local, CI, releases e segurança.

## Napse Core — Client Experience Engineering

- [Client Experience Engineering](./client-experience-engine/README.md) — capacidade de intake, briefing, direção específica do cliente, pipeline de entrega e gates de qualidade. Foundation v0.1; não implica implementação ou validação comercial.

## Creative Engine

- [NAPSE Creative Engine](./creative-engine/README.md) — direção visual operacional, design system, produção social e gerador offline de ativos SVG.
- [Napse Creative Studio](./creative-studio/README.md) — aplicação privada para geração de imagens, biblioteca local e exportação de formatos sociais.

## Materiais-fonte

- [Inventário de ativos](./brand/asset-inventory.md) — logotipo, personagem, background e screenshots recebidos.
- [Catálogo de assets](./assets/README.md) — ativos e suas funções.
- [Manifesto de ativos](./assets/ASSET-MANIFEST.md) — caminhos, tamanhos e identificadores GitHub dos seis PNGs presentes.
- [Checksums das fontes](./assets/SOURCE-CHECKSUMS.sha256.txt) — hashes SHA-256 calculados no recebimento original.
- [Design Kit v1 — fonte organizada](./design-kit/v1-source/README.md) — arquivos textuais extraídos e preservados.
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
├── brand/
├── content/
├── design/
├── client-experience-engine/
├── design-kit/
├── references/
├── strategy/                 # estratégia comercial e operacional
│   ├── capabilities/
│   └── README.md
├── interfaces/
│   ├── wireframes/
│   └── mockups/
├── creative-engine/
│   ├── asset-factory/
│   └── prompt-library/
├── creative-studio/
│   ├── app/
│   └── lib/
└── ux/
```

## Estado do trabalho

- [x] Briefing, posicionamento e modelo de oferta.
- [x] Índice do vault ampliado para incluir estratégia operacional e capacidades empresariais.
- [x] Estratégia inicial de SEO e mapa semântico por seção.
- [x] Arquitetura de conteúdo e copy v2 proposta para revisão.
- [x] Metadados, voz/tom e registro de claims.
- [x] Inventário de ativos, identidade visual e direção de arte.
- [x] Avaliação estrutural e inspeção visual dos ativos originais, com pranchas PNG de revisão desktop/mobile.
- [x] Moodboard documental.
- [x] Design Foundations, UI Kit, tokens, matriz de botões e auditoria inicial de contraste.
- [x] Especificação criativa consolidada e sistema de continuidade do background.
- [x] Estudos vetoriais autossuficientes do campo atmosférico desktop/tablet/mobile (v0.1; aguardam integração e aprovação).
- [x] Skill stack de design/frontend pesquisada em inglês e documentada.
- [x] Arquivos textuais do Design Kit v1 extraídos e preservados.
- [x] Seis ativos PNG adicionados e verificados no GitHub.
- [x] Prompt original arquivado e prompt criativo adaptado.
- [x] Sitemap, interação e wireframe estrutural.
- [x] Wireframes estruturais desktop e mobile em SVG.
- [x] Primeira geração de mockups desktop/mobile arquivada como referência histórica (não aprovada).
- [ ] Aprovar e refinar o background SVG v0.1 após integração com personagem, copy e mockups (Three.js/GLSL somente se justificado).
- [ ] Novos mockups e renderizações completas nos quatro viewports (1440, 1024, 768, 390).
- [x] Destino do CTA principal confirmado: WhatsApp — https://wa.me/5518991657817.
- [ ] Fechar revisão editorial da copy v2, metadados/SEO e claims.
- [ ] Auditoria WCAG e visual no background efetivamente renderizado.
- [ ] Aprovação final dos ativos e handoff antes de iniciar a implementação em landing-page.

## Fonte de verdade e manutenção

- Decisões estratégicas e operacionais vivem em strategy/; não duplicar esses documentos em notas paralelas.
- O índice de estratégia define a ordem de leitura e aponta para os documentos canônicos.
- O plano de continuidade define a sequência executiva; a Issue #2 acompanha o estado das tarefas.
- O briefing institucional e o registro de claims continuam sendo a referência para comunicação pública. Não atualizar homepage ou promessas públicas apenas porque a tese interna foi documentada.

## Manutenção

- Consultar o briefing antes de criar novos artefatos.
- Consultar identidade, SEO e arquitetura de conteúdo antes de alterar a homepage.
- Atualizar o README quando novos documentos forem adicionados.
- Preservar materiais originais e registrar a origem de suas derivações.
- Não marcar uma etapa como concluída apenas porque existe um arquivo; o conteúdo precisa estar revisado e coerente.
