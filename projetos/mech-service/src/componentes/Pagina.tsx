import type { ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, NavLink } from "react-router";
import logo from "../img/logo.png";
import { Acao, Corpo, Topo } from "../estilo";
import { acoes, type Estado } from "../loja";

/** Cabeçalho comum. Quem não entrou volta para o login. */
export function Pagina({ children }: { children: ReactNode }) {
  const usuario = useSelector((e: Estado) => e.usuario);
  const dispatch = useDispatch();
  if (!usuario) return <Navigate to="/login" replace />;
  return (
    <>
      <Topo>
        <img src={logo} alt="Mech-Service" />
        <nav>
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/vendas">Vendas</NavLink>
          <NavLink to="/estoque">Estoque</NavLink>
        </nav>
        <Acao onClick={() => dispatch(acoes.sair())}>Sair</Acao>
      </Topo>
      <Corpo>{children}</Corpo>
    </>
  );
}
