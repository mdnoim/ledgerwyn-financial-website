import Link from "next/link";
import type { CSSProperties, ComponentProps, ReactNode } from "react";
import type { InvoiceStatus } from "@/content/site";

export const buttonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-lime px-6 py-3 text-base font-medium whitespace-nowrap text-ink transition-colors hover:bg-lime-soft active:bg-lime";

export const quietButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-green px-6 py-2.5 text-base font-medium whitespace-nowrap transition-colors hover:bg-green hover:text-white";

export const invoiceStatusClass: Record<InvoiceStatus, string> = {
  Paid: "text-moss",
  Due: "font-medium",
  Overdue: "font-medium text-alert",
};

export function ButtonLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${buttonClass} ${className}`} {...props} />;
}

export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`rounded-md border border-current/30 px-2 py-0.5 text-sm ${className}`}>{children}</span>
  );
}

/** An L drawn from a ledger's margin rule and its double total line. */
export function Logo({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-xl font-medium tracking-[-0.03em]">
      <svg viewBox="0 0 24 24" className="size-7" fill="none" strokeWidth="2" aria-hidden="true">
        <path d="M4 2v20M8 2v12" stroke={dark ? "#B5E61D" : "#1D4A40"} />
        <path d="M8 17.500h14M4 21.500h18" stroke={dark ? "#fff" : "#1D4A40"} />
      </svg>
      {name}
    </span>
  );
}

const icons = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5L5 19",
  pause: "M9 6v12M15 6v12",
  play: "M8 5l11 7-11 7z",
  check: "M5 13l4.500 4.500L19 7",
} as const;

export function Icon({ name, className = "size-5" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

/** Headline lines whose first letters share one left edge. Parent needs the `flush` class. */
export function FlushLines({ lines }: { lines: { text: string; pull: number }[] }) {
  return lines.map((line) => (
    <span key={line.text} style={{ "--pull": line.pull } as CSSProperties}>
      {line.text}{" "}
    </span>
  ));
}
