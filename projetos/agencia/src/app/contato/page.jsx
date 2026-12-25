import Image from "next/image";
import { Formulario } from "@/components/Formulario";
import contact from "@/img/contact.webp";

export const metadata = { title: "Contato" };

export default function Contato() {
  return (
    <section className="abertura contato">
      <div>
        <h1>Conte o seu projeto</h1>
        <Image src={contact} alt="" priority />
      </div>
      <Formulario />
    </section>
  );
}
