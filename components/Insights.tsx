"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { insights, type Article } from "@/content/site";
import { Icon } from "./ui";

const [lead, ...rest] = insights.articles;

function Card({ article, large, onOpen }: { article: Article; large?: boolean; onOpen: () => void }) {
  return (
    <article
      className={`group relative ${large ? "" : "grid content-start gap-5 border-t border-rule pt-6 sm:grid-cols-[11rem_1fr] sm:gap-7 lg:flex-1 xl:grid-cols-[14rem_1fr]"}`}
    >
      <div
        className={`relative overflow-hidden bg-paper ${large ? "aspect-[3/2] rounded-panel" : "aspect-[3/2] rounded-card sm:aspect-square"}`}
      >
        <Image
          src={article.photo.src}
          alt={article.photo.alt}
          fill
          sizes={large ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 40rem) 14rem, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />
      </div>
      <div className={large ? "mt-6" : ""}>
        <p className="text-moss">
          {article.topic}, {article.readingTime}
        </p>
        <h3
          className={`mt-2 tracking-[-0.03em] ${large ? "max-w-xl text-3xl leading-tight md:text-4xl" : "text-2xl leading-snug"}`}
        >
          {/* The button's hit area covers the whole card */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0"
          >
            {article.title}
          </button>
        </h3>
        <p className="mt-3 max-w-xl leading-relaxed text-moss">{article.excerpt}</p>
        <p
          aria-hidden="true"
          className="mt-4 inline-flex items-center gap-2 font-medium underline-offset-4 group-hover:underline"
        >
          {insights.openLabel} <Icon name="arrow" className="size-4" />
        </p>
      </div>
    </article>
  );
}

export function Insights() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [article, setArticle] = useState<Article>(lead);
  const open = (a: Article) => {
    setArticle(a);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };

  return (
    <section id="insights" className="shell pb-20 md:pb-32">
      <h2 className="display border-t border-green pt-8 md:pt-10">{insights.heading}</h2>
      <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Card article={lead} large onOpen={() => open(lead)} />
        </div>
        <div className="flex flex-col gap-10 lg:col-span-5">
          {rest.map((a) => (
            <Card key={a.slug} article={a} onOpen={() => open(a)} />
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="article-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="fade m-auto max-h-[calc(100dvh-1.5rem)] w-[min(44rem,calc(100%-1.5rem))] max-w-none overflow-y-auto rounded-panel bg-white text-ink"
      >
        <div className="px-6 pt-4 pb-10 md:px-14 md:pb-14">
          <div className="sticky top-0 -mx-2 flex items-center justify-between bg-white px-2 py-2">
            <p className="text-moss">
              {article.topic}, {article.readingTime}
            </p>
            <button
              type="button"
              aria-label={insights.closeLabel}
              onClick={() => dialog.current?.close()}
              className="-mr-3 grid size-12 place-items-center rounded-full hover:bg-paper"
            >
              <Icon name="close" />
            </button>
          </div>
          <h2 id="article-title" className="mt-6 text-3xl leading-tight tracking-[-0.03em] md:text-[2.75rem]">
            {article.title}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {article.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-10 border-t border-rule pt-5 text-moss">{insights.note}</p>
        </div>
      </dialog>
    </section>
  );
}
