"use client";

import { useState } from "react";
import { services, servicesPage, site, type Situation } from "@/content/site";
import { ButtonLink, Icon } from "../ui";

const copy = servicesPage.picker;

export function Picker() {
  const [ticked, setTicked] = useState<string[]>([]);
  const chosen: Situation[] = copy.situations.filter((s) => ticked.includes(s.id));
  // Keep the order of the services list, whatever order the lines were ticked in.
  const suggested = services.items
    .map((service) => ({
      service,
      reasons: chosen.flatMap((s) => s.reasons[service.slug] ?? []),
    }))
    .filter((x) => x.reasons.length > 0);

  return (
    <section id="where-to-start" className="shell py-20 md:py-32">
      <div className="max-w-2xl">
        <h2 className="display">{copy.heading}</h2>
        <p className="mt-5 text-lg leading-relaxed text-moss">{copy.body}</p>
      </div>
      <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-2">
        <fieldset className="border-t border-green">
          <legend className="sr-only">{copy.legend}</legend>
          {copy.situations.map((s) => {
            const on = ticked.includes(s.id);
            return (
              <label
                key={s.id}
                className="flex min-h-18 cursor-pointer items-center gap-4 border-b border-rule py-3 text-xl tracking-[-0.015em] transition-colors hover:bg-paper lg:mr-8"
              >
                <span className="relative grid size-7 shrink-0 place-items-center">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => setTicked((t) => (on ? t.filter((id) => id !== s.id) : [...t, s.id]))}
                    className="size-7 cursor-pointer appearance-none rounded-lg border-2 border-field bg-white checked:border-green checked:bg-green"
                  />
                  {on && <Icon name="check" className="pointer-events-none absolute size-5 text-white" />}
                </span>
                {s.label}
              </label>
            );
          })}
        </fieldset>
        <div className="on-dark flex min-h-96 flex-col rounded-panel bg-green p-6 text-white sm:p-10">
          <div aria-live="polite" className="flex-1">
            {suggested.length === 0 ? (
              <p className="max-w-xs text-2xl leading-snug tracking-[-0.02em]">{copy.empty}</p>
            ) : (
              <>
                <h3 className="text-mist">{copy.result}</h3>
                <ul className="mt-3 border-t border-white/25">
                  {suggested.map(({ service, reasons }) => (
                    <li key={service.slug} className="fade border-b border-white/25 py-4">
                      <a
                        href={`#${service.slug}`}
                        className="text-2xl tracking-[-0.025em] underline-offset-4 hover:underline"
                      >
                        {service.name}
                      </a>
                      {reasons.map((r) => (
                        <p key={r} className="mt-1 text-mist">
                          {r}
                        </p>
                      ))}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {suggested.length > 0 && (
            <ButtonLink href={site.cta.href} className="mt-8 self-start">
              {copy.cta}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
