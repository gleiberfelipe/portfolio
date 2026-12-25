import styled, { createGlobalStyle } from "styled-components";

export const Global = createGlobalStyle`
  :root { --fundo: #eaeef0; --azul: #114871; --noite: #05032e; --cinza: #50555a; --linha: #d7e5f2; --vermelho: #c62828; }
  * { box-sizing: border-box; min-width: 0; margin: 0; }
  body { background: var(--fundo); color: #22262a; font: 16px/1.5 Roboto, "Segoe UI", Arial, sans-serif; }
  button, input, select { font: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid #2f80c9; outline-offset: 2px; }
`;

export const Botao = styled.button<{ $claro?: boolean }>`
  min-height: 44px;
  padding: 0 22px;
  border: 2px solid var(--noite);
  border-radius: 5px;
  background: ${(p) => (p.$claro ? "#fff" : "var(--noite)")};
  color: ${(p) => (p.$claro ? "var(--noite)" : "#fff")};
  font-weight: 700;
  &:hover { background: var(--azul); border-color: var(--azul); color: #fff; }
  &:disabled { opacity: .55; cursor: not-allowed; }
`;

export const Acao = styled.button<{ $perigo?: boolean }>`
  border: 0;
  background: none;
  padding: 6px 0;
  margin-right: 16px;
  color: ${(p) => (p.$perigo ? "var(--vermelho)" : "var(--azul)")};
  text-decoration: underline;
`;

export const Topo = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 32px;
  padding: 6px max(16px, (100vw - 1180px) / 2);
  background: #fff;
  img { width: 56px; height: 56px; }
  nav { display: flex; flex-wrap: wrap; gap: 4px 28px; flex: 1; }
  a { padding: 10px 0; color: var(--cinza); font-weight: 600; text-decoration: none; }
  a.active { color: var(--noite); box-shadow: inset 0 -3px var(--noite); }
`;

export const Corpo = styled.main`
  max-width: 1212px;
  margin: 0 auto;
  padding: 36px 16px 64px;
  h1 { color: var(--azul); font-size: 32px; line-height: 1.15; }
`;

export const Cabecalho = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  > div { flex: 1 1 280px; }
  p { color: var(--cinza); }
`;

export const Resumo = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 16px;
  margin: 28px 0;
  div { padding: 20px; border-radius: 6px; background: #fff; }
  dt { color: var(--cinza); }
  dd { font-size: 30px; font-weight: 700; color: var(--noite); }
`;

export const Tabela = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  th, td { padding: 13px 18px; text-align: left; border-bottom: 1px solid var(--linha); }
  th { color: var(--cinza); font-size: 15px; }
  tbody tr:hover { background: #f3f7fa; }
  .falta { color: var(--vermelho); font-weight: 700; }
  @media (max-width: 760px) {
    thead { display: none; }
    tr { display: block; padding: 10px 0; border-bottom: 1px solid var(--linha); }
    td { display: grid; grid-template-columns: 110px 1fr; gap: 10px; padding: 5px 16px; border: 0; }
    td::before { content: attr(data-rotulo); color: var(--cinza); }
  }
`;

export const Campo = styled.label`
  display: grid;
  gap: 6px;
  color: var(--noite);
  font-weight: 700;
  input, select { width: 100%; min-height: 44px; padding: 8px 12px; border: 1px solid #98a1a8; border-radius: 6px; background: #fff; font-weight: 400; color: #22262a; }
`;

export const Dialogo = styled.dialog`
  width: min(460px, calc(100vw - 32px));
  margin: auto;
  padding: 26px;
  border: 0;
  border-radius: 10px;
  &::backdrop { background: rgb(5 3 46 / .55); }
  h2 { color: var(--noite); font-size: 25px; }
  form { display: grid; gap: 16px; margin-top: 16px; }
  .botoes { display: flex; flex-wrap: wrap; gap: 12px; }
`;

export const Entrada = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  align-items: center;
  background: #f7f8fd;
  > img { width: 100%; max-height: 100vh; object-fit: contain; }
  form { display: grid; gap: 18px; width: 100%; max-width: 400px; padding: 24px; margin: 0 auto; }
  form img { width: 90px; }
  h1 { color: var(--noite); font-size: 30px; }
  p { color: var(--cinza); }
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    > img { max-height: 34vh; }
  }
`;
