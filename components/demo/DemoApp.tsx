"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { dashboard, demo, footer, site, type DashboardView, type InvoiceStatus } from "@/content/site";
import { applyEdits, entriesFor, type CategoryEdits } from "@/lib/books";
import { MonthSwitch } from "../MonthSwitch";
import { Logo, Tag } from "../ui";
import { AssistantView, type Exchange } from "./AssistantView";
import { InvoicesView } from "./InvoicesView";
import { LedgerView } from "./LedgerView";
import { OverviewView } from "./OverviewView";
import { PlanView } from "./PlanView";

// The open view lives in the URL hash, so links and the back button work.
const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readView = (): DashboardView =>
  demo.views.find((v) => `#${v.id}` === window.location.hash)?.id ?? "overview";

export function DemoApp() {
  const view = useSyncExternalStore(subscribe, readView, () => "overview" as const);
  const [index, setIndex] = useState(dashboard.months.length - 1);
  const [edits, setEdits] = useState<CategoryEdits>({});
  const [paid, setPaid] = useState<Record<string, boolean>>({});
  const [chat, setChat] = useState<Exchange[]>([]);
  const [version, setVersion] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstView = useRef(view);

  useEffect(() => {
    if (firstView.current === view) return;
    firstView.current = view;
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [view]);

  const month = dashboard.months[index];
  const base = entriesFor(month);
  const entries = applyEdits(base, edits);
  const invoices = month.invoices.map((x) => ({
    ...x,
    status: (paid[x.id] ? "Paid" : x.status) as InvoiceStatus,
  }));
  const edited =
    base.some((e, i) => e.category !== entries[i].category) || month.invoices.some((x) => paid[x.id]);
  const dirty = Object.keys(edits).length > 0 || Object.values(paid).some(Boolean) || chat.length > 0;
  const current = demo.views.find((v) => v.id === view)!;

  const reset = () => {
    setEdits({});
    setPaid({});
    setChat([]);
    setVersion((v) => v + 1);
  };

  return (
    <div className="mx-auto min-h-dvh max-w-[110rem] lg:grid lg:grid-cols-[15rem_1fr]">
      <a
        href="#main"
        onClick={(e) => {
          // Keep the hash for views and move focus directly.
          e.preventDefault();
          heading.current?.focus();
        }}
        className="sr-only z-50 rounded-full bg-green px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="on-dark sticky top-0 z-30 bg-white max-lg:p-2 lg:h-dvh lg:p-4 lg:pr-0">
        <div className="flex h-full flex-col rounded-panel bg-green text-white max-lg:rounded-card lg:p-3">
          <div className="flex items-center justify-between gap-4 px-4 pt-3 lg:px-3 lg:pt-4">
            <Link href="/" aria-label={`${site.name}, homepage`} className="py-1">
              <Logo name={site.name} dark />
            </Link>
            <Link href="/" className="py-2 underline underline-offset-4 lg:hidden">
              {demo.back}
            </Link>
          </div>
          <nav
            aria-label="Dashboard"
            className="flex justify-between gap-0.5 p-2 max-sm:text-sm max-[22rem]:gap-0 max-[22rem]:px-1 max-[22rem]:text-xs lg:mt-10 lg:grid lg:grid-cols-1 lg:gap-1 lg:border-t lg:border-white/20 lg:p-0"
          >
            {demo.views.map((v) => (
              <a
                key={v.id}
                href={`#${v.id}`}
                aria-current={v.id === view ? "page" : undefined}
                className={`grid min-h-11 items-center whitespace-nowrap transition-colors max-lg:flex-auto max-lg:justify-center max-lg:rounded-xl max-lg:px-1 lg:min-h-13 lg:border-b lg:border-white/20 lg:px-3 ${
                  v.id === view
                    ? "bg-white/12 font-medium lg:shadow-[inset_3px_0_0_var(--color-lime)]"
                    : "text-mist hover:text-white"
                }`}
              >
                {v.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto px-3 pb-3 max-lg:hidden">
            <p className="font-medium">{demo.business}</p>
            <p className="text-mist">{demo.tag}</p>
            <Link href="/" className="mt-5 inline-block py-2 underline underline-offset-4">
              {demo.back}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="min-w-0 px-4 pt-6 pb-16 md:px-8 lg:px-10 lg:pt-9">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-green pb-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 ref={heading} tabIndex={-1} className="text-4xl tracking-[-0.035em] outline-none md:text-5xl">
              {current.heading ?? current.label}
            </h1>
            <Tag>{demo.tag}</Tag>
            {dirty && (
              <button type="button" onClick={reset} className="py-2 underline underline-offset-4">
                {demo.reset}
              </button>
            )}
          </div>
          {view !== "plan" && (
            <div className="rounded-full bg-paper p-1 max-sm:w-full">
              <MonthSwitch index={index} onSelect={setIndex} />
            </div>
          )}
        </div>

        {/* A new key per reset clears filters and open reminders */}
        <div key={`${version}-${view}`} className="pt-8">
          {view === "overview" && (
            <OverviewView
              index={index}
              onSelect={setIndex}
              entries={entries}
              edits={edits}
              invoices={invoices}
              edited={edited}
            />
          )}
          {view === "ledger" && (
            <LedgerView
              month={month}
              entries={entries}
              edits={edits}
              onConfirm={(id, category) => setEdits((e) => ({ ...e, [id]: category }))}
              onUndo={(id) =>
                setEdits((e) => Object.fromEntries(Object.entries(e).filter(([key]) => key !== id)))
              }
            />
          )}
          {view === "invoices" && (
            <InvoicesView
              key={month.key}
              invoices={invoices}
              paid={paid}
              onPaid={(id, value) => setPaid((p) => ({ ...p, [id]: value }))}
            />
          )}
          {view === "plan" && <PlanView />}
          {view === "assistant" && (
            <AssistantView books={{ index, edits, paid }} chat={chat} onChat={setChat} onMonth={setIndex} />
          )}
        </div>
        <p className="mt-12 border-t border-rule pt-5 text-moss">{footer.disclaimer}</p>
      </main>
    </div>
  );
}
