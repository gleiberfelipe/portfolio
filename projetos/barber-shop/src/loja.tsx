import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { chaveDoDia, type Reserva } from "./agenda";

type Estado = { nome: string; reservas: Reserva[] };
type Acoes = Estado & {
  entrar: (nome: string) => void;
  sair: () => void;
  reservar: (r: Omit<Reserva, "id">) => void;
  cancelar: (id: string) => void;
  avaliar: (id: string, nota: number) => void;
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

  const acoes: Acoes = {
    ...estado,
    entrar: (nome) => setEstado((e) => ({ ...e, nome })),
    sair: () => setEstado((e) => ({ ...e, nome: "" })),
    reservar: (r) => setEstado((e) => ({ ...e, reservas: [...e.reservas, { ...r, id: `${r.dia}-${r.hora}` }] })),
    cancelar: (id) => setEstado((e) => ({ ...e, reservas: e.reservas.filter((r) => r.id !== id) })),
    avaliar: (id, nota) => setEstado((e) => ({ ...e, reservas: e.reservas.map((r) => (r.id === id ? { ...r, nota } : r)) })),
  };
  return <Contexto value={acoes}>{children}</Contexto>;
}

export const useLoja = () => useContext(Contexto)!;
