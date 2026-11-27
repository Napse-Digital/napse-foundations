# Especificação de interação — Homepage Napse

> **Escopo:** comportamento dos elementos interativos da homepage.  
> **Status:** destino do CTA principal confirmado; detalhes de interação permanecem sujeitos à revisão final.

## 1. Objetivo

Definir como o visitante navega pela página e inicia uma conversa comercial. O foco é a jornada institucional e de conversão.

## 2. Navegação

- Links do menu levam a âncoras reais da homepage.
- O comportamento do header ao rolar a página deverá ser definido nos mockups.
- Em viewport mobile, navegação compacta deve ter botão acessível, estado expandido e fechamento claro.
- Links devem ter destinos válidos; não utilizar `#` como placeholder em versão final.

## 3. CTA principal

A ação principal conduz o visitante à conversa inicial gratuita pelo WhatsApp.

Texto: **Conversar sobre meu projeto**.

Destino confirmado: https://wa.me/5518991657817

Aplicar o mesmo destino aos CTAs do header, hero e CTA final. O link deve abrir a conversa em nova aba/janela, sem adicionar parâmetros ou mensagens pré-preenchidas que não foram solicitadas.

## 4. CTA secundário

Permite navegar até a seção de capacidades ou processo de trabalho. Não deve sugerir demonstração de uma plataforma que ainda não está definida como produto comercial disponível.

## 5. FAQ

Seções de pergunta e resposta poderão utilizar accordion.

Requisitos:
- abrir e fechar por mouse, teclado e toque;
- expor estado expandido/recolhido semanticamente;
- manter foco previsível;
- não esconder conteúdo essencial de forma que impeça compreensão ou rastreamento.

## 6. Formulário (condicional)

Se for escolhido formulário:
- campos e obrigatoriedade serão definidos de acordo com a necessidade comercial;
- validação deve explicar como corrigir erros;
- estados de envio, sucesso e falha devem ser claros;
- não apagar dados preenchidos quando ocorrer erro recuperável;
- incluir aviso de privacidade adequado;
- medir conversão sem coletar dados desnecessários.

O formulário não está confirmado nesta especificação.

## 7. Personagem e movimento

O personagem 3D deve ser usado no hero como elemento visual principal. Caso exista animação:
- movimento não pode atrapalhar o CTA ou o texto;
- interação não pode ser necessária para entender a página;
- respeitar `prefers-reduced-motion`;
- manter fallback estático;
- evitar movimento que cause desconforto, distração ou consumo excessivo de recursos.

## 8. Acessibilidade

- todos os controles acessíveis por teclado;
- foco visível;
- contraste adequado;
- nomes acessíveis em controles com ícones;
- conteúdo não depender apenas de cor ou movimento;
- ordem de foco compatível com ordem visual e semântica.

## 9. Eventos de conversão a especificar

- clique no CTA principal;
- abertura do canal de contato;
- início de formulário, se houver;
- envio concluído, se houver;
- erro de envio, se houver.

Os eventos finais dependerão da ferramenta de analytics e da decisão sobre canal de contato.
