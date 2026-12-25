import Image from "next/image";
import Link from "next/link";
import { Cartao } from "@/components/Cartao";
import hero from "@/img/hero.webp";
import { posts } from "@/lib/posts";

export default function Inicio() {
  return (
    <>
      <section className="abertura">
        <div>
          <h1>Boas ideias merecem um bom site</h1>
          <p>Planejamos, desenhamos e colocamos no ar sites e campanhas para pequenas empresas.</p>
          <p className="acoes">
            <Link className="botao" href="/contato/">Pedir um orçamento</Link>
            <Link className="botao claro" href="/sobre/">Conhecer a agência</Link>
          </p>
        </div>
        <Image src={hero} alt="" priority />
      </section>
      <section>
        <h2>Do blog</h2>
        <div className="cartoes">{posts.slice(0, 3).map((p) => <Cartao key={p.slug} post={p} />)}</div>
      </section>
    </>
  );
}
