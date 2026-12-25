import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "../componentes/Modal";
import { Pagina } from "../componentes/Pagina";
import { Acao, Botao, Cabecalho, Campo, Tabela } from "../estilo";
import { acoes, type Estado, type Pagamento } from "../loja";
import { dia, reais } from "../loja/formato";

const PAGAMENTOS: Pagamento[] = ["Pix", "Crédito", "Débito", "Dinheiro"];

function NovaVenda({ aoFechar }: { aoFechar: () => void }) {
  const produtos = useSelector((e: Estado) => e.produtos).filter((p) => p.estoque > 0);
  const dispatch = useDispatch();
  const [produtoId, setProdutoId] = useState(produtos[0]?.id ?? "");
  const [quantidade, setQuantidade] = useState(1);
  const produto = produtos.find((p) => p.id === produtoId);

  const salvar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pagamento = new FormData(e.currentTarget).get("pagamento") as Pagamento;
    dispatch(acoes.registrarVenda({ produtoId, quantidade, pagamento }));
    aoFechar();
  };

  return (
    <Modal titulo="Nova venda" aoFechar={aoFechar}>
      <form onSubmit={salvar}>
        <Campo>
          Produto
          <select value={produtoId} onChange={(e) => { setProdutoId(e.target.value); setQuantidade(1); }}>
            {produtos.map((p) => <option key={p.id} value={p.id}>{p.nome} ({p.estoque} em estoque)</option>)}
          </select>
        </Campo>
        <Campo>
          Quantidade
          <input type="number" min={1} max={produto?.estoque} value={quantidade || ""} onChange={(e) => setQuantidade(e.target.valueAsNumber || 0)} required />
        </Campo>
        <Campo>
          Forma de pagamento
          <select name="pagamento">{PAGAMENTOS.map((p) => <option key={p}>{p}</option>)}</select>
        </Campo>
        <p>Total: <strong>{reais((produto?.preco ?? 0) * quantidade)}</strong></p>
        <div className="botoes">
          <Botao disabled={!produto}>Registrar venda</Botao>
          <Botao type="button" $claro onClick={aoFechar}>Voltar</Botao>
        </div>
      </form>
    </Modal>
  );
}

export function Vendas() {
  const vendas = useSelector((e: Estado) => e.vendas);
  const dispatch = useDispatch();
  const [nova, setNova] = useState(false);

  return (
    <Pagina>
      <Cabecalho>
        <div>
          <h1>Vendas</h1>
          <p>Cada venda baixa o estoque. Cancelar devolve as peças.</p>
        </div>
        <Botao onClick={() => setNova(true)}>Nova venda</Botao>
      </Cabecalho>
      {vendas.length ? (
        <Tabela>
          <thead><tr><th>Data</th><th>Produto</th><th>Qtd.</th><th>Vendedor</th><th>Total</th><th>Pagamento</th><th>Ações</th></tr></thead>
          <tbody>
            {vendas.map((v) => (
              <tr key={v.id}>
                <td data-rotulo="Data">{dia(v.data)}</td>
                <td data-rotulo="Produto">{v.produto}</td>
                <td data-rotulo="Qtd.">{v.quantidade}</td>
                <td data-rotulo="Vendedor">{v.vendedor}</td>
                <td data-rotulo="Total">{reais(v.total)}</td>
                <td data-rotulo="Pagamento">{v.pagamento}</td>
                <td data-rotulo="Ações"><span><Acao $perigo onClick={() => dispatch(acoes.cancelarVenda(v.id))}>Cancelar</Acao></span></td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      ) : <p>Nenhuma venda registrada.</p>}
      {nova && <NovaVenda aoFechar={() => setNova(false)} />}
    </Pagina>
  );
}
