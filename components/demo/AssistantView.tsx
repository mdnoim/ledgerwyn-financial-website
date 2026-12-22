"use client";

import { useEffect, useRef, useState } from "react";
import { demo, site } from "@/content/site";
import { answer, type Answer, type Books } from "@/lib/assistant";
import { BalanceChart } from "../BalanceChart";
import { buttonClass, Icon, quietButtonClass } from "../ui";

const copy = demo.assistant;
export type Exchange = { question: string; answer: Answer };

export function AssistantView({
  books,
  chat,
  onChat,
  onMonth,
}: {
  books: Books;
  chat: Exchange[];
  onChat: (chat: Exchange[]) => void;
  onMonth: (i: number) => void;
}) {
  const [text, setText] = useState("");
  const latest = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const shown = useRef(chat.length);
  const typed = useRef(false);

  useEffect(() => {
    if (chat.length > shown.current) {
      latest.current?.scrollIntoView({ block: "start" });
      // A tapped suggestion disappears, so its focus moves to the new question.
      if (!typed.current) latest.current?.focus({ preventScroll: true });
    }
    shown.current = chat.length;
  }, [chat.length]);

  const ask = (question: string, fromInput = false) => {
    const q = question.trim();
    if (!q) return input.current?.focus();
    typed.current = fromInput;
    // Skip questions that were not understood when looking for the current topic.
    const previous = chat.findLast((x) => x.answer.understood)?.question;
    onChat([...chat, { question: q, answer: answer(q, books, previous) }]);
    setText("");
  };

  return (
    <div className={chat.length ? "grid gap-10 xl:grid-cols-[1fr_20rem]" : ""}>
      <div className="min-w-0">
        {chat.length === 0 ? (
          <div className="on-dark rounded-panel bg-green p-5 text-white sm:p-10">
            <h2 className="max-w-xl text-3xl leading-tight tracking-[-0.035em] md:text-[2.75rem]">
              {copy.heading}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist">{copy.intro}</p>
            <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-3">
              {copy.start.map((group) => (
                <section key={group.title}>
                  <h3 className="border-b border-white/40 pb-3 text-mist">{group.title}</h3>
                  <Prompts questions={group.questions} onAsk={ask} />
                </section>
              ))}
            </div>
          </div>
        ) : (
          <div role="log" aria-label={copy.log}>
            <ol className="grid grid-cols-1 gap-12">
              {chat.map((x, i) => {
                const last = i === chat.length - 1;
                return (
                  <li key={i} className="fade">
                    <h2
                      ref={last ? latest : undefined}
                      tabIndex={-1}
                      className="scroll-mt-40 border-b border-rule pb-4 text-2xl leading-snug tracking-[-0.025em] break-words outline-none md:text-3xl lg:scroll-mt-8"
                    >
                      {x.question}
                    </h2>
                    <Reply answer={x.answer} onMonth={onMonth} />
                    {last && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {x.answer.next
                          .filter((q) => q !== x.question)
                          .map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => ask(q)}
                              className="min-h-11 rounded-xl bg-mint px-4 py-2 text-left transition-colors hover:bg-green hover:text-white"
                            >
                              {q}
                            </button>
                          ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <div className="sticky bottom-0 z-10 mt-8 bg-white pt-3 pb-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(text, true);
            }}
            className="flex gap-2 rounded-full border border-field bg-white p-1.5 focus-within:border-green focus-within:outline-2 focus-within:outline-green"
          >
            <input
              ref={input}
              aria-label={copy.inputLabel}
              placeholder={copy.placeholder}
              value={text}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
              onChange={(e) => setText(e.target.value)}
              className="min-w-0 flex-1 bg-transparent px-4 text-lg max-[24rem]:px-3 max-[24rem]:text-base outline-none placeholder:text-moss"
            />
            <button type="submit" className={buttonClass}>
              {copy.send}
            </button>
          </form>
          <p className="mt-2.5 px-2 text-sm text-moss max-sm:hidden">{copy.note}</p>
        </div>
        <p className="px-2 text-sm text-moss sm:hidden">{copy.note}</p>
      </div>

      {chat.length > 0 && (
        <aside className="max-xl:hidden" aria-label={copy.more}>
          <div className="on-dark sticky top-8 rounded-card bg-green p-6 text-white">
            <h2 className="border-b border-white/40 pb-3 text-lg font-medium">{copy.more}</h2>
            <Prompts questions={copy.start.flatMap((g) => g.questions.slice(0, 2))} onAsk={ask} />
            <button
              type="button"
              onClick={() => onChat([])}
              className="mt-4 py-2 underline underline-offset-4"
            >
              {copy.clear}
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}

function Prompts({ questions, onAsk }: { questions: string[]; onAsk: (q: string) => void }) {
  return (
    <ul>
      {questions.map((q) => (
        <li key={q} className="border-b border-white/20">
          <button
            type="button"
            onClick={() => onAsk(q)}
            className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left"
          >
            <span className="underline-offset-4 group-hover:underline">{q}</span>
            <Icon name="arrow" className="size-4 shrink-0 text-lime" />
          </button>
        </li>
      ))}
    </ul>
  );
}

function Reply({ answer: a, onMonth }: { answer: Answer; onMonth: (i: number) => void }) {
  const { link, table } = a;
  return (
    <div className="mt-5">
      <p className="max-w-3xl text-lg leading-relaxed">{a.text}</p>
      {a.draft && <Draft text={a.draft} />}
      {(table || a.plan) && (
        <div className="mt-6 rounded-card border border-rule p-4 max-[24rem]:p-3 sm:p-6">
          {table && (
            <table className="w-full tabular-nums max-sm:text-[0.9375rem] max-[24rem]:text-[0.8125rem]">
              <caption className="sr-only">{copy.numbers}</caption>
              <thead>
                <tr className="border-b border-green text-moss">
                  {table.head.map((h, i) =>
                    h ? (
                      <th
                        key={i}
                        scope="col"
                        className={`pb-2 font-normal ${i ? "pl-3 text-right max-[24rem]:pl-1.5" : "text-left"}`}
                      >
                        {h}
                      </th>
                    ) : (
                      <td key={i} />
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <Row key={row[0]} cells={row} />
                ))}
              </tbody>
              {table.total && (
                <tfoot>
                  <Row cells={table.total} total />
                </tfoot>
              )}
            </table>
          )}
          {a.plan && (
            <div className={table ? "mt-8" : ""}>
              <BalanceChart
                title={demo.plan.chart}
                tableLabel={demo.plan.table}
                balances={a.plan.balances}
                runway={a.plan.runsOut}
                runwayLabel={demo.plan.marker}
                names={demo.plan.pointNames}
                reference={{ label: demo.plan.buffer.label, value: demo.plan.buffer.initial }}
              />
            </div>
          )}
        </div>
      )}
      {link && (
        <a
          href={`#${link.view}`}
          onClick={() => link.month !== undefined && onMonth(link.month)}
          className="mt-4 inline-flex items-center gap-2 py-2 font-medium underline underline-offset-4"
        >
          {link.label} <Icon name="arrow" className="size-4" />
        </a>
      )}
      {a.consult && (
        <a href={site.cta.href} className="mt-4 inline-block py-2 font-medium underline underline-offset-4">
          {copy.consult}
        </a>
      )}
    </div>
  );
}

function Row({ cells, total = false }: { cells: string[]; total?: boolean }) {
  return (
    <tr className={total ? "font-medium" : "border-b border-rule last:border-green"}>
      {cells.map((cell, i) =>
        i === 0 ? (
          <th
            key={i}
            scope="row"
            className={`text-left ${total ? "pt-4 font-medium" : "py-2.5 font-normal"}`}
          >
            {cell}
          </th>
        ) : (
          <td key={i} className={`pl-3 text-right max-[24rem]:pl-1.5 ${total ? "pt-4" : "py-2.5"}`}>
            {total && i === cells.length - 1 && cell ? <span className="total-line">{cell}</span> : cell}
          </td>
        ),
      )}
    </tr>
  );
}

function Draft({ text }: { text: string }) {
  const [status, setStatus] = useState("");
  return (
    <div className="mt-5 max-w-3xl rounded-card bg-paper p-5 sm:p-7">
      <p className="leading-relaxed whitespace-pre-line">{text}</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="button"
          className={quietButtonClass}
          onClick={() =>
            navigator.clipboard
              ? navigator.clipboard.writeText(text).then(
                  () => setStatus(demo.invoices.copied),
                  () => setStatus(demo.invoices.copyFailed),
                )
              : setStatus(demo.invoices.copyFailed)
          }
        >
          {demo.invoices.copy}
        </button>
        <p role="status">{status}</p>
      </div>
    </div>
  );
}
