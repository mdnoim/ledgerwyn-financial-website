import { process } from "@/content/site";

// Each column starts lower than the last, like entries running down a page.
const offsets = ["lg:pt-0", "lg:pt-20", "lg:pt-40"];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-2 md:px-4">
      <div className="mx-auto max-w-[100rem] overflow-hidden rounded-panel bg-green pt-16 text-white md:pt-24">
        <div className="shell">
          <h2 className="display max-w-3xl">{process.heading}</h2>
          <ol className="mt-14 grid lg:mt-20 lg:grid-cols-3">
            {process.steps.map((step, i) => (
              <li
                key={step.title}
                className={`border-white/20 max-lg:border-l lg:border-l ${i === 2 ? "lg:border-r" : ""} ${offsets[i]}`}
              >
                <div className="relative border-t border-lime px-6 pt-6 pb-14 lg:px-8 lg:pb-24">
                  <span
                    aria-hidden="true"
                    className="absolute -top-[5px] -left-[5px] size-[9px] rounded-full bg-lime"
                  />
                  <h3 className="flex items-baseline justify-between text-4xl tracking-[-0.035em] md:text-5xl">
                    {step.title}
                    <span className="text-xl tracking-normal text-mist tabular-nums">{i + 1}</span>
                  </h3>
                  <p className="mt-5 max-w-sm text-lg leading-relaxed text-mist">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
