import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Check, ChefHat, ChevronLeft, ChevronRight, Clock, CreditCard, Plus, QrCode, ReceiptText, ShoppingBag, ShoppingBasket, Star, Trash2, Utensils, X,
} from "lucide-react";
import { image, menu, products, restaurant, type Product } from "./menu";
import { Rail } from "./Rail";
import {
  addLines, count, digits, exampleCpf, formatCpf, go, lineKey, methodName, missing, money, priceOf, statusName, statusOf, total, useNow, useRoute, useStored, validCpf,
  type Line, type Method, type Order,
} from "./store";
import { DIAS, usePedidos, usePedidosDoLink } from "../../../servicos/pedidos/cliente";

export function App() {
  const [page = "", param = ""] = useRoute();
  const [method, setMethod] = useStored<Method | null>("fsw-burger:consumo", null);
  const [cart, setCart] = useStored<Line[]>("fsw-burger:sacola", []);
  const [orders, setOrders, makeLink] = usePedidos<Order>("donalds", "fsw-burger:pedidos");
  const [cpf, setCpf] = useStored("fsw-burger:cpf", "");
  const [category, setCategory] = useState(menu[0].id);
  const [bagOpen, setBagOpen] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [paid, setPaid] = useState<number | null>(null);

  const add = (lines: Line[]) => {
    setCart((c) => addLines(c, lines));
    setBagOpen(true);
  };
  const finish = () => {
    setBagOpen(false);
    setFinishing(true);
  };
  const createOrder = (name: string, document: string) => {
    const number = Math.max(100, ...orders.map((o) => o.number)) + 1;
    const order: Order = {
      number, name, cpf: digits(document), method: method ?? "aqui", createdAt: Date.now(),
      lines: cart.map((l) => ({ ...l, price: priceOf(l) })),
    };
    setOrders([order, ...orders]);
    setCpf(order.cpf);
    setCart([]);
    setFinishing(false);
    go(`pagamento/${number}`);
  };
  const pay = (number: number, approved: boolean) => {
    setOrders((all) =>
      all.map((o) => (o.number === number ? (approved ? { ...o, paidAt: Date.now(), failed: false } : { ...o, failed: true }) : o)),
    );
    if (approved) {
      setPaid(number);
      go("pedidos");
    }
  };

  const keepBuying = () => {
    setBagOpen(false);
    go("cardapio");
  };
  const bag = <Bag cart={cart} setCart={setCart} method={method} setMethod={setMethod} onFinish={finish} onKeepBuying={keepBuying} />;
  const product = page === "produto" ? products.get(param) : undefined;
  const order = page === "pagamento" ? orders.find((o) => String(o.number) === param) : undefined;

  let screen: ReactNode;
  if (page === "pedidos" && param) {
    screen = <SharedOrders id={param} onRepeat={add} />;
  } else if (page === "pedidos") {
    screen = <Orders orders={orders} cpf={cpf} setCpf={setCpf} onRepeat={add} makeLink={makeLink} />;
  } else if (order && !order.paidAt) {
    screen = <Payment key={order.number} order={order} onPay={(ok) => pay(order.number, ok)} />;
  } else if (method && product) {
    screen = <ProductPage key={product.id} product={product} bagCount={count(cart)} onBag={() => setBagOpen(true)} onAdd={add} />;
  } else if (method && page) {
    screen = <MenuPage category={category} setCategory={setCategory} cart={cart} bag={bag} onBag={() => setBagOpen(true)} />;
  } else {
    screen = (
      <Welcome
        onChoose={(m) => {
          setMethod(m);
          go("cardapio");
        }}
      />
    );
  }

  return (
    <>
      {screen}
      <Modal open={bagOpen} onClose={() => setBagOpen(false)} label="Sacola" className="sheet">
        <button className="round close" aria-label="Fechar sacola" onClick={() => setBagOpen(false)}><X /></button>
        {bag}
      </Modal>
      <Modal open={finishing} onClose={() => setFinishing(false)} label="Quase lá!" className="box">
        <FinishForm onCancel={() => setFinishing(false)} onFinish={createOrder} />
      </Modal>
      <Modal open={paid !== null} onClose={() => setPaid(null)} label="Pedido efetuado" className="box done">
        <span className="tick"><Check /></span>
        <h2>Pedido efetuado!</h2>
        <p>Sua senha é <strong>{paid}</strong>. Acompanhe o preparo na tela de pedidos.</p>
        <div className="row">
          <button className="btn plain" onClick={() => { setPaid(null); go("cardapio"); }}>Pedir mais</button>
          <button className="btn red" onClick={() => setPaid(null)}>Ver pedidos</button>
        </div>
      </Modal>
    </>
  );
}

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
      {open && <div className="inner">{children}</div>}
    </dialog>
  );
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#d92a1c" />
      <path d="M10 21a14 11 0 0 1 28 0z" fill="#ffb70a" />
      <path d="M9 25.5q3.75 4 7.5 0t7.5 0 7.5 0 7.5 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 32h28v1a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5z" fill="#ffb70a" />
    </svg>
  );
}

function Welcome({ onChoose }: { onChoose: (m: Method) => void }) {
  return (
    <main className="welcome">
      <div className="photo" style={{ backgroundImage: `url(${image("duplo-cheddar")})` }} />
      <div className="choice">
        <Logo />
        <p className="brand">{restaurant.name}</p>
        <h1>Seja bem-vindo!</h1>
        <p className="muted">Como você quer aproveitar sua refeição? Escolha, monte o pedido e retire no balcão pela senha.</p>
        <div className="methods">
          <button onClick={() => onChoose("aqui")}><Utensils /><span>{methodName.aqui}</span></button>
          <button onClick={() => onChoose("levar")}><ShoppingBag /><span>{methodName.levar}</span></button>
        </div>
        <button className="link" onClick={() => go("pedidos")}>Ver meus pedidos</button>
      </div>
    </main>
  );
}

function MenuPage({ category, setCategory, cart, bag, onBag }: { category: string; setCategory: (id: string) => void; cart: Line[]; bag: ReactNode; onBag: () => void }) {
  const current = menu.find((c) => c.id === category) ?? menu[0];
  const items = count(cart);
  return (
    <div className="menu">
      <header className="cover" style={{ backgroundImage: `url(${image("capa")})` }}>
        <button className="round" aria-label="Voltar ao início" onClick={() => go("")}><ChevronLeft /></button>
        <button className="round" aria-label="Meus pedidos" onClick={() => go("pedidos")}><ReceiptText /></button>
      </header>
      <main className="panel">
        <div className="who">
          <Logo />
          <div><h1>{restaurant.name}</h1><p className="muted">{restaurant.description}</p></div>
          <span className="rating"><Star aria-hidden="true" /> 5,0</span>
          <p className="open"><Clock aria-hidden="true" /> Aberto</p>
        </div>
        <nav className="tabs" aria-label="Categorias">
          {menu.map((c) => (
            <button
              key={c.id}
              aria-pressed={c === current}
              onClick={(e) => {
                setCategory(c.id);
                e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
              }}
            >
              {c.name}
            </button>
          ))}
        </nav>
        <h2>{current.name}</h2>
        <ul className="products" key={current.id}>
          {current.products.map((p) => (
            <li key={p.id}>
              <a href={`#/produto/${p.id}`}>
                <div>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.description}</p>
                  <strong>{money(p.price)}</strong>
                </div>
                <img src={image(p.id)} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </main>
      <aside className="side" aria-label="Sacola">{bag}</aside>
      {items > 0 && (
        <div className="total-bar">
          <p><span>Total do pedido</span><strong>{money(total(cart))}</strong> <small>/ {items} {items === 1 ? "item" : "itens"}</small></p>
          <button className="btn yellow" onClick={onBag}>Ver sacola</button>
        </div>
      )}
    </div>
  );
}

function Quantity({ value, name, min = 1, onChange }: { value: number; name: string; min?: number; onChange: (n: number) => void }) {
  return (
    <div className="quantity">
      <button aria-label={`Diminuir ${name}`} disabled={value <= min} onClick={() => onChange(value - 1)}><ChevronLeft /></button>
      <output>{value}</output>
      <button className="more" aria-label={`Aumentar ${name}`} disabled={value >= 20} onClick={() => onChange(value + 1)}><ChevronRight /></button>
    </div>
  );
}

function ProductPage({ product, bagCount, onBag, onAdd }: { product: Product; bagCount: number; onBag: () => void; onAdd: (lines: Line[]) => void }) {
  const [quantity, setQuantity] = useState(1);
  const [removed, setRemoved] = useState<string[]>([]);
  const toggle = (item: string) => setRemoved((r) => (r.includes(item) ? r.filter((i) => i !== item) : [...r, item].sort()));
  // Uma sobremesa ou bebida não puxa um lanche aqui; a sacola faz essa sugestão.
  const groups = missing([product.id]).filter((g) => g.id !== "lanches");
  const together = groups.flatMap((g) => g.products.slice(0, groups.length > 1 ? 2 : 3)).slice(0, 4);
  const [extras, setExtras] = useState<string[]>([]);
  const toggleExtra = (id: string) => setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));
  const extrasPrice = together.reduce((n, x) => n + (extras.includes(x.id) ? x.price : 0), 0);
  const addAll = () => {
    onAdd([{ id: product.id, quantity, removed }, ...extras.map((id) => ({ id, quantity: 1, removed: [] }))]);
    setExtras([]);
  };
  return (
    <main className="product">
      <div className="hero">
        <img src={image(product.id)} alt={product.name} />
        <button className="round" aria-label="Voltar ao cardápio" onClick={() => go("cardapio")}><ChevronLeft /></button>
        <button className="round" aria-label={`Abrir sacola, ${bagCount} itens`} onClick={onBag}>
          <ShoppingBasket />{bagCount > 0 && <b>{bagCount}</b>}
        </button>
      </div>
      <div className="panel">
        <p className="from"><Logo /> {restaurant.name}</p>
        <h1>{product.name}</h1>
        <div className="price">
          <strong>{money(product.price)}</strong>
          <Quantity value={quantity} name={product.name} onChange={setQuantity} />
        </div>
        <h2>Sobre</h2>
        <p className="muted">{product.description}</p>
        {product.ingredients && (
          <fieldset>
            <legend><ChefHat aria-hidden="true" /> Do seu jeito</legend>
            <p className="muted">Desmarque o que você não quer.</p>
            {product.ingredients.map((item) => (
              <label key={item}>
                <input type="checkbox" checked={!removed.includes(item)} onChange={() => toggle(item)} />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
        )}
        {together.length > 0 && (
          <fieldset className="together">
            <legend>Peça junto</legend>
            {together.map((x) => (
              <label key={x.id}>
                <img src={image(x.id)} alt="" />
                <span>{x.name}<b>+ {money(x.price)}</b></span>
                <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggleExtra(x.id)} />
              </label>
            ))}
          </fieldset>
        )}
        <button className="btn yellow add" onClick={addAll}>
          Adicionar à sacola <span>{money(product.price * quantity + extrasPrice)}</span>
        </button>
      </div>
    </main>
  );
}

function Bag({ cart, setCart, method, setMethod, onFinish, onKeepBuying }: { cart: Line[]; setCart: (c: Line[]) => void; method: Method | null; setMethod: (m: Method) => void; onFinish: () => void; onKeepBuying: () => void }) {
  const suggestion = missing(cart.map((l) => l.id))[0];
  const change = (key: string, quantity: number) => setCart(cart.map((l) => (lineKey(l) === key ? { ...l, quantity } : l)));
  return (
    <div className="bag">
      <h2>Sacola</h2>
      {cart.length === 0 ? (
        <div className="empty"><ShoppingBasket aria-hidden="true" /><p>Sua sacola está vazia.</p><p className="muted">Escolha um item do cardápio para começar.</p><button className="btn yellow keep" onClick={onKeepBuying}>Ver cardápio</button></div>
      ) : (
        <>
          <ul>
            {cart.map((l) => {
              const name = products.get(l.id)?.name ?? "";
              const key = lineKey(l);
              return (
                <li key={key}>
                  <img src={image(l.id)} alt="" />
                  <div>
                    <h3>{name}</h3>
                    {l.removed.length > 0 && <p className="muted">Sem {l.removed.join(", ").toLowerCase()}</p>}
                    <strong>{money(priceOf(l) * l.quantity)}</strong>
                    <Quantity value={l.quantity} name={name} onChange={(n) => change(key, n)} />
                  </div>
                  <button className="remove" aria-label={`Remover ${name}`} onClick={() => setCart(cart.filter((x) => lineKey(x) !== key))}><Trash2 /></button>
                </li>
              );
            })}
          </ul>
          {suggestion && (
            <section className="suggest" key={suggestion.id}>
              <h3>{suggestion.ask}</h3>
              <Rail className="suggestions">
                {suggestion.products.map((p) => (
                  <button key={p.id} aria-label={`Adicionar ${p.name}, ${money(p.price)}`} onClick={() => setCart(addLines(cart, [{ id: p.id, quantity: 1, removed: [] }]))}>
                    <span className="thumb"><img src={image(p.id)} alt="" /><Plus /></span>
                    <span>{p.name}</span>
                    <b>{money(p.price)}</b>
                  </button>
                ))}
              </Rail>
            </section>
          )}
          <div className="switch" role="group" aria-label="Forma de consumo">
            {(["aqui", "levar"] as const).map((m) => (
              <button key={m} aria-pressed={method === m} onClick={() => setMethod(m)}>{methodName[m]}</button>
            ))}
          </div>
          <p className="sum"><span>Total</span><strong>{money(total(cart))}</strong></p>
          <div className="actions">
            <button className="btn yellow" onClick={onFinish}>Finalizar pedido <span>{money(total(cart))}</span></button>
            <button className="btn plain keep" onClick={onKeepBuying}>Continuar comprando</button>
          </div>
        </>
      )}
    </div>
  );
}

function CpfField({ value, onChange, error }: { value: string; onChange: (v: string) => void; error: string }) {
  return (
    <div className="field">
      <label htmlFor="cpf">Seu CPF</label>
      <input id="cpf" inputMode="numeric" autoComplete="off" placeholder="000.000.000-00" value={value} onChange={(e) => onChange(formatCpf(e.target.value))} aria-invalid={!!error} aria-describedby="cpf-help" />
      <p id="cpf-help" className={error ? "error" : "muted"} role={error ? "alert" : undefined}>
        {error || "Esta é uma demonstração: prefira o CPF de exemplo."}
      </p>
      <button type="button" className="link" onClick={() => onChange(exampleCpf)}>Usar CPF de exemplo</button>
    </div>
  );
}

function FinishForm({ onCancel, onFinish }: { onCancel: () => void; onFinish: (name: string, cpf: string) => void }) {
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [tried, setTried] = useState(false);
  const nameError = tried && !name.trim() ? "Digite seu nome para chamarmos no balcão." : "";
  const cpfError = tried && !validCpf(cpf) ? "Confira o CPF, os números não batem." : "";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (name.trim() && validCpf(cpf)) onFinish(name.trim(), cpf);
  };
  return (
    <form onSubmit={submit} noValidate>
      <h2>Quase lá!</h2>
      <p className="muted">Para finalizar o pedido, preencha seus dados. Nome e CPF ficam só neste navegador.</p>
      <div className="field">
        <label htmlFor="name">Seu nome</label>
        <input id="name" autoComplete="off" maxLength={40} placeholder="Como podemos chamar você?" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!nameError} aria-describedby={nameError ? "name-error" : undefined} />
        {nameError && <p id="name-error" className="error" role="alert">{nameError}</p>}
      </div>
      <CpfField value={cpf} onChange={setCpf} error={cpfError} />
      <div className="row">
        <button type="button" className="btn plain" onClick={onCancel}>Cancelar</button>
        <button className="btn red">Finalizar</button>
      </div>
    </form>
  );
}

function Payment({ order, onPay }: { order: Order; onPay: (approved: boolean) => void }) {
  const [way, setWay] = useState<"cartao" | "pix">("cartao");
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const send = (approved: boolean) => {
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      onPay(approved);
    }, 1300);
  };
  return (
    <main className="page payment">
      <header><button className="round" aria-label="Ir para meus pedidos" onClick={() => go("pedidos")}><ChevronLeft /></button><h1>Pagamento</h1></header>
      <p className="notice">Pagamento de teste. Nenhum valor é cobrado e nenhum dado de cartão é pedido.</p>
      <section>
        <h2>Pedido {order.number}</h2>
        <OrderLines order={order} />
        <p className="sum"><span>Total</span><strong>{money(total(order.lines))}</strong></p>
      </section>
      <section>
        <h2>Como você quer pagar?</h2>
        <div className="ways">
          <button aria-pressed={way === "cartao"} onClick={() => setWay("cartao")}><CreditCard /> Cartão</button>
          <button aria-pressed={way === "pix"} onClick={() => setWay("pix")}><QrCode /> Pix</button>
        </div>
        {order.failed && !busy && <p className="error" role="alert">O pagamento foi recusado. Tente de novo ou troque a forma de pagamento.</p>}
        <button className="btn yellow" disabled={busy} onClick={() => send(true)}>{busy ? "Processando..." : `Pagar ${money(total(order.lines))}`}</button>
        <button className="link" disabled={busy} onClick={() => send(false)}>Simular pagamento recusado</button>
      </section>
    </main>
  );
}

function OrderLines({ order }: { order: Order }) {
  return (
    <ul className="lines">
      {order.lines.map((l) => (
        <li key={lineKey(l)}>
          <b>{l.quantity}</b>
          <span>{products.get(l.id)?.name}{l.removed.length > 0 && <small>Sem {l.removed.join(", ").toLowerCase()}</small>}</span>
          <span>{money(l.price * l.quantity)}</span>
        </li>
      ))}
    </ul>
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
        {state === "copied" ? "Link copiado. Quem abrir vê os pedidos, sem seu nome nem CPF." : state === "failed" ? "Não deu para criar o link agora. Seus pedidos continuam neste navegador." : `Os pedidos são apagados sozinhos depois de ${DIAS} dias.`}
      </p>
    </div>
  );
}

function SharedOrders({ id, onRepeat }: { id: string; onRepeat: (l: Line[]) => void }) {
  const { pedidos, falhou } = usePedidosDoLink<Order>("donalds", id);
  // Só mostra o que existe no cardápio, já que o conteúdo vem de um link.
  const orders = pedidos?.map((o) => ({ ...o, lines: o.lines.map((l) => ({ ...l, removed: (l.removed ?? []).filter((r) => products.get(l.id)?.ingredients?.includes(r)) })) }));
  const now = useNow(!!orders?.length);
  return (
    <main className="page">
      <header>
        <button className="round" aria-label="Voltar ao cardápio" onClick={() => go("cardapio")}><ChevronLeft /></button>
        <h1>Pedidos</h1>
      </header>
      {!orders ? <p role="status">{falhou ? "Não deu para buscar os pedidos agora. Tente de novo daqui a pouco." : "Buscando pedidos..."}</p>
        : orders.length === 0 ? <div className="empty"><ReceiptText aria-hidden="true" /><p>Estes pedidos já foram apagados.</p><button className="btn yellow" onClick={() => go("cardapio")}>Ver cardápio</button></div>
        : <OrderList orders={orders} now={now} onRepeat={onRepeat} readOnly />}
    </main>
  );
}

function Orders({ orders, cpf, setCpf, onRepeat, makeLink }: { orders: Order[]; cpf: string; setCpf: (v: string) => void; onRepeat: (l: Line[]) => void; makeLink?: () => Promise<string> }) {
  const [typed, setTyped] = useState("");
  const [tried, setTried] = useState(false);
  const mine = orders.filter((o) => o.cpf === cpf);
  const now = useNow(mine.length > 0);
  return (
    <main className="page">
      <header>
        <button className="round" aria-label="Voltar ao cardápio" onClick={() => go("cardapio")}><ChevronLeft /></button>
        <h1>Meus pedidos</h1>
        {cpf && <button className="link" onClick={() => { setCpf(""); setTyped(""); setTried(false); }}>Trocar CPF</button>}
      </header>
      {!cpf ? (
        <form className="lookup" noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (validCpf(typed)) setCpf(digits(typed)); }}>
          <p>Informe o CPF usado no pedido para ver o andamento.</p>
          <CpfField value={typed} onChange={setTyped} error={tried && !validCpf(typed) ? "Confira o CPF, os números não batem." : ""} />
          <button className="btn red">Buscar pedidos</button>
        </form>
      ) : mine.length === 0 ? (
        <div className="empty"><ReceiptText aria-hidden="true" /><p>Nenhum pedido com este CPF.</p><button className="btn yellow" onClick={() => go("cardapio")}>Ver cardápio</button></div>
      ) : (
        <>
          <OrderList orders={mine} now={now} onRepeat={onRepeat} />
          {makeLink && <ShareOrders makeLink={makeLink} />}
        </>
      )}
    </main>
  );
}

function OrderList({ orders, now, onRepeat, readOnly }: { orders: Order[]; now: number; onRepeat: (l: Line[]) => void; readOnly?: boolean }) {
  return (
    <ul className="orders">
      {orders.map((o) => {
        const status = statusOf(o, now);
        const step = ["confirmado", "preparo", "pronto"].indexOf(status);
        return (
          <li key={o.number}>
            <div className="top">
              <span className={`status ${status}`} role="status">{statusName[status]}</span>
              <time dateTime={new Date(o.createdAt).toISOString()}>{new Date(o.createdAt).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</time>
            </div>
            <div className="ticket">
              <p><span>Senha</span><strong>{o.number}</strong></p>
              <p><span>{methodName[o.method]}</span>{o.name}</p>
            </div>
            {step >= 0 && <div className="steps" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < step || status === "pronto" ? "full" : i === step ? "now" : ""} />)}</div>}
            <OrderLines order={o} />
            <div className="foot">
              <strong>{money(total(o.lines))}</strong>
              {o.paidAt
                ? <button className="link" onClick={() => onRepeat(o.lines.map(({ id, quantity, removed }) => ({ id, quantity, removed })))}>Pedir de novo</button>
                : !readOnly && <button className="btn red" onClick={() => go(`pagamento/${o.number}`)}>Pagar agora</button>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
