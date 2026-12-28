// Gera as páginas e os PDFs do currículo em public/curriculo. Precisa do Chrome (ou de CHROME=/caminho).
import { execFileSync } from "node:child_process";
import { copyFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { contatos, idiomas } from "./dados.mjs";

const aqui = (caminho) => fileURLToPath(new URL(caminho, import.meta.url));
const destino = (arquivo) => aqui(`../public/curriculo/${arquivo}`);
const chrome = process.env.CHROME ?? "google-chrome";

const linhas = (itens) =>
  itens.map(([nome, detalhe, quando]) => `<li><span><strong>${nome}</strong><br>${detalhe}</span>${quando ? ` <span class="quando">${quando}</span>` : ""}</li>`).join("\n");

const empregos = (itens) =>
  itens.map(([cargo, empresa, quando, detalhe]) => `<li><span><strong>${cargo}</strong>, ${empresa}${detalhe ? `<br>${detalhe}` : ""}</span> <span class="quando">${quando}</span></li>`).join("\n");

const links = (itens) => itens.map(([nome, url]) => `<a href="${url}">${nome}</a>`).join(" ");

const pagina = (t, outro, codigo) => `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.titulo}</title>
<meta name="description" content="${t.descricao}">
<meta name="author" content="Gleiber Coelho">
<meta name="theme-color" content="#c7b5ff">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<nav class="barra">
<a href="../">${t.voltar}</a>
<a href="${outro.pagina}" lang="${outro.html}" hreflang="${outro.html}">${codigo === "pt" ? "English" : "Português"}</a>
<a class="baixar" href="${t.pdf}" download>${t.baixar}</a>
</nav>
<main class="folha">
<header>
<h1>Gleiber Coelho</h1>
<p class="cargo">${t.cargo}</p>
<div class="contatos">
<p><span>${t.local}</span> ${links(contatos.slice(0, 2))}</p>
<p>${links(contatos.slice(2))}</p>
</div>
</header>
<section>
<h2>${t.resumo.titulo}</h2>
<p>${t.resumo.texto}</p>
</section>
<section class="principal">
<h2>${t.principal.titulo}</h2>
<div>
<div class="topo"><h3>${t.principal.nome}</h3> <a href="${t.principal.link[1]}">${t.principal.link[0]}</a> <span class="ano">${t.principal.ano}</span></div>
<p>${t.principal.texto}</p>
<ul>
${t.principal.pontos.map((p) => `<li>${p}</li>`).join("\n")}
</ul>
<p class="tec">${t.principal.tec}</p>
</div>
</section>
<section class="automacao">
<h2>${t.automacao.titulo}</h2>
<div>
<h3>${t.automacao.nome}</h3> <span class="ano">${t.automacao.ano}</span>
<p>${t.automacao.texto}</p>
<p class="tec">${t.automacao.tec}</p>
</div>
</section>
<section>
<h2>${t.projetos.titulo}</h2>
<ul class="projetos">
${t.projetos.itens.map(([nome, ano, url, texto, tec]) => `<li><h3><a href="${url}">${nome}</a></h3> <span class="ano">${ano}</span><p>${texto}</p><p class="tec">${tec}</p></li>`).join("\n")}
</ul>
</section>
<section>
<h2>${t.tecnologias.titulo}</h2>
<ul class="linhas tecnologias">
${t.tecnologias.itens.map(([nome, lista]) => `<li><strong>${nome}</strong> <span>${lista}</span></li>`).join("\n")}
</ul>
</section>
<section>
<h2>${t.formacao.titulo}</h2>
<ul class="linhas">
${linhas(t.formacao.itens)}
</ul>
</section>
<section>
<h2>${t.experiencia.titulo}</h2>
<ul class="linhas">
${empregos(t.experiencia.itens)}
</ul>
</section>
</main>
</body>
</html>
`;

copyFileSync(aqui("estilo.css"), destino("estilo.css"));
for (const [codigo, t] of Object.entries(idiomas)) {
  writeFileSync(destino(t.pagina), pagina(t, idiomas[codigo === "pt" ? "en" : "pt"], codigo));
  execFileSync(chrome, ["--headless", "--no-sandbox", "--no-pdf-header-footer", `--print-to-pdf=${destino(t.pdf)}`, pathToFileURL(destino(t.pagina)).href], { stdio: "ignore" });
  console.log(t.pagina, t.pdf);
}
