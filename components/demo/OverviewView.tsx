import { dashboard, demo, type DashboardMonth, type Invoice } from "@/content/site";
import { byCategory, expenseCategories, spent, type CategoryEdits, type Entry } from "@/lib/books";
import { money, signedMoney } from "@/lib/finance";
import { Figure } from "../Figure";
import { MonthBars, MonthLegend, MonthTable } from "../MonthBars";
import { Icon } from "../ui";

const { months, labels } = dashboard;
const copy = demo.overview;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const sum = (list: Invoice[]) => list.reduce((total, x) => total + x.amount, 0);

export function OverviewView({
  index,
  onSelect,
  entries,
  edits,
  invoices,
  edited,
}: {
  index: number;
  onSelect: (i: number) => void;
  entries: Entry[];
  edits: CategoryEdits;
  invoices: Invoice[];
  edited: boolean;
}) {
  const month = months[index];
  const before = months[index - 1] as DashboardMonth | undefined;
  const expenses = spent(month);
  const totals = byCategory(entries);

  const checks = entries.filter((e) => e.check && !edits[e.id]);
  const overdue = invoices.filter((x) => x.status === "Overdue");
  const due = invoices.filter((x) => x.status === "Due");
  const tasks = [
    overdue.length > 0 && {
      href: "#invoices",
      label: `Follow up on ${plural(overdue.length, "overdue invoice", "overdue invoices")}`,
      value: money(sum(overdue)),
    },
    checks.length > 0 && {
      href: "#ledger",
      label: `Check ${plural(checks.length, "entry", "entries")}`,
      value: money(checks.reduce((t, e) => t - e.amount, 0)),
    },
    due.length > 0 && {
      href: "#invoices",
      label: `Watch ${plural(due.length, "unpaid invoice", "unpaid invoices")}`,
      value: money(sum(due)),
    },
  ].filter((t) => t !== false);

  return (
    <>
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

      <div className="mt-8 grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <section className="rounded-card border border-rule p-5 sm:p-7">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="text-lg font-medium">{labels.chart}</h2>
            <MonthLegend />
          </div>
          <MonthBars selected={index} onSelect={onSelect} height="h-60 xl:h-[21rem]" />
          <MonthTable />
        </section>

        <div className="grid gap-4 md:max-xl:grid-cols-2">
          <section className="on-dark rounded-card bg-green p-5 text-white sm:p-7">
            <h2 className="text-lg font-medium">{labels.summary}</h2>
            <p key={month.key} className="fade mt-3 text-lg leading-relaxed">
              {month.summary}
            </p>
            <p className="mt-4 text-sm text-mist">
              {labels.summaryNote}. {edited && copy.edited}
            </p>
            <a
              href="#assistant"
              className="mt-4 inline-flex items-center gap-2 py-2 font-medium underline underline-offset-4"
            >
              {copy.ask} <Icon name="arrow" className="size-4 text-lime" />
            </a>
          </section>
          <section className="rounded-card bg-paper p-5 sm:p-7">
            <h2 className="text-lg font-medium">{copy.todo}</h2>
            {tasks.length === 0 ? (
              <p className="mt-3 text-moss">{copy.done}</p>
            ) : (
              <ul className="mt-3">
                {tasks.map((task) => (
                  <li key={task.label} className="border-t border-rule">
                    <a
                      href={task.href}
                      className="group flex min-h-13 items-center justify-between gap-4 py-2"
                    >
                      <span className="underline-offset-4 group-hover:underline">{task.label}</span>
                      <span className="flex items-center gap-3 tabular-nums">
                        {task.value} <Icon name="arrow" className="size-4" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <section className="mt-4 rounded-card border border-rule p-5 sm:p-7">
        <h2 className="text-lg font-medium">{labels.breakdown}</h2>
        <table className="mt-3 w-full tabular-nums">
          <thead>
            <tr className="border-b border-green text-moss">
              <th scope="col" className="py-2 text-left font-normal">
                {demo.ledger.category}
              </th>
              <th scope="col" className="w-[38%] max-md:hidden">
                <span className="sr-only">Share</span>
              </th>
              <th scope="col" className="py-2 text-right font-normal">
                {month.name}
              </th>
              <th scope="col" className="py-2 pl-4 text-right font-normal">
                {copy.change}
              </th>
            </tr>
          </thead>
          <tbody>
            {expenseCategories.map((c) => (
              <tr key={c} className="border-b border-rule">
                <th scope="row" className="py-3 text-left font-normal">
                  {c}
                </th>
                <td className="px-6 max-md:hidden">
                  <span className="flex items-center gap-3">
                    <span className="h-2 flex-1 rounded-full bg-paper">
                      <span
                        className="block h-full rounded-full bg-bar-expense transition-[width] duration-300"
                        style={{ width: `${(totals[c] / expenses) * 100}%` }}
                      />
                    </span>
                    <span className="w-10 text-right text-moss">
                      {Math.round((totals[c] / expenses) * 100)}%
                    </span>
                  </span>
                </td>
                <td className="py-3 text-right">{money(totals[c])}</td>
                <td className="py-3 pl-4 text-right text-moss">
                  {before ? signedMoney(totals[c] - before.expenses[c]) : "n/a"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-medium">
              <th scope="row" className="pt-4 text-left font-medium">
                {labels.expenses}
              </th>
              <td className="max-md:hidden" />
              <td className="pt-4 text-right">
                <span className="total-line">{money(expenses)}</span>
              </td>
              <td className="pt-4 pl-4 text-right">
                {before ? signedMoney(expenses - spent(before)) : "n/a"}
              </td>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
}
