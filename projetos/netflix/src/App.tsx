import { Check, ChevronDown, ChevronLeft, ChevronRight, Info, Play, Plus, Search, X } from "lucide-react";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { byId, cover, genres, highlights, poster, profiles, titles, trailerUrl, type Genre, type Kind, type Profile, type Title } from "./data";

const pages = { "": "Início", series: "Séries", filmes: "Filmes", lista: "Minha lista" };
type Page = keyof typeof pages;

/** O endereço guarda a página e o título aberto (#/filmes/parasita), então o botão voltar funciona. */
function useRoute() {
  const read = () => {
    const [page = "", id = ""] = location.hash.replace(/^#\/?/, "").split("/");
    return { page: (page in pages ? page : "") as Page, title: byId(id) };
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const update = () => setRoute(read());
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return route;
}

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Sem armazenamento, a escolha vale até fechar a página.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

function Avatar({ profile }: { profile: Profile }) {
  return (
    <svg className="avatar" viewBox="0 0 40 40" aria-hidden="true" style={{ background: profile.color }}>
      <circle cx="12" cy="16" r="2.6" fill="#fff" />
      <circle cx="28" cy="16" r="2.6" fill="#fff" />
      <path d="M10 25c6 6 15 6 21-1" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function Profiles({ onChoose }: { onChoose: (id: string) => void }) {
  return (
    <main className="profiles">
      <h1>Quem está assistindo?</h1>
      <ul>
        {profiles.map((p) => (
          <li key={p.id}>
            <button onClick={() => onChoose(p.id)}><Avatar profile={p} />{p.name}</button>
          </li>
        ))}
      </ul>
      <p>Cada perfil tem a própria lista.</p>
    </main>
  );
}

function Card({ title, page }: { title: Title; page: Page }) {
  return (
    <a className="card" href={`#/${page}/${title.id}`}>
      <img src={poster(title.id)} alt={title.name} width="480" height="720" loading="lazy" />
    </a>
  );
}

function Row({ name, numbered, children }: { name: string; numbered?: boolean; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const measure = useCallback(() => {
    const el = list.current;
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [measure, children]);
  const move = (side: number) => list.current?.scrollBy({ left: side * list.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className={numbered ? "row numbered" : "row"}>
      <h2>{name}</h2>
      <div>
        <ul ref={list} onScroll={measure}>{children}</ul>
        {!edge.start && <button className="arrow left" onClick={() => move(-1)} aria-label={`${name}: voltar`}><ChevronLeft /></button>}
        {!edge.end && <button className="arrow right" onClick={() => move(1)} aria-label={`${name}: avançar`}><ChevronRight /></button>}
      </div>
    </section>
  );
}

function Grid({ items, page }: { items: Title[]; page: Page }) {
  return <ul className="grid">{items.map((t) => <li key={t.id}><Card title={t} page={page} /></li>)}</ul>;
}

/** Todos os filmes ou todas as séries, com filtro por gênero. */
function Catalog({ kind, page }: { kind: Kind; page: Page }) {
  const [genre, setGenre] = useState<Genre>();
  const all = titles.filter((t) => t.type === kind);
  const available = (Object.keys(genres) as Genre[]).filter((g) => all.some((t) => t.genre === g));
  return (
    <main className="page">
      <h1>{pages[page]}</h1>
      <div className="chips" role="group" aria-label="Filtrar por gênero">
        <button aria-pressed={!genre} onClick={() => setGenre(undefined)}>Todos</button>
        {available.map((g) => <button key={g} aria-pressed={genre === g} onClick={() => setGenre(g)}>{genres[g]}</button>)}
      </div>
      <Grid items={all.filter((t) => !genre || t.genre === genre)} page={page} />
    </main>
  );
}

function Hero({ page }: { page: Page }) {
  const [index, setIndex] = useState(0);
  const title = byId(highlights[index])!;
  return (
    <section className="hero" aria-label="Destaques">
      <img key={title.id} src={cover(title.id)} alt="" />
      <div>
        <h1>{title.name}</h1>
        <p>{title.text}</p>
        <p className="actions">
          <a className="button" href={trailerUrl(title)} target="_blank" rel="noreferrer"><Play fill="currentColor" /> Buscar trailer</a>
          <a className="button quiet" href={`#/${page}/${title.id}`}><Info /> Mais informações</a>
        </p>
        <div className="dots" role="group" aria-label="Escolher destaque">
          {highlights.map((id, i) => <button key={id} aria-label={byId(id)!.name} aria-pressed={i === index} onClick={() => setIndex(i)} />)}
        </div>
      </div>
    </section>
  );
}

const numberedRow = (items: Title[], page: Page) =>
  items.slice(0, 10).map((t, i) => <li key={t.id}><span aria-hidden="true">{i + 1}</span><Card title={t} page={page} /></li>);

type ListProps = { inList: (t: Title) => boolean; toggle: (t: Title) => void };

function ListButton({ title, inList, toggle }: ListProps & { title: Title }) {
  const saved = inList(title);
  return (
    <button className="button quiet" aria-pressed={saved} onClick={() => toggle(title)}>
      {saved ? <Check /> : <Plus />} Minha lista
    </button>
  );
}

function Details({ title, page, ...list }: ListProps & { title: Title; page: Page }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => { location.hash = `/${page}`; };
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  useEffect(() => { ref.current?.scrollTo(0, 0); }, [title]);
  // Primeiro os do mesmo tipo: quem abriu uma série costuma querer outra série.
  const similar = titles
    .filter((t) => t.genre === title.genre && t !== title)
    .sort((a, b) => Number(b.type === title.type) - Number(a.type === title.type))
    .slice(0, 6);

  return (
    <dialog
      ref={ref}
      className="details"
      aria-labelledby="titulo"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="details-top">
        <img className="blur" src={poster(title.id)} alt="" />
        <button className="close" onClick={close} aria-label="Fechar"><X /></button>
        <img className="cover" src={poster(title.id)} alt={`Pôster de ${title.name}`} width="480" height="720" />
        <div>
          <h2 id="titulo">{title.name}</h2>
          <p className="facts">{title.year}<span>{title.length}</span><span>{genres[title.genre]}</span></p>
          <p>{title.text}</p>
          <p className="cast"><b>Elenco:</b> {title.cast}</p>
          <p className="actions">
            <a className="button" href={trailerUrl(title)} target="_blank" rel="noreferrer"><Play fill="currentColor" /> Buscar trailer</a>
            <ListButton title={title} {...list} />
          </p>
        </div>
      </div>
      <div className="similar">
        <h3>Títulos parecidos</h3>
        <Grid items={similar} page={page} />
      </div>
    </dialog>
  );
}

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function App() {
  const { page, title } = useRoute();
  const [profileId, setProfileId] = useStored("netflix:perfil", profiles[0].id);
  const [lists, setLists] = useStored<Record<string, string[]>>("netflix:listas", {});
  const [choosing, setChoosing] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => { scrollTo(0, 0); }, [page, choosing]);

  if (choosing) return <Profiles onChoose={(id) => { setProfileId(id); setChoosing(false); }} />;

  const profile = profiles.find((p) => p.id === profileId) ?? profiles[0];
  const ids = lists[profile.id] ?? [];
  const saved = ids.flatMap((id) => byId(id) ?? []);
  const list: ListProps = {
    inList: (t) => ids.includes(t.id),
    toggle: (t) => setLists({ ...lists, [profile.id]: ids.includes(t.id) ? ids.filter((id) => id !== t.id) : [t.id, ...ids] }),
  };
  const q = plain(query.trim());
  const found = titles.filter((t) => plain(`${t.name} ${t.cast} ${genres[t.genre]} ${t.type}`).includes(q));

  return (
    <>
      <header className={page || q ? "top solid" : "top"}>
        <a className="logo" href="#/" onClick={() => setQuery("")}>Netflix</a>
        <nav aria-label="Seções">
          {(Object.keys(pages) as Page[]).map((p) => (
            <a key={p} href={`#/${p}`} aria-current={!q && page === p ? "page" : undefined} onClick={() => setQuery("")}>{pages[p]}</a>
          ))}
        </nav>
        <label className="search">
          <Search aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar" aria-label="Buscar por título, elenco ou gênero" />
        </label>
        <button className="profile" onClick={() => setChoosing(true)} aria-label={`Trocar de perfil. Atual: ${profile.name}`}>
          <Avatar profile={profile} /><ChevronDown aria-hidden="true" />
        </button>
      </header>

      {q ? (
        <main className="page">
          <h1 role="status">{found.length ? `Resultados para “${query.trim()}”` : `Nada encontrado para “${query.trim()}”`}</h1>
          {found.length ? <Grid items={found} page={page} /> : <p>Tente o nome de um ator ou um gênero, como drama.</p>}
        </main>
      ) : page === "lista" ? (
        <main className="page">
          <h1>Minha lista</h1>
          {saved.length ? <Grid items={saved} page={page} /> : (
            <p>A lista de {profile.name} está vazia. Abra um título e toque em “Minha lista” para guardar aqui.</p>
          )}
        </main>
      ) : page ? (
        <Catalog key={page} kind={page === "series" ? "serie" : "filme"} page={page} />
      ) : (
        <main>
          <Hero page={page} />
          <div className="rows">
            {saved.length > 0 && (
              <Row name="Minha lista">{saved.map((t) => <li key={t.id}><Card title={t} page={page} /></li>)}</Row>
            )}
            <Row name="10 séries para maratonar" numbered>{numberedRow(titles.filter((t) => t.type === "serie"), page)}</Row>
            {(Object.keys(genres) as Genre[]).map((g, i) => (
              <Fragment key={g}>
                {i === 3 && <Row name="10 filmes para começar" numbered>{numberedRow(titles.filter((t) => t.type === "filme"), page)}</Row>}
                <Row name={genres[g]}>
                  {titles.filter((t) => t.genre === g).map((t) => <li key={t.id}><Card title={t} page={page} /></li>)}
                </Row>
              </Fragment>
            ))}
          </div>
        </main>
      )}

      <footer>Estudo de front-end feito por Gleiber Coelho, sem ligação com a Netflix. Imagens de TMDB e TVmaze, que pertencem aos seus estúdios.</footer>
      {title && <Details title={title} page={page} {...list} />}
    </>
  );
}
