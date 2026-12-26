import { MapPin } from "lucide-react";
import { foto, type Barbearia } from "./dados";

/** Mapa ilustrativo: os endereços são fictícios, então não há ponto real para mostrar. */
export function Mapa({ barbearia: b }: { barbearia: Barbearia }) {
  return (
    <div className="mapa">
      <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="200" fill="#20232b" />
        <path d="M232 0h128v62H250zM0 128h86l10 72H0z" fill="#22362f" />
        <path d="M-10 172Q90 128 170 158T370 128" stroke="#27405a" strokeWidth="24" fill="none" />
        <g stroke="#3a3e4a" fill="none">
          <path d="M-10 58 370 88M112-10l26 220M250-10l-18 220" strokeWidth="13" />
          <path d="M-10 18l380 26M40-10l18 220M184-10l4 220M312-10l-6 220M-10 104l380 16" strokeWidth="5" />
        </g>
      </svg>
      <MapPin className="pino" size={34} aria-hidden="true" />
      <div>
        <img src={foto(b.id)} alt="" />
        <p>
          <strong>{b.nome}</strong>
          {b.endereco}
        </p>
      </div>
    </div>
  );
}
