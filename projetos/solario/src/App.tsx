import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Search } from "lucide-react";
import { Days, Lines, SunPath } from "./Charts";
import { cities, clock, dayMonth, energy, findCities, HOME, load, number, sampleWeather, sky, tips, YIELD, type City, type Reading, type Weather } from "./weather";

const REPO = "https://github.com/gleiberfelipe/desafio-gdash-2025-02/tree/gleiber-coelho";

export function App() {
  const [city, setCity] = useState<City>(() => {
    try {
      return JSON.parse(localStorage.getItem("solario:cidade") ?? "null") ?? cities[0];
    } catch {
      return cities[0];
    }
  });
  const [size, setSize] = useState(75);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem("solario:cidade", JSON.stringify(city));
    } catch {
      // Sem armazenamento, volta para Belo Horizonte na próxima visita.
    }
    const abort = new AbortController();
    const late = setTimeout(() => abort.abort("tempo"), 9000);
    let gone = false;
    setWeather(null);
    load(city, abort.signal).catch(sampleWeather).then((w) => !gone && setWeather(w)).finally(() => clearTimeout(late));
    return () => {
      gone = true;
      clearTimeout(late);
      abort.abort();
    };
  }, [city, attempt]);

  return (
    <>
      <header className="top">
        <p className="logo"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 24a14 14 0 0 1 28 0z" /><path d="M1 29h32" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" /></svg>Solário</p>
        <CityPicker city={city} onPick={setCity} />
      </header>
      {weather ? <Board city={city} weather={weather} size={size} onSize={setSize} onRetry={() => setAttempt((n) => n + 1)} /> : <main className="wait" role="status"><p>Consultando o sol em {city.name}…</p></main>}
      <footer>
        <p>Dados de tempo do <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> (CC BY 4.0). A geração é uma estimativa: radiação no plano horizontal × potência × {number(YIELD * 100)}% de aproveitamento.</p>
      </footer>
    </>
  );
}

function Board({ city, weather: w, size, onSize, onRetry }: { city: City; weather: Weather; size: number; onSize: (n: number) => void; onRetry: () => void }) {
  const today = w.days[2];
  const total = energy(today.sun, size);
  const hint = useMemo(() => tips(w, size), [w, size]);
  const past = useMemo(() => w.hours.filter((h) => h.time <= w.now).slice(-48), [w]);
  return (
    <main>
      {w.sample && <p className="offline" role="alert"><span>O Open-Meteo não respondeu. Os números abaixo são de exemplo.</span><button onClick={onRetry}>Tentar de novo</button></p>}
      <section className="hero">
        <div className="headline">
          <h1>{city.name} deve gerar <b>{number(total)} kWh</b> hoje</h1>
          <p>Em uma usina de {size} kWp. É o consumo diário de cerca de {number(total / (HOME / 30))} casas que gastam {HOME} kWh por mês.</p>
          <label>Tamanho da usina <output>{size} kWp</output><input type="range" min="5" max="500" step="5" value={size} onChange={(e) => onSize(Number(e.target.value))} /></label>
        </div>
        <SunPath weather={w} />
        <dl>
          <div><dt>Agora, {clock(w.now)}</dt><dd>{sky(w.code)}</dd></div>
          <div><dt>Temperatura</dt><dd>{number(w.temperature)} °C</dd></div>
          <div><dt>Umidade</dt><dd>{number(w.humidity)}%</dd></div>
          <div><dt>Vento</dt><dd>{number(w.wind)} km/h</dd></div>
        </dl>
      </section>

      <section className="tips">
        <h2>O que fazer com isso</h2>
        <ul>{hint.map((t) => <li key={t.title}><h3>{t.title}</h3><p>{t.text}</p></li>)}</ul>
      </section>

      <section><h2>Geração estimada nos próximos dias</h2><Days days={w.days.slice(2)} size={size} /></section>
      <section><h2>Últimas 48 horas</h2><Lines rows={past} /></section>
      <Readings rows={past} city={city} />
      <Pipeline />
    </main>
  );
}

function CityPicker({ city, onPick }: { city: City; onPick: (c: City) => void }) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState<City[] | "busca" | "erro">([]);
  const box = useRef<HTMLDivElement>(null);
  const query = text.trim();

  useEffect(() => {
    if (query.length < 3) return setFound([]);
    setFound("busca");
    const abort = new AbortController();
    const timer = setTimeout(() => findCities(query, abort.signal).then(setFound).catch(() => !abort.signal.aborted && setFound("erro")), 350);
    return () => {
      clearTimeout(timer);
      abort.abort();
    };
  }, [query]);

  const list = query.length < 3 ? cities : Array.isArray(found) ? found : [];
  const pick = (c: City) => {
    onPick(c);
    setText("");
    setOpen(false);
  };
  return (
    <div className="picker" ref={box} onBlur={(e) => !box.current?.contains(e.relatedTarget) && setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <label><Search aria-hidden="true" /><input type="search" aria-label="Trocar de cidade" placeholder={`${city.name}, ${city.state}`} value={text} onFocus={() => setOpen(true)} onChange={(e) => { setText(e.target.value); setOpen(true); }} onKeyDown={(e) => e.key === "Enter" && list[0] && query && pick(list[0])} /></label>
      {open && (
        <div className="options">
          {found === "busca" && query.length > 2 && <p role="status">Procurando…</p>}
          {found === "erro" && query.length > 2 && <p role="status">A busca não respondeu. Escolha uma das cidades sugeridas.</p>}
          {Array.isArray(found) && !list.length && <p role="status">Nenhuma cidade com esse nome.</p>}
          <ul>{list.map((c) => <li key={`${c.lat}${c.lon}`}><button onClick={() => pick(c)}><b>{c.name}</b> {c.state}</button></li>)}</ul>
        </div>
      )}
    </div>
  );
}

function Readings({ rows, city }: { rows: Reading[]; city: City }) {
  const [all, setAll] = useState(false);
  const list = [...rows].reverse();
  const download = () => {
    const cell = (n: number) => String(n).replace(".", ",");
    const lines = list.map((r) => [r.time.replace("T", " "), cell(r.temperature), cell(r.humidity), cell(r.wind), cell(r.rain), cell(r.radiation)].join(";"));
    const text = ["horario;temperatura_c;umidade_pct;vento_kmh;chuva_mm;radiacao_wm2", ...lines].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff", text], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: `leituras-${city.name.toLowerCase().replace(/\s+/g, "-")}.csv` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <section>
      <div className="row"><h2>Leituras</h2><button className="btn" onClick={download}><Download /> Baixar CSV</button></div>
      <div className="scroll">
        <table>
          <thead><tr><th>Horário</th><th>Temp.</th><th>Umidade</th><th>Vento</th><th>Chuva</th><th>Radiação</th></tr></thead>
          <tbody>{list.slice(0, all ? undefined : 8).map((r) => <tr key={r.time}><td>{dayMonth(r.time)} {clock(r.time)}</td><td>{number(r.temperature, 1)} °C</td><td>{number(r.humidity)}%</td><td>{number(r.wind)} km/h</td><td>{number(r.rain, 1)} mm</td><td>{number(r.radiation)} W/m²</td></tr>)}</tbody>
        </table>
      </div>
      <button className="link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Mostrar menos" : `Mostrar as ${list.length} leituras`}</button>
    </section>
  );
}

const stages = [
  { name: "Coletor", tool: "Python", text: "Consulta o Open-Meteo em intervalos fixos e monta a leitura." },
  { name: "Fila", tool: "RabbitMQ", text: "Segura cada leitura até alguém processar, mesmo se a API cair." },
  { name: "Worker", tool: "Go", text: "Tira da fila, valida e envia. Se a API falhar, devolve para a fila." },
  { name: "API", tool: "NestJS e MongoDB", text: "Confere a chave, grava a leitura e responde às consultas." },
  { name: "Painel", tool: "React", text: "Mostra as leituras. É esta tela, refeita em 2026." },
];
function Pipeline() {
  return (
    <section className="pipeline">
      <h2>O caminho de uma leitura no projeto original</h2>
      <p>No desafio, cinco serviços rodam juntos com Docker Compose. Esta demonstração não tem servidor, então o navegador consulta o Open-Meteo direto.</p>
      <ol>{stages.map((s) => <li key={s.name}><h3>{s.name}</h3><b>{s.tool}</b><p>{s.text}</p></li>)}</ol>
      <a className="btn" href={REPO} target="_blank" rel="noreferrer">Ver o código dos serviços</a>
    </section>
  );
}
