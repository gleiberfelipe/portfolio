const formulario = document.getElementById("formEntrada");
const campoAno = document.getElementById("ano");
const botao = document.getElementById("buscar");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista-feriados");

function criarItem({ date, name }) {
  const [ano, mes, dia] = date.split("-");
  const item = document.createElement("li");
  const data = document.createElement("time");
  const nome = document.createElement("span");
  const semana = new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", { weekday: "long" });

  data.dateTime = date;
  data.textContent = `${dia}/${mes}`;
  nome.textContent = `${name}, ${semana}`;
  item.append(data, nome);
  return item;
}

async function buscar() {
  botao.disabled = true;
  aviso.textContent = "Buscando...";
  lista.replaceChildren();

  try {
    const resposta = await fetch(`https://brasilapi.com.br/api/feriados/v1/${campoAno.value}`);
    if (!resposta.ok) throw new Error(resposta.status);
    const feriados = await resposta.json();
    lista.replaceChildren(...feriados.map(criarItem));
    aviso.textContent = `${feriados.length} feriados em ${campoAno.value}.`;
  } catch {
    aviso.textContent = "Não foi possível buscar agora. Verifique sua internet e tente de novo.";
  }
  botao.disabled = false;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscar();
});

// Já abre com os feriados do ano atual.
campoAno.value = new Date().getFullYear();
buscar();
