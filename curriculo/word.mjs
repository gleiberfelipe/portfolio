// Versão em Word: a Gupy recomenda DOCX, porque lê esse formato com menos erros que o PDF.
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, LevelFormat, Packer, Paragraph, TextRun } from "docx";

const texto = (text, opcoes = {}) => new TextRun({ text, ...opcoes });
const link = ([nome, url]) => (url ? new ExternalHyperlink({ link: url, children: [texto(nome)] }) : texto(nome));
const comBarras = (partes) => partes.flatMap((p, i) => (i ? [texto(" | "), p] : [p]));

export function word(t) {
  const secao = (titulo) =>
    new Paragraph({ text: titulo, heading: HeadingLevel.HEADING_1, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "BBBBBB", space: 2 } } });
  const item = (children) => new Paragraph({ children, heading: HeadingLevel.HEADING_2 });
  const p = (...children) => new Paragraph({ children });
  const ponto = (text) => new Paragraph({ children: [texto(text)], numbering: { reference: "pontos", level: 0 } });
  const cargos = (itens) => itens.flatMap(([cargo, empresa, quando, detalhe]) => [item([texto(cargo), texto(` | ${empresa} | ${quando}`, { bold: false })]), ...(detalhe ? [p(texto(detalhe))] : [])]);

  const doc = new Document({
    title: t.titulo,
    creator: "Gleiber Coelho",
    styles: {
      default: {
        document: { run: { font: "Arial", size: 18, language: { value: t.html === "en" ? "en-US" : "pt-BR" } }, paragraph: { spacing: { after: 20, line: 230 } } },
        title: { run: { font: "Arial", size: 40, bold: true, color: "17171A" }, paragraph: { spacing: { after: 40 } } },
        heading1: { run: { font: "Arial", size: 21, bold: true, color: "17171A" }, paragraph: { spacing: { before: 130, after: 50 } } },
        heading2: { run: { font: "Arial", size: 18, bold: true, color: "17171A" }, paragraph: { spacing: { before: 60, after: 10 } } },
      },
    },
    numbering: { config: [{ reference: "pontos", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 284, hanging: 200 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 680, bottom: 560, left: 820, right: 820 } } },
      children: [
        new Paragraph({ text: "Gleiber Coelho", heading: HeadingLevel.TITLE }),
        p(texto(t.cargo, { bold: true, size: 23 })),
        ...t.contatos.map((linha) => p(...comBarras(linha.map(link)))),
        secao(t.resumo.titulo),
        p(texto(t.resumo.texto)),
        secao(t.habilidades.titulo),
        ...t.habilidades.itens.map(([nome, lista]) => p(texto(`${nome}: `, { bold: true }), texto(lista))),
        secao(t.projetos.titulo),
        ...t.projetos.itens.flatMap((x) => [
          item(comBarras([texto(x.nome), ...(x.link ? [link(x.link)] : [])])),
          ...(x.texto ? [p(texto(x.texto))] : []),
          ...(x.pontos ?? []).map(ponto),
          ...(x.tec ? [p(texto(`${t.tecnologias}: ${x.tec}`))] : []),
        ]),
        secao(t.experiencia.titulo),
        ...cargos(t.experiencia.itens),
        secao(t.formacao.titulo),
        ...cargos(t.formacao.itens),
        secao(t.cursos.titulo),
        ...t.cursos.itens.map(ponto),
        secao(t.linguas.titulo),
        p(texto(t.linguas.texto)),
      ],
    }],
  });
  return Packer.toBuffer(doc);
}
