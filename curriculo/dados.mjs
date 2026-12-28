// Textos do currículo. Depois de editar, rode `npm run curriculo` para refazer as páginas, os PDFs e os arquivos do Word.
//
// O formato é pensado para sistemas de triagem (Gupy e outros ATS): uma coluna, títulos de seção comuns,
// datas em MM/AAAA só ao lado dos cargos e do curso, e apenas tecnologias que aparecem no código dos projetos.
const PORTFOLIO = "https://gleiberfelipe.github.io/portfolio/";
const site = (id) => `${PORTFOLIO}#/site/${id}`;
const GDASH = "https://github.com/gleiberfelipe/desafio-gdash-2025-02";

const links = [
  ["gleiberfelipe.github.io/portfolio", PORTFOLIO],
  ["github.com/gleiberfelipe", "https://github.com/gleiberfelipe"],
  ["linkedin.com/in/gleiber-coelho-40ba6927", "https://www.linkedin.com/in/gleiber-coelho-40ba6927/"],
];
const email = ["gleiberfelipe@hotmail.com", "mailto:gleiberfelipe@hotmail.com"];
const whatsapp = "https://wa.me/5531991326989";

export const idiomas = {
  pt: {
    html: "pt-BR",
    pagina: "index.html",
    arquivo: "Gleiber-Coelho-Curriculo",
    titulo: "Currículo de Gleiber Coelho, desenvolvedor front-end",
    descricao: "Currículo de Gleiber Coelho, desenvolvedor front-end em React, Next.js e TypeScript.",
    voltar: "Portfólio",
    baixar: "Baixar",
    cargo: "Desenvolvedor Front-End | React, Next.js, TypeScript",
    contatos: [[["Santa Luzia, Minas Gerais"], ["(31) 99132-6989", whatsapp], email], links],
    resumo: {
      titulo: "Resumo profissional",
      texto: "Desenvolvedor front-end com projetos próprios publicados em React, Next.js e TypeScript. Faço interfaces responsivas a partir do Figma, crio componentes reutilizáveis, integro APIs REST e, quando o projeto pede, desenvolvo também o back-end em Node.js e o banco de dados. Trabalho como analista fiscal e uso Python para automatizar tarefas da área.",
    },
    habilidades: {
      titulo: "Habilidades técnicas",
      itens: [
        ["Front-end", "React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Redux Toolkit, React Router, design responsivo"],
        ["Estilo e interface", "Tailwind CSS, Styled Components, Sass, Framer Motion, Radix UI, Figma"],
        ["Back-end", "Node.js, Express, NestJS, APIs REST, webhooks"],
        ["Banco de dados", "PostgreSQL, MySQL, MongoDB, Supabase, Prisma, Drizzle ORM"],
        ["Testes e deploy", "Vitest, Jest, Testing Library, testes automatizados, Git, GitHub, GitHub Actions (CI/CD), Docker, Vercel, AWS Amplify"],
        ["Automação", "Python, Selenium, pandas, openpyxl"],
      ],
    },
    projetos: {
      titulo: "Projetos",
      itens: [
        {
          nome: "WardScout, site de estatísticas de League of Legends",
          link: ["wardscout.com", "https://wardscout.com"],
          pontos: [
            "Criei e publiquei o site, em português e inglês, com busca de jogadores, histórico e partida ao vivo.",
            "Integrei a API REST da Riot pelo servidor, com cache e controle do limite de chamadas.",
            "Montei a coleta agendada de partidas em PostgreSQL, que gera tier list, builds e confrontos.",
            "Fiz um app para Windows em Electron e testes automatizados dos cálculos em Vitest.",
          ],
          tec: "Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Drizzle ORM, Vitest, Vercel",
        },
        {
          nome: "Automações para a área fiscal",
          pontos: [
            "Coleta de notas de serviço (NFS-e) no Emissor Nacional para uma planilha Excel.",
            "Geração de planilha Excel a partir de uma pasta com vários arquivos XML.",
            "Verificação de DANFEs canceladas na SEFAZ.",
            "Emissão de guias de ICMS no SIARE, o sistema da Receita Estadual de Minas Gerais.",
            "Cadastro de empresas no BHISS, o sistema de ISS da Prefeitura de Belo Horizonte.",
          ],
          tec: "Python, Selenium, pandas, openpyxl",
        },
        {
          nome: "Barber Shop, agendamento em barbearias",
          link: ["ver projeto", site("barbershop")],
          texto: "Reserva de horários compartilhada em banco de dados, com cancelamento e avaliações.",
          tec: "React, TypeScript, Supabase, PostgreSQL",
        },
        {
          nome: "Comércio Gadgets, loja virtual",
          link: ["ver projeto", site("ecommerce")],
          texto: "Carrinho, cupom, pedidos e painel administrativo. Projeto final da Gama Academy, em dupla: fiz o front-end e a integração com a API.",
          tec: "React, TypeScript, Redux, Styled Components, Node.js, MySQL",
        },
        {
          nome: "Desafio técnico GDASH, painel de clima",
          link: ["ver código", GDASH],
          texto: "Coleta de dados em Python, fila em RabbitMQ, worker em Go e API REST em NestJS.",
          tec: "React, NestJS, MongoDB, RabbitMQ, Docker",
        },
      ],
    },
    experiencia: {
      titulo: "Experiência profissional",
      itens: [
        ["Analista fiscal", "Orienta Contabilidade", "10/2026 - atual"],
        ["Analista contábil", "DCW Consultoria", "02/2025 - 10/2026", "Apuração de ICMS, IPI, PIS, COFINS, IRPJ e CSLL, SPED Fiscal, EFD, ECD e DCTF, conciliações e revisão de notas fiscais."],
        ["Auxiliar administrativo financeiro", "Renata Fraga Hair Spa", "07/2024 - 02/2025"],
        ["Corretor de imóveis", "ImobLive Serviços Imobiliários", "01/2018 - 07/2019"],
        ["Auxiliar de escritório", "Accenture Brasil", "01/2016 - 07/2017"],
      ],
    },
    formacao: {
      titulo: "Formação acadêmica",
      itens: [
        ["Tecnólogo em Análise e Desenvolvimento de Sistemas", "Centro Universitário Unihorizontes", "2º semestre de 2025 - em andamento"],
      ],
    },
    cursos: {
      titulo: "Cursos e certificações",
      itens: [
        "Desenvolvimento Web Full Stack, 810 horas, Gama Academy. Primeiro lugar da turma com ênfase em front-end.",
        "Google Cloud Computing Foundations: fundamentos, infraestrutura, redes e segurança, dados e IA.",
      ],
    },
    linguas: { titulo: "Idiomas", texto: "Português nativo. Inglês avançado." },
    tecnologias: "Tecnologias",
  },
  en: {
    html: "en",
    pagina: "en.html",
    arquivo: "Gleiber-Coelho-Resume",
    titulo: "Gleiber Coelho, front-end developer: résumé",
    descricao: "Résumé of Gleiber Coelho, front-end developer working with React, Next.js and TypeScript.",
    voltar: "Portfolio",
    baixar: "Download",
    cargo: "Front-End Developer | React, Next.js, TypeScript",
    contatos: [[["Santa Luzia, Minas Gerais, Brazil"], ["+55 31 99132-6989", whatsapp], email], links],
    resumo: {
      titulo: "Professional Summary",
      texto: "Front-end developer with my own live projects in React, Next.js and TypeScript. I build responsive interfaces from Figma designs, create reusable components, integrate REST APIs and, when a project needs it, also develop the Node.js back end and the database. I work as a tax analyst and use Python to automate tasks in that field.",
    },
    habilidades: {
      titulo: "Technical Skills",
      itens: [
        ["Front end", "React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Redux Toolkit, React Router, responsive design"],
        ["Styling and UI", "Tailwind CSS, Styled Components, Sass, Framer Motion, Radix UI, Figma"],
        ["Back end", "Node.js, Express, NestJS, REST APIs, webhooks"],
        ["Databases", "PostgreSQL, MySQL, MongoDB, Supabase, Prisma, Drizzle ORM"],
        ["Testing, deploy", "Vitest, Jest, Testing Library, automated testing, Git, GitHub, GitHub Actions (CI/CD), Docker, Vercel, AWS Amplify"],
        ["Automation", "Python, Selenium, pandas, openpyxl"],
      ],
    },
    projetos: {
      titulo: "Projects",
      itens: [
        {
          nome: "WardScout, League of Legends stats site",
          link: ["wardscout.com", "https://wardscout.com"],
          pontos: [
            "Created and launched the site in English and Portuguese, with player search, match history and live games.",
            "Integrated the Riot REST API on the server, with caching and rate-limit control.",
            "Built scheduled match collection on PostgreSQL that produces tier lists, builds and matchups.",
            "Made a Windows app in Electron and automated tests for the calculations in Vitest.",
          ],
          tec: "Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Drizzle ORM, Vitest, Vercel",
        },
        {
          nome: "Automations for tax work",
          pontos: [
            "Collection of service invoices (NFS-e) from Brazil's national portal into an Excel spreadsheet.",
            "Excel spreadsheet generation from a folder of XML files.",
            "Checks for cancelled invoices (DANFE) on the state tax authority (SEFAZ) website.",
            "Issuing of state VAT (ICMS) payment slips on SIARE, the Minas Gerais tax system.",
            "Company registration on BHISS, the Belo Horizonte city service tax system.",
          ],
          tec: "Python, Selenium, pandas, openpyxl",
        },
        {
          nome: "Barber Shop, appointment booking",
          link: ["view project", site("barbershop")],
          texto: "Booking with a shared schedule in a database, cancellations and reviews.",
          tec: "React, TypeScript, Supabase, PostgreSQL",
        },
        {
          nome: "Comércio Gadgets, online store",
          link: ["view project", site("ecommerce")],
          texto: "Cart, coupons, orders and an admin panel. Gama Academy final project, built in a pair: I did the front end and the API integration.",
          tec: "React, TypeScript, Redux, Styled Components, Node.js, MySQL",
        },
        {
          nome: "GDASH technical challenge, weather dashboard",
          link: ["view code", GDASH],
          texto: "Data collection in Python, a RabbitMQ queue, a Go worker and a REST API in NestJS.",
          tec: "React, NestJS, MongoDB, RabbitMQ, Docker",
        },
      ],
    },
    experiencia: {
      titulo: "Work Experience",
      itens: [
        ["Tax Analyst", "Orienta Contabilidade", "10/2026 - Present"],
        ["Accounting Analyst", "DCW Consultoria", "02/2025 - 10/2026", "Brazilian tax calculation and filings (ICMS, IPI, PIS, COFINS, IRPJ, CSLL, SPED, ECD, DCTF), reconciliations and invoice review."],
        ["Administrative and Finance Assistant", "Renata Fraga Hair Spa", "07/2024 - 02/2025"],
        ["Real Estate Agent", "ImobLive Serviços Imobiliários", "01/2018 - 07/2019"],
        ["Office Assistant", "Accenture Brasil", "01/2016 - 07/2017"],
      ],
    },
    formacao: {
      titulo: "Education",
      itens: [
        ["Technology Degree in Systems Analysis and Development", "Centro Universitário Unihorizontes", "second half of 2025 - in progress"],
      ],
    },
    cursos: {
      titulo: "Courses and Certifications",
      itens: [
        "Full Stack Web Development, 810 hours, Gama Academy. First place in the front-end track.",
        "Google Cloud Computing Foundations: fundamentals, infrastructure, networking and security, data and AI.",
      ],
    },
    linguas: { titulo: "Languages", texto: "Native Portuguese. Advanced English." },
    tecnologias: "Technologies",
  },
};
