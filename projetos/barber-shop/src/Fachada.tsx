import type { Barbearia } from "./dados";

/** Ilustração da fachada, desenhada com as cores de cada barbearia. */
export function Fachada({ barbearia: b }: { barbearia: Barbearia }) {
  const inicial = b.nome.replace("Barbearia ", "")[0];
  return (
    <svg className="fachada" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" fill={b.parede} />
      {[18, 36, 54, 72, 90, 108, 126, 144, 162].map((y, i) => (
        <path key={y} d={`M${i % 2 ? -20 : 0} ${y}H320`} stroke="#000" strokeOpacity=".16" strokeDasharray="38 2" />
      ))}
      <rect y="176" width="320" height="24" fill="#1b1c20" />
      <rect x="52" y="78" width="124" height="82" rx="3" fill="#ffe2a8" stroke="#1b1c20" strokeWidth="5" />
      <path d="M114 78v82" stroke="#1b1c20" strokeWidth="3" />
      {[82, 145].map((x) => (
        <g key={x} fill="#4b2f2a">
          <rect x={x - 11} y="102" width="22" height="26" rx="5" />
          <rect x={x - 16} y="124" width="32" height="9" rx="4" />
          <rect x={x - 3} y="133" width="6" height="18" />
          <rect x={x - 11} y="150" width="22" height="5" rx="2" />
        </g>
      ))}
      <rect x="196" y="78" width="56" height="98" rx="3" fill="#1b1c20" />
      <rect x="203" y="86" width="42" height="56" rx="2" fill="#ffe2a8" />
      <circle cx="243" cy="152" r="3" fill={b.toldo} />
      <g transform="translate(268 84)">
        <rect width="18" height="62" rx="4" fill="#f4f1ea" />
        <path d="M0 14 18 2v10L0 24ZM0 34l18-12v10L0 44ZM0 54l18-12v10L3 62H0Z" fill={b.toldo} />
        <rect x="-3" y="-6" width="24" height="9" rx="4" fill="#c9ccd3" />
        <rect x="-3" y="59" width="24" height="9" rx="4" fill="#c9ccd3" />
      </g>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${42 + i * 22} 50h22v26a11 11 0 0 1-22 0Z`} fill={i % 2 ? "#f4f1ea" : b.toldo} />
      ))}
      <rect x="112" y="10" width="80" height="32" rx="16" fill="#1b1c20" />
      <text x="152" y="33" textAnchor="middle" fontSize="20" fontWeight="700" fill="#f4f1ea">
        {inicial}
      </text>
    </svg>
  );
}
