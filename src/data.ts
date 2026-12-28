export type Lang = "pt" | "en";
export type Text = Record<Lang, string>;

export type Project = {
  id: string;
  name: string;
  years: string;
  text: Text;
  tech: string[];
  image: string;
  imageAlt: Text;
  /** Capturas de celular são mostradas em pé, lado a lado. */
  phones?: string[];
  site?: string;
  /** Nome do repositório em github.com/gleiberfelipe. */
  repo?: string;
  /** Pasta com o código dentro do repositório deste portfólio. */
  folder?: string;
};

const GITHUB = "https://github.com/gleiberfelipe/";

/** Páginas geradas por `npm run curriculo`. */
export const resumeUrl = { pt: "./curriculo/index.html", en: "./curriculo/en.html" };

export const codeUrl = ({ repo, folder }: Project) => {
  if (folder) return `${GITHUB}portfolio/tree/main/${folder}`;
  return repo && GITHUB + repo;
};

export const contact = {
  email: "gleiberfelipe@hotmail.com",
  whatsapp: "https://wa.me/5531991326989",
  linkedin: "https://www.linkedin.com/in/gleiber-coelho-40ba6927/",
  github: "https://github.com/gleiberfelipe",
};

export const featured: Project[] = [
  {
    id: "barbershop",
    name: "Barber Shop",
    years: "2024",
    text: {
      pt: "Agendamento em barbearias: o cliente busca por nome ou serviço, escolhe o dia e um horário livre, paga pelo site ou no local, e depois acompanha, cancela ou avalia. A primeira versão nasceu na Full Stack Week, com Next.js e PostgreSQL. Refiz com uma agenda compartilhada no Supabase e pagamento simulado.",
      en: "Barbershop booking: customers search by name or service, pick a day and a free time, pay online or at the shop, then track, cancel or rate the visit. The first version came out of Full Stack Week, with Next.js and PostgreSQL. I rebuilt it with a shared schedule on Supabase and simulated payment.",
    },
    tech: ["React", "TypeScript", "React Router", "Supabase", "PostgreSQL"],
    image: "barbershop-lista.webp",
    phones: ["barbershop-lista.webp", "barbershop-reserva.webp"],
    imageAlt: {
      pt: "Telas do Barber Shop no celular",
      en: "Barber Shop phone screens",
    },
    site: "./demos/barber-shop/index.html",
    folder: "projetos/barber-shop",
  },
  {
    id: "fsw-foods",
    name: "FSW Foods",
    years: "2026",
    text: {
      pt: "Delivery de comida, a partir do projeto da Full Stack Week: oito restaurantes, busca por prato ou categoria, descontos, favoritos e uma sacola que aceita um restaurante por vez. O pedido passa por cada etapa até a entrega. A entrega é simulada. Os pedidos ficam guardados na Vercel, podem ser abertos em outro aparelho por um link e são apagados sozinhos depois de uma semana.",
      en: "Food delivery, based on the Full Stack Week project: eight restaurants, search by dish or category, discounts, favourites and a bag that takes one restaurant at a time. Each order moves through every step until it arrives. Delivery is simulated. Orders are stored on Vercel, can be opened on another device with a link and are deleted automatically after a week.",
    },
    tech: ["React", "TypeScript", "CSS"],
    image: "fsw-foods-inicio.webp",
    phones: ["fsw-foods-inicio.webp", "fsw-foods-produto.webp"],
    imageAlt: {
      pt: "Telas do FSW Foods no celular, com a página inicial e um prato",
      en: "FSW Foods phone screens, with the home page and a dish",
    },
    site: "./demos/fsw-foods/index.html",
    folder: "projetos/fsw-foods",
  },
  {
    id: "ecommerce",
    name: "Comércio Gadgets",
    years: "2023",
    text: {
      pt: "Loja completa: busca e filtros, carrinho, cupom, pedidos e painel administrativo. Foi o projeto final da Gama Academy, feito em dupla, e eu cuidei do front-end e da integração com a API em Node.js e MySQL. Refiz a loja para funcionar sem servidor.",
      en: "A complete store: search and filters, cart, coupons, orders and an admin panel. It was the Gama Academy final project, built in a pair, and I did the front end and the integration with the Node.js and MySQL API. I rebuilt the store to run without a server.",
    },
    tech: ["React", "TypeScript", "Redux", "Styled Components"],
    image: "ecommerce.webp",
    imageAlt: { pt: "Página inicial colorida da loja Comércio Gadgets", en: "Colourful Comércio Gadgets home page" },
    site: "./demos/comercio-gadgets/index.html",
    folder: "projetos/comercio-gadgets",
  },
  {
    id: "news",
    name: "The News",
    years: "2026",
    text: {
      pt: "Desafio de front-end: redesenhar a home de um app de notícias. Propus o amarelo da marca sobre preto, cards que separam melhor cada notícia, filtro por tema e busca.",
      en: "A front-end challenge: redesign the home of a news app. I proposed the brand yellow on black, cards that separate each story clearly, topic filters and search.",
    },
    tech: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    image: "news.webp",
    imageAlt: { pt: "Home do redesenho do The News em preto e amarelo", en: "The News redesign home in black and yellow" },
    site: "https://gleiberfelipe.github.io/TheNewsDesafio/",
    repo: "TheNewsDesafio",
  },
  {
    id: "netflix",
    name: "Clone da Netflix",
    years: "2022",
    text: {
      pt: "Refeito em 2026. Meu primeiro clone, de 2022, era uma única página em HTML, CSS e jQuery. Agora é um app em React com 53 filmes e séries, busca, ficha de cada título, perfis e uma lista para cada um.",
      en: "Rebuilt in 2026. My first clone, from 2022, was a single page in HTML, CSS and jQuery. It is now a React app with 53 films and series, search, a page for each title, profiles and a separate list for each one.",
    },
    tech: ["React", "TypeScript", "CSS"],
    image: "netflix.webp",
    imageAlt: { pt: "Clone da home da Netflix", en: "Netflix home page clone" },
    site: "./demos/netflix/index.html",
    folder: "projetos/netflix",
  },
  {
    id: "fsw-donalds",
    name: "FSW Donalds",
    years: "2026",
    text: {
      pt: "Autoatendimento de lanchonete, a partir do projeto da Full Stack Week: o cliente escolhe se come no local ou leva, tira ingredientes, monta a sacola, paga e acompanha o preparo pela senha. O pagamento é simulado. Os pedidos ficam guardados na Vercel, sem nome nem CPF, e são apagados sozinhos depois de uma semana.",
      en: "Self-service ordering for a burger place, based on the Full Stack Week project: customers choose eat-in or takeaway, remove ingredients, fill the bag, pay and follow the order by its number. Payment is simulated. Orders are stored on Vercel, without name or CPF (Brazilian tax ID), and are deleted automatically after a week.",
    },
    tech: ["React", "TypeScript", "CSS"],
    image: "fsw-donalds-cardapio.webp",
    phones: ["fsw-donalds-cardapio.webp", "fsw-donalds-produto.webp"],
    imageAlt: {
      pt: "Telas do FSW Donalds no celular, com o cardápio e a página de um combo",
      en: "FSW Donalds phone screens, with the menu and a combo page",
    },
    site: "./demos/fsw-donalds/index.html",
    folder: "projetos/fsw-donalds",
  },
  {
    id: "varal",
    name: "Varal",
    years: "2024",
    text: {
      pt: "Loja de roupas com painel administrativo. O que muda no painel aparece na loja: produtos, coleções, fotos e andamento dos pedidos. O original eram dois apps em Next.js, com MongoDB, Clerk e Stripe. Em 2026, juntei os dois em uma versão sem servidor, com pagamento simulado.",
      en: "A clothing store with an admin panel. Changes in the panel show up in the store: products, collections, photos and order status. The original was two Next.js apps with MongoDB, Clerk and Stripe. In 2026 I merged them into a version that needs no server, with simulated payment.",
    },
    tech: ["React", "TypeScript", "CSS"],
    image: "varal.webp",
    imageAlt: { pt: "Página inicial da Varal, com roupas penduradas em um varal", en: "Varal home page, with clothes hanging on a line" },
    site: "./demos/varal/index.html",
    folder: "projetos/varal",
  },
];

export const archive: Project[] = [
  {
    id: "solario",
    name: "Solário",
    years: "2025",
    text: {
      pt: "Painel de tempo que estima a energia de uma usina solar, com dados reais do Open-Meteo. Nasceu do desafio técnico da GDASH, em que montei a coleta em Python, a fila em RabbitMQ, o worker em Go e a API em NestJS com MongoDB. Refiz a tela em 2026, e ela consulta o Open-Meteo direto do navegador.",
      en: "A weather dashboard that estimates the output of a solar plant, with live Open-Meteo data. It came from the GDASH technical challenge, where I built the Python collector, the RabbitMQ queue, the Go worker and the NestJS API with MongoDB. I rebuilt the screen in 2026, and it queries Open-Meteo straight from the browser.",
    },
    tech: ["React", "TypeScript", "Python", "Go", "NestJS", "MongoDB"],
    image: "solario.webp",
    imageAlt: { pt: "Painel do Solário com a geração estimada e a curva de sol do dia", en: "Solário dashboard with estimated output and the day's sun curve" },
    site: "./demos/solario/index.html",
    folder: "projetos/solario",
  },
  {
    id: "convite",
    name: "Convite neon",
    years: "2025",
    text: {
      pt: "Convite de aniversário com confirmação de presença: cada pessoa confirmada acende uma lâmpada. O original usava Next.js, Prisma, PostgreSQL e login com Clerk. Nesta versão de 2026, sem servidor, a festa e os convidados são inventados.",
      en: "A birthday invitation with RSVP: each confirmed guest lights a bulb. The original used Next.js, Prisma, PostgreSQL and Clerk sign-in. In this 2026 version, with no server, the party and the guests are made up.",
    },
    tech: ["React", "TypeScript", "CSS"],
    image: "convite.webp",
    imageAlt: { pt: "Convite com letreiro neon e cordão de lâmpadas", en: "Invitation with a neon sign and a string of bulbs" },
    site: "./demos/convite/index.html",
    folder: "projetos/convite",
  },
  {
    id: "kosmo",
    name: "Kosmo",
    years: "2024",
    text: {
      pt: "Landing page de uma plataforma fictícia, com páginas próprias para investidores, criadores e membros. O foco é o movimento: tipografia grande, máscaras de imagem e transições ligadas à rolagem.",
      en: "Landing page for a fictional platform, with separate pages for investors, creators and members. It is all about motion: large type, image masks and scroll-linked transitions.",
    },
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Styled Components"],
    image: "kosmo.webp",
    imageAlt: {
      pt: "Página inicial do Kosmo, com silhueta sobre uma grade de círculos coloridos",
      en: "Kosmo home page, a silhouette over a grid of coloured circles",
    },
    site: "https://kosmo-next-landing-xi.vercel.app",
    repo: "kosmo-next-landing",
  },
  {
    id: "codeleap",
    name: "CodeLeap",
    years: "2023",
    text: {
      pt: "Microblog que começou como desafio técnico. Cada pessoa entra com um nome, publica, edita, curte e comenta. O feed tem busca, ordem por mais curtidos e filtro por autor.",
      en: "A microblog that began as a technical challenge. People join with a username, then post, edit, like and comment. The feed has search, a most-liked order and a filter by author.",
    },
    tech: ["React", "TypeScript", "Redux", "Styled Components"],
    image: "codeleap.webp",
    imageAlt: { pt: "Tela de entrada do CodeLeap, com degradê de roxo a turquesa", en: "CodeLeap sign-in screen with a purple to teal gradient" },
    site: "./demos/codeleap/index.html",
    folder: "projetos/codeleap",
  },
  {
    id: "ggwp",
    name: "GG-WP",
    years: "2023",
    text: {
      pt: "Consulta de partidas de League of Legends com gráficos de dano e builds. A ideia que virou o WardScout.",
      en: "League of Legends match lookup with damage charts and builds. The idea that became WardScout.",
    },
    tech: ["React", "Node.js", "Riot API"],
    image: "ggwp.webp",
    imageAlt: { pt: "Gráfico de dano no GG-WP", en: "Damage chart in GG-WP" },
  },
  {
    id: "agencia",
    name: "Agência com blog",
    years: "2024",
    text: {
      pt: "Site de uma agência de marketing fictícia, com blog, páginas estáticas e formulário validado.",
      en: "Site for a fictional marketing agency, with a blog, static pages and a validated form.",
    },
    tech: ["Next.js", "React", "CSS"],
    image: "agencia.webp",
    imageAlt: { pt: "Home da agência", en: "Agency home page" },
    site: "./demos/agencia/",
    folder: "projetos/agencia",
  },
  {
    id: "pokedex",
    name: "Pokédex",
    years: "2022",
    text: {
      pt: "Os 1.025 Pokémon com busca, filtros, fraquezas e evoluções, e um jogo de adivinhar a silhueta. Nasceu de um exercício de JavaScript e foi refeita em React em 2026.",
      en: "All 1,025 Pokémon with search, filters, weaknesses and evolutions, plus a guess-the-silhouette game. It began as a JavaScript exercise and was rebuilt in React in 2026.",
    },
    tech: ["React", "TypeScript", "CSS", "PokéAPI"],
    image: "pokedex.webp",
    imageAlt: { pt: "Lista de Pokémon na Pokédex", en: "Pokémon list in the Pokédex" },
    site: "./demos/pokedex/index.html",
    folder: "projetos/pokedex",
  },
  {
    id: "mech",
    name: "Mech-Service",
    years: "2023",
    text: {
      pt: "Vendas e estoque de uma loja de peças: cada venda baixa o estoque. Meu primeiro projeto com React e TypeScript.",
      en: "Sales and stock for a parts shop: each sale updates the stock. My first project with React and TypeScript.",
    },
    tech: ["React", "TypeScript", "Redux", "Styled Components"],
    image: "mech.webp",
    imageAlt: { pt: "Tela de login do Mech-Service", en: "Mech-Service login screen" },
    site: "./demos/mech-service/index.html",
    folder: "projetos/mech-service",
  },
  {
    id: "soundgarden",
    name: "Sound Garden",
    years: "2023",
    text: {
      pt: "Eventos com reserva de ingressos e painel administrativo. Nasceu em grupo na Gama Academy e foi refeito em 2026.",
      en: "Events with ticket booking and an admin panel. It began as a Gama Academy group project and was rebuilt in 2026.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "soundgarden.webp",
    imageAlt: { pt: "Home do Sound Garden", en: "Sound Garden home page" },
    site: "./demos/sound-garden/index.html",
    folder: "public/demos/sound-garden",
  },
  {
    id: "dindin",
    name: "Dindin",
    years: "2022",
    text: {
      pt: "Site de educação financeira com cursos e blog. Onde aprendi flexbox e grid.",
      en: "Financial education site with courses and a blog. Where I learned flexbox and grid.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "dindin.webp",
    imageAlt: { pt: "Home do Dindin", en: "Dindin home page" },
    site: "./demos/dindin/index.html",
    folder: "public/demos/dindin",
  },
  {
    id: "pompom",
    name: "Sheilla Pompom",
    years: "2022",
    text: {
      pt: "Página de uma streamer de League of Legends, com lives, vídeos e a página da Academia de Piltover. Refiz as páginas pensando primeiro no celular.",
      en: "Page for a League of Legends streamer, with streams, videos and the Piltover Academy page. I rebuilt the pages mobile first.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "pompom.webp",
    imageAlt: { pt: "Home da Sheilla Pompom", en: "Sheilla Pompom home page" },
    site: "./demos/pompom/index.html",
    folder: "public/demos/pompom",
  },
  {
    id: "cafe",
    name: "Café 3 Corações",
    years: "2023",
    text: {
      pt: "Estudo de loja de cafés inspirado na marca, com cardápio, avaliações e contato.",
      en: "A coffee shop study inspired by the brand, with a menu, reviews and contact.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "cafe.webp",
    imageAlt: { pt: "Cardápio do estudo Café 3 Corações", en: "Café 3 Corações study menu" },
    site: "./demos/cafe/index.html",
    folder: "public/demos/cafe",
  },
  {
    id: "omma",
    name: "Omma",
    years: "2022",
    text: {
      pt: "Site de receitas com ingredientes, preparo e vídeo.",
      en: "Recipe site with ingredients, steps and video.",
    },
    tech: ["HTML", "CSS"],
    image: "omma.webp",
    imageAlt: { pt: "Home do Omma", en: "Omma home page" },
    site: "./demos/omma/index.html",
    folder: "public/demos/omma",
  },
];

/** Projetos pequenos: com `id`, abrem dentro do portfólio. */
export const small: { id?: string; name: Text; url: string }[] = [
  { name: { pt: "Testes com Vitest e Testing Library", en: "Testing with Vitest and Testing Library" }, url: GITHUB + "Vitest-Test-Library-Jest" },
  { id: "feriados", name: { pt: "Feriados nacionais por ano", en: "Brazilian holidays by year" }, url: "./demos/feriados/index.html" },
  { id: "cep", name: { pt: "Busca de endereço por CEP", en: "Address lookup by postcode" }, url: "./demos/cep/index.html" },
];

/** Sites que o visor mostra dentro do portfólio, na ordem do seletor. */
export const viewable: { id: string; name: Text; url: string }[] = [
  { id: "wardscout", name: { pt: "WardScout", en: "WardScout" }, url: "https://wardscout.com" },
  ...[...featured, ...archive].flatMap(({ id, name, site }) => (site ? [{ id, name: { pt: name, en: name }, url: site }] : [])),
  ...small.flatMap(({ id, name, url }) => (id ? [{ id, name, url }] : [])),
];

export const skills: { title: Text; items: string }[] = [
  { title: { pt: "Front-end", en: "Front end" }, items: "React, Next.js, TypeScript, JavaScript, Redux" },
  { title: { pt: "Interface", en: "Interface" }, items: "Tailwind CSS, Styled Components, Framer Motion, Sass, Bootstrap, Figma" },
  { title: { pt: "Back-end e dados", en: "Back end and data" }, items: "Node.js, PostgreSQL, MySQL, Prisma, Drizzle, Supabase" },
  { title: { pt: "Testes e deploy", en: "Testing and deploy" }, items: "Vitest, Jest, Testing Library, Vercel, AWS Amplify, GitHub Actions" },
];

export const ui = {
  projects: { pt: "Projetos", en: "Projects" },
  about: { pt: "Sobre", en: "About" },
  contact: { pt: "Contato", en: "Contact" },
  role: { pt: "Gleiber Coelho, desenvolvedor front-end", en: "Gleiber Coelho, front-end developer" },
  intro: {
    pt: "Faço sites e aplicações em React, Next.js e TypeScript. Meu projeto principal é o WardScout, um site de estatísticas de League of Legends que está no ar.",
    en: "I build sites and apps with React, Next.js and TypeScript. My main project is WardScout, a League of Legends stats site that is live today.",
  },
  seeProjects: { pt: "Ver projetos", en: "See projects" },
  talk: { pt: "Falar comigo", en: "Get in touch" },
  resume: { pt: "Currículo", en: "Résumé" },
  site: { pt: "Abrir site", en: "Open site" },
  back: { pt: "Voltar ao portfólio", en: "Back to portfolio" },
  chooseSite: { pt: "Escolher outro site", en: "Choose another site" },
  newTab: { pt: "Abrir em nova aba", en: "Open in new tab" },
  loading: { pt: "Abrindo", en: "Opening" },
  code: { pt: "Código", en: "Code" },
  wsTitle: { pt: "WardScout mostra quem está na sua partida", en: "WardScout shows who is in your game" },
  wsText: {
    pt: "O jogador busca um nome e vê elo, maestria, histórico e a partida ao vivo com os dez jogadores. O site também calcula tier list, builds e confrontos a partir das partidas que coleta, e tem um app para Windows que acompanha a seleção de campeões.",
    en: "Players search a name and get rank, mastery, match history and the live game with all ten players. The site also works out tier lists, builds and matchups from the games it collects, and has a Windows app that follows champion select.",
  },
  wsPoints: {
    pt: [
      ["Consulta segura à Riot", "A chave da API fica só no servidor, com cache e controle de limite de chamadas."],
      ["Coleta contínua", "Tarefas agendadas somam as partidas por patch, sem guardar cada uma inteira."],
      ["Site e app para Windows", "O app em Electron usa a API do próprio site, sem chave da Riot."],
      ["Português e inglês no ar", "A interface já está traduzida para mais dez idiomas."],
    ],
    en: [
      ["Safe Riot API access", "The API key stays on the server, with caching and rate-limit control."],
      ["Continuous collection", "Scheduled jobs add up games per patch without storing each one in full."],
      ["Site and Windows app", "The Electron app uses the site's own API, with no Riot key inside."],
      ["Live in Portuguese and English", "The interface is already translated into ten more languages."],
    ],
  },
  wsNote: {
    pt: "Código privado. O WardScout não é endossado pela Riot Games.",
    en: "Private code. WardScout isn't endorsed by Riot Games.",
  },
  selected: { pt: "Projetos selecionados", en: "Selected projects" },
  archive: { pt: "Mais projetos, desde 2022", en: "More projects, since 2022" },
  alsoSmall: { pt: "Também fiz:", en: "Also:" },
  aboutTitle: { pt: "De rotinas de escritório ao front-end", en: "From office work to the front end" },
  aboutText: {
    pt: [
      "Sou de Santa Luzia, Minas Gerais. Trabalhei com comércio exterior, atendimento e imóveis antes de começar a programar, em 2022.",
      "Fiz a formação full stack da Gama Academy, com 810 horas e primeiro lugar na turma com ênfase em front-end. Hoje sou analista fiscal e curso Análise e Desenvolvimento de Sistemas na Unihorizontes.",
    ],
    en: [
      "I'm from Santa Luzia, Minas Gerais, Brazil. I worked in foreign trade, customer service and real estate before I started programming in 2022.",
      "I took Gama Academy's 810-hour full stack programme, finishing first in the front-end track. I now work as a tax analyst and study Systems Analysis and Development at Unihorizontes.",
    ],
  },
  contactTitle: { pt: "Vamos conversar sobre a sua vaga ou projeto", en: "Let's talk about your role or project" },
  copy: { pt: "Copiar e-mail", en: "Copy email" },
  copied: { pt: "E-mail copiado", en: "Email copied" },
  langLabel: { pt: "Idioma", en: "Language" },
} as const;
