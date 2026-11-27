# Homepage Redesign Blueprint v2 — Napse

> Status: direção comercial e narrativa revisada após comparação com a Runflow. Orienta a implementação na branch `redesign/homepage-v1-review`; não autoriza publicação em produção.
> Referência competitiva: Runflow (runflow.ai), analisada em 27/11/2026.
> Regra: coerência de modelo não significa copiar claims, produtos, provas ou estrutura proprietária de outra empresa.

## 1. Decisão estratégica

A Napse deve assumir explicitamente a mesma categoria ampla de entrega que a Runflow: **estratégia, engenharia e implantação de IA aplicada à operação empresarial**.

A coerência está na cadeia de valor:
1. compreender a operação e o problema;
2. identificar onde IA/software pode criar capacidade útil;
3. priorizar e delimitar o que será construído;
4. desenhar a arquitetura;
5. desenvolver agentes, automações, integrações e software;
6. testar e colocar em produção;
7. avaliar, manter e evoluir quando contratado.

Não precisamos fabricar diferenciação semântica para parecer uma categoria nova. A Napse pode competir dentro dessa categoria. A diferenciação real deverá vir da qualidade do discovery, julgamento técnico, engenharia, capacidade de integração, execução e ativos reutilizáveis construídos ao longo dos projetos.

## 2. O que a Napse adota da referência

- Clareza comercial: não vender “IA” em abstrato; vender a capacidade de levar soluções de IA do problema à operação.
- Jornada legível: discovery, estratégia/arquitetura, build, go-live, avaliação e evolução.
- Linguagem orientada ao decisor: problemas, processo, implantação, responsabilidade e próximos passos.
- Demonstração concreta: mostrar como uma solicitação percorre contexto, regras, ferramentas, validação e exceções.
- Conectar disciplinas técnicas a aplicações reconhecíveis, em vez de apresentar uma lista genérica de buzzwords.
- Tornar visível o que acontece em cada etapa e quais artefatos podem resultar dela.

## 3. O que não deve ser copiado ou alegado

A Runflow apresenta plataforma própria, hubs, conectores, dashboards, evidências de clientes, métricas e equipe/roles explícitos. Isso não pode ser transferido para a Napse por semelhança de modelo.

Não afirmar sem comprovação e decisão operacional:
- plataforma própria, produto self-service, catálogo de agentes ou biblioteca pronta;
- número de conectores, modelos ou integrações disponíveis;
- clientes, logos, depoimentos, métricas, ROI ou resultados;
- equipe dedicada com cargos ou papéis que ainda não existem;
- certificações, padrões ou auditorias;
- hospedagem própria, self-host, isolamento, propriedade/transferência de código ou repositórios;
- monitoramento contínuo, SLA, suporte 24/7 ou operação gerenciada universal;
- implantação em prazo fixo ou resultado garantido.

A reutilização de componentes é uma prática de engenharia e uma oportunidade de acumular ativos internos. Não é, neste estágio, uma promessa comercial de desconto, velocidade ou produto pronto.

## 4. Posicionamento e mensagem principal

**Categoria:** engenharia e implantação de IA para operações empresariais.

**Proposta:** a Napse combina entendimento do negócio, estratégia técnica e engenharia para transformar processos em capacidades operacionais.

**Headline recomendada:** Engenharia de IA para transformar processos em capacidades operacionais.

**Supporting copy recomendada:** Unimos entendimento do negócio e engenharia para projetar, desenvolver e implantar agentes de IA, automações e integrações conectados aos processos, dados, regras e sistemas que sua empresa já utiliza.

**Sequência curta:** Estratégia → Engenharia → Implantação → Avaliação e evolução (quando contratadas).

CTA primário: Conversar sobre meu projeto.
CTA secundário: Como trabalhamos.
Primeira conversa gratuita. Diagnósticos técnicos aprofundados podem ter escopo e condições próprios.

## 5. Narrativa da homepage v2

| Ordem | Seção | Função comercial | Conteúdo/demonstração |
|---|---|---|---|
| 01 | Hero | Definir categoria e próximo passo | Headline clara; apoio estratégia + engenharia + implantação; personagem oficial e identidade preservados. |
| 02 | Exemplo operacional | Fazer o comprador reconhecer o problema | Um fluxo ilustrativo: entrada da solicitação → reunião de contexto → regras/permissões → ação em sistema → exceção/avaliação humana. Identificar como exemplo, não case. |
| 03 | Capacidades | Mostrar o que pode ser construído | Agentes, automação, integrações/workflows e software sob medida, cada qual explicado por tarefas reconhecíveis e limites. |
| 04 | Arquitetura | Mostrar como as partes se conectam | Diagrama legível de processo, contexto, agente/orquestração, ferramentas, validação e encaminhamento. O fluxo é conceitual. |
| 05 | Jornada de entrega | Reduzir incerteza sobre contratação | Discovery → estratégia/arquitetura → build/integração → go-live/avaliação → operação/evolução conforme contrato. Explicitar saídas possíveis de cada etapa. |
| 06 | Responsabilidades | Definir fronteiras | Empresa define regras e decisões do negócio e responde pela operação empresarial; Napse responde pela engenharia e pelo escopo técnico contratado. |
| 07 | FAQ | Resolver objeções | O que desenvolve, integração, plataforma pronta, operação posterior, início gratuito e diagnóstico aprofundado. |
| 08 | CTA/footer | Converter | Apresentar necessidade e iniciar conversa. |

## 6. Fluxo operacional ilustrativo

Usar como exemplo narrativo, sem nomear clientes, ferramentas ou integrações reais:

1. **Entrada:** uma solicitação chega por um canal e é registrada.
2. **Contexto:** informações relevantes são reunidas a partir das fontes autorizadas.
3. **Regras e decisão:** condições, permissões e critérios delimitam o que pode ser feito.
4. **Ação:** o sistema prepara ou executa uma ação em ferramenta/sistema, conforme escopo e autorização.
5. **Exceção e avaliação:** situações fora das regras são encaminhadas para uma pessoa; resultados podem ser avaliados.

Nota obrigatória: “Fluxo ilustrativo. Não representa cliente, integração ativa ou projeto já implantado.”

Evitar diagrama genérico de rede/bolha como principal demonstração. O processo legível é a demonstração; 3D pode ser detalhe secundário, nunca substituto da explicação.

## 7. Capacidades: descrever pelo trabalho realizado

- **Agentes inteligentes:** interpretar solicitações, recuperar contexto, classificar demandas, preparar ou executar ações delimitadas.
- **Automação de processos:** receber eventos, validar condições, coordenar etapas, atualizar estados e encaminhar exceções.
- **Integrações e workflows:** conectar aplicações, APIs, dados e canais, condicionados a acessos, documentação, permissões e viabilidade.
- **Software sob medida:** construir interfaces, serviços e aplicações quando as ferramentas existentes não atendem à lógica necessária.

Não apresentar essas capacidades como produtos prontos ou soluções setoriais pré-configuradas.

## 8. Jornada de entrega e artefatos possíveis

| Etapa | Trabalho | Saídas possíveis (dependem do escopo) |
|---|---|---|
| Discovery | Processo, atores, contexto, regras, sistemas, restrições e fricções | Mapa do processo, problema delimitado, hipóteses e prioridades |
| Estratégia e arquitetura | Opções técnicas, viabilidade, componentes, permissões, integrações, riscos e critérios | Arquitetura proposta, plano de implementação, critérios de avaliação |
| Build e integração | Desenvolvimento incremental, integração e validação | Componentes implementados, integrações previstas e registros de teste |
| Go-live e avaliação | Testes acordados, correções, preparação e entrada em produção | Checklist de implantação, documentação pertinente e avaliação dos requisitos |
| Operação e evolução | Correções, acompanhamento, manutenção e iterações | Relatórios/ajustes definidos contratualmente |

Não prometer que todos os artefatos serão entregues em todo projeto. A expressão “saídas possíveis, conforme escopo” deve acompanhar a seção.

## 9. Direção visual

Preservar integralmente a identidade aprovada da Napse:
- Deep Forest contínuo (#081715), verdes esmeralda e ondas;
- personagem humanoide oficial com cérebro luminoso e jaqueta técnica;
- lockup PNG oficial, sem reconstrução;
- Manrope em títulos, Inter em texto/UI;
- paleta e matriz de botões já definidas;
- sem seams ou fundos independentes entre seções;
- apenas superfícies claras quando tiverem função informacional real.

A referência Runflow é de clareza e prova visual, não de identidade. Não copiar layout, logos, screenshots, paleta ou componentes proprietários.

## 10. Regras comerciais e claims

- Não inventar clientes, cases, métricas, depoimentos, logos, certificações ou integrações ativas.
- Não prometer economia, produtividade, precisão, autonomia total, ausência de erros ou 24/7.
- Não declarar plataforma própria ou catálogo pronto.
- Não afirmar propriedade, portabilidade, self-host ou hospedagem sem política aprovada.
- Manutenção e evolução técnica são condicionais ao contrato.
- Conversa inicial gratuita; diagnóstico aprofundado pode ter escopo e condições próprios.
- A operação empresarial e suas regras continuam sob responsabilidade do cliente; Napse responde pela engenharia dentro do escopo contratado.

## 11. Critérios de aprovação

1. Em poucos segundos, um decisor entende que Napse faz estratégia, engenharia e implantação de IA na operação.
2. A página mostra um processo reconhecível, não apenas categorias tecnológicas.
3. O exemplo está identificado como ilustrativo.
4. Cada capacidade liga tecnologia a tarefas possíveis e limites.
5. O processo de entrega mostra atividades e saídas possíveis, sem garantias universais.
6. Não há claims importados da Runflow.
7. A identidade visual Napse é preservada.
8. Diagrama conceitual é legível e não sugere integrações reais.
9. Acessibilidade, responsividade, reduced motion e fallback permanecem.
10. Revisão em navegador nos viewports 1440×900, 1024×768, 768×1024 e 390×844 antes de aprovar.
11. Preview não é promovido a produção sem aprovação explícita.

## 12. Referências consultadas

- Runflow homepage: https://runflow.ai/
- Runflow AI Deployment: https://runflow.ai/ai-deployment
- Runflow Platform: https://runflow.ai/platform
- Foundations: briefing, claims register, content architecture, voice and tone, creative engineering spec, UI kit, background continuity, responsive and motion guidelines.
