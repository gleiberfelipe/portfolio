import { obterEvento, salvarEvento, vendidos } from "./dados.js";
import { parametro } from "./util.js";

const formulario = document.querySelector("form");
const evento = obterEvento(parametro("id"));

// datetime-local usa o horário local, sem fuso
const paraCampo = (iso) => {
  const d = new Date(iso);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

if (evento) {
  document.querySelector("h1").textContent = "Editar evento";
  formulario.nome.value = evento.nome;
  formulario.atracoes.value = evento.atracoes.join(", ");
  formulario.descricao.value = evento.descricao;
  formulario.data.value = paraCampo(evento.data);
  formulario.lotacao.value = evento.lotacao;
  // Não dá para reduzir a lotação abaixo do que já foi reservado
  formulario.lotacao.min = Math.max(1, vendidos(evento.id));
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  salvarEvento({
    nome: formulario.nome.value.trim(),
    atracoes: formulario.atracoes.value.split(",").map((a) => a.trim()).filter(Boolean),
    descricao: formulario.descricao.value.trim(),
    data: new Date(formulario.data.value).toISOString(),
    lotacao: Number(formulario.lotacao.value),
  }, evento?.id);
  location.href = "admin.html";
});
