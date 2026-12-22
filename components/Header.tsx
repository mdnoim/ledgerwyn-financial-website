"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { nav, site } from "@/content/site";
import { ButtonLink, Icon, Logo } from "./ui";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // Leaving the mobile layout with the menu open would trap the page behind it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, homepage`}>
          <Logo name={site.name} />
        </Link>
        <nav aria-label="Main" className="hidden gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-3 underline decoration-transparent underline-offset-8 transition-colors hover:decoration-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href={site.cta.href} className="max-sm:hidden">
            {site.cta.label}
          </ButtonLink>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="-mr-2 grid size-12 place-items-center lg:hidden"
          >
            <Icon name="menu" className="size-7" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-green text-white"
      >
        <div className="flex min-h-full flex-col px-5 pb-8 md:px-10">
          <div className="flex h-18 items-center justify-between">
            <Logo name={site.name} dark />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="-mr-2 grid size-12 place-items-center"
            >
              <Icon name="close" className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 border-t border-white/20">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="block border-b border-white/20 py-5 text-3xl tracking-[-0.03em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href={site.cta.href} onClick={close} className="mt-auto w-full">
            {site.cta.label}
          </ButtonLink>
        </div>
      </dialog>
    </header>
  );
}
