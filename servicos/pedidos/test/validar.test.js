import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../api/pedidos.js";
import { criarLimite } from "../lib/limite.js";
import { DIAS, limpar } from "../lib/validar.js";

const agora = Date.now();
const pedido = { number: 101, createdAt: agora, lines: [{ id: "classico", quantity: 1, price: 2690, removed: ["Picles"] }], method: "aqui" };

test("tira nome, CPF e campos desconhecidos", () => {
  const [limpo] = limpar([{ ...pedido, name: "Ana", cpf: "52998224725", extra: 1 }], agora);
  assert.deepEqual(limpo, pedido);
});
test("descarta pedidos com mais de uma semana", () => {
  const velho = { ...pedido, createdAt: agora - (DIAS * 24 + 1) * 3600e3 };
  assert.deepEqual(limpar([pedido, velho], agora), [pedido]);
});
test("recusa formatos inesperados", () => {
  for (const ruim of [null, {}, [null], [{ ...pedido, lines: [] }], [{ ...pedido, lines: [{ id: "<b>", quantity: 1, price: 1 }] }], Array(11).fill(pedido)])
    assert.equal(limpar(ruim, agora), null);
});
test("a API recusa outros sites, corpo grande e JSON inválido", async () => {
  const enviar = (body, origin) => POST(new Request("https://x/api/pedidos", { method: "POST", body, headers: { origin } }));
  const certo = "https://gleiberfelipe.github.io";
  assert.equal((await enviar("{}", "https://outro.com")).status, 403);
  assert.equal((await enviar("x".repeat(9000), certo)).status, 413);
  assert.equal((await enviar("{", certo)).status, 400);
  assert.equal((await enviar("null", certo)).status, 400);
});
test("limita por IP a cada 10 minutos e no total do dia", () => {
  const passou = criarLimite();
  for (let i = 0; i < 30; i++) assert.equal(passou("a", agora), false);
  assert.equal(passou("a", agora), true);
  assert.equal(passou("b", agora), false);
  assert.equal(passou("a", agora + 600e3), false);
  for (let i = 32; i < 1000; i++) passou(`ip${i}`, agora + 600e3);
  assert.equal(passou("c", agora + 600e3), true);
  assert.equal(passou("c", agora + 24 * 3600e3), false);
});
