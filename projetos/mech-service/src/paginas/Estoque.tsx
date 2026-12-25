import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "../componentes/Modal";
import { Pagina } from "../componentes/Pagina";
import { Acao, Botao, Cabecalho, Campo, Tabela } from "../estilo";
import { acoes, type Estado, type Produto } from "../loja";
import { reais } from "../loja/formato";

function FormProduto({ produto, aoFechar }: { produto?: Produto; aoFechar: () => void }) {
  const dispatch = useDispatch();
  const salvar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    dispatch(acoes.salvarProduto({
      id: produto?.id,
      codigo: String(dados.get("codigo")).trim(),
      nome: String(dados.get("nome")).trim(),
      preco: Math.round(Number(dados.get("preco")) * 100),
      estoque: Number(dados.get("estoque")),
    }));
    aoFechar();
  };
  return (
    <Modal titulo={produto ? "Editar produto" : "Novo produto"} aoFechar={aoFechar}>
      <form onSubmit={salvar}>
        <Campo>Código <input name="codigo" defaultValue={produto?.codigo} required /></Campo>
        <Campo>Nome <input name="nome" defaultValue={produto?.nome} required /></Campo>
        <Campo>Preço em reais <input name="preco" type="number" min="0.01" step="0.01" defaultValue={produto && produto.preco / 100} required /></Campo>
        <Campo>Em estoque <input name="estoque" type="number" min="0" step="1" defaultValue={produto?.estoque ?? 1} required /></Campo>
        <div className="botoes">
          <Botao>Salvar</Botao>
          <Botao type="button" $claro onClick={aoFechar}>Voltar</Botao>
        </div>
      </form>
    </Modal>
  );
}

export function Estoque() {
  const produtos = useSelector((e: Estado) => e.produtos);
  const dispatch = useDispatch();
  const [busca, setBusca] = useState("");
  const [editando, setEditando] = useState<Produto | "novo">();
  const [excluindo, setExcluindo] = useState<Produto>();
  const termo = busca.trim().toLowerCase();
  const visiveis = produtos.filter((p) => `${p.codigo} ${p.nome}`.toLowerCase().includes(termo));

  return (
    <Pagina>
      <Cabecalho>
        <div><h1>Estoque</h1></div>
        <Campo>Buscar por nome ou código <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} /></Campo>
        <Botao onClick={() => setEditando("novo")}>Novo produto</Botao>
      </Cabecalho>
      {visiveis.length ? (
        <Tabela>
          <thead><tr><th>Código</th><th>Produto</th><th>Preço</th><th>Em estoque</th><th>Ações</th></tr></thead>
          <tbody>
            {visiveis.map((p) => (
              <tr key={p.id}>
                <td data-rotulo="Código">{p.codigo}</td>
                <td data-rotulo="Produto">{p.nome}</td>
                <td data-rotulo="Preço">{reais(p.preco)}</td>
                <td data-rotulo="Em estoque" className={p.estoque <= 5 ? "falta" : undefined}>{p.estoque || "Esgotado"}</td>
                <td data-rotulo="Ações">
                  <span>
                    <Acao onClick={() => setEditando(p)}>Editar</Acao>
                    <Acao $perigo onClick={() => setExcluindo(p)}>Excluir</Acao>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      ) : <p>Nenhum produto encontrado.</p>}
      {editando && <FormProduto produto={editando === "novo" ? undefined : editando} aoFechar={() => setEditando(undefined)} />}
      {excluindo && (
        <Modal titulo={`Excluir ${excluindo.nome}?`} aoFechar={() => setExcluindo(undefined)}>
          <p>As vendas já registradas continuam no histórico.</p>
          <form onSubmit={(e) => { e.preventDefault(); dispatch(acoes.excluirProduto(excluindo.id)); setExcluindo(undefined); }}>
            <div className="botoes">
              <Botao>Excluir</Botao>
              <Botao type="button" $claro onClick={() => setExcluindo(undefined)}>Voltar</Botao>
            </div>
          </form>
        </Modal>
      )}
    </Pagina>
  );
}
