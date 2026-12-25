import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter } from "react-router";
import "@fontsource-variable/archivo/wdth.css";
import { App } from "./App";
import { store } from "./store";
import { Global } from "./style";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Global />
      <HashRouter useTransitions={false}>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>,
);
