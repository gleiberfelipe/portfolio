import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ChartColumn, ChevronLeft, ChevronRight, Package, Plus, RotateCcw, Shapes, Store as StoreIcon, Tag, Upload, Users, X } from "lucide-react";
import { library, photo, statuses, VISITOR, type Collection, type Order, type Product, type Status } from "./data";
import { Logo } from "./Store";
import { date, go, money, plain, slug, useApp } from "./store";

const links = [
  { path: "", label: "Resumo", icon: <ChartColumn /> },
  { path: "pedidos", label: "Pedidos", icon: <Package /> },
  { path: "produtos", label: "Produtos", icon: <Tag /> },
  { path: "colecoes", label: "Coleções", icon: <Shapes /> },
  { path: "clientes", label: "Clientes", icon: <Users /> },
];

export function Admin({ route }: { route: string[] }) {
  const { reset, notify } = useApp();
  const [page = "", id = ""] = route;
  const confirm = useConfirm();
  return (
    <div className="admin">
      <aside>
        <a className="logo" href="#/painel" aria-label="Painel da Varal"><Logo /></a>
        <nav aria-label="Painel">
          {links.map((l) => <a key={l.path} href={`#/painel${l.path && `/${l.path}`}`} aria-current={page === l.path ? "page" : undefined}>{l.icon}<span>{l.label}</span></a>)}
        </nav>
        <div className="aside-end">
          <a href="#/"><StoreIcon /><span>Ver a loja</span></a>
          <button onClick={() => confirm.ask("Voltar aos dados de exemplo?", "Suas mudanças em produtos, coleções e pedidos serão perdidas.", "Restaurar", () => { reset(); go("painel"); notify("Dados de exemplo restaurados"); })}><RotateCcw /><span>Restaurar exemplo</span></button>
        </div>
      </aside>
      <main>
        {page === "produtos" ? (id ? <ProductForm key={id} id={id} /> : <Products />)
          : page === "colecoes" ? (id ? <CollectionForm key={id} id={id} /> : <Collections />)
          : page === "pedidos" ? (id ? <OrderPage id={id} /> : <Orders />)
          : page === "clientes" ? <Customers />
          : <Dashboard />}
      </main>
      {confirm.dialog}
    </div>
  );
}

function useConfirm() {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState({ title: "", text: "", action: "", run: () => {} });
  const ask = (title: string, text: string, action: string, run: () => void) => {
    setQ({ title, text, action, run });
    ref.current?.showModal();
  };
  const dialog = (
    <dialog ref={ref} aria-labelledby="ask">
      <h2 id="ask">{q.title}</h2>
      <p>{q.text}</p>
      <form method="dialog"><button className="btn plain">Cancelar</button><button className="btn danger" onClick={q.run}>{q.action}</button></form>
    </dialog>
  );
  return { ask, dialog };
}

function useNames() {
  const { customers } = useApp();
  return (id: string) => (id === VISITOR ? "Você (visitante)" : customers.find((c) => c.id === id)?.name ?? "Cliente removido");
}

/* ---------- Resumo ---------- */

function Dashboard() {
  const { orders, customers } = useApp();
  const nameOf = useNames();
  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const start = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - 10 + i, 1);
      const list = orders.filter((o) => o.createdAt >= +start && o.createdAt < +end);
      return { label: start.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""), long: start.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }), total: list.reduce((n, o) => n + o.total, 0), count: list.length };
    });
  }, [orders]);
  const top = useMemo(() => {
    const sold = new Map<string, { title: string; image: string; units: number }>();
    for (const l of orders.flatMap((o) => o.lines)) {
      const s = sold.get(l.product) ?? { title: l.title, image: l.image, units: 0 };
      sold.set(l.product, { ...s, units: s.units + l.quantity });
    }
    return [...sold.values()].sort((a, b) => b.units - a.units).slice(0, 5);
  }, [orders]);
  const revenue = months.reduce((n, m) => n + m.total, 0);
  const count = months.reduce((n, m) => n + m.count, 0);
  const buyers = new Set(orders.map((o) => o.customer)).size;

  return (
    <>
      <h1>Resumo</h1>
      <dl className="stats">
        <div><dt>Receita em 12 meses</dt><dd>{money(revenue)}</dd></div>
        <div><dt>Pedidos</dt><dd>{count}</dd></div>
        <div><dt>Valor médio do pedido</dt><dd>{money(count ? Math.round(revenue / count) : 0)}</dd></div>
        <div><dt>Clientes que compraram</dt><dd>{buyers} de {customers.length + Number(orders.some((o) => o.customer === VISITOR))}</dd></div>
      </dl>
      <section className="panel"><h2>Vendas por mês</h2><Bars months={months} /></section>
      <div className="two">
        <section className="panel">
          <h2>Mais vendidos</h2>
          <ol className="top-list">{top.map((t) => <li key={t.title}><img src={photo(t.image)} alt="" /><span>{t.title}</span><b>{t.units} un.</b></li>)}</ol>
        </section>
        <section className="panel">
          <div className="row"><h2>Últimos pedidos</h2><a className="more" href="#/painel/pedidos">Ver todos</a></div>
          <ul className="last">{orders.slice(0, 5).map((o) => <li key={o.id}><a href={`#/painel/pedidos/${o.id}`}><b>{o.id}</b><span>{nameOf(o.customer)}</span><span>{money(o.total)}</span></a></li>)}</ul>
        </section>
      </div>
    </>
  );
}

type Month = { label: string; long: string; total: number; count: number };
function Bars({ months }: { months: Month[] }) {
  const [active, setActive] = useState(-1);
  const high = Math.max(...months.map((m) => m.total), 1);
  const step = [50000, 100000, 200000, 250000, 500000, 1000000, 2000000, 5000000].find((s) => high / s <= 4) ?? 10 ** Math.ceil(Math.log10(high));
  const top = Math.ceil(high / step) * step;
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  const m = months[active];
  const best = months.findIndex((x) => x.total === high);
  const short = (v: number) => (v ? `${(v / 100000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : "0");
  return (
    <>
      <div className="chart" onPointerLeave={() => setActive(-1)}>
        <div className="plot">
          {ticks.map((t) => <i key={t} style={{ bottom: `${(t / top) * 100}%` }}><span>{short(t)}</span></i>)}
          <div className="bars">
            {months.map((x, i) => (
              <button key={i} aria-label={`${x.long}: ${money(x.total)}, ${x.count} pedidos`} data-dim={active >= 0 && active !== i} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(-1)} onClick={() => setActive(i)}>
                <span style={{ height: `${(x.total / top) * 100}%` }}>{i === best && active < 0 && <em>{short(x.total)}</em>}</span>
              </button>
            ))}
          </div>
          {m && <div className="tip" style={{ left: `${((active + 0.5) / 12) * 100}%`, transform: `translateX(${active < 3 ? -20 : active > 8 ? -80 : -50}%)` }}><b>{money(m.total)}</b>{m.count} {m.count === 1 ? "pedido" : "pedidos"} em {m.long}</div>}
        </div>
        <div className="months" aria-hidden="true">{months.map((x, i) => <span key={i}>{x.label}</span>)}</div>
      </div>
      <details><summary>Ver em tabela</summary>
        <div className="scroll"><table><thead><tr><th>Mês</th><th className="num">Pedidos</th><th className="num">Vendas</th></tr></thead><tbody>{months.map((x) => <tr key={x.long}><td>{x.long}</td><td className="num">{x.count}</td><td className="num">{money(x.total)}</td></tr>)}</tbody></table></div>
      </details>
    </>
  );
}

/* ---------- Tabela com busca e páginas ---------- */

type Column<T> = { title: string; cell: (row: T) => ReactNode; num?: boolean; wide?: boolean };
function Table<T extends { id: string }>({ rows, columns, text, placeholder, filter }: { rows: T[]; columns: Column<T>[]; text: (row: T) => string; placeholder: string; filter?: ReactNode }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const found = rows.filter((r) => plain(text(r)).includes(plain(query.trim())));
  const pages = Math.max(1, Math.ceil(found.length / 10));
  const at = Math.min(page, pages - 1);
  return (
    <section className="panel">
      <div className="filters"><input type="search" aria-label={placeholder} placeholder={placeholder} value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />{filter}</div>
      {found.length === 0 ? <p className="none">Nada encontrado.</p> : (
        <div className="scroll">
          <table>
            <thead><tr>{columns.map((c) => <th key={c.title} data-wide={c.wide} className={c.num ? "num" : ""}>{c.title}</th>)}</tr></thead>
            <tbody>{found.slice(at * 10, at * 10 + 10).map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.title} data-wide={c.wide} className={c.num ? "num" : ""}>{c.cell(r)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      <div className="pages">
        <span>{found.length} {found.length === 1 ? "registro" : "registros"}</span>
        <button className="icon" aria-label="Página anterior" disabled={at === 0} onClick={() => setPage(at - 1)}><ChevronLeft /></button>
        <span>{at + 1} de {pages}</span>
        <button className="icon" aria-label="Próxima página" disabled={at === pages - 1} onClick={() => setPage(at + 1)}><ChevronRight /></button>
      </div>
    </section>
  );
}

/* ---------- Pedidos e clientes ---------- */

const Badge = ({ status }: { status: Status }) => <span className="badge" data-status={status}>{status}</span>;

function Orders() {
  const { orders } = useApp();
  const nameOf = useNames();
  const [status, setStatus] = useState("");
  return (
    <>
      <h1>Pedidos</h1>
      <Table<Order>
        key={status}
        rows={orders.filter((o) => !status || o.status === status)}
        text={(o) => `${o.id} ${nameOf(o.customer)} ${o.lines.map((l) => l.title).join(" ")}`}
        placeholder="Buscar por número, cliente ou peça"
        filter={<select aria-label="Andamento" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Todos</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>}
        columns={[
          { title: "Pedido", cell: (o) => <a className="cell-link" href={`#/painel/pedidos/${o.id}`}>{o.id}</a> },
          { title: "Cliente", cell: (o) => nameOf(o.customer) },
          { title: "Data", cell: (o) => date(o.createdAt), wide: true },
          { title: "Andamento", cell: (o) => <Badge status={o.status} /> },
          { title: "Total", cell: (o) => money(o.total), num: true },
        ]}
      />
    </>
  );
}

const Back = ({ to, children }: { to: string; children: string }) => <a className="back" href={`#/painel/${to}`}><ArrowLeft /> {children}</a>;

function OrderPage({ id }: { id: string }) {
  const { orders, customers, setStatus, notify } = useApp();
  const nameOf = useNames();
  const o = orders.find((x) => x.id === id);
  if (!o) return <><Back to="pedidos">Pedidos</Back><h1>Pedido não encontrado</h1></>;
  const customer = customers.find((c) => c.id === o.customer);
  return (
    <>
      <Back to="pedidos">Pedidos</Back>
      <div className="row"><h1>Pedido {o.id}</h1><Badge status={o.status} /></div>
      <section className="panel facts">
        <p><span>Cliente</span>{nameOf(o.customer)}{customer && <small>{customer.email}, {customer.city}</small>}</p>
        <p><span>Data</span>{date(o.createdAt)}</p>
        <p><span>Pagamento</span>{o.payment}</p>
        <label><span>Andamento</span><select value={o.status} onChange={(e) => { setStatus(id, e.target.value as Status); notify(`Pedido ${id}: ${e.target.value.toLowerCase()}`); }}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
      </section>
      <section className="panel">
        <ul className="lines">{o.lines.map((l, i) => <li key={i}><img src={photo(l.image)} alt="" /><div><b>{l.title}</b><span>{[l.color, l.size, `${l.quantity} un.`].filter(Boolean).join(", ")}</span></div><span>{money(l.price * l.quantity)}</span></li>)}</ul>
        <p className="row"><span>Entrega {o.shipping ? money(o.shipping) : "grátis"}</span><b>Total {money(o.total)}</b></p>
      </section>
    </>
  );
}

function Customers() {
  const { customers, orders } = useApp();
  const rows = customers.map((c) => {
    const own = orders.filter((o) => o.customer === c.id);
    return { ...c, count: own.length, total: own.reduce((n, o) => n + o.total, 0) };
  }).sort((a, b) => b.total - a.total);
  return (
    <>
      <h1>Clientes</h1>
      <Table rows={rows} text={(c) => `${c.name} ${c.email} ${c.city}`} placeholder="Buscar por nome, e-mail ou cidade" columns={[
        { title: "Nome", cell: (c) => c.name },
        { title: "E-mail", cell: (c) => c.email, wide: true },
        { title: "Cidade", cell: (c) => c.city, wide: true },
        { title: "Pedidos", cell: (c) => c.count, num: true },
        { title: "Gasto", cell: (c) => money(c.total), num: true },
      ]} />
    </>
  );
}

/* ---------- Produtos ---------- */

function Products() {
  const { products, collections } = useApp();
  return (
    <>
      <div className="row"><h1>Produtos</h1><a className="btn" href="#/painel/produtos/novo"><Plus /> Novo produto</a></div>
      <Table rows={products} text={(p) => `${p.title} ${p.category}`} placeholder="Buscar por nome ou categoria" columns={[
        { title: "Produto", cell: (p) => <a className="cell-link" href={`#/painel/produtos/${p.id}`}><img src={photo(p.media[0])} alt="" />{p.title}</a> },
        { title: "Categoria", cell: (p) => p.category, wide: true },
        { title: "Coleções", cell: (p) => collections.filter((c) => p.collections.includes(c.id)).map((c) => c.title).join(", ") || "Nenhuma", wide: true },
        { title: "Custo", cell: (p) => money(p.expense), num: true, wide: true },
        { title: "Preço", cell: (p) => money(p.price), num: true },
      ]} />
    </>
  );
}

const toCents = (text: string) => Math.round(Number(text.replace(/\./g, "").replace(",", ".")) * 100);
const fromCents = (cents: number) => (cents / 100).toFixed(2).replace(".", ",");
const newId = (title: string, taken: { id: string }[]) => {
  const base = slug(title) || "item";
  let id = base;
  for (let n = 2; id === "novo" || taken.some((t) => t.id === id); n++) id = `${base}-${n}`;
  return id;
};

function ProductForm({ id }: { id: string }) {
  const { products, collections, saveProduct, deleteProduct, notify } = useApp();
  const old = products.find((p) => p.id === id);
  const [media, setMedia] = useState(old?.media ?? []);
  const [picked, setPicked] = useState(old?.collections ?? []);
  const [sizes, setSizes] = useState(old?.sizes ?? []);
  const [colors, setColors] = useState(old?.colors ?? []);
  const [tags, setTags] = useState(old?.tags ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const confirm = useConfirm();
  if (!old && id !== "novo") return <><Back to="produtos">Produtos</Back><h1>Produto não encontrado</h1></>;

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (name: string) => String(form.get(name)).trim();
    const price = toCents(get("price"));
    const expense = toCents(get("expense"));
    const found: Record<string, string> = {};
    if (get("title").length < 2) found.title = "Dê um nome com pelo menos 2 letras.";
    if (!get("category")) found.category = "Informe a categoria.";
    if (!get("description")) found.description = "Escreva uma descrição.";
    if (!(price > 0)) found.price = "Use um valor como 129,90.";
    if (!get("expense") || !(expense >= 0)) found.expense = "Use um valor como 59,90.";
    if (!media.length) found.media = "Escolha pelo menos uma foto.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (e.currentTarget.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"]`))?.focus();
    const product: Product = {
      id: old?.id ?? newId(get("title"), products), title: get("title"), category: get("category"), description: get("description"),
      price, expense, media, collections: picked, sizes, colors, tags, createdAt: old?.createdAt ?? Date.now(),
    };
    saveProduct(product);
    notify(old ? "Produto atualizado" : "Produto criado, já está na loja");
    go("painel/produtos");
  };

  return (
    <>
      <Back to="produtos">Produtos</Back>
      <div className="row">
        <h1>{old ? old.title : "Novo produto"}</h1>
        {old && <button className="btn danger" onClick={() => confirm.ask(`Excluir ${old.title}?`, "A peça sai da loja. Os pedidos antigos continuam com o nome e o preço dela.", "Excluir", () => { deleteProduct(old.id); notify("Produto excluído"); go("painel/produtos"); })}>Excluir</button>}
      </div>
      <form className="panel form" onSubmit={save} onInput={() => setErrors({})} noValidate>
        <Field label="Nome" error={errors.title}><input name="title" maxLength={60} defaultValue={old?.title} /></Field>
        <Field label="Categoria" error={errors.category}><input name="category" list="categories" maxLength={30} defaultValue={old?.category} /></Field>
        <datalist id="categories">{[...new Set(products.map((p) => p.category))].map((c) => <option key={c} value={c} />)}</datalist>
        <Field label="Preço (R$)" error={errors.price}><input name="price" inputMode="decimal" defaultValue={old && fromCents(old.price)} /></Field>
        <Field label="Custo (R$)" error={errors.expense}><input name="expense" inputMode="decimal" defaultValue={old && fromCents(old.expense)} /></Field>
        <Field wide label="Descrição" error={errors.description}><textarea name="description" rows={3} maxLength={500} defaultValue={old?.description} /></Field>
        <Photos value={media} onChange={setMedia} error={errors.media} />
        <fieldset className="wide checks"><legend>Coleções</legend>{collections.map((c) => <label key={c.id}><input type="checkbox" checked={picked.includes(c.id)} onChange={() => setPicked((l) => (l.includes(c.id) ? l.filter((x) => x !== c.id) : [...l, c.id]))} /><span>{c.title}</span></label>)}</fieldset>
        <Words label="Tamanhos" value={sizes} onChange={setSizes} />
        <Words label="Cores" value={colors} onChange={setColors} />
        <Words label="Palavras para a busca" value={tags} onChange={setTags} />
        <div className="wide actions"><button className="btn">Salvar</button><a className="btn plain" href="#/painel/produtos">Descartar</a></div>
      </form>
      {confirm.dialog}
    </>
  );
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return <label className={wide ? "field wide" : "field"} data-error={!!error}><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>;
}

function Words({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState("");
  const add = () => {
    const extra = text.split(",").map((t) => t.trim()).filter((t) => t && !value.includes(t));
    if (extra.length) onChange([...value, ...new Set(extra)]);
    setText("");
  };
  return (
    <div className="field words">
      <label><span>{label}</span><input value={text} placeholder="Digite e tecle Enter" onChange={(e) => setText(e.target.value)} onBlur={add} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} /></label>
      {value.length > 0 && <ul>{value.map((v) => <li key={v}><button type="button" aria-label={`Tirar ${v}`} onClick={() => onChange(value.filter((x) => x !== v))}>{v}<X /></button></li>)}</ul>}
    </div>
  );
}

/** Reduz a foto antes de guardar, para caber no armazenamento do navegador. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 700 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/webp", 0.75);
}

function Photos({ value, onChange, error, single }: { value: string[]; onChange: (v: string[]) => void; error?: string; single?: boolean }) {
  const { notify } = useApp();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const add = (name: string) => onChange(single ? [name] : value.includes(name) ? value.filter((v) => v !== name) : [...value, name]);
  const upload = async (file?: File) => {
    if (!file) return;
    try {
      add(await shrink(file));
    } catch {
      notify("Não consegui abrir essa imagem");
    }
  };
  return (
    <fieldset className="wide photos" data-error={!!error}>
      <legend>{single ? "Foto" : "Fotos"}</legend>
      <div className="chosen">
        {value.map((v) => <button type="button" key={v} aria-label="Tirar foto" onClick={() => onChange(value.filter((x) => x !== v))}><img src={photo(v)} alt="" /><X /></button>)}
        <button type="button" className="add" data-field="media" aria-expanded={open} onClick={() => setOpen(!open)}><Plus />Da galeria</button>
        <button type="button" className="add" onClick={() => input.current?.click()}><Upload />Do aparelho</button>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      {open && <div className="library">{library.map((f) => <button type="button" key={f} aria-label={f.replaceAll("-", " ")} aria-pressed={value.includes(f)} onClick={() => add(f)}><img src={photo(f)} alt="" loading="lazy" /></button>)}</div>}
      {error && <em role="alert">{error}</em>}
    </fieldset>
  );
}

/* ---------- Coleções ---------- */

function Collections() {
  const { collections, products } = useApp();
  return (
    <>
      <div className="row"><h1>Coleções</h1><a className="btn" href="#/painel/colecoes/nova"><Plus /> Nova coleção</a></div>
      <Table rows={collections} text={(c) => c.title} placeholder="Buscar coleção" columns={[
        { title: "Coleção", cell: (c) => <a className="cell-link" href={`#/painel/colecoes/${c.id}`}><img src={photo(c.image)} alt="" />{c.title}</a> },
        { title: "Descrição", cell: (c) => c.description, wide: true },
        { title: "Peças", cell: (c) => products.filter((p) => p.collections.includes(c.id)).length, num: true },
      ]} />
    </>
  );
}

function CollectionForm({ id }: { id: string }) {
  const { collections, products, saveCollection, deleteCollection, notify } = useApp();
  const old = collections.find((c) => c.id === id);
  const [image, setImage] = useState(old ? [old.image] : []);
  const [picked, setPicked] = useState(() => products.filter((p) => p.collections.includes(id)).map((p) => p.id));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const confirm = useConfirm();
  if (!old && id !== "nova") return <><Back to="colecoes">Coleções</Back><h1>Coleção não encontrada</h1></>;

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title")).trim();
    const found: Record<string, string> = {};
    if (title.length < 2) found.title = "Dê um nome com pelo menos 2 letras.";
    if (!image.length) found.media = "Escolha uma foto.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return e.currentTarget.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"]`)?.focus();
    const item: Collection = { id: old?.id ?? newId(title === "nova" ? "colecao nova" : title, collections), title, description: String(form.get("description")).trim(), image: image[0] };
    saveCollection(item, picked);
    notify(old ? "Coleção atualizada" : "Coleção criada, já está na loja");
    go("painel/colecoes");
  };
  return (
    <>
      <Back to="colecoes">Coleções</Back>
      <div className="row">
        <h1>{old ? old.title : "Nova coleção"}</h1>
        {old && <button className="btn danger" onClick={() => confirm.ask(`Excluir ${old.title}?`, "As peças continuam na loja, só deixam de aparecer nesta coleção.", "Excluir", () => { deleteCollection(old.id); notify("Coleção excluída"); go("painel/colecoes"); })}>Excluir</button>}
      </div>
      <form className="panel form" onSubmit={save} onInput={() => setErrors({})} noValidate>
        <Field label="Nome" error={errors.title}><input name="title" maxLength={40} defaultValue={old?.title} /></Field>
        <Field label="Descrição"><input name="description" maxLength={120} defaultValue={old?.description} /></Field>
        <Photos single value={image} onChange={setImage} error={errors.media} />
        <fieldset className="wide checks"><legend>Peças desta coleção ({picked.length})</legend>{products.map((p) => <label key={p.id}><input type="checkbox" checked={picked.includes(p.id)} onChange={() => setPicked((l) => (l.includes(p.id) ? l.filter((x) => x !== p.id) : [...l, p.id]))} /><span>{p.title}</span></label>)}</fieldset>
        <div className="wide actions"><button className="btn">Salvar</button><a className="btn plain" href="#/painel/colecoes">Descartar</a></div>
      </form>
      {confirm.dialog}
    </>
  );
}
