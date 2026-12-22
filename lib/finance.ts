export type Projection = {
  /** Balance today (index 0) and after each of the next 12 months. */
  balances: number[];
  monthlyChange: number;
  /** Months until savings reach zero, or null when costs do not exceed income. */
  runway: number | null;
};

export function project(income: number, costs: number, savings: number, months = 12): Projection {
  const monthlyChange = income - costs;
  return {
    balances: Array.from({ length: months + 1 }, (_, i) => savings + monthlyChange * i),
    monthlyChange,
    runway: monthlyChange < 0 ? savings / -monthlyChange : null,
  };
}

/** Rounds down, so the estimate never promises more time than there is. */
export function formatRunway(runway: number): { value: string; unit: string } {
  if (runway >= 120) return { value: "10+", unit: "years" };
  const value = runway >= 24 ? Math.floor(runway) : Math.floor(runway * 10 + 1e-9) / 10;
  return { value: String(value), unit: value === 1 ? "month" : "months" };
}

/** Clean axis ticks that always include zero. */
export function niceTicks(min: number, max: number, target = 4): number[] {
  const lo = Math.min(0, min);
  const hi = Math.max(0, max);
  const span = hi - lo || 1000;
  const raw = span / target;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * power >= raw) ?? 10) * power;
  const start = Math.floor(lo / step);
  const end = Math.max(Math.ceil(hi / step), start + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => (start + i) * step);
}

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const short = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

const sign = (n: number) => (Math.round(n) < 0 ? "\u2212" : "");
export const money = (n: number) => `${sign(n)}$${whole.format(Math.abs(n))}`;
export const signedMoney = (n: number) => (n > 0 ? `+${money(n)}` : money(n));
export const compactMoney = (n: number) => `${sign(n)}$${short.format(Math.abs(n))}`;
