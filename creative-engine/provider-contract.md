# Image Provider Contract

## Objetivo
Definir uma fronteira substituível para qualquer serviço de geração de imagem. O core não deve depender de fornecedor, SDK proprietário ou plano pago.

## Interface conceitual
Um adaptador recebe prompt, negative_prompt, width, height, seed, quality, reference_assets, budget_policy e idempotency_key.

E retorna provider, model, request_id, asset_url ou bytes, width, height, seed, estimated_cost, usage, created_at e license/terms_reference quando informado pelo provedor.

## Regras de implementação
1. A chave de API existe somente em variável de ambiente server-side.
2. O navegador chama um endpoint próprio, nunca o provedor diretamente.
3. O endpoint valida tamanho, formato, rate limit e política de orçamento.
4. O modo zero_spend bloqueia qualquer provedor pago.
5. Nenhum fallback pode trocar silenciosamente para um serviço pago.
6. Erros de timeout não disparam retries automáticos sem idempotência.
7. Registrar provedor/modelo e termos aplicáveis por ativo.
8. Não enviar dados de clientes ou material confidencial a provedores sem autorização.

## Adaptadores possíveis
- Local: ComfyUI ou outro runtime local, somente após benchmark.
- Hosted free tier: apenas quando a cota gratuita e os termos estiverem confirmados.
- Paid API: opt-in explícito, orçamento configurado e desligado por padrão.

Não assumir que um free tier é permanente, ilimitado ou adequado a uso comercial. Verificar limites e licenças na data de integração.

## Estado da primeira versão
Nenhum provedor externo está conectado. O estúdio usa SVG/Canvas no navegador e permanece funcional offline.
