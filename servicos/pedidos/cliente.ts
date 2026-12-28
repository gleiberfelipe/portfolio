import { useEffect, useRef, useState } from "react";

/**
 * Pedidos das demonstrações de comida, guardados na Vercel por uma semana (api/pedidos.js).
 * O navegador mantém uma cópia: ela evita leituras no servidor e segura o site se ele não responder.
 * Com VITE_PEDIDOS_URL vazia, tudo fica só no navegador.
 */
const URL_PEDIDOS: string = import.meta.env.VITE_PEDIDOS_URL ?? "https://pedidos-das-demos.vercel.app/api/pedidos";
export const DIAS = 7;
const MAXIMO = 10;
/** Espera antes de enviar, para juntar mudanças seguidas (pedir e pagar) num envio só. */
const ESPERA = 4000;

type Loja = "foods" | "donalds";
type Pedido = { number: number; createdAt: number };

const recentes = <T extends Pedido>(pedidos: T[]) => pedidos.filter((p) => Date.now() - p.createdAt < DIAS * 24 * 60 * 60 * 1000);

function lerLocal<T extends Pedido>(chave: string): T[] {
  try {
    return recentes(JSON.parse(localStorage.getItem(chave) ?? "[]") as T[]);
  } catch {
    return [];
  }
}

let chaveDaVisita = "";
/** Código secreto deste navegador: só quem o tem altera os pedidos. */
function visitante(loja: Loja) {
  const nome = `pedidos:${loja}`;
  try {
    const salvo = localStorage.getItem(nome);
    if (salvo) return salvo;
    chaveDaVisita ||= crypto.randomUUID();
    localStorage.setItem(nome, chaveDaVisita);
  } catch {
    chaveDaVisita ||= crypto.randomUUID();
  }
  return chaveDaVisita;
}

/** Envia os pedidos e devolve o código do link de leitura. */
async function guardar(loja: Loja, pedidos: Pedido[]): Promise<string> {
  // Nome, CPF e nome dos pratos não saem do navegador.
  const enxutos = recentes(pedidos)
    .slice(0, MAXIMO)
    .map((p) => JSON.parse(JSON.stringify(p, (campo, valor) => (campo === "cpf" || campo === "name" ? undefined : valor))));
  const resposta = await fetch(URL_PEDIDOS, {
    method: "POST",
    body: JSON.stringify({ loja, chave: visitante(loja), pedidos: enxutos }),
    keepalive: true,
  });
  if (!resposta.ok) throw new Error(`Pedidos não guardados (${resposta.status})`);
  return (await resposta.json()).id;
}

export function usePedidos<T extends Pedido>(loja: Loja, chave: string) {
  const [pedidos, setPedidos] = useState<T[]>(() => lerLocal<T>(chave));
  const guardados = useRef(pedidos);
  const link = useRef("");

  const enviar = async (lista: T[]) => {
    guardados.current = lista;
    try {
      link.current = await guardar(loja, lista);
    } catch {
      // Sem servidor, os pedidos continuam neste navegador e vão no próximo envio.
      link.current = "";
    }
    return link.current;
  };

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(pedidos));
    } catch {
      // Sem armazenamento (aba anônima), os pedidos valem só para esta visita.
    }
    if (!URL_PEDIDOS || pedidos === guardados.current) return;
    const agora = () => {
      if (pedidos !== guardados.current) void enviar(pedidos);
    };
    const espera = setTimeout(agora, ESPERA);
    window.addEventListener("pagehide", agora);
    return () => {
      clearTimeout(espera);
      window.removeEventListener("pagehide", agora);
    };
  }, [pedidos]);

  /** Endereço para ver estes pedidos em outro aparelho, ou "" se o servidor não respondeu. */
  const criarLink = async () => {
    const id = pedidos === guardados.current && link.current ? link.current : await enviar(pedidos);
    return id && `${location.href.split("#")[0]}#/pedidos/${id}`;
  };
  return [pedidos, setPedidos, URL_PEDIDOS ? criarLink : undefined] as const;
}

/** Pedidos de um link compartilhado: null enquanto carrega. */
export function usePedidosDoLink<T extends Pedido>(loja: Loja, id: string) {
  const [pedidos, setPedidos] = useState<T[] | null>(null);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => {
    const cancelar = new AbortController();
    setPedidos(null);
    setFalhou(false);
    fetch(`${URL_PEDIDOS}?loja=${loja}&id=${encodeURIComponent(id)}`, { signal: cancelar.signal })
      .then((r) => (r.ok ? r.json() : r.status === 400 ? { pedidos: [] } : Promise.reject(r.status)))
      .then((d) => setPedidos(d.pedidos))
      .catch(() => {
        if (!cancelar.signal.aborted) setFalhou(true);
      });
    return () => cancelar.abort();
  }, [loja, id]);
  return { pedidos, falhou };
}
