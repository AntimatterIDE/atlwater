import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { getFooterNavItems } from "@/content/navigation";
import { formatAddressLines, site } from "@/content/site";

export function SiteFooter() {
  const items = getFooterNavItems();
  const address = formatAddressLines();

  return (
    <footer className="bg-ink text-ice">
      <div className="container-site grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-6">
          <Logo tone="light" showMark />
          <p className="max-w-sm text-sm leading-relaxed text-ice/60">
            Natural spring water from Chatsworth, Georgia. Product clarity and
            serious commercial conversations — source to certainty.
          </p>
        </div>

        <div>
          <h2 className="kicker mb-5">Explore</h2>
          <ul>
            {items.map((item, index) => (
              <li key={item.href} className="border-t border-white/10">
                <Link
                  href={item.href}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm text-ice/80 transition-colors hover:text-ice"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-ember">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="kicker mb-5">Contact</h2>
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
