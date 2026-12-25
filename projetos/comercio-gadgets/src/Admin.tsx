import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Navigate, NavLink, useParams } from "react-router";
import { imagens } from "./produtos";
import { acoes, categorias, reais, situacoes, useAcao, useLoja, type Categoria, type Cupom, type Produto, type Situacao } from "./store";
import { Abas, Barra, Botao, cores, Dialogo, Erro, Formulario, Pagina, Pedidos, Tabela } from "./style";

function Janela({ titulo, fechar, children }: { titulo: string; fechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialogo = ref.current!;
    dialogo.showModal();
    return () => dialogo.close();
  }, []);
  return (
    <Dialogo
      ref={ref}
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
    >
      <h2>{titulo}</h2>
      {children}
    </Dialogo>
  );
}

function FormProduto({ produto, fechar }: { produto?: Produto; fechar: () => void }) {
  const acao = useAcao();
  const salvar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const texto = (campo: string) => String(f.get(campo)).trim();
    acao(
      acoes.salvarProduto({
        id: produto?.id ?? `novo-${Date.now()}`,
        nome: texto("nome"),
        descricao: texto("descricao"),
        categoria: texto("categoria") as Categoria,
        preco: Math.round(Number(f.get("preco")) * 100),
        cor: texto("cor"),
        imagem: texto("imagem"),
      }),
    );
    fechar();
  };
  return (
    <Janela titulo={produto ? "Editar produto" : "Novo produto"} fechar={fechar}>
      <Formulario onSubmit={salvar}>
        <label>
          Nome
          <input name="nome" required pattern=".*\S.*" maxLength={60} defaultValue={produto?.nome} />
        </label>
        <div className="dupla">
          <label>
            Preço (R$)
            <input name="preco" type="number" min="0.01" max="1000000" step="0.01" required defaultValue={produto && produto.preco / 100} />
          </label>
          <label>
            Categoria
            <select name="categoria" defaultValue={produto?.categoria}>
              {categorias.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Imagem
            <select name="imagem" defaultValue={produto?.imagem}>
              {Object.keys(imagens).map((i) => (
                <option key={i} value={i}>
                  {i.replaceAll("-", " ")}
                </option>
              ))}
            </select>
          </label>
          <label>
            Cor de fundo
            <select name="cor" defaultValue={produto?.cor}>
              {Object.keys(cores).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Descrição
          <textarea name="descricao" rows={3} maxLength={300} defaultValue={produto?.descricao} />
        </label>
        <div className="botoes">
          <Botao>Salvar</Botao>
          <Botao type="button" $liso onClick={fechar}>
            Voltar
          </Botao>
        </div>
      </Formulario>
    </Janela>
  );
}

function AbaProdutos() {
  const { produtos } = useLoja();
  const acao = useAcao();
  const [editando, setEditando] = useState<Produto | "novo">();
  const [excluindo, setExcluindo] = useState<Produto>();
  return (
    <>
      <Barra>
        <h2>{produtos.length} produtos</h2>
        <Botao onClick={() => setEditando("novo")}>Novo produto</Botao>
      </Barra>
      <Tabela>
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th className="numero">Preço</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {produtos.map((p) => (
              <tr key={p.id}>
                <td>{p.nome}</td>
                <td>{p.categoria}</td>
                <td className="numero">{reais(p.preco)}</td>
                <td>
                  <button onClick={() => setEditando(p)}>Editar</button>
                  <button onClick={() => setExcluindo(p)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Tabela>
      {editando && <FormProduto produto={editando === "novo" ? undefined : editando} fechar={() => setEditando(undefined)} />}
      {excluindo && (
        <Janela titulo={`Excluir ${excluindo.nome}?`} fechar={() => setExcluindo(undefined)}>
          <p>Ele sai da loja e dos carrinhos. Os pedidos já feitos não mudam.</p>
          <div className="botoes">
            <Botao
              onClick={() => {
                acao(acoes.excluirProduto(excluindo.id));
                setExcluindo(undefined);
              }}
            >
              Excluir produto
            </Botao>
            <Botao $liso onClick={() => setExcluindo(undefined)}>
              Voltar
            </Botao>
          </div>
        </Janela>
      )}
    </>
  );
}

function AbaPedidos() {
  const { pedidos } = useLoja();
  const acao = useAcao();
  return (
    <>
      <Barra>
        <h2>{pedidos.length === 1 ? "1 pedido" : `${pedidos.length} pedidos`}</h2>
      </Barra>
      <Pedidos>
        {pedidos.map((p) => (
          <li key={p.numero}>
            <div className="linha">
              <strong>
                Pedido {p.numero}, {p.cliente}
              </strong>
              <select
                aria-label={`Situação do pedido ${p.numero}`}
                value={p.situacao}
                onChange={(e) => acao(acoes.mudarSituacao({ numero: p.numero, situacao: e.target.value as Situacao }))}
              >
                {situacoes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <span>{p.itens.map((i) => `${i.quantidade} × ${i.nome}`).join(", ")}</span>
            <small>
              {reais(p.subtotal - p.desconto)}, {p.pagamento}. {p.entrega}
            </small>
          </li>
        ))}
      </Pedidos>
    </>
  );
}

function AbaCupons() {
  const { cupons } = useLoja();
  const acao = useAcao();
  const [tipo, setTipo] = useState<Cupom["tipo"]>("porcentagem");
  const [erro, setErro] = useState("");
  const criar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const codigo = String(f.get("codigo")).trim().toUpperCase();
    if (cupons.some((c) => c.codigo === codigo)) return setErro(`O cupom ${codigo} já existe.`);
    const valor = Number(f.get("desconto"));
    acao(acoes.criarCupom({ codigo, tipo, desconto: tipo === "valor" ? Math.round(valor * 100) : valor }));
    setErro("");
    e.currentTarget.reset();
  };
  return (
    <>
      <Tabela>
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Desconto</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {cupons.map((c) => (
              <tr key={c.codigo}>
                <td>{c.codigo}</td>
                <td>{c.tipo === "valor" ? reais(c.desconto) : `${c.desconto}%`}</td>
                <td>
                  <button onClick={() => acao(acoes.excluirCupom(c.codigo))} aria-label={`Excluir cupom ${c.codigo}`}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Tabela>
      <Formulario onSubmit={criar} style={{ marginTop: 32 }}>
        <h2>Novo cupom</h2>
        <label>
          Código
          <input name="codigo" required pattern="[A-Za-z0-9]{3,15}" title="De 3 a 15 letras ou números" />
        </label>
        <div className="dupla">
          <label>
            Tipo
            <select value={tipo} onChange={(e) => setTipo(e.target.value as Cupom["tipo"])}>
              <option value="porcentagem">Porcentagem</option>
              <option value="valor">Valor em reais</option>
            </select>
          </label>
          <label>
            Desconto
            <input
              name="desconto"
              type="number"
              required
              min={tipo === "valor" ? 0.01 : 1}
              max={tipo === "valor" ? 100000 : 100}
              step={tipo === "valor" ? 0.01 : 1}
            />
          </label>
        </div>
        {erro && <Erro role="alert">{erro}</Erro>}
        <div className="botoes">
          <Botao>Criar cupom</Botao>
        </div>
      </Formulario>
    </>
  );
}

export function Admin() {
  const { usuario } = useLoja();
  const { aba = "produtos" } = useParams();
  if (!usuario?.admin) return <Navigate to="/entrar?volta=/admin" replace />;
  return (
    <Pagina>
      <h1>Painel de controle</h1>
      <Abas aria-label="Painel">
        <NavLink to="/admin" end>
          Produtos
        </NavLink>
        <NavLink to="/admin/pedidos">Pedidos</NavLink>
        <NavLink to="/admin/cupons">Cupons</NavLink>
      </Abas>
      {aba === "pedidos" ? <AbaPedidos /> : aba === "cupons" ? <AbaCupons /> : <AbaProdutos />}
    </Pagina>
  );
}
