import Image from "next/image";
import { hero, site } from "@/content/site";
import { CashCard } from "./CashCard";
import { ButtonLink, FlushLines } from "./ui";

export function Hero() {
  return (
    <section className="px-2 md:px-4">
      <div className="@container mx-auto max-w-[100rem]">
        <div className="grid gap-2 md:gap-3 lg:min-h-[min(46rem,calc(100dvh-5.5rem))] lg:grid-cols-[1.08fr_1fr]">
          <div className="on-dark @container relative flex flex-col justify-between gap-10 panel-inset overflow-hidden rounded-panel bg-green pt-12 pb-7 text-white md:pt-16 md:pb-10 lg:pt-20">
            {/* The ledger's margin line, running through the headline rules */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-[13%] w-[5px] border-x border-white/20 max-sm:hidden"
            />
            <h1 className="ruled flush relative mx-[calc(var(--inset)*-1)] px-(--inset) text-[clamp(2.5rem,15.5cqw,7.75rem)] font-[420] tracking-[-0.045em]">
              <FlushLines lines={hero.headline} />
            </h1>
            <div className="relative max-w-md">
              <p className="text-lg leading-relaxed text-mist">{hero.body}</p>
              <ButtonLink href={site.cta.href} className="mt-7">
                {site.cta.label}
              </ButtonLink>
            </div>
          </div>
          <div className="relative flex min-h-[34rem] items-end overflow-hidden rounded-panel bg-paper p-3 md:p-5">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 64rem) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: hero.photo.position }}
            />
            <CashCard />
          </div>
        </div>
      </div>
    </section>
  );
}
