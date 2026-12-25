import Link from "next/link";
import { Cartao } from "@/components/Cartao";
import { acharPost, minutos, posts } from "@/lib/posts";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = acharPost((await params).slug);
  return { title: post.titulo, description: post.resumo };
}

export default async function Post({ params }) {
  const post = acharPost((await params).slug);
  return (
    <>
      <article className="post" style={{ "--cor": post.cor }}>
        <header>
          <Link href="/blog/">Voltar ao blog</Link>
          <h1>{post.titulo}</h1>
          <p>{minutos(post)} min de leitura</p>
        </header>
        {post.texto.map((p) => <p key={p}>{p}</p>)}
      </article>
      <section>
        <h2>Leia também</h2>
        <div className="cartoes">{posts.filter((p) => p !== post).map((p) => <Cartao key={p.slug} post={p} />)}</div>
      </section>
    </>
  );
}
