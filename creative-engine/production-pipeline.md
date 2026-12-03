# Creative Production Pipeline

## Fluxo

`Brief → Mensagem → Família visual → Direção de arte → Template → Geração → Curadoria → QA → Exportação → Biblioteca`

### 1. Brief
Registrar objetivo, público, canal, formato, mensagem principal, CTA e evidências necessárias.

### 2. Mensagem
Uma peça = uma ideia principal. Separar afirmação, explicação e prova. Não pedir à imagem que carregue texto longo.

### 3. Família visual
Selecionar FIELD, SYSTEM, ENGINEERING, CAPABILITY, EVIDENCE, HUMAN ou SIGNAL.

### 4. Direção de arte
Definir sujeito visual, composição, luz, materiais, densidade, enquadramento e restrições.

### 5. Template
Usar dimensões, grid, tokens e margens seguras do canal.

### 6. Geração
Começar pelo caminho offline: SVG, CSS, HTML, gráficos e diagramas. Quando houver geração raster externa, usar adaptador explicitamente configurado e custo verificado.

### 7. Curadoria
Gerar variações com diferenças controladas. Não publicar todas as variações automaticamente.

### 8. QA
Checar identidade, legibilidade, proporção, consistência, claims, contraste, licença e origem.

### 9. Exportação
Manter fonte editável (SVG/HTML) e export final (PNG/WebP/PDF) quando aplicável.

### 10. Biblioteca
Salvar arquivo, prompt/brief, família, data, versão, origem e status de aprovação.

## Estados do ativo

- `draft`: gerado, não revisado.
- `review`: aguardando curadoria.
- `approved`: aprovado para uso.
- `published`: publicado.
- `rejected`: descartado com motivo.

## Metadados mínimos

```yaml
id: napse-YYYYMMDD-001
family: SYSTEM
channel: instagram
format: 1080x1350
message: "Uma ideia por peça"
source: generated-svg | local-model | external-provider | supplied-reference
prompt_or_brief: path/to/brief.md
status: draft
license: original | provider-terms-reviewed | unknown
```

## Regra de publicação

Nenhum ativo gerado automaticamente passa direto para `approved` ou `published`. A curadoria humana é um gate obrigatório.
