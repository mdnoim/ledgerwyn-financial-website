import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/site";
import { Icon } from "./ui";

export function Services() {
  return (
    <section id="services" className="shell py-20 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pr-8">
          <h2 className="display">{services.heading}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-moss">{services.body}</p>
          <Link href="/services" className="mt-5 inline-block py-2 font-medium underline underline-offset-4">
            {services.moreLabel}
          </Link>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-panel bg-paper max-lg:hidden">
            <Image
              src={services.photo.src}
              alt={services.photo.alt}
              fill
              sizes="35vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="border-t border-green lg:col-span-7">
          {services.items.map((service, i) => (
            <details
              key={service.name}
              name="services"
              open={i === 0}
              className="row-details group border-b border-rule last:border-b-[3px] last:border-double last:border-green"
            >
              <summary className="grid list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 md:grid-cols-[1fr_1.1fr_auto] md:py-8">
                <h3 className="text-2xl tracking-[-0.025em] md:text-[1.75rem]">{service.name}</h3>
                <p className="text-moss max-md:col-start-1 max-md:row-start-2">{service.summary}</p>
                <span className="grid size-11 place-items-center rounded-full border border-rule transition-colors group-hover:border-green group-open:border-green group-open:bg-green group-open:text-white max-md:row-span-2">
                  <Icon
                    name="plus"
                    className="size-5 transition-transform duration-300 group-open:rotate-45"
                  />
                </span>
              </summary>
              <div className="grid gap-6 pb-9 md:grid-cols-[1fr_1.1fr_2.75rem] md:gap-x-6">
                <p className="leading-relaxed md:pr-6">{service.detail}</p>
                <div>
                  <h4 className="sr-only">{services.includesLabel}</h4>
                  <ul>
                    {service.includes.map((item) => (
                      <li key={item} className="border-t border-rule py-2.5 last:border-b">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
