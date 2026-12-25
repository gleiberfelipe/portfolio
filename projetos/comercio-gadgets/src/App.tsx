import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { Admin } from "./Admin";
import { imagens } from "./produtos";
import { acoes, categorias, reais, semAcento, totais, useAcao, useLoja, type Produto } from "./store";
import {
  Aviso, Banner, Bloco, Botao, Cartao, Colunas, cores, Detalhe, Erro, Filtros, Formulario, Grade, Itens, Mosaico, Pagina, Pedidos, Resumo, Rodape, Topo, Vazio,
} from "./style";

const destaques = [
  { cor: "verde", imagem: "imacs", linha: "Para trabalhar", nome: "Computadores", para: "/produtos?categoria=PC" },
  { cor: "vermelho", imagem: "relogios", linha: "No pulso", nome: "Smartwatch", para: "/produtos/smartwatch-iwo" },
  { cor: "laranja", imagem: "oculus", linha: "Entre no jogo", nome: "Realidade virtual", para: "/produtos/meta-quest" },
  { cor: "amarelo", imagem: "fone-sem-fio", linha: "Sem fio", nome: "Fones", para: "/produtos/fone-sem-fio" },
  { cor: "rosa", imagem: "caixa-de-som", linha: "Som alto", nome: "Caixas de som", para: "/produtos/caixa-de-som" },
  { cor: "azul", imagem: "consoles", linha: "Do clássico ao novo", nome: "Consoles", para: "/produtos?categoria=Consoles" },
];

function CartaoProduto({ produto: p }: { produto: Produto }) {
  return (
    <Cartao $cor={p.cor}>
      <div className="foto">
        <img src={imagens[p.imagem]} alt="" loading="lazy" />
      </div>
      <h3>
        <Link to={`/produtos/${p.id}`}>{p.nome}</Link>
      </h3>
      <p>{reais(p.preco)}</p>
    </Cartao>
  );
}

function Inicio() {
  const { produtos } = useLoja();
  return (
    <Pagina>
      <Banner>
        <h1>O fone roxo que você queria</h1>
        <span className="gigante" aria-hidden="true">
          GADGETS
        </span>
        <img src={imagens["fone-roxo"]} alt="Fone de ouvido roxo sem fio" />
        <Botao as={Link} to="/produtos/fone-roxo">
          Ver o fone
        </Botao>
      </Banner>
      <Mosaico aria-label="Categorias">
        {destaques.map((d) => (
          <Link key={d.nome} to={d.para} style={{ textDecoration: "none" }}>
            <Bloco $cor={d.cor}>
              <img src={imagens[d.imagem]} alt="" />
              <span>{d.linha}</span>
              <strong>{d.nome}</strong>
            </Bloco>
          </Link>
        ))}
      </Mosaico>
      <h2>Na vitrine</h2>
      <Grade>
        {produtos.slice(0, 8).map((p) => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </Grade>
      <Botao as={Link} to="/produtos" $liso style={{ marginTop: 32 }}>
        Ver todos os produtos
      </Botao>
    </Pagina>
  );
}

function Produtos() {
  const { produtos } = useLoja();
  // Os filtros ficam no endereço: dá para compartilhar e voltar sem perder a busca.
  const [filtros, setFiltros] = useSearchParams();
  const categoria = filtros.get("categoria") ?? "";
  const busca = filtros.get("busca") ?? "";
  const ordem = filtros.get("ordem") ?? "";
  const mudar = (campo: string, valor: string) =>
    setFiltros(
      (atual) => {
        const novo = new URLSearchParams(atual);
        if (valor) novo.set(campo, valor);
        else novo.delete(campo);
        return novo;
      },
      { replace: true },
    );
  const lista = produtos
    .filter((p) => (!categoria || p.categoria === categoria) && semAcento(`${p.nome} ${p.descricao}`).includes(semAcento(busca.trim())))
    .sort((a, b) => (ordem === "menor" ? a.preco - b.preco : ordem === "maior" ? b.preco - a.preco : 0));
  return (
    <Pagina>
      <h1>Produtos</h1>
      <Filtros>
        <div className="categorias" role="group" aria-label="Categoria">
          {["", ...categorias].map((c) => (
            <button key={c} aria-pressed={categoria === c} onClick={() => mudar("categoria", c)}>
              {c || "Toda a loja"}
            </button>
          ))}
        </div>
        <div className="busca">
          <input type="search" aria-label="Buscar produto" placeholder="Buscar produto" value={busca} onChange={(e) => mudar("busca", e.target.value)} />
          <select aria-label="Ordenar" value={ordem} onChange={(e) => mudar("ordem", e.target.value)}>
            <option value="">Em destaque</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </Filtros>
      <Grade>
        {lista.map((p) => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </Grade>
      {!lista.length && (
        <Vazio>
          <p>Nenhum produto encontrado.</p>
          <Botao $liso onClick={() => setFiltros({}, { replace: true })}>
            Limpar filtros
          </Botao>
        </Vazio>
      )}
    </Pagina>
  );
}

function PaginaProduto() {
  const { id } = useParams();
  const { produtos, carrinho } = useLoja();
  const acao = useAcao();
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return <NaoEncontrada />;
  const noCarrinho = carrinho.find((i) => i.id === id)?.quantidade ?? 0;
  const parecidos = produtos.filter((p) => p.categoria === produto.categoria && p.id !== id).slice(0, 4);
  return (
    <Pagina>
      <Detalhe $cor={produto.cor}>
        <div className="foto">
          <img src={imagens[produto.imagem]} alt={produto.nome} />
        </div>
        <div className="texto">
          <h1>{produto.nome}</h1>
          <p>{produto.descricao}</p>
          <p className="preco">{reais(produto.preco)}</p>
          <div className="botoes">
            <Botao onClick={() => acao(acoes.adicionar(produto.id))}>Colocar no carrinho</Botao>
            {noCarrinho > 0 && (
              <Botao as={Link} to="/carrinho" $liso>
                Ver carrinho
              </Botao>
            )}
          </div>
          <p role="status">{noCarrinho > 0 && `No carrinho: ${noCarrinho}`}</p>
        </div>
      </Detalhe>
      {parecidos.length > 0 && (
        <>
          <h2>Também em {produto.categoria}</h2>
          <Grade>
            {parecidos.map((p) => (
              <CartaoProduto key={p.id} produto={p} />
            ))}
          </Grade>
        </>
      )}
    </Pagina>
  );
}

function Valores() {
  const { cupom, subtotal, desconto, total } = totais(useLoja());
  return (
    <dl>
      <div>
        <dt>Subtotal</dt>
        <dd>{reais(subtotal)}</dd>
      </div>
      {cupom && (
        <div>
          <dt>Cupom {cupom.codigo}</dt>
          <dd>-{reais(desconto)}</dd>
        </div>
      )}
      <div>
        <dt>Entrega</dt>
        <dd>Grátis</dd>
      </div>
      <div className="total">
        <dt>Total</dt>
        <dd>{reais(total)}</dd>
      </div>
    </dl>
  );
}

function Carrinho() {
  const loja = useLoja();
  const acao = useAcao();
  const [erro, setErro] = useState("");
  const { itens, cupom } = totais(loja);
  const aplicar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const codigo = String(new FormData(e.currentTarget).get("cupom")).trim().toUpperCase();
    const existe = loja.cupons.some((c) => c.codigo === codigo);
    setErro(existe ? "" : "Cupom não encontrado.");
    if (existe) acao(acoes.aplicarCupom(codigo));
  };
  if (!itens.length)
    return (
      <Pagina>
        <h1>Carrinho</h1>
        <Vazio>
          <p>Seu carrinho está vazio.</p>
          <Botao as={Link} to="/produtos">
            Ver produtos
          </Botao>
        </Vazio>
      </Pagina>
    );
  return (
    <Pagina>
      <h1>Carrinho</h1>
      <Colunas>
        <Itens>
          {itens.map(({ produto: p, quantidade }) => (
            <li key={p.id}>
              <div className="foto" style={{ background: cores[p.cor]?.[0] }}>
                <img src={imagens[p.imagem]} alt="" />
              </div>
              <div className="nome">
                <Link to={`/produtos/${p.id}`}>{p.nome}</Link>
                <button onClick={() => acao(acoes.remover(p.id))} aria-label={`Remover ${p.nome}`}>
                  Remover
                </button>
              </div>
              <div className="quantidade">
                <button aria-label={`Diminuir ${p.nome}`} disabled={quantidade === 1} onClick={() => acao(acoes.diminuir(p.id))}>
                  <Minus size={16} />
                </button>
                <span>{quantidade}</span>
                <button aria-label={`Aumentar ${p.nome}`} onClick={() => acao(acoes.adicionar(p.id))}>
                  <Plus size={16} />
                </button>
              </div>
              <div className="valor">{reais(p.preco * quantidade)}</div>
            </li>
          ))}
        </Itens>
        <Resumo>
          <h2>Resumo</h2>
          {cupom ? (
            <div>
              Cupom {cupom.codigo} aplicado.{" "}
              <button className="tirar" onClick={() => acao(acoes.aplicarCupom(""))}>Tirar</button>
            </div>
          ) : (
            <form onSubmit={aplicar}>
              <label>
                Cupom
                <input name="cupom" required autoComplete="off" />
              </label>
              <Botao $liso>Aplicar</Botao>
            </form>
          )}
          {erro && <Erro role="alert">{erro}</Erro>}
          {!cupom && loja.cupons[0] && <small>Para testar, use {loja.cupons[0].codigo}.</small>}
          <Valores />
          <Botao as={Link} to="/finalizar">
            Finalizar compra
          </Botao>
        </Resumo>
      </Colunas>
    </Pagina>
  );
}

function Finalizar() {
  const { usuario, carrinho } = useLoja();
  const acao = useAcao();
  const ir = useNavigate();
  const [feito, setFeito] = useState(false);
  // Fechar o pedido esvazia o carrinho: sem "feito", a página voltaria para ele.
  if (!carrinho.length && !feito) return <Navigate to="/carrinho" replace />;
  if (!usuario) return <Navigate to="/entrar?volta=/finalizar" replace />;
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setFeito(true);
    acao(
      acoes.fecharPedido({
        entrega: `${String(f.get("endereco")).trim()}, ${String(f.get("cidade")).trim()}`,
        pagamento: String(f.get("pagamento")),
        criado: new Date().toISOString(),
      }),
    );
    ir("/pedidos?novo=1", { replace: true });
  };
  return (
    <Pagina>
      <h1>Finalizar compra</h1>
      <Colunas>
        <Formulario onSubmit={enviar}>
          <label>
            Rua e número
            <input name="endereco" required pattern=".*\S.*" maxLength={100} />
          </label>
          <label>
            Cidade
            <input name="cidade" required pattern=".*\S.*" maxLength={60} />
          </label>
          <fieldset>
            <legend>Pagamento</legend>
            {["Pix", "Boleto", "Cartão na entrega"].map((p, i) => (
              <label key={p}>
                <input type="radio" name="pagamento" value={p} defaultChecked={!i} /> {p}
              </label>
            ))}
          </fieldset>
          <small>Demonstração: nada é cobrado nem enviado. Pode usar um endereço inventado.</small>
          <div className="botoes">
            <Botao>Fazer pedido</Botao>
          </div>
        </Formulario>
        <Resumo>
          <h2>Resumo</h2>
          <Valores />
        </Resumo>
      </Colunas>
    </Pagina>
  );
}

function Entrar() {
  const acao = useAcao();
  const ir = useNavigate();
  const [busca] = useSearchParams();
  const volta = busca.get("volta") ?? "/pedidos";
  const querPainel = volta.startsWith("/admin");
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    acao(acoes.entrar({ nome: String(f.get("nome")).trim(), email: String(f.get("email")).trim().toLowerCase(), admin: false }));
    ir(querPainel ? "/pedidos" : volta, { replace: true });
  };
  return (
    <Pagina>
      <h1>Entrar</h1>
      <Colunas>
        <Formulario onSubmit={enviar}>
          <label>
            Nome
            <input name="nome" required pattern=".*\S.*" maxLength={60} autoComplete="name" />
          </label>
          <label>
            E-mail
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <small>Demonstração: não há senha e nada sai do seu navegador. Pode usar dados inventados.</small>
          <div className="botoes">
            <Botao>Entrar</Botao>
          </div>
        </Formulario>
        <Resumo>
          <h2>Conheça o painel</h2>
          <p>Entre como administrador para mudar produtos, pedidos e cupons.</p>
          <Botao
            $liso
            onClick={() => {
              acao(acoes.entrar({ nome: "Admin", email: "admin@exemplo.com", admin: true }));
              ir(busca.has("volta") ? volta : "/admin", { replace: true });
            }}
          >
            Entrar como administrador
          </Botao>
        </Resumo>
      </Colunas>
    </Pagina>
  );
}

function MeusPedidos() {
  const { usuario, pedidos } = useLoja();
  const [busca] = useSearchParams();
  const acao = useAcao();
  if (!usuario) return <Navigate to="/entrar?volta=/pedidos" replace />;
  const meus = pedidos.filter((p) => p.email === usuario.email);
  return (
    <Pagina>
      <h1>Olá, {usuario.nome}</h1>
      {busca.has("novo") && meus[0] && <Aviso role="status">Pedido {meus[0].numero} recebido. Obrigado pela compra!</Aviso>}
      {meus.length ? (
        <Pedidos>
          {meus.map((p) => (
            <li key={p.numero}>
              <div className="linha">
                <strong>Pedido {p.numero}</strong>
                <span>{p.situacao}</span>
              </div>
              <span>{p.itens.map((i) => `${i.quantidade} × ${i.nome}`).join(", ")}</span>
              <small>
                {new Date(p.criado).toLocaleDateString("pt-BR")}, {reais(p.subtotal - p.desconto)}
                {p.cupom && ` com o cupom ${p.cupom}`}, {p.pagamento}
              </small>
            </li>
          ))}
        </Pedidos>
      ) : (
        <Vazio>
          <p>Você ainda não fez pedidos.</p>
          <Botao as={Link} to="/produtos">
            Ver produtos
          </Botao>
        </Vazio>
      )}
      <Botao $liso style={{ marginTop: 40 }} onClick={() => acao(acoes.sair())}>
        Sair da conta
      </Botao>
    </Pagina>
  );
}

function NaoEncontrada() {
  return (
    <Pagina>
      <h1>Página não encontrada</h1>
      <Botao as={Link} to="/produtos">
        Ver produtos
      </Botao>
    </Pagina>
  );
}

export function App() {
  const { carrinho, usuario } = useLoja();
  const { pathname } = useLocation();
  const quantidade = carrinho.reduce((soma, i) => soma + i.quantidade, 0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Topo>
        <Link to="/" className="marca">
          Comércio <b>Gadgets</b>
        </Link>
        <nav aria-label="Principal">
          <NavLink to="/produtos">Produtos</NavLink>
          {usuario?.admin && <NavLink to="/admin">Painel</NavLink>}
          {usuario ? <NavLink to="/pedidos">Pedidos</NavLink> : <NavLink to="/entrar">Entrar</NavLink>}
          <NavLink to="/carrinho">
            <ShoppingCart size={18} aria-hidden="true" /> Carrinho {quantidade > 0 && <output>{quantidade}</output>}
          </NavLink>
        </nav>
      </Topo>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produtos/:id" element={<PaginaProduto />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/finalizar" element={<Finalizar />} />
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/pedidos" element={<MeusPedidos />} />
        <Route path="/admin/:aba?" element={<Admin />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
      <Rodape>Loja de demonstração, criada como projeto final da Gama Academy. Preços fictícios, e os pedidos ficam só no seu navegador.</Rodape>
    </>
  );
}
