// Textos dos artigos e dos cursos. A página mostra um deles conforme o endereço (?post= ou ?curso=).
const posts = {
  orcamento: {
    titulo: "Como montar seu primeiro orçamento",
    imagem: "blog-image-5.jpg",
    data: "25 de novembro de 2020",
    inicio: [
      "Orçamento não é castigo. É só uma forma de decidir para onde o dinheiro vai antes que ele acabe. Para começar, você precisa de papel e caneta e uns vinte minutos.",
      "Escreva quanto entra por mês, já com os descontos. Embaixo, liste o que sai todo mês com valor parecido, como aluguel, luz, internet e transporte. Depois some o que varia: mercado, lazer, delivery.",
    ],
    partes: [
      ["Separe em três grupos", ["Divida os gastos em essenciais, desejos e futuro. Uma divisão conhecida é 50%, 30% e 20%, mas ela é só um ponto de partida. Se o aluguel já leva metade da renda, ajuste os números à sua realidade."]],
      ["Confira uma vez por semana", ["Dez minutos no domingo bastam para comparar o plano com o que foi gasto. Se um grupo estourou, tire a diferença de outro. No mês seguinte, corrija o valor que você errou. O orçamento fica bom lá pelo terceiro mês."]],
    ],
  },
  juros: {
    titulo: "Juros compostos sem complicação",
    imagem: "blog-image-2.jpg",
    data: "18 de novembro de 2020",
    inicio: [
      "Juro composto é juro sobre juro. No primeiro mês, ele incide sobre o que você guardou. No segundo, sobre o que você guardou mais o que já rendeu.",
      "Um exemplo com número redondo: R$ 1.000 a 1% ao mês viram R$ 1.010 depois de um mês. No fim de doze meses são cerca de R$ 1.127, e não R$ 1.120. A diferença parece pequena, mas cresce a cada ano.",
    ],
    partes: [
      ["O tempo pesa mais que o valor", ["Quem começa cedo com pouco pode terminar com mais do que quem começa tarde com muito, porque deu mais voltas aos juros. Por isso vale começar com o valor que couber hoje."]],
      ["Ele também trabalha contra você", ["Na dívida, a conta é a mesma, só que com taxas bem maiores. O rotativo do cartão é o exemplo mais comum. Antes de investir, compare as taxas: quitar uma dívida cara costuma ser o melhor rendimento que existe."]],
    ],
  },
  curso: {
    titulo: "Antes de pagar por um curso de investimento",
    imagem: "blog-image-3.jpg",
    data: "11 de novembro de 2020",
    inicio: [
      "Há bons cursos de finanças e há promessas de dinheiro fácil. A diferença costuma aparecer já na página de venda.",
      "Desconfie de quem garante retorno, mostra carro importado ou diz que a vaga acaba hoje. Investimento sério tem risco, e quem ensina bem fala dele logo no começo.",
    ],
    partes: [
      ["Perguntas para fazer antes", ["O programa das aulas está publicado? Quem ensina tem experiência que dá para conferir? Existe prazo para pedir o dinheiro de volta? Se uma dessas respostas for difícil de achar, procure outro curso."]],
      ["Comece pelo que é gratuito", ["Os sites do Banco Central, da CVM e da B3 têm material aberto sobre orçamento, renda fixa e bolsa. Com essa base, fica mais fácil saber se vale pagar por algo mais avançado."]],
    ],
  },
  conversa: {
    titulo: "Como conversar sobre dinheiro em casa",
    imagem: "blog-image-4.jpg",
    data: "4 de novembro de 2020",
    inicio: [
      "Muita briga por dinheiro começa porque cada pessoa imagina uma coisa diferente. Uma conversa curta por mês evita boa parte delas.",
      "Escolha um dia calmo, longe do vencimento das contas. Coloque os números na mesa e comece pelo que deu certo no mês.",
    ],
    partes: [
      ["Combine metas, não culpas", ["Trocar “você gasta demais” por “quanto queremos guardar até julho?” muda o tom da conversa. Uma meta com nome e data, como a viagem ou a geladeira nova, ajuda todo mundo a dizer alguns nãos."]],
      ["Deixe espaço para cada um", ["Reserve um valor livre para cada pessoa gastar sem dar explicação. Pode ser pouco. O importante é que o combinado seja o mesmo para todos."]],
    ],
  },
  mesada: {
    titulo: "Mesada: a primeira aula de dinheiro",
    imagem: "blog-image-1.jpg",
    data: "28 de outubro de 2020",
    inicio: [
      "Criança aprende a lidar com dinheiro lidando com dinheiro. A mesada, mesmo pequena, permite errar enquanto o erro ainda é barato.",
      "Para os menores, a semanada funciona melhor, porque um mês é tempo demais. Combine o valor, o dia e o que ela deve cobrir.",
    ],
    partes: [
      ["Três potes na estante", ["Um pote para gastar, um para guardar e um para dividir. Com os potes à vista, a criança percebe que escolher uma coisa é adiar outra."]],
      ["Resista a completar o que falta", ["Se o dinheiro acabou na terça, a próxima semanada é na segunda. Esperar faz parte da lição. Use o momento para perguntar o que ela faria diferente, sem sermão."]],
    ],
  },
  reserva: {
    titulo: "Reserva de emergência: por onde começar",
    imagem: "blog-image-6.jpg",
    data: "21 de outubro de 2020",
    inicio: [
      "Reserva de emergência é o dinheiro que paga o conserto do carro ou os meses sem trabalho. Ela vem antes de qualquer investimento com risco.",
      "A referência mais usada é guardar de três a seis meses dos seus gastos essenciais. Quem tem renda que varia costuma mirar mais alto.",
    ],
    partes: [
      ["Onde deixar", ["O lugar certo é seguro e permite sacar rápido. Rendimento vem depois. Procure opções de renda fixa com resgate no mesmo dia e confira as taxas antes de escolher."]],
      ["Como chegar lá", ["Esqueça o valor final por enquanto. Programe uma transferência automática para o dia em que o salário cai, mesmo que sejam R$ 50. Completou um mês de gastos guardado? Comemore e siga para o segundo."]],
    ],
  },
};

const cursos = {
  investimento: {
    titulo: "Investimento para iniciantes",
    imagem: "ilustra-poupando.png",
    texto: "Para quem nunca investiu e quer entender o básico antes de colocar o primeiro real. Em três aulas, você conhece os tipos de investimento, aprende a comparar risco e prazo e monta um plano simples.",
    aulas: [
      "O que muda entre poupar e investir, e por que a reserva de emergência vem primeiro. No fim da aula, você calcula quanto precisa guardar.",
      "Renda fixa e renda variável explicadas com exemplos do dia a dia. Você aprende a olhar três coisas em qualquer investimento: risco, prazo e taxas.",
      "Seu perfil de investidor e seu primeiro plano. Você define um objetivo, um prazo e um valor mensal que cabe no orçamento.",
    ],
  },
  poupanca: {
    titulo: "Poupando e Rendendo",
    imagem: "ilustra-investimento.png",
    texto: "Para quem chega ao fim do mês sem sobra. O curso mostra como achar espaço no orçamento, criar o hábito de guardar e fazer esse dinheiro render sem correr riscos desnecessários.",
    aulas: [
      "O raio x dos seus gastos. Você anota tudo por uma semana e descobre para onde vai o dinheiro que some.",
      "Guardar no começo do mês, e não no fim. A aula mostra como automatizar a transferência e escolher um valor que dure.",
      "Como os juros compostos ajudam quem poupa. Você compara opções de baixo risco e entende o efeito do tempo.",
    ],
  },
  independencia: {
    titulo: "Independência Financeira",
    imagem: "ilustra-independencia.png",
    texto: "Para quem já guarda dinheiro e quer pensar em prazos longos. Aqui você calcula quanto custa a vida que quer ter, define metas por etapa e aprende a rever o plano todo ano.",
    aulas: [
      "O que independência financeira significa para você. A aula ajuda a transformar a ideia em um valor mensal.",
      "Metas de curto, médio e longo prazo. Você distribui o que guarda entre elas e decide o que pode esperar.",
      "Como rever o plano quando a vida muda. Emprego novo, filhos e imprevistos entram na conta, sem começar do zero.",
    ],
  },
};
