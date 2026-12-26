import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { chaveDoDia, type Reserva } from "./agenda";
import { avaliarReserva, buscarReservas, cancelarReserva, criarReserva, Recusado, temBanco } from "./banco";

type Estado = { nome: string; reservas: Reserva[] };
type Acoes = Estado & {
  entrar: (nome: string) => void;
  sair: () => void;
  /** Falso quando não há banco ou ele não respondeu: as reservas ficam só no navegador. */
  conectado: boolean;
  /** As três ações rejeitam com uma mensagem pronta para mostrar. */
  reservar: (r: Omit<Reserva, "id">) => Promise<void>;
  cancelar: (r: Reserva) => Promise<void>;
  avaliar: (r: Reserva, nota: number) => Promise<void>;
};

const CHAVE = "barber-shop";
const Contexto = createContext<Acoes | null>(null);

function inicial(): Estado {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
    if (salvo) return salvo;
  } catch {
    // Dados corrompidos ou armazenamento bloqueado: começa do zero.
  }
  const passado = new Date();
  passado.setDate(passado.getDate() - 12);
  return {
    nome: "",
    reservas: [{ id: "exemplo", barbearia: "vintage", servico: "corte", dia: chaveDoDia(passado), hora: "10:30" }],
  };
}

export function Loja({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState(inicial);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch {
      // Sem armazenamento, as reservas valem só até fechar a página.
    }
  }, [estado]);

  const [conectado, setConectado] = useState(false);
  useEffect(() => {
    if (!temBanco) return;
    let ativo = true;
    buscarReservas().then(
      (doBanco) => {
        if (!ativo) return;
        setConectado(true);
        // Mantém as que só existem neste navegador, como a de exemplo.
        setEstado((e) => ({ ...e, reservas: [...e.reservas.filter((r) => !r.noBanco), ...doBanco] }));
      },
      () => {},
    );
    return () => {
      ativo = false;
    };
  }, []);

  /** Para reservas que já estão no banco, sem ele não há como mudar nada. */
  const noBanco = async (r: Reserva, acao: () => Promise<boolean>) => {
    if (!r.noBanco) return;
    const feito = await acao().catch(() => {
      throw new Error("Não consegui falar com o servidor. Tente de novo em instantes.");
    });
    if (!feito) throw new Error("Essa reserva mudou. Atualize a página para ver como ela está.");
  };

  const acoes: Acoes = {
    ...estado,
    conectado,
    entrar: (nome) => setEstado((e) => ({ ...e, nome })),
    sair: () => setEstado((e) => ({ ...e, nome: "" })),
    reservar: async (r) => {
      let nova: Reserva = { ...r, id: `${r.dia}-${r.hora}` };
      if (conectado) {
        try {
          nova = { ...r, id: await criarReserva(r), noBanco: true };
        } catch (erro) {
          if (erro instanceof Recusado) throw erro;
          // O banco caiu no meio do caminho: a reserva fica só neste navegador.
          setConectado(false);
        }
      }
      setEstado((e) => ({ ...e, reservas: [...e.reservas, nova] }));
    },
    cancelar: async (r) => {
      await noBanco(r, () => cancelarReserva(r.id));
      setEstado((e) => ({ ...e, reservas: e.reservas.filter((x) => x.id !== r.id) }));
    },
    avaliar: async (r, nota) => {
      await noBanco(r, () => avaliarReserva(r.id, nota));
      setEstado((e) => ({ ...e, reservas: e.reservas.map((x) => (x.id === r.id ? { ...x, nota } : x)) }));
    },
  };
  return <Contexto value={acoes}>{children}</Contexto>;
}

export const useLoja = () => useContext(Contexto)!;
