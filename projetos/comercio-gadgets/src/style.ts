import styled, { createGlobalStyle } from "styled-components";

/** Fundo e cor do texto de cada cor da vitrine, sempre com contraste de leitura. */
export const cores: Record<string, [string, string]> = {
  verde: ["#25be44", "#06260d"],
  vermelho: ["#d81e1e", "#ffffff"],
  laranja: ["#ffa500", "#2e1c00"],
  amarelo: ["#f5de0c", "#2b2700"],
  rosa: ["#ffc0cb", "#43101c"],
  azul: ["#1a2bff", "#ffffff"],
};

export const Global = createGlobalStyle`
  :root { font-family: "Archivo Variable", system-ui, sans-serif; line-height: 1.5; color: #16161a; background: #fff; }
  * { box-sizing: border-box; margin: 0; }
  #root { min-height: 100vh; display: flex; flex-direction: column; }
  img { display: block; max-width: 100%; }
  a { color: inherit; }
  h1, h2, h3 { line-height: 1.1; letter-spacing: -0.02em; text-wrap: balance; }
  h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); font-stretch: 112%; font-weight: 800; }
  h2 { font-size: 1.4rem; font-weight: 750; }
  button, input, select, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; }
  button:disabled { opacity: .45; cursor: not-allowed; }
  :focus-visible { outline: 3px solid #1a2bff; outline-offset: 2px; }
  input, select, textarea { width: 100%; background: #fff; border: 1px solid #85858f; border-radius: 8px; padding: 10px 12px; }
  label { display: grid; gap: 5px; font-weight: 600; font-size: .925rem; }
  label > * { font-weight: 400; }
`;

export const Topo = styled.header`
  display: flex; align-items: center; flex-wrap: wrap; gap: 4px 26px;
  padding: 14px max(20px, calc((100vw - 1200px) / 2));
  .marca { font-weight: 850; font-stretch: 118%; font-size: 1.1rem; text-decoration: none; margin-right: auto; white-space: nowrap; }
  .marca b { color: #d81e1e; }
  nav { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 22px; }
  nav a { text-decoration: none; font-weight: 550; padding: 8px 0; display: flex; align-items: center; gap: 6px; }
  nav a.active { box-shadow: inset 0 -3px #d81e1e; }
  output { background: #d81e1e; color: #fff; border-radius: 99px; min-width: 22px; text-align: center; font-size: .8rem; padding: 1px 6px; }
  @media (max-width: 640px) { nav { width: 100%; justify-content: space-between; gap: 2px 12px; font-size: .925rem; } }
`;

export const Pagina = styled.main`
  flex: 1; width: 100%; max-width: 1240px; margin: 0 auto; padding: 12px 20px 80px;
  > h1 { margin: 20px 0 26px; }
  > h2 { margin: 56px 0 20px; }
`;

export const Rodape = styled.footer`
  background: #f1f1f4; padding: 24px 20px; text-align: center; font-size: .9rem; color: #55555f; text-wrap: balance;
`;

export const Botao = styled.button<{ $liso?: boolean }>`
  display: inline-block; text-align: center; text-decoration: none; white-space: nowrap; font-weight: 650;
  border: 2px solid #16161a; border-radius: 8px; padding: 10px 18px;
  background: ${(p) => (p.$liso ? "transparent" : "#16161a")}; color: ${(p) => (p.$liso ? "#16161a" : "#fff")};
  &:hover:not(:disabled) { background: ${(p) => (p.$liso ? "#ececf0" : "#3a3a44")}; }
`;

export const Banner = styled.section`
  position: relative; overflow: hidden; border-radius: 20px; background: #dcdce0; min-height: clamp(300px, 40vw, 480px);
  padding: clamp(22px, 4vw, 48px); display: flex; flex-direction: column; justify-content: space-between; align-items: start;
  container-type: inline-size;
  h1 { font-size: clamp(1.8rem, 4.6cqi, 3.4rem); max-width: 11ch; position: relative; z-index: 2; }
  .gigante {
    position: absolute; left: 0; right: 0; bottom: -.12em; text-align: center; color: #fff;
    font-size: 17.5cqi; font-weight: 900; font-stretch: 125%; line-height: 1; letter-spacing: -.05em;
  }
  img { position: absolute; right: 12%; top: 5%; height: 90%; width: auto; z-index: 1; }
  a { position: relative; z-index: 2; }
  @media (max-width: 640px) {
    min-height: 430px;
    img { right: 4%; top: 27%; height: 52%; }
    .gigante { bottom: 21%; }
  }
`;

export const Mosaico = styled.section`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 16px;
  a:first-child, a:last-child { grid-column: span 2; }
  @media (max-width: 760px) { grid-template-columns: 1fr 1fr; gap: 12px; }
`;

export const Bloco = styled.div<{ $cor: string }>`
  position: relative; overflow: hidden; height: 230px; border-radius: 20px; padding: 20px;
  background: ${(p) => cores[p.$cor]?.[0]}; color: ${(p) => cores[p.$cor]?.[1]};
  display: flex; flex-direction: column; justify-content: end;
  img { position: absolute; right: 14px; top: 14px; width: calc(100% - 28px); height: 128px; object-fit: contain; object-position: right; transition: transform .2s; }
  a:hover > & img { transform: scale(1.04); }
  span { font-weight: 550; }
  strong { font-size: 1.55rem; line-height: 1.1; font-weight: 850; font-stretch: 112%; }
  @media (max-width: 760px) { height: 190px; padding: 16px; strong { font-size: 1.2rem; } img { height: 104px; } }
  @media (prefers-reduced-motion: reduce) { img { transition: none; } }
`;

export const Grade = styled.div`
  display: grid; grid-template-columns: repeat(auto-fill, minmax(225px, 1fr)); gap: 26px 18px;
  @media (max-width: 520px) { grid-template-columns: 1fr 1fr; gap: 20px 12px; }
`;

export const Cartao = styled.article<{ $cor: string }>`
  position: relative;
  .foto { background: ${(p) => cores[p.$cor]?.[0]}; border-radius: 16px; aspect-ratio: 1; padding: 13%; display: grid; place-items: center; }
  .foto img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
  h3 { margin-top: 12px; font-size: 1.02rem; font-weight: 600; letter-spacing: 0; }
  h3 a { text-decoration: none; }
  h3 a::after { content: ""; position: absolute; inset: 0; }
  &:hover h3 a { text-decoration: underline; }
  p { font-weight: 750; }
`;

export const Filtros = styled.div`
  display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; margin-bottom: 26px;
  .categorias { display: flex; flex-wrap: wrap; gap: 8px; }
  .categorias button { border: 2px solid #16161a; background: #fff; border-radius: 99px; padding: 7px 16px; font-weight: 600; }
  .categorias button[aria-pressed="true"] { background: #16161a; color: #fff; }
  .busca { display: flex; flex-wrap: wrap; gap: 10px; flex: 0 1 460px; }
  .busca input { flex: 1 1 180px; width: auto; }
  .busca select { flex: 1 1 150px; width: auto; }
`;

export const Detalhe = styled.div<{ $cor: string }>`
  display: grid; grid-template-columns: 1.15fr 1fr; gap: 48px; align-items: center; margin-top: 12px;
  .foto { background: ${(p) => cores[p.$cor]?.[0]}; border-radius: 20px; aspect-ratio: 1.1; padding: 12%; }
  .foto img { width: 100%; height: 100%; object-fit: contain; }
  .texto { display: grid; gap: 16px; justify-items: start; }
  .preco { font-size: 1.7rem; font-weight: 800; }
  .botoes { display: flex; flex-wrap: wrap; gap: 10px; }
  @media (max-width: 760px) { grid-template-columns: 1fr; gap: 24px; }
`;

export const Colunas = styled.div`
  display: grid; grid-template-columns: 1fr 340px; gap: 48px; align-items: start;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: 32px; }
`;

export const Itens = styled.ul`
  list-style: none; padding: 0;
  li { display: grid; grid-template-columns: 84px 1fr auto auto; gap: 8px 18px; align-items: center; padding: 16px 0; border-bottom: 1px solid #dcdce2; }
  li:first-child { border-top: 1px solid #dcdce2; }
  .foto { width: 84px; height: 84px; border-radius: 12px; padding: 10px; }
  .foto img { width: 100%; height: 100%; object-fit: contain; }
  .nome { display: grid; justify-items: start; gap: 2px; font-weight: 600; }
  .nome a { text-decoration: none; }
  .nome button { background: none; border: 0; padding: 4px 0; font-size: .875rem; text-decoration: underline; color: #55555f; }
  .quantidade { display: flex; align-items: center; gap: 4px; }
  .quantidade button { width: 36px; height: 36px; border-radius: 8px; border: 1px solid #85858f; background: #fff; display: grid; place-items: center; }
  .quantidade span { min-width: 28px; text-align: center; }
  .valor { min-width: 104px; text-align: right; font-weight: 700; }
  @media (max-width: 560px) {
    li { grid-template-columns: 72px 1fr auto; }
    .foto { width: 72px; height: 72px; grid-row: span 2; }
    .nome { grid-column: span 2; }
  }
`;

export const Resumo = styled.aside`
  background: #f1f1f4; border-radius: 16px; padding: 22px; display: grid; gap: 14px;
  dl { display: grid; gap: 8px; }
  dl div { display: flex; justify-content: space-between; gap: 12px; }
  .total { font-size: 1.25rem; font-weight: 800; border-top: 1px solid #cfcfd8; padding-top: 12px; }
  form { display: flex; gap: 8px; align-items: end; }
  form label { flex: 1; min-width: 0; }
  .tirar { background: none; border: 0; padding: 4px; text-decoration: underline; }
  small { font-size: .875rem; color: #55555f; }
`;

export const Erro = styled.p`color: #b51616; font-weight: 600; font-size: .925rem;`;
export const Aviso = styled.p`background: #d9f7df; color: #0b4517; border-radius: 10px; padding: 14px 18px; margin-bottom: 24px; font-weight: 600;`;
export const Vazio = styled.div`padding: 30px 0; display: grid; gap: 14px; justify-items: start;`;

export const Formulario = styled.form`
  display: grid; gap: 16px; max-width: 520px;
  .dupla { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .botoes { display: flex; flex-wrap: wrap; gap: 10px; }
  fieldset { border: 0; padding: 0; display: grid; gap: 8px; }
  legend { font-weight: 600; margin-bottom: 8px; }
  fieldset label { display: flex; align-items: center; gap: 10px; font-weight: 500; }
  input[type="radio"] { width: 18px; height: 18px; accent-color: #16161a; }
  small { color: #55555f; font-size: .875rem; }
`;

export const Pedidos = styled.ul`
  list-style: none; padding: 0; display: grid; gap: 28px;
  li { border-top: 2px solid #16161a; padding-top: 14px; display: grid; gap: 6px; }
  .linha { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; }
  .linha select { width: auto; }
  small { font-size: .9rem; color: #55555f; }
`;

export const Tabela = styled.div`
  overflow-x: auto;
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-size: .875rem; color: #55555f; font-weight: 600; }
  th, td { padding: 10px 14px 10px 0; border-bottom: 1px solid #dcdce2; white-space: nowrap; }
  td:last-child { text-align: right; padding-right: 0; }
  td button { background: none; border: 0; text-decoration: underline; padding: 6px; }
  .numero { text-align: right; font-variant-numeric: tabular-nums; }
`;

export const Abas = styled.nav`
  display: flex; flex-wrap: wrap; gap: 4px 24px; border-bottom: 1px solid #dcdce2; margin-bottom: 26px;
  a { text-decoration: none; font-weight: 600; padding: 10px 0; }
  a.active { box-shadow: inset 0 -3px #16161a; }
`;

export const Barra = styled.div`display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px;`;

export const Dialogo = styled.dialog`
  margin: auto; border: 0; border-radius: 16px; padding: 26px; width: min(520px, calc(100% - 24px)); color: inherit;
  &::backdrop { background: rgb(0 0 0 / .55); }
  h2 { margin-bottom: 18px; }
  p { margin-bottom: 20px; }
  .botoes { display: flex; flex-wrap: wrap; gap: 10px; }
`;
