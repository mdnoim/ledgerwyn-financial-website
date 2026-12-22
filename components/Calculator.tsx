"use client";

import { useId, useState } from "react";
import { calculator as copy } from "@/content/site";
import { formatRunway, money, project } from "@/lib/finance";
import { BalanceChart } from "./BalanceChart";
import { Tag } from "./ui";

type Key = keyof typeof copy.fields;
const keys = Object.keys(copy.fields) as Key[];

function MoneyField({
  field,
  value,
  onChange,
}: {
  field: Key;
  value: number;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const { label, max, step } = copy.fields[field];
  return (
    <div className="border-t border-white/20 pt-5 pb-4">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-lg">
          {label}
        </label>
        <div className="flex items-center rounded-xl border border-white bg-white px-3 text-ink focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-lime">
          <span aria-hidden="true" className="text-moss">
            $
          </span>
          <input
            id={id}
            inputMode="numeric"
            autoComplete="off"
            value={value.toLocaleString("en-US")}
            onChange={(e) => {
              const typed = Number(e.target.value.replace(/\D/g, ""));
              onChange(Math.min(typed, copy.maxTyped));
            }}
            className="h-11 w-28 bg-transparent text-right text-lg tabular-nums outline-none"
          />
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        aria-valuetext={money(value)}
        min={0}
        max={max}
        step={step}
        value={Math.min(value, max)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider mt-3"
        style={{ "--fill": `${(Math.min(value, max) / max) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}

export function Calculator() {
  const [values, setValues] = useState<Record<Key, number>>({
    income: copy.fields.income.initial,
    costs: copy.fields.costs.initial,
    savings: copy.fields.savings.initial,
  });
  const { balances, monthlyChange, runway } = project(values.income, values.costs, values.savings);
  const empty = values.income === 0 && values.costs === 0;
  const result = runway === null ? null : formatRunway(runway);

  const headline = empty ? "Add your numbers" : result ? `${result.value} ${result.unit}` : "Cash positive";
  const explanation = empty
    ? "Enter your monthly income and costs to see an estimate."
    : runway === null
      ? monthlyChange === 0
        ? "Income and costs are equal, so your savings stay the same."
        : `You add about ${money(monthlyChange)} each month, so savings don’t run out at this pace.`
      : values.savings === 0
        ? `You are short ${money(-monthlyChange)} each month and have no savings to cover it.`
        : `You spend ${money(-monthlyChange)} more than you earn each month.`;

  return (
    <section id="calculator" className="px-2 md:px-4">
      <div className="mx-auto max-w-[100rem] on-dark rounded-panel bg-green py-16 text-white md:py-24">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display lg:col-span-7">{copy.heading}</h2>
            <p className="max-w-md text-lg leading-relaxed text-mist lg:col-span-5">{copy.body}</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col lg:col-span-4">
              {keys.map((key) => (
                <MoneyField
                  key={key}
                  field={key}
                  value={values[key]}
                  onChange={(n) => setValues((v) => ({ ...v, [key]: n }))}
                />
              ))}
              <div
                className="mt-auto rounded-card bg-lime p-6 text-ink"
                aria-live="polite"
                aria-atomic="true"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{copy.runwayLabel}</h3>
                  <Tag>{copy.estimate}</Tag>
                </div>
                <p className="mt-4 text-[2.75rem] leading-none tracking-[-0.045em]">{headline}</p>
                <p className="mt-3 min-h-12 leading-normal">{explanation}</p>
              </div>
            </div>
            <div className="on-light rounded-card bg-white p-4 text-ink sm:p-7 lg:col-span-8">
              <BalanceChart
                title={copy.chartTitle}
                tableLabel={copy.tableLabel}
                balances={balances}
                runway={runway}
                runwayLabel={copy.runwayMarker}
              />
            </div>
          </div>
          <p className="mt-6 text-mist lg:text-right">{copy.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
