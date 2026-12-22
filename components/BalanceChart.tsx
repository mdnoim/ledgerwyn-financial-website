"use client";

import { useId, useState } from "react";
import { compactMoney, money, niceTicks } from "@/lib/finance";

/**
 * The SVG stretches to fill its box and only draws shapes. All text is HTML
 * placed by percentage, so labels stay readable at every width.
 */
type Props = {
  title: string;
  tableLabel: string;
  balances: number[];
  /** Position, in months, where the balance first reaches zero. */
  runway: number | null;
  runwayLabel: string;
  /** Point names. Defaults to Today, Month 1, Month 2 and so on. */
  names?: string[];
  reference?: { label: string; value: number };
};

export function BalanceChart({ title, tableLabel, balances, runway, runwayLabel, names, reference }: Props) {
  const clip = useId();
  const [active, setActive] = useState<number | null>(null);
  const last = balances.length - 1;
  const ticks = niceTicks(Math.min(...balances), Math.max(...balances, reference?.value ?? 0));
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const x = (i: number) => (i / last) * 100;
  const y = (v: number) => ((hi - v) / (hi - lo)) * 100;
  const zero = y(0);
  const line = balances.map((b, i) => `${i ? "L" : "M"}${x(i)} ${y(b)}`).join("");
  const area = `${line}L100 ${zero}L0 ${zero}Z`;
  const runsOut = runway !== null && runway > 0 && runway < last;
  const name = (i: number) => names?.[i] ?? (i === 0 ? "Today" : `Month ${i}`);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left) / box.width) * last);
    setActive(Math.max(0, Math.min(last, i)));
  };
  const key = (e: React.KeyboardEvent) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    setActive((a) => Math.max(0, Math.min(last, (a ?? 0) + delta)));
  };

  return (
    <figure className="flex h-full flex-col">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="tabular-nums">
          <span className="text-moss">After 12 months </span>
          <span className="font-medium">{money(balances[last])}</span>
        </p>
      </figcaption>

      <div className="mt-8 flex min-h-72 flex-1 pb-8 lg:min-h-80">
        <div className="relative w-14 shrink-0 text-sm text-moss tabular-nums" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="absolute right-3 -translate-y-1/2" style={{ top: `${y(t)}%` }}>
              {compactMoney(t)}
            </span>
          ))}
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label={`${title}. Use left and right arrow keys to read each month.`}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={active ?? 0}
          aria-valuetext={`${name(active ?? 0)}: ${money(balances[active ?? 0])}`}
          className="relative flex-1 touch-pan-y"
          onPointerMove={move}
          onPointerDown={move}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((a) => a ?? 0)}
          onBlur={() => setActive(null)}
          onKeyDown={key}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={`${clip}-up`}>
                <rect x="-1" y="-2" width="102" height={zero + 2} />
              </clipPath>
              <clipPath id={`${clip}-down`}>
                <rect x="-1" y={zero} width="102" height={102 - zero} />
              </clipPath>
            </defs>
            {ticks.map((t) => (
              <line
                key={t}
                x1="0"
                x2="100"
                y1={y(t)}
                y2={y(t)}
                vectorEffect="non-scaling-stroke"
                className={t === 0 ? "stroke-green" : "stroke-rule"}
              />
            ))}
            {reference && (
              <line
                x1="0"
                x2="100"
                y1={y(reference.value)}
                y2={y(reference.value)}
                strokeWidth="1.5"
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
                className="stroke-moss"
              />
            )}
            {(["up", "down"] as const).map((side) => (
              <g
                key={side}
                clipPath={`url(#${clip}-${side})`}
                className={side === "up" ? "text-income" : "text-expense"}
              >
                <path d={area} fill="currentColor" fillOpacity="0.1" />
                <path
                  d={line}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            ))}
          </svg>

          {reference && (
            <span
              className="pointer-events-none absolute right-0 bg-white/85 px-1 text-sm text-moss"
              style={{ top: `calc(${y(reference.value)}% + 3px)` }}
            >
              {reference.label} {money(reference.value)}
            </span>
          )}

          {runsOut && (
            <div className="pointer-events-none absolute" style={{ left: `${x(runway)}%`, top: `${zero}%` }}>
              <span className="absolute size-3 -translate-1/2 rounded-full border-2 border-white bg-ink" />
              <span
                className={`absolute text-sm font-medium whitespace-nowrap ${runway > last * 0.45 ? "top-2.5 right-0" : "bottom-2.5 left-1"}`}
              >
                {runwayLabel}
              </span>
            </div>
          )}

          {active !== null && (
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-ink/40"
              style={{ left: `${x(active)}%` }}
            >
              <span
                className="absolute size-3 -translate-1/2 rounded-full border-2 border-white bg-ink"
                style={{ top: `${y(balances[active])}%` }}
              />
              <div
                className={`absolute -top-5 rounded-lg bg-ink px-3 py-2 whitespace-nowrap text-white ${active > last / 2 ? "right-2" : "left-2"}`}
              >
                <p className="font-medium tabular-nums">{money(balances[active])}</p>
                <p className="text-sm text-mist">{name(active)}</p>
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 top-full pt-3 text-sm text-moss" aria-hidden="true">
            {balances.map((_, i) =>
              i % 3 === 0 ? (
                <span
                  key={i}
                  className={`absolute whitespace-nowrap ${i === last ? "-translate-x-full" : i ? "-translate-x-1/2" : ""}`}
                  style={{ left: `${x(i)}%` }}
                >
                  {names ? (
                    name(i)
                  ) : (
                    <>
                      {/* Narrow screens show the unit once, on the last label */}
                      {i > 0 && <span className="max-sm:hidden">Month </span>}
                      {i || "Today"}
                      {i === last && <span className="sm:hidden"> mo</span>}
                    </>
                  )}
                </span>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <details className="mt-3">
        <summary className="inline-block py-2 underline underline-offset-4">{tableLabel}</summary>
        <table className="mt-2 w-full tabular-nums">
          <thead>
            <tr className="border-b border-green text-left">
              <th className="py-2 font-medium">Month</th>
              <th className="py-2 text-right font-medium">Balance</th>
            </tr>
          </thead>
          <tbody>
            {balances.map((b, i) => (
              <tr key={i} className="border-b border-rule">
                <td className="py-1.5">{name(i)}</td>
                <td className="py-1.5 text-right">{money(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
