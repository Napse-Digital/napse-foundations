# Generation Providers — Zero-cost policy

## 1. Objetivo

Permitir geração de imagens sem criar dependência financeira ou técnica de um único fornecedor.

## 2. Níveis

### Tier 0 — offline (padrão)
- SVG gerado por código;
- HTML/CSS e Canvas 2D;
- diagramas Mermaid/SVG;
- gráficos a partir de dados;
- composição de assets existentes;
- exportação local para PNG/WebP usando ferramentas instaladas.

Não requer GPU, API, cartão ou internet.

### Tier 1 — modelos locais
Usar somente modelos com licença compatível e execução suportada pelo hardware disponível. O computador atual não tem GPU dedicada; portanto, modelos de difusão locais podem ser lentos demais para produção em volume. Não tornar essa rota obrigatória nem recomendar compra de hardware como pré-requisito.

### Tier 2 — serviços remotos gratuitos
Só habilitar depois de validar no momento da integração:
- existência real de cota gratuita;
- necessidade ou não de cartão;
- limite de requisições e resolução;
- política de retenção e privacidade;
- licença comercial dos resultados;
- estabilidade e política de rate limit.

Uma cota gratuita pode mudar ou acabar. O pipeline deve continuar funcionando sem ela.

### Tier 3 — serviços pagos
Desabilitados por padrão. Só podem ser ativados por configuração explícita, com teto de gasto e consentimento humano. Nunca usar fallback pago silencioso.

## 3. Contrato de adaptador

Todo provedor deve implementar:
- `healthcheck()`;
- `estimate_cost(request)`;
- `generate(request)`;
- `get_job(job_id)`, quando assíncrono;
- `cancel(job_id)`, quando suportado;
- metadados de modelo, licença, origem e parâmetros.

## 4. Guardrails obrigatórios

- `ALLOW_PAID_PROVIDERS=false` por padrão.
- `MAX_COST_PER_ASSET=0` por padrão.
- Se custo não puder ser estimado, bloquear chamada remota.
- Não enviar ativos privados ou dados de clientes a serviços externos sem autorização.
- Não fazer scraping de sites ou perfis para contornar autenticação, paywall ou termos.
- Guardar prompt e origem junto ao arquivo final.
- Não assumir que "gratuito" significa livre de restrições comerciais.

## 5. Configuração futura

Variáveis sugeridas para adaptadores:
- `IMAGE_PROVIDER=offline`
- `IMAGE_PROVIDER_API_KEY=`
- `ALLOW_PAID_PROVIDERS=false`
- `MAX_COST_PER_ASSET=0`

Chaves devem ficar em variáveis de ambiente locais ou secrets do deploy, nunca no Git.

## 6. Decisão desta versão

O MVP não chama nenhum serviço externo. A prioridade é ter direção visual, templates, produção vetorial e organização de ativos funcionando hoje, sem custo recorrente.
