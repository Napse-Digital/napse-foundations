# Napse Creative Engine

## Quick start

Requer Python 3.10+; não requer GPU, conta em provedor de IA ou chave de API.

```powershell
python creative-engine/asset-factory/generate.py --output creative-engine/assets/generated
```

Gera SVGs editáveis: prancha de paleta, background abstrato e composição social 1080×1350. Abra os SVGs no navegador, Figma, Inkscape ou editor vetorial. O núcleo não faz chamadas de rede.

Os artefatos gerados e suas regras de uso estão catalogados em [Offline batch 01](./assets/generated/README.md).

## Gerar lote inicial de imagens raster

Depois de configurar o adaptador Cloudflare, execute:

```powershell
python creative-engine/asset-factory/generate_batch.py --limit 10
```

A sequência de dez prompts está em [first-week-prompts.json](./prompt-library/first-week-prompts.json). O lote é sequencial, não faz retries e para no primeiro erro.

## Gerar imagem raster por IA (opcional)

O adaptador Cloudflare FLUX.1 schnell está em `asset-factory/cloudflare_flux.py`. Ele exige opt-in, API token e confirmação de plano Workers Free. Consulte [Generation Providers](./generation-providers.md) antes de usar. Não o execute se sua conta estiver no Workers Paid ou se você não tiver confirmado a franquia gratuita.

## Regras

- Offline/SVG é o caminho padrão e deve continuar funcional sem serviço externo.
- Geração remota é opcional; nunca habilitar fallback pago.
- Não enviar dados privados ou de clientes sem autorização.
- Revisão humana obrigatória antes de publicar qualquer peça gerada.
