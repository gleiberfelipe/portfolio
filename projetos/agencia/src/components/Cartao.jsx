import Link from "next/link";
import { minutos } from "@/lib/posts";

export function Cartao({ post }) {
  return (
    <article className="cartao" style={{ "--cor": post.cor }}>
      <h3><Link href={`/blog/${post.slug}/`}>{post.titulo}</Link></h3>
      <p>{post.resumo}</p>
      <small>{minutos(post)} min de leitura</small>
    </article>
  );
}
