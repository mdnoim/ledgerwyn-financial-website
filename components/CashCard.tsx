"use client";

import { useEffect, useState } from "react";
import { hero } from "@/content/site";
import { money, signedMoney } from "@/lib/finance";
import { Icon, Tag } from "./ui";

const { entries, startingBalance, ...copy } = hero.card;
const VISIBLE = 3;
const HISTORY = 12;
const INTERVAL = 2800;

const entryAt = (i: number) => entries[((i % entries.length) + entries.length) % entries.length];

/** The sample entries add up to zero, so the balance loops without drifting. */
function balanceAfter(step: number) {
  const index = ((step % entries.length) + entries.length) % entries.length;
  return entries.slice(0, index + 1).reduce((sum, e) => sum + e.amount, startingBalance);
}

export function CashCard() {
  const [step, setStep] = useState(entries.length + 2);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!playing || reduced) return;
    const timer = setInterval(() => setStep((s) => s + 1), INTERVAL);
    return () => clearInterval(timer);
  }, [playing]);

  const history = Array.from({ length: HISTORY }, (_, i) => balanceAfter(step - HISTORY + 1 + i));
  const min = Math.min(...history);
  const max = Math.max(...history);

  return (
    <div className="relative w-full max-w-sm rounded-card bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-medium">{copy.title}</h2>
        <div className="flex items-center gap-1">
          <Tag className="text-moss">{copy.tag}</Tag>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? copy.pause : copy.play}
            className="-mr-2 grid size-9 place-items-center rounded-full text-moss hover:bg-paper motion-reduce:hidden"
          >
            <Icon name={playing ? "pause" : "play"} className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-end justify-between gap-6">
        <p className="total-line text-4xl tracking-[-0.03em] tabular-nums">{money(balanceAfter(step))}</p>
        <div className="flex h-12 flex-1 items-end justify-end gap-[3px]" aria-hidden="true">
          {history.map((value, i) => (
            <span
              key={i}
              className={`w-full max-w-2 rounded-t-[2px] transition-[height] duration-500 ${i === HISTORY - 1 ? "bg-lime outline-1 outline-green" : "bg-green/25"}`}
              style={{ height: `${20 + ((value - min) / (max - min || 1)) * 80}%` }}
            />
          ))}
        </div>
      </div>

      <ul className="mt-4 h-[8.25rem] overflow-hidden">
        {Array.from({ length: VISIBLE }, (_, i) => step - i).map((id) => {
          const entry = entryAt(id);
          return (
            <li key={id} className="post-entry flex h-11 items-center justify-between border-t border-rule">
              <span>{entry.label}</span>
              <span className={`tabular-nums ${entry.amount > 0 ? "font-medium" : "text-moss"}`}>
                {signedMoney(entry.amount)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
