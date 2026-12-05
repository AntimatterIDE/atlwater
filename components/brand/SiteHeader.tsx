import Link from "next/link";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/brand/MobileNav";
import { getPrimaryNavItems } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteHeader() {
  const items = getPrimaryNavItems();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-100/80 bg-stone-50/90 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo priority />

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy-900/80 transition-colors hover:text-navy-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phone.href}
            className="hidden text-sm font-medium text-mineral-600 transition-colors hover:text-navy-900 md:inline"
          >
            {site.phone.display}
          </a>
          <Button
            href="/business-enquiries"
            className="hidden sm:inline-flex"
          >
            Discuss Your Water Needs
          </Button>
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
