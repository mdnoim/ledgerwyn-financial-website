"use client";

import { useState } from "react";
import { demo } from "@/content/site";
import { planCash } from "@/lib/books";
import { money } from "@/lib/finance";
import { BalanceChart } from "../BalanceChart";
import { Tag } from "../ui";

const copy = demo.plan;

export function PlanView() {
  const [active, setActive] = useState<string[]>([]);
  const [buffer, setBuffer] = useState(copy.buffer.initial);
  const { balances, runsOut } = planCash(copy.scenarios.filter((s) => active.includes(s.id)));
  const end = balances.length - 1;
  const low = Math.min(...balances);
  const lowName = copy.pointNames[balances.indexOf(low)];
  const under = balances.filter((b) => b < buffer).length;

  const verdict =
    low < 0
      ? `Cash runs out by ${copy.pointNames[Math.ceil(runsOut ?? 0)]}. You would need at least ${money(-low)} more to get through.`
      : under > 0
        ? `Cash stays above zero, but drops below your buffer at ${under} ${under === 1 ? "point" : "points"} in the year.`
        : "Cash stays above your safety buffer all year.";

  return (
    <>
      <p className="max-w-2xl text-lg leading-relaxed text-moss">{copy.intro}</p>
      <div className="mt-8 grid gap-4 xl:grid-cols-[1fr_1.9fr]">
        <div className="flex flex-col gap-4">
          <fieldset className="rounded-card bg-paper p-5 sm:p-7">
            <legend className="sr-only">{copy.whatIf}</legend>
            <p aria-hidden="true" className="pb-3 text-lg font-medium">
              {copy.whatIf}
            </p>
            {copy.scenarios.map((s) => {
              const on = active.includes(s.id);
              return (
                <label
                  key={s.id}
                  className="flex cursor-pointer items-center justify-between gap-4 border-t border-rule py-3"
                >
                  <span>
                    <span className="block text-lg">{s.label}</span>
                    <span className="block text-moss">{s.note}</span>
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={on}
                    onChange={() => setActive((a) => (on ? a.filter((id) => id !== s.id) : [...a, s.id]))}
                    className="relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full border border-field bg-white transition-colors before:absolute before:top-1/2 before:left-1 before:size-[18px] before:-translate-y-1/2 before:rounded-full before:bg-field before:transition-transform checked:border-green checked:bg-green checked:before:translate-x-5 checked:before:bg-white"
                  />
                </label>
              );
            })}
            <div className="border-t border-rule pt-4">
              <div className="flex justify-between gap-4 text-lg">
                <label htmlFor="buffer">{copy.buffer.label}</label>
                <output htmlFor="buffer" className="tabular-nums">
                  {money(buffer)}
                </output>
              </div>
              <input
                id="buffer"
                type="range"
                min={0}
                max={copy.buffer.max}
                step={copy.buffer.step}
                value={buffer}
                aria-valuetext={money(buffer)}
                onChange={(e) => setBuffer(Number(e.target.value))}
                className="slider mt-2"
                style={{ "--fill": `${(buffer / copy.buffer.max) * 100}%` } as React.CSSProperties}
              />
            </div>
          </fieldset>
          <div
            className="flex flex-1 flex-col rounded-card bg-lime p-5 sm:p-7"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-medium">{copy.end}</h2>
              <Tag>{copy.estimate}</Tag>
            </div>
            <p className="mt-3 text-[2.75rem] leading-none tracking-[-0.045em]">{money(balances[end])}</p>
            <p className="mt-4 min-h-12">{verdict}</p>
          </div>
        </div>

        <div className="flex flex-col rounded-card border border-rule p-4 sm:p-7">
          <div className="flex-1 [&>figure]:h-full">
            <BalanceChart
              title={copy.chart}
              tableLabel={copy.table}
              balances={balances}
              runway={runsOut}
              runwayLabel={copy.marker}
              names={copy.pointNames}
              reference={buffer > 0 ? { label: copy.buffer.label, value: buffer } : undefined}
            />
          </div>
          <dl className="mt-5 grid grid-cols-2 border-t border-green pt-4">
            <div>
              <dt className="text-moss">{copy.startLabel}</dt>
              <dd className="mt-1 text-xl tabular-nums">{money(balances[0])}</dd>
            </div>
            <div className="border-l border-rule pl-5">
              <dt className="text-moss">
                {copy.lowest}, {lowName}
              </dt>
              <dd className="mt-1 text-xl tabular-nums">{money(low)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
