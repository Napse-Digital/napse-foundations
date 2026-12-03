## Quick start

Requer Python 3.10+; não requer GPU, conta em provedor de IA ou chave de API.

```powershell
python creative-engine/asset-factory/generate.py --output creative-engine/assets/generated
```

Gera SVGs editáveis: prancha de paleta, background abstrato e composição social 1080×1350. Abra os SVGs no navegador, Figma, Inkscape ou editor vetorial. O núcleo não faz chamadas de rede.

### Gerar imagem raster por IA (opcional)

O adaptador Cloudflare FLUX.1 schnell está em `asset-factory/cloudflare_flux.py`. Ele exige opt-in, API token e confirmação de plano Workers Free. Consulte [Generation Providers](./generation-providers.md) antes de usar. Não o execute se sua conta estiver no Workers Paid ou se você não tiver confirmado a franquia gratuita.
