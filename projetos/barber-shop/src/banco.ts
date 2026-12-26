import type { Reserva } from "./agenda";

/**
 * Banco no Supabase. A chave é a pública: ela só dá acesso às funções de banco/001_agenda.sql.
 * Se o banco não responder, ou com VITE_BANCO_URL vazia, o site guarda as reservas só no navegador.
 */
const URL_BANCO: string = import.meta.env.VITE_BANCO_URL ?? "https://yiixxyejgcuvuxrkvvba.supabase.co";
const CHAVE_PUBLICA: string = import.meta.env.VITE_BANCO_CHAVE ?? "sb_publishable_a9WyWRSuriOT7h8XdZor0g_oAQSeiEM";

/** O banco respondeu, mas recusou o pedido. */
export class Recusado extends Error {}

const motivos: Record<string, string> = {
  taken: "Esse horário acabou de ser reservado. Escolha outro.",
  limit: "Há reservas demais nesta demonstração agora. Cancele uma ou tente mais tarde.",
  invalid: "Esse horário não está mais disponível. Escolha outro.",
};

async function chamar<T>(funcao: string, dados: object): Promise<T> {
  const resposta = await fetch(`${URL_BANCO}/rest/v1/rpc/${funcao}`, {
    method: "POST",
    headers: { apikey: CHAVE_PUBLICA, "Content-Type": "application/json" },
    body: JSON.stringify(dados),
    signal: AbortSignal.timeout(8000),
  });
  if (resposta.ok) return resposta.json();
  const erro = await resposta.json().catch(() => null);
  if (erro?.code === "P0001") throw new Recusado(motivos[erro.message] ?? motivos.invalid);
  throw new Error(`Banco indisponível (${resposta.status})`);
}

/** Código secreto deste navegador: é ele que liga a pessoa às reservas dela. */
function visitante() {
  const chave = "barber-shop:visitante";
  let codigo = localStorage.getItem(chave);
  if (!codigo) {
    codigo = crypto.randomUUID();
    localStorage.setItem(chave, codigo);
  }
  return codigo;
}

type Linha = { id: string; barbershop_id: string; service_id: string; day: string; hour: string; paid: boolean; rating: number | null };

export const temBanco = URL_BANCO !== "";

export async function buscarReservas(): Promise<Reserva[]> {
  const linhas = await chamar<Linha[]>("my_bookings", { p_visitor: visitante() });
  return linhas.map((l) => ({
    id: l.id,
    barbearia: l.barbershop_id,
    servico: l.service_id,
    dia: l.day,
    hora: l.hour,
    pago: l.paid,
    nota: l.rating ?? undefined,
    noBanco: true,
  }));
}

export const horasOcupadas = (barbearia: string, dia: string) =>
  chamar<string[]>("busy_hours", { p_barbershop: barbearia, p_day: dia });

export const criarReserva = (r: Omit<Reserva, "id">) =>
  chamar<string>("create_booking", {
    p_visitor: visitante(),
    p_barbershop: r.barbearia,
    p_service: r.servico,
    p_day: r.dia,
    p_hour: r.hora,
    p_paid: r.pago ?? false,
  });

export const cancelarReserva = (id: string) => chamar<boolean>("cancel_booking", { p_visitor: visitante(), p_id: id });
export const avaliarReserva = (id: string, nota: number) =>
  chamar<boolean>("rate_booking", { p_visitor: visitante(), p_id: id, p_rating: nota });
