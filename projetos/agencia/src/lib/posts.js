export const posts = [
  {
    slug: "site-lento-custa-clientes",
    titulo: "Um site lento custa clientes antes do primeiro clique",
    resumo: "Três causas comuns de lentidão e o que dá para resolver em uma semana.",
    cor: "#3673fd",
    texto: [
      "Quem abre um site pelo celular, na rua, com sinal ruim, decide em poucos segundos se vai esperar. Se a tela continua branca, a pessoa volta para a busca e abre o concorrente.",
      "A primeira causa costuma ser a imagem. Uma foto tirada no celular pode ter vários megabytes, e o site só precisa de uma fração disso. Reduzir o tamanho e usar um formato moderno já muda a experiência.",
      "A segunda é o excesso de scripts: chat, mapa de calor, dois medidores de audiência. Faça uma lista do que está instalado e pergunte quem usa cada item. O que ninguém usa pode sair.",
      "A terceira é deixar tudo para carregar de uma vez. O topo da página vem primeiro. O mapa do rodapé pode esperar a pessoa chegar até lá.",
    ],
  },
  {
    slug: "briefing-em-cinco-perguntas",
    titulo: "O briefing que cabe em cinco perguntas",
    resumo: "O que perguntar antes de abrir o Figma, para não refazer tudo depois.",
    cor: "#e0457b",
    texto: [
      "Projeto que começa sem conversa termina em retrabalho. Antes de desenhar, fazemos sempre as mesmas cinco perguntas.",
      "Quem vai usar? O que essa pessoa precisa conseguir fazer? O que acontece hoje, sem o site novo? Como vamos saber que deu certo? O que não pode mudar?",
      "A última é a que mais evita surpresa. Quase toda empresa tem uma cor, um nome ou um processo intocável, e é melhor descobrir isso no primeiro dia.",
      "As respostas cabem em uma página. Ela acompanha o projeto inteiro e serve para decidir quando surge uma ideia nova no meio do caminho.",
    ],
  },
  {
    slug: "formulario-que-as-pessoas-terminam",
    titulo: "Como fazer um formulário que as pessoas terminam",
    resumo: "Menos campos, rótulos visíveis e erros que explicam o que fazer.",
    cor: "#1f9d8b",
    texto: [
      "Cada campo a mais é um motivo para desistir. Comece pelo que você precisa para responder à pessoa: nome, um contato e a mensagem.",
      "Mantenha o rótulo sempre visível. Quando ele fica só dentro do campo, some assim que a pessoa começa a digitar, e ela esquece o que era para preencher.",
      "Mostre o erro ao lado do campo e diga como resolver. \"Inclua o @ no e-mail\" ajuda. \"Campo inválido\" não.",
      "E escreva no botão o que ele faz. \"Enviar mensagem\" deixa claro o que vem depois.",
    ],
  },
  {
    slug: "marca-pequena-tom-de-voz",
    titulo: "Marca pequena também tem tom de voz",
    resumo: "Um exercício curto para o seu texto soar como a sua empresa.",
    cor: "#d9822b",
    texto: [
      "Tom de voz parece assunto de empresa grande, mas aparece em todo lugar: na resposta do WhatsApp, no aviso de atraso, na legenda da foto.",
      "Escolha três mensagens que você já enviou e de que gostou. Leia em voz alta. O que elas têm em comum? São diretas, brincalhonas, cuidadosas?",
      "Escreva essas características em uma folha, com um exemplo de cada. Depois anote também o que a marca nunca diria.",
      "Quando outra pessoa for escrever pela empresa, entregue a folha. Ela resolve mais do que um manual de quarenta páginas.",
    ],
  },
];

export const acharPost = (slug) => posts.find((p) => p.slug === slug);

export const minutos = (post) => Math.max(1, Math.round(post.texto.join(" ").split(" ").length / 200));
