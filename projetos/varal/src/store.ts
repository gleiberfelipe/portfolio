import { createContext, useContext, useEffect, useState } from "react";
import { sample, type Collection, type Order, type Product, type Shop, type Status } from "./data";

export const money = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const date = (time: number) => new Date(time).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replaceAll(" de ", " ").replace(".", "");
export const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export const slug = (text: string) => plain(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A cor e o tamanho fazem parte do item: a mesma camisa em P e M são duas linhas. */
export type CartLine = { product: string; color?: string; size?: string; quantity: number };
export const same = (a: CartLine, b: CartLine) => a.product === b.product && a.color === b.color && a.size === b.size;

export function useStored<T>(key: string, initial: () => T, onFail?: () => void) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial();
    } catch {
      return initial();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      onFail?.();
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

const withItem = <T extends { id: string }>(list: T[], item: T) => (list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list]);

/** Loja e painel leem e gravam os mesmos dados: o que muda no painel aparece na loja. */
export function useShopData(notify: (text: string) => void) {
  const [shop, setShop] = useStored<Shop>("varal:loja", sample, () => notify("Sem espaço para guardar: a mudança vale só nesta visita."));
  return {
    ...shop,
    saveProduct: (p: Product) => setShop((s) => ({ ...s, products: withItem(s.products, p) })),
    deleteProduct: (id: string) => setShop((s) => ({ ...s, products: s.products.filter((p) => p.id !== id) })),
    saveCollection: (c: Collection, products: string[]) =>
      setShop((s) => ({
        ...s,
        collections: withItem(s.collections, c),
        products: s.products.map((p) => {
          const rest = p.collections.filter((id) => id !== c.id);
          return { ...p, collections: products.includes(p.id) ? [...rest, c.id] : rest };
        }),
      })),
    deleteCollection: (id: string) =>
      setShop((s) => ({ ...s, collections: s.collections.filter((c) => c.id !== id), products: s.products.map((p) => ({ ...p, collections: p.collections.filter((c) => c !== id) })) })),
    addOrder: (o: Order) => setShop((s) => ({ ...s, orders: [o, ...s.orders] })),
    setStatus: (id: string, status: Status) => setShop((s) => ({ ...s, orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),
    reset: () => setShop(sample()),
  };
}

export type App = ReturnType<typeof useShopData> & {
  notify: (text: string) => void;
  cart: CartLine[];
  setCart: (update: (cart: CartLine[]) => CartLine[]) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
};
export const AppContext = createContext<App | null>(null);
export const useApp = () => useContext(AppContext)!;
