import { useEffect, useRef, type ReactNode } from "react";
import { Dialogo } from "../estilo";

/** Janela nativa: Esc fecha e o foco fica preso dentro dela. */
export function Modal({ titulo, aoFechar, children }: { titulo: string; aoFechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const janela = ref.current;
    if (janela && !janela.open) janela.showModal();
  }, []);
  return (
    <Dialogo ref={ref} onClose={aoFechar} aria-label={titulo}>
      <h2>{titulo}</h2>
      {children}
    </Dialogo>
  );
}
