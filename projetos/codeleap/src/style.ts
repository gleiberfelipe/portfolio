import styled, { createGlobalStyle } from "styled-components";

const gradient = "linear-gradient(45deg, #8481fa, #38c9c8)";
const line = "#2a2b3d";
const muted = "#a6a8c0";

export const Global = createGlobalStyle`
  * { box-sizing: border-box; min-width: 0; margin: 0; }
  :root { color-scheme: dark; }
  body { background: #0e0f1a; color: #e9e9f4; font: 17px/1.5 Alata, "Trebuchet MS", sans-serif; }
  html:has(dialog[open]) { overflow: hidden; }
  img { display: block; max-width: 100%; height: auto; }
  ul { list-style: none; padding: 0; }
  h1, h2 { font-weight: 400; line-height: 1.2; text-wrap: balance; }
  button, input, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; }
  input, textarea { width: 100%; min-height: 46px; padding: 10px 14px; border: 1px solid #44465f; border-radius: 10px; background: #0e0f1a; }
  ::placeholder { color: #8b8da6; opacity: 1; }
  :focus-visible { outline: 2px solid #38c9c8; outline-offset: 2px; }
`;

export const Button = styled.button<{ $quiet?: boolean }>`
  min-height: 44px;
  padding: 0 22px;
  border: 0;
  border-radius: 22px;
  background: ${(p) => (p.$quiet ? line : gradient)};
  color: ${(p) => (p.$quiet ? "#fff" : "#0a0a14")};
  white-space: nowrap;
  &:hover:enabled { filter: brightness(1.12); }
  &:disabled { background: ${line}; color: #9092aa; cursor: not-allowed; }
`;

export const Icon = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  border: 0;
  border-radius: 22px;
  background: none;
  color: ${muted};
  white-space: nowrap;
  svg { width: 20px; height: 20px; }
  &:hover { background: ${line}; color: #fff; }
  &.like[aria-pressed="true"] { color: #ff7d9c; }
`;

export const Avatar = styled.span`
  flex: none;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #12121f;
  line-height: 1;
`;

export const Form = styled.form`
  display: grid;
  gap: 14px;
  label { display: grid; gap: 6px; color: ${muted}; }
  input, textarea { color: #fff; }
  textarea { min-height: 96px; resize: vertical; }
  div { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 10px; }
  small { margin-right: auto; color: ${muted}; font-size: 15px; }
`;

export const LoginPage = styled.main`
  min-height: 100svh;
  display: grid;
  grid-template-columns: 6fr 5fr;
  section { display: grid; align-content: space-between; gap: 40px; padding: clamp(28px, 5vw, 72px); background: ${gradient}; color: #0a0a14; }
  img { width: 190px; filter: brightness(0); }
  h1 { max-width: 11ch; font-size: clamp(38px, 5.6vw, 84px); line-height: 1.02; }
  form { align-self: center; justify-self: center; width: min(420px, 100%); padding: 32px 24px; }
  h2 { margin-bottom: 8px; font-size: 27px; }
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
    section { gap: 56px; }
    img { width: 150px; }
    form { align-self: start; }
  }
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px max(16px, (100vw - 1000px) / 2);
  border-bottom: 1px solid ${line};
  background: #0e0f1a;
  img { width: 124px; }
  label { position: relative; width: min(340px, 100%); margin-left: auto; }
  label svg { position: absolute; left: 14px; top: 12px; width: 20px; height: 20px; color: ${muted}; }
  input { min-height: 44px; padding-left: 44px; border-radius: 22px; }
  @media (max-width: 560px) {
    flex-wrap: wrap;
    gap: 6px 12px;
    img { margin-right: auto; }
    label { order: 3; width: 100%; }
  }
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px;
  gap: 40px;
  max-width: 1032px;
  margin: 0 auto;
  padding: 0 16px 80px;
  aside { position: sticky; top: 92px; align-self: start; margin-top: 28px; }
  aside h2 { margin-bottom: 8px; font-size: 21px; }
  aside button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 6px 10px; border: 0; border-radius: 12px; background: none; text-align: left; }
  aside button:hover, aside button[aria-pressed="true"] { background: #1c1d2d; }
  aside button > span:nth-child(2) { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  aside small { color: ${muted}; font-size: 15px; white-space: nowrap; }
  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    aside { display: none; }
  }
`;

export const Composer = styled.section`
  display: flex;
  gap: 16px;
  padding: 28px 0;
  > div { flex: 1; }
  h1 { margin: 8px 0 18px; font-size: 25px; overflow-wrap: anywhere; }
  @media (max-width: 560px) {
    > span { display: none; }
    h1 { margin-top: 0; }
  }
`;

export const Profile = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 28px 0;
  h1 { margin-right: auto; font-size: 30px; overflow-wrap: anywhere; }
`;

export const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid ${line};
  button { flex: 1; min-height: 50px; padding: 0 6px; border: 0; border-bottom: 3px solid transparent; background: none; color: ${muted}; white-space: nowrap; }
  button:hover { color: #fff; }
  button[aria-pressed="true"] { border-color: #38c9c8; color: #fff; }
`;

export const PostItem = styled.li`
  display: flex;
  gap: 16px;
  padding: 24px 0 14px;
  border-bottom: 1px solid ${line};
  overflow-wrap: anywhere;
  article { flex: 1; }
  .meta { color: ${muted}; font-size: 16px; }
  .meta button { padding: 0; margin-right: 8px; border: 0; background: none; color: #e9e9f4; }
  .meta button:hover { text-decoration: underline; }
  h2 { margin: 4px 0 8px; font-size: 24px; }
  .content { max-width: 66ch; color: #c9cadb; white-space: pre-wrap; }
  .actions { display: flex; gap: 8px; margin: 8px 0 0 -10px; }
  .actions > span { margin-left: auto; }
  @media (max-width: 560px) { gap: 12px; }
`;

export const Comments = styled.div`
  padding: 8px 0 12px;
  li { display: flex; gap: 12px; padding: 10px 0; }
  li div { flex: 1; }
  .meta { font-size: 15px; }
  .meta b { margin-right: 8px; font-weight: 400; color: #e9e9f4; }
  form { display: flex; gap: 10px; margin-top: 8px; }
  form input { flex: 1; border-radius: 23px; }
`;

export const Empty = styled.p`
  padding: 56px 16px;
  text-align: center;
  color: ${muted};
`;

export const Dialog = styled.dialog`
  width: min(540px, calc(100vw - 24px));
  margin: auto;
  padding: 26px;
  border: 1px solid #44465f;
  border-radius: 18px;
  background: #171826;
  color: #e9e9f4;
  &::backdrop { background: rgb(4 4 12 / .78); }
  h2 { margin-bottom: 16px; font-size: 25px; }
`;
