import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { demo, services, servicesPage as copy } from "@/content/site";
import { planCash } from "@/lib/books";
import { signedMoney } from "@/lib/finance";
import { BalanceChart } from "../BalanceChart";
import { FlushLines, Icon, Tag } from "../ui";
import { Picker } from "./Picker";
import { ReportProof } from "./ReportProof";

const visuals: Record<string, ReactNode> = {
  bookkeeping: <BankFeed />,
  "cash-flow-planning": <PlanSample />,
  "tax-preparation": <TaxYear />,
  "ai-reports": <ReportProof />,
};

export function ServicesPage() {
  return (
    <main id="main">
      <section className="px-2 md:px-4">
        <div className="@container mx-auto max-w-[100rem]">
          <div className="on-dark panel-inset grid overflow-hidden rounded-panel bg-green text-white lg:grid-cols-[1.25fr_1fr] lg:pr-3">
            <div className="flex flex-col justify-between gap-14 pt-12 pb-8 md:pt-20 lg:pr-12 lg:pb-12">
              <div>
                <h1 className="flush text-[clamp(2.5rem,1.4rem+4vw,5rem)] leading-[1.05] font-[420] tracking-[-0.045em]">
                  <FlushLines lines={copy.headline} />
                </h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">{copy.body}</p>
              </div>
              <nav
                aria-label={copy.indexLabel}
                className="grid border-t border-white/25 sm:grid-cols-2 sm:gap-x-8"
              >
                {services.items.map((s) => (
                  <a
                    key={s.slug}
                    href={`#${s.slug}`}
                    className="group flex min-h-14 items-center justify-between border-b border-white/25 text-lg"
                  >
                    <span className="underline-offset-4 group-hover:underline">{s.name}</span>
                    <Icon name="arrow" className="size-5 rotate-90 text-lime" />
                  </a>
                ))}
              </nav>
            </div>
            <div className="relative my-3 aspect-[4/3] overflow-hidden rounded-card max-lg:-mx-2 max-lg:mt-0 lg:aspect-auto lg:min-h-[38rem]">
              <Image
                src={copy.photo.src}
                alt={copy.photo.alt}
                fill
                preload
                sizes="(min-width: 64rem) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: copy.photo.position }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-10 md:py-16">
        {copy.details.map((d, i) => {
          const service = services.items.find((s) => s.slug === d.slug)!;
          const flip = i % 2 === 1;
          return (
            <section
              key={d.slug}
              id={d.slug}
              className="grid gap-10 border-b border-rule py-14 last:border-0 md:py-20 lg:grid-cols-12 lg:gap-12"
            >
              <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                <h2 className="display">{service.name}</h2>
                <p className="mt-5 text-2xl leading-snug tracking-[-0.02em]">{d.headline}</p>
                <p className="mt-4 text-lg leading-relaxed text-moss">{d.body}</p>
                <dl className="mt-8 border-t border-green">
                  {d.facts.map((f) => (
                    <div
                      key={f.label}
                      className="grid gap-x-4 border-b border-rule py-3 sm:grid-cols-[8.5rem_1fr]"
                    >
                      <dt className="text-moss">{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>{visuals[d.slug]}</div>
            </section>
          );
        })}
      </div>

      <section className="px-2 md:px-4">
        <div className="mx-auto max-w-[100rem] rounded-panel bg-mint py-16 md:py-24">
          <div className="shell">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h2 className="display lg:col-span-7">{copy.roles.heading}</h2>
              <p className="max-w-md text-lg leading-relaxed lg:col-span-5">{copy.roles.body}</p>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
              {copy.roles.columns.map((c) => (
                <div
                  key={c.title}
                  className="border-green/40 md:border-l md:px-6 md:first:border-0 md:first:pl-0 md:last:pr-0 lg:px-8"
                >
                  <h3 className="border-b border-green pb-4 text-2xl tracking-[-0.025em] md:text-3xl">
                    {c.title}
                  </h3>
                  <ul>
                    {c.items.map((item) => (
                      <li key={item} className="border-b border-green/25 py-3.5 text-lg">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Picker />

      <section className="shell pb-20 md:pb-28">
        <div className="grid gap-8 border-t border-green pt-10 lg:grid-cols-12 lg:gap-10">
          <h2 className="display lg:col-span-5">{copy.faq.heading}</h2>
          <div className="lg:col-span-7">
            {copy.faq.items.map((item) => (
              <details key={item.q} className="row-details group border-b border-rule">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-xl tracking-[-0.015em]">
                  {item.q}
                  <Icon
                    name="plus"
                    className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-6 text-lg leading-relaxed text-moss">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function BankFeed() {
  const { feed } = copy;
  return (
    <figure className="overflow-hidden rounded-panel border border-green">
      <div className="grid sm:grid-cols-[1fr_1.35fr]">
        <div className="on-dark flex items-center justify-between bg-green px-5 py-4 text-white sm:px-7 max-sm:hidden">
          <span className="font-medium">{feed.before}</span>
        </div>
        <div className="flex items-center justify-between gap-3 bg-mint px-5 py-4 sm:px-7">
          <span className="font-medium">{feed.after}</span>
          <Tag className="bg-white">{copy.tag}</Tag>
        </div>
      </div>
      <ul>
        {feed.rows.map((r) => (
          <li key={r.raw} className="grid border-t border-rule sm:grid-cols-[1fr_1.35fr] sm:border-0">
            <p className="flex items-center bg-green px-5 py-3 font-mono text-sm break-words text-mist sm:border-t sm:border-white/20 sm:px-7 sm:py-6">
              {r.raw}
            </p>
            <div className="flex items-start justify-between gap-4 px-5 py-4 sm:border-t sm:border-rule sm:px-7 sm:py-5">
              <div>
                <p className="text-lg">{r.label}</p>
                <p className="text-moss">
                  {r.category}
                  {"asked" in r && r.asked && (
                    <span className="mt-2 block w-fit rounded-md bg-mint px-2 py-0.5 text-sm text-ink">
                      {feed.asked}
                    </span>
                  )}
                </p>
              </div>
              <p className={`text-lg tabular-nums ${r.amount > 0 ? "font-medium" : ""}`}>
                {signedMoney(r.amount)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function PlanSample() {
  const { plan } = demo;
  const { balances, runsOut } = planCash(plan.scenarios.filter((s) => copy.plan.scenarios.includes(s.id)));
  return (
    <div className="flex h-full flex-col rounded-panel border border-green p-4 sm:p-8">
      <div className="mb-5 flex flex-wrap justify-between gap-3">
        <Tag>{copy.tag}</Tag>
        <Link href="/dashboard#plan" className="font-medium underline underline-offset-4">
          {copy.plan.link}
        </Link>
      </div>
      <div className="flex-1 [&>figure]:h-full">
        <BalanceChart
          title={copy.plan.chart}
          tableLabel={plan.table}
          balances={balances}
          runway={runsOut}
          runwayLabel={plan.marker}
          names={plan.pointNames}
          reference={{ label: plan.buffer.label, value: plan.buffer.initial }}
        />
      </div>
    </div>
  );
}

function TaxYear() {
  const { taxYear } = copy;
  return (
    <figure className="on-dark flex h-full flex-col rounded-panel bg-green p-5 text-white sm:p-8">
      <figcaption className="text-lg font-medium">{taxYear.title}</figcaption>
      <div className="mt-8 grid grid-cols-12 border-b border-white/30" aria-hidden="true">
        {taxYear.months.map((m, i) => {
          const due = taxYear.due.some((d) => d.month === i);
          return (
            <div
              key={m}
              className="flex h-28 flex-col justify-end border-l border-white/20 first:border-0 sm:h-40"
            >
              {due && <span className="mx-auto h-full w-full bg-lime" />}
              <span className={`py-2 text-center text-sm ${due ? "font-medium" : "text-mist"}`}>
                <span className="sm:hidden">{m[0]}</span>
                <span className="max-sm:hidden">{m}</span>
              </span>
            </div>
          );
        })}
      </div>
      <dl className="mt-auto pt-6">
        {taxYear.due.map((d) => (
          <div
            key={d.label}
            className="grid gap-x-6 border-b border-white/20 py-3 last:border-0 sm:grid-cols-[9rem_1fr]"
          >
            <dt className="font-medium">{d.label}</dt>
            <dd className="text-mist">{d.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 border-t border-white/30 pt-4 text-mist">{taxYear.note}</p>
    </figure>
  );
}
