"use client";

import { useEffect, useRef, useState } from "react";
import { demo, type Invoice, type InvoiceStatus } from "@/content/site";
import { money } from "@/lib/finance";
import { Icon, invoiceStatusClass, quietButtonClass } from "../ui";

const copy = demo.invoices;

function Reminder({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  const status = invoice.status === "Overdue" ? "Overdue" : "Due";
  const [text, setText] = useState(
    copy.reminders[status]
      .replace("{id}", invoice.id)
      .replace("{label}", invoice.label.toLowerCase())
      .replace("{amount}", money(invoice.amount)),
  );
  const [message, setMessage] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const title = copy.reminderHeading.replace("{id}", invoice.id);

  useEffect(() => box.current?.focus(), []);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(copy.copied);
    } catch {
      box.current?.select();
      setMessage(copy.copyFailed);
    }
  };

  return (
    <section aria-label={title} className="fade mb-5 rounded-card bg-paper p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-medium">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-white"
        >
          <Icon name="close" />
        </button>
      </div>
      <textarea
        ref={box}
        aria-label={title}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setMessage("");
        }}
        className="field-sizing-content mt-3 min-h-56 w-full rounded-xl border border-field bg-white p-4 leading-relaxed"
      />
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={copyText} className={quietButtonClass}>
          {copy.copy}
        </button>
        <p role="status" className="font-medium empty:hidden">
          {message}
        </p>
        <p className="text-moss">{copy.reminderNote}</p>
      </div>
    </section>
  );
}

export function InvoicesView({
  invoices,
  paid,
  onPaid,
}: {
  invoices: Invoice[];
  paid: Record<string, boolean>;
  onPaid: (id: string, value: boolean) => void;
}) {
  const [writing, setWriting] = useState<string | null>(null);
  const sum = (...statuses: InvoiceStatus[]) =>
    invoices.reduce((total, x) => (statuses.includes(x.status) ? total + x.amount : total), 0);
  const figures = [
    { label: copy.open, value: sum("Due", "Overdue") },
    { label: copy.overdue, value: sum("Overdue") },
    { label: copy.paid, value: sum("Paid") },
  ];

  return (
    <>
      <dl className="grid grid-cols-[1.2fr_1fr_1fr]" aria-live="polite">
        {figures.map((f, i) => (
          <div key={f.label} className="border-rule not-first:border-l not-first:pl-4 sm:not-first:pl-7">
            <dt className="text-moss max-sm:text-sm">{f.label}</dt>
            <dd className="mt-2 text-xl tracking-[-0.03em] tabular-nums sm:text-[2.5rem] sm:leading-tight">
              <span className={i === 0 ? "total-line inline-block" : ""}>{money(f.value)}</span>
            </dd>
          </div>
        ))}
      </dl>

      <ul className="mt-10 border-t border-green">
        {invoices.map((x) => (
          <li key={x.id} className="border-b border-rule">
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[4rem_1fr_6rem_7rem_22rem]">
              <span className="text-moss tabular-nums max-lg:order-3">{x.id}</span>
              <span className="text-lg max-lg:order-1">{x.label}</span>
              <span className={`max-lg:order-4 max-lg:text-right ${invoiceStatusClass[x.status]}`}>
                {x.status}
              </span>
              <span className="text-right text-lg tabular-nums max-lg:order-2">{money(x.amount)}</span>
              <div className="flex min-h-12 flex-wrap items-center gap-2 max-lg:order-5 max-lg:col-span-2 max-lg:mt-2 max-lg:empty:hidden lg:justify-end">
                {x.status !== "Paid" && (
                  <>
                    <button
                      type="button"
                      aria-expanded={writing === x.id}
                      aria-label={`${copy.remind} for invoice ${x.id}`}
                      onClick={() => setWriting(writing === x.id ? null : x.id)}
                      className="min-h-12 px-3 font-medium underline underline-offset-4 max-lg:pl-0"
                    >
                      {copy.remind}
                    </button>
                    <button
                      type="button"
                      aria-label={`${copy.markPaid}, invoice ${x.id}`}
                      onClick={() => {
                        onPaid(x.id, true);
                        if (writing === x.id) setWriting(null);
                      }}
                      className={quietButtonClass}
                    >
                      {copy.markPaid}
                    </button>
                  </>
                )}
                {paid[x.id] && (
                  <button
                    type="button"
                    aria-label={`${copy.undo}, invoice ${x.id}`}
                    onClick={() => onPaid(x.id, false)}
                    className="min-h-12 px-3 underline underline-offset-4 max-lg:pl-0"
                  >
                    {copy.undo}
                  </button>
                )}
              </div>
            </div>
            {writing === x.id && x.status !== "Paid" && (
              <Reminder invoice={x} onClose={() => setWriting(null)} />
            )}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-moss">{copy.statusNote}</p>
    </>
  );
}
