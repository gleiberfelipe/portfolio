import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown, Bike, Check, ChevronLeft, ChevronRight, Heart, House, Menu as MenuIcon, ReceiptText, Search, ShoppingBag, Plus, Star, Timer, Trash2, X,
} from "lucide-react";
import { categories, finalPrice, image, products, restaurantOf, restaurants, type Product, type Restaurant } from "./data";
import { Rail } from "./Rail";
import {
  go, missing, money, plain, productById, restaurantById, ShopContext, stepOf, steps, summary, useNow, useRoute, useShop, useStored,
  type Line, type Order, type Shop,
} from "./store";
import { DIAS, usePedidos, usePedidosDoLink } from "../../../servicos/pedidos/cliente";

export function App() {
  const [page = "", param = ""] = useRoute();
  const [cart, setCart] = useStored<Line[]>("fsw-foods:sacola", []);
  const [favorites, setFavorites] = useStored<string[]>("fsw-foods:favoritos", []);
  const [orders, setOrders, makeLink] = usePedidos<Order>("foods", "fsw-foods:pedidos");
  const [panel, setPanel] = useState<"" | "sacola" | "menu">("");
  /** Itens de outro restaurante, esperando a pessoa decidir se esvazia a sacola. */
  const [waiting, setWaiting] = useState<Line[] | null>(null);
  const [done, setDone] = useState(false);
  const { items, restaurant, subtotal, discount, fee, count, total } = summary(cart);

  const put = (lines: Line[], base: Line[]) => {
    const next = base.map((l) => ({ ...l }));
    for (const l of lines) {
      const same = next.find((x) => x.id === l.id);
      if (same) same.quantity = Math.min(20, same.quantity + l.quantity);
      else next.push({ ...l });
    }
    setCart(next);
    setWaiting(null);
    setPanel("sacola");
  };
  const shop: Shop = {
    cart,
    favorites,
    openCart: () => setPanel("sacola"),
    setQuantity: (id, quantity) => setCart((c) => (quantity > 0 ? c.map((l) => (l.id === id ? { ...l, quantity } : l)) : c.filter((l) => l.id !== id))),
    add: (lines) => {
      const other = restaurant && lines.some((l) => productById(l.id)?.restaurant !== restaurant.id);
      if (other) setWaiting(lines);
      else put(lines, cart);
    },
    toggleFavorite: (id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
  };
  const order = () => {
    if (!restaurant) return;
    setOrders([
      {
        number: Math.max(1000, ...orders.map((o) => o.number)) + 1,
        restaurant: restaurant.id,
        lines: items.map(({ product, quantity }) => ({ id: product.id, quantity, name: product.name, price: finalPrice(product) })),
        subtotal, discount, fee, createdAt: Date.now(),
      },
      ...orders,
    ]);
    setCart([]);
    setPanel("");
    setDone(true);
  };

  const product = page === "produto" ? productById(param) : undefined;
  const place = page === "restaurante" ? restaurantById(param) : undefined;
  const category = page === "categoria" ? categories.find((c) => c.id === param) : undefined;
  let screen: ReactNode;
  if (product) screen = <ProductPage key={product.id} product={product} />;
  else if (place) screen = <RestaurantPage restaurant={place} />;
  else if (category) screen = <Listing title={category.name} list={products.filter((p) => p.category === category.id)} current={category.id} />;
  else if (page === "ofertas") screen = <Listing title="Pedidos recomendados" list={offers} />;
  else if (page === "restaurantes") screen = <Places title="Restaurantes" list={restaurants} />;
  else if (page === "favoritos") screen = <Places title="Restaurantes favoritos" list={restaurants.filter((r) => favorites.includes(r.id))} empty="Toque no coração de um restaurante para guardar aqui." />;
  else if (page === "busca") screen = <Results key={param} text={param} />;
  else if (page === "pedidos" && param) screen = <SharedOrders id={param} />;
  else if (page === "pedidos") screen = <Orders makeLink={makeLink} orders={orders} onCancel={(n) => setOrders((all) => all.map((o) => (o.number === n ? { ...o, canceled: true } : o)))} />;
  else screen = <Home />;

  return (
    <ShopContext value={shop}>
      <header className={product || place ? "top inner-page" : "top"}>
        <a href="#/" className="logo" aria-label="FSW Foods, início">FSW <span>foods</span></a>
        <SearchBox text={page === "busca" ? param : ""} />
        <button className="square" aria-label={`Abrir sacola, ${count} itens`} onClick={() => setPanel("sacola")}>
          <ShoppingBag />{count > 0 && <b>{count}</b>}
        </button>
        <button className="square" aria-label="Abrir menu" onClick={() => setPanel("menu")}><MenuIcon /></button>
      </header>
      {screen}
      <footer>Demonstração. Os restaurantes são fictícios e nada é cobrado nem entregue.</footer>
      {count > 0 && panel === "" && (
        <div className="cart-bar">
          <p><span>Total com entrega</span><strong>{money(total)}</strong> <small>/ {count} {count === 1 ? "item" : "itens"}</small></p>
          <button className="btn" onClick={() => setPanel("sacola")}>Ver sacola</button>
        </div>
      )}

      <Modal open={panel === "sacola"} onClose={() => setPanel("")} label="Sacola" className="sheet">
        <Cart onOrder={order} onClose={() => setPanel("")} />
      </Modal>
      <Modal open={panel === "menu"} onClose={() => setPanel("")} label="Menu" className="sheet">
        <nav className="menu" onClick={() => setPanel("")}>
          <h2>Menu</h2>
          <a href="#/"><House /> Início</a>
          <a href="#/pedidos"><ReceiptText /> Meus pedidos</a>
          <a href="#/favoritos"><Heart /> Restaurantes favoritos</a>
          <hr />
          {categories.map((c) => <a key={c.id} href={`#/categoria/${c.id}`}><img src={image(c.photo)} alt="" /> {c.name}</a>)}
        </nav>
      </Modal>
      <Modal open={waiting !== null} onClose={() => setWaiting(null)} label="Trocar de restaurante" className="box">
        <h2>Um restaurante por vez</h2>
        <p>Sua sacola tem itens de {restaurant?.name}. Para adicionar este, ela será esvaziada.</p>
        <div className="row">
          <button className="btn plain" onClick={() => setWaiting(null)}>Manter sacola</button>
          <button className="btn" onClick={() => waiting && put(waiting, [])}>Esvaziar e adicionar</button>
        </div>
      </Modal>
      <Modal open={done} onClose={() => setDone(false)} label="Pedido confirmado" className="box center">
        <span className="tick"><Check /></span>
        <h2>Pedido confirmado!</h2>
        <p>Acompanhe cada etapa até a entrega na tela de pedidos.</p>
        <div className="row">
          <button className="btn plain" onClick={() => setDone(false)}>Fechar</button>
          <button className="btn" onClick={() => { setDone(false); go("pedidos"); }}>Ver pedidos</button>
        </div>
      </Modal>
    </ShopContext>
  );
}

const cheapestSnack = Math.min(...products.filter((p) => p.category === "lanches").map(finalPrice));
const offers = products.filter((p) => p.off > 0).sort((a, b) => b.off - a.off);

function Modal({ open, onClose, label, className, children }: { open: boolean; onClose: () => void; label: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open) dialog?.showModal();
    else dialog?.close();
    document.documentElement.classList.toggle("locked", document.querySelector("dialog[open]") !== null);
  }, [open]);
  return (
    <dialog ref={ref} className={className} aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <div className="inner">
          {className === "sheet" && <button className="square close" aria-label={`Fechar ${label.toLowerCase()}`} onClick={onClose}><X /></button>}
          {children}
        </div>
      )}
    </dialog>
  );
}

function SearchBox({ text }: { text: string }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const typed = String(new FormData(e.currentTarget).get("q")).trim();
    if (typed) go(`busca/${encodeURIComponent(typed)}`);
  };
  return (
    <form className="search" role="search" onSubmit={submit}>
      <input key={text} name="q" type="search" placeholder="Restaurante ou prato" aria-label="Buscar restaurante ou prato" defaultValue={text} />
      <button aria-label="Buscar"><Search /></button>
    </form>
  );
}

function CategoryList({ current }: { current?: string }) {
  return (
    <nav aria-label="Categorias">
      <Rail className="categories" active={current}>
        {categories.map((c) => (
          <a key={c.id} href={`#/categoria/${c.id}`} aria-current={c.id === current ? "page" : undefined}><img src={image(c.photo)} alt="" /> {c.name}</a>
        ))}
      </Rail>
    </nav>
  );
}

function ProductCard({ product: p, hidePlace }: { product: Product; hidePlace?: boolean }) {
  return (
    <a className="card" href={`#/produto/${p.id}`}>
      <span className="pic"><img src={image(p.id)} alt="" loading="lazy" />{p.off > 0 && <Off value={p.off} />}</span>
      <strong className="name">{p.name}</strong>
      <span className="price"><b>{money(finalPrice(p))}</b>{p.off > 0 && <s>{money(p.price)}</s>}</span>
      {!hidePlace && <small>{restaurantOf(p).name}</small>}
    </a>
  );
}

const Off = ({ value }: { value: number }) => <span className="off"><ArrowDown aria-hidden="true" />{value}%</span>;
const feeText = (r: Restaurant) => (r.fee ? money(r.fee) : "Entrega grátis");
const Rating = ({ value }: { value: number }) => <span className="rating"><Star aria-hidden="true" />{value.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}</span>;

function FavoriteButton({ restaurant: r }: { restaurant: Restaurant }) {
  const { favorites, toggleFavorite } = useShop();
  const on = favorites.includes(r.id);
  return <button className="heart" aria-pressed={on} aria-label={`${on ? "Remover" : "Guardar"} ${r.name} ${on ? "dos" : "nos"} favoritos`} onClick={() => toggleFavorite(r.id)}><Heart /></button>;
}

function PlaceCard({ restaurant: r }: { restaurant: Restaurant }) {
  return (
    <div className="place">
      <a href={`#/restaurante/${r.id}`}>
        <img src={image(r.id)} alt="" loading="lazy" />
        <strong>{r.name}</strong>
        <span className="meta"><Bike aria-hidden="true" /> {feeText(r)} <Timer aria-hidden="true" /> {r.minutes} min</span>
      </a>
      <Rating value={r.rating} />
      <FavoriteButton restaurant={r} />
    </div>
  );
}

function SectionTitle({ title, to }: { title: string; to: string }) {
  return <div className="section-title"><h2>{title}</h2><a href={`#/${to}`}>Ver todos <ChevronRight aria-hidden="true" /></a></div>;
}

function Home() {
  return (
    <main>
      <h1 className="hidden">FSW Foods, delivery de comida</h1>
      <CategoryList />
      <div className="banners">
        <a className="banner red" href="#/categoria/pizzas"><span>Até <b>30%</b> de desconto em pizzas</span><img src={image("caprese")} alt="" /></a>
        <a className="banner yellow" href="#/categoria/lanches"><span>A partir de <b>{money(cheapestSnack)}</b> em lanches</span><img src={image("cais-bacon")} alt="" /></a>
      </div>
      <SectionTitle title="Pedidos recomendados" to="ofertas" />
      <Rail className="rail">{offers.slice(0, 10).map((p) => <ProductCard key={p.id} product={p} />)}</Rail>
      <SectionTitle title="Restaurantes recomendados" to="restaurantes" />
      <Rail className="rail places">{[...restaurants].sort((a, b) => b.rating - a.rating).map((r) => <PlaceCard key={r.id} restaurant={r} />)}</Rail>
    </main>
  );
}

function Listing({ title, list, current }: { title: string; list: Product[]; current?: string }) {
  return (
    <main>
      <CategoryList current={current} />
      <h1>{title}</h1>
      <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </main>
  );
}

function Places({ title, list, empty }: { title: string; list: Restaurant[]; empty?: string }) {
  return (
    <main>
      <h1>{title}</h1>
      {list.length ? <div className="grid places">{list.map((r) => <PlaceCard key={r.id} restaurant={r} />)}</div> : <Empty icon={<Heart />} text={empty ?? ""} />}
    </main>
  );
}

function Results({ text }: { text: string }) {
  const has = (...fields: string[]) => plain(fields.join(" ")).includes(plain(text));
  const places = restaurants.filter((r) => has(r.name));
  const dishes = products.filter((p) => has(p.name, categories.find((c) => c.id === p.category)!.name));
  return (
    <main>
      <h1>Resultados para “{text}”</h1>
      {places.length > 0 && <><h2>Restaurantes</h2><div className="grid places">{places.map((r) => <PlaceCard key={r.id} restaurant={r} />)}</div></>}
      {dishes.length > 0 && <><h2>Pratos</h2><div className="grid">{dishes.map((p) => <ProductCard key={p.id} product={p} />)}</div></>}
      {!places.length && !dishes.length && <Empty icon={<Search />} text="Não encontrei nada com esse nome. Tente “pizza” ou “suco”." />}
    </main>
  );
}

function Empty({ icon, text }: { icon: ReactNode; text: string }) {
  return <div className="empty">{icon}<p>{text}</p><a className="btn" href="#/">Ver restaurantes</a></div>;
}

function Delivery({ restaurant: r }: { restaurant: Restaurant }) {
  return (
    <dl className="delivery">
      <div><dt>Entrega <Bike aria-hidden="true" /></dt><dd>{r.fee ? money(r.fee) : "Grátis"}</dd></div>
      <div><dt>Tempo <Timer aria-hidden="true" /></dt><dd>{r.minutes} min</dd></div>
    </dl>
  );
}

function RestaurantPage({ restaurant: r }: { restaurant: Restaurant }) {
  const own = products.filter((p) => p.restaurant === r.id);
  const groups = categories.map((c) => ({ ...c, list: own.filter((p) => p.category === c.id) })).filter((c) => c.list.length);
  return (
    <main className="detail wide">
      <div className="hero">
        <img src={image(r.id)} alt="" />
        <a className="round" href="#/" aria-label="Voltar ao início"><ChevronLeft /></a>
        <FavoriteButton restaurant={r} />
      </div>
      <div className="panel">
        <div className="headline"><h1>{r.name}</h1><Rating value={r.rating} /></div>
        <Delivery restaurant={r} />
        <div className="tags">{groups.map((g) => <button key={g.id} onClick={() => document.getElementById(g.id)?.scrollIntoView({ behavior: "smooth" })}>{g.name}</button>)}</div>
        {groups.map((g) => (
          <section key={g.id} id={g.id}><h2>{g.name}</h2><div className="grid">{g.list.map((p) => <ProductCard key={p.id} product={p} hidePlace />)}</div></section>
        ))}
      </div>
    </main>
  );
}

function Quantity({ value, name, onChange }: { value: number; name: string; onChange: (n: number) => void }) {
  return (
    <div className="quantity">
      <button aria-label={`Diminuir ${name}`} disabled={value <= 1} onClick={() => onChange(value - 1)}><ChevronLeft /></button>
      <output>{value}</output>
      <button className="more" aria-label={`Aumentar ${name}`} disabled={value >= 20} onClick={() => onChange(value + 1)}><ChevronRight /></button>
    </div>
  );
}

function ProductPage({ product: p }: { product: Product }) {
  const { add } = useShop();
  const [quantity, setQuantity] = useState(1);
  const r = restaurantOf(p);
  // Uma sobremesa ou bebida não puxa um prato aqui; a sacola faz essa sugestão.
  const groups = missing([p]).filter((g) => g.id !== "principal");
  const together = groups.flatMap((g) => g.list.slice(0, groups.length > 1 ? 2 : 3)).slice(0, 4);
  const [extras, setExtras] = useState<string[]>([]);
  const toggle = (id: string) => setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));
  const extrasPrice = together.reduce((n, x) => n + (extras.includes(x.id) ? finalPrice(x) : 0), 0);
  const others = products.filter((x) => x.restaurant === r.id && x.id !== p.id && !together.includes(x));
  return (
    <main className="detail">
      <div className="hero">
        <img src={image(p.id)} alt={p.name} />
        <a className="round" href={`#/restaurante/${r.id}`} aria-label={`Voltar para ${r.name}`}><ChevronLeft /></a>
      </div>
      <div className="panel">
        <a className="from" href={`#/restaurante/${r.id}`}><img src={image(r.id)} alt="" /> {r.name}</a>
        <h1>{p.name}</h1>
        <div className="buy">
          <p><strong>{money(finalPrice(p))}</strong>{p.off > 0 && <><Off value={p.off} /><s>De {money(p.price)}</s></>}</p>
          <Quantity value={quantity} name={p.name} onChange={setQuantity} />
        </div>
        <Delivery restaurant={r} />
        <h2>Sobre</h2>
        <p className="about">{p.description}</p>
        {together.length > 0 && (
          <fieldset className="together">
            <legend>Peça junto</legend>
            {together.map((x) => (
              <label key={x.id}>
                <img src={image(x.id)} alt="" />
                <span>{x.name}<b>+ {money(finalPrice(x))}</b></span>
                <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggle(x.id)} />
              </label>
            ))}
          </fieldset>
        )}
        <button className="btn add" onClick={() => { add([{ id: p.id, quantity }, ...extras.map((id) => ({ id, quantity: 1 }))]); setExtras([]); }}>
          Adicionar à sacola <span>{money(finalPrice(p) * quantity + extrasPrice)}</span>
        </button>
      </div>
      {others.length > 0 && (
        <section className="extras">
          <h2>Mais de {r.name}</h2>
          <Rail className="rail">{others.map((x) => <ProductCard key={x.id} product={x} hidePlace />)}</Rail>
        </section>
      )}
    </main>
  );
}

function Cart({ onOrder, onClose }: { onOrder: () => void; onClose: () => void }) {
  const { cart, setQuantity, add } = useShop();
  const { items, restaurant, subtotal, discount, fee, total } = summary(cart);
  if (!restaurant) return <div className="cart"><h2>Sacola</h2><div className="empty"><ShoppingBag /><p>Sua sacola está vazia.</p><button className="btn" onClick={onClose}>Escolher pratos</button></div></div>;
  const suggestion = missing(items.map((i) => i.product))[0];
  return (
    <div className="cart">
      <h2>Sacola</h2>
      <p className="from"><img src={image(restaurant.id)} alt="" /> {restaurant.name}, {restaurant.minutes} min</p>
      <ul>
        {items.map(({ product: p, quantity }) => (
          <li key={p.id}>
            <img src={image(p.id)} alt="" />
            <div>
              <h3>{p.name}</h3>
              <p className="price"><b>{money(finalPrice(p) * quantity)}</b>{p.off > 0 && <s>{money(p.price * quantity)}</s>}</p>
              <Quantity value={quantity} name={p.name} onChange={(n) => setQuantity(p.id, n)} />
            </div>
            <button className="square remove" aria-label={`Remover ${p.name}`} onClick={() => setQuantity(p.id, 0)}><Trash2 /></button>
          </li>
        ))}
      </ul>
      {suggestion && (
        <section className="suggest" key={suggestion.id}>
          <h3>{suggestion.ask}</h3>
          <Rail className="suggestions">
            {suggestion.list.map((p) => (
              <button key={p.id} aria-label={`Adicionar ${p.name}, ${money(finalPrice(p))}`} onClick={() => add([{ id: p.id, quantity: 1 }])}>
                <span className="thumb"><img src={image(p.id)} alt="" /><Plus /></span>
                <span>{p.name}</span>
                <b>{money(finalPrice(p))}</b>
              </button>
            ))}
          </Rail>
        </section>
      )}
      <dl className="bill">
        <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
        <div><dt>Entrega</dt><dd>{fee ? money(fee) : "Grátis"}</dd></div>
        {discount > 0 && <div className="saving"><dt>Descontos</dt><dd>- {money(discount)}</dd></div>}
        <div className="total"><dt>Total</dt><dd>{money(total)}</dd></div>
      </dl>
      <div className="actions">
        <button className="btn" onClick={onOrder}>Finalizar pedido <span>{money(total)}</span></button>
        <button className="btn plain" onClick={() => { onClose(); go(`restaurante/${restaurant.id}`); }}>Continuar comprando</button>
      </div>
      <p className="note">Pedido de demonstração, sem pagamento.</p>
    </div>
  );
}

/** Copia um link de leitura, que mostra os pedidos em outro aparelho. */
function ShareOrders({ makeLink }: { makeLink: () => Promise<string> }) {
  const [state, setState] = useState<"" | "busy" | "copied" | "failed">("");
  const [link, setLink] = useState("");
  const share = async () => {
    setState("busy");
    const made = await makeLink();
    setLink(made);
    setState(made ? "" : "failed");
    if (!made) return;
    try {
      await navigator.clipboard.writeText(made);
      setState("copied");
    } catch {
      // Sem permissão para copiar, o link aparece no campo.
    }
  };
  return (
    <div className="share">
      <button className="link" disabled={state === "busy"} onClick={share}>{state === "busy" ? "Criando link..." : "Ver em outro aparelho"}</button>
      {link && <input readOnly value={link} aria-label="Link dos seus pedidos" onFocus={(e) => e.currentTarget.select()} />}
      <p role="status">
        {state === "copied" ? "Link copiado. Quem abrir vê os pedidos." : state === "failed" ? "Não deu para criar o link agora. Seus pedidos continuam neste navegador." : `Os pedidos são apagados sozinhos depois de ${DIAS} dias.`}
      </p>
    </div>
  );
}

function SharedOrders({ id }: { id: string }) {
  const { pedidos, falhou } = usePedidosDoLink<Order>("foods", id);
  if (!pedidos) return <main className="narrow"><h1>Pedidos</h1><p role="status">{falhou ? "Não deu para buscar os pedidos agora. Tente de novo daqui a pouco." : "Buscando pedidos..."}</p></main>;
  return <Orders orders={pedidos} title="Pedidos" empty="Estes pedidos já foram apagados." />;
}

/** Sem onCancel, a lista é só para leitura (link compartilhado). */
function Orders({ orders, onCancel, makeLink, title = "Meus pedidos", empty = "Você ainda não fez nenhum pedido." }: { orders: Order[]; onCancel?: (n: number) => void; makeLink?: () => Promise<string>; title?: string; empty?: string }) {
  const { add } = useShop();
  const now = useNow(orders.length > 0);
  return (
    <main className="narrow">
      <h1>{title}</h1>
      {!orders.length && <Empty icon={<ReceiptText />} text={empty} />}
      <ul className="orders">
        {orders.map((o) => {
          const step = stepOf(o, now);
          const r = restaurantById(o.restaurant);
          return (
            <li key={o.number}>
              <div className="order-top">
                <span className={o.canceled ? "status off-line" : step === 3 ? "status" : "status live"} role="status">{o.canceled ? "Cancelado" : steps[step]}</span>
                <time dateTime={new Date(o.createdAt).toISOString()}>Nº {o.number}, {new Date(o.createdAt).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</time>
              </div>
              {!o.canceled && step < 3 && <div className="track" aria-hidden="true">{steps.map((s, i) => <i key={s} className={i < step ? "full" : i === step ? "now" : ""} />)}</div>}
              {r && <a className="from" href={`#/restaurante/${r.id}`}><img src={image(r.id)} alt="" /> {r.name} <ChevronRight aria-hidden="true" /></a>}
              <ul className="lines">{o.lines.map((l) => <li key={l.id}><b>{l.quantity}</b> {l.name ?? productById(l.id)?.name}<span>{money(l.price * l.quantity)}</span></li>)}</ul>
              <div className="order-foot">
                <strong>{money(o.subtotal - o.discount + o.fee)}</strong>
                {onCancel && !o.canceled && step === 0
                  ? <button className="link" onClick={() => onCancel(o.number)}>Cancelar pedido</button>
                  : <button className="link" disabled={!o.canceled && step < 3} onClick={() => add(o.lines.map(({ id, quantity }) => ({ id, quantity })))}>Refazer pedido</button>}
              </div>
            </li>
          );
        })}
      </ul>
      {makeLink && orders.length > 0 && <ShareOrders makeLink={makeLink} />}
    </main>
  );
}
