# Napse Creative Engine

> Sistema interno de direção visual, engenharia criativa e produção de ativos da Napse.

Status: foundation v0.1 — primeira entrega funcional, sem dependência de API paga.
Fonte de verdade: este diretório + documentos normativos em ../brand e ../design.

## Objetivo
Transformar a identidade da Napse em um sistema repetível de produção: direção visual central, tokens versionados, regras de composição, templates programáticos, pipeline de ativos e adaptadores opcionais de geração por IA.

A ferramenta continua útil quando nenhuma API de imagem estiver configurada.

## Começar agora
1. Abra studio/index.html diretamente no navegador.
2. Escolha formato, composição e conteúdo.
3. Gere a prévia.
4. Exporte SVG ou PNG.
5. Registre e aprove os arquivos antes de publicar.

Não é necessário instalar dependências, criar conta, informar cartão ou configurar chave de API.

## Estrutura
- brand-system.md — tese visual, princípios, direção de arte e regras de marca.
- content-system.md — gramática editorial para posts e séries.
- creative-pipeline.md — fluxo de produção e controle de qualidade.
- provider-contract.md — contrato para modelos locais ou provedores externos.
- design-tokens.json — tokens consumidos pela ferramenta e futuras interfaces.
- studio/index.html — estúdio estático funcional para gerar peças SVG/PNG.
- studio/README.md — instruções e limitações do estúdio.

## Modos de produção
### Determinístico — custo zero
Composição tipográfica, geometrias, diagramas, padrões, gradientes e variações via SVG/Canvas. Modo padrão, sem chamadas externas.

### Assistido por IA — opcional
Um backend pode receber briefing e gerar imagens por provedor configurado. Chaves nunca são expostas no navegador. Cada provedor exige limite explícito de gasto e modo desativado por padrão.

### Local — opcional
Ollama pode apoiar pesquisa, síntese, copy e prompts. Geração local de imagem só deve ser adicionada após benchmark real de memória, velocidade e qualidade.

## Regras invioláveis
- Não alterar tokens oficiais sem decisão registrada.
- Não substituir logo ou personagem 3D oficial por versões inventadas.
- Não inventar clientes, métricas, depoimentos, certificações ou integrações.
- Não usar estética genérica de IA: cérebro/circuito aleatório, robô stock, neon roxo ou gradiente violeta.
- Não confundir composição conceitual com captura de produto real.
- Toda peça aprovada precisa ter finalidade, formato, origem, configuração e status.
- Zero spend é o padrão; qualquer uso pago precisa ser opt-in e limitado.

## Relação com as foundations
A identidade aprovada permanece em ../brand/visual-identity.md, ../brand/art-direction.md e ../design/creative-engineering-spec.md. Este sistema operacionaliza esses fundamentos; não os substitui.

## Próximas etapas
- [x] Consolidar regras visuais e tokens existentes.
- [x] Criar estúdio local sem dependências.
- [x] Exportar SVG e PNG.
- [x] Criar gramática editorial e pipeline.
- [ ] Adicionar presets de diagramas operacionais e carrosséis.
- [ ] Implementar exportação de lote em ZIP.
- [ ] Integrar armazenamento/versionamento de assets.
- [ ] Adicionar adaptador server-side com limite de gasto.
- [ ] Criar avaliação visual automatizada e checklist humano.


## Primeiro pacote editorial

- [Launch Week — seis peças editoriais](./outputs/launch-week/README.md)
- [Estúdio de composição](./studio/index.html)
