// Site de demonstração: confirma na tela, sem enviar nada.
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    formulario.reset();

    const aviso = formulario.querySelector(".enviado") ?? document.createElement("p");
    aviso.className = "enviado";
    aviso.setAttribute("role", "status");
    aviso.textContent = "Tudo certo! Esta é uma demonstração, então nada foi enviado.";
    formulario.append(aviso);
});
