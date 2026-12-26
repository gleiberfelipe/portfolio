import raw from "./pokemon.json";

/** Mesma ordem do PokéAPI: o tipo 1 é Normal, o 18 é Fada. */
export const types = [
  { name: "Normal", color: "#b9b7a4" },
  { name: "Lutador", color: "#e08457" },
  { name: "Voador", color: "#9dbcf0" },
  { name: "Venenoso", color: "#c184d6" },
  { name: "Terra", color: "#dcb566" },
  { name: "Pedra", color: "#c5b182" },
  { name: "Inseto", color: "#b3cc4b" },
  { name: "Fantasma", color: "#9d8fd0" },
  { name: "Aço", color: "#9fc0cc" },
  { name: "Fogo", color: "#ff9450" },
  { name: "Água", color: "#6fb4f5" },
  { name: "Planta", color: "#7ecb74" },
  { name: "Elétrico", color: "#f8d23c" },
  { name: "Psíquico", color: "#fb8aa8" },
  { name: "Gelo", color: "#8edcdc" },
  { name: "Dragão", color: "#8f9cf2" },
  { name: "Sombrio", color: "#a39a94" },
  { name: "Fada", color: "#f3a9dc" },
];

export const regions = ["Kanto", "Johto", "Hoenn", "Sinnoh", "Unova", "Kalos", "Alola", "Galar", "Paldea"];
export const statNames = ["HP", "Ataque", "Defesa", "Ataque especial", "Defesa especial", "Velocidade"];

/** Linha: tipo que ataca. Coluna: tipo que defende. */
const effect = [
  [1,1,1,1,1,0.5,1,0,0.5,1,1,1,1,1,1,1,1,1], [2,1,0.5,0.5,1,2,0.5,0,2,1,1,1,1,0.5,2,1,2,0.5], [1,2,1,1,1,0.5,2,1,0.5,1,1,2,0.5,1,1,1,1,1],
  [1,1,1,0.5,0.5,0.5,1,0.5,0,1,1,2,1,1,1,1,1,2], [1,1,0,2,1,2,0.5,1,2,2,1,0.5,2,1,1,1,1,1], [1,0.5,2,1,0.5,1,2,1,0.5,2,1,1,1,1,2,1,1,1],
  [1,0.5,0.5,0.5,1,1,1,0.5,0.5,0.5,1,2,1,2,1,1,2,0.5], [0,1,1,1,1,1,1,2,1,1,1,1,1,2,1,1,0.5,1], [1,1,1,1,1,2,1,1,0.5,0.5,0.5,1,0.5,1,2,1,1,2],
  [1,1,1,1,1,0.5,2,1,2,0.5,0.5,2,1,1,2,0.5,1,1], [1,1,1,1,2,2,1,1,1,2,0.5,0.5,1,1,1,0.5,1,1], [1,1,0.5,0.5,2,2,0.5,1,0.5,0.5,2,0.5,1,1,1,0.5,1,1],
  [1,1,2,1,0,1,1,1,1,1,2,0.5,0.5,1,1,0.5,1,1], [1,2,1,2,1,1,1,1,0.5,1,1,1,1,0.5,1,1,0,1], [1,1,2,1,2,1,1,1,0.5,0.5,0.5,2,1,1,0.5,2,1,1],
  [1,1,1,1,1,1,1,1,0.5,1,1,1,1,1,1,2,1,0], [1,0.5,1,1,1,1,1,2,1,1,1,1,1,2,1,1,0.5,0.5], [1,2,1,0.5,1,1,1,1,0.5,0.5,1,1,1,1,1,2,2,1],
];

type Row = [name: string, types: number[], stats: number[], height: number, weight: number, generation: number, from: number, level: number, rarity: number];

export const pokemon = (raw as unknown as Row[]).map(([name, typeIds, stats, height, weight, generation, from, level, rarity], i) => ({
  id: i + 1,
  name,
  types: typeIds.map((t) => t - 1),
  stats,
  total: stats.reduce((a, b) => a + b),
  height: height / 10,
  weight: weight / 10,
  region: generation - 1,
  from,
  /** Nível em que evolui. Zero quando a evolução pede outra condição. */
  level,
  rarity: ["", "Lendário", "Mítico"][rarity],
}));
export type Pokemon = (typeof pokemon)[number];

export const byId = (id: number): Pokemon | undefined => pokemon[id - 1];
export const art = (id: number) => `./art/${id}.webp`;
export const number = (id: number) => `Nº ${String(id).padStart(4, "0")}`;

export const weaknesses = (p: Pokemon) =>
  types.flatMap((type, i) => {
    const times = p.types.reduce((n, own) => n * effect[i][own], 1);
    return times > 1 ? [{ ...type, times }] : [];
  });

/** A linha evolutiva em etapas: [[Eevee], [Vaporeon, Jolteon, ...]]. */
export function evolutions(p: Pokemon) {
  let first = p;
  while (byId(first.from)) first = byId(first.from)!;
  const stages: Pokemon[][] = [[first]];
  for (;;) {
    const ids = stages[stages.length - 1].map((x) => x.id);
    const next = pokemon.filter((x) => ids.includes(x.from));
    if (!next.length) return stages;
    stages.push(next);
  }
}
