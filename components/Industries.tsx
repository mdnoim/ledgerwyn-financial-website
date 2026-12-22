"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { industries } from "@/content/site";

const { items } = industries;

export function Industries() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = items[index];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const next = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="industries" className="shell py-20 md:py-32">
      <h2 className="display max-w-2xl">{industries.heading}</h2>

      <div
        role="tablist"
        aria-label="Industries"
        onKeyDown={onKeyDown}
        className="mt-10 grid grid-cols-2 border-green max-md:gap-2 md:mt-14 md:grid-cols-4 md:border-b"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={i === index}
            aria-controls="industry-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={`min-h-12 px-4 text-left text-lg transition-colors max-md:rounded-xl max-md:border md:rounded-t-2xl md:px-6 md:py-5 md:text-xl ${
              i === index ? "border-green bg-green text-white" : "border-rule hover:bg-paper"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="industry-panel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-4 grid gap-8 md:mt-8 lg:grid-cols-12 lg:gap-10"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-paper lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
          {items.map((item, i) => (
            <Image
              key={item.id}
              src={item.photo.src}
              alt={i === index ? item.photo.alt : ""}
              aria-hidden={i !== index}
              fill
              sizes="(min-width: 64rem) 58vw, 100vw"
              className={`object-cover transition-opacity duration-500 ${i === index ? "" : "opacity-0"}`}
              style={{ objectPosition: item.photo.position }}
            />
          ))}
        </div>
        <div key={active.id} className="fade flex flex-col lg:col-span-5">
          <h3 className="text-3xl leading-tight tracking-[-0.03em] md:text-4xl">{active.headline}</h3>
          <p className="mt-5 text-lg leading-relaxed text-moss">{active.body}</p>
          <div className="mt-10 lg:mt-auto">
            <h4 className="pb-3 font-medium">{industries.tracksLabel}</h4>
            <dl className="border-b-[3px] border-double border-green">
              {active.tracks.map((t) => (
                <div
                  key={t.label}
                  className="flex flex-wrap justify-between gap-x-6 border-t border-rule py-4 first:border-green"
                >
                  <dt className="text-lg">{t.label}</dt>
                  <dd className="text-moss">{t.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
