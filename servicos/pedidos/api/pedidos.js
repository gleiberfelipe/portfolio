import { createHash } from "node:crypto";
import { get, put } from "@vercel/blob";
import { criarLimite } from "../lib/limite.js";
import { chaveValida, DIAS, idValido, limpar, lojas, MAXIMO, recentes } from "../lib/validar.js";

const ORIGEM = process.env.ORIGEM ?? "https://gleiberfelipe.github.io";
const cabecalhos = { "Access-Control-Allow-Origin": ORIGEM, "Cache-Control": "no-store" };
const responder = (dados, status = 200, extras = {}) => Response.json(dados, { status, headers: { ...cabecalhos, ...extras } });
const recusar = (status) => responder({ erro: true }, status);
const passouDoLimite = criarLimite();
const limitado = (request) => passouDoLimite(request.headers.get("x-real-ip") ?? "");
const arquivo = (loja, id) => `${loja}/${id}.json`;

/** Pedidos de um link compartilhado, só para leitura. */
export async function GET(request) {
  const busca = new URL(request.url).searchParams;
  const loja = busca.get("loja");
  const id = busca.get("id");
  if (!lojas.includes(loja) || !idValido(id)) return recusar(400);
  if (limitado(request)) return recusar(429);
  const achado = await get(arquivo(loja, id), { access: "private", useCache: false });
  const pedidos = achado?.statusCode === 200 ? recentes(await new Response(achado.stream).json()) : [];
  // Recarregar a página várias vezes seguidas não chega a executar a função de novo.
  return responder({ pedidos }, 200, { "Cache-Control": "public, max-age=10, s-maxage=30" });
}

/**
 * Guarda a lista de pedidos de um navegador num arquivo só, que a Vercel apaga sozinha.
 * O corpo vem como texto simples para o navegador não precisar de uma requisição extra (preflight).
 */
export async function POST(request) {
  if (request.headers.get("origin") !== ORIGEM) return recusar(403);
  if (Number(request.headers.get("content-length")) > MAXIMO) return recusar(413);
  const texto = await request.text();
  if (Buffer.byteLength(texto) > MAXIMO) return recusar(413);
  let corpo;
  try {
    corpo = JSON.parse(texto);
  } catch {
    return recusar(400);
  }
  const pedidos = limpar(corpo?.pedidos);
  if (!lojas.includes(corpo?.loja) || !chaveValida(corpo.chave) || !pedidos?.length) return recusar(400);
  if (limitado(request)) return recusar(429);
  // O link leva só o resumo da chave: quem o recebe consegue ver, mas não alterar.
  const id = createHash("sha256").update(corpo.chave).digest("hex").slice(0, 32);
  await put(arquivo(corpo.loja, id), JSON.stringify(pedidos), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
    ttlDays: DIAS,
  });
  return responder({ id });
}
