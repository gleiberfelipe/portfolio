import { useEffect, useState } from "react";
import { menu, products } from "./menu";

export type Method = "aqui" | "levar";
export const methodName: Record<Method, string> = { aqui: "Para comer aqui", levar: "Para levar" };

export type Line = { id: string; quantity: number; removed: string[] };
export type Order = {
  number: number;
  cpf: string;
  name: string;
  method: Method;
  /** O preço fica gravado no pedido, para não mudar se o cardápio mudar. */
  lines: (Line & { price: number })[];
  createdAt: number;
  paidAt?: number;
  failed?: boolean;
};

export const lineKey = (l: Line) => [l.id, ...l.removed].join("|");
export const priceOf = (l: Line) => products.get(l.id)?.price ?? 0;
export const count = (lines: Line[]) => lines.reduce((n, l) => n + l.quantity, 0);
export const total = (lines: (Line & { price?: number })[]) =>
  lines.reduce((sum, l) => sum + (l.price ?? priceOf(l)) * l.quantity, 0);
export const money = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const asks: Record<string, string> = {
  lanches: "Falta o lanche",
  bebidas: "Que tal uma bebida?",
  porcoes: "E um acompanhamento?",
  sobremesas: "Uma sobremesa para fechar?",
};
/** O que ainda falta para completar a refeição, contando o que já vem nos combos. */
export function missing(ids: string[]) {
  if (ids.length === 0) return [];
  const has = new Set(ids.flatMap((id) => [menu.find((c) => c.products.some((p) => p.id === id))?.id, ...(products.get(id)?.includes ?? [])]));
  return Object.entries(asks).flatMap(([id, ask]) => {
    const category = menu.find((c) => c.id === id);
    return category && !has.has(id) ? [{ id, ask, products: category.products }] : [];
  });
}

/** Soma linhas iguais (mesmo produto e mesmos itens retirados). */
export function addLines(cart: Line[], extra: Line[]): Line[] {
  const next = cart.map((l) => ({ ...l }));
  for (const { id, quantity, removed } of extra) {
    if (!products.has(id)) continue;
    const same = next.find((l) => lineKey(l) === lineKey({ id, quantity, removed }));
    if (same) same.quantity += quantity;
    else next.push({ id, quantity, removed });
  }
  return next;
}

export type Status = "pendente" | "recusado" | "confirmado" | "preparo" | "pronto";
export const statusName: Record<Status, string> = {
  pendente: "Aguardando pagamento",
  recusado: "Pagamento recusado",
  confirmado: "Pagamento confirmado",
  preparo: "Em preparo",
  pronto: "Pronto para retirar",
};
/** A cozinha é simulada: o andamento depende só do tempo desde o pagamento. */
export function statusOf(order: Order, now: number): Status {
  if (!order.paidAt) return order.failed ? "recusado" : "pendente";
  const seconds = (now - order.paidAt) / 1000;
  return seconds < 8 ? "confirmado" : seconds < 40 ? "preparo" : "pronto";
}

export const digits = (v: string) => v.replace(/\D/g, "").slice(0, 11);
export const formatCpf = (v: string) =>
  digits(v)
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, "$1-$2");
export function validCpf(value: string) {
  const cpf = digits(value);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  const check = (size: number) => {
    let sum = 0;
    for (let i = 0; i < size; i++) sum += Number(cpf[i]) * (size + 1 - i);
    return ((sum * 10) % 11) % 10;
  };
  return check(9) === Number(cpf[9]) && check(10) === Number(cpf[10]);
}
export const exampleCpf = "529.982.247-25";

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Sem armazenamento (aba anônima), o pedido vale só para esta visita.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

const readRoute = () => location.hash.replace(/^#\/?/, "").split("/");
export const go = (path: string) => {
  location.hash = `/${path}`;
};
export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const update = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return route;
}

export function useNow(active: boolean) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [active]);
  return now;
}
