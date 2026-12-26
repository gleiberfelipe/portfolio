import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { chaveDoDia, DIAS_ABERTOS, diaDisponivel, horariosLivres, porExtenso } from "./agenda";
import { reais, type Barbearia, type Servico } from "./dados";
import { Janela } from "./Janela";
import { useLoja } from "./loja";

function Calendario({ dia, escolher }: { dia: string; escolher: (dia: string) => void }) {
  const hoje = new Date();
  const [mes, setMes] = useState(() => new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  const fim = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + DIAS_ABERTOS);
  const outroMes = (n: number) => new Date(mes.getFullYear(), mes.getMonth() + n, 1);
  const total = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();

  return (
    <div className="calendario">
      <div className="mes">
        <button className="icone" aria-label="Mês anterior" disabled={mes <= hoje} onClick={() => setMes(outroMes(-1))}>
          <ChevronLeft size={18} />
        </button>
        <strong aria-live="polite">{mes.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</strong>
        <button className="icone" aria-label="Próximo mês" disabled={outroMes(1) > fim} onClick={() => setMes(outroMes(1))}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="dias">
        {["dom", "seg", "ter", "qua", "qui", "sex", "sáb"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: total }, (_, i) => {
          const data = new Date(mes.getFullYear(), mes.getMonth(), i + 1);
          const chave = chaveDoDia(data);
          return (
            <button
              key={chave}
              style={i ? undefined : { gridColumnStart: data.getDay() + 1 }}
              disabled={!diaDisponivel(data)}
              aria-pressed={dia === chave}
              aria-label={porExtenso(chave)}
              onClick={() => escolher(chave)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type Props = { barbearia: Barbearia; servico: Servico; fechar: () => void; pronto: (aviso: string) => void };

export function Agendar({ barbearia, servico, fechar, pronto }: Props) {
  const { reservas, reservar } = useLoja();
  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");
  const [pagarAgora, setPagarAgora] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const espera = useRef(0);
  useEffect(() => () => clearTimeout(espera.current), []);
  const livres = dia ? horariosLivres(barbearia.id, dia, reservas) : [];

  const concluir = () => {
    reservar({ barbearia: barbearia.id, servico: servico.id, dia, hora, pago: pagarAgora });
    pronto(`${servico.nome} marcado para ${porExtenso(dia)}, às ${hora}.`);
  };
  const confirmar = () => {
    if (!pagarAgora) return concluir();
    // Pagamento simulado: só a espera de uma resposta que sempre dá certo.
    setEnviando(true);
    espera.current = window.setTimeout(concluir, 1400);
  };

  return (
    <Janela titulo="Fazer reserva" fechar={fechar}>
      <Calendario
        dia={dia}
        escolher={(d) => {
          setDia(d);
          setHora("");
        }}
      />
      {dia && (
        <section className="horas" aria-label="Horários livres">
          {livres.map((h) => (
            <button key={h} aria-pressed={h === hora} onClick={() => setHora(h)}>
              {h}
            </button>
          ))}
          {!livres.length && <p>Não há mais horários neste dia. Escolha outro.</p>}
        </section>
      )}
      <dl className="resumo">
        <div className="principal">
          <dt>{servico.nome}</dt>
          <dd>{reais(servico.preco)}</dd>
        </div>
        <div>
          <dt>Barbearia</dt>
          <dd>{barbearia.nome}</dd>
        </div>
        <div>
          <dt>Data</dt>
          <dd>{dia ? porExtenso(dia) : "Escolha um dia"}</dd>
        </div>
        <div>
          <dt>Horário</dt>
          <dd>{hora || "Escolha um horário"}</dd>
        </div>
      </dl>
      {hora && (
        <fieldset className="pagar" disabled={enviando}>
          <legend>Pagamento</legend>
          <label>
            <input type="radio" name="pagar" checked={!pagarAgora} onChange={() => setPagarAgora(false)} />
            <span>Pagar na barbearia</span>
          </label>
          <label>
            <input type="radio" name="pagar" checked={pagarAgora} onChange={() => setPagarAgora(true)} />
            <span>
              Pagar agora <small>Teste, nada é cobrado</small>
            </span>
          </label>
        </fieldset>
      )}
      <button className="cheio" disabled={enviando || !livres.includes(hora)} onClick={confirmar}>
        {enviando ? "Processando pagamento..." : pagarAgora ? `Pagar ${reais(servico.preco)} e reservar` : "Confirmar reserva"}
      </button>
    </Janela>
  );
}
