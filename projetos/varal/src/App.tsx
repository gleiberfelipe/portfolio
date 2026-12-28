import { useCallback, useEffect, useRef, useState } from "react";
import { Admin } from "./Admin";
import { Store } from "./Store";
import { AppContext, useRoute, useShopData, useStored, type CartLine } from "./store";

export function App() {
  const route = useRoute();
  const [message, setMessage] = useState("");
  const timer = useRef(0);
  const notify = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(""), 2800);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const shop = useShopData(notify);
  const [cart, setCart] = useStored<CartLine[]>("varal:sacola", () => []);
  const [favorites, setFavorites] = useStored<string[]>("varal:favoritos", () => []);
  const toggleFavorite = (id: string) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [id, ...f]));

  return (
    <AppContext value={{ ...shop, notify, cart, setCart, favorites, toggleFavorite }}>
      {route[0] === "painel" ? <Admin route={route.slice(1)} /> : <Store route={route} />}
      <p className="toast" role="status" data-on={message !== ""}>{message}</p>
    </AppContext>
  );
}
