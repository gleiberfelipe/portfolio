import { disponiveis, obterEvento, proximosEventos, reservar } from "./dados.js";
import { avisar, dataLonga, el } from "./util.js";

const lista = document.getElementById("eventos");
const janela = document.getElementById("reserva");
const formulario = janela.querySelector("form");
const limite = Number(lista.dataset.limite) || Infinity;
let escolhido;

function mostrar() {
  const eventos = proximosEventos().slice(0, limite);
  lista.replaceChildren(
    ...eventos.map((evento) => {
      const livres = disponiveis(evento);
      const botao = el("button", {
        type: "button",
        className: "botao",
        disabled: livres === 0,
        textContent: livres ? "Reservar ingresso" : "Esgotado",
        onclick: () => abrir(evento.id),
      });
      return el("article", { className: "evento" },
        el("img", { src: `img/${evento.imagem}.webp`, alt: "" }),
        el("div", {},
          el("p", { className: "data", textContent: dataLonga(evento.data) }),
          el("h3", { textContent: evento.nome }),
          el("p", { className: "atracoes", textContent: evento.atracoes.join(", ") }),
          el("p", { textContent: evento.descricao }),
          el("p", { className: "livres", textContent: `${livres} ${livres === 1 ? "ingresso disponível" : "ingressos disponíveis"}` }),
          botao));
    }),
  );
  if (!eventos.length) lista.append(el("p", { textContent: "Nenhum evento marcado por enquanto." }));
}

function abrir(id) {
  escolhido = id;
  const evento = obterEvento(id);
  document.getElementById("evento-nome").textContent = `${evento.nome}, ${dataLonga(evento.data)}`;
  formulario.ingressos.max = Math.min(10, disponiveis(evento));
  janela.showModal();
}

document.getElementById("fechar").onclick = () => janela.close();

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  const feito = reservar({
    evento: escolhido,
    nome: formulario.nome.value.trim(),
    email: formulario.email.value.trim(),
    ingressos: Number(formulario.ingressos.value),
  });
  janela.close();
  formulario.reset();
  mostrar();
  avisar(feito ? "Reserva feita. Ela já aparece no painel." : "Não há ingressos suficientes.");
});

// Troca das fotos do topo
const fotos = [...document.querySelectorAll(".palco img")];
if (fotos.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let atual = 0;
  setInterval(() => {
    fotos[atual].classList.remove("visivel");
    atual = (atual + 1) % fotos.length;
    fotos[atual].classList.add("visivel");
  }, 5000);
}

mostrar();
