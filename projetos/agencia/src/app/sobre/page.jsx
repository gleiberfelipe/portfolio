import Image from "next/image";
import about from "@/img/about.webp";

export const metadata = { title: "Sobre" };

const etapas = [
  ["Conversa", "Entendemos o negócio, o público e o que precisa mudar."],
  ["Protótipo", "Você navega pelo site antes de ele ser programado."],
  ["Entrega", "Publicamos, medimos e ajustamos com base no uso."],
];

export default function Sobre() {
  return (
    <>
      <section className="abertura">
        <div>
          <h1>Criamos sites que as pessoas entendem</h1>
          <p>Juntamos design, texto e programação na mesma equipe. Assim, quem desenha conversa com quem constrói desde o primeiro dia.</p>
        </div>
        <Image src={about} alt="" priority />
      </section>
      <section>
        <h2>Como trabalhamos</h2>
        <ol className="etapas">{etapas.map(([nome, texto]) => <li key={nome}><h3>{nome}</h3><p>{texto}</p></li>)}</ol>
      </section>
    </>
  );
}
