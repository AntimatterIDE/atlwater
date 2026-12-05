import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { getFooterNavItems } from "@/content/navigation";
import { formatAddressLines, site } from "@/content/site";

export function SiteFooter() {
  const items = getFooterNavItems();
  const address = formatAddressLines();

  return (
    <footer className="bg-navy-950 text-ice">
      <div className="container-site grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-6">
          <Logo tone="light" />
          <p className="max-w-sm text-sm leading-relaxed text-ice/60">
            Natural spring water from Chatsworth, Georgia. Product clarity and
            serious commercial conversations — source to certainty.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ember">
            Explore
          </h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ice/75 transition-colors hover:text-ice"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ember">
            Contact
          </h2>
          <address className="space-y-2 text-sm not-italic text-ice/75">
            <p className="text-ice">{site.name}</p>
            {address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2">
              Phone:{" "}
              <a
                className="text-ice underline-offset-4 hover:text-ember hover:underline"
                href={site.phone.href}
              >
                {site.phone.display}
              </a>
            </p>
            <p>
              {site.fax.label}: {site.fax.display}
            </p>
          </address>
        </div>
      </div>

      <div className="container-site flex flex-col gap-2 py-6 text-[0.7rem] uppercase tracking-[0.14em] text-ice/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}</p>
        <p className="text-ember/80">Source to certainty</p>
      </div>
    </footer>
  );
}
