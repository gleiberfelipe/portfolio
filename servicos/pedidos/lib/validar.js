/** Dias que um pedido fica guardado. */
export const DIAS = 7;
/** Tamanho máximo de um envio, em bytes. Dez pedidos grandes cabem com folga. */
export const MAXIMO = 8 * 1024;
const PEDIDOS = 10;
const LINHAS = 30;
const DIA = 24 * 60 * 60 * 1000;

export const lojas = ["foods", "donalds"];
export const idValido = (id) => typeof id === "string" && /^[0-9a-f]{32}$/.test(id);
export const chaveValida = (chave) => typeof chave === "string" && /^[0-9a-f-]{36}$/.test(chave);

const inteiro = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
const codigo = (v) => typeof v === "string" && /^[a-z0-9-]{1,40}$/.test(v);
const data = (v, agora) => inteiro(v, agora + DIA);

function linha(l) {
  if (!l || !codigo(l.id) || !inteiro(l.quantity, 99) || !inteiro(l.price, 1e6)) return null;
  const limpa = { id: l.id, quantity: l.quantity, price: l.price };
  if (Array.isArray(l.removed)) limpa.removed = l.removed.filter((r) => typeof r === "string" && r.length <= 40).slice(0, 10);
  return limpa;
}

/** Copia só os campos conhecidos. Nome, CPF e qualquer outro dado pessoal ficam de fora. */
function pedido(p, agora) {
  if (!p || !inteiro(p.number, 1e6) || !data(p.createdAt, agora)) return null;
  if (!Array.isArray(p.lines) || !p.lines.length || p.lines.length > LINHAS) return null;
  const lines = p.lines.map(linha);
  if (lines.includes(null)) return null;
  const limpo = { number: p.number, createdAt: p.createdAt, lines };
  if (codigo(p.restaurant)) limpo.restaurant = p.restaurant;
  if (p.method === "aqui" || p.method === "levar") limpo.method = p.method;
  for (const campo of ["subtotal", "discount", "fee"]) if (inteiro(p[campo], 1e8)) limpo[campo] = p[campo];
  if (data(p.paidAt, agora)) limpo.paidAt = p.paidAt;
  for (const campo of ["canceled", "failed"]) if (p[campo] === true) limpo[campo] = true;
  return limpo;
}

export const recentes = (pedidos, agora = Date.now()) => pedidos.filter((p) => agora - p.createdAt < DIAS * DIA);

/** Devolve a lista limpa, ou null se algum pedido não tiver o formato esperado. */
export function limpar(pedidos, agora = Date.now()) {
  if (!Array.isArray(pedidos) || pedidos.length > PEDIDOS) return null;
  const limpos = pedidos.map((p) => pedido(p, agora));
  return limpos.includes(null) ? null : recentes(limpos, agora);
}
