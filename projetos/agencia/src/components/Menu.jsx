"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const paginas = [
  ["/", "Início"],
  ["/sobre/", "Sobre"],
  ["/blog/", "Blog"],
  ["/contato/", "Contato"],
];

export function Menu() {
  const atual = usePathname();
  const [aberto, setAberto] = useState(false);
  const ativa = (caminho) => (caminho === "/" ? atual === "/" : atual.startsWith(caminho.slice(0, -1)));

  return (
    <header className="topo">
      <Link href="/" className="marca">Agência Ideia</Link>
      <button type="button" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
        {aberto ? "Fechar" : "Menu"}
      </button>
      <nav id="menu" className={aberto ? "aberto" : undefined}>
        {paginas.map(([caminho, nome]) => (
          <Link key={caminho} href={caminho} aria-current={ativa(caminho) ? "page" : undefined} onClick={() => setAberto(false)}>
            {nome}
          </Link>
        ))}
      </nav>
    </header>
  );
}
