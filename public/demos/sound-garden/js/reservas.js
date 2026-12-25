import { cancelarReserva, disponiveis, obterEvento, reservasDo } from "./dados.js";
import { avisar, el, parametro } from "./util.js";

const evento = obterEvento(parametro("id"));
const corpo = document.getElementById("linhas");
const resumo = document.getElementById("resumo");

const celula = (rotulo, conteudo) => {
  const td = el("td", {}, conteudo);
  td.dataset.rotulo = rotulo;
  return td;
};

function mostrar() {
  if (!evento) {
    resumo.textContent = "Evento não encontrado.";
    return;
  }
  document.querySelector("h1").textContent = `Reservas: ${evento.nome}`;
  const reservas = reservasDo(evento.id);
  resumo.textContent = reservas.length
    ? `${disponiveis(evento)} de ${evento.lotacao} ingressos ainda disponíveis.`
    : "Ainda não há reservas para este evento.";
  corpo.replaceChildren(
    ...reservas.map((r) =>
      el("tr", {},
        celula("Titular", r.nome),
        celula("E-mail", r.email),
        celula("Ingressos", String(r.ingressos)),
        celula("Ações", el("div", { className: "acoes" }, el("button", {
          type: "button",
          textContent: "Cancelar reserva",
          onclick: () => {
            cancelarReserva(r.id);
            mostrar();
            avisar("Reserva cancelada.");
          },
        }))))),
  );
}

mostrar();
