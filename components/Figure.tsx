import { dashboard } from "@/content/site";
import { money, signedMoney } from "@/lib/finance";

const { labels } = dashboard;

export function Figure({
  label,
  value,
  previous,
  total,
}: {
  label: string;
  value: number;
  previous?: number;
  total?: boolean;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-rule py-4 max-sm:border-b max-sm:last:border-0 sm:block sm:border-l sm:px-6 sm:py-1 sm:first:border-0 sm:first:pl-0">
      <dt className="text-moss max-sm:pb-1">{label}</dt>
      <dd className="max-sm:text-right">
        <span
          className={`inline-block text-3xl tracking-[-0.035em] tabular-nums sm:mt-2 lg:text-[2.5rem] lg:leading-tight ${total ? "total-line" : ""}`}
        >
          {money(value)}
        </span>
        <span className="mt-2 block text-sm text-moss tabular-nums">
          {previous === undefined ? labels.first : `${signedMoney(value - previous)} vs month before`}
        </span>
      </dd>
    </div>
  );
}
