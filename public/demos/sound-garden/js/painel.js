import { disponiveis, excluirEvento, listarEventos, restaurarExemplos, vendidos } from "./dados.js";
import { avisar, dataLonga, el } from "./util.js";

const corpo = document.getElementById("linhas");
const janela = document.getElementById("confirmar");
let paraExcluir;

const celula = (rotulo, conteudo) => {
  const td = el("td", {}, conteudo);
  td.dataset.rotulo = rotulo;
  return td;
};

function mostrar() {
  corpo.replaceChildren(
    ...listarEventos().map((evento) =>
      el("tr", {},
        celula("Data", dataLonga(evento.data)),
        celula("Evento", el("strong", { textContent: evento.nome })),
        celula("Atrações", evento.atracoes.join(", ")),
        celula("Ingressos", `${vendidos(evento.id)} reservados, ${disponiveis(evento)} livres`),
        celula("Ações", el("div", { className: "acoes" },
          el("a", { href: `reservas.html?id=${evento.id}`, textContent: "Reservas" }),
          el("a", { href: `evento.html?id=${evento.id}`, textContent: "Editar" }),
          el("button", { type: "button", textContent: "Excluir", onclick: () => confirmar(evento) }))))),
  );
}

function confirmar(evento) {
  paraExcluir = evento.id;
  document.getElementById("confirmar-nome").textContent = `${evento.nome} e as reservas dele serão apagados.`;
  janela.showModal();
}

document.getElementById("fechar").onclick = () => janela.close();
document.getElementById("excluir").onclick = () => {
  excluirEvento(paraExcluir);
  janela.close();
  mostrar();
  avisar("Evento excluído.");
};
document.getElementById("restaurar").onclick = () => {
  restaurarExemplos();
  mostrar();
  avisar("Eventos de exemplo restaurados.");
};

mostrar();
