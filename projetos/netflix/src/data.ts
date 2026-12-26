const images = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default" });
const covers = import.meta.glob<string>("./capas/*.webp", { eager: true, import: "default" });
export const cover = (id: string) => covers[`./capas/${id}.webp`];
/** Títulos com imagem larga, mostrados no topo da página inicial. */
export const highlights = ["stranger-things", "wandinha", "the-witcher", "casa-de-papel", "house-of-cards"];

export const poster = (id: string) => images[`./img/${id}.webp`];

export type Genre = "acao" | "crime" | "ficcao" | "drama" | "comedia" | "familia";
export type Kind = "filme" | "serie";

export const genres: Record<Genre, string> = {
  acao: "Ação e aventura",
  crime: "Crime e suspense",
  ficcao: "Ficção e fantasia",
  drama: "Drama",
  comedia: "Comédia",
  familia: "Para ver em família",
};

export type Title = {
  id: string;
  type: Kind;
  name: string;
  year: number;
  length: string;
  genre: Genre;
  text: string;
  cast: string;
};

export const titles: Title[] = [
  { id: "stranger-things", type: "serie", name: "Stranger Things", year: 2016, length: "5 temporadas", genre: "ficcao", cast: "Winona Ryder, Millie Bobby Brown, Finn Wolfhard", text: "O sumiço de um menino leva seus amigos a uma garota com poderes e a um laboratório cheio de segredos." },
  { id: "breaking-bad", type: "serie", name: "Breaking Bad", year: 2008, length: "5 temporadas", genre: "crime", cast: "Bryan Cranston, Aaron Paul, Anna Gunn", text: "Com um diagnóstico de câncer, um professor de química começa a fabricar drogas para garantir o futuro da família." },
  { id: "casa-de-papel", type: "serie", name: "La Casa de Papel", year: 2017, length: "5 partes", genre: "crime", cast: "Álvaro Morte, Úrsula Corberó, Pedro Alonso", text: "O Professor reúne oito ladrões para um plano ousado: entrar na Casa da Moeda da Espanha e imprimir o próprio dinheiro." },
  { id: "round-6", type: "serie", name: "Round 6", year: 2021, length: "3 temporadas", genre: "crime", cast: "Lee Jung-jae, Wi Ha-jun, Lee Byung-hun", text: "Pessoas endividadas aceitam competir em brincadeiras de criança. Quem perde não volta para casa." },
  { id: "wandinha", type: "serie", name: "Wandinha", year: 2022, length: "2 temporadas", genre: "ficcao", cast: "Jenna Ortega, Emma Myers, Hunter Doohan", text: "Na Escola Nunca Mais, Wandinha Addams investiga uma série de mortes que envolve o passado dos seus pais." },
  { id: "dark", type: "serie", name: "Dark", year: 2017, length: "3 temporadas", genre: "ficcao", cast: "Louis Hofmann, Karoline Eichhorn, Lisa Vicari", text: "Duas crianças desaparecem em uma cidade alemã, e a busca revela segredos de quatro famílias em épocas diferentes." },
  { id: "peaky-blinders", type: "serie", name: "Peaky Blinders", year: 2013, length: "6 temporadas", genre: "crime", cast: "Cillian Murphy, Paul Anderson, Sophie Rundle", text: "Depois da Primeira Guerra, Tommy Shelby comanda uma gangue de Birmingham e quer ir muito além dela." },
  { id: "arcane", type: "serie", name: "Arcane", year: 2021, length: "2 temporadas", genre: "ficcao", cast: "Hailee Steinfeld, Ella Purnell, Kevin Alejandro", text: "Duas irmãs acabam em lados opostos do conflito entre a rica Piltover e a oprimida Zaun." },
  { id: "the-witcher", type: "serie", name: "The Witcher", year: 2019, length: "4 temporadas", genre: "ficcao", cast: "Henry Cavill, Freya Allan, Anya Chalotra", text: "Geralt de Rívia caça monstros por dinheiro, até o destino ligar sua vida à de uma princesa." },
  { id: "better-call-saul", type: "serie", name: "Better Call Saul", year: 2015, length: "6 temporadas", genre: "crime", cast: "Bob Odenkirk, Rhea Seehorn, Jonathan Banks", text: "Antes de Breaking Bad, Jimmy McGill era um advogado tentando fazer a coisa certa. Quase sempre." },
  { id: "black-mirror", type: "serie", name: "Black Mirror", year: 2011, length: "7 temporadas", genre: "ficcao", cast: "Bryce Dallas Howard, Daniel Kaluuya, Hayley Atwell", text: "Cada episódio conta uma história diferente sobre o lado sombrio da tecnologia." },
  { id: "narcos", type: "serie", name: "Narcos", year: 2015, length: "3 temporadas", genre: "crime", cast: "Wagner Moura, Pedro Pascal, Boyd Holbrook", text: "Dois agentes americanos tentam derrubar Pablo Escobar e, depois dele, o cartel de Cali." },
  { id: "the-crown", type: "serie", name: "The Crown", year: 2016, length: "6 temporadas", genre: "drama", cast: "Claire Foy, Olivia Colman, Imelda Staunton", text: "O reinado de Elizabeth II, das escolhas de uma jovem rainha às crises que mudaram a família real." },
  { id: "gambito-da-rainha", type: "serie", name: "O Gambito da Rainha", year: 2020, length: "Minissérie", genre: "drama", cast: "Anya Taylor-Joy, Bill Camp, Marielle Heller", text: "Órfã, Beth Harmon descobre um talento raro para o xadrez e enfrenta os melhores do mundo e o próprio vício." },
  { id: "bridgerton", type: "serie", name: "Bridgerton", year: 2020, length: "4 temporadas", genre: "drama", cast: "Phoebe Dynevor, Regé-Jean Page, Jonathan Bailey", text: "Oito irmãos procuram o amor na alta sociedade de Londres, sob o olhar de uma cronista anônima." },
  { id: "cobra-kai", type: "serie", name: "Cobra Kai", year: 2018, length: "6 temporadas", genre: "comedia", cast: "Ralph Macchio, William Zabka, Xolo Maridueña", text: "Trinta anos depois do torneio, Johnny reabre o dojo Cobra Kai e reacende a rivalidade com Daniel." },
  { id: "sex-education", type: "serie", name: "Sex Education", year: 2019, length: "4 temporadas", genre: "comedia", cast: "Asa Butterfield, Gillian Anderson, Emma Mackey", text: "Filho de uma terapeuta sexual, o tímido Otis passa a dar conselhos aos colegas de escola." },
  { id: "mindhunter", type: "serie", name: "Mindhunter", year: 2017, length: "2 temporadas", genre: "crime", cast: "Jonathan Groff, Holt McCallany, Anna Torv", text: "Nos anos 70, dois agentes do FBI entrevistam assassinos em série para entender como eles pensam." },
  { id: "lupin", type: "serie", name: "Lupin", year: 2021, length: "4 partes", genre: "crime", cast: "Omar Sy, Ludivine Sagnier, Clotilde Hesme", text: "Inspirado em Arsène Lupin, Assane Diop planeja golpes para vingar a injustiça que seu pai sofreu." },
  { id: "tres-por-cento", type: "serie", name: "3%", year: 2016, length: "4 temporadas", genre: "ficcao", cast: "Bianca Comparato, João Miguel, Vaneza Oliveira", text: "Aos 20 anos, todos têm uma chance de deixar a miséria. Só três em cada cem passam no Processo." },
  { id: "house-of-cards", type: "serie", name: "House of Cards", year: 2013, length: "6 temporadas", genre: "drama", cast: "Kevin Spacey, Robin Wright, Michael Kelly", text: "Em Washington, um casal de políticos não mede esforços para chegar ao poder, nem para continuar nele." },
  { id: "interestelar", type: "filme", name: "Interestelar", year: 2014, length: "2h 49min", genre: "ficcao", cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", text: "Com a Terra morrendo, um ex-piloto deixa os filhos e atravessa um buraco de minhoca em busca de um novo lar para a humanidade." },
  { id: "a-origem", type: "filme", name: "A Origem", year: 2010, length: "2h 28min", genre: "ficcao", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", text: "Cobb rouba segredos dentro dos sonhos. Agora ele precisa fazer o contrário: plantar uma ideia sem que ninguém perceba." },
  { id: "poderoso-chefao", type: "filme", name: "O Poderoso Chefão", year: 1972, length: "2h 55min", genre: "crime", cast: "Marlon Brando, Al Pacino, James Caan", text: "Michael Corleone queria ficar longe dos negócios da família. Um atentado contra o pai muda tudo." },
  { id: "cidade-de-deus", type: "filme", name: "Cidade de Deus", year: 2002, length: "2h 10min", genre: "crime", cast: "Alexandre Rodrigues, Leandro Firmino, Phellipe Haagensen", text: "Buscapé cresce em meio à violência da favela e encontra na fotografia um jeito de contar o que vê." },
  { id: "cavaleiro-das-trevas", type: "filme", name: "Batman: O Cavaleiro das Trevas", year: 2008, length: "2h 32min", genre: "acao", cast: "Christian Bale, Heath Ledger, Aaron Eckhart", text: "O Coringa quer provar que qualquer pessoa pode ser corrompida, e escolhe Gotham para o teste." },
  { id: "ultimato", type: "filme", name: "Vingadores: Ultimato", year: 2019, length: "3h 1min", genre: "acao", cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson", text: "Depois da vitória de Thanos, os Vingadores que restaram arriscam uma última chance de trazer todos de volta." },
  { id: "mad-max", type: "filme", name: "Mad Max: Estrada da Fúria", year: 2015, length: "2h", genre: "acao", cast: "Tom Hardy, Charlize Theron, Nicholas Hoult", text: "Furiosa foge pelo deserto com as prisioneiras de um tirano, e Max entra no meio da perseguição." },
  { id: "john-wick", type: "filme", name: "John Wick: De Volta ao Jogo", year: 2014, length: "1h 41min", genre: "acao", cast: "Keanu Reeves, Michael Nyqvist, Alfie Allen", text: "Um assassino aposentado volta à ativa depois que levam seu carro e matam seu cachorro." },
  { id: "gladiador", type: "filme", name: "Gladiador", year: 2000, length: "2h 35min", genre: "acao", cast: "Russell Crowe, Joaquin Phoenix, Connie Nielsen", text: "Traído pelo novo imperador, um general romano vira escravo e busca vingança dentro da arena." },
  { id: "tropa-de-elite", type: "filme", name: "Tropa de Elite", year: 2007, length: "1h 55min", genre: "crime", cast: "Wagner Moura, André Ramiro, Caio Junqueira", text: "Às vésperas de ser pai, o capitão Nascimento procura um substituto para comandar sua equipe no BOPE." },
  { id: "clube-da-luta", type: "filme", name: "Clube da Luta", year: 1999, length: "2h 19min", genre: "drama", cast: "Edward Norton, Brad Pitt, Helena Bonham Carter", text: "Um homem com insônia conhece Tyler Durden e, juntos, criam um clube com regras bem específicas." },
  { id: "pulp-fiction", type: "filme", name: "Pulp Fiction: Tempo de Violência", year: 1994, length: "2h 34min", genre: "crime", cast: "John Travolta, Samuel L. Jackson, Uma Thurman", text: "Dois matadores, um boxeador e a esposa de um chefão se cruzam em histórias contadas fora de ordem." },
  { id: "titanic", type: "filme", name: "Titanic", year: 1997, length: "3h 14min", genre: "drama", cast: "Leonardo DiCaprio, Kate Winslet, Billy Zane", text: "Jack e Rose se apaixonam a bordo do navio que ninguém acreditava que pudesse afundar." },
  { id: "corra", type: "filme", name: "Corra!", year: 2017, length: "1h 44min", genre: "crime", cast: "Daniel Kaluuya, Allison Williams, Bradley Whitford", text: "Chris vai conhecer os pais da namorada. A gentileza exagerada da família esconde alguma coisa." },
  { id: "auto-da-compadecida", type: "filme", name: "O Auto da Compadecida", year: 2000, length: "1h 44min", genre: "comedia", cast: "Matheus Nachtergaele, Selton Mello, Fernanda Montenegro", text: "João Grilo e Chicó vivem de pequenos golpes no sertão, até terem de se explicar no juízo final." },
  { id: "divertida-mente", type: "filme", name: "Divertida Mente", year: 2015, length: "1h 35min", genre: "familia", cast: "Amy Poehler, Phyllis Smith, Richard Kind", text: "Alegria, Tristeza, Raiva, Medo e Nojinho tentam ajudar Riley a enfrentar a mudança de cidade." },
  { id: "viva", type: "filme", name: "Viva: A Vida é uma Festa", year: 2017, length: "1h 45min", genre: "familia", cast: "Anthony Gonzalez, Gael García Bernal, Benjamin Bratt", text: "Miguel sonha em ser músico e vai parar na Terra dos Mortos, onde descobre a história da própria família." },
  { id: "aranhaverso", type: "filme", name: "Homem-Aranha no Aranhaverso", year: 2018, length: "1h 57min", genre: "familia", cast: "Shameik Moore, Jake Johnson, Hailee Steinfeld", text: "Miles Morales ainda está aprendendo a usar seus poderes quando encontra outros heróis como ele, vindos de outras dimensões." },
  { id: "shrek", type: "filme", name: "Shrek", year: 2001, length: "1h 30min", genre: "familia", cast: "Mike Myers, Eddie Murphy, Cameron Diaz", text: "Para ter o pântano de volta, um ogro aceita resgatar uma princesa, com um burro falante de companhia." },
  { id: "chihiro", type: "filme", name: "A Viagem de Chihiro", year: 2001, length: "2h 5min", genre: "familia", cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki", text: "Para salvar os pais, Chihiro trabalha em uma casa de banhos frequentada por espíritos." },
  { id: "homem-aranha", type: "filme", name: "Homem-Aranha: Sem Volta para Casa", year: 2021, length: "2h 28min", genre: "acao", cast: "Tom Holland, Zendaya, Benedict Cumberbatch", text: "Com a identidade revelada, Peter pede ajuda ao Doutor Estranho. O feitiço dá errado e traz visitantes de outros universos." },
  { id: "duna", type: "filme", name: "Duna", year: 2021, length: "2h 35min", genre: "ficcao", cast: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac", text: "A família de Paul Atreides assume o controle de Arrakis, o planeta deserto de onde sai a substância mais valiosa do universo." },
  { id: "parasita", type: "filme", name: "Parasita", year: 2019, length: "2h 12min", genre: "drama", cast: "Song Kang-ho, Choi Woo-shik, Park So-dam", text: "Uma família sem dinheiro consegue, um por um, emprego na casa de uma família rica. Até que a farsa sai do controle." },
  { id: "cruella", type: "filme", name: "Cruella", year: 2021, length: "2h 14min", genre: "familia", cast: "Emma Stone, Emma Thompson, Joel Fry", text: "Na Londres punk dos anos 70, a jovem Estella quer viver de moda e bate de frente com a estilista mais temida da cidade." },
  { id: "matrix", type: "filme", name: "Matrix Resurrections", year: 2021, length: "2h 28min", genre: "ficcao", cast: "Keanu Reeves, Carrie-Anne Moss, Yahya Abdul-Mateen II", text: "Thomas Anderson leva uma vida comum, mas sonhos estranhos o fazem duvidar do que é real. É hora de seguir o coelho branco outra vez." },
  { id: "casa-gucci", type: "filme", name: "Casa Gucci", year: 2021, length: "2h 38min", genre: "crime", cast: "Lady Gaga, Adam Driver, Al Pacino", text: "Patrizia Reggiani se casa com o herdeiro da Gucci. A ambição dela muda o rumo da família e termina em crime." },
  { id: "minha-mae", type: "filme", name: "Minha Mãe é uma Peça 3", year: 2019, length: "1h 51min", genre: "comedia", cast: "Paulo Gustavo, Mariana Xavier, Rodrigo Pandolfo", text: "Dona Hermínia precisa se reinventar: a filha está grávida, o filho vai casar e o ex-marido virou vizinho." },
  { id: "mulher-maravilha", type: "filme", name: "Mulher-Maravilha 1984", year: 2020, length: "2h 31min", genre: "acao", cast: "Gal Gadot, Chris Pine, Kristen Wiig", text: "Nos anos 80, uma pedra antiga realiza desejos e cobra caro por eles. Diana enfrenta Max Lord e a Mulher-Leopardo." },
  { id: "spencer", type: "filme", name: "Spencer", year: 2021, length: "1h 57min", genre: "drama", cast: "Kristen Stewart, Timothy Spall, Sally Hawkins", text: "Durante um Natal com a família real, Diana decide que não quer mais aquela vida nem aquele casamento." },
  { id: "sing", type: "filme", name: "Sing: Quem Canta Seus Males Espanta", year: 2016, length: "1h 48min", genre: "familia", cast: "Matthew McConaughey, Reese Witherspoon, Scarlett Johansson", text: "Para salvar seu teatro, o coala Buster Moon organiza um concurso de canto e reúne os talentos mais improváveis da cidade." },
  { id: "circulo-de-fogo", type: "filme", name: "Círculo de Fogo", year: 2013, length: "2h 11min", genre: "acao", cast: "Charlie Hunnam, Rinko Kikuchi, Idris Elba", text: "Monstros gigantes saem do mar, e a humanidade responde com robôs do mesmo tamanho, comandados por dois pilotos." },
  { id: "monster-hunter", type: "filme", name: "Monster Hunter", year: 2020, length: "1h 43min", genre: "acao", cast: "Milla Jovovich, Tony Jaa, Ron Perlman", text: "Uma tempestade leva a capitã Artemis e seus soldados para um mundo dominado por monstros enormes." },
];

export const byId = (id: string) => titles.find((t) => t.id === id);

export const trailerUrl = (t: Title) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${t.name} ${t.type} ${t.year} trailer`)}`;

export const profiles = [
  { id: "gleiber", name: "Gleiber", color: "#e50914" },
  { id: "visita", name: "Visita", color: "#2f7de1" },
  { id: "familia", name: "Família", color: "#e8a317" },
];
export type Profile = (typeof profiles)[number];
