import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarPlus, Minus, Plus, Share2 } from "lucide-react";
import { calendarFile, daysUntil, menu, partyDate, sampleGuests, type Guest } from "./party";

const ME = "eu";
const BULBS = 36;

function useStored<T>(key: string, initial: () => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial();
    } catch {
      return initial();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Sem armazenamento, a confirmação vale só nesta visita.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export function App() {
  const [bar, setBar] = useState(() => location.hash === "#/bar");
  useEffect(() => {
    const update = () => {
      setBar(location.hash === "#/bar");
      scrollTo(0, 0);
    };
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  const [date] = useState(partyDate);
  const [mine, setMine] = useStored<Guest | null>("convite:eu", () => null);
  const [others] = useState(() => sampleGuests());
  const guests = mine ? [mine, ...others] : others;

  return (
    <>
      <nav aria-label="Páginas"><a href="#/" aria-current={bar ? undefined : "page"}>Convite</a><a href="#/bar" aria-current={bar ? "page" : undefined}>O bar</a></nav>
      {bar ? <Bar date={date} /> : <Invite date={date} guests={guests} mine={mine} setMine={setMine} />}
      <footer>Convite de demonstração. A festa, o bar e os convidados são inventados, e a sua resposta fica só no seu navegador.</footer>
    </>
  );
}

function Invite({ date, guests, mine, setMine }: { date: Date; guests: Guest[]; mine: Guest | null; setMine: (g: Guest | null) => void }) {
  const total = guests.reduce((n, g) => n + 1 + g.extra, 0);
  const left = daysUntil(date);
  const [note, setNote] = useState("");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const say = (text: string) => {
    clearTimeout(timer.current);
    setNote(text);
    timer.current = window.setTimeout(() => setNote(""), 3000);
  };

  const save = () => {
    const url = URL.createObjectURL(new Blob([calendarFile(date)], { type: "text/calendar" }));
    Object.assign(document.createElement("a"), { href: url, download: "nando-faz-30.ics" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const share = async () => {
    const data = { title: "Nando faz 30", text: "Bora para a festa?", url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        say("Link copiado");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") say("Não consegui copiar. Use o endereço da página.");
    }
  };

  return (
    <main>
      <section className="sign">
        <Bulbs lit={total} />
        <h1><span className="pink">Nando</span> <span className="small">faz</span> <span className="number green">30</span></h1>
        <p className="when"><time dateTime={date.toISOString()}><span className="yellow">{date.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span> <span className="cyan">às 19h</span></time></p>
        <p className="where">No <a href="#/bar">Bar Vaga-lume</a>. Faltam {left} dias.</p>
        <div className="actions">
          <button onClick={save}><CalendarPlus /> Pôr na agenda</button>
          <button onClick={share}><Share2 /> Convidar alguém</button>
        </div>
        <p className="note" role="status">{note}</p>
      </section>
      <div className="columns">
        <Answer mine={mine} setMine={setMine} />
        <section className="list">
          <h2>Quem já confirmou</h2>
          <p>{total} pessoas, {total} lâmpadas acesas no cordão lá em cima.</p>
          <ul>
            {guests.map((g) => (
              <li key={g.id} className={g.id === ME ? "me" : ""}>
                <b>{g.name}{g.extra > 0 && <span> +{g.extra}</span>}</b>
                {g.song && <span>Pediu: {g.song}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

/** Cada pessoa confirmada acende uma lâmpada. */
function Bulbs({ lit }: { lit: number }) {
  const points = Array.from({ length: BULBS }, (_, i) => {
    const x = 12 + (i / (BULBS - 1)) * 976;
    const swing = ((x - 12) % 244) / 244;
    return { x, y: 14 + Math.sin(swing * Math.PI) * 38 };
  });
  return (
    <svg className="bulbs" viewBox="0 0 1000 86" role="img" aria-label={`${Math.min(lit, BULBS)} de ${BULBS} lâmpadas acesas`}>
      <path d={points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("")} />
      {points.map((p, i) => <g key={i} data-on={i < lit} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}><rect x="-3" width="6" height="7" /><ellipse cy="14" rx="6.5" ry="8.5" /></g>)}
    </svg>
  );
}

function Answer({ mine, setMine }: { mine: Guest | null; setMine: (g: Guest | null) => void }) {
  const [editing, setEditing] = useState(false);
  const [extra, setExtra] = useState(mine?.extra ?? 0);
  const [error, setError] = useState(false);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name")).trim();
    if (name.length < 2) {
      setError(true);
      e.currentTarget.querySelector<HTMLInputElement>("[name=name]")?.focus();
      return;
    }
    setMine({ id: ME, name, extra, song: String(form.get("song")).trim(), at: Date.now() });
    setEditing(false);
  };

  if (mine && !editing) {
    return (
      <section className="answer done" aria-live="polite">
        <h2>Até lá, {mine.name.split(" ")[0]}!</h2>
        <p>{mine.extra ? `Você e mais ${mine.extra} estão na lista.` : "Você está na lista."} {mine.extra ? "As suas lâmpadas já acenderam." : "A sua lâmpada já acendeu."}</p>
        <div className="actions">
          <button onClick={() => setEditing(true)}>Mudar resposta</button>
          <button onClick={() => { setMine(null); setExtra(0); }}>Não vou mais</button>
        </div>
      </section>
    );
  }
  return (
    <section className="answer">
      <h2>Você vem?</h2>
      <form onSubmit={send} noValidate>
        <label>Seu nome<input name="name" autoComplete="off" maxLength={40} defaultValue={mine?.name} aria-invalid={error} onChange={() => setError(false)} /></label>
        {error && <p className="error" role="alert">Escreva seu nome para entrar na lista.</p>}
        <div className="extra" role="group" aria-label="Acompanhantes">
          <span>Acompanhantes</span>
          <button type="button" aria-label="Menos um" disabled={extra === 0} onClick={() => setExtra(extra - 1)}><Minus /></button>
          <output>{extra}</output>
          <button type="button" aria-label="Mais um" disabled={extra === 3} onClick={() => setExtra(extra + 1)}><Plus /></button>
        </div>
        <label>Uma música que não pode faltar (opcional)<input name="song" autoComplete="off" maxLength={60} defaultValue={mine?.song} /></label>
        <button className="confirm">Confirmar presença</button>
        {mine && <button type="button" className="quiet" onClick={() => setEditing(false)}>Deixar como estava</button>}
      </form>
    </section>
  );
}

function Bar({ date }: { date: Date }) {
  return (
    <main>
      <section className="sign bar">
        <Firefly />
        <h1><span className="small">Bar</span> <span className="green">Vaga-lume</span></h1>
        <p className="where">Rua das Lamparinas, 30, Vila Noturna. A mesa do Nando é a comprida, no fundo, {date.toLocaleDateString("pt-BR", { weekday: "long" })} a partir das 19h.</p>
      </section>
      <div className="menu">
        {menu.map((m, i) => (
          <section key={m.title}>
            <h2 className={["pink", "yellow", "cyan"][i]}>{m.title}</h2>
            <ul>{m.items.map(([name, text, price]) => <li key={name}><b>{name}</b><i /><b>R$ {price}</b><span>{text}</span></li>)}</ul>
          </section>
        ))}
      </div>
      <p className="back"><a className="confirm" href="#/">Voltar e confirmar presença</a></p>
    </main>
  );
}

function Firefly() {
  return (
    <svg className="firefly" viewBox="0 0 220 150" aria-hidden="true">
      <g className="cyan"><path d="M100 62C70 8 22 14 26 44c3 24 44 34 74 24" /><path d="M120 62c30-54 78-48 74-18-3 24-44 34-74 24" /></g>
      <g className="pink"><circle cx="110" cy="44" r="14" /><path d="M102 32C98 20 90 14 82 14M118 32c4-12 12-18 20-18" /></g>
      <g className="yellow"><path d="M97 66h26l6 30c2 22-8 36-19 40-11-4-21-18-19-40z" /><path d="M94 84h32M92 102h36" /></g>
    </svg>
  );
}
