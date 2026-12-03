# Creative Pipeline — Napse

## 1. Fluxo
1. **Intake:** registrar objetivo, canal, formato, público, mensagem e prazo.
2. **Contexto:** consultar briefing, identidade, tokens, conteúdo e claims.
3. **Tese:** reduzir a peça a uma ideia principal verificável.
4. **Direção:** selecionar gramática visual e composição.
5. **Produção:** criar SVG/Canvas, composição com assets ou imagem generativa.
6. **Pós-produção:** inserir tipografia, marca, diagramas e crop em ferramentas determinísticas.
7. **QA:** checar identidade, legibilidade, contraste, proporção, claims e origem.
8. **Aprovação:** marcar draft, review ou approved; não publicar automaticamente.
9. **Versionamento:** salvar artefato, parâmetros, fontes e status.

## 2. Estados de ativo
- brief — pedido ainda incompleto.
- draft — primeira composição.
- review — aguardando revisão.
- approved — aprovado para o uso especificado.
- published — publicado em canal registrado.
- archived — substituído ou fora de uso.

A existência de um arquivo não significa aprovação.

## 3. QA obrigatório
### Marca
Paleta oficial e tipografia corretas; logo e personagem apenas a partir dos originais; sem estética genérica ou cores proibidas.

### Mensagem
Uma ideia principal; headline específica; copy fiel ao posicionamento; claims comprovados e exemplos identificados.

### Visual
Contraste suficiente; margens e grid consistentes; hierarquia clara em tamanho real; sem texto cortado, distorção ou elementos decorativos inúteis.

### Técnica
Formato e dimensão corretos; SVG válido ou PNG exportado; nome de arquivo e metadados; fonte e licença dos assets externos registradas.

## 4. Convenção de nomes
YYYY-MM-DD_canal_campanha_formato_conceito_vNN_status.ext

Exemplo: 2026-12-03_instagram_brand-post_4x5_operational-intelligence_v01_draft.svg

## 5. Registro de ativo
Campos mínimos: id, filename, campaign/series, channel, format/dimensions, concept, source files, generation method, prompt/config, model/provider, license/source, status, created_at, approved_at, published_url.

## 6. Regra econômica
O modo padrão é zero_spend. Sem API key, o estúdio continua funcionando. Provedor externo desativado por padrão. Orçamento limitado no servidor, não no cliente. Sem limite verificável, não executar geração paga. Falha do provedor não dispara retries automáticos que possam gerar cobrança. Exibir custo estimado antes da chamada, quando disponível. Não armazenar chaves no Git, browser, HTML ou logs.

## 7. Lotes
Lotes devem compartilhar campanha e tese, paleta, tipografia, gramática visual, regras de conteúdo e parâmetros de saída. Variar apenas uma ou duas dimensões por experimento. Gerar muitas imagens incoerentes não é produtividade; é ruído.
