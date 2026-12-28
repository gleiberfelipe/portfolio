import { createContext, useContext, useEffect, useState } from "react";
import { finalPrice, products, restaurants, type Product } from "./data";

export type Line = { id: string; quantity: number };
export type Order = {
  number: number;
  restaurant: string;
  /** Preços gravados no pedido, para não mudarem com o cardápio. O nome falta quando o pedido vem do servidor. */
  lines: (Line & { name?: string; price: number })[];
  subtotal: number;
  discount: number;
  fee: number;
  createdAt: number;
  canceled?: boolean;
};

export const money = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const productById = (id: string) => products.find((p) => p.id === id);
export const restaurantById = (id: string) => restaurants.find((r) => r.id === id);
export const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export type Item = { product: Product; quantity: number };
export function summary(cart: Line[]) {
  const items = cart.flatMap<Item>((l) => {
    const product = productById(l.id);
    return product ? [{ product, quantity: l.quantity }] : [];
  });
  const restaurant = items[0] && restaurantById(items[0].product.restaurant);
  const subtotal = items.reduce((n, i) => n + i.product.price * i.quantity, 0);
  const net = items.reduce((n, i) => n + finalPrice(i.product) * i.quantity, 0);
  const fee = restaurant?.fee ?? 0;
  return { items, restaurant, subtotal, discount: subtotal - net, fee, total: net + fee, count: items.reduce((n, i) => n + i.quantity, 0) };
}

const mains = ["pratos", "lanches", "pizzas", "japonesa"];
const groups = [
  { id: "principal", ask: "Falta o prato principal", categories: mains },
  { id: "bebidas", ask: "Que tal uma bebida?", categories: ["bebidas"] },
  { id: "porcoes", ask: "E um acompanhamento?", categories: ["porcoes"] },
  { id: "sobremesas", ask: "Uma sobremesa para fechar?", categories: ["sobremesas"] },
];
/** O que ainda falta para completar a refeição, só com itens do mesmo restaurante. */
export function missing(chosen: Product[]) {
  const own = products.filter((p) => p.restaurant === chosen[0]?.restaurant);
  return groups
    .filter((g) => !chosen.some((p) => g.categories.includes(p.category)))
    .map((g) => ({ ...g, list: own.filter((p) => g.categories.includes(p.category)) }))
    .filter((g) => g.list.length > 0);
}

export const steps = ["Confirmado", "Preparando", "Em transporte", "Entregue"];
/** A entrega é simulada: a etapa depende só do tempo desde o pedido. */
export function stepOf(order: Order, now: number) {
  const seconds = (now - order.createdAt) / 1000;
  return seconds < 12 ? 0 : seconds < 35 ? 1 : seconds < 70 ? 2 : 3;
}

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
      // Sem armazenamento (aba anônima), tudo vale só para esta visita.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

const readRoute = () => location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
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

export type Shop = {
  cart: Line[];
  setQuantity: (id: string, quantity: number) => void;
  /** Uma sacola só tem itens de um restaurante; se for outro, pede confirmação. */
  add: (lines: Line[]) => void;
  openCart: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
};
export const ShopContext = createContext<Shop | null>(null);
export const useShop = () => useContext(ShopContext)!;
