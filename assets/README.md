# Assets — Napse

Este diretório reúne o catálogo, a procedência e os controles de integridade dos ativos visuais utilizados na identidade e nos materiais da presença digital.

## Catálogo de ativos recebidos

| Ativo | Arquivo original | Dimensões | Papel |
|---|---|---:|---|
| Logotipo horizontal transparente | `image(7).png` | 2048 × 682 | Marca principal |
| Logotipo horizontal com fundo escuro | `c3515b6b-178b-4956-8c9c-cc7bce3b9399.png` | 2048 × 682 | Variante/referência para fundos escuros |
| Background de ondas | `Ondas futurísticas em tons de verde.png` | 1672 × 941 | Background do hero |
| Personagem 3D | `image(6).png` | 1024 × 1536 | Elemento obrigatório do hero |
| Referência de hero | `cbdcf4a1-d76c-4e60-9e99-3812c25da6fe.png` | 1672 × 941 | Referência de composição |
| Referência de homepage completa | `2c4622ec-7401-4770-8a15-e9fbd2e2a92f.png` | 941 × 1672 | Referência de estrutura e ritmo |

O uso e a procedência dos arquivos estão descritos em [brand/asset-inventory.md](../brand/asset-inventory.md).

## Organização desejada

```text
assets/
├── logo/
├── backgrounds/
├── 3d/
├── icons/
├── illustrations/
└── references/
```

Preservar os originais e produzir versões otimizadas para uso digital sem sobrescrever os arquivos-fonte.

## Integridade das fontes

[SOURCE-CHECKSUMS.sha256.txt](./SOURCE-CHECKSUMS.sha256.txt) registra SHA-256 e tamanho em bytes dos arquivos recebidos, incluindo o ZIP original. Esses hashes permitem conferir que os arquivos forem adicionados posteriormente sem alteração.

## Situação da transferência

Os PNGs foram recebidos e inspecionados, e seus nomes, dimensões, funções, tamanhos e checksums foram registrados. Eles **ainda não estão armazenados como blobs binários neste repositório**: a integração GitHub disponível nesta sessão suporta criação e atualização de arquivos textuais UTF-8, mas não ofereceu upload binário. Não substituir esse registro por imagens reconstruídas ou por versões aproximadas.

Os arquivos textuais do Design Kit v1 foram extraídos e preservados em [design-kit/v1-source](../design-kit/v1-source/README.md).
