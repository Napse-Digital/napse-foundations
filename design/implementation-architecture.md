# Napse Web Design Engineering — Implementation Architecture

## 1. Stack recomendada para landing pages

- Vite: build tool e dev server rápido.
- React: composição de componentes e ciclo de vida de interações.
- TypeScript: contratos de componentes e props.
- Motion for React (`motion/react`): animações de viewport, scroll e estados.
- CSS custom properties: fonte de verdade visual.
- SVG: diagramas e background vetorial.
- shadcn/ui: referência e fonte seletiva de primitivas acessíveis, sem importar tema genérico.

Não adicionar Three.js, React Three Fiber ou WebGL sem uma hipótese visual mensurável que SVG/CSS não atendam.

## 2. Vercel não exige Vite

Vercel suporta projetos Vite e também sites estáticos. Vite é uma escolha de build e desenvolvimento, não um requisito para que animações funcionem nem para publicar na Vercel. A escolha por Vite aqui serve para estruturar a migração incremental para React, imports e bundle previsível.

## 3. Migração incremental

1. Congelar copy e claims.
2. Capturar baseline do HTML atual e extrair todos os textos visíveis.
3. Introduzir Vite sem alterar o markup ou o conteúdo.
4. Adicionar React root apenas para motion e elementos interativos novos, ou migrar section-by-section para componentes.
5. Substituir reveals ad hoc por Motion.
6. Manter menu/FAQ semânticos e operáveis.
7. Migrar markup para componentes React somente em mudanças isoladas e com comparação textual automatizada.
8. Manter CSS tokens e assets oficiais.

## 4. Organização alvo

```
src/
  app/
    App.tsx
    MotionLayer.tsx
  components/
    navigation/
    surfaces/
    buttons/
    diagrams/
    process/
    faq/
  sections/
    HeroSection.tsx
    ContextSection.tsx
    CapabilitiesSection.tsx
    ArchitectureSection.tsx
    ProcessSection.tsx
    ResponsibilitySection.tsx
    FAQSection.tsx
    FinalCTASection.tsx
  styles/
    tokens.css
    global.css
    motion.css
    surfaces.css
    components.css
    sections.css
  diagrams/
    operational-flow.svg
    agent-architecture.svg
    engineering-journey.svg
    responsibility-boundary.svg
  main.tsx
public/
  assets/
```

A organização é uma direção-alvo. Não criar arquivos vazios nem dividir um componente sem necessidade.

## 5. Contratos de implementação

- HTML semântico e acessível.
- Texto/copy é tratado como dado editorial bloqueado.
- Tokens semânticos no CSS; sem hex avulso em componentes.
- CSS por camada: reset/base → tokens → primitives → components → sections → responsive.
- Motion não pode esconder conteúdo se JS falhar.
- reduced motion deve ser tratado na raiz e em componentes.
- SVG deve ter title/desc ou aria-hidden conforme função.
- não animar layout geometry; usar transform/opacity.
- imagens com dimensões declaradas e loading adequado.
- evitar preloads não críticos.

## 6. Vercel

Configuração Vite estática típica:
- build command: `npm run build`;
- output directory: `dist`;
- framework preset: Vite;
- preview deployments por branch/PR quando integração Git estiver habilitada.

Não adicionar funções serverless ou SSR se a homepage não precisar.

## 7. Gates de qualidade

- lint/typecheck/build;
- validação de links e anchors;
- comparação de copy (normalização whitespace/pontuação permitida somente para extração; nenhuma alteração real);
- screenshot 1440×900, 1024×768, 768×1024, 390×844;
- inspeção de continuidade do background;
- teste reduced motion;
- teste menu/FAQ teclado;
- auditoria de contraste em gradientes renderizados;
- bundle report e Core Web Vitals quando houver preview.

## 8. Definition of Done

O build compila, copy é idêntica, as animações são percebidas mas discretas, o fundo não apresenta seams, as superfícies seguem tokens, e todos os breakpoints são verificados em navegador real.
