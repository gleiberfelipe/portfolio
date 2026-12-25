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
};

const GITHUB = "https://github.com/gleiberfelipe/";

/**
 * Repositórios públicos em gleiberfelipe. O botão "Código" só aparece para os nomes desta lista:
 * ao tornar público um repositório copiado da conta antiga, acrescente o nome aqui.
 */
const PUBLIC_REPOS = new Set([
  "kosmo-next-landing",
  "GAMA-XP-47-final",
  "TheNewsDesafio",
  "Vitest-Test-Library-Jest",
]);

export const repoUrl = (repo?: string) =>
  repo && PUBLIC_REPOS.has(repo) ? GITHUB + repo : undefined;

export const contact = {
  email: "gleiberfelipe@hotmail.com",
  whatsapp: "https://wa.me/5531991326989",
  linkedin: "https://www.linkedin.com/in/gleiber-coelho-40ba6927/",
  github: "https://github.com/gleiberfelipe",
};

export const featured: Project[] = [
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
    id: "barbershop",
    name: "Barber Shop",
    years: "2024",
    text: {
      pt: "Agendamento em barbearias pelo celular: o cliente escolhe a barbearia, o serviço, o dia e o horário, e acompanha ou cancela suas reservas. Login com Google e dados em PostgreSQL. Feito a partir do projeto da Full Stack Week.",
      en: "Barbershop booking on the phone: customers pick a shop, a service, a day and a time, then track or cancel their bookings. Google sign-in and PostgreSQL data. Built from the Full Stack Week project.",
    },
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    image: "barbershop-lista.webp",
    phones: ["barbershop-lista.webp", "barbershop-reserva.webp"],
    imageAlt: {
      pt: "Telas do Barber Shop no celular",
      en: "Barber Shop phone screens",
    },
    repo: "barbershop",
  },
  {
    id: "ecommerce",
    name: "Comércio Gadgets",
    years: "2023",
    text: {
      pt: "E-commerce completo: cadastro, busca por categoria, carrinho, cupom, pedidos e painel administrativo. Foi o projeto final da Gama Academy, feito em dupla. Cuidei do front-end e da integração com a API.",
      en: "A complete online store: sign-up, category filters, cart, coupons, orders and an admin panel. It was the Gama Academy final project, built in a pair. I did the front end and the API integration.",
    },
    tech: ["React", "TypeScript", "Redux", "Styled Components", "Node.js", "MySQL"],
    image: "ecommerce.webp",
    imageAlt: { pt: "Vitrine colorida da loja Comércio Gadgets", en: "Colourful Comércio Gadgets storefront" },
    repo: "GAMA-XP-47-final",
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
];

export const archive: Project[] = [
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
      pt: "Site de uma agência de marketing fictícia, com blog e páginas renderizadas no servidor.",
      en: "Site for a fictional marketing agency, with a blog and server-rendered pages.",
    },
    tech: ["Next.js", "MongoDB"],
    image: "agencia.webp",
    imageAlt: { pt: "Home da agência", en: "Agency home page" },
    site: "https://gleiber-blog.vercel.app/",
    repo: "Blog-Next",
  },
  {
    id: "codeleap",
    name: "CodeLeap",
    years: "2023",
    text: {
      pt: "Desafio técnico: um microblog para criar, editar e apagar posts por uma API, a partir do Figma.",
      en: "Technical challenge: a microblog to create, edit and delete posts through an API, built from Figma.",
    },
    tech: ["React", "TypeScript", "Redux"],
    image: "codeleap.webp",
    imageAlt: { pt: "Lista de posts do CodeLeap", en: "CodeLeap post list" },
    repo: "codeLeap",
  },
  {
    id: "mech",
    name: "Mech-Service",
    years: "2023",
    text: {
      pt: "Controle de vendas e estoque para uma loja de peças. Meu primeiro projeto com React e TypeScript.",
      en: "Sales and stock control for a parts shop. My first project with React and TypeScript.",
    },
    tech: ["React", "TypeScript", "Redux"],
    image: "mech.webp",
    imageAlt: { pt: "Tela de login do Mech-Service", en: "Mech-Service login screen" },
    repo: "vite-project",
  },
  {
    id: "soundgarden",
    name: "Sound Garden",
    years: "2023",
    text: {
      pt: "Site de eventos com reserva de ingressos e painel administrativo, feito em grupo na Gama Academy.",
      en: "Events site with ticket booking and an admin panel, a Gama Academy group project.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "soundgarden.webp",
    imageAlt: { pt: "Home do Sound Garden", en: "Sound Garden home page" },
    repo: "soundgarden-front",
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
    repo: "Dindin-website-of-education",
  },
  {
    id: "pompom",
    name: "Sheilla Pompom",
    years: "2022",
    text: {
      pt: "Página de uma streamer de League of Legends, com lives, vídeos e redes sociais.",
      en: "Page for a League of Legends streamer, with streams, videos and social links.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "pompom.webp",
    imageAlt: { pt: "Home da Sheilla Pompom", en: "Sheilla Pompom home page" },
    site: "./demos/pompom/index.html",
    repo: "SheillaPompom",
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
    repo: "Site-case-caf-3-coracoes",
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
    repo: "Site-de-Receitas",
  },
  {
    id: "netflix",
    name: "Clone da Netflix",
    years: "2022",
    text: {
      pt: "Recriação da página inicial da Netflix, com carrossel de filmes.",
      en: "A recreation of the Netflix home page, with a film carousel.",
    },
    tech: ["HTML", "CSS", "Bootstrap"],
    image: "netflix.webp",
    imageAlt: { pt: "Clone da home da Netflix", en: "Netflix home page clone" },
    site: "./demos/netflix/index.html",
    repo: "Neflix-Ladding-Page-Clone",
  },
];

export const small: { name: Text; url: string }[] = [
  { name: { pt: "Testes com Vitest e Testing Library", en: "Testing with Vitest and Testing Library" }, url: GITHUB + "Vitest-Test-Library-Jest" },
  { name: { pt: "Feriados nacionais por ano", en: "Brazilian holidays by year" }, url: "./demos/feriados/index.html" },
  { name: { pt: "Busca de endereço por CEP", en: "Address lookup by postcode" }, url: "./demos/cep/index.html" },
];

export const skills: { title: Text; items: string }[] = [
  { title: { pt: "Front-end", en: "Front end" }, items: "React, Next.js, TypeScript, JavaScript, Redux" },
  { title: { pt: "Interface", en: "Interface" }, items: "Tailwind CSS, Styled Components, Framer Motion, Sass, Bootstrap, Figma" },
  { title: { pt: "Back-end e dados", en: "Back end and data" }, items: "Node.js, PostgreSQL, MySQL, MongoDB, Prisma, Drizzle, Supabase" },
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
  site: { pt: "Abrir site", en: "Open site" },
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
      "Fiz a formação full stack da Gama Academy, com 810 horas e primeiro lugar na turma com ênfase em front-end, e o curso de Análise e Desenvolvimento de Sistemas na Estácio.",
    ],
    en: [
      "I'm from Santa Luzia, Minas Gerais, Brazil. I worked in foreign trade, customer service and real estate before I started programming in 2022.",
      "I took Gama Academy's 810-hour full stack programme, finishing first in the front-end track, and studied Systems Analysis and Development at Estácio.",
    ],
  },
  contactTitle: { pt: "Vamos conversar sobre a sua vaga ou projeto", en: "Let's talk about your role or project" },
  copy: { pt: "Copiar e-mail", en: "Copy email" },
  copied: { pt: "E-mail copiado", en: "Email copied" },
  langLabel: { pt: "Idioma", en: "Language" },
} as const;
