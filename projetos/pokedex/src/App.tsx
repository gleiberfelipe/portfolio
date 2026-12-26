import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { memo, useDeferredValue, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { art, byId, evolutions, number, pokemon, regions, statNames, types, weaknesses, type Pokemon } from "./data";
import { Quiz } from "./Quiz";

const tint = (p: Pokemon) => ({ "--tint": types[p.types[0]].color }) as CSSProperties;

/** O endereço guarda a tela: #/25 abre o Pikachu e #/quiz abre o jogo. */
function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return hash.replace(/^#\/?/, "");
}

function useCaught() {
  const [caught, setCaught] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("pokedex:capturados") ?? "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("pokedex:capturados", JSON.stringify(caught));
    } catch {
      // Sem armazenamento, vale até fechar a página.
    }
  }, [caught]);
  const toggle = (id: number) => setCaught((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  return { caught, toggle };
}

function Ball({ filled }: { filled: boolean }) {
  return (
    <svg className="ball" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={filled ? "#fff" : "none"} />
      {filled && <path d="M2 12a10 10 0 0 1 20 0z" fill="#d92b3a" />}
      <path d="M2 12h20" />
      <circle cx="12" cy="12" r="10" fill="none" />
      <circle cx="12" cy="12" r="3.2" fill="#fff" />
    </svg>
  );
}

const Types = ({ p }: { p: Pokemon }) => <span className="types">{p.types.map((t) => types[t].name).join(" e ")}</span>;

const Card = memo(function Card({ p, caught }: { p: Pokemon; caught: boolean }) {
  return (
    <li>
      <a className="card" href={`#/${p.id}`} style={tint(p)}>
        <span className="num">{number(p.id)}</span>
        {caught && <span className="mark"><Ball filled /><span className="sr">Capturado</span></span>}
        <img src={art(p.id)} alt="" width="300" height="300" loading="lazy" />
        <strong>{p.name}</strong>
        <Types p={p} />
      </a>
    </li>
  );
});

function Details({ p, caught, onToggle }: { p: Pokemon; caught: boolean; onToggle: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => { location.hash = "/"; };
  const go = (id: number) => { if (byId(id)) location.hash = `/${id}`; };
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  useEffect(() => { ref.current?.scrollTo(0, 0); }, [p]);
  const stages = evolutions(p);

  return (
    <dialog
      ref={ref}
      className="details"
      style={tint(p)}
      aria-labelledby="nome"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(p.id - 1);
        if (e.key === "ArrowRight") go(p.id + 1);
      }}
    >
      <div className="stage">
        <div className="stage-bar">
          <button className="icon" onClick={() => go(p.id - 1)} disabled={p.id === 1} aria-label="Pokémon anterior"><ChevronLeft /></button>
          <button className="icon" onClick={() => go(p.id + 1)} disabled={p.id === pokemon.length} aria-label="Próximo Pokémon"><ChevronRight /></button>
          <button className="icon" onClick={close} aria-label="Fechar"><X /></button>
        </div>
        <img key={p.id} src={art(p.id)} alt={p.name} width="300" height="300" />
        <div>
          <p className="num">{number(p.id)}</p>
          <h2 id="nome">{p.name}</h2>
          <p><Types p={p} />{p.rarity && <b className="rarity">{p.rarity}</b>}</p>
          <button className="catch" aria-pressed={caught} onClick={onToggle}><Ball filled={caught} />{caught ? "Capturado" : "Capturar"}</button>
        </div>
      </div>
      <div className="info">
        <dl className="facts">
          <div><dt>Altura</dt><dd>{p.height.toLocaleString("pt-BR")} m</dd></div>
          <div><dt>Peso</dt><dd>{p.weight.toLocaleString("pt-BR")} kg</dd></div>
          <div><dt>Região</dt><dd>{regions[p.region]}</dd></div>
        </dl>
        <section>
          <h3>Atributos</h3>
          <dl className="stats">
            {p.stats.map((value, i) => (
              <div key={statNames[i]}>
                <dt>{statNames[i]}</dt>
                <dd>{value}</dd>
                <span aria-hidden="true"><i style={{ width: `${Math.min(100, value / 1.8)}%` }} /></span>
              </div>
            ))}
            <div><dt>Total</dt><dd>{p.total}</dd></div>
          </dl>
        </section>
        <section>
          <h3>Fraquezas</h3>
          <ul className="weak">
            {weaknesses(p).map((w) => <li key={w.name} style={{ background: w.color }}>{w.name}{w.times === 4 && <b> 4×</b>}</li>)}
          </ul>
        </section>
        <section>
          <h3>Evolução</h3>
          {stages.length === 1 ? <p>{p.name} não evolui.</p> : (
            <ol className="evolution">
              {stages.map((stage, i) => (
                <li key={i}>
                  {stage.map((e) => (
                    <a key={e.id} href={`#/${e.id}`} aria-current={e.id === p.id ? "true" : undefined}>
                      <img src={art(e.id)} alt="" width="300" height="300" />
                      <strong>{e.name}</strong>
                      {i > 0 && <small>{e.level ? `Nível ${e.level}` : "Condição especial"}</small>}
                    </a>
                  ))}
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </dialog>
  );
}

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const orders = {
  id: { name: "Número", by: (a: Pokemon, b: Pokemon) => a.id - b.id },
  name: { name: "Nome", by: (a: Pokemon, b: Pokemon) => a.name.localeCompare(b.name) },
  total: { name: "Mais fortes", by: (a: Pokemon, b: Pokemon) => b.total - a.total },
  height: { name: "Mais altos", by: (a: Pokemon, b: Pokemon) => b.height - a.height },
};
const PAGE = 60;

export function App() {
  const hash = useHash();
  const { caught, toggle } = useCaught();
  const [query, setQuery] = useState("");
  const [type, setType] = useState<number>();
  const [region, setRegion] = useState("");
  const [order, setOrder] = useState<keyof typeof orders>("id");
  const [onlyCaught, setOnlyCaught] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const more = useRef<HTMLDivElement>(null);
  const q = useDeferredValue(plain(query.trim()));

  const found = useMemo(() => pokemon
    .filter((p) =>
      (!q || plain(p.name).includes(q) || String(p.id) === q.replace(/^#?0*/, "")) &&
      (type === undefined || p.types.includes(type)) &&
      (!region || p.region === Number(region)) &&
      (!onlyCaught || caught.includes(p.id)))
    .sort(orders[order].by), [q, type, region, onlyCaught, order, caught]);

  useEffect(() => setLimit(PAGE), [q, type, region, onlyCaught, order]);
  useEffect(() => {
    const el = more.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setLimit((n) => n + PAGE); }, { rootMargin: "900px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [limit, found, hash]);

  const clear = () => { setQuery(""); setType(undefined); setRegion(""); setOnlyCaught(false); };
  const quiz = hash === "quiz";
  const open = byId(Number(hash));

  return (
    <>
      <header>
        <a className="brand" href="#/"><Ball filled />Pokédex</a>
        <nav aria-label="Telas">
          <a href="#/" aria-current={quiz ? undefined : "page"}>Pokémon</a>
          <a href="#/quiz" aria-current={quiz ? "page" : undefined}>Quem é?</a>
        </nav>
      </header>

      {quiz ? <Quiz /> : (
        <main>
          <div className="intro">
            <h1>Encontre qualquer um dos {pokemon.length.toLocaleString("pt-BR")} Pokémon</h1>
            <label className="search">
              <Search aria-hidden="true" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nome ou número" aria-label="Buscar por nome ou número" />
            </label>
          </div>
          <div className="type-list" role="group" aria-label="Filtrar por tipo">
            {types.map((t, i) => (
              <button key={t.name} style={{ background: t.color }} aria-pressed={type === i} onClick={() => setType(type === i ? undefined : i)}>{t.name}</button>
            ))}
          </div>
          <div className="filters">
            <label>Região
              <select value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="">Todas</option>
                {regions.map((r, i) => <option key={r} value={i}>{r}</option>)}
              </select>
            </label>
            <label>Ordem
              <select value={order} onChange={(e) => setOrder(e.target.value as keyof typeof orders)}>
                {Object.entries(orders).map(([key, o]) => <option key={key} value={key}>{o.name}</option>)}
              </select>
            </label>
            <button className="caught" aria-pressed={onlyCaught} onClick={() => setOnlyCaught(!onlyCaught)}>
              <Ball filled={onlyCaught} />Capturados: {caught.length}
            </button>
            <p role="status">{found.length === 1 ? "1 encontrado" : `${found.length.toLocaleString("pt-BR")} encontrados`}</p>
          </div>
          {found.length ? (
            <ul className="grid">{found.slice(0, limit).map((p) => <Card key={p.id} p={p} caught={caught.includes(p.id)} />)}</ul>
          ) : (
            <div className="empty">
              <p>{onlyCaught && !caught.length ? "Você ainda não capturou nenhum. Abra um Pokémon e toque em “Capturar”." : "Nenhum Pokémon combina com esses filtros."}</p>
              <button className="action" onClick={clear}>Limpar filtros</button>
            </div>
          )}
          {limit < found.length && <div ref={more} className="more" />}
        </main>
      )}

      <footer>Projeto de estudo feito por Gleiber Coelho, com dados e imagens do PokéAPI. Pokémon é marca da Nintendo, Creatures e GAME FREAK.</footer>
      {open && <Details p={open} caught={caught.includes(open.id)} onToggle={() => toggle(open.id)} />}
    </>
  );
}
