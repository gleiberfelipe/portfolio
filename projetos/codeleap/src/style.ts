import styled, { createGlobalStyle } from "styled-components";

const gradient = "linear-gradient(45deg, #8481fa, #38c9c8)";

export const Global = createGlobalStyle`
  * { box-sizing: border-box; min-width: 0; margin: 0; }
  body { background: #040404; color: #dcdcdc; font: 17px/1.55 Alata, "Trebuchet MS", sans-serif; }
  button, input, textarea { font: inherit; }
  :focus-visible { outline: 3px solid #38c9c8; outline-offset: 2px; }
`;

export const Button = styled.button<{ $quiet?: boolean }>`
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 6px;
  background: ${(p) => (p.$quiet ? "#2b2b2f" : gradient)};
  color: ${(p) => (p.$quiet ? "#fff" : "#040404")};
  font-weight: 700;
  cursor: pointer;
  &:disabled { opacity: .4; cursor: not-allowed; }
`;

export const LoginPage = styled.main`
  min-height: 100vh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 32px;
  padding: 24px;
  img { width: min(760px, 100%); }
  form { width: min(420px, 100%); }
`;

export const Form = styled.form`
  display: grid;
  gap: 16px;
  label { display: grid; gap: 6px; }
  input, textarea { width: 100%; min-height: 46px; padding: 10px 12px; border: 1px solid #55555c; border-radius: 6px; background: #17171a; color: #fff; }
  textarea { min-height: 130px; resize: vertical; }
  div { display: flex; flex-wrap: wrap; gap: 12px; }
  small { color: #a9a9b2; font-size: 15px; }
`;

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  padding: 12px max(16px, (100vw - 860px) / 2);
  img { width: 130px; margin-right: auto; }
`;

export const NewPost = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px 20px;
  padding: 16px;
  background: ${gradient};
  color: #040404;
  h1 { font-size: 26px; line-height: 1.1; }
`;

export const List = styled.ul`
  list-style: none;
  max-width: 892px;
  margin: 28px auto;
  padding: 0 16px;
  display: grid;
  gap: 20px;
  li { padding: 24px; border-radius: 8px; background: #141416; overflow-wrap: anywhere; }
  h2 { font-size: 28px; line-height: 1.2; background: ${gradient}; background-clip: text; color: transparent; }
  .meta { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 8px 0 12px; color: #a9a9b2; }
  .content { white-space: pre-wrap; }
  .actions { display: flex; gap: 20px; margin-top: 12px; }
  .actions button { padding: 8px 0; border: 0; background: none; color: #7fdcdc; text-decoration: underline; cursor: pointer; }
`;

export const Dialog = styled.dialog`
  width: min(500px, calc(100vw - 32px));
  margin: auto;
  padding: 26px;
  border: 1px solid #45454c;
  border-radius: 12px;
  background: #0d0d0f;
  color: #dcdcdc;
  &::backdrop { background: rgb(0 0 0 / .75); }
  h2 { margin-bottom: 16px; font-size: 26px; }
`;
