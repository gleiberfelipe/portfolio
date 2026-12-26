import { useEffect, useState } from "react";
import { art, pokemon, regions, type Pokemon } from "./data";

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Três alternativas erradas, de preferência do mesmo tipo, para o contorno não entregar a resposta. */
function newRound(region: number, last?: Pokemon) {
  const pool = pokemon.filter((p) => p.region === region && p !== last);
  const answer = pick(pool);
  const options = [answer];
  const similar = pool.filter((p) => p.types[0] === answer.types[0]);
  while (options.length < 4) {
    const list = similar.filter((p) => !options.includes(p));
    options.push(pick(list.length ? list : pool.filter((p) => !options.includes(p))));
  }
  return { answer, options: options.sort((a, b) => a.name.localeCompare(b.name)) };
}

function savedBest() {
  try {
    return Number(localStorage.getItem("pokedex:recorde")) || 0;
  } catch {
    return 0;
  }
}

export function Quiz() {
  const [region, setRegion] = useState(0);
  const [round, setRound] = useState(() => newRound(0));
  const [guess, setGuess] = useState<Pokemon>();
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(savedBest);

  useEffect(() => {
    try {
      localStorage.setItem("pokedex:recorde", String(best));
    } catch {
      // Sem armazenamento, o recorde vale até fechar a página.
    }
  }, [best]);

  const answer = (p: Pokemon) => {
    const right = p === round.answer;
    setGuess(p);
    setStreak(right ? streak + 1 : 0);
    if (right && streak + 1 > best) setBest(streak + 1);
  };
  const next = (r = region) => {
    setRound(newRound(r, round.answer));
    setGuess(undefined);
  };

  return (
    <main className="quiz">
      <div className={guess ? "burst shown" : "burst"}>
        <img key={round.answer.id} src={art(round.answer.id)} alt={guess ? round.answer.name : "Silhueta de um Pokémon"} width="300" height="300" />
      </div>
      <div className="quiz-side">
        <h1>Quem é esse Pokémon?</h1>
        <p className="score"><span>Seguidos: <b>{streak}</b></span><span>Recorde: <b>{best}</b></span></p>
        <div className="options">
          {round.options.map((p) => (
            <button
              key={p.id}
              disabled={!!guess}
              className={guess && (p === round.answer ? "right" : p === guess ? "wrong" : "")}
              onClick={() => answer(p)}
            >{p.name}</button>
          ))}
        </div>
        <p role="status">{guess && (guess === round.answer ? `Isso, é ${round.answer.name}!` : `Não foi dessa vez. É ${round.answer.name}.`)}</p>
        {guess
          ? <button className="action" autoFocus onClick={() => next()}>Próximo</button>
          : (
            <label>Região
              <select value={region} onChange={(e) => { setRegion(Number(e.target.value)); next(Number(e.target.value)); }}>
                {regions.map((r, i) => <option key={r} value={i}>{r}</option>)}
              </select>
            </label>
          )}
      </div>
    </main>
  );
}
