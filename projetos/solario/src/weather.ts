export type City = { name: string; state: string; lat: number; lon: number };
export const cities: City[] = [
  { name: "Belo Horizonte", state: "Minas Gerais", lat: -19.92, lon: -43.94 },
  { name: "Santa Luzia", state: "Minas Gerais", lat: -19.77, lon: -43.85 },
  { name: "São Paulo", state: "São Paulo", lat: -23.55, lon: -46.64 },
  { name: "Rio de Janeiro", state: "Rio de Janeiro", lat: -22.91, lon: -43.21 },
  { name: "Brasília", state: "Distrito Federal", lat: -15.78, lon: -47.93 },
  { name: "Petrolina", state: "Pernambuco", lat: -9.39, lon: -40.5 },
  { name: "Fortaleza", state: "Ceará", lat: -3.72, lon: -38.54 },
  { name: "Manaus", state: "Amazonas", lat: -3.12, lon: -60.02 },
  { name: "Curitiba", state: "Paraná", lat: -25.43, lon: -49.27 },
  { name: "Porto Alegre", state: "Rio Grande do Sul", lat: -30.03, lon: -51.23 },
];

/** Uma leitura por hora, no horário local da cidade (texto ISO sem fuso). */
export type Reading = { time: string; temperature: number; humidity: number; wind: number; rain: number; rainChance: number; radiation: number };
export type Day = { date: string; sunrise: string; sunset: string; max: number; min: number; rain: number; code: number; /** kWh/m² no dia. */ sun: number };
export type Weather = { now: string; code: number; day: boolean; temperature: number; humidity: number; wind: number; hours: Reading[]; days: Day[]; sample: boolean };

type Api = {
  current: { time: string; temperature_2m: number; relative_humidity_2m: number; wind_speed_10m: number; weather_code: number; is_day: number };
  hourly: { time: string[] } & Record<"temperature_2m" | "relative_humidity_2m" | "wind_speed_10m" | "precipitation" | "precipitation_probability" | "shortwave_radiation", (number | null)[]>;
  daily: { time: string[]; sunrise: string[]; sunset: string[] } & Record<"temperature_2m_max" | "temperature_2m_min" | "precipitation_sum" | "weather_code" | "shortwave_radiation_sum", (number | null)[]>;
};

const CACHE = 15 * 60_000;
const url = (c: City) =>
  `https://api.open-meteo.com/v1/forecast?${new URLSearchParams({
    latitude: String(c.lat),
    longitude: String(c.lon),
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day",
    hourly: "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,precipitation_probability,shortwave_radiation",
    daily: "temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,shortwave_radiation_sum,sunrise,sunset",
    past_days: "2",
    forecast_days: "7",
    timezone: "auto",
  })}`;

const parse = ({ current: c, hourly: h, daily: d }: Api): Weather => ({
  now: c.time, code: c.weather_code, day: c.is_day === 1, temperature: c.temperature_2m, humidity: c.relative_humidity_2m, wind: c.wind_speed_10m, sample: false,
  hours: h.time.map((time, i) => ({
    time, temperature: h.temperature_2m[i] ?? 0, humidity: h.relative_humidity_2m[i] ?? 0, wind: h.wind_speed_10m[i] ?? 0,
    rain: h.precipitation[i] ?? 0, rainChance: h.precipitation_probability[i] ?? 0, radiation: h.shortwave_radiation[i] ?? 0,
  })),
  days: d.time.map((date, i) => ({
    date, sunrise: d.sunrise[i], sunset: d.sunset[i], max: d.temperature_2m_max[i] ?? 0, min: d.temperature_2m_min[i] ?? 0,
    // A API responde em MJ/m²; 3,6 MJ são 1 kWh.
    rain: d.precipitation_sum[i] ?? 0, code: d.weather_code[i] ?? 0, sun: (d.shortwave_radiation_sum[i] ?? 0) / 3.6,
  })),
});

export async function load(city: City, signal: AbortSignal): Promise<Weather> {
  const key = `solario:${city.lat},${city.lon}`;
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null") as { at: number; data: Weather } | null;
    if (saved && Date.now() - saved.at < CACHE) return saved.data;
  } catch {
    // Guardar é só uma economia de chamadas: sem isso, consulta de novo.
  }
  const response = await fetch(url(city), { signal });
  if (!response.ok) throw new Error(String(response.status));
  const data = parse((await response.json()) as Api);
  try {
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Sem armazenamento, segue sem guardar.
  }
  return data;
}

export async function findCities(name: string, signal: AbortSignal): Promise<City[]> {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${new URLSearchParams({ name, count: "6", language: "pt", format: "json" })}`, { signal });
  if (!response.ok) throw new Error(String(response.status));
  const { results = [] } = (await response.json()) as { results?: { name: string; admin1?: string; country?: string; latitude: number; longitude: number }[] };
  return results.map((r) => ({ name: r.name, state: [r.admin1, r.country === "Brasil" ? "" : r.country].filter(Boolean).join(", "), lat: r.latitude, lon: r.longitude }));
}

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** Números inventados, para a tela continuar útil quando o Open-Meteo não responde. */
export function sampleWeather(): Weather {
  const now = new Date();
  const clouds = [0.75, 0.55, 0.85, 0.95, 0.6, 0.35, 0.7, 0.9, 0.8];
  const hours: Reading[] = [];
  const days = clouds.map<Day>((clear, d) => {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2 + d);
    let sun = 0;
    for (let h = 0; h < 24; h++) {
      const light = Math.max(0, Math.sin(((h - 6) / 12.5) * Math.PI)) * Number(h > 6 && h < 19);
      const radiation = Math.round(1000 * clear * light);
      sun += radiation / 1000;
      const rain = clear < 0.6 && h > 14 && h < 19 ? Math.round((0.7 - clear) * 80) / 10 : 0;
      hours.push({
        time: iso(new Date(at.getFullYear(), at.getMonth(), at.getDate(), h)), radiation, rain, rainChance: Math.round((1 - clear) * 90),
        temperature: Math.round((19 + 9 * clear * Math.max(0, Math.sin(((h - 7) / 15) * Math.PI))) * 10) / 10,
        humidity: Math.round(88 - 38 * light * clear), wind: Math.round((5 + 9 * light + (d % 3)) * 10) / 10,
      });
    }
    const own = hours.slice(-24);
    const date = iso(at).slice(0, 10);
    return { date, sunrise: `${date}T06:05`, sunset: `${date}T18:30`, sun, code: clear > 0.85 ? 0 : clear > 0.65 ? 2 : clear > 0.5 ? 3 : 61, rain: own.reduce((n, r) => n + r.rain, 0), max: Math.max(...own.map((r) => r.temperature)), min: Math.min(...own.map((r) => r.temperature)) };
  });
  const current = hours[48 + now.getHours()];
  return { now: iso(now), code: days[2].code, day: now.getHours() > 6 && now.getHours() < 19, temperature: current.temperature, humidity: current.humidity, wind: current.wind, hours, days, sample: true };
}

/** Códigos de tempo da OMM, agrupados. */
export function sky(code: number) {
  if (code === 0) return "Céu limpo";
  if (code <= 2) return "Poucas nuvens";
  if (code === 3) return "Nublado";
  if (code <= 48) return "Neblina";
  if (code <= 57) return "Garoa";
  if (code <= 67 || (code >= 80 && code <= 82)) return "Chuva";
  if (code <= 77 || code === 85 || code === 86) return "Neve";
  return "Temporal";
}

/** Perdas com calor, inversor, cabos e sujeira: usinas costumam aproveitar perto de 75%. */
export const YIELD = 0.75;
/** Consumo mensal usado para comparar com casas. */
export const HOME = 160;
export const energy = (sun: number, size: number) => sun * size * YIELD;

export const number = (n: number, digits = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: digits, minimumFractionDigits: digits });
export const hourOf = (time: string) => `${Number(time.slice(11, 13))}h`;
export const clock = (time: string) => time.slice(11, 16);
export const weekday = (date: string, style: "short" | "long" = "long") => new Date(`${date}T12:00`).toLocaleDateString("pt-BR", { weekday: style }).replace(".", "");
export const dayMonth = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;

export type Tip = { title: string; text: string };
/** Recomendações por regras simples sobre as leituras. */
export function tips(w: Weather, size: number): Tip[] {
  const list: Tip[] = [];
  const today = w.days[2];
  const tomorrow = w.days[3];
  const own = w.hours.filter((h) => h.time.startsWith(today.date));
  const peak = Math.max(...own.map((h) => h.radiation));
  const strong = own.filter((h) => h.radiation >= peak * 0.8 && h.radiation > 0);
  if (strong.length) {
    // O valor de cada hora é a média da hora anterior.
    const from = Math.max(0, Number(strong[0].time.slice(11, 13)) - 1);
    list.push({ title: `Sol mais forte das ${from}h às ${hourOf(strong[strong.length - 1].time)}`, text: "É a melhor janela para ligar bombas, ar-condicionado e carregadores com a energia da própria usina." });
  }
  const change = today.sun ? tomorrow.sun / today.sun - 1 : 0;
  list.push(
    Math.abs(change) < 0.08
      ? { title: "Amanhã deve render parecido", text: `A estimativa é de ${number(energy(tomorrow.sun, size))} kWh, perto da de hoje.` }
      : { title: `Amanhã deve render ${number(Math.abs(change) * 100)}% ${change > 0 ? "a mais" : "a menos"}`, text: `A estimativa passa de ${number(energy(today.sun, size))} para ${number(energy(tomorrow.sun, size))} kWh.` },
  );
  const next = w.days.slice(3);
  const wet = next.find((d) => d.rain >= 5);
  const wetPast = w.days.slice(0, 3).some((d) => d.rain >= 5);
  if (wet) list.push({ title: `Chuva boa para lavar as placas ${weekday(wet.date).startsWith("s") && !weekday(wet.date).startsWith("sá") ? "na" : ["sábado", "domingo"].includes(weekday(wet.date)) ? "no" : "na"} ${weekday(wet.date)}`, text: `São esperados ${number(wet.rain)} mm. Vale adiar a limpeza manual para depois dela.` });
  else if (!wetPast) list.push({ title: "Semana sem chuva para lavar as placas", text: "A poeira acumulada reduz a geração. É um bom momento para programar a limpeza." });
  if (today.max >= 30) list.push({ title: "Calor acima do ideal para as placas", text: `A máxima é de ${number(today.max)} °C. Placas quentes rendem menos, mesmo com sol forte.` });
  const gust = Math.max(...own.map((h) => h.wind));
  if (gust >= 30) list.push({ title: "Vento forte hoje", text: `Pode chegar a ${number(gust)} km/h. Evite trabalho em telhado e confira as fixações.` });
  return list.slice(0, 4);
}
