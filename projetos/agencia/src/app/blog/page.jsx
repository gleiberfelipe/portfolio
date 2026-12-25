import { Cartao } from "@/components/Cartao";
import { posts } from "@/lib/posts";

export const metadata = { title: "Blog" };

export default function Blog() {
  return (
    <section>
      <h1>Blog</h1>
      <div className="cartoes">{posts.map((p) => <Cartao key={p.slug} post={p} />)}</div>
    </section>
  );
}
