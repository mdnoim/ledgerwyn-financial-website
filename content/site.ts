/**
 * All copy, sample figures and articles for the site live in this file.
 * Ledgerwyn is fictional. Every figure below is invented sample data.
 */

export type Photo = { src: string; alt: string; position?: string };
export type NavItem = { label: string; href: string };
export type Service = { slug: string; name: string; summary: string; detail: string; includes: string[] };
export type LedgerEntry = { label: string; amount: number };
export type InvoiceStatus = "Paid" | "Due" | "Overdue";
export type Invoice = { id: string; label: string; amount: number; status: InvoiceStatus };
export type ExpenseCategory = "Payroll" | "Supplies" | "Rent" | "Utilities and software" | "Other";
export type DashboardMonth = {
  key: string;
  short: string;
  name: string;
  income: number;
  expenses: Record<ExpenseCategory, number>;
  invoices: Invoice[];
  summary: string;
};
export type Step = { title: string; body: string };
export type Industry = {
  id: string;
  label: string;
  headline: string;
  body: string;
  tracks: { label: string; note: string }[];
  photo: Photo;
};
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  readingTime: string;
  photo: Photo;
  body: string[];
};

export const site = {
  name: "Ledgerwyn",
  title: "Ledgerwyn | Financial management for small businesses",
  description: "Concept project: an AI-assisted financial management firm for small businesses in the US.",
  cta: { label: "Free consultation", href: "/#consultation" },
};

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Insights", href: "/#insights" },
  { label: "About", href: "/#about" },
  { label: "AI assistant", href: "/dashboard#assistant" },
];

export const hero = {
  /**
   * One entry per line. `pull` is the blank space left of the first letter, in
   * ems, removed so the lines align. Measure it again if a first letter changes.
   */
  headline: [
    { text: "Know where", pull: 0.102 },
    { text: "your money", pull: 0.016 },
    { text: "goes next.", pull: 0.044 },
  ],
  body: "Bookkeeping, tax and cash planning for small businesses. AI sorts the entries, and an accountant checks them.",
  photo: {
    src: "/photos/hero-cafe-owner.jpg",
    alt: "A café owner in a dark apron taking an order on a tablet at a long wooden counter",
    position: "72% 50%",
  } satisfies Photo,
  card: {
    title: "Cash on hand",
    tag: "Sample data",
    startingBalance: 24180,
    pause: "Pause sample feed",
    play: "Resume sample feed",
    entries: [
      { label: "Card sales", amount: 1840 },
      { label: "Produce supplier", amount: -620 },
      { label: "Catering invoice", amount: 960 },
      { label: "Card sales", amount: 1515 },
      { label: "Payroll", amount: -2380 },
      { label: "Online orders", amount: 730 },
      { label: "Electricity", amount: -310 },
      { label: "Card sales", amount: 1265 },
      { label: "Equipment lease", amount: -3000 },
    ] satisfies LedgerEntry[],
  },
};

export const services = {
  heading: "Four jobs, one set of books",
  body: "Every service works from the same records, so your tax return, your forecast and your monthly report always agree.",
  photo: {
    src: "/photos/services-desk.jpg",
    alt: "Person working through accounts at a white desk with a laptop, calculator and notebook",
  } satisfies Photo,
  includesLabel: "Included",
  moreLabel: "See every service in detail",
  items: [
    {
      slug: "bookkeeping",
      name: "Bookkeeping",
      summary: "Every transaction sorted, matched and checked.",
      detail:
        "AI suggests a category for each transaction. An accountant reviews anything unusual before the month is closed.",
      includes: ["Bank and card matching", "Monthly close", "Receipt storage"],
    },
    {
      slug: "cash-flow-planning",
      name: "Cash Flow Planning",
      summary: "See the tight months before you reach them.",
      detail:
        "We turn your regular income and bills into a rolling forecast, then talk through what to move, delay or set aside.",
      includes: ["12-month forecast", "Hiring and purchase scenarios", "Low balance warnings"],
    },
    {
      slug: "tax-preparation",
      name: "Tax Preparation",
      summary: "Clean records all year, with no spring rush.",
      detail:
        "Because the books are kept up to date, preparing federal and state returns starts from finished numbers.",
      includes: ["Quarterly estimates", "Federal and state returns", "Deduction review"],
    },
    {
      slug: "ai-reports",
      name: "AI Reports",
      summary: "Your month explained in plain English.",
      detail:
        "A short written report says what changed, why it changed and what to look at first. Every claim links back to an entry.",
      includes: ["Monthly summary", "Unusual spending flags", "Questions answered by a person"],
    },
  ] satisfies Service[],
};

export type ServiceDetail = {
  slug: string;
  headline: string;
  body: string;
  facts: { label: string; value: string }[];
};
export type ReportClaim = { text: string; rows: string[] };
export type Situation = { id: string; label: string; reasons: Partial<Record<string, string>> };

export const servicesPage = {
  title: "Services | Ledgerwyn",
  description: "What each Ledgerwyn service covers, who does the work and which ones fit your situation.",
  headline: [
    { text: "Hand over the", pull: 0.102 },
    { text: "numbers. Keep", pull: 0.084 },
    { text: "the decisions.", pull: 0.03 },
  ],
  body: "Take one service or all four. They share one set of books, so nothing is entered twice.",
  indexLabel: "Services on this page",
  photo: {
    src: "/photos/services-conversation.jpg",
    alt: "Two women talking at a small white table beside a bright office window",
    position: "35% 40%",
  } satisfies Photo,
  tag: "Sample data",
  details: [
    {
      slug: "bookkeeping",
      headline: "From bank code to plain words",
      body: "Bank feeds are hard to read. We turn each line into a clear entry with a name and a category, then match it to a receipt or invoice.",
      facts: [
        { label: "How often", value: "Entries daily, books closed monthly" },
        { label: "What we need", value: "Bank and card access, read only" },
        { label: "What you get", value: "Clean books and a short list of questions" },
      ],
    },
    {
      slug: "cash-flow-planning",
      headline: "Try a decision before you make it",
      body: "We build a 12-month forecast from your own books. Then we test the things you are thinking about, such as a hire, a purchase or a slow season.",
      facts: [
        { label: "How often", value: "Updated monthly, or before a big decision" },
        { label: "What we need", value: "Your books and your plans" },
        { label: "What you get", value: "A forecast and a call to talk it through" },
      ],
    },
    {
      slug: "tax-preparation",
      headline: "Four small dates, not one big one",
      body: "Tax work is spread over the year. We estimate each quarter from finished books, so the annual return has no surprises in it.",
      facts: [
        { label: "How often", value: "Quarterly, plus the annual return" },
        { label: "What we need", value: "Last year’s return and any notices" },
        { label: "What you get", value: "Payment amounts, dates and filed returns" },
      ],
    },
    {
      slug: "ai-reports",
      headline: "A report that shows its working",
      body: "Each month you get a few plain sentences about what changed. Every sentence points to the numbers behind it, so you can check it yourself.",
      facts: [
        { label: "How often", value: "Monthly, after the books are closed" },
        { label: "What we need", value: "Bookkeeping with us, or clean books" },
        { label: "What you get", value: "A one-page report, reviewed by a person" },
      ],
    },
  ] satisfies ServiceDetail[],
  feed: {
    before: "What the bank sends",
    after: "What you see",
    rows: [
      { raw: "ACH DEBIT 0412 HRBR PRDCE CO", label: "Produce supplier", category: "Supplies", amount: -1240 },
      { raw: "POS DEP BATCH 88213 NET", label: "Card sales", category: "Income", amount: 2310 },
      { raw: "WEB PMT UTIL SVC 7741 TX", label: "Electricity and gas", category: "Utilities", amount: -418 },
      { raw: "CHK 2207", label: "Cleaning service", category: "Other", amount: -300, asked: true },
    ],
    asked: "We asked you about this one",
  },
  plan: {
    chart: "Same café, new oven and a slow summer",
    scenarios: ["oven", "slow"],
    link: "Try the full cash plan",
  },
  taxYear: {
    title: "A typical federal tax year",
    note: "Dates move when they fall on a weekend or holiday. State dates can differ.",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    due: [
      { month: 0, label: "Mid-January", text: "Last estimate for the year before" },
      { month: 3, label: "Mid-April", text: "First estimate, and many annual returns" },
      { month: 5, label: "Mid-June", text: "Second estimate" },
      { month: 8, label: "Mid-September", text: "Third estimate" },
    ],
  },
  report: {
    title: "May report, sample café",
    hint: "Select a sentence to see the numbers behind it.",
    evidence: "Numbers behind it",
    ask: "Ask your own question",
    columns: ["April", "May"],
    claims: [
      { text: "Net fell $500 even though sales were stronger.", rows: ["Income", "Expenses", "Net"] },
      { text: "Supplies rose 19% while income rose 6%.", rows: ["Supplies", "Income"] },
      { text: "Payroll grew by $800, in step with longer hours.", rows: ["Payroll"] },
    ] satisfies ReportClaim[],
  },
  roles: {
    heading: "Who does what",
    body: "AI is good at sorting. It is not good at knowing your business. So the work is split.",
    columns: [
      {
        title: "AI",
        items: [
          "Reads bank lines and receipts",
          "Suggests a category",
          "Flags anything unusual",
          "Drafts the monthly summary",
        ],
      },
      {
        title: "Your accountant",
        items: [
          "Checks flagged entries",
          "Closes the month",
          "Prepares and signs off tax work",
          "Edits every report before you see it",
        ],
      },
      {
        title: "You",
        items: ["Answer a few questions a month", "Approve payments and filings", "Decide what to do next"],
      },
    ],
  },
  picker: {
    heading: "Where should you start?",
    body: "Tick what sounds familiar. We suggest the smallest set of services that covers it.",
    legend: "What sounds familiar?",
    empty: "Tick at least one line to see a suggestion.",
    result: "Start with",
    cta: "Talk it through",
    situations: [
      {
        id: "behind",
        label: "My books are months behind",
        reasons: { bookkeeping: "Catching up comes first. Everything else depends on it." },
      },
      {
        id: "tight",
        label: "Some months I worry about payroll",
        reasons: { "cash-flow-planning": "A forecast shows the tight weeks early enough to act." },
      },
      {
        id: "growing",
        label: "I want to hire or buy equipment",
        reasons: { "cash-flow-planning": "Test the cost against your own numbers first." },
      },
      {
        id: "tax",
        label: "Tax time always turns into a scramble",
        reasons: {
          bookkeeping: "Clean books through the year leave little to fix in spring.",
          "tax-preparation": "Four small payments replace one big surprise.",
        },
      },
      {
        id: "reports",
        label: "I get reports but don’t understand them",
        reasons: { "ai-reports": "Plain sentences, with the numbers one click away." },
      },
    ] satisfies Situation[],
  },
  faq: {
    heading: "Fair questions",
    items: [
      {
        q: "Can I take only one service?",
        a: "Yes. AI Reports needs clean books to work from, but they don’t have to be kept by us.",
      },
      {
        q: "What happens when the AI is wrong?",
        a: "Unusual entries go to an accountant before the month is closed. If a mistake gets through, it is corrected in the books and noted in your next report.",
      },
      {
        q: "Can you move money from my accounts?",
        a: "No. Access is read only. You approve and make every payment yourself.",
      },
      {
        q: "Is this a real firm?",
        a: "No. Ledgerwyn is a concept project. These pages describe how such a firm could work.",
      },
    ],
  },
};

export const calculator = {
  heading: "How long will your cash last?",
  body: "Enter three numbers. The chart shows your bank balance over the next 12 months if nothing changes.",
  fields: {
    income: { label: "Monthly income", initial: 28000, max: 100000, step: 500 },
    costs: { label: "Monthly costs", initial: 33000, max: 100000, step: 500 },
    savings: { label: "Current savings", initial: 40000, max: 500000, step: 1000 },
  },
  maxTyped: 9_999_999,
  runwayLabel: "Runway",
  runwayMarker: "Savings run out",
  chartTitle: "Projected balance, next 12 months",
  tableLabel: "Show as table",
  estimate: "Estimate only",
  disclaimer:
    "Assumes the same income and costs every month. It leaves out taxes, interest and one-off bills.",
};

export const dashboard = {
  heading: "Your whole month on one page",
  body: "Pick a month. The totals, invoices and summary all change with it.",
  tag: "Sample data",
  business: "Sample café, 2026",
  openLabel: "Open the full demo",
  askLabel: "Ask the AI assistant",
  labels: {
    month: "Month",
    income: "Income",
    expenses: "Expenses",
    net: "Net",
    chart: "Income and expenses by month",
    breakdown: "Where it went",
    invoices: "Invoices",
    summary: "AI summary",
    summaryNote: "Prewritten example, not live AI",
    table: "Show as table",
    first: "First month shown",
  },
  months: [
    {
      key: "2026-01",
      short: "Jan",
      name: "January",
      income: 38400,
      expenses: { Payroll: 17200, Supplies: 10900, Rent: 5200, "Utilities and software": 1900, Other: 1400 },
      invoices: [
        { id: "1041", label: "Office breakfast", amount: 960, status: "Paid" },
        { id: "1042", label: "Board lunch", amount: 1250, status: "Overdue" },
        { id: "1043", label: "Birthday catering", amount: 740, status: "Paid" },
      ],
      summary:
        "January closed $1,800 ahead. Payroll took about 45 cents of every dollar earned. Invoice 1042 for $1,250 is past due, so follow up on that one first.",
    },
    {
      key: "2026-02",
      short: "Feb",
      name: "February",
      income: 36900,
      expenses: { Payroll: 17200, Supplies: 10700, Rent: 5200, "Utilities and software": 1950, Other: 2850 },
      invoices: [
        { id: "1047", label: "Team lunch", amount: 880, status: "Paid" },
        { id: "1048", label: "Winter fundraiser", amount: 2100, status: "Paid" },
        { id: "1049", label: "Training day", amount: 640, status: "Due" },
      ],
      summary:
        "February ended $1,000 short. A $1,600 equipment repair explains the gap. Without it, the month would have closed $600 ahead.",
    },
    {
      key: "2026-03",
      short: "Mar",
      name: "March",
      income: 42300,
      expenses: { Payroll: 17600, Supplies: 11600, Rent: 5200, "Utilities and software": 1850, Other: 1250 },
      invoices: [
        { id: "1053", label: "Gallery opening", amount: 1900, status: "Paid" },
        { id: "1054", label: "Staff breakfast", amount: 720, status: "Paid" },
        { id: "1055", label: "Spring market", amount: 1350, status: "Due" },
      ],
      summary:
        "Income rose $5,400 from February while total expenses fell $400. That puts March $4,800 ahead and more than covers the February shortfall.",
    },
    {
      key: "2026-04",
      short: "Apr",
      name: "April",
      income: 44800,
      expenses: { Payroll: 18100, Supplies: 12900, Rent: 5200, "Utilities and software": 1800, Other: 1400 },
      invoices: [
        { id: "1060", label: "School event", amount: 1480, status: "Paid" },
        { id: "1061", label: "Office lunch", amount: 990, status: "Paid" },
        { id: "1062", label: "Garden party", amount: 2250, status: "Due" },
      ],
      summary:
        "April closed $5,400 ahead. Supplies rose $1,300 as sales grew. Consider setting part of the surplus aside for the June estimated tax payment.",
    },
    {
      key: "2026-05",
      short: "May",
      name: "May",
      income: 47600,
      expenses: { Payroll: 18900, Supplies: 15300, Rent: 5200, "Utilities and software": 1800, Other: 1500 },
      invoices: [
        { id: "1068", label: "Graduation party", amount: 2600, status: "Paid" },
        { id: "1069", label: "Wedding brunch", amount: 3400, status: "Due" },
        { id: "1070", label: "Team breakfast", amount: 780, status: "Paid" },
      ],
      summary:
        "Supplies rose 19% while income rose 6%. That is why net fell $500 in a stronger sales month. Check your two largest supplier prices first.",
    },
    {
      key: "2026-06",
      short: "Jun",
      name: "June",
      income: 51200,
      expenses: { Payroll: 19800, Supplies: 14600, Rent: 5200, "Utilities and software": 2100, Other: 1600 },
      invoices: [
        { id: "1075", label: "Summer picnic", amount: 1850, status: "Due" },
        { id: "1076", label: "Rooftop lunch", amount: 1300, status: "Overdue" },
        { id: "1077", label: "Farewell dinner", amount: 2400, status: "Paid" },
      ],
      summary:
        "June is the strongest of the six months at $7,900 ahead. Supplies came down $700 after the jump in May. Two invoices worth $3,150 are still open.",
    },
  ] satisfies DashboardMonth[] as DashboardMonth[],
};

/** Recurring entries used to build each month's ledger. Shares split the monthly total. */
export type EntryTemplate = { day: number; label: string; share?: number; amount?: number };
export type EntryCheck = { label: string; reason: string };

export const ledgerTemplates = {
  onlineShare: 0.09,
  online: { day: 28, label: "Online orders" },
  sales: [
    { day: 7, label: "Card sales, week 1", share: 0.235 },
    { day: 14, label: "Card sales, week 2", share: 0.25 },
    { day: 21, label: "Card sales, week 3", share: 0.255 },
    { day: 28, label: "Card sales, week 4", share: 0.26 },
  ] as EntryTemplate[],
  invoiceDays: [5, 12, 19],
  expenses: {
    Payroll: [
      { day: 15, label: "Payroll, first half", share: 0.5 },
      { day: 28, label: "Payroll, second half", share: 0.5 },
    ],
    Supplies: [
      { day: 4, label: "Produce supplier", share: 0.4 },
      { day: 11, label: "Coffee roaster", share: 0.26 },
      { day: 18, label: "Dairy supplier", share: 0.22 },
      { day: 22, label: "Boxes and cups", share: 0.12 },
    ],
    Rent: [{ day: 1, label: "Rent", share: 1 }],
    "Utilities and software": [
      { day: 9, label: "Electricity and gas", share: 0.68 },
      { day: 16, label: "Point of sale software", share: 0.32 },
    ],
    Other: [
      { day: 3, label: "Insurance", amount: 650 },
      { day: 25, label: "Cleaning service", share: 1 },
    ],
  } as Record<ExpenseCategory, EntryTemplate[]>,
  /** One-off entries, taken out of the category total for that month. */
  oneOff: [
    { month: "2026-02", category: "Other", day: 13, label: "Oven repair", amount: 1600 },
  ] as (EntryTemplate & { month: string; category: ExpenseCategory; amount: number })[],
  /** Entries the sample AI is unsure about and hands to a person. */
  checks: [
    {
      label: "Boxes and cups",
      reason: "Packaging can count as supplies or as a delivery cost. Past months used Supplies.",
    },
    {
      label: "Cleaning service",
      reason: "This vendor has no fixed category yet. Other is the closest match.",
    },
    {
      label: "Oven repair",
      reason: "Large one-off cost. A repair is an expense, but a replacement would be an asset.",
    },
  ] as EntryCheck[],
};

export type DashboardView = "overview" | "ledger" | "invoices" | "plan" | "assistant";
export type Scenario = {
  id: string;
  label: string;
  note: string;
  /** Change to every month, in dollars. */
  monthly?: number;
  /** A single payment in the given month. */
  once?: { month: number; amount: number };
  /** Change in income as a share, for a range of months. */
  incomeShare?: { change: number; from: number; to: number };
};

export const demo = {
  title: "Dashboard demo | Ledgerwyn",
  description: "Working dashboard demo with sample data for a fictional café.",
  business: "Sample café",
  tag: "Sample data",
  back: "Back to website",
  reset: "Reset demo",
  views: [
    { id: "overview", label: "Overview" },
    { id: "ledger", label: "Ledger" },
    { id: "invoices", label: "Invoices" },
    { id: "plan", label: "Cash plan" },
    { id: "assistant", label: "Ask AI", heading: "Finance assistant" },
  ] as { id: DashboardView; label: string; heading?: string }[],
  overview: {
    todo: "To do this month",
    done: "All caught up. Nothing needs you this month.",
    change: "Change",
    edited: "Written before your edits, so some figures may differ.",
    ask: "Ask a question",
  },
  ledger: {
    search: "Search entries",
    category: "Category",
    all: "All categories",
    onlyChecks: "Needs a check",
    export: "Download CSV",
    empty: "No entries match. Clear the search or choose another category.",
    clear: "Clear filters",
    total: "Total of entries shown",
    confirm: "Confirm",
    undo: "Undo",
    checked: "Checked by you",
    note: "Income is recorded when invoiced, not when paid.",
  },
  invoices: {
    open: "Still to collect",
    overdue: "Overdue",
    paid: "Paid",
    statusNote: "Status at the end of the month",
    markPaid: "Mark as paid",
    undo: "Undo",
    remind: "Write reminder",
    reminderHeading: "Reminder for invoice {id}",
    reminderNote: "Prewritten template, not live AI. Nothing is sent.",
    copy: "Copy text",
    copied: "Copied",
    copyFailed: "Copying is blocked here. Select the text instead.",
    close: "Close reminder",
    reminders: {
      Due: "Hi,\n\nA quick note that invoice {id} for {label} ({amount}) is coming up for payment. If you have already sent it, please ignore this message.\n\nThank you,\nSample café",
      Overdue:
        "Hi,\n\nInvoice {id} for {label} ({amount}) is now past due. Could you let me know when we can expect payment? If something is wrong with the invoice, tell me and I will fix it today.\n\nThank you,\nSample café",
    },
  },
  assistant: {
    heading: "Ask the books a question",
    intro:
      "Type it the way you would say it. You get a short answer, the numbers behind it, and a link to see them in the dashboard.",
    start: [
      {
        title: "This month",
        questions: ["How did June go?", "Which invoices are still unpaid?", "What needs a check?"],
      },
      {
        title: "Looking back",
        questions: [
          "Why did profit fall in May?",
          "What were my biggest costs in June?",
          "How much do we spend on coffee?",
        ],
      },
      {
        title: "Looking ahead",
        questions: ["Can I afford $15,000?", "What if sales drop 15%?", "Can I hire a part-time cook?"],
      },
    ],
    inputLabel: "Your question",
    placeholder: "Ask about the café",
    send: "Ask",
    note: "Demo assistant. It uses set rules and sample data, not a live AI model. Not financial advice.",
    log: "Questions and answers",
    numbers: "Numbers behind the answer",
    more: "More to ask",
    clear: "Clear conversation",
    consult: "Request a consultation",
    outside:
      "That needs a person. I can only read the café’s books, so I don’t give investment, loan, legal or deduction advice. An accountant should look at your full situation first.",
    tax: "I can’t work out what you owe. That depends on your business type, state and deductions, so ask an accountant.",
    needAmount: "I can test that against the cash plan. How much would it cost, once or each month?",
    period: "The sample books cover January to June 2026, so I can’t answer for other dates.",
    hello:
      "I can look things up in the sample café’s books and test changes against its cash plan. Try one of these.",
    fallback:
      "I didn’t understand that one. I can answer questions about income, costs, invoices and the cash plan. Try one of these.",
  },
  plan: {
    intro:
      "Starts from cash at the end of June and repeats the average month from January to June. Switch on a change to see what it does.",
    startingCash: 21400,
    startLabel: "Cash today",
    pointNames: ["Today", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    chart: "Projected cash, July to June",
    table: "Show as table",
    marker: "Cash runs out",
    whatIf: "What if",
    buffer: { label: "Safety buffer", max: 40000, step: 1000, initial: 12000 },
    lowest: "Lowest point",
    end: "Cash next June",
    estimate: "Estimate only",
    scenarios: [
      { id: "hire", label: "Hire a part-time cook", note: "$2,600 more payroll each month", monthly: -2600 },
      {
        id: "oven",
        label: "Replace the oven",
        note: "$9,500 paid in August",
        once: { month: 2, amount: -9500 },
      },
      {
        id: "slow",
        label: "Slow summer",
        note: "Income down 15% from July to September",
        incomeShare: { change: -0.15, from: 1, to: 3 },
      },
      {
        id: "prices",
        label: "Raise menu prices",
        note: "Income up 3% every month",
        incomeShare: { change: 0.03, from: 1, to: 12 },
      },
    ] as Scenario[],
  },
};

export const process = {
  heading: "From scattered receipts to a clear plan",
  steps: [
    {
      title: "Connect",
      body: "Link your bank, cards and point of sale. We bring in past transactions and set up your books.",
    },
    {
      title: "Review",
      body: "AI sorts each entry. Your accountant checks the unusual ones and asks you when something is unclear.",
    },
    {
      title: "Plan",
      body: "Once a month you get a report and a forecast, plus a call to decide what to do next.",
    },
  ] satisfies Step[],
};

export const industries = {
  heading: "Built around how you get paid",
  tracksLabel: "What we keep an eye on",
  items: [
    {
      id: "restaurants",
      label: "Restaurants",
      headline: "Thin margins need daily numbers.",
      body: "Food prices move every week and payroll never waits. We keep both next to your sales so a slow month doesn’t surprise you.",
      tracks: [
        { label: "Food cost", note: "Share of sales, by week" },
        { label: "Labor", note: "Hours against covers" },
        { label: "Tips and sales tax", note: "Kept separate from income" },
      ],
      photo: {
        src: "/photos/industry-restaurant.jpg",
        alt: "Chef in a dark apron finishing a dish under warm copper lamps",
        position: "50% 30%",
      },
    },
    {
      id: "clinics",
      label: "Clinics",
      headline: "See care today, get paid next month.",
      body: "Insurance payments arrive long after the visit. We plan around that delay, so payroll and supplies are covered in the meantime.",
      tracks: [
        { label: "Claims outstanding", note: "By age, oldest first" },
        { label: "Patient balances", note: "Billed, paid and late" },
        { label: "Equipment", note: "Leases and depreciation" },
      ],
      photo: {
        src: "/photos/industry-clinic.jpg",
        alt: "Smiling doctor in a white coat talking with a patient",
        position: "50% 30%",
      },
    },
    {
      id: "real-estate",
      label: "Real estate",
      headline: "Every property gets its own page.",
      body: "Rent, repairs and commissions blur together fast. We keep separate books for each property, then add them up for you.",
      tracks: [
        { label: "Income by property", note: "Rent and fees" },
        { label: "Repairs", note: "Expense or improvement" },
        { label: "Commissions", note: "Expected against received" },
      ],
      photo: {
        src: "/photos/industry-real-estate.jpg",
        alt: "Modern two-story house at dusk with warm light in the windows",
      },
    },
    {
      id: "online-stores",
      label: "Online stores",
      headline: "Sales are not the same as deposits.",
      body: "Fees, refunds and shipping come out before the money lands. We match each payout to its orders, so you see real profit.",
      tracks: [
        { label: "Payouts", note: "Matched to orders" },
        { label: "Stock", note: "Cash tied up on shelves" },
        { label: "Sales tax", note: "By state" },
      ],
      photo: {
        src: "/photos/industry-online-store.jpg",
        alt: "Two people passing a sealed cardboard parcel from hand to hand",
      },
    },
  ] satisfies Industry[] as Industry[],
};

export const insights = {
  heading: "Short reads for busy owners",
  openLabel: "Read article",
  closeLabel: "Close article",
  note: "Sample article written for a concept project. Not financial advice.",
  articles: [
    {
      slug: "profit-is-not-cash",
      title: "Why a profitable month can still leave you short",
      excerpt:
        "Profit is counted when you make the sale. Cash is counted when the money lands. The gap between them is where trouble starts.",
      topic: "Cash flow",
      readingTime: "2 min read",
      photo: {
        src: "/photos/insight-cafe-counter.jpg",
        alt: "Barista in a mustard beanie smiling behind a café counter",
      },
      body: [
        "Imagine a catering job worth $6,000. You buy the food and pay your team this week. The client pays in 45 days. On paper the month looks good. In the bank it looks awful.",
        "Neither view is wrong. Profit tells you whether the work is worth doing. Cash tells you whether you can keep doing it. You need both numbers, and they rarely match.",
        "Start with one list: money you expect in the next eight weeks, and the date you honestly think it will arrive. Next to it, list the bills due in the same weeks. If any week goes below zero, you have found your gap early.",
        "Then you have choices. Ask for a deposit, shorten your payment terms, or move a purchase by two weeks. All three are easier before the gap than during it.",
      ],
    },
    {
      slug: "quarterly-taxes",
      title: "Quarterly taxes without the panic",
      excerpt: "Four dates, one separate account and a habit that takes five minutes a week.",
      topic: "Tax",
      readingTime: "2 min read",
      photo: {
        src: "/photos/insight-tax-forms.jpg",
        alt: "Overhead view of tax forms, a phone calculator and a pen on a white table",
      },
      body: [
        "Many US business owners pay estimated tax four times a year. The federal dates usually fall in the middle of April, June, September and January. State rules can differ.",
        "The payment itself is seldom the problem. The problem is finding out about it the week it is due. A separate savings account solves most of that.",
        "Each week, move a fixed share of what came in. Ask a tax professional what share fits your business, because it depends on your income, your state and how your company is set up.",
        "When the date arrives, the money is already there. If you set aside too much, you have a head start on the next quarter.",
      ],
    },
    {
      slug: "read-your-report",
      title: "How to read a monthly report in five minutes",
      excerpt: "Three questions to ask, in order, before you look at anything else.",
      topic: "Reports",
      readingTime: "1 min read",
      photo: {
        src: "/photos/insight-report.jpg",
        alt: "Hands typing on a laptop that shows a list of records",
      },
      body: [
        "First, did cash go up or down? Compare the bank balance on the first and last day of the month. This is the number that pays people.",
        "Second, what changed most? Skip the lines that look the same as last month. Find the two or three that moved and ask why.",
        "Third, who owes you money? Sort unpaid invoices by age. The oldest one deserves a phone call today.",
        "Everything else in the report supports those three answers. Read it when you have time.",
      ],
    },
  ] satisfies Article[] as Article[],
};

export const consultation = {
  heading: "Tell us about your business",
  body: "In a real project this form would book a 30-minute call. We would look at your current books, your next few months of cash, and whether we are the right fit.",
  photo: {
    src: "/photos/consultation.jpg",
    alt: "Two women talking across a wooden table with a laptop and notebook",
    position: "40% 50%",
  } satisfies Photo,
  fields: {
    name: { label: "Your name", error: "Enter your name." },
    email: {
      label: "Email",
      error: "Enter your email address.",
      invalid: "Enter an email address like name@example.com.",
    },
    business: {
      label: "Type of business",
      placeholder: "Choose one",
      error: "Choose the type of business.",
      options: ["Restaurant", "Clinic", "Real estate", "Online store", "Something else"],
    },
    message: {
      label: "What do you need help with?",
      error: "Write at least 10 characters so we know what you need.",
      min: 10,
    },
  },
  submit: "Request consultation",
  demoNote: "Demo form, nothing is sent",
  success: {
    heading: "Thanks, {name}. The form works.",
    body: "This is a demo, so nothing was sent or saved. On a live site you would now get a confirmation email.",
    again: "Fill it in again",
  },
};

export const about = {
  heading: "About this concept",
  body: "Ledgerwyn is a made-up firm, designed and built as a portfolio project. It explores how a small accounting practice could use AI for the sorting and people for the judgment. The company, figures and articles are all invented.",
};

export const footer = {
  contactHeading: "Contact (demo details)",
  contact: ["hello@ledgerwyn.example", "(512) 555-0142", "100 Sample Street, Austin, TX"],
  navHeading: "Explore",
  servicesHeading: "Services",
  disclaimer: "Concept project. Not financial advice.",
  photoNote: "Photos from Unsplash.",
};
