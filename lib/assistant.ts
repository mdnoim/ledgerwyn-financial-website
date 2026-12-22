import {
  dashboard,
  demo,
  type DashboardMonth,
  type ExpenseCategory,
  type Invoice,
  type InvoiceStatus,
  type DashboardView,
  type Scenario,
} from "@/content/site";
import {
  applyEdits,
  byCategory,
  entriesFor,
  expenseCategories,
  planCash,
  type CategoryEdits,
  type Entry,
} from "./books";
import { money, signedMoney } from "./finance";

/**
 * Answers typed questions about the sample books with plain rules. There is no
 * model call: every figure is calculated here, from the same data as the other
 * dashboard views, including the visitor's own edits.
 */
export type AnswerTable = { head: string[]; rows: string[][]; total?: string[] };
export type Answer = {
  text: string;
  table?: AnswerTable;
  plan?: { balances: number[]; runsOut: number | null };
  draft?: string;
  /** Where to see the same numbers in the dashboard. */
  link?: { label: string; view: DashboardView; month?: number };
  consult?: boolean;
  next: string[];
  /** False when the question was not understood. */
  understood: boolean;
};
export type Books = { index: number; edits: CategoryEdits; paid: Record<string, boolean> };

const { months } = dashboard;
const copy = demo.assistant;
const buffer = demo.plan.buffer.initial;
const points = demo.plan.pointNames;

type Month = {
  i: number;
  name: string;
  income: number;
  spent: number;
  net: number;
  entries: Entry[];
  categories: Record<ExpenseCategory, number>;
  invoices: Invoice[];
};

function readMonth(m: DashboardMonth, i: number, books: Books): Month {
  const entries = applyEdits(entriesFor(m), books.edits);
  const categories = byCategory(entries);
  const spent = Object.values(categories).reduce((a, b) => a + b, 0);
  return {
    i,
    name: m.name,
    income: m.income,
    spent,
    net: m.income - spent,
    entries,
    categories,
    invoices: m.invoices.map((x) => ({
      ...x,
      status: (books.paid[x.id] ? "Paid" : x.status) as InvoiceStatus,
    })),
  };
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const list = (items: string[]) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const percent = (part: number, whole: number) => `${Math.round((part / whole) * 100)}%`;
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const total = <T>(items: T[], pick: (x: T) => number) => items.reduce((sum, x) => sum + pick(x), 0);
const moved = (now: number, before: number) =>
  now === before ? "the same as" : `${money(Math.abs(now - before))} ${now > before ? "more" : "less"} than`;
const result = (net: number) => (net >= 0 ? `${money(net)} ahead` : `${money(-net)} short`);

const vendors: [RegExp, string][] = [
  [/\bproduce\b/, "Produce supplier"],
  [/\bcoffee|\broaster/, "Coffee roaster"],
  [/\bdairy|\bmilk\b/, "Dairy supplier"],
  [/\bbox(es)?\b|\bcups?\b|\bpackaging\b/, "Boxes and cups"],
  [/\belectric|\bgas\b|\bpower\b/, "Electricity and gas"],
  [/\bpoint of sale\b|\bpos\b|\bsoftware\b/, "Point of sale software"],
  [/\binsurance\b/, "Insurance"],
  [/\bclean(ing|er)\b/, "Cleaning service"],
  [/\brepair/, "Oven repair"],
  [/\bonline\b/, "Online orders"],
];
const categoryWords: [RegExp, ExpenseCategory][] = [
  [/\bpayroll\b|\bwages?\b|\bsalar|\bstaff(ing)?\b|\blabou?r\b/, "Payroll"],
  [/\bsupplies\b|\bingredients?\b|\bfood costs?\b/, "Supplies"],
  [/\brent\b/, "Rent"],
  [/\butilit/, "Utilities and software"],
];

/** Months named in the question, in the order they appear. */
function findMonths(q: string, current: number): number[] {
  const text = q.replace(/\bmay (i|we|be|have|need|not)\b/g, "");
  const found = months
    .map((m, i) => ({ i, at: text.search(new RegExp(`\\b(${m.name}|${m.short})\\b`, "i")) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.i);
  if (/\b(last|previous) month\b/.test(text) && current > 0) found.push(current - 1);
  if (/\bthis month\b/.test(text)) found.push(current);
  return [...new Set(found)];
}

const laterMonths = ["july", "august", "september", "october", "november", "december"];
const findLater = (q: string) =>
  laterMonths.findIndex((m) => new RegExp(`\\b(${m}|${m.slice(0, 3)}|${m.slice(0, 4)})\\b`).test(q));

function findAmount(q: string): number | null {
  const text = q.replace(/\binvoice #?\d+/g, "").replace(/[\d.]+ ?(%|percent)/g, "");
  for (const m of text.matchAll(/(\$ ?)?(\d[\d,]*(?:\.\d+)?) ?(k|thousand)?\b/g)) {
    const value = Number(m[2].replaceAll(",", "")) * (m[3] ? 1000 : 1);
    const isYear = !m[1] && !m[3] && /^20\d\d$/.test(m[2]);
    if (!isYear && value > 0 && (m[1] || m[3] || value >= 100)) return value;
  }
  return null;
}

const findPercent = (q: string) => {
  const m = q.match(/([\d.]+) ?(%|percent)/);
  return m ? Number(m[1]) / 100 : null;
};

const falls = /\b(drops?|falls?|fell|down|lose|lower|less|decreases?|cut|cuts|slower|declines?|reduce)\b/;
const isMonthly = /\b(a|per|each|every) month\b|\bmonthly\b|\/ ?mo(nth)?\b/;

/** Turns a what-if question into changes for the cash plan. */
function findChanges(q: string, all: Month[]): Scenario[] | null {
  const preset = (id: string) => demo.plan.scenarios.find((s) => s.id === id)!;
  const share = findPercent(q);
  if (share !== null) {
    const category = categoryWords.find(([re]) => re.test(q))?.[1];
    const direction = falls.test(q) ? -1 : 1;
    const size = `${Math.round(share * 1000) / 10}%`;
    const way = direction < 0 ? "down" : "up";
    if (category || /\b(costs?|expenses?|spending)\b/.test(q)) {
      const average = total(all, (m) => (category ? m.categories[category] : m.spent)) / all.length;
      return [
        {
          id: "custom",
          label: `${category ?? "All costs"} ${way} ${size}`,
          note: `${signedMoney(average * share * direction)} each month`,
          monthly: -average * share * direction,
        },
      ];
    }
    return [
      {
        id: "custom",
        label: `Income ${way} ${size}`,
        note: "Every month",
        incomeShare: { change: share * direction, from: 1, to: 12 },
      },
    ];
  }
  const amount = findAmount(q);
  if (amount !== null) {
    const gain = /\b(earn|bring in|extra income|more income|more sales|save|saved)\b/.test(q);
    const signed = gain ? amount : -amount;
    return [
      isMonthly.test(q)
        ? { id: "custom", label: `${signedMoney(signed)} a month`, note: "Every month", monthly: signed }
        : {
            id: "custom",
            label: `${signedMoney(signed)} once`,
            note: "In July",
            once: { month: 1, amount: signed },
          },
    ];
  }
  const presets = [
    /\bhir(e|ing)\b|\bcook\b|\bemployee\b/.test(q) && preset("hire"),
    /\boven\b/.test(q) && !/\brepair/.test(q) && preset("oven"),
    /\bslow(er)? (summer|season|months?)\b|\bquiet summer\b/.test(q) && preset("slow"),
    /\b(raise|increase|higher)\b.*\bprices?\b|\bprices? (rise|increase)\b/.test(q) && preset("prices"),
  ].filter((s) => s !== false);
  return presets.length > 0 ? presets : null;
}

type Reply = Omit<Answer, "understood">;

/** `yesNo` is true when the question was "can I", so the answer starts with a verdict. */
function planAnswer(changes: Scenario[], yesNo: boolean): Reply {
  const { balances, runsOut } = planCash(changes);
  const base = planCash([]).balances;
  const low = Math.min(...balances);
  const when = points[balances.indexOf(low)];
  const label = list(changes.map((c, i) => (i ? lower(c.label) : c.label)));
  const lead = (words: string) => (yesNo ? `${words} ` : "");
  const verdict =
    runsOut !== null
      ? `${lead("Not on these numbers.")}Cash would run out by ${points[Math.ceil(runsOut)]}. You would need at least ${money(-low)} more to get through the year.`
      : low < buffer
        ? `${lead("It fits, but it is tight.")}Cash would drop to ${money(low)} at its lowest (${when}), below the ${money(buffer)} safety buffer.`
        : `${lead("Yes, on these numbers.")}Cash would stay above the ${money(buffer)} safety buffer all year${
            balances.indexOf(low) === 0
              ? ` and never drop below today’s ${money(low)}.`
              : `. The lowest point is ${money(low)} (${when}).`
          }`;
  return {
    text: verdict,
    table: {
      head: ["Cash plan", "As it is", "With change"],
      rows: [
        ["Lowest point", money(Math.min(...base)), money(low)],
        ["Next June", money(base[12]), money(balances[12])],
      ],
      total: [`${label}, effect by June`, "", signedMoney(balances[12] - base[12])],
    },
    plan: { balances, runsOut },
    link: { label: "Open the cash plan", view: "plan" },
    next: [
      "Can I replace the oven and hire a cook?",
      "What if sales drop 15%?",
      "How long will my cash last?",
    ],
  };
}

function cashAnswer(later: number): Reply {
  const { balances, runsOut } = planCash([]);
  const at = later >= 0 ? later + 1 : 12;
  return {
    text:
      later >= 0
        ? `If the average month repeats, you would have about ${money(balances[at])} by the end of ${laterMonths[later].replace(/^./, (c) => c.toUpperCase())}. You have ${money(balances[0])} today.`
        : `You have ${money(balances[0])} today. If the average month repeats, cash does not run out, and reaches about ${money(balances[12])} next June. A large purchase or a slow season would change that.`,
    plan: { balances, runsOut },
    link: { label: "Open the cash plan", view: "plan" },
    next: ["Can I afford $15,000?", "What if we have a slow summer?", "Can I hire a part-time cook?"],
  };
}

function invoiceAnswer(all: Month[], picked: number[], q: string): Reply {
  const id = q.match(/\b1\d{3}\b/)?.[0];
  const every = all.flatMap((m) => m.invoices.map((x) => ({ ...x, m })));
  const one = every.find((x) => x.id === id);
  if (one)
    return {
      text: `Invoice ${one.id} for ${lower(one.label)} is ${money(one.amount)} from ${one.m.name}. Its status is ${one.status.toLowerCase()}.`,
      link: { label: `Open ${one.m.name} invoices`, view: "invoices", month: one.m.i },
      next: ["Which invoices are still unpaid?", "Write a reminder for the overdue invoice"],
    };
  const onlyLate = /\b(overdue|late|past due)\b/.test(q);
  const open = every.filter(
    (x) =>
      (picked.length === 0 || picked.includes(x.m.i)) &&
      (onlyLate ? x.status === "Overdue" : x.status !== "Paid"),
  );
  const late = open.filter((x) => x.status === "Overdue");
  const where = picked.length ? list(picked.map((i) => all[i].name)) : "January to June";
  if (open.length === 0)
    return {
      text: `Nothing ${onlyLate ? "overdue" : "unpaid"} for ${where}.`,
      link: { label: "Open invoices", view: "invoices", month: picked[0] },
      next: ["Which invoices are still unpaid?", "How did June go?"],
    };
  const sum = total(open, (x) => x.amount);
  return {
    text: onlyLate
      ? `${plural(open.length, "invoice is", "invoices are")} overdue for ${where}, worth ${money(sum)}. Start with ${open[0].id}, the oldest.`
      : `${plural(open.length, "invoice is", "invoices are")} still unpaid for ${where}, worth ${money(sum)}. ${
          late.length
            ? `${plural(late.length, "is", "are")} overdue, so follow up on ${late.length === 1 ? "that one" : "those"} first.`
            : "None are overdue."
        }`,
    table: {
      head: ["Invoice", "Status", "Amount"],
      rows: open.map((x) => [`${x.id}, ${x.label} (${months[x.m.i].short})`, x.status, money(x.amount)]),
      total: ["Total", "", money(sum)],
    },
    link: {
      label: `Open ${(late[0] ?? open[0]).m.name} invoices`,
      view: "invoices",
      month: (late[0] ?? open[0]).m.i,
    },
    next: ["Write a reminder for the overdue invoice", "How long will my cash last?"],
  };
}

function reminderAnswer(all: Month[], picked: number[], q: string): Reply {
  const id = q.match(/\b1\d{3}\b/)?.[0];
  const open = all
    .flatMap((m) => m.invoices.map((x) => ({ ...x, i: m.i })))
    .filter((x) => x.status !== "Paid");
  const pool = picked.length ? open.filter((x) => picked.includes(x.i)) : open;
  const target = id ? open.find((x) => x.id === id) : (pool.find((x) => x.status === "Overdue") ?? pool[0]);
  const next = ["Which invoices are still unpaid?", "How did June go?"];
  if (!target)
    return {
      text: id ? `I can’t find an unpaid invoice ${id}.` : "There is no unpaid invoice to write about.",
      link: { label: "Open invoices", view: "invoices", month: picked[0] },
      next,
    };
  const template = demo.invoices.reminders[target.status as "Due" | "Overdue"];
  return {
    text: `Here is a draft for invoice ${target.id}, ${target.status === "Overdue" ? "which is overdue" : "which is not late yet"}. Read it before you use it. Nothing is sent from here.`,
    draft: template
      .replace("{id}", target.id)
      .replace("{label}", lower(target.label))
      .replace("{amount}", money(target.amount)),
    link: { label: `Open ${all[target.i].name} invoices`, view: "invoices", month: target.i },
    next,
  };
}

function lineAnswer(all: Month[], picked: number[], name: string, pick: (m: Month) => number): Reply {
  const focus = picked.length ? picked[picked.length - 1] : null;
  const sum = total(all, pick);
  const m = focus === null ? null : all[focus];
  const other = picked.length > 1 ? all[picked[0]] : m && m.i > 0 ? all[m.i - 1] : null;
  const paidMonths = all.filter((x) => pick(x) > 0);
  const text = m
    ? pick(m) === 0
      ? `There is no ${lower(name)} entry in ${m.name}.`
      : `${name} came to ${money(pick(m))} in ${m.name}${other ? `, ${moved(pick(m), pick(other))} ${other.name}` : ""}.`
    : paidMonths.length === 1
      ? `${name} appears once, for ${money(sum)} in ${paidMonths[0].name}.`
      : `${name} came to ${money(sum)} from January to June, about ${money(sum / all.length)} a month. ${
          all.every((x) => pick(x) === pick(all[0]))
            ? "It was the same every month."
            : `The highest month was ${[...all].sort((a, b) => pick(b) - pick(a))[0].name}.`
        }`;
  return {
    text,
    table: {
      head: ["Month", "Amount", "Change"],
      rows: all.map((x, i) => [
        x.name,
        money(pick(x)),
        i ? signedMoney(pick(x) - pick(all[i - 1])) : "First month",
      ]),
      total: ["January to June", money(sum), ""],
    },
    link: {
      label: `Open the ${(m ?? all[all.length - 1]).name} ledger`,
      view: "ledger",
      month: focus ?? all.length - 1,
    },
    next: ["What were my biggest costs in June?", "Why did profit fall in May?"],
  };
}

/** Explains the move between two months by the lines that changed most. */
function compareAnswer(a: Month, b: Month): Reply {
  const lines = [
    { name: "Income", from: a.income, to: b.income, effect: b.income - a.income },
    ...expenseCategories.map((c) => ({
      name: c as string,
      from: a.categories[c],
      to: b.categories[c],
      effect: a.categories[c] - b.categories[c],
    })),
  ].filter((x) => x.effect !== 0);
  const change = b.net - a.net;
  const helped = (x: { effect: number }) => (change >= 0 ? x.effect > 0 : x.effect < 0);
  const main = lines.filter(helped).sort((x, y) => Math.abs(y.effect) - Math.abs(x.effect))[0];
  const against = lines.filter((x) => !helped(x)).sort((x, y) => Math.abs(y.effect) - Math.abs(x.effect))[0];
  const say = (x: (typeof lines)[number]) =>
    `${x.name === "Income" ? "income" : lower(x.name)} ${x.to > x.from ? "rose" : "fell"} ${money(Math.abs(x.to - x.from))}`;
  const lead =
    change === 0
      ? `Net was the same in ${a.name} and ${b.name}, at ${money(b.net)}.`
      : `Net ${change > 0 ? "rose" : "fell"} ${money(Math.abs(change))} from ${a.name} to ${b.name}.`;
  const why = main && change !== 0 ? ` The main reason is that ${say(main)}.` : "";
  const but = against && change !== 0 ? ` On the other side, ${say(against)}.` : "";
  return {
    text: lead + why + but,
    table: {
      head: ["", a.name, b.name, "Change"],
      rows: [
        ["Income", money(a.income), money(b.income), signedMoney(b.income - a.income)],
        ...expenseCategories.map((c) => [
          c,
          money(a.categories[c]),
          money(b.categories[c]),
          signedMoney(b.categories[c] - a.categories[c]),
        ]),
      ],
      total: ["Net", money(a.net), money(b.net), signedMoney(change)],
    },
    link: { label: `Open the ${b.name} overview`, view: "overview", month: b.i },
    next: [`What were my biggest costs in ${b.name}?`, "Which month was best?"],
  };
}

function monthAnswer(m: Month, before: Month | undefined): Reply {
  const [top] = [...expenseCategories].sort((a, b) => m.categories[b] - m.categories[a]);
  return {
    text: `${m.name} ended ${result(m.net)}: ${money(m.income)} came in and ${money(m.spent)} went out. ${top} was the largest cost, at ${percent(m.categories[top], m.income)} of income.`,
    table: {
      head: ["", m.name, ...(before ? [`vs ${before.name}`] : [])],
      rows: [
        ["Income", money(m.income), ...(before ? [signedMoney(m.income - before.income)] : [])],
        ["Expenses", money(m.spent), ...(before ? [signedMoney(m.spent - before.spent)] : [])],
      ],
      total: ["Net", money(m.net), ...(before ? [signedMoney(m.net - before.net)] : [])],
    },
    link: { label: `Open the ${m.name} overview`, view: "overview", month: m.i },
    next: [
      before ? `Why did profit change in ${m.name}?` : "Which month was best?",
      `What were my biggest costs in ${m.name}?`,
    ],
  };
}

function halfYearAnswer(all: Month[], text: string, link = all.length - 1): Reply {
  return {
    text,
    table: {
      head: ["Month", "Income", "Expenses", "Net"],
      rows: all.map((m) => [m.name, money(m.income), money(m.spent), money(m.net)]),
      total: [
        "Total",
        money(total(all, (m) => m.income)),
        money(total(all, (m) => m.spent)),
        money(total(all, (m) => m.net)),
      ],
    },
    link: { label: `Open the ${all[link].name} overview`, view: "overview", month: link },
    next: ["Why did profit fall in May?", "Which month was worst?", "How long will my cash last?"],
  };
}

function biggestAnswer(m: Month): Reply {
  const top = m.entries
    .filter((e) => e.amount < 0)
    .sort((a, b) => a.amount - b.amount)
    .slice(0, 5);
  const [first, second] = [...expenseCategories].sort((a, b) => m.categories[b] - m.categories[a]);
  return {
    text: `In ${m.name}, ${lower(first)} was the largest cost at ${money(m.categories[first])}, then ${lower(second)} at ${money(m.categories[second])}. Together they took ${percent(m.categories[first] + m.categories[second], m.spent)} of what you spent. These are the five largest payments.`,
    table: {
      head: ["Payment", "Category", "Amount"],
      rows: top.map((e) => [e.label, e.category, money(-e.amount)]),
    },
    link: { label: `Open the ${m.name} ledger`, view: "ledger", month: m.i },
    next: ["How have supplies changed?", "How much do we spend on coffee?"],
  };
}

function checksAnswer(m: Month, edits: CategoryEdits): Reply {
  const waiting = m.entries.filter((e) => e.check && !edits[e.id]);
  return {
    text: waiting.length
      ? `${plural(waiting.length, "entry needs", "entries need")} a person to look at ${waiting.length === 1 ? "it" : "them"} in ${m.name}. You can confirm the category in the ledger.`
      : `Nothing is waiting for a check in ${m.name}.`,
    table: waiting.length
      ? {
          head: ["Entry", "Category", "Amount"],
          rows: waiting.map((e) => [e.label, e.category, money(-e.amount)]),
        }
      : undefined,
    link: { label: `Open the ${m.name} ledger`, view: "ledger", month: m.i },
    next: ["Which invoices are still unpaid?", `How did ${m.name} go?`],
  };
}

/** Returns null when no rule fits the question. */
function route(q: string, all: Month[], books: Books, allowBareMonth: boolean): Reply | null {
  const has = (re: RegExp) => re.test(q);
  const picked = findMonths(q, books.index);
  const focus = all[picked.length ? picked[picked.length - 1] : books.index];
  const later = findLater(q);
  const last = all.length - 1;
  const halfYear = () => {
    const net = total(all, (m) => m.net);
    return halfYearAnswer(
      all,
      `From January to June, ${money(total(all, (m) => m.income))} came in and ${money(total(all, (m) => m.spent))} went out. That leaves you ${result(net)}, about ${money(net / all.length)} a month on average.`,
    );
  };

  if (has(/^(hi|hello|hey|help|thanks|thank you)\b|\bhelp me\b|\bwhat can (you|i)\b/) && q.length < 40)
    return { text: copy.hello, next: copy.start.map((g) => g.questions[0]) };

  if (
    has(/\b(invest|crypto|bitcoin|shares|stock market|loans?|lawyer|legal|sue|deduct|write[- ]?off|llc|401k)/)
  )
    return { text: copy.outside, consult: true, next: copy.start.map((g) => g.questions[0]).slice(0, 2) };
  if (
    has(/\bremind|\bchase\b/) ||
    (has(/\b(draft|write|email|message)\b/) &&
      has(/\binvoices?\b|\boverdue\b|\bclient\b|\bcustomer\b|\b1\d{3}\b/))
  )
    return reminderAnswer(all, picked, q);
  if (has(/\b(taxes|tax)\b/)) {
    const quarter = all.slice(3);
    return {
      text: `${copy.tax} For reference, April to June ended ${result(total(quarter, (m) => m.net))} before tax.`,
      table: {
        head: ["Month", "Net before tax"],
        rows: quarter.map((m) => [m.name, money(m.net)]),
        total: ["April to June", money(total(quarter, (m) => m.net))],
      },
      consult: true,
      next: ["How long will my cash last?", "Which month was best?"],
    };
  }
  if (has(/\binvoices?\b|\bowes?\b|\bunpaid\b|\boverdue\b|\bpast due\b|\bcollect\b|\boutstanding\b/))
    return invoiceAnswer(all, picked, q);

  const wondering = has(
    /\bafford\b|\bwhat if\b|\bif (we|i|sales|income|costs?|prices?)\b|\bshould (i|we)\b|\bcan (i|we)\b|\bcould (i|we)\b|\bbuy\b|\bhir(e|ing)\b|\bnew oven\b|\breplace\b/,
  );
  const bareAmount = /^[^a-z]*\$?[\d,.]+ ?(k|thousand)?( (a|per|each|every) month| monthly)?[?.!]*$/.test(q);
  if (wondering || bareAmount) {
    const changes = findChanges(q, all);
    if (changes) return planAnswer(changes, bareAmount || has(/\bafford\b|\b(can|could) (i|we)\b/));
    if (has(/\bafford\b|\bbuy\b/))
      return { text: copy.needAmount, next: ["Can I afford $15,000?", "Can I afford $900 a month?"] };
  }
  if (has(/\bcash\b|\brunway\b|\brun out\b|\bforecast\b|\bbuffer\b|\bin the bank\b|\benough\b/))
    return cashAnswer(later);
  if (later >= 0 || has(/\b(20(1\d|2[0-57-9])|last year|yesterday|today|this week|last week)\b/))
    return { text: copy.period, next: ["How did June go?", "How long will my cash last?"] };
  if (
    has(
      /\bneeds? (a |to be )?(check|review|attention)|\bunsure\b|\bflagged\b|\bdouble[- ]check|\bto (check|review)\b/,
    )
  )
    return checksAnswer(focus, books.edits);

  const vendor = vendors.find(([re]) => re.test(q))?.[1];
  if (vendor)
    return lineAnswer(all, picked, vendor, (m) =>
      total(
        m.entries.filter((e) => e.label === vendor),
        (e) => Math.abs(e.amount),
      ),
    );
  const category = categoryWords.find(([re]) => re.test(q))?.[1];
  if (category) return lineAnswer(all, picked, category, (m) => m.categories[category]);

  if (
    has(/\b(best|strongest|worst|weakest)\b/) ||
    (has(/\b(highest|lowest|most|least)\b/) && has(/\bmonth\b/))
  ) {
    const byNet = [...all].sort((a, b) => b.net - a.net);
    const worst = has(/\b(worst|weakest|lowest|least)\b/);
    const m = worst ? byNet[last] : byNet[0];
    return halfYearAnswer(
      all,
      `${m.name} was the ${worst ? "weakest" : "strongest"} month. It ended ${result(m.net)}.`,
      m.i,
    );
  }
  if (has(/\b(biggest|largest|top|main|highest)\b/) || has(/\bwhere\b.*\b(money|went|go|spend)\b/))
    return biggestAnswer(focus);
  if (picked.length > 1) return compareAnswer(all[Math.min(...picked)], all[Math.max(...picked)]);
  if (has(/\bwhy\b|\bcompare|\bchanged?\b|\bdifferen|\bversus\b|\bvs\b/))
    return focus.i > 0
      ? compareAnswer(all[focus.i - 1], focus)
      : {
          ...monthAnswer(focus, undefined),
          text: `January is the first month in the sample books, so there is nothing earlier to compare. ${monthAnswer(focus, undefined).text}`,
        };

  if (picked.length === 0 && has(/\bprofitable\b|\bbusiness (doing|going)\b/)) return halfYear();

  const aboutMoney = has(
    /\b(income|sales|revenue|earn(ed)?|spend(ing)?|spent|expenses?|costs?|profit(able)?|net|margin|make|made|doing|summary|overview|numbers|results?)\b/,
  );
  if (
    picked.length === 0 &&
    (aboutMoney || has(/\bso far\b/)) &&
    has(/\b(total|so far|year|six months|half|all|overall|average|each month|every month)\b/)
  )
    return halfYear();
  if (aboutMoney || (picked.length > 0 && (allowBareMonth || has(/\bhow\b|\bgo\b|\bwent\b/))))
    return monthAnswer(focus, all[focus.i - 1]);
  return null;
}

/** `previous` is the last question, so "and in April?" can reuse its topic. */
export function answer(question: string, books: Books, previous?: string): Answer {
  const q = question.toLowerCase().replaceAll("’", "'").trim();
  const all = months.map((m, i) => readMonth(m, i, books));
  let reply = route(q, all, books, false);
  if (!reply && previous) {
    const named = findMonths(q, books.index);
    if (named.length) {
      // Swap the month in the earlier question for the one just named.
      const names = months.flatMap((m) => [m.name, m.short]).join("|");
      const topic = previous
        .toLowerCase()
        .replace(new RegExp(`\\b(in |for )?(${names}|this month|last month)\\b`, "gi"), "");
      reply = route(
        `${topic} in ${named.map((i) => months[i].name.toLowerCase()).join(" and ")}`,
        all,
        books,
        true,
      );
    }
  }
  reply ??= route(q, all, books, true);
  if (reply) return { ...reply, understood: true };
  return { text: copy.fallback, next: copy.start.map((g) => g.questions[0]), understood: false };
}
