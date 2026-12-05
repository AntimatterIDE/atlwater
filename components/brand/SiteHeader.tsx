"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/brand/MobileNav";
import { getPrimaryNavItems } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteHeader() {
  const items = getPrimaryNavItems();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,backdrop-filter,border-color] duration-300 ${
        solid
          ? "border-white/10 bg-ink/95 backdrop-blur-md"
          : "border-transparent bg-ink/40 backdrop-blur-sm"
      }`}
    >
      <div className="h-0.5 bg-ember" aria-hidden="true" />
      <div className="container-site grid h-[var(--header-h)] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-2 justify-self-start">
          <MobileNav items={items} />
          <nav
            className="hidden items-center gap-5 xl:flex"
            aria-label="Primary"
          >
            {items.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice/65 transition-colors hover:text-ice"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Logo
          priority
          showMark
          tone="light"
          compact
          className="justify-self-center"
        />

        <div className="flex min-w-0 items-center justify-end gap-3 justify-self-end">
          <a
            href={site.phone.href}
            className="hidden whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ice/70 transition-colors hover:text-ember lg:inline"
          >
            {site.phone.display}
          </a>
          <Button
            href="/business-enquiries"
            variant="inverse"
            className="hidden min-h-10 px-4 py-2.5 sm:inline-flex"
          >
            Enquire
          </Button>
        </div>
      </div>
    </header>
  );
}
