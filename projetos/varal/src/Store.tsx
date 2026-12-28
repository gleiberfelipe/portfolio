import { useState, type FormEvent } from "react";
import { Check, Heart, Minus, Package, Plus, Search, ShoppingBag, SlidersHorizontal, Trash2 } from "lucide-react";
import { photo, statuses, VISITOR, type Order, type Product } from "./data";
import { date, go, money, plain, same, useApp } from "./store";

const FREE_FROM = 30000;
const EXPRESS = 2490;
const STANDARD = 1490;

export function Store({ route }: { route: string[] }) {
  const { cart, favorites } = useApp();
  const [page, id = ""] = route;
  const count = cart.reduce((n, l) => n + l.quantity, 0);
  const here = (name: string) => (page === name ? "page" : undefined);

  const search = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("q")).trim();
    if (text) go(`busca/${encodeURIComponent(text)}`);
  };

  return (
    <div className="store">
      <header className="top">
        <a className="logo" href="#/" aria-label="Varal, página inicial"><Logo /></a>
        <form role="search" onSubmit={search}>
          <input key={page === "busca" ? id : ""} name="q" type="search" aria-label="Buscar na loja" placeholder="Buscar camisa, bolsa, linho…" defaultValue={page === "busca" ? id : ""} />
          <button aria-label="Buscar"><Search /></button>
        </form>
        <nav aria-label="Sua conta">
          <a className="icon" href="#/favoritos" aria-current={here("favoritos")} aria-label={`Favoritos, ${favorites.length}`}><Heart />{favorites.length > 0 && <b>{favorites.length}</b>}</a>
          <a className="icon" href="#/pedidos" aria-current={here("pedidos")} aria-label="Seus pedidos"><Package /></a>
          <a className="icon" href="#/sacola" aria-current={here("sacola")} aria-label={`Sacola, ${count} ${count === 1 ? "item" : "itens"}`}><ShoppingBag />{count > 0 && <b>{count}</b>}</a>
          <a className="to-admin" href="#/painel"><SlidersHorizontal /> Painel</a>
        </nav>
      </header>
      <main>
        {page === "colecao" ? <CollectionPage key={id} id={id} />
          : page === "produto" ? <ProductPage key={id} id={id} />
          : page === "busca" ? <SearchPage query={id} />
          : page === "favoritos" ? <Favorites />
          : page === "sacola" ? <Bag />
          : page === "pedidos" ? <Orders latest={id} />
          : page === "tudo" ? <All />
          : <Home />}
      </main>
      <footer>
        <p>Loja de demonstração: nada é cobrado nem entregue, e tudo fica só no seu navegador.</p>
        <a href="#/painel">Ver o painel da loja</a>
      </footer>
    </div>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 122 44" role="img" aria-label="Varal">
      <path d="M0 5Q61 17 122 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="61" y="37" textAnchor="middle" fontSize="34" fontWeight="750" letterSpacing="-1" fill="currentColor">varal</text>
      <path className="pegs" d="M23 5v13M99 5v13" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

function Home() {
  const { collections, products } = useApp();
  const fresh = [...products].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <>
      <section className="hero">
        <div>
          <h1>Roupa leve, com cheiro de sol</h1>
          <p>Linho, algodão e tricô em peças que combinam entre si. Frete grátis a partir de {money(FREE_FROM)}.</p>
          <a className="btn" href="#/tudo">Ver todas as peças</a>
        </div>
        <img src={photo("capa")} alt="Arara com roupas claras e um chapéu de palha" />
      </section>

      <section className="line" aria-labelledby="fresh">
        <h2 id="fresh">Acabaram de sair da máquina</h2>
        <ul>
          {fresh.slice(0, 5).map((p) => (
            <li key={p.id}>
              <a href={`#/produto/${p.id}`}>
                <img src={photo(p.media[0])} alt="" />
                <span>{p.title}</span>
                <b>{money(p.price)}</b>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {collections.length > 0 && (
        <section>
          <h2>Coleções</h2>
          <ul className="collections">
            {collections.map((c) => (
              <li key={c.id}>
                <a href={`#/colecao/${c.id}`}>
                  <img src={photo(c.image)} alt="" />
                  <span><b>{c.title}</b>{products.filter((p) => p.collections.includes(c.id)).length} peças</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <div className="row"><h2>Mais peças</h2><a className="more" href="#/tudo">Ver todas ({products.length})</a></div>
        <Grid list={fresh.slice(5, 15)} />
      </section>
    </>
  );
}

function Grid({ list }: { list: Product[] }) {
  return <ul className="grid">{list.map((p) => <li key={p.id}><Card product={p} /></li>)}</ul>;
}

function Card({ product: p }: { product: Product }) {
  return (
    <article className="card">
      <a href={`#/produto/${p.id}`}>
        <img src={photo(p.media[0])} alt="" loading="lazy" />
        <h3>{p.title}</h3>
        <span>{p.category}</span>
        <b>{money(p.price)}</b>
      </a>
      <Fav product={p} />
    </article>
  );
}

function Fav({ product: p }: { product: Product }) {
  const { favorites, toggleFavorite } = useApp();
  const on = favorites.includes(p.id);
  return <button className="fav" aria-pressed={on} aria-label={`${p.title} nos favoritos`} onClick={() => toggleFavorite(p.id)}><Heart /></button>;
}

const orders = { novos: "Mais novos", menor: "Menor preço", maior: "Maior preço" };
function All() {
  const { products } = useApp();
  const [category, setCategory] = useState("");
  const [by, setBy] = useState<keyof typeof orders>("novos");
  const categories = [...new Set(products.map((p) => p.category))].sort((a, b) => a.localeCompare(b));
  const list = products
    .filter((p) => !category || p.category === category)
    .sort((a, b) => (by === "novos" ? b.createdAt - a.createdAt : by === "menor" ? a.price - b.price : b.price - a.price));
  return (
    <>
      <div className="row">
        <h1>Todas as peças</h1>
        <label className="sort">Ordenar <select value={by} onChange={(e) => setBy(e.target.value as keyof typeof orders)}>{Object.entries(orders).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      </div>
      <div className="chips" role="group" aria-label="Categoria">
        {["", ...categories].map((c) => <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c || "Tudo"}</button>)}
      </div>
      <Grid list={list} />
    </>
  );
}

function CollectionPage({ id }: { id: string }) {
  const { collections, products } = useApp();
  const c = collections.find((x) => x.id === id);
  if (!c) return <Empty title="Esta coleção saiu da loja" />;
  const list = products.filter((p) => p.collections.includes(id));
  return (
    <>
      <section className="banner"><img src={photo(c.image)} alt="" /><div><h1>{c.title}</h1><p>{c.description}</p></div></section>
      {list.length ? <Grid list={list} /> : <Empty title="Ainda não há peças nesta coleção" />}
    </>
  );
}

function SearchPage({ query }: { query: string }) {
  const { products, collections } = useApp();
  const words = plain(query).split(/\s+/);
  const list = products.filter((p) => {
    const text = plain([p.title, p.category, p.description, ...p.tags, ...p.colors, ...collections.filter((c) => p.collections.includes(c.id)).map((c) => c.title)].join(" "));
    return words.every((w) => text.includes(w.length > 3 ? w.replace(/s$/, "") : w));
  });
  if (!list.length) return <Empty title={`Nada encontrado para “${query}”`} />;
  return <><h1>{list.length} {list.length === 1 ? "resultado" : "resultados"} para “{query}”</h1><Grid list={list} /></>;
}

function Favorites() {
  const { products, favorites } = useApp();
  const list = favorites.flatMap((id) => products.find((p) => p.id === id) ?? []);
  if (!list.length) return <Empty title="Nenhum favorito ainda" text="Toque no coração de uma peça para guardá-la aqui." />;
  return <><h1>Favoritos</h1><Grid list={list} /></>;
}

function Empty({ title, text = "Que tal olhar o resto da loja?" }: { title: string; text?: string }) {
  return <div className="empty"><h1>{title}</h1><p>{text}</p><a className="btn" href="#/tudo">Ver todas as peças</a></div>;
}

function Quantity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="quantity" role="group" aria-label="Quantidade">
      <button type="button" aria-label="Diminuir" disabled={value < 2} onClick={() => onChange(value - 1)}><Minus /></button>
      <output>{value}</output>
      <button type="button" aria-label="Aumentar" disabled={value > 8} onClick={() => onChange(value + 1)}><Plus /></button>
    </div>
  );
}

function Options({ name, list, value, onChange }: { name: string; list: string[]; value: string; onChange: (v: string) => void }) {
  if (!list.length) return null;
  return (
    <fieldset className="options">
      <legend>{name}</legend>
      {list.map((v) => <label key={v}><input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} /><span>{v}</span></label>)}
    </fieldset>
  );
}

function ProductPage({ id }: { id: string }) {
  const { products, collections, setCart, notify } = useApp();
  const p = products.find((x) => x.id === id);
  const [image, setImage] = useState(0);
  const [color, setColor] = useState(p?.colors[0] ?? "");
  const [size, setSize] = useState(p?.sizes.length === 1 ? p.sizes[0] : "");
  const [quantity, setQuantity] = useState(1);
  const [missing, setMissing] = useState(false);
  if (!p) return <Empty title="Esta peça saiu da loja" />;

  const related = products.filter((x) => x.id !== id && (x.category === p.category || x.collections.some((c) => p.collections.includes(c))))
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  const add = () => {
    if (p.sizes.length && !size) return setMissing(true);
    const line = { product: id, color: color || undefined, size: size || undefined, quantity };
    setCart((cart) => (cart.some((l) => same(l, line)) ? cart.map((l) => (same(l, line) ? { ...l, quantity: Math.min(9, l.quantity + quantity) } : l)) : [...cart, line]));
    notify("Peça na sacola");
  };

  return (
    <>
      <section className="product">
        <div className="gallery">
          <img src={photo(p.media[image] ?? p.media[0])} alt={p.title} />
          {p.media.length > 1 && <div>{p.media.map((m, i) => <button key={i} aria-label={`Foto ${i + 1}`} aria-pressed={i === image} onClick={() => setImage(i)}><img src={photo(m)} alt="" /></button>)}</div>}
        </div>
        <div className="info">
          <p className="crumbs">{collections.filter((c) => p.collections.includes(c.id)).map((c) => <a key={c.id} href={`#/colecao/${c.id}`}>{c.title}</a>)}</p>
          <div className="row"><h1>{p.title}</h1><Fav product={p} /></div>
          <p className="price">{money(p.price)}</p>
          <p>{p.description}</p>
          <Options name="Cor" list={p.colors} value={color} onChange={setColor} />
          <Options name="Tamanho" list={p.sizes} value={size} onChange={(v) => { setSize(v); setMissing(false); }} />
          {missing && <p className="error" role="alert">Escolha um tamanho para continuar.</p>}
          <div className="buy"><Quantity value={quantity} onChange={setQuantity} /><button className="btn" onClick={add}>Colocar na sacola</button></div>
          <a className="more" href="#/sacola">Ir para a sacola</a>
        </div>
      </section>
      {related.length > 0 && <section><h2>Combina com</h2><Grid list={related} /></section>}
    </>
  );
}

function Bag() {
  const { cart, setCart, products, addOrder, orders } = useApp();
  const [shipping, setShipping] = useState("comum");
  const [payment, setPayment] = useState("Pix");
  const items = cart.flatMap((line) => {
    const product = products.find((p) => p.id === line.product);
    return product ? [{ line, product }] : [];
  });
  if (!items.length) return <Empty title="Sua sacola está vazia" />;

  const subtotal = items.reduce((n, { line, product }) => n + product.price * line.quantity, 0);
  const standard = subtotal >= FREE_FROM ? 0 : STANDARD;
  const fee = shipping === "expresso" ? EXPRESS : standard;
  const finish = () => {
    const id = String(Math.max(1000, ...orders.map((o) => Number(o.id))) + 1);
    addOrder({
      id, customer: VISITOR, shipping: fee, total: subtotal + fee, payment, status: "Pago", createdAt: Date.now(),
      lines: items.map(({ line, product }) => ({ ...line, title: product.title, image: product.media[0], price: product.price })),
    });
    setCart(() => []);
    go(`pedidos/${id}`);
  };

  return (
    <>
      <h1>Sacola</h1>
      <div className="bag">
        <ul>
          {items.map(({ line, product }) => (
            <li key={`${line.product}${line.color}${line.size}`}>
              <a href={`#/produto/${product.id}`}><img src={photo(product.media[0])} alt="" /></a>
              <div>
                <h2>{product.title}</h2>
                <p>{[line.color, line.size].filter(Boolean).join(", ")}</p>
                <Quantity value={line.quantity} onChange={(n) => setCart((c) => c.map((l) => (same(l, line) ? { ...l, quantity: n } : l)))} />
              </div>
              <b>{money(product.price * line.quantity)}</b>
              <button className="icon" aria-label={`Tirar ${product.title}`} onClick={() => setCart((c) => c.filter((l) => !same(l, line)))}><Trash2 /></button>
            </li>
          ))}
        </ul>
        <aside>
          <fieldset className="choice"><legend>Entrega</legend>
            <label><input type="radio" name="frete" checked={shipping === "comum"} onChange={() => setShipping("comum")} /><span>Comum, 5 a 8 dias</span><b>{standard ? money(standard) : "Grátis"}</b></label>
            <label><input type="radio" name="frete" checked={shipping === "expresso"} onChange={() => setShipping("expresso")} /><span>Expressa, 2 dias</span><b>{money(EXPRESS)}</b></label>
          </fieldset>
          <fieldset className="choice"><legend>Pagamento simulado</legend>
            {["Pix", "Cartão"].map((v) => <label key={v}><input type="radio" name="pagamento" checked={payment === v} onChange={() => setPayment(v)} /><span>{v}</span></label>)}
          </fieldset>
          {standard > 0 && <p className="hint">Faltam {money(FREE_FROM - subtotal)} para o frete grátis.</p>}
          <dl><div><dt>Peças</dt><dd>{money(subtotal)}</dd></div><div><dt>Entrega</dt><dd>{fee ? money(fee) : "Grátis"}</dd></div><div className="total"><dt>Total</dt><dd>{money(subtotal + fee)}</dd></div></dl>
          <button className="btn" onClick={finish}>Finalizar pedido</button>
          <a className="more" href="#/tudo">Continuar comprando</a>
        </aside>
      </div>
    </>
  );
}

function Orders({ latest }: { latest: string }) {
  const { orders } = useApp();
  const mine = orders.filter((o) => o.customer === VISITOR);
  if (!mine.length) return <Empty title="Você ainda não fez pedidos" />;
  return (
    <>
      {mine.some((o) => o.id === latest) && <p className="done" role="status"><Check /><span>Pedido {latest} confirmado. Ele já aparece no <a href={`#/painel/pedidos/${latest}`}>painel da loja</a>, onde você pode mudar o andamento.</span></p>}
      <h1>Seus pedidos</h1>
      <ul className="orders">{mine.map((o) => <OrderCard key={o.id} order={o} />)}</ul>
    </>
  );
}

function OrderCard({ order: o }: { order: Order }) {
  const step = statuses.indexOf(o.status);
  return (
    <li>
      <div className="row"><h2>Pedido {o.id}</h2><span>{date(o.createdAt)}</span></div>
      <ol className="steps">{statuses.map((s, i) => <li key={s} data-on={i <= step} aria-current={i === step ? "step" : undefined}>{s}</li>)}</ol>
      <ul>{o.lines.map((l, i) => <li key={i}><img src={photo(l.image)} alt="" /><div><b>{l.title}</b><span>{[l.color, l.size, `${l.quantity} un.`].filter(Boolean).join(", ")}</span></div><span>{money(l.price * l.quantity)}</span></li>)}</ul>
      <p className="row"><span>{o.payment}, entrega {o.shipping ? money(o.shipping) : "grátis"}</span><b>Total {money(o.total)}</b></p>
    </li>
  );
}
