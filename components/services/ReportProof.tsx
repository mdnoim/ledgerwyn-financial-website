"use client";

import Link from "next/link";
import { useState } from "react";
import { dashboard, servicesPage, type DashboardMonth } from "@/content/site";
import { spent } from "@/lib/books";
import { money, signedMoney } from "@/lib/finance";
import { Tag } from "../ui";

const copy = servicesPage.report;
const [april, may] = ["2026-04", "2026-05"].map((key) => dashboard.months.find((m) => m.key === key)!);

const rowValue = (m: DashboardMonth, row: string) =>
  row === "Income"
    ? m.income
    : row === "Expenses"
      ? spent(m)
      : row === "Net"
        ? m.income - spent(m)
        : m.expenses[row as keyof DashboardMonth["expenses"]];

/** Each sentence in the sample report opens the figures it was written from. */
export function ReportProof() {
  const [index, setIndex] = useState(0);
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-panel border border-green">
      <div className="flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-medium">{copy.title}</h3>
          <Tag>{servicesPage.tag}</Tag>
        </div>
        <p className="mt-1 text-moss">{copy.hint}</p>
        <div className="mt-5 grid gap-2">
          {copy.claims.map((c, i) => (
            <button
              key={c.text}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`rounded-xl px-4 py-4 text-left text-xl leading-snug tracking-[-0.015em] transition-colors ${
                i === index ? "bg-mint" : "bg-paper hover:bg-mint/50"
              }`}
            >
              {c.text}
            </button>
          ))}
        </div>
      </div>
      <div className="on-dark bg-green p-5 text-white sm:min-h-60 sm:p-8" aria-live="polite">
        <table key={index} className="fade w-full tabular-nums">
          <caption className="pb-3 text-left font-medium">{copy.evidence}</caption>
          <thead>
            <tr className="border-b border-white/30 text-mist">
              <td />
              {copy.columns.map((c) => (
                <th key={c} scope="col" className="py-2 text-right font-normal">
                  {c}
                </th>
              ))}
              <th scope="col" className="py-2 text-right font-normal">
                Change
              </th>
            </tr>
          </thead>
          <tbody>
            {copy.claims[index].rows.map((row) => (
              <tr key={row} className="border-b border-white/20 last:border-0">
                <th scope="row" className="py-2.5 text-left font-normal">
                  {row}
                </th>
                <td className="py-2.5 text-right">{money(rowValue(april, row))}</td>
                <td className="py-2.5 text-right">{money(rowValue(may, row))}</td>
                <td className="py-2.5 text-right font-medium">
                  {signedMoney(rowValue(may, row) - rowValue(april, row))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link
          href="/dashboard#assistant"
          className="mt-4 inline-block py-2 font-medium underline underline-offset-4"
        >
          {copy.ask}
        </Link>
      </div>
    </div>
  );
}
