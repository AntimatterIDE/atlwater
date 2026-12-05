import Link from "next/link";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/brand/MobileNav";
import { getPrimaryNavItems } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteHeader() {
  const items = getPrimaryNavItems();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className="h-0.5 bg-ember" aria-hidden="true" />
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
                className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice/65 transition-colors hover:text-ice"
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
          className="justify-self-center"
        />

        <div className="flex items-center justify-end gap-3 justify-self-end">
          <a
            href={site.phone.href}
            className="hidden font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ice/70 transition-colors hover:text-ember lg:inline"
          >
            {site.phone.display}
          </a>
          <Button
            href="/business-enquiries"
            variant="inverse"
            className="hidden sm:inline-flex"
          >
            Enquire
          </Button>
        </div>
      </div>
    </header>
  );
}
