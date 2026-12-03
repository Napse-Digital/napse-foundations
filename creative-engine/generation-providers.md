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

## 3. Primeiro provedor remoto recomendado — Cloudflare Workers AI

A primeira integração recomendada é `@cf/black-forest-labs/flux-1-schnell`, via REST API oficial. A documentação oficial informa uma franquia de 10.000 Neurons/dia no plano Workers Free; o limite reinicia diariamente e, no plano Free, chamadas acima do limite falham. No plano Paid, o excedente é cobrado — portanto, **não migrar para Workers Paid para este projeto**.

- Modelo: `@cf/black-forest-labs/flux-1-schnell`.
- Hardware local: não exige GPU; a inferência ocorre na Cloudflare.
- Autenticação: Account ID + API Token com permissão Workers AI.
- Estimativa: aproximadamente 170 imagens 1024×1024/dia a 4 steps, usando a fórmula pública de Neurons. É estimativa, não garantia de throughput.
- O modelo é indicado para imagens conceituais, fundos, cenas e texturas; não confiar nele para tipografia precisa ou texto legível dentro da imagem.
- A franquia é limitada e sujeita às condições atuais do provedor.

Fontes oficiais:
- [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [FLUX.1 schnell model and REST example](https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/)
- [REST API setup](https://developers.cloudflare.com/workers-ai/get-started/rest-api/)

O adaptador `asset-factory/cloudflare_flux.py` exige opt-in explícito e a confirmação local de que o plano é Free. Não faz retries, não troca de provedor e não tenta fallback pago.

## 4. Contrato de adaptador

Todo provedor deve implementar:
- `healthcheck()`;
- `estimate_cost(request)`;
- `generate(request)`;
- `get_job(job_id)`, quando assíncrono;
- `cancel(job_id)`, quando suportado;
- metadados de modelo, licença, origem e parâmetros.

## 5. Guardrails obrigatórios

- `ALLOW_PAID_PROVIDERS=false` por padrão.
- `MAX_COST_PER_ASSET=0` por padrão.
- `NAPSE_ALLOW_REMOTE_IMAGE_GENERATION=true` apenas quando o usuário solicitar geração remota.
- `NAPSE_CLOUDFLARE_PLAN=free` apenas após confirmar o plano Free no painel.
- Se custo não puder ser estimado, bloquear chamada remota.
- Não enviar ativos privados ou dados de clientes a serviços externos sem autorização.
- Não fazer scraping de sites ou perfis para contornar autenticação, paywall ou termos.
- Guardar prompt e origem junto ao arquivo final.
- Não assumir que "gratuito" significa livre de restrições comerciais.

## 6. Configuração futura

Variáveis sugeridas para adaptadores:
- `IMAGE_PROVIDER=offline`
- `IMAGE_PROVIDER_API_KEY=`
- `ALLOW_PAID_PROVIDERS=false`
- `MAX_COST_PER_ASSET=0`

Chaves devem ficar em variáveis de ambiente locais ou secrets do deploy, nunca no Git.

## 7. Decisão desta versão

O MVP não chama nenhum serviço externo. A prioridade é ter direção visual, templates, produção vetorial e organização de ativos funcionando hoje, sem custo recorrente.
