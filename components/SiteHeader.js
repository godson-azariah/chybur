"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

// White header bar: the logo on the left, the page links centred and the
// green Contact pill on the right. Below lg the links fold into a menu button that
// opens a panel under the bar. The current page's link is marked.
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the menu when the page changes or Escape is pressed.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-white/95 shadow-[0_2px_14px_rgba(11,21,48,0.05)] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[4.75rem] sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0 justify-self-start">
          <Image src="/logo/chybur-logo.webp" alt={site.name} width={912} height={240} priority unoptimized className="h-10 w-auto sm:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="relative py-2 text-[0.97rem] font-medium text-ink/75 transition-colors hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-green after:transition-transform aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <Link
            href={site.contact.href}
            aria-current={isCurrent(site.contact.href) ? "page" : undefined}
            className="inline-flex rounded-full bg-green px-5 py-2 text-[0.92rem] font-medium text-white shadow-[0_6px_16px_-6px_rgba(11,110,26,0.6)] transition-colors hover:bg-green-deep sm:px-6 sm:py-2.5 sm:text-[0.95rem]"
          >
            {site.contact.label}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      {/* Phone and tablet menu */}
      <nav
        id="site-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-ink/[0.06] bg-white lg:hidden"
      >
        <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="flex items-center justify-between border-b border-ink/[0.06] py-4 text-lg font-medium text-ink last:border-0 aria-[current=page]:text-green"
              >
                {item.label}
                <Icon name="chevronRight" className="size-5 text-ink/40" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
