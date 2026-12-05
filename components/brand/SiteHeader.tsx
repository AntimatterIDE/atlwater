import Link from "next/link";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/brand/MobileNav";
import { getPrimaryNavItems } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteHeader() {
  const items = getPrimaryNavItems();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ice/90 backdrop-blur-xl">
      <div className="container-site grid h-[4.25rem] grid-cols-[1fr_auto_1fr] items-center gap-3 sm:h-[4.75rem]">
        <div className="flex items-center gap-2 justify-self-start">
          <MobileNav items={items} />
          <nav
            className="hidden items-center gap-5 xl:flex"
            aria-label="Primary"
          >
            {items.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Logo priority className="justify-self-center" />

        <div className="flex items-center justify-end gap-3 justify-self-end">
          <a
            href={site.phone.href}
            className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-mineral transition-colors hover:text-ink lg:inline"
          >
            {site.phone.display}
          </a>
          <Button href="/business-enquiries" className="hidden sm:inline-flex">
            Discuss Needs
          </Button>
        </div>
      </div>
    </header>
  );
}
