"use client";

import { useState } from "react";
import { dashboard } from "@/content/site";
import { spent } from "@/lib/books";
import { compactMoney, money, niceTicks } from "@/lib/finance";

const { months, labels } = dashboard;
const ticks = niceTicks(0, Math.max(...months.flatMap((m) => [m.income, spent(m)])), 3);
const top = ticks[ticks.length - 1];

export function MonthBars({
  selected,
  onSelect,
  height = "h-60",
}: {
  selected: number;
  onSelect: (i: number) => void;
  height?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className={`flex ${height}`}>
      <div className="relative mb-9 w-12 shrink-0 text-sm text-moss tabular-nums" aria-hidden="true">
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute right-3 translate-y-1/2"
            style={{ bottom: `${(t / top) * 100}%` }}
          >
            {compactMoney(t)}
          </span>
        ))}
      </div>
      <div className="relative flex flex-1">
        <div className="absolute inset-x-0 top-0 bottom-9" aria-hidden="true">
          {ticks.map((t) => (
            <span
              key={t}
              className={`absolute inset-x-0 border-t ${t === 0 ? "border-green" : "border-rule"}`}
              style={{ bottom: `${(t / top) * 100}%` }}
            />
          ))}
        </div>
        {months.map((m, i) => (
          <button
            key={m.key}
            type="button"
            onClick={() => onSelect(i)}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            aria-pressed={i === selected}
            aria-label={`${m.short}: income ${money(m.income)}, expenses ${money(spent(m))}`}
            className="group relative flex flex-1 flex-col"
          >
            <span
              className={`flex w-full flex-1 items-end justify-center gap-0.5 rounded-t-lg transition-colors ${i === selected ? "bg-green/10" : i === hover ? "bg-green/5" : ""}`}
            >
              <span
                className="w-[30%] max-w-6 rounded-t-[4px] bg-bar-income"
                style={{ height: `${(m.income / top) * 100}%` }}
              />
              <span
                className="w-[30%] max-w-6 rounded-t-[4px] bg-bar-expense"
                style={{ height: `${(spent(m) / top) * 100}%` }}
              />
            </span>
            <span className={`h-9 pt-2 text-sm ${i === selected ? "font-semibold" : "text-moss"}`}>
              {m.short}
            </span>
            {hover === i && (
              <span
                className={`pointer-events-none absolute -top-4 z-10 rounded-lg bg-ink px-3 py-2 text-left text-sm whitespace-nowrap text-white ${i > 2 ? "right-1/2" : "left-1/2"}`}
              >
                <span className="flex items-center gap-2">
                  <span className="h-0.5 w-3 bg-bar-income" />
                  <b className="font-medium tabular-nums">{money(m.income)}</b> {labels.income}
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-0.5 w-3 bg-bar-expense" />
                  <b className="font-medium tabular-nums">{money(spent(m))}</b> {labels.expenses}
                </span>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MonthLegend() {
  return (
    <ul className="flex gap-5">
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-[3px] bg-bar-income" /> {labels.income}
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-[3px] bg-bar-expense" /> {labels.expenses}
      </li>
    </ul>
  );
}

export function MonthTable() {
  return (
    <details className="mt-3">
      <summary className="inline-block py-2 underline underline-offset-4">{labels.table}</summary>
      <table className="mt-2 w-full tabular-nums">
        <thead>
          <tr className="border-b border-green">
            <th className="py-2 text-left font-medium">{labels.month}</th>
            <th className="py-2 text-right font-medium">{labels.income}</th>
            <th className="py-2 text-right font-medium">{labels.expenses}</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => (
            <tr key={m.key} className="border-b border-rule">
              <td className="py-1.5">{m.name}</td>
              <td className="py-1.5 text-right">{money(m.income)}</td>
              <td className="py-1.5 text-right">{money(spent(m))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
