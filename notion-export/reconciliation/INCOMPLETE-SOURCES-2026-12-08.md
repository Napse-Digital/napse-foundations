# Fontes Notion Incompletas — 2026-12-08

## Páginas vinculadas que não puderam ser lidas

| Página | ID | Resultado |
|---|---|---|
| Operating Model da Napse | `37d68944b1d18104aa60f3a226e567ea` | `object_not_found` no acesso de leitura cruzada |
| Mapa de Ativos e Pipeline de Promoção | `37d68944b1d181c4b823e063f484e518` | `object_not_found` no acesso de leitura cruzada |
| Scorecards de Avaliação (7 checks) | `37d68944b1d181fe8a20de279fb33f1a` | `object_not_found` |
| Matriz de Autonomia (A0–A3) | `37d68944b1d18115a6a8c233e8011b8e` | `object_not_found` |
| Matriz de Riscos | `37d68944b1d181fb9482d7e3e929284f` | `object_not_found` |

Há outras páginas linkadas pela hierarquia cujo conteúdo não foi totalmente percorrido. A lista acima é o conjunto confirmado de falhas explícitas, não garantia de que não existam outras subpáginas.

## Bases de dados: schema acessível, linhas inacessíveis

Os schemas das sete bases foram capturados:

1. DB · Documentos
2. DB · Missões
3. DB · Backlog
4. DB · Decisões
5. Roadmap NAF — Calendário
6. Times
7. Skills

As chamadas de leitura de registros (`query_data_sources` em rows/view) falharam com `data_source not found` ou `view not found` no workspace externo. As bases aparecem no Notion Site e seus schemas foram obtidos, mas as linhas não foram exportadas. Isso deixa incompletos os registros individuais de tarefas, missões, decisões, roadmap e skills.

## Anexos identificados, bytes não copiados

| Arquivo | Referência estável | Estado |
|---|---|---|
| `arquitetura_cliniccortex_napse.md` | `notion-file-block://37368944-b1d1-80d9-b7be-e9a497f208a3/19bdcd1b-f3ae-4728-83a7-b68b141ac95a?space_id=21168944-b1d1-8122-8a4d-0003e3ff9f30&name=arquitetura_cliniccortex_napse.md` | Referência resolvida; conteúdo não transferido para Git |
| `Plano_De_Ao.pdf` | `notion-file-block://37368944-b1d1-803b-869a-c9025c9adb1a/7ad6f1e9-8671-47c0-bc39-345695150985?space_id=21168944-b1d1-8122-8a4d-0003e3ff9f30&name=Plano_De_Ao.pdf` | Referência resolvida; bytes PDF não transferidos |

Os URLs assinados de download foram obtidos, mas não foi possível concluir a transferência dos bytes para o repositório nesta sessão. Não declarar os arquivos como exportados integralmente. O arquivo Markdown está indicado para futura transferência textual; o PDF precisa ser baixado e inspecionado antes de qualquer síntese.

## Limitações de mídia e metadados

- Capas, ícones, imagens e anexos não foram copiados como um pacote binário completo.
- Comentários/discussões não foram exportados integralmente.
- Snapshots preservam o texto estruturado retornado, não necessariamente todos os detalhes de formatação, relações, menções e anexos.
- Algumas páginas foram duplicadas em snapshots por referência cruzada; isso não constitui uma exportação nativa com relações de Notion intactas.

## Como concluir a exportação completa

Para a exportação ser realmente integral, faltam: (1) acesso de consulta às linhas das sete bases; (2) acesso às cinco páginas acima; (3) download dos dois anexos binários; (4) exportação de comentários, mídias e demais subpáginas recursivas que não aparecem nas páginas lidas. A execução deve continuar sem sobrescrever nem apagar a origem.
