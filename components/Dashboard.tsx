"use client";

import Link from "next/link";
import { useState } from "react";
import { dashboard as copy, type DashboardMonth } from "@/content/site";
import { spent } from "@/lib/books";
import { money } from "@/lib/finance";
import { Figure } from "./Figure";
import { MonthBars, MonthLegend, MonthTable } from "./MonthBars";
import { MonthSwitch } from "./MonthSwitch";
import { invoiceStatusClass, buttonClass, quietButtonClass, Tag } from "./ui";

const { months, labels } = copy;

export function Dashboard() {
  const [index, setIndex] = useState(months.length - 1);
  const month = months[index];
  const before = months[index - 1] as DashboardMonth | undefined;
  const expenses = spent(month);

  return (
    <section id="dashboard" className="shell py-20 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="max-w-2xl">
          <h2 className="display">{copy.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-moss">{copy.body}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard#assistant" className={buttonClass}>
            {copy.askLabel}
          </Link>{" "}
          <Link href="/dashboard" className={quietButtonClass}>
            {copy.openLabel}
          </Link>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-panel border border-green md:mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-green bg-mint px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <p className="font-medium">{copy.business}</p>
            <Tag className="bg-white">{copy.tag}</Tag>
          </div>
          <MonthSwitch index={index} onSelect={setIndex} />
        </div>

        <div className="px-4 py-4 sm:px-8 sm:py-9">
          <p className="sr-only" aria-live="polite">
            {`${month.name}: income ${money(month.income)}, expenses ${money(expenses)}, net ${money(month.income - expenses)}.`}
          </p>
          <dl className="sm:grid sm:grid-cols-3">
            <Figure label={labels.income} value={month.income} previous={before?.income} />
            <Figure label={labels.expenses} value={expenses} previous={before && spent(before)} />
            <Figure
              label={labels.net}
              value={month.income - expenses}
              previous={before && before.income - spent(before)}
              total
            />
          </dl>
        </div>

        <div className="grid border-t border-rule lg:grid-cols-[1.5fr_1fr]">
          <div className="border-rule px-4 py-7 sm:px-8 lg:border-r">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-lg font-medium">{labels.chart}</h3>
              <MonthLegend />
            </div>
            <MonthBars selected={index} onSelect={setIndex} />
            <MonthTable />
          </div>
          <div className="px-4 py-7 max-lg:border-t max-lg:border-rule sm:px-8">
            <h3 className="text-lg font-medium">{labels.breakdown}</h3>
            <dl className="mt-4">
              {Object.entries(month.expenses).map(([label, amount]) => (
                <div key={label} className="flex justify-between gap-4 border-t border-rule py-2.5">
                  <dt>{label}</dt>
                  <dd className="tabular-nums">{money(amount)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 border-t border-green py-3 font-medium">
                <dt>{labels.expenses}</dt>
                <dd className="total-line tabular-nums">{money(expenses)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="grid border-t border-rule lg:grid-cols-[1.5fr_1fr]">
          <div className="border-rule px-4 py-7 sm:px-8 lg:border-r">
            <h3 className="text-lg font-medium">{labels.invoices}</h3>
            <ul className="mt-4">
              {month.invoices.map((inv) => (
                <li
                  key={inv.id}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-rule py-3 sm:grid-cols-[4rem_1fr_5.5rem_6rem]"
                >
                  <span className="text-moss tabular-nums max-sm:order-3 max-sm:text-sm">{inv.id}</span>
                  <span className="max-sm:order-1">{inv.label}</span>
                  <span
                    className={`max-sm:order-4 max-sm:text-right max-sm:text-sm ${invoiceStatusClass[inv.status]}`}
                  >
                    {inv.status}
                  </span>
                  <span className="text-right tabular-nums max-sm:order-2">{money(inv.amount)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark bg-green px-4 py-7 text-white sm:px-8">
            <h3 className="text-lg font-medium">{labels.summary}</h3>
            <p key={month.key} className="fade mt-4 text-lg leading-relaxed">
              {month.summary}
            </p>
            <p className="mt-5 text-sm text-mist">{labels.summaryNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
