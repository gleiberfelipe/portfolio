// Textos do currículo. Depois de editar, rode `npm run curriculo` para refazer as páginas e os PDFs.
const PORTFOLIO = "https://gleiberfelipe.github.io/portfolio/";
const site = (id) => `${PORTFOLIO}#/site/${id}`;

export const contatos = [
  ["gleiberfelipe@hotmail.com", "mailto:gleiberfelipe@hotmail.com"],
  ["WhatsApp", "https://wa.me/5531991326989"],
  ["gleiberfelipe.github.io/portfolio", PORTFOLIO],
  ["github.com/gleiberfelipe", "https://github.com/gleiberfelipe"],
  ["linkedin.com/in/gleiber-coelho-40ba6927", "https://www.linkedin.com/in/gleiber-coelho-40ba6927/"],
];

export const idiomas = {
  pt: {
    html: "pt-BR",
    pagina: "index.html",
    pdf: "Gleiber-Coelho-Curriculo.pdf",
    titulo: "Currículo de Gleiber Coelho, desenvolvedor front-end",
    descricao: "Currículo de Gleiber Coelho, desenvolvedor front-end em React, Next.js e TypeScript.",
    voltar: "Portfólio",
    baixar: "Baixar PDF",
    cargo: "Desenvolvedor front-end em React, Next.js e TypeScript",
    local: "Santa Luzia, Minas Gerais",
    resumo: {
      titulo: "Resumo",
      texto: "Programo desde 2022 e cuido do projeto inteiro, do layout à publicação. Quando é preciso, faço também a API e o banco de dados. Trabalho como analista fiscal e uso Python para automatizar tarefas repetitivas da área.",
    },
    principal: {
      titulo: "Projeto principal",
      nome: "WardScout",
      ano: "2026",
      link: ["wardscout.com", "https://wardscout.com"],
      texto: "Site de estatísticas de League of Legends, criado por mim e no ar em português e inglês.",
      pontos: [
        "Busca de jogadores com elo, histórico e a partida ao vivo com os dez participantes.",
        "Coleta agendada de partidas, que gera tier list, builds e confrontos por patch.",
        "Acesso à API da Riot só pelo servidor, com cache e controle do limite de chamadas.",
        "App para Windows em Electron e cálculos cobertos por testes em Vitest.",
      ],
      tec: "Next.js, TypeScript, Tailwind CSS, PostgreSQL, Drizzle, Vercel",
    },
    automacao: {
      titulo: "Automação",
      nome: "Coleta de notas de serviço (NFS-e)",
      ano: "2026",
      texto: "Programa que percorre todas as páginas de notas emitidas e tomadas no Emissor Nacional e entrega uma planilha pronta para conferência, com notas normais, canceladas e substituídas marcadas por cor.",
      tec: "Python, Selenium, pandas, Excel",
    },
    projetos: {
      titulo: "Outros projetos",
      itens: [
        ["Barber Shop", "2024, refeito em 2026", site("barbershop"), "Agendamento em barbearias, com horários compartilhados em um banco real, cancelamento e avaliações.", "React, TypeScript, Supabase, PostgreSQL"],
        ["Comércio Gadgets", "2023, refeito em 2026", site("ecommerce"), "Loja com carrinho, cupom, pedidos e painel. Projeto final da Gama Academy, em dupla: fiz o front-end e a integração com a API.", "React, TypeScript, Redux, Styled Components"],
        ["Desafio técnico GDASH", "2025", "https://github.com/gleiberfelipe/desafio-gdash-2025-02", "Painel de clima com coleta em Python, fila em RabbitMQ, worker em Go e API em NestJS.", "React, NestJS, MongoDB, Docker"],
        ["Kosmo", "2024", site("kosmo"), "Landing page fictícia, com páginas para investidores, criadores e membros e transições ligadas à rolagem.", "Next.js, Framer Motion, Tailwind CSS"],
      ],
    },
    tecnologias: {
      titulo: "Tecnologias",
      itens: [
        ["Front-end", "React, Next.js, TypeScript, JavaScript, Redux Toolkit, React Router"],
        ["Interface", "Tailwind CSS, Styled Components, Framer Motion, Radix UI, Sass, Figma"],
        ["Back-end e dados", "Node.js, Express, NestJS, PostgreSQL, Supabase, MySQL, MongoDB, Prisma, Drizzle"],
        ["Testes e deploy", "Vitest, Jest, Testing Library, GitHub Actions, Vercel, AWS Amplify, Docker"],
        ["Automação", "Python, Selenium, pandas, openpyxl"],
        ["Idioma", "Inglês avançado"],
      ],
    },
    formacao: {
      titulo: "Formação",
      itens: [
        ["Análise e Desenvolvimento de Sistemas", "Centro Universitário Unihorizontes", "em andamento, desde o 2º semestre de 2025"],
        ["Desenvolvimento Web Full Stack, 810 horas", "Gama Academy, primeiro lugar da turma com ênfase em front-end", ""],
        ["Google Cloud Computing Foundations", "Quatro certificados: fundamentos, infraestrutura, redes e segurança, dados e IA", ""],
      ],
    },
    experiencia: {
      titulo: "Experiência",
      itens: [
        ["Analista fiscal", "Orienta Contabilidade", "desde out. 2026"],
        ["Analista contábil", "DCW Consultoria", "fev. 2025 a out. 2026", "Apuração de impostos, SPED e outras obrigações, conciliações e revisão de notas fiscais."],
        ["Auxiliar administrativo financeiro", "Renata Fraga Hair Spa", "jul. 2024 a fev. 2025"],
        ["Corretor de imóveis", "ImobLive Serviços Imobiliários", "jan. 2018 a jul. 2019"],
        ["Auxiliar de escritório", "Accenture Brasil", "jan. 2016 a jul. 2017"],
        ["Analista de transporte em comércio exterior", "Silmáquinas e Equipamentos", "jan. 2014 a out. 2014"],
      ],
    },
  },
  en: {
    html: "en",
    pagina: "en.html",
    pdf: "Gleiber-Coelho-Resume.pdf",
    titulo: "Gleiber Coelho, front-end developer: résumé",
    descricao: "Résumé of Gleiber Coelho, front-end developer working with React, Next.js and TypeScript.",
    voltar: "Portfolio",
    baixar: "Download PDF",
    cargo: "Front-end developer working with React, Next.js and TypeScript",
    local: "Santa Luzia, Minas Gerais, Brazil",
    resumo: {
      titulo: "Summary",
      texto: "I have been programming since 2022 and take projects from layout to release. When needed, I also build the API and the database. I work as a tax analyst and use Python to automate repetitive tasks in that field.",
    },
    principal: {
      titulo: "Main project",
      nome: "WardScout",
      ano: "2026",
      link: ["wardscout.com", "https://wardscout.com"],
      texto: "A League of Legends stats site that I created, live in English and Portuguese.",
      pontos: [
        "Player search with rank, match history and the live game with all ten players.",
        "Scheduled match collection that produces tier lists, builds and matchups per patch.",
        "Riot API access from the server only, with caching and rate-limit control.",
        "Windows app in Electron, and calculations covered by Vitest tests.",
      ],
      tec: "Next.js, TypeScript, Tailwind CSS, PostgreSQL, Drizzle, Vercel",
    },
    automacao: {
      titulo: "Automation",
      nome: "Service invoice (NFS-e) collector",
      ano: "2026",
      texto: "A program that goes through every page of issued and received invoices on Brazil's national portal and delivers a spreadsheet ready for review, with valid, cancelled and replaced invoices marked by colour.",
      tec: "Python, Selenium, pandas, Excel",
    },
    projetos: {
      titulo: "Other projects",
      itens: [
        ["Barber Shop", "2024, rebuilt in 2026", site("barbershop"), "Barbershop booking with a shared schedule on a real database, cancellations and reviews.", "React, TypeScript, Supabase, PostgreSQL"],
        ["Comércio Gadgets", "2023, rebuilt in 2026", site("ecommerce"), "Store with cart, coupons, orders and an admin panel. Gama Academy final project, built in a pair: I did the front end and the API integration.", "React, TypeScript, Redux, Styled Components"],
        ["GDASH technical challenge", "2025", "https://github.com/gleiberfelipe/desafio-gdash-2025-02", "Weather dashboard with a Python collector, a RabbitMQ queue, a Go worker and a NestJS API.", "React, NestJS, MongoDB, Docker"],
        ["Kosmo", "2024", site("kosmo"), "Fictional landing page, with pages for investors, creators and members and scroll-driven transitions.", "Next.js, Framer Motion, Tailwind CSS"],
      ],
    },
    tecnologias: {
      titulo: "Skills",
      itens: [
        ["Front end", "React, Next.js, TypeScript, JavaScript, Redux Toolkit, React Router"],
        ["Interface", "Tailwind CSS, Styled Components, Framer Motion, Radix UI, Sass, Figma"],
        ["Back end, data", "Node.js, Express, NestJS, PostgreSQL, Supabase, MySQL, MongoDB, Prisma, Drizzle"],
        ["Testing, deploy", "Vitest, Jest, Testing Library, GitHub Actions, Vercel, AWS Amplify, Docker"],
        ["Automation", "Python, Selenium, pandas, openpyxl"],
        ["Language", "Advanced English"],
      ],
    },
    formacao: {
      titulo: "Education",
      itens: [
        ["Systems Analysis and Development", "Centro Universitário Unihorizontes", "in progress, since the second half of 2025"],
        ["Full Stack Web Development, 810 hours", "Gama Academy, first place in the front-end track", ""],
        ["Google Cloud Computing Foundations", "Four certificates: fundamentals, infrastructure, networking and security, data and AI", ""],
      ],
    },
    experiencia: {
      titulo: "Experience",
      itens: [
        ["Tax analyst", "Orienta Contabilidade (accounting firm)", "since Oct 2026"],
        ["Accounting analyst", "DCW Consultoria", "Feb 2025 to Oct 2026", "Tax calculation, SPED and other filings, reconciliations and invoice review."],
        ["Administrative and finance assistant", "Renata Fraga Hair Spa", "Jul 2024 to Feb 2025"],
        ["Real estate agent", "ImobLive Serviços Imobiliários", "Jan 2018 to Jul 2019"],
        ["Office assistant", "Accenture Brasil", "Jan 2016 to Jul 2017"],
        ["Foreign trade transport analyst", "Silmáquinas e Equipamentos", "Jan 2014 to Oct 2014"],
      ],
    },
  },
};
