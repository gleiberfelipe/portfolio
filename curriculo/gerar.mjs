// Gera as páginas, os PDFs e os arquivos do Word do currículo em public/curriculo. Precisa do Chrome (ou de CHROME=/caminho).
import { execFileSync } from "node:child_process";
import { copyFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { idiomas } from "./dados.mjs";
import { word } from "./word.mjs";

const aqui = (caminho) => fileURLToPath(new URL(caminho, import.meta.url));
const destino = (arquivo) => aqui(`../public/curriculo/${arquivo}`);
const chrome = process.env.CHROME ?? "google-chrome";

const link = ([nome, url]) => (url ? `<a href="${url}">${nome}</a>` : `<span>${nome}</span>`);
const barra = ' <span class="fio">|</span> ';

const secao = (titulo, conteudo) => `<section>
<h2>${titulo}</h2>
${conteudo}
</section>`;

const lista = (itens) => `<ul class="pontos">
${itens.map((x) => `<li>${x}</li>`).join("\n")}
</ul>`;

const cargos = (itens) =>
  itens.map(([cargo, empresa, quando, detalhe]) => `<article>
<h3>${cargo}<span class="leve">${barra}${empresa}${barra}${quando}</span></h3>${detalhe ? `\n<p>${detalhe}</p>` : ""}
</article>`).join("\n");

const projetos = (t) =>
  t.projetos.itens.map((x) => `<article>
<h3>${x.nome}${x.link ? barra + link(x.link) : ""}</h3>
${x.texto ? `<p>${x.texto}</p>` : lista(x.pontos)}${x.tec ? `\n<p class="tec">${t.tecnologias}: ${x.tec}</p>` : ""}
</article>`).join("\n");

const pagina = (t, outro, codigo) => `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.titulo}</title>
<meta name="description" content="${t.descricao}">
<meta name="author" content="Gleiber Coelho">
<meta name="theme-color" content="#e4e4e7">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<nav class="barra">
<a href="../">${t.voltar}</a>
<a href="${outro.pagina}" lang="${outro.html}" hreflang="${outro.html}">${codigo === "pt" ? "English" : "Português"}</a>
<a class="baixar" href="${t.arquivo}.pdf" download>${t.baixar} PDF</a>
<a class="baixar" href="${t.arquivo}.docx" download aria-label="${t.baixar} Word">Word</a>
</nav>
<main class="folha">
<header>
<h1>Gleiber Coelho</h1>
<p class="cargo">${t.cargo}</p>
<div class="contatos">
${t.contatos.map((linha) => `<p>${linha.map(link).join(barra)}</p>`).join("\n")}
</div>
</header>
${secao(t.resumo.titulo, `<p>${t.resumo.texto}</p>`)}
${secao(t.habilidades.titulo, t.habilidades.itens.map(([nome, itens]) => `<p><strong>${nome}:</strong> ${itens}</p>`).join("\n"))}
${secao(t.projetos.titulo, projetos(t))}
${secao(t.experiencia.titulo, cargos(t.experiencia.itens))}
${secao(t.formacao.titulo, cargos(t.formacao.itens))}
${secao(t.cursos.titulo, lista(t.cursos.itens))}
${secao(t.linguas.titulo, `<p>${t.linguas.texto}</p>`)}
</main>
</body>
</html>
`;

copyFileSync(aqui("estilo.css"), destino("estilo.css"));
for (const [codigo, t] of Object.entries(idiomas)) {
  writeFileSync(destino(t.pagina), pagina(t, idiomas[codigo === "pt" ? "en" : "pt"], codigo));
  execFileSync(chrome, ["--headless", "--no-sandbox", "--no-pdf-header-footer", `--print-to-pdf=${destino(`${t.arquivo}.pdf`)}`, pathToFileURL(destino(t.pagina)).href], { stdio: "ignore" });
  writeFileSync(destino(`${t.arquivo}.docx`), await word(t));
  console.log(t.pagina, t.arquivo);
}
