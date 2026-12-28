import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { clock, dayMonth, energy, hourOf, number, sky, weekday, type Day, type Reading, type Weather } from "./weather";

const minutes = (time: string) => Number(time.slice(11, 13)) * 60 + Number(time.slice(14, 16));

/** Radiação de hoje, do nascer ao pôr do sol, com o sol na hora de agora. */
export function SunPath({ weather: w }: { weather: Weather }) {
  const today = w.days[2];
  const rise = minutes(today.sunrise);
  const set = minutes(today.sunset);
  const at = minutes(w.now);
  const W = 600;
  const base = 250;
  const x = (m: number) => 40 + ((m - rise) / (set - rise)) * (W - 80);
  const own = w.hours.filter((h) => h.time.startsWith(today.date));
  // Cada valor é a média da hora anterior, por isso vai no meio dela.
  const points = own.map((h) => ({ m: minutes(h.time) - 30, r: h.radiation })).filter((p) => p.m > rise && p.m < set);
  const top = 1000;
  const y = (r: number) => base - (Math.min(r, top) / top) * 175;
  const area = `M${x(rise)} ${base}${points.map((p) => `L${x(p.m).toFixed(1)} ${y(p.r).toFixed(1)}`).join("")}L${x(set)} ${base}Z`;
  const up = at > rise && at < set;
  const angle = Math.PI * Math.min(1, Math.max(0, (at - rise) / (set - rise)));
  const cx = x(Math.min(set, Math.max(rise, at)));
  const cy = up ? base - Math.sin(angle) * 215 : base + 14;
  const best = own.reduce((a, b) => (b.radiation > a.radiation ? b : a), own[0]);
  const arc = Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${40 + (i / 40) * (W - 80)} ${(base - Math.sin((i / 40) * Math.PI) * 215).toFixed(1)}`).join("");
  return (
    <svg className="sun" viewBox={`0 0 ${W} 290`} role="img" aria-label={`Sol nasce às ${clock(today.sunrise)} e se põe às ${clock(today.sunset)}. Pico de radiação de ${number(best.radiation)} W/m² perto das ${hourOf(best.time)}.`}>
      <clipPath id="done"><rect x="0" y="0" width={up ? cx : at >= set ? W : 0} height={base} /></clipPath>
      <path d={arc} className="arc" />
      <path d={area} className="ahead" />
      <path d={area} className="done" clipPath="url(#done)" />
      <circle cx={cx} cy={cy} r="21" className="ball" />
      <rect y={base} width={W} height="40" className="ground" />
      <text x="40" y="278">{clock(today.sunrise)}</text>
      <text x={W - 40} y="278" textAnchor="end">{clock(today.sunset)}</text>
      <text x={W / 2} y="278" textAnchor="middle">{up ? `Agora, ${clock(w.now)}` : `Pico de ${number(best.radiation)} W/m²`}</text>
    </svg>
  );
}

export function Days({ days, size }: { days: Day[]; size: number }) {
  const [active, setActive] = useState(0);
  const values = days.map((d) => energy(d.sun, size));
  const high = Math.max(...values, 1);
  const d = days[active];
  return (
    <div className="days">
      <ul>
        {days.map((x, i) => (
          <li key={x.date}>
            <button aria-pressed={i === active} aria-label={`${weekday(x.date)}, ${number(values[i])} kWh`} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
              <b>{number(values[i])}</b>
              <i style={{ height: `${(values[i] / high) * 150}px` }} />
              <span>{i ? weekday(x.date, "short") : "hoje"}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="detail" aria-live="polite"><strong>{active ? weekday(d.date) : "Hoje"}, {dayMonth(d.date)}</strong><span>{number(values[active])} kWh</span><span>{sky(d.code)}</span><span>{number(d.min)} a {number(d.max)} °C</span><span>{number(d.rain, 1)} mm de chuva</span></p>
    </div>
  );
}

const measures = {
  radiation: { label: "Radiação", unit: "W/m²", digits: 0, zero: true },
  temperature: { label: "Temperatura", unit: "°C", digits: 1, zero: false },
  humidity: { label: "Umidade", unit: "%", digits: 0, zero: false },
  wind: { label: "Vento", unit: "km/h", digits: 0, zero: true },
} as const;
type Measure = keyof typeof measures;

export function Lines({ rows }: { rows: Reading[] }) {
  const [measure, setMeasure] = useState<Measure>("radiation");
  const [active, setActive] = useState<number | null>(null);
  const [W, setW] = useState(800);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  const m = measures[measure];
  const values = rows.map((r) => r[measure]);
  const max = Math.max(...values);
  const min = m.zero ? 0 : Math.min(...values);
  const step = [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500].find((s) => (max - min) / s <= 4) ?? 500;
  const low = Math.floor(min / step) * step;
  const high = Math.max(low + step, Math.ceil(max / step) * step);
  const H = 250;
  const left = 44;
  const x = (i: number) => left + (i / Math.max(1, rows.length - 1)) * (W - left - 12);
  const y = (v: number) => 14 + (1 - (v - low) / (high - low)) * (H - 50);
  const path = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const ticks = Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) => low + i * step);
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const at = (e.clientX - e.currentTarget.getBoundingClientRect().left - left) / (W - left - 12);
    setActive(Math.min(rows.length - 1, Math.max(0, Math.round(at * (rows.length - 1)))));
  };
  const key = (e: KeyboardEvent) => {
    const by = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    if (!by) return;
    e.preventDefault();
    setActive((a) => Math.min(rows.length - 1, Math.max(0, (a ?? rows.length) + by)));
  };
  const row = active === null ? null : rows[active];
  return (
    <>
      <div className="tabs" role="group" aria-label="Medida">{(Object.keys(measures) as Measure[]).map((k) => <button key={k} aria-pressed={k === measure} onClick={() => setMeasure(k)}>{measures[k].label}</button>)}</div>
      <div className="lines" ref={box}>
        <svg width={W} height={H} tabIndex={0} role="img" aria-label={`${m.label} nas últimas ${rows.length} horas, de ${number(Math.min(...values), m.digits)} a ${number(max, m.digits)} ${m.unit}. Use as setas para percorrer.`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setActive(null)} onKeyDown={key} onBlur={() => setActive(null)}>
          {ticks.map((t) => <g key={t}><line x1={left} x2={W - 12} y1={y(t)} y2={y(t)} className="grid" /><text x={left - 8} y={y(t) + 4} textAnchor="end">{number(t, step < 1 ? 1 : 0)}</text></g>)}
          {rows.map((r, i) => { const h = Number(r.time.slice(11, 13)); return h % (W < 520 ? 12 : 6) === 0 && x(i) < W - 30 && <text key={r.time} x={x(i)} y={H - 8} textAnchor="middle">{h === 0 ? dayMonth(r.time) : `${h}h`}</text>; })}
          {m.zero && <path d={`${path}L${x(rows.length - 1)} ${y(low)}L${left} ${y(low)}Z`} className="fill" />}
          <path d={path} className="stroke" />
          {row && active !== null && <><line x1={x(active)} x2={x(active)} y1={14} y2={H - 36} className="cross" /><circle cx={x(active)} cy={y(values[active])} r="5.5" className="dot" /></>}
        </svg>
        {row && active !== null && <p className="tip" style={{ left: Math.min(W - 80, Math.max(80, x(active))) }}><b>{number(values[active], m.digits)} {m.unit}</b>{dayMonth(row.time)}, {clock(row.time)}</p>}
      </div>
    </>
  );
}
