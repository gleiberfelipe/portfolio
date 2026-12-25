// A API original (soundgarden-api.deta.dev) saiu do ar. Os eventos e as reservas agora
// ficam no localStorage do visitante, com as mesmas operações que a API oferecia.
const CHAVE = "soundgarden:v1";

const emDias = (dias, hora) => {
  const data = new Date();
  data.setDate(data.getDate() + dias);
  data.setHours(hora, 0, 0, 0);
  return data.toISOString();
};

const exemplos = () => ({
  eventos: [
    { id: "e1", nome: "Festival Neblina", atracoes: ["Aurora Sul", "Os Paralelos", "DJ Maré"], descricao: "Três palcos, doze horas de música e a serra ao fundo. Leve um casaco: a neblina chega antes do último show.", data: emDias(18, 16), lotacao: 800, imagem: "evento-1" },
    { id: "e2", nome: "Noite Instrumental", atracoes: ["Trio Jequitibá", "Lia Montes"], descricao: "Jazz brasileiro em formato intimista, com mesas numeradas e bar aberto a partir das 19h.", data: emDias(27, 20), lotacao: 120, imagem: "evento-2" },
    { id: "e3", nome: "Garagem Aberta", atracoes: ["Válvula", "Cidade Alta", "Ruído Branco"], descricao: "Bandas novas de rock da região metropolitana, escolhidas pelo público na edição passada.", data: emDias(41, 19), lotacao: 300, imagem: "evento-4" },
    { id: "e4", nome: "Baile do Quintal", atracoes: ["Roda da Esquina", "Nega Flor"], descricao: "Samba de roda para dançar até tarde. Crianças de até 12 anos não pagam.", data: emDias(55, 17), lotacao: 250, imagem: "evento-5" },
    { id: "e5", nome: "Frequência Eletrônica", atracoes: ["Kaleido", "Pulso 88"], descricao: "Uma pista só, som de alta fidelidade e projeções feitas ao vivo.", data: emDias(70, 23), lotacao: 500, imagem: "evento-3" },
  ],
  reservas: [
    { id: "r1", evento: "e1", nome: "Marina Lopes", email: "marina@exemplo.com", ingressos: 2 },
    { id: "r2", evento: "e2", nome: "Caio Ribeiro", email: "caio@exemplo.com", ingressos: 4 },
  ],
});

let estado;
try {
  estado = JSON.parse(localStorage.getItem(CHAVE)) ?? exemplos();
} catch {
  estado = exemplos();
}

const salvar = () => {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    // Sem armazenamento, os dados valem até a página ser fechada.
  }
};

const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const listarEventos = () => [...estado.eventos].sort((a, b) => a.data.localeCompare(b.data));
export const proximosEventos = () => listarEventos().filter((e) => new Date(e.data) > new Date());
export const obterEvento = (id) => estado.eventos.find((e) => e.id === id);
export const reservasDo = (id) => estado.reservas.filter((r) => r.evento === id);
export const vendidos = (id) => reservasDo(id).reduce((total, r) => total + r.ingressos, 0);
export const disponiveis = (evento) => Math.max(0, evento.lotacao - vendidos(evento.id));

export function salvarEvento(dados, id) {
  if (id) Object.assign(obterEvento(id), dados);
  else estado.eventos.push({ ...dados, id: novoId(), imagem: "palco-3" });
  salvar();
}

export function excluirEvento(id) {
  estado.eventos = estado.eventos.filter((e) => e.id !== id);
  estado.reservas = estado.reservas.filter((r) => r.evento !== id);
  salvar();
}

export function reservar(reserva) {
  const evento = obterEvento(reserva.evento);
  if (!evento || reserva.ingressos > disponiveis(evento)) return false;
  estado.reservas.push({ ...reserva, id: novoId() });
  salvar();
  return true;
}

export function cancelarReserva(id) {
  estado.reservas = estado.reservas.filter((r) => r.id !== id);
  salvar();
}

export function restaurarExemplos() {
  estado = exemplos();
  salvar();
}
