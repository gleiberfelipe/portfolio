/** Cria um elemento. Textos entram sempre como texto, nunca como HTML. */
export function el(tag, props = {}, ...filhos) {
  const no = Object.assign(document.createElement(tag), props);
  no.append(...filhos);
  return no;
}

export const dataLonga = (iso) =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });

export function avisar(texto) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = texto;
  aviso.classList.add("ativo");
  clearTimeout(avisar.tempo);
  avisar.tempo = setTimeout(() => aviso.classList.remove("ativo"), 3500);
}

export const parametro = (nome) => new URLSearchParams(location.search).get(nome);
