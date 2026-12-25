"use client";

import { useState } from "react";

export function Formulario() {
  const [nome, setNome] = useState("");

  if (nome) {
    return (
      <div className="retorno" role="status">
        <h2>Tudo certo, {nome}</h2>
        <p>O formulário foi validado. Como a agência é fictícia, nenhuma mensagem foi enviada.</p>
        <button type="button" className="botao" onClick={() => setNome("")}>Preencher de novo</button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setNome(String(new FormData(e.currentTarget).get("nome")).trim() || "visitante"); }}>
      <label>Nome <input name="nome" autoComplete="name" required /></label>
      <label>E-mail <input name="email" type="email" autoComplete="email" required /></label>
      <label>Telefone (opcional) <input name="telefone" type="tel" autoComplete="tel" /></label>
      <label>Como podemos ajudar? <textarea name="mensagem" rows="6" required /></label>
      <button className="botao">Enviar mensagem</button>
    </form>
  );
}
