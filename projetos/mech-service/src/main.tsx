import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { Global } from "./estilo";
import { store } from "./loja";
import { Estoque } from "./paginas/Estoque";
import { Inicio } from "./paginas/Inicio";
import { Login } from "./paginas/Login";
import { Vendas } from "./paginas/Vendas";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Global />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/vendas" element={<Vendas />} />
          <Route path="/estoque" element={<Estoque />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </Provider>
  </StrictMode>,
);
