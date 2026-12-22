"use client";

import { useState } from "react";
import { demo, type DashboardMonth, type ExpenseCategory } from "@/content/site";
import { expenseCategories, toCsv, type Category, type CategoryEdits, type Entry } from "@/lib/books";
import { signedMoney } from "@/lib/finance";
import { Icon, quietButtonClass } from "../ui";

const copy = demo.ledger;
const columns = "md:grid-cols-[4.5rem_1fr_13rem_8rem]";

function Check({
  entry,
  confirmed,
  onConfirm,
  onUndo,
}: {
  entry: Entry;
  confirmed: boolean;
  onConfirm: (c: ExpenseCategory) => void;
  onUndo: () => void;
}) {
  const [choice, setChoice] = useState(entry.category as ExpenseCategory);
  if (confirmed)
    return (
      <p className="flex items-center gap-2 pb-3 text-moss md:pl-[5.5rem]">
        <Icon name="check" className="size-4" /> {copy.checked}
        <button
          type="button"
          onClick={onUndo}
          aria-label={`${copy.undo} check for ${entry.label}`}
          className="px-2 py-1 text-ink underline underline-offset-4"
        >
          {copy.undo}
        </button>
      </p>
    );
  return (
    <div className="mb-4 rounded-xl bg-paper p-4 md:ml-[5.5rem]">
      <p className="max-w-xl">{entry.check}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <select
          aria-label={`${copy.category} for ${entry.label}`}
          value={choice}
          onChange={(e) => setChoice(e.target.value as ExpenseCategory)}
          className="select h-12 rounded-xl border border-field bg-white pl-4 max-sm:min-w-0 max-sm:flex-1"
        >
          {expenseCategories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onConfirm(choice)}
          aria-label={`${copy.confirm} category for ${entry.label}`}
          className={quietButtonClass}
        >
          {copy.confirm}
        </button>
      </div>
    </div>
  );
}

export function LedgerView({
  month,
  entries,
  edits,
  onConfirm,
  onUndo,
}: {
  month: DashboardMonth;
  entries: Entry[];
  edits: CategoryEdits;
  onConfirm: (id: string, c: ExpenseCategory) => void;
  onUndo: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [onlyChecks, setOnlyChecks] = useState(false);

  const waiting = entries.filter((e) => e.check && !edits[e.id]).length;
  const shown = entries.filter(
    (e) =>
      e.label.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!category || e.category === category) &&
      // Keep confirmed entries in view so the result and Undo stay visible.
      (!onlyChecks || e.check),
  );
  const total = shown.reduce((sum, e) => sum + e.amount, 0);

  const download = () => {
    // The byte order mark makes Excel read accents correctly.
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", toCsv(month, shown)], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `ledgerwyn-sample-${month.key}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          aria-label={copy.search}
          placeholder={copy.search}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 min-w-0 flex-[1_1_14rem] rounded-xl border border-field px-4 placeholder:text-moss sm:max-w-xs"
        />
        <select
          aria-label={copy.category}
          value={category}
          onChange={(e) => setCategory(e.target.value as Category | "")}
          className="select h-12 rounded-xl border border-field bg-white pl-4 max-sm:flex-1"
        >
          <option value="">{copy.all}</option>
          <option>Income</option>
          {expenseCategories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          type="button"
          aria-pressed={onlyChecks}
          onClick={() => setOnlyChecks((v) => !v)}
          className={`h-12 rounded-xl border px-4 whitespace-nowrap transition-colors ${onlyChecks ? "border-green bg-green text-white" : "border-field hover:bg-paper"}`}
        >
          {copy.onlyChecks} ({waiting})
        </button>
        <button
          type="button"
          onClick={download}
          disabled={shown.length === 0}
          className={`${quietButtonClass} disabled:pointer-events-none disabled:opacity-50 md:ml-auto`}
        >
          {copy.export}
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="mt-8 rounded-card bg-paper p-8">
          <p className="text-lg">{copy.empty}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("");
              setOnlyChecks(false);
            }}
            className="mt-3 py-2 font-medium underline underline-offset-4"
          >
            {copy.clear}
          </button>
        </div>
      ) : (
        <>
          <ul className="mt-6 border-t border-green">
            {shown.map((e) => (
              <li key={e.id} className="border-b border-rule">
                <div className={`grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-3 ${columns}`}>
                  <span className="text-moss tabular-nums max-md:order-3 max-md:text-sm">
                    {month.short} {e.day}
                    <span className="md:hidden">, {e.category}</span>
                  </span>
                  <span className="max-md:order-1">{e.label}</span>
                  <span className="text-moss max-md:hidden">{e.category}</span>
                  <span
                    className={`text-right tabular-nums max-md:order-2 ${e.amount > 0 ? "font-medium" : ""}`}
                  >
                    {signedMoney(e.amount)}
                  </span>
                </div>
                {e.check && (
                  <Check
                    entry={e}
                    confirmed={Boolean(edits[e.id])}
                    onConfirm={(c) => onConfirm(e.id, c)}
                    onUndo={() => onUndo(e.id)}
                  />
                )}
              </li>
            ))}
          </ul>
          <div
            className="flex items-baseline justify-between gap-4 pt-5 text-lg font-medium"
            aria-live="polite"
          >
            <p>{copy.total}</p>
            <p className="total-line tabular-nums">{signedMoney(total)}</p>
          </div>
        </>
      )}
      <p className="mt-6 text-moss">{copy.note}</p>
    </>
  );
}
