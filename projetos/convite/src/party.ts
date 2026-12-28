/** Festa, bar e convidados inventados. */
export type Guest = { id: string; name: string; extra: number; song: string; at: number };

const DAY = 86_400_000;
/** Sempre um sábado entre duas e três semanas à frente, para o convite não vencer. */
export function partyDate(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 14, 19);
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
  return d;
}
export const daysUntil = (date: Date, now = new Date()) => Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / DAY);

const seeds: [string, number, string][] = [
  ["Lia Prado", 1, "Alguma da Rita Lee"],
  ["Caio Teles", 0, ""],
  ["Duda Moura", 2, "Qualquer samba antigo"],
  ["Rafa Esteves", 0, "Forró no fim da noite"],
  ["Júlia Barros", 1, ""],
  ["Tom Nunes", 0, "Funk das antigas"],
  ["Bia Guedes", 1, ""],
  ["Edu Vaz", 0, ""],
  ["Nina Castro", 0, "Uma lenta, só uma"],
];
export const sampleGuests = (now = Date.now()): Guest[] => seeds.map(([name, extra, song], i) => ({ id: `convidado-${i}`, name, extra, song, at: now - (i + 1) * 0.61 * DAY }));

export const menu = [
  { title: "Petiscos", items: [["Torresmo de rolo", "Com limão e geleia de pimenta", 38], ["Pastel de angu", "Seis unidades, queijo ou carne", 32], ["Batata da casa", "Com alho frito e cheiro-verde", 29], ["Dadinho de tapioca", "Com melaço apimentado", 31]] },
  { title: "Sanduíches", items: [["Pernil na chapa", "Pão francês, queijo e cebola roxa", 34], ["Vaga-lume", "Hambúrguer de 160 g, queijo e picles", 39], ["Cogumelo tostado", "Sem carne, com maionese verde", 36]] },
  { title: "Bebidas", items: [["Chope", "300 ml", 12], ["Caipirinha", "Limão, maracujá ou caju", 24], ["Mate com limão", "Sem álcool, 400 ml", 11], ["Soda de hibisco", "Sem álcool, feita na casa", 16]] },
] as const;

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, "");
export function calendarFile(date: Date) {
  const end = new Date(+date + 5 * 3_600_000);
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Convite neon//PT-BR", "BEGIN:VEVENT",
    `UID:nando-30-${stamp(date)}@convite.example`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(date)}`, `DTEND:${stamp(end)}`,
    "SUMMARY:Nando faz 30", "LOCATION:Bar Vaga-lume (fictício)", "DESCRIPTION:Evento de exemplo do convite neon.", "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
