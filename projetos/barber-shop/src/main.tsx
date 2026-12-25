import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import "@fontsource-variable/inter/index.css";
import { App } from "./App";
import { Loja } from "./loja";
import "./estilo.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <Loja>
        <App />
      </Loja>
    </HashRouter>
  </StrictMode>,
);
