const images = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default" });
export const poster = (id: string) => images[`./img/${id}.webp`];

export type Genre = "acao" | "drama" | "familia";

export const genres: Record<Genre, string> = {
  acao: "Ação e aventura",
  drama: "Drama",
  familia: "Para ver em família",
};

export type Title = {
  id: string;
  name: string;
  year: number;
  length: string;
  genre: Genre;
  text: string;
  cast: string;
};

export const titles: Title[] = [
  { id: "house-of-cards", name: "House of Cards", year: 2013, length: "6 temporadas", genre: "drama", cast: "Kevin Spacey, Robin Wright, Michael Kelly", text: "Em Washington, um casal de políticos não mede esforços para chegar ao poder, nem para continuar nele." },
  { id: "homem-aranha", name: "Homem-Aranha: Sem Volta para Casa", year: 2021, length: "2h 28min", genre: "acao", cast: "Tom Holland, Zendaya, Benedict Cumberbatch", text: "Com a identidade revelada, Peter pede ajuda ao Doutor Estranho. O feitiço dá errado e traz visitantes de outros universos." },
  { id: "duna", name: "Duna", year: 2021, length: "2h 35min", genre: "acao", cast: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac", text: "A família de Paul Atreides assume o controle de Arrakis, o planeta deserto de onde sai a substância mais valiosa do universo." },
  { id: "parasita", name: "Parasita", year: 2019, length: "2h 12min", genre: "drama", cast: "Song Kang-ho, Choi Woo-shik, Park So-dam", text: "Uma família sem dinheiro consegue, um por um, emprego na casa de uma família rica. Até que a farsa sai do controle." },
  { id: "cruella", name: "Cruella", year: 2021, length: "2h 14min", genre: "familia", cast: "Emma Stone, Emma Thompson, Joel Fry", text: "Na Londres punk dos anos 70, a jovem Estella quer viver de moda e bate de frente com a estilista mais temida da cidade." },
  { id: "matrix", name: "Matrix Resurrections", year: 2021, length: "2h 28min", genre: "acao", cast: "Keanu Reeves, Carrie-Anne Moss, Yahya Abdul-Mateen II", text: "Thomas Anderson leva uma vida comum, mas sonhos estranhos o fazem duvidar do que é real. É hora de seguir o coelho branco outra vez." },
  { id: "casa-gucci", name: "Casa Gucci", year: 2021, length: "2h 38min", genre: "drama", cast: "Lady Gaga, Adam Driver, Al Pacino", text: "Patrizia Reggiani se casa com o herdeiro da Gucci. A ambição dela muda o rumo da família e termina em crime." },
  { id: "minha-mae", name: "Minha Mãe é uma Peça 3", year: 2019, length: "1h 51min", genre: "familia", cast: "Paulo Gustavo, Mariana Xavier, Rodrigo Pandolfo", text: "Dona Hermínia precisa se reinventar: a filha está grávida, o filho vai casar e o ex-marido virou vizinho." },
  { id: "mulher-maravilha", name: "Mulher-Maravilha 1984", year: 2020, length: "2h 31min", genre: "acao", cast: "Gal Gadot, Chris Pine, Kristen Wiig", text: "Nos anos 80, uma pedra antiga realiza desejos e cobra caro por eles. Diana enfrenta Max Lord e a Mulher-Leopardo." },
  { id: "spencer", name: "Spencer", year: 2021, length: "1h 57min", genre: "drama", cast: "Kristen Stewart, Timothy Spall, Sally Hawkins", text: "Durante um Natal com a família real, Diana decide que não quer mais aquela vida nem aquele casamento." },
  { id: "sing", name: "Sing: Quem Canta Seus Males Espanta", year: 2016, length: "1h 48min", genre: "familia", cast: "Matthew McConaughey, Reese Witherspoon, Scarlett Johansson", text: "Para salvar seu teatro, o coala Buster Moon organiza um concurso de canto e reúne os talentos mais improváveis da cidade." },
  { id: "circulo-de-fogo", name: "Círculo de Fogo", year: 2013, length: "2h 11min", genre: "acao", cast: "Charlie Hunnam, Rinko Kikuchi, Idris Elba", text: "Monstros gigantes saem do mar, e a humanidade responde com robôs do mesmo tamanho, comandados por dois pilotos." },
  { id: "monster-hunter", name: "Monster Hunter", year: 2020, length: "1h 43min", genre: "acao", cast: "Milla Jovovich, Tony Jaa, Ron Perlman", text: "Uma tempestade leva a capitã Artemis e seus soldados para um mundo dominado por monstros enormes." },
];

export const byId = (id: string) => titles.find((t) => t.id === id);

export const trailerUrl = (t: Title) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${t.name} ${t.year} trailer`)}`;

export const profiles = [
  { id: "gleiber", name: "Gleiber", color: "#e50914" },
  { id: "visita", name: "Visita", color: "#2f7de1" },
  { id: "familia", name: "Família", color: "#e8a317" },
];
export type Profile = (typeof profiles)[number];
