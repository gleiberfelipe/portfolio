import { CalendarDays, ChevronLeft, House, LogIn, LogOut, MapPin, Menu as IconeMenu, Scissors, Search, Smartphone, Star } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { Agendar } from "./Agendar";
import { jaPassou, momento, porExtenso, type Reserva } from "./agenda";
import { barbeariaPorId, barbearias, foto, reais, servicoPorId, servicos, type Barbearia, type Servico } from "./dados";
import { Janela } from "./Janela";
import { Mapa } from "./Mapa";
import { useLoja } from "./loja";

const semAcento = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const emOrdem = (a: Reserva, b: Reserva) => +momento(a.dia, a.hora) - +momento(b.dia, b.hora);

function Entrar({ fechar, depois }: { fechar: () => void; depois?: () => void }) {
  const { entrar } = useLoja();
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nome = String(new FormData(e.currentTarget).get("nome")).trim();
    if (!nome) return;
    entrar(nome);
    (depois ?? fechar)();
  };
  return (
    <Janela titulo="Como podemos te chamar?" fechar={fechar}>
      <form className="entrar" onSubmit={enviar}>
        <label>
          Seu nome
          <input name="nome" required maxLength={40} pattern=".*\S.*" autoComplete="given-name" autoFocus />
        </label>
        <p>Esta é uma demonstração: não há senha, e seu nome fica só neste navegador.</p>
        <button className="cheio">Continuar</button>
      </form>
    </Janela>
  );
}

function CartaoReserva({ reserva: r, abrir }: { reserva: Reserva; abrir: () => void }) {
  const data = momento(r.dia);
  const passou = jaPassou(r);
  return (
    <button className="reserva" onClick={abrir}>
      <span className="info">
        <span className={passou ? "selo fim" : "selo"}>{passou ? "Finalizado" : "Confirmado"}</span>
        <strong>{servicoPorId(r.servico)?.nome}</strong>
        <span className="casa">
          <img src={foto(r.barbearia)} alt="" /> {barbeariaPorId(r.barbearia)?.nome}
        </span>
      </span>
      <span className="data">
        <span>{data.toLocaleDateString("pt-BR", { month: "long" })}</span>
        <b>{data.getDate()}</b>
        <span>{r.hora}</span>
      </span>
    </button>
  );
}

function Detalhe({ reserva: r, fechar }: { reserva: Reserva; fechar: () => void }) {
  const { cancelar, avaliar } = useLoja();
  const [certeza, setCerteza] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState("");
  const tentar = async (acao: Promise<void>, depois?: () => void) => {
    setErro("");
    setOcupado(true);
    try {
      await acao;
      depois?.();
    } catch (e) {
      setErro((e as Error).message);
    }
    setOcupado(false);
  };
  const barbearia = barbeariaPorId(r.barbearia)!;
  const servico = servicoPorId(r.servico)!;
  return (
    <Janela titulo="Sua reserva" fechar={fechar}>
      <Mapa barbearia={barbearia} />
      <dl className="resumo">
        <div className="principal">
          <dt>{servico.nome}</dt>
          <dd>{reais(servico.preco)}</dd>
        </div>
        <div>
          <dt>Data</dt>
          <dd>{porExtenso(r.dia)}</dd>
        </div>
        <div>
          <dt>Horário</dt>
          <dd>{r.hora}</dd>
        </div>
        <div>
          <dt>Barbearia</dt>
          <dd>{barbearia.nome}</dd>
        </div>
        <div>
          <dt>Pagamento</dt>
          <dd>{r.pago ? "Pago pelo site (teste)" : "Na barbearia"}</dd>
        </div>
      </dl>
      <Telefones numeros={barbearia.telefones} />
      {jaPassou(r) && (
        <fieldset className="estrelas">
          <legend>{r.nota ? "Sua avaliação" : "Como foi o atendimento?"}</legend>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={n <= (r.nota ?? 0) ? "icone cheia" : "icone"}
              aria-label={n === 1 ? "1 estrela" : `${n} estrelas`}
              aria-pressed={r.nota === n}
              disabled={ocupado}
              onClick={() => tentar(avaliar(r, n))}
            >
              <Star size={26} />
            </button>
          ))}
        </fieldset>
      )}
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      {jaPassou(r) ? (
        <Link className="cheio" to={`/barbearia/${barbearia.id}`}>
          Reservar de novo
        </Link>
      ) : certeza ? (
        <div className="certeza">
          <p>Cancelar esta reserva? O horário volta a ficar livre.</p>
          <button onClick={() => setCerteza(false)}>Manter</button>
          <button
            className="perigo"
            disabled={ocupado}
            onClick={() => tentar(cancelar(r), fechar)}
          >
            Sim, cancelar
          </button>
        </div>
      ) : (
        <button className="cheio perigo" onClick={() => setCerteza(true)}>
          Cancelar reserva
        </button>
      )}
    </Janela>
  );
}

function ListaReservas({ reservas }: { reservas: Reserva[] }) {
  const [id, setId] = useState("");
  const aberta = reservas.find((r) => r.id === id);
  return (
    <div className="reservas">
      {reservas.map((r) => (
        <CartaoReserva key={r.id} reserva={r} abrir={() => setId(r.id)} />
      ))}
      {aberta && <Detalhe reserva={aberta} fechar={() => setId("")} />}
    </div>
  );
}

function Telefones({ numeros }: { numeros: string[] }) {
  const [copiado, setCopiado] = useState("");
  const copiar = async (n: string) => {
    try {
      await navigator.clipboard.writeText(n);
      setCopiado(n);
    } catch {
      setCopiado("");
    }
  };
  return (
    <ul className="telefones">
      {numeros.map((n) => (
        <li key={n}>
          <Smartphone size={20} aria-hidden="true" />
          <span>{n}</span>
          <button onClick={() => copiar(n)} aria-label={`Copiar ${n}`}>
            {copiado === n ? "Copiado" : "Copiar"}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Busca({ valor = "" }: { valor?: string }) {
  const ir = useNavigate();
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const texto = String(new FormData(e.currentTarget).get("busca")).trim();
    ir(texto ? `/barbearias?busca=${encodeURIComponent(texto)}` : "/barbearias");
  };
  return (
    <form className="busca" role="search" onSubmit={enviar}>
      <input key={valor} name="busca" type="search" placeholder="Barbearia, rua ou serviço" aria-label="Buscar barbearia" defaultValue={valor} />
      <button className="roxo" aria-label="Buscar">
        <Search size={20} />
      </button>
    </form>
  );
}

function Rapida({ atual }: { atual?: string }) {
  return (
    <nav className="rapida" aria-label="Busca por serviço">
      {servicos.map((s) => (
        <Link key={s.id} to={`/barbearias?servico=${s.id}`} aria-current={atual === s.id ? "page" : undefined}>
          <s.icone size={17} aria-hidden="true" /> {s.nome}
        </Link>
      ))}
    </nav>
  );
}

function Cartao({ barbearia: b }: { barbearia: Barbearia }) {
  return (
    <Link className="cartao" to={`/barbearia/${b.id}`}>
      <span className="imagem">
        <img src={foto(b.id)} alt="" loading="lazy" />
        <span className="nota">
          <Star size={13} aria-hidden="true" /> {b.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}
        </span>
      </span>
      <strong>{b.nome}</strong>
      <span className="rua">{b.endereco}</span>
      <span className="botao">Reservar</span>
    </Link>
  );
}

function Inicio() {
  const { nome, reservas } = useLoja();
  const proximas = reservas.filter((r) => !jaPassou(r)).sort(emOrdem);
  const populares = barbearias.slice(5).sort((a, b) => b.avaliacoes - a.avaliacoes);
  return (
    <>
      <div className="abertura">
        <div>
          <h1>{nome ? `Olá, ${nome}!` : "Olá, vamos agendar um corte?"}</h1>
          <p>{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
        <Busca />
      </div>
      <Rapida />
      <div className="faixa" style={{ backgroundImage: `linear-gradient(90deg, #0d0e10f2 20%, #0d0e1066 75%), url(${foto("faixa")})` }}>
        <p>Agende nas melhores barbearias, sem ligar para ninguém.</p>
        <Link className="cheio" to="/barbearias">
          Ver barbearias
        </Link>
      </div>
      {nome && proximas.length > 0 && (
        <section>
          <h2>Agendamentos</h2>
          <ListaReservas reservas={proximas} />
        </section>
      )}
      <section>
        <h2>Recomendadas</h2>
        <div className="trilho">
          {barbearias.slice(0, 5).map((b) => (
            <Cartao key={b.id} barbearia={b} />
          ))}
        </div>
      </section>
      <section>
        <h2>Populares</h2>
        <div className="trilho">
          {populares.map((b) => (
            <Cartao key={b.id} barbearia={b} />
          ))}
        </div>
      </section>
    </>
  );
}

function Resultados() {
  const [params] = useSearchParams();
  const busca = params.get("busca") ?? "";
  const servico = servicoPorId(params.get("servico") ?? undefined);
  const achadas = barbearias.filter((b) =>
    servico
      ? b.servicos.includes(servico.id)
      : semAcento([b.nome, b.endereco, ...b.servicos.map((id) => servicoPorId(id)!.nome)].join(" ")).includes(semAcento(busca)),
  );
  return (
    <>
      <Busca valor={busca} />
      <Rapida atual={servico?.id} />
      <section>
        <h1>{servico ? servico.nome : busca ? `Resultados para “${busca}”` : "Todas as barbearias"}</h1>
        <p className="quantas" role="status">
          {achadas.length === 1 ? "1 barbearia" : `${achadas.length} barbearias`}
        </p>
        <div className="grade">
          {achadas.map((b) => (
            <Cartao key={b.id} barbearia={b} />
          ))}
        </div>
        {!achadas.length && (
          <p className="vazio">
            Tente outro nome ou <Link to="/barbearias">veja todas</Link>.
          </p>
        )}
      </section>
    </>
  );
}

function PaginaBarbearia({ avisar }: { avisar: (texto: string) => void }) {
  const barbearia = barbeariaPorId(useParams().id);
  if (!barbearia) return <NaoEncontrada />;
  return <Servicos barbearia={barbearia} avisar={avisar} />;
}

function Servicos({ barbearia, avisar }: { barbearia: Barbearia; avisar: (texto: string) => void }) {
  const { nome } = useLoja();
  const [servico, setServico] = useState<Servico>();
  const fechar = () => setServico(undefined);
  return (
    <>
      <Link className="voltar" to="/">
        <ChevronLeft size={18} aria-hidden="true" /> Barbearias
      </Link>
      <div className="detalhe">
        <img className="capa" src={foto(barbearia.id)} alt={`Interior da ${barbearia.nome}`} />
        <div className="titulo">
          <h1>{barbearia.nome}</h1>
          <p>
            <MapPin size={17} aria-hidden="true" /> {barbearia.endereco}
          </p>
          <p>
            <Star size={17} className="astro" aria-hidden="true" /> {barbearia.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} ({barbearia.avaliacoes} avaliações)
          </p>
        </div>
        <section className="lista">
          <h2>Serviços</h2>
          <ul className="servicos">
            {barbearia.servicos.map((id) => servicoPorId(id)!).map((s) => (
              <li key={s.id}>
                <img src={foto(s.id)} alt="" loading="lazy" />
                <div>
                  <strong>{s.nome}</strong>
                  <span>{s.descricao}</span>
                  <p>
                    <b>{reais(s.preco)}</b>
                    <button onClick={() => setServico(s)} aria-label={`Reservar ${s.nome}`}>
                      Reservar
                    </button>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <Mapa barbearia={barbearia} />
          <h2>Sobre nós</h2>
          <p>{barbearia.sobre}</p>
          <Telefones numeros={barbearia.telefones} />
          <dl className="horario">
            <div>
              <dt>Segunda a sábado</dt>
              <dd>09:00 às 21:00</dd>
            </div>
            <div>
              <dt>Domingo</dt>
              <dd>Fechado</dd>
            </div>
          </dl>
        </aside>
      </div>
      {servico && !nome && <Entrar fechar={fechar} depois={() => {}} />}
      {servico && nome && (
        <Agendar
          barbearia={barbearia}
          servico={servico}
          fechar={fechar}
          pronto={(aviso) => {
            fechar();
            avisar(aviso);
          }}
        />
      )}
    </>
  );
}

function MinhasReservas({ entrar }: { entrar: () => void }) {
  const { nome, reservas } = useLoja();
  const futuras = reservas.filter((r) => !jaPassou(r)).sort(emOrdem);
  const passadas = reservas
    .filter((r) => jaPassou(r))
    .sort(emOrdem)
    .reverse();
  if (!nome)
    return (
      <div className="vazio">
        <h1>Agendamentos</h1>
        <p>Entre para ver seus horários.</p>
        <button className="cheio" onClick={entrar}>
          Entrar
        </button>
      </div>
    );
  return (
    <>
      <h1>Agendamentos</h1>
      <section>
        <h2>Confirmadas</h2>
        <ListaReservas reservas={futuras} />
        {!futuras.length && (
          <p className="vazio">
            Você não tem horário marcado. <Link to="/">Escolha uma barbearia</Link>.
          </p>
        )}
      </section>
      {passadas.length > 0 && (
        <section>
          <h2>Finalizadas</h2>
          <ListaReservas reservas={passadas} />
        </section>
      )}
    </>
  );
}

function NaoEncontrada() {
  return (
    <div className="vazio">
      <h1>Página não encontrada</h1>
      <Link to="/">Ver barbearias</Link>
    </div>
  );
}

function Menu({ fechar, entrar }: { fechar: () => void; entrar: () => void }) {
  const { nome, sair } = useLoja();
  return (
    <Janela titulo="Menu" fechar={fechar}>
      <div className="conta">
        {nome ? (
          <>
            <span className="avatar">{nome[0].toUpperCase()}</span>
            <strong>{nome}</strong>
          </>
        ) : (
          <>
            <strong>Olá, faça seu login!</strong>
            <button
              className="icone roxo"
              aria-label="Entrar"
              onClick={() => {
                fechar();
                entrar();
              }}
            >
              <LogIn size={18} />
            </button>
          </>
        )}
      </div>
      <nav className="itens" onClick={fechar}>
        <Link to="/">
          <House size={18} aria-hidden="true" /> Início
        </Link>
        <Link to="/reservas">
          <CalendarDays size={18} aria-hidden="true" /> Agendamentos
        </Link>
        <hr />
        {servicos.map((s) => (
          <Link key={s.id} to={`/barbearias?servico=${s.id}`}>
            <s.icone size={18} aria-hidden="true" /> {s.nome}
          </Link>
        ))}
        {nome && (
          <>
            <hr />
            <button onClick={sair}>
              <LogOut size={18} aria-hidden="true" /> Sair da conta
            </button>
          </>
        )}
      </nav>
    </Janela>
  );
}

export function App() {
  const [menu, setMenu] = useState(false);
  const { conectado } = useLoja();
  const [entrando, setEntrando] = useState(false);
  const [aviso, setAviso] = useState("");
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setAviso("");
  }, [pathname, search]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 7000);
    return () => clearTimeout(t);
  }, [aviso]);

  return (
    <>
      <header className="topo">
        <Link to="/" className="marca">
          <Scissors size={22} aria-hidden="true" /> Barber Shop
        </Link>
        <nav>
          <Link to="/reservas">
            <CalendarDays size={18} aria-hidden="true" /> Agendamentos
          </Link>
          <button className="icone" onClick={() => setMenu(true)} aria-label="Abrir menu">
            <IconeMenu size={20} />
          </button>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/barbearias" element={<Resultados />} />
          <Route path="/barbearia/:id" element={<PaginaBarbearia avisar={setAviso} />} />
          <Route path="/reservas" element={<MinhasReservas entrar={() => setEntrando(true)} />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <footer>
        Demonstração. As barbearias são fictícias e {conectado ? "as reservas são salvas sem o seu nome." : "as reservas ficam só no seu navegador."}
      </footer>
      <div role="status" className="aviso-area">
        {aviso && (
          <p className="aviso">
            {aviso} <Link to="/reservas">Ver agendamentos</Link>
          </p>
        )}
      </div>
      {menu && <Menu fechar={() => setMenu(false)} entrar={() => setEntrando(true)} />}
      {entrando && <Entrar fechar={() => setEntrando(false)} />}
    </>
  );
}
