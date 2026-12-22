import { dashboard } from "@/content/site";

export function MonthSwitch({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  return (
    <div role="group" aria-label={dashboard.labels.month} className="grid grid-cols-6 gap-1 max-sm:w-full">
      {dashboard.months.map((m, i) => (
        <button
          key={m.key}
          type="button"
          aria-pressed={i === index}
          onClick={() => onSelect(i)}
          className={`h-11 rounded-full transition-colors sm:px-4 ${i === index ? "bg-green text-white" : "hover:bg-white"}`}
        >
          {m.short}
        </button>
      ))}
    </div>
  );
}
