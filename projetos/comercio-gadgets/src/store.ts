import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { catalogo } from "./produtos";

/** Todos os preços e valores são guardados em centavos. */
export const categorias = ["Consoles", "PC", "Gadgets"] as const;
export type Categoria = (typeof categorias)[number];
export type Produto = {
  id: string;
  nome: string;
  categoria: Categoria;
  preco: number;
  cor: string;
  descricao: string;
  imagem: string;
};
export type Cupom = { codigo: string; tipo: "porcentagem" | "valor"; desconto: number };
export type ItemCarrinho = { id: string; quantidade: number };
export type Usuario = { nome: string; email: string; admin: boolean };
export const situacoes = ["Recebido", "Enviado", "Entregue", "Cancelado"] as const;
export type Situacao = (typeof situacoes)[number];
export type Pedido = {
  numero: number;
  cliente: string;
  email: string;
  criado: string;
  itens: { nome: string; preco: number; quantidade: number }[];
  subtotal: number;
  desconto: number;
  cupom: string;
  pagamento: string;
  entrega: string;
  situacao: Situacao;
};
type Estado = {
  produtos: Produto[];
  cupons: Cupom[];
  carrinho: ItemCarrinho[];
  cupom: string;
  usuario: Usuario | null;
  pedidos: Pedido[];
};

const inicial: Estado = {
  produtos: catalogo,
  cupons: [
    { codigo: "GAMA10", tipo: "porcentagem", desconto: 10 },
    { codigo: "MENOS50", tipo: "valor", desconto: 5000 },
  ],
  carrinho: [],
  cupom: "",
  usuario: null,
  pedidos: [
    {
      numero: 1001,
      cliente: "Cliente de exemplo",
      email: "cliente@exemplo.com",
      criado: "2023-04-30T14:20:00.000Z",
      itens: [
        { nome: "Smartwatch Iwo", preco: 50000, quantidade: 1 },
        { nome: "Super Nintendo", preco: 40000, quantidade: 2 },
      ],
      subtotal: 130000,
      desconto: 0,
      cupom: "",
      pagamento: "Pix",
      entrega: "Rua de Exemplo, 100",
      situacao: "Enviado",
    },
  ],
};

export function totais(e: Pick<Estado, "produtos" | "cupons" | "carrinho" | "cupom">) {
  const itens = e.carrinho.flatMap(({ id, quantidade }) => {
    const produto = e.produtos.find((p) => p.id === id);
    return produto ? [{ produto, quantidade }] : [];
  });
  const subtotal = itens.reduce((soma, i) => soma + i.produto.preco * i.quantidade, 0);
  const cupom = e.cupons.find((c) => c.codigo === e.cupom);
  const bruto = !cupom ? 0 : cupom.tipo === "valor" ? cupom.desconto : Math.round((subtotal * cupom.desconto) / 100);
  const desconto = Math.min(bruto, subtotal);
  return { itens, cupom, subtotal, desconto, total: subtotal - desconto };
}

const loja = createSlice({
  name: "loja",
  initialState: inicial,
  reducers: {
    adicionar(e, { payload: id }: PayloadAction<string>) {
      const item = e.carrinho.find((i) => i.id === id);
      if (item) item.quantidade++;
      else e.carrinho.push({ id, quantidade: 1 });
    },
    diminuir(e, { payload: id }: PayloadAction<string>) {
      const item = e.carrinho.find((i) => i.id === id);
      if (item && item.quantidade > 1) item.quantidade--;
    },
    remover(e, { payload: id }: PayloadAction<string>) {
      e.carrinho = e.carrinho.filter((i) => i.id !== id);
    },
    aplicarCupom(e, { payload }: PayloadAction<string>) {
      e.cupom = payload;
    },
    entrar(e, { payload }: PayloadAction<Usuario>) {
      e.usuario = payload;
    },
    sair(e) {
      e.usuario = null;
    },
    fecharPedido(e, { payload }: PayloadAction<{ pagamento: string; entrega: string; criado: string }>) {
      const { itens, cupom, subtotal, desconto } = totais(e);
      if (!e.usuario || !itens.length) return;
      e.pedidos.unshift({
        ...payload,
        numero: Math.max(1000, ...e.pedidos.map((p) => p.numero)) + 1,
        cliente: e.usuario.nome,
        email: e.usuario.email,
        // Copia nome e preço: mudar o produto depois não altera o pedido.
        itens: itens.map((i) => ({ nome: i.produto.nome, preco: i.produto.preco, quantidade: i.quantidade })),
        subtotal,
        desconto,
        cupom: cupom?.codigo ?? "",
        situacao: "Recebido",
      });
      e.carrinho = [];
      e.cupom = "";
    },
    mudarSituacao(e, { payload }: PayloadAction<{ numero: number; situacao: Situacao }>) {
      const pedido = e.pedidos.find((p) => p.numero === payload.numero);
      if (pedido) pedido.situacao = payload.situacao;
    },
    salvarProduto(e, { payload }: PayloadAction<Produto>) {
      const i = e.produtos.findIndex((p) => p.id === payload.id);
      if (i >= 0) e.produtos[i] = payload;
      else e.produtos.unshift(payload);
    },
    excluirProduto(e, { payload: id }: PayloadAction<string>) {
      e.produtos = e.produtos.filter((p) => p.id !== id);
      e.carrinho = e.carrinho.filter((i) => i.id !== id);
    },
    criarCupom(e, { payload }: PayloadAction<Cupom>) {
      e.cupons = [payload, ...e.cupons.filter((c) => c.codigo !== payload.codigo)];
    },
    excluirCupom(e, { payload: codigo }: PayloadAction<string>) {
      e.cupons = e.cupons.filter((c) => c.codigo !== codigo);
      if (e.cupom === codigo) e.cupom = "";
    },
  },
});

const CHAVE = "comercio-gadgets";
function salvo(): Estado | undefined {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({ reducer: loja.reducer, preloadedState: salvo() });
store.subscribe(() => {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(store.getState()));
  } catch {
    // Sem armazenamento, a loja funciona até a página ser fechada.
  }
});

export const acoes = loja.actions;
export const useLoja = () => useSelector((e: Estado) => e);
export const useAcao = () => useDispatch<typeof store.dispatch>();
export const reais = (centavos: number) => (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const semAcento = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
