import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Painel sobre a página. O <dialog> nativo já cuida do foco e da tecla Esc. */
export function Janela({ titulo, fechar, children }: { titulo: string; fechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialogo = ref.current!;
    dialogo.showModal();
    return () => dialogo.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onMouseDown={(e) => e.target === ref.current && fechar()}
    >
      <div className="janela">
        <header>
          <h2>{titulo}</h2>
          <button className="icone" onClick={fechar} aria-label="Fechar">
            <X size={18} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
