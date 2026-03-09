"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/src/content";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-black/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between container-px">
        <Link
          href="/"
          className="focus-ring text-lg font-semibold tracking-tight [font-family:var(--font-heading)]"
          onClick={() => setOpen(false)}
        >
          {siteConfig.logoText}
        </Link>

        <nav aria-label={siteConfig.a11y.mainNavigation} className="hidden items-center gap-7 md:flex">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring text-sm transition-colors duration-200 ${
                  active ? "text-brand-accent" : "text-brand-white hover:text-brand-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border md:hidden"
          aria-expanded={open}
          aria-label={open ? siteConfig.a11y.closeMenu : siteConfig.a11y.openMenu}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">{siteConfig.a11y.menu}</span>
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-brand-white transition-transform duration-200 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-brand-white transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-brand-white transition-transform duration-200 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <nav aria-label={siteConfig.a11y.mobileNavigation} className="border-t border-brand-border bg-brand-black md:hidden">
          <ul className="mx-auto max-w-6xl space-y-1 p-4">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`focus-ring block rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
                      active ? "bg-brand-muted text-brand-accent" : "hover:bg-brand-muted"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}