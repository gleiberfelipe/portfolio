import { configureStore, createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type Produto = { id: string; codigo: string; nome: string; preco: number; estoque: number };
export type Pagamento = "Crédito" | "Débito" | "Pix" | "Dinheiro";
export type Venda = {
  id: string;
  data: string;
  produtoId: string;
  /** Nome e valor ficam gravados na venda: mudar o produto depois não altera o histórico. */
  produto: string;
  quantidade: number;
  total: number;
  vendedor: string;
  pagamento: Pagamento;
};
export type Estado = { usuario: string | null; produtos: Produto[]; vendas: Venda[] };

const diasAtras = (dias: number) => new Date(Date.now() - dias * 86_400_000).toISOString();

export const exemplos = (): Estado => ({
  usuario: null,
  produtos: [
    { id: "p1", codigo: "1432", nome: "Carburador", preco: 50000, estoque: 12 },
    { id: "p2", codigo: "1518", nome: "Pastilha de freio (par)", preco: 8990, estoque: 34 },
    { id: "p3", codigo: "1607", nome: "Filtro de óleo", preco: 3450, estoque: 58 },
    { id: "p4", codigo: "1721", nome: "Correia dentada", preco: 12900, estoque: 3 },
    { id: "p5", codigo: "1844", nome: "Bateria 60 Ah", preco: 46900, estoque: 0 },
  ],
  vendas: [
    { id: "v1", data: diasAtras(1), produtoId: "p1", produto: "Carburador", quantidade: 1, total: 50000, vendedor: "Gleiber", pagamento: "Crédito" },
    { id: "v2", data: diasAtras(2), produtoId: "p3", produto: "Filtro de óleo", quantidade: 4, total: 13800, vendedor: "Renata", pagamento: "Pix" },
    { id: "v3", data: diasAtras(4), produtoId: "p5", produto: "Bateria 60 Ah", quantidade: 2, total: 93800, vendedor: "Gleiber", pagamento: "Débito" },
  ],
});

const loja = createSlice({
  name: "loja",
  initialState: exemplos,
  reducers: {
    entrar(estado, acao: PayloadAction<string>) {
      estado.usuario = acao.payload;
    },
    sair(estado) {
      estado.usuario = null;
    },
    salvarProduto(estado, { payload }: PayloadAction<Omit<Produto, "id"> & { id?: string }>) {
      const atual = estado.produtos.find((p) => p.id === payload.id);
      if (atual) Object.assign(atual, payload);
      else estado.produtos.push({ ...payload, id: nanoid() });
    },
    excluirProduto(estado, acao: PayloadAction<string>) {
      estado.produtos = estado.produtos.filter((p) => p.id !== acao.payload);
    },
    registrarVenda(estado, { payload }: PayloadAction<{ produtoId: string; quantidade: number; pagamento: Pagamento }>) {
      const produto = estado.produtos.find((p) => p.id === payload.produtoId);
      if (!produto || payload.quantidade < 1 || payload.quantidade > produto.estoque) return;
      produto.estoque -= payload.quantidade;
      estado.vendas.unshift({
        ...payload,
        id: nanoid(),
        data: new Date().toISOString(),
        produto: produto.nome,
        total: produto.preco * payload.quantidade,
        vendedor: estado.usuario ?? "",
      });
    },
    /** Cancelar devolve as peças ao estoque, se o produto ainda existir. */
    cancelarVenda(estado, acao: PayloadAction<string>) {
      const venda = estado.vendas.find((v) => v.id === acao.payload);
      if (!venda) return;
      const produto = estado.produtos.find((p) => p.id === venda.produtoId);
      if (produto) produto.estoque += venda.quantidade;
      estado.vendas = estado.vendas.filter((v) => v.id !== venda.id);
    },
    restaurar(estado) {
      return { ...exemplos(), usuario: estado.usuario };
    },
  },
});

export const acoes = loja.actions;
export const reducer = loja.reducer;

const CHAVE = "mech-service:v1";

function carregar(): Estado | undefined {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({ reducer, preloadedState: carregar() });

store.subscribe(() => {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(store.getState()));
  } catch {
    // Sem armazenamento, os dados valem até fechar a página.
  }
});
