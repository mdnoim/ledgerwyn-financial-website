import Link from "next/link";
import { footer, nav, services, site } from "@/content/site";
import { Logo } from "./ui";

export function Footer() {
  const columns = [
    { heading: footer.navHeading, links: nav },
    {
      heading: footer.servicesHeading,
      links: services.items.map((s) => ({ label: s.name, href: `/services#${s.slug}` })),
    },
  ];
  return (
    <footer className="on-dark px-2 pb-2 md:px-4 md:pb-4">
      <div className="mx-auto max-w-[100rem] rounded-panel bg-green text-white">
        <div className="shell pt-14 pb-8 md:pt-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:gap-0">
            <div className="lg:pr-8">
              <Logo name={site.name} dark />
            </div>
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading} className="border-white/20 lg:border-l lg:px-8">
                <h2 className="text-mist">{col.heading}</h2>
                <ul className="mt-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="border-white/20 lg:border-l lg:pl-8">
              <h2 className="text-mist">{footer.contactHeading}</h2>
              <address className="mt-3 not-italic">
                {footer.contact.map((line) => (
                  <p key={line} className="py-1.5">
                    {line}
                  </p>
                ))}
              </address>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-[3px] border-double border-white/30 pt-6">
            <p>{footer.disclaimer}</p>
            <p className="text-mist">{footer.photoNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
