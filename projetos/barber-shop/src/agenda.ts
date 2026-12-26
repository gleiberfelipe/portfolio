/** Datas ficam como "2026-01-31" e horários como "09:45", sempre no fuso do visitante. */
export type Reserva = { id: string; barbearia: string; servico: string; dia: string; hora: string; pago?: boolean; nota?: number; noBanco?: boolean };

const doisDigitos = (n: number) => String(n).padStart(2, "0");

export const chaveDoDia = (d: Date) => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;
export const momento = (dia: string, hora = "00:00") => new Date(`${dia}T${hora}:00`);
export const porExtenso = (dia: string) =>
  momento(dia).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

/** Das 9h às 21h, um atendimento a cada 45 minutos. */
export const horarios = Array.from({ length: 16 }, (_, i) => {
  const minutos = 9 * 60 + i * 45;
  return `${doisDigitos(Math.floor(minutos / 60))}:${doisDigitos(minutos % 60)}`;
});

export const DIAS_ABERTOS = 60;

/** A agenda abre hoje, vai até 60 dias à frente e não funciona aos domingos. */
export function diaDisponivel(d: Date, agora = new Date()) {
  const hoje = momento(chaveDoDia(agora));
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + DIAS_ABERTOS);
  return d >= hoje && d <= limite && d.getDay() !== 0;
}

/** Sem o banco, simula as reservas de outras pessoas: o mesmo dia sempre mostra os mesmos horários ocupados. */
function ocupadoPorOutros(barbearia: string, dia: string, hora: string) {
  let n = 7;
  for (const letra of barbearia + dia + hora) n = (n * 31 + letra.charCodeAt(0)) >>> 0;
  return n % 4 === 0;
}

/** `ocupadas` são os horários que o banco informou. Sem elas, a ocupação é simulada. */
export function horariosLivres(barbearia: string, dia: string, reservas: Reserva[], ocupadas: string[] | null, agora = new Date()) {
  return horarios.filter(
    (hora) =>
      momento(dia, hora) > agora &&
      !(ocupadas ? ocupadas.includes(hora) : ocupadoPorOutros(barbearia, dia, hora)) &&
      // Também evita que a mesma pessoa marque dois lugares na mesma hora.
      !reservas.some((r) => r.dia === dia && r.hora === hora),
  );
}

export const jaPassou = (r: Reserva, agora = new Date()) => momento(r.dia, r.hora) <= agora;
