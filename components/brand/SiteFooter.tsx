import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { getFooterNavItems } from "@/content/navigation";
import { formatAddressLines, site } from "@/content/site";

export function SiteFooter() {
  const items = getFooterNavItems();
  const address = formatAddressLines();

  return (
    <footer className="border-t border-stone-100 bg-navy-900 text-stone-50">
      <div className="container-site grid gap-10 py-14 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo
            className="[&_span]:text-stone-50 [&_.text-mineral-600]:text-aqua-400"
            showWordmark
          />
          <p className="measure max-w-sm text-sm leading-relaxed text-stone-50/75">
            Natural spring water from Chatsworth, Georgia. Built for product
            clarity and serious commercial conversations.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-aqua-400">
            Explore
          </h2>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-stone-50/85 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-aqua-400">
            Contact
          </h2>
          <address className="space-y-2 text-sm not-italic text-stone-50/85">
            <p>{site.name}</p>
            {address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              Phone:{" "}
              <a className="underline-offset-2 hover:underline" href={site.phone.href}>
                {site.phone.display}
              </a>
            </p>
            <p>
              {site.fax.label}: {site.fax.display}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-stone-50/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. All rights reserved.
          </p>
          <p>Source to certainty.</p>
        </div>
      </div>
    </footer>
  );
}
