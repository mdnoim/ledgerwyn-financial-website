import {
  dashboard,
  demo,
  ledgerTemplates as t,
  type DashboardMonth,
  type EntryTemplate,
  type ExpenseCategory,
  type Scenario,
} from "@/content/site";

export type Category = ExpenseCategory | "Income";
export type Entry = {
  id: string;
  day: number;
  label: string;
  category: Category;
  /** Positive for income, negative for expenses. */
  amount: number;
  /** Why a person should look at this entry, if the sample AI was unsure. */
  check?: string;
};
export type CategoryEdits = Record<string, ExpenseCategory>;

export const expenseCategories = Object.keys(t.expenses) as ExpenseCategory[];

export const spent = (m: DashboardMonth) => Object.values(m.expenses).reduce((a, b) => a + b, 0);

/** Splits a total by share, in tens. The last part takes the remainder, so the sum is exact. */
export function split(total: number, templates: EntryTemplate[]) {
  const fixed = templates.reduce((sum, x) => sum + (x.amount ?? 0), 0);
  const rest = total - fixed;
  let left = total;
  return templates.map((x, i) => {
    const amount =
      i === templates.length - 1 ? left : (x.amount ?? Math.round((rest * (x.share ?? 0)) / 10) * 10);
    left -= amount;
    return { day: x.day, label: x.label, amount };
  });
}

/** Builds a month's entries. They always add up to that month's totals. */
export function entriesFor(month: DashboardMonth): Entry[] {
  const invoiced = month.invoices.reduce((sum, x) => sum + x.amount, 0);
  const online = Math.round((month.income * t.onlineShare) / 10) * 10;
  const entries: Omit<Entry, "id">[] = [
    ...split(month.income - invoiced - online, t.sales).map((x) => ({ ...x, category: "Income" as const })),
    { ...t.online, amount: online, category: "Income" },
    ...month.invoices.map((x, i) => ({
      day: t.invoiceDays[i],
      label: `Invoice ${x.id}, ${x.label}`,
      amount: x.amount,
      category: "Income" as const,
    })),
  ];
  for (const category of expenseCategories) {
    const oneOff = t.oneOff.filter((x) => x.month === month.key && x.category === category);
    const regular = month.expenses[category] - oneOff.reduce((sum, x) => sum + x.amount, 0);
    for (const x of [...oneOff, ...split(regular, t.expenses[category])]) {
      entries.push({
        day: x.day,
        label: x.label,
        amount: -x.amount,
        category,
        check: t.checks.find((c) => c.label === x.label)?.reason,
      });
    }
  }
  return entries
    .map((e) => ({ ...e, id: `${month.key}/${e.label}` }))
    .sort((a, b) => a.day - b.day || b.amount - a.amount);
}

export const applyEdits = (entries: Entry[], edits: CategoryEdits): Entry[] =>
  entries.map((e) => (edits[e.id] ? { ...e, category: edits[e.id] } : e));

export function byCategory(entries: Entry[]): Record<ExpenseCategory, number> {
  const totals = Object.fromEntries(expenseCategories.map((c) => [c, 0])) as Record<ExpenseCategory, number>;
  for (const e of entries) if (e.category !== "Income") totals[e.category] -= e.amount;
  return totals;
}

export function toCsv(month: DashboardMonth, entries: Entry[]) {
  const cell = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
  const rows = entries.map((e) => [
    `${month.key}-${String(e.day).padStart(2, "0")}`,
    e.label,
    e.category,
    e.amount,
  ]);
  return [["Date", "Entry", "Category", "Amount"], ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
}

/** Cash today and after each of the next 12 months, with the chosen changes applied. */
export function planCash(active: Scenario[]) {
  const { months } = dashboard;
  const average = (pick: (m: DashboardMonth) => number) =>
    months.reduce((sum, m) => sum + pick(m), 0) / months.length;
  const income = average((m) => m.income);
  const net = income - average(spent);
  const balances = [demo.plan.startingCash];
  for (let month = 1; month <= 12; month++) {
    const change = active.reduce((sum, s) => {
      const share = s.incomeShare;
      return (
        sum +
        (s.monthly ?? 0) +
        (s.once?.month === month ? s.once.amount : 0) +
        (share && month >= share.from && month <= share.to ? income * share.change : 0)
      );
    }, net);
    balances.push(balances[month - 1] + change);
  }
  const below = balances.findIndex((b) => b < 0);
  const runsOut =
    below > 0 ? below - 1 + balances[below - 1] / (balances[below - 1] - balances[below]) : null;
  return { balances, runsOut };
}
