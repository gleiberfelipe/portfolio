import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "@fontsource/alata/400.css";
import { App } from "./App";
import { store } from "./store";
import { Global } from "./style";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Global />
      <App />
    </Provider>
  </StrictMode>,
);
