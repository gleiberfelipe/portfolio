import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Pagina } from "../componentes/Pagina";
import { Acao, Botao, Resumo, Tabela } from "../estilo";
import { acoes, type Estado } from "../loja";
import { reais } from "../loja/formato";

const POUCO = 5;

export function Inicio() {
  const { usuario, produtos, vendas } = useSelector((e: Estado) => e);
  const dispatch = useDispatch();
  const navegar = useNavigate();
  const acabando = produtos.filter((p) => p.estoque <= POUCO);

  return (
    <Pagina>
      <h1>Olá, {usuario}</h1>
      <Resumo>
        <div><dt>Total vendido</dt><dd>{reais(vendas.reduce((s, v) => s + v.total, 0))}</dd></div>
        <div><dt>Vendas registradas</dt><dd>{vendas.length}</dd></div>
        <div><dt>Valor em estoque</dt><dd>{reais(produtos.reduce((s, p) => s + p.preco * p.estoque, 0))}</dd></div>
      </Resumo>
      <h2>Peças acabando</h2>
      {acabando.length ? (
        <Tabela>
          <thead><tr><th>Código</th><th>Produto</th><th>Em estoque</th></tr></thead>
          <tbody>
            {acabando.map((p) => (
              <tr key={p.id}>
                <td data-rotulo="Código">{p.codigo}</td>
                <td data-rotulo="Produto">{p.nome}</td>
                <td data-rotulo="Em estoque" className="falta">{p.estoque || "Esgotado"}</td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      ) : (
        <p>Nenhuma peça com {POUCO} unidades ou menos.</p>
      )}
      <p style={{ margin: "28px 0 12px", display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Botao onClick={() => navegar("/vendas")}>Ir para vendas</Botao>
        <Botao $claro onClick={() => navegar("/estoque")}>Ir para estoque</Botao>
      </p>
      <Acao onClick={() => dispatch(acoes.restaurar())}>Restaurar dados de exemplo</Acao>
    </Pagina>
  );
}
