import { CalendarDays, LogOut, MapPin, Scissors, Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router";
import { Agendar } from "./Agendar";
import { jaPassou, momento, porExtenso, type Reserva } from "./agenda";
import { barbeariaPorId, barbearias, reais, servicoPorId, servicos, type Barbearia, type Servico } from "./dados";
import { Fachada } from "./Fachada";
import { Janela } from "./Janela";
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
        <p>Esta é uma demonstração: não há senha, e suas reservas ficam só neste navegador.</p>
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
        <span>{barbeariaPorId(r.barbearia)?.nome}</span>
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
  const { cancelar } = useLoja();
  const [certeza, setCerteza] = useState(false);
  const barbearia = barbeariaPorId(r.barbearia)!;
  const servico = servicoPorId(r.servico)!;
  return (
    <Janela titulo="Sua reserva" fechar={fechar}>
      <div className="capa pequena">
        <Fachada barbearia={barbearia} />
      </div>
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
          <dt>Endereço</dt>
          <dd>{barbearia.endereco}</dd>
        </div>
      </dl>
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
            onClick={() => {
              cancelar(r.id);
              fechar();
            }}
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
  const [aberta, setAberta] = useState<Reserva>();
  return (
    <div className="reservas">
      {reservas.map((r) => (
        <CartaoReserva key={r.id} reserva={r} abrir={() => setAberta(r)} />
      ))}
      {aberta && <Detalhe reserva={aberta} fechar={() => setAberta(undefined)} />}
    </div>
  );
}

function Inicio() {
  const { nome, reservas } = useLoja();
  const [busca, setBusca] = useState("");
  const proximas = reservas.filter((r) => !jaPassou(r)).sort(emOrdem);
  const achadas = barbearias.filter((b) => semAcento(`${b.nome} ${b.endereco} ${b.sobre}`).includes(semAcento(busca.trim())));
  return (
    <>
      <div className="abertura">
        <div>
          <h1>{nome ? `Olá, ${nome}!` : "Vamos agendar um corte?"}</h1>
          <p>{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
        <label className="busca">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Busque por uma barbearia"
            aria-label="Buscar barbearia"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </label>
      </div>
      {nome && proximas.length > 0 && !busca && (
        <section>
          <h2>Seus próximos horários</h2>
          <ListaReservas reservas={proximas} />
        </section>
      )}
      <section>
        <h2>{busca ? "Resultados" : "Barbearias"}</h2>
        <div className="grade">
          {achadas.map((b) => (
            <Link key={b.id} className="cartao" to={`/barbearia/${b.id}`}>
              <Fachada barbearia={b} />
              <strong>{b.nome}</strong>
              <span>{b.endereco}</span>
            </Link>
          ))}
        </div>
        {!achadas.length && <p className="vazio">Nenhuma barbearia encontrada para “{busca}”.</p>}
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
      <div className="abre">
        <div className="capa">
          <Fachada barbearia={barbearia} />
        </div>
        <div className="sobre">
          <h1>{barbearia.nome}</h1>
          <p>{barbearia.sobre}</p>
          <p className="endereco">
            <MapPin size={16} aria-hidden="true" /> {barbearia.endereco}
          </p>
          <p>Segunda a sábado, das 9h às 21h</p>
        </div>
      </div>
      <section>
        <h2>Serviços</h2>
        <ul className="servicos">
          {servicos.map((s) => (
            <li key={s.id}>
              <s.icone size={26} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <strong>{s.nome}</strong>
                <span>{s.descricao}</span>
                <b>{reais(s.preco)}</b>
              </div>
              <button onClick={() => setServico(s)} aria-label={`Reservar ${s.nome}`}>
                Reservar
              </button>
            </li>
          ))}
        </ul>
      </section>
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
        <h1>Reservas</h1>
        <p>Entre para ver seus horários.</p>
        <button className="cheio" onClick={entrar}>
          Entrar
        </button>
      </div>
    );
  return (
    <>
      <h1>Reservas</h1>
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

export function App() {
  const { nome, sair } = useLoja();
  const [entrando, setEntrando] = useState(false);
  const [aviso, setAviso] = useState("");
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setAviso("");
  }, [pathname]);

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
            <CalendarDays size={18} aria-hidden="true" /> Reservas
          </Link>
          {nome ? (
            <button className="icone" onClick={sair} aria-label="Sair" title="Sair">
              <LogOut size={18} />
            </button>
          ) : (
            <button onClick={() => setEntrando(true)}>Entrar</button>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/barbearia/:id" element={<PaginaBarbearia avisar={setAviso} />} />
          <Route path="/reservas" element={<MinhasReservas entrar={() => setEntrando(true)} />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <footer>Demonstração. As barbearias são fictícias e as reservas ficam só no seu navegador.</footer>
      <div role="status" className="aviso-area">
        {aviso && (
          <p className="aviso">
            {aviso} <Link to="/reservas">Ver reservas</Link>
          </p>
        )}
      </div>
      {entrando && <Entrar fechar={() => setEntrando(false)} />}
    </>
  );
}
