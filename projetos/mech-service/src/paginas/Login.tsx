import type { FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router";
import logo from "../img/logo.png";
import oficina from "../img/oficina.webp";
import { Botao, Campo, Entrada } from "../estilo";
import { acoes, type Estado } from "../loja";

export function Login() {
  const usuario = useSelector((e: Estado) => e.usuario);
  const dispatch = useDispatch();
  if (usuario) return <Navigate to="/" replace />;

  const entrar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nome = String(new FormData(e.currentTarget).get("nome")).trim();
    if (nome) dispatch(acoes.entrar(nome));
  };

  return (
    <Entrada>
      <img src={oficina} alt="" />
      <form onSubmit={entrar}>
        <img src={logo} alt="" />
        <h1>Mech-Service</h1>
        <p>Vendas e estoque da loja de peças. É uma demonstração: basta um nome para entrar, sem senha.</p>
        <Campo>
          Seu nome
          <input name="nome" defaultValue="Visitante" autoComplete="given-name" required />
        </Campo>
        <Botao>Entrar</Botao>
      </form>
    </Entrada>
  );
}
