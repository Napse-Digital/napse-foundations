# Design Engineering Research — Napse

> Pesquisa consultada em 2026-12-03. Stars são snapshots aproximados e variam ao longo do tempo.
> O critério de popularidade não substitui avaliação técnica, licença, manutenção ou adequação à marca.

## 1. Repositórios de referência

| Projeto | Stars observadas | Papel na biblioteca | Decisão |
|---|---:|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | 127k+ | arquitetura de componentes, composição, acessibilidade, tokens e ownership | adotar princípios e componentes seletivos |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 110k+ | base de pesquisa de estilos, paletas, tipografia, UX, motion e stacks | usar como skill de pesquisa/auditoria |
| [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) | 104k+ | coleção de especificações de design de marcas e sistemas visuais | usar como fonte de padrões e estrutura documental |
| [React Bits](https://github.com/DavidHDev/react-bits) | 53k+ | componentes React animados e efeitos | consultar seletivamente; evitar efeitos genéricos |
| [Motion](https://github.com/motiondivision/motion) | 36k+ | motor de animação para React e web | biblioteca principal de motion |
| [Magic UI](https://github.com/magicuidesign/magicui) | 24k+ | catálogo de componentes animados para marketing | referência de padrões, não importar como identidade |

Stars consultadas em resultados públicos de GitHub e índices atualizados; números arredondados. Nem todos os projetos são especificamente landing page builders: os mais populares fornecem infraestrutura de design engineering reutilizável.

## 2. Skills lidas do UI UX Pro Max

Revisadas as sete skills principais do repositório:
- banner-design;
- brand;
- design-system;
- design;
- slides;
- ui-styling;
- ui-ux-pro-max.

A aplicação para Napse prioriza brand consistency, token layers, component contracts, visual hierarchy, responsive behavior, interaction, accessibility e motion. Workflows de logo generation, social banner, slides e CIP não são aplicados à homepage porque não correspondem ao entregável.

## 3. Técnicas aplicáveis

### Design system
- tokens em três camadas: primitive → semantic → component;
- documentação de variantes e estados;
- componentes composáveis e copy-owned;
- validação de uso de tokens.

### UX e acessibilidade
- contraste 4.5:1 para texto normal;
- foco visível e ordem de teclado;
- alvos de toque 44×44px;
- reduced motion;
- conteúdo principal com body 16px no mobile;
- evitar overflow horizontal e CLS.

### Motion
- separar scroll-triggered de scroll-linked;
- animar transform/opacity;
- stagger 30–50ms;
- easing coerente e saída mais rápida;
- animações interrompíveis;
- não bloquear input;
- desligar parallax/loops para reduced motion.

### Frontend
- componentes pequenos e focados;
- composição em vez de hierarquias rígidas;
- TypeScript para contratos;
- testar comportamento do usuário;
- medir performance antes de otimizar;
- lazy-load de elementos pesados abaixo da dobra.

## 4. Limites de adoção

- não copiar visual genérico do shadcn/ui;
- não instalar efeitos de React Bits sem justificar função e custo;
- não usar 3D porque é popular;
- não adotar paleta automática de SaaS que conflite com Napse;
- não alterar os tokens-base oficiais;
- não importar claims ou conteúdo de referências externas;
- verificar licenças antes de redistribuir componentes.
