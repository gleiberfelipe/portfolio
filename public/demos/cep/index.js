const formulario = document.getElementById("formCep");
const campoCep = document.getElementById("cep");
const botao = document.getElementById("buscar");
const aviso = document.getElementById("aviso");
const campos = ["state", "city", "neighborhood", "street"];

function mostrar(endereco = {}) {
  for (const id of campos) document.getElementById(id).textContent = endereco[id] || "";
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  botao.disabled = true;
  aviso.textContent = "Buscando...";
  mostrar();

  try {
    const resposta = await fetch(`https://brasilapi.com.br/api/cep/v2/${campoCep.value.replace(/\D/g, "")}`);
    if (resposta.ok) {
      mostrar(await resposta.json());
      aviso.textContent = "Endereço encontrado.";
    } else {
      aviso.textContent = "CEP não encontrado. Confira os números.";
    }
  } catch {
    aviso.textContent = "Não foi possível buscar agora. Verifique sua internet e tente de novo.";
  }
  botao.disabled = false;
});
