# Offline Asset Factory

Gerador determinístico de assets vetoriais. Não usa API, não baixa modelos e não exige GPU.

```powershell
python creative-engine/asset-factory/generate.py --output creative-engine/assets/generated
```

Arquivos:
- `napse-palette-board.svg`
- `napse-organic-field.svg`
- `napse-social-template.svg`

Os SVGs são editáveis e podem ser abertos no navegador, Figma ou Inkscape. Para rasterizar, use um exportador SVG local de sua preferência.

## Lote de dez imagens

Após configurar as variáveis do Cloudflare abaixo, execute na raiz do repositório:

\`\`\`powershell
python creative-engine/asset-factory/generate_batch.py --limit 10
\`\`\`

Os prompts ficam em [prompt-library/first-week-prompts.json](../prompt-library/first-week-prompts.json). O lote executa uma imagem por vez e interrompe no primeiro erro.

## Geração raster opcional com Cloudflare

`cloudflare_flux.py` chama FLUX.1 schnell por REST, sem SDK. Exige conta Cloudflare Workers Free, token e opt-in explícito. Veja as travas e limites em [Generation Providers](../generation-providers.md).

PowerShell (somente na sessão atual):

```powershell
$env:NAPSE_ALLOW_REMOTE_IMAGE_GENERATION = "true"
$env:NAPSE_CLOUDFLARE_PLAN = "free"
$env:CLOUDFLARE_ACCOUNT_ID = "SEU_ACCOUNT_ID"
$env:CLOUDFLARE_API_TOKEN = "SEU_TOKEN"
python creative-engine/asset-factory/cloudflare_flux.py --prompt "abstract emerald organic wave field, premium technology brand art direction, no text, no logo" --output creative-engine/assets/generated/flux-test.png
```

Não grave tokens no Git. Não habilite Workers Paid: o excedente pode ser cobrado. O adaptador não tem fallback, não repete chamadas automaticamente e não troca de modelo.
