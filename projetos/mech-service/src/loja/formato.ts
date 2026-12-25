/** Valores são guardados em centavos para não acumular erro de arredondamento. */
export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const dia = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");
